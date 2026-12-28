// The slots of a prepared spellbook: a guest keeps what was ready in his save, and a test fight can have other spells ready.
using System;
using System.Collections.Generic;
using System.Linq;
using HarmonyLib;
using Kingmaker.Blueprints;
using Kingmaker.EntitySystem.Entities;
using Kingmaker.EntitySystem.Stats;
using Kingmaker.UnitLogic;
using Kingmaker.UnitLogic.Abilities;
using Kingmaker.UnitLogic.Abilities.Blueprints;

namespace DuelTest {
    public static class Prepared {
        static readonly System.Reflection.FieldInfo Slots = AccessTools.Field(typeof(Spellbook), "m_MemorizedSpells");
        static readonly System.Reflection.FieldInfo[] Hidden = { AccessTools.Field(typeof(Spellbook), "m_HiddenCommonSlots"), AccessTools.Field(typeof(Spellbook), "m_HiddenFavoriteSlots") };
        static readonly HashSet<SpellSlot> filled = new HashSet<SpellSlot>();
        static IEnumerable<SpellSlot> Shown(Spellbook b) => ((List<SpellSlot>[])Slots.GetValue(b)).Where(l => l != null).SelectMany(l => l);
        static IEnumerable<SpellSlot> All(Spellbook b) => Shown(b).Concat(Hidden.Select(f => (Dictionary<int, Dictionary<int, SpellSlot>>)f.GetValue(b)).Where(d => d != null).SelectMany(d => d.Values).Where(d => d != null).SelectMany(d => d.Values)).Where(s => s != null);
        static readonly List<(UnitEntityData unit, Spellbook book, List<SpellSlot> ready)> kept = new List<(UnitEntityData, Spellbook, List<SpellSlot>)>();

        // The game counts the bonus spells a day of a player character from his whole casting score, but those of everybody else from the bare score without items and bonuses (Spellbook.GetSpellsPerDay asks for the faction).
        // A guest belongs to the enemy's faction, so he lost the slots above that lower number, and most of the others came back as used up: until 2026-12-28 four clones of Fan Diviner could not cast most of their level 8 spells as the guest.
        // So a guest is counted like a player character (LikeAPlayer), and what was ready in his save is ready again when he stands there.
        public static void Remember(UnitEntityData u) {
            kept.RemoveAll(k => k.unit == null || k.unit.IsDisposed);
            foreach (var b in u.Descriptor.Spellbooks.Where(b => b.Blueprint.MemorizeSpells)) kept.Add((u, b, All(b).Where(s => s.Available).ToList()));
        }
        public static void Return() {
            foreach (var (u, b, ready) in kept) {
                int before = Shown(b).Count(); b.UpdateAllSlotsSize(false); var now = new HashSet<SpellSlot>(Shown(b));       // now his casting score is complete, and the hidden slots come back
                var lost = ready.Where(s => !s.Available).ToList(); foreach (var s in lost) s.Available = true;
                Duel.Log($"{u.CharacterName}: slots of level 7, 8, 9: {b.GetSpellSlotsCount(7)}, {b.GetSpellSlotsCount(8)}, {b.GetSpellSlotsCount(9)}; {now.Count - before} hidden spell slots back, {lost.Count} prepared spells ready again as in the save, {ready.Count(s => s.SpellShell != null && !now.Contains(s))} spells gone");
            }
            kept.Clear(); filled.Clear();
        }
        [HarmonyPatch(typeof(Spellbook), nameof(Spellbook.GetSpellsPerDay))]
        static class LikeAPlayer {
            static void Postfix(Spellbook __instance, int spellLevel, ref int __result) {
                var u = __instance.Owner; if (__result <= 0 || spellLevel <= 0 || u == null || u.IsPlayerFaction || __instance.IsStandaloneMythic || !Duel.Active || !Duel.Guests.Contains(u.Unit)) return;
                var score = u.Stats.GetStat(__instance.Blueprint.CastingAttribute) as ModifiableValueAttributeStat; if (score == null) return;
                int Bonus(int value) { int over = (value - 10) / 2 - spellLevel; return over < 0 ? 0 : over / 4 + 1; }       // the same count as in the game
                __result += Bonus(score.CalculatePermanentValueWithoutTempBuffs()) - Bonus(score.BaseValue);
            }
        }
        // The game never dismembers the player's main character (UnitEntityView.ShouldDismember), because a dismembered body is gone 2.5 seconds later: nobody can raise it, and it does not return by itself.
        // The guest is a main character as well, but for the game only the host is. Until 2026-12-28 a guest could lose his second life that way: Fan Angel did not come back into the fight after her Final Revelation (seen 2 times).
        // The clones of a Swarm are not protected in the game either, on both sides.
        [HarmonyPatch(typeof(Kingmaker.View.UnitEntityView), "ShouldDismember")]
        static class InOnePiece {
            static bool Prefix(Kingmaker.View.UnitEntityView __instance, ref bool __result) {
                if (!Duel.Active || __instance.EntityData == null || __instance.EntityData != Duel.Guest) return true;
                __result = false; return false;
            }
        }
        // Knowledge (World) 1 of the Trickster adds half his mythic rank to every skill check of the player's party (the game asks whether the unit is in Player.PartyAndPets), whoever owns the trick.
        // So as the guest Fan Ghost had 5 less on Persuasion, Mobility and Athletics than as the host until 2026-12-28, and his trick helped the host. A guest's trick helps the guest's side.
        [HarmonyPatch(typeof(Kingmaker.Designers.Mechanics.Facts.TricksterKnowledgeWorldSkillBonus), "OnEventAboutToTrigger", typeof(Kingmaker.RuleSystem.Rules.RuleSkillCheck))]
        static class HisOwnSide {
            static readonly System.Reflection.MethodInfo Owner = AccessTools.PropertyGetter(typeof(Kingmaker.Designers.Mechanics.Facts.TricksterKnowledgeWorldSkillBonus), "Owner");
            static bool Prefix(Kingmaker.Designers.Mechanics.Facts.TricksterKnowledgeWorldSkillBonus __instance, Kingmaker.RuleSystem.Rules.RuleSkillCheck evt) {
                var owner = Owner.Invoke(__instance, null) as UnitEntityData; if (!Duel.Active || owner == null || !Duel.Guests.Contains(owner)) return true;
                var stat = evt.Initiator.Stats.GetStat(evt.StatType);
                if (stat != null && Duel.Guests.Contains(evt.Initiator)) evt.AddTemporaryModifier(stat.AddModifier(owner.Progression.MythicLevel / 2, Kingmaker.Enums.ModifierDescriptor.UntypedStackable));
                return false;
            }
        }
        // A metamagic version of a known spell, made by the game's own builder: only with metamagic feats the character has, and the game works out the level. See Side.Versions
        public static void Version(UnitEntityData u, string what) {
            var m = System.Text.RegularExpressions.Regex.Match(what, @"^(\w+)#(\d+)@(\d+)$"); var mask = (Metamagic)int.Parse(m.Groups[2].Value); var level = int.Parse(m.Groups[3].Value);
            foreach (var book in u.Descriptor.Spellbooks) {
                var known = Enumerable.Range(0, 11).SelectMany(x => book.GetKnownSpells(x)).FirstOrDefault(a => a.Blueprint.AssetGuid.ToString() == m.Groups[1].Value); if (known == null) continue;
                if (book.GetCustomSpells(level).Any(a => a.Blueprint == known.Blueprint && a.MetamagicData != null && a.MetamagicData.MetamagicMask == mask)) return;
                var made = new MetamagicBuilder(book, known);
                foreach (var feat in made.KnownMetamagicFeatures.Where(f => { var c = f.Blueprint.GetComponent<Kingmaker.UnitLogic.FactLogic.AddMetamagicFeat>(); return c != null && (mask & c.Metamagic) != 0; }).ToList()) made.AddMetamagic(feat);
                if (made.ResultSpellLevel != level || made.ResultAbilityData == null) { Duel.Log($"{u.CharacterName}: {known.Name} with {mask} is level {made.ResultSpellLevel}, not {level}"); return; }
                book.AddCustomSpell(made.ResultAbilityData); Duel.Log($"{u.CharacterName}: {known.Name} [{mask}] is ready on level {level}"); return;
            }
            Duel.Log($"{u.CharacterName} does not know the spell of {what}");
        }
        // TEST ONLY, in memory: "<spell id>#<metamagic mask>@<slot level> x<number>", see Side.TestSlots
        public static void Fill(UnitEntityData u, string what) {
            var m = System.Text.RegularExpressions.Regex.Match(what, @"^(\w+)#(\d+)@(\d+) x(\d+)$"); var level = int.Parse(m.Groups[3].Value); var count = int.Parse(m.Groups[4].Value);
            var spell = ResourcesLibrary.TryGetBlueprint<BlueprintAbility>(BlueprintGuid.Parse(m.Groups[1].Value)); var book = u.Descriptor.Spellbooks.FirstOrDefault(b => b.Blueprint.MemorizeSpells && !b.Blueprint.IsMythic);
            if (spell == null || book == null) { Duel.Log($"test slots: {u.CharacterName}: no {(book == null ? "prepared book" : "spell " + what)}"); return; }
            book.OppositionSchools.Remove(spell.School); var list = ((List<SpellSlot>[])Slots.GetValue(book))[level]; int n = 0;
            var data = new AbilityData(spell, book, level) { MetamagicData = new MetamagicData() };
            foreach (Metamagic x in Enum.GetValues(typeof(Metamagic))) if ((int)x != 0 && (int.Parse(m.Groups[2].Value) & (int)x) == (int)x) data.MetamagicData.Add(x);
            book.AddCustomSpell(data);                                                                  // Wrath Tactics finds a metamagic version only among those of the book
            foreach (var s in list.Where(s => s.Type == SpellSlotType.Common && !filled.Contains(s)).Take(count).ToList()) { filled.Add(s); s.LinkedSlots = null; s.IsOpposition = false; s.SpellShell = data; s.Available = true; n++; }
            Duel.Log($"TEST ONLY, for this fight: {u.CharacterName} has {n} x {spell.name} [{m.Groups[2].Value}] on level {book.GetSpellLevel(data)}, ready: {book.GetAvailableForCastSpellCount(data)}");
        }
    }
}
