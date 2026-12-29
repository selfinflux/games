// order.txt "scan": what the monsters of the game really have on the chosen difficulty. Every monster named in scan.txt (one blueprint id a line) is made once, far from the character and with the game paused;
// its numbers go into scan.jsonl, and it is taken away again. Nobody fights and nothing is saved.
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using Kingmaker;
using Kingmaker.Blueprints;
using Kingmaker.Blueprints.Root;
using Kingmaker.EntitySystem.Entities;
using Kingmaker.EntitySystem.Stats;
using Kingmaker.Items;
using Kingmaker.RuleSystem;
using Kingmaker.RuleSystem.Rules;
using Kingmaker.RuleSystem.Rules.Damage;
using Kingmaker.Settings;
using Kingmaker.UI.Common;
using Kingmaker.UnitLogic;
using Kingmaker.View;
using Newtonsoft.Json;
using UnityEngine;

namespace DuelTest {
    public static class Scan {
        static int dc;                      // what the difficulty adds to the DC of a skill check

        public static IEnumerator All() {
            var hero = Game.Instance.Player.MainCharacter.Value; var state = Game.Instance.State.LoadedAreaState.MainState;
            var preset = BlueprintRoot.Instance.DifficultyList.GetAdjustmentPreset(SettingsRoot.Difficulty.StatsAdjustments);
            dc = preset.SkillCheckDCBonus;
            Duel.Log("scan: this difficulty: " + string.Join(", ", preset.GetType().GetFields(BindingFlags.Public | BindingFlags.Instance).Select(f => f.Name + " " + f.GetValue(preset))));
            var ids = File.ReadAllLines(Path.Combine(Main.Entry.Path, "scan.txt")).Select(l => l.Trim().Split(' ')[0]).Where(l => l.Length == 32).ToList();
            var file = Path.Combine(Main.Entry.Path, "scan.jsonl"); if (File.Exists(file)) File.Delete(file);
            var place = ObstacleAnalyzer.GetNearestNode(hero.Position + Vector3.forward * 25f).position; int n = 0, bad = 0;
            foreach (var id in ids) {
                Game.Instance.IsPaused = true; n++;
                UnitEntityData u = null; string error = null;
                try {
                    var blueprint = ResourcesLibrary.TryGetBlueprint<BlueprintUnit>(id);
                    if (blueprint == null) error = "no such monster"; else u = Game.Instance.EntityCreator.SpawnUnit(blueprint, place, Quaternion.identity, state);
                } catch (Exception ex) { error = ex.GetType().Name + " " + ex.Message; }
                for (int i = 0; i < 3; i++) yield return $"scan {n}/{ids.Count}";
                if (u != null) try { File.AppendAllText(file, JsonConvert.SerializeObject(Read(u, id)) + "\n"); } catch (Exception ex) { error = ex.GetType().Name + " " + ex.Message; }
                if (error != null) { bad++; Duel.Log($"scan: {id}: {error}"); }
                try { u?.MarkForDestroy(); } catch (Exception ex) { Duel.Log($"scan: {id} stays: {ex.Message}"); }
                yield return $"scan {n}/{ids.Count}";
            }
            Duel.Log($"=== scan over: {n - bad} of {n} monsters");
        }

        // order.txt "arms": the numbers of the character with each weapon named in arms.txt, one after the other in the main hand, as he stands there (buffs, stances, other gear). Nothing is saved.
        public static IEnumerator Arms() {
            var hero = Game.Instance.Player.MainCharacter.Value;
            foreach (var id in File.ReadAllLines(Path.Combine(Main.Entry.Path, "arms.txt")).Select(l => l.Trim().Split(' ')[0]).Where(l => l.Length == 32)) {
                Game.Instance.IsPaused = true; string error = null;
                try {
                    var slot = hero.Body.PrimaryHand; slot.RemoveItem();
                    var item = (ItemEntityWeapon)ResourcesLibrary.TryGetBlueprint<Kingmaker.Blueprints.Items.Weapons.BlueprintItemWeapon>(id).CreateEntity();
                    Game.Instance.Player.Inventory.Add(item); slot.InsertItem(item);
                } catch (Exception ex) { error = ex.GetType().Name + " " + ex.Message; }
                for (int i = 0; i < 5; i++) yield return "arms";
                try { var w = hero.Body.PrimaryHand.MaybeWeapon; var n = Rulebook.Trigger(new RuleCalculateAttacksCount(hero)).Result.PrimaryHand;
                    Duel.Log("arms: " + JsonConvert.SerializeObject(Weapon(hero, w, "main")) + $", attacks {n.MainAttacks} + {n.AdditionalAttacks} + {n.HasteAttacks} + {n.PenalizedAttacks}, initiative {hero.Stats.Initiative.ModifiedValue}");
                } catch (Exception ex) { error = ex.GetType().Name + " " + ex.Message; }
                if (error != null) Duel.Log($"arms: {id}: {error}");
            }
            foreach (var b in hero.Descriptor.Buffs.Enumerable.Where(b => !b.Blueprint.IsHiddenInUI).OrderBy(b => b.TimeLeft))
                Duel.Log($"buff: {b.Name} | {b.Blueprint.name} | {(b.IsPermanent ? "permanent" : Math.Round(b.TimeLeft.TotalMinutes, 1) + " minutes")}");
            Duel.Log("=== arms over");
        }

        static object Weapon(UnitEntityData u, ItemEntityWeapon w, string hand) {
            var stats = Rulebook.Trigger(new RuleCalculateWeaponStats(u, w, null, null)); var a = Rulebook.Trigger(new RuleCalculateAttackBonusWithoutTarget(u, w, 0));
            return new { hand, name = w.Blueprint.name, bonus = a.Result, range = w.Blueprint.IsRanged ? "ranged" : "melee", critical = $"{stats.CriticalEdge}-20 x{stats.CriticalMultiplier}",
                average = Math.Round(stats.DamageDescription.Sum(d => d.ModifiedDiceFormula.Rolls * (d.ModifiedDiceFormula.Dice.Sides() + 1) / 2f + d.Bonus), 1), damage = string.Join(" + ", stats.DamageDescription.Select(d => $"{d.ModifiedDiceFormula} + {d.Bonus} {d.TypeDescription.Type}")) };
        }

        static object Read(UnitEntityData u, string id) {
            var s = u.Descriptor.Stats; var weapons = new List<object>();
            var bodies = new List<(ItemEntityWeapon W, string Hand)> { (u.Body.PrimaryHand?.MaybeWeapon, "primary"), (u.Body.SecondaryHand?.MaybeWeapon, "secondary") };
            bodies.AddRange(u.Body.AdditionalLimbs.Select(l => (l.MaybeWeapon, "limb")));
            foreach (var x in bodies.Where(x => x.W != null)) try { weapons.Add(Weapon(u, x.W, x.Hand)); } catch (Exception ex) { weapons.Add(new { hand = x.Hand, name = x.W.Blueprint.name, bonus = 0, error = ex.Message }); }
            var count = Rulebook.Trigger(new RuleCalculateAttacksCount(u)).Result.PrimaryHand;
            return new {
                id, name = u.CharacterName, blueprint = u.Blueprint.name, cr = u.Blueprint.CR, level = u.Descriptor.Progression.CharacterLevel, mythic = u.Descriptor.Progression.MythicLevel, type = u.Blueprint.Type?.name,
                hp = u.MaxHP, ac = s.AC.ModifiedValue, flat = s.AC.FlatFooted, touch = s.AC.Touch, armor = s.AC.Modifiers.GroupBy(m => m.ModDescriptor.ToString()).ToDictionary(g => g.Key, g => g.Sum(m => m.ModValue)),
                fortitude = s.SaveFortitude.ModifiedValue, reflex = s.SaveReflex.ModifiedValue, will = s.SaveWill.ModifiedValue, resistance = UIUtilityUnit.GetSpellResistanceValue(u.Descriptor), initiative = s.Initiative.ModifiedValue, speed = s.Speed.ModifiedValue,
                strength = s.Strength.Bonus, dexterity = s.Dexterity.Bonus, constitution = s.Constitution.Bonus, charisma = s.Charisma.Bonus, faction = u.Descriptor.Faction?.name, enemy = u.IsPlayersEnemy,
                wisdom = s.Wisdom.Bonus, demoralize = 10 + u.Descriptor.Progression.CharacterLevel + s.Wisdom.Bonus + dc, attack = s.BaseAttackBonus.ModifiedValue, attacks = count.MainAttacks + count.AdditionalAttacks + count.HasteAttacks + count.PenalizedAttacks, weapons,
                size = u.Descriptor.State.Size.ToString(), abilities = u.Descriptor.Abilities.RawFacts.Select(f => { try { return f.Blueprint.name + " " + f.Data.CalculateParams().DC; } catch { return f.Blueprint.name; } }).ToList(),
                spells = u.Descriptor.Spellbooks.SelectMany(b => b.GetAllMemorizedSpells().Select(m => m.SpellShell).Where(x => x != null).Concat(b.GetAllKnownSpells())).Where(x => x.SpellLevel >= 4).Select(x => { try { return x.Blueprint.name + " " + x.SpellLevel + " " + x.CalculateParams().DC; } catch { return x.Blueprint.name; } }).Distinct().ToList(),
                facts = u.Facts.List.Select(f => f.Blueprint?.name).Where(f => f != null).Distinct().ToList()
            };
        }
    }
}
