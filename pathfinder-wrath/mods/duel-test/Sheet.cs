// order.txt "sheet": writes the character sheet of the main character into the log, as it is at the moment, buffs included. Reads only.
using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using Kingmaker;
using Kingmaker.EntitySystem.Entities;
using Kingmaker.EntitySystem.Stats;
using Kingmaker.RuleSystem;
using Kingmaker.RuleSystem.Rules;
using Kingmaker.RuleSystem.Rules.Damage;
using Kingmaker.UI.Common;

namespace DuelTest {
    public static class Sheet {
        public static void Write(UnitEntityData u) {
            if (u == null) { Duel.Log("sheet: no character"); return; }
            var s = u.Descriptor.Stats;
            Duel.Log($"sheet: {u.CharacterName}, buffs {u.Buffs.Enumerable.Count(b => !b.Blueprint.IsHiddenInUI)}, HP {u.HPLeft}/{s.HitPoints.ModifiedValue}, temporary {s.TemporaryHitPoints.ModifiedValue}, "
                + $"AC {s.AC.ModifiedValue}, flat-footed {s.AC.FlatFooted}, touch {s.AC.Touch}, saves {s.SaveFortitude.ModifiedValue}/{s.SaveReflex.ModifiedValue}/{s.SaveWill.ModifiedValue}, initiative {s.Initiative.ModifiedValue}, speed {s.Speed.ModifiedValue}, SR {UIUtilityUnit.GetSpellResistanceValue(u.Descriptor)}");
            Duel.Log("sheet: " + string.Join(", ", new[] { StatType.Strength, StatType.Dexterity, StatType.Constitution, StatType.Intelligence, StatType.Wisdom, StatType.Charisma }.Select(t => $"{t} {s.GetStat(t).ModifiedValue}"))
                + $"; base attack bonus {s.BaseAttackBonus.ModifiedValue}; CMD {Rulebook.Trigger(new RuleCalculateCMD(u, u, CombatManeuver.Trip)).Result}");
            Duel.Log("sheet: skills " + string.Join(", ", Enum.GetValues(typeof(StatType)).Cast<StatType>().Where(t => t.ToString().StartsWith("Skill")).Select(t => $"{t.ToString().Substring(5)} {s.GetStat(t)?.ModifiedValue}")));
            var weapon = u.Body.PrimaryHand?.MaybeWeapon;
            if (weapon != null) {
                var w = Rulebook.Trigger(new RuleCalculateWeaponStats(u, weapon, null, null)); var n = Rulebook.Trigger(new RuleCalculateAttacksCount(u)).Result.PrimaryHand;
                var a = Rulebook.Trigger(new RuleCalculateAttackBonusWithoutTarget(u, weapon, 0));
                Duel.Log($"sheet: {weapon.Name}: first attack +{a.Result}, attacks: {n.MainAttacks} main, {n.AdditionalAttacks} additional, {n.HasteAttacks} haste, {n.PenalizedAttacks} penalized; critical {w.CriticalEdge}-20 x{w.CriticalMultiplier}; damage "
                    + string.Join(" + ", w.DamageDescription.Select(d => $"{d.ModifiedDiceFormula} + {d.Bonus} {d.TypeDescription.Type}")));
                Duel.Log("sheet: attack bonus from " + string.Join(", ", a.AllBonuses.Select(b => $"{b.Value:+0;-0} {b.Fact?.Name ?? b.Stat.ToString()} {b.Descriptor}")));
            }
            foreach (var x in u.Descriptor.Abilities.RawFacts.Where(f => f.Blueprint.name.Contains("Breath"))) Duel.Log($"sheet: {x.Name} DC {x.Data.CalculateParams().DC}");
            foreach (var b in u.Spellbooks)
                Duel.Log($"sheet: {b.Blueprint.name}, caster level {b.CasterLevel}, concentration {b.GetConcentration()}{(b.Blueprint.Spontaneous ? ", slots left " + string.Join(" ", Enumerable.Range(1, 9).Select(l => $"{b.GetSpontaneousSlots(l)}/{b.GetSpellsPerDay(l)}")) : "")}: " + string.Join(", ", Enumerable.Range(6, 5).SelectMany(l => b.GetKnownSpells(l)).Select(k => $"{k.Name} {k.CalculateParams().DC}")));
            Duel.Log("sheet: buffs " + string.Join(", ", u.Buffs.Enumerable.Where(b => !b.Blueprint.IsHiddenInUI).Select(b => b.Name)));
        }
    }
}
