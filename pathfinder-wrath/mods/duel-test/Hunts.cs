// Fights against monsters, to test the rules a character uses in normal play: order.txt "hunts". Each hunt loads the save of side A, puts groups of monsters of the game
// in front of the character, one group after the other without a rest, and writes into the log how it went.
// Nothing of the duels' fair conditions applies: the monsters are played by the game's own AI, with the difficulty of the save.
using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using HarmonyLib;
using Kingmaker;
using Kingmaker.Blueprints;
using Kingmaker.EntitySystem.Entities;
using Kingmaker.RuleSystem.Rules;
using Kingmaker.RuleSystem.Rules.Abilities;
using Kingmaker.RuleSystem.Rules.Damage;
using Kingmaker.UnitLogic;
using Kingmaker.UnitLogic.Commands;
using Kingmaker.UnitLogic.Parts;
using Kingmaker.View;
using UnityEngine;

namespace DuelTest {
    public class Hunt {
        public string Name;
        public string Save;                 // empty: the save of side A
        public string Rules;                // a file in this mod's folder, in memory only; empty: the rules the game uses
        public List<List<string>> Waves = new List<List<string>>();   // the monsters of each group, by the id of their blueprint
        public float Distance = 12f;        // meters from the character to the monsters when they appear; she then walks up to them
        public float MaxSeconds = 180f;     // for one group
    }

    public static class Hunts {
        public static bool On;
        public static UnitEntityData Hero;
        public static readonly List<UnitEntityData> Mobs = new List<UnitEntityData>();
        public static readonly SortedDictionary<string, int> Casts = new SortedDictionary<string, int>();
        public static int Dealt, Taken; public static float GameOverAt = -1;
        static Recorder recorder;

        public static bool Known(UnitEntityData u) => On && u != null && (u == Hero || Mobs.Contains(u));
        static string F(float x) => x.ToString("F1", CultureInfo.InvariantCulture);
        static bool Lives(UnitEntityData u) => u.Descriptor.State.IsConscious && u.IsInGame;

        public static void Finish() {
            if (recorder != null) { Kingmaker.PubSubSystem.EventBus.Unsubscribe(recorder); recorder = null; }
            On = false; Hero = null; Mobs.Clear(); Duel.HostTeam.Clear(); Duel.Host = null;
        }

        public static IEnumerator All(Config c) {
            foreach (var hunt in c.Hunts) {
                foreach (var step in One(c, hunt)) yield return step;
                Finish();
            }
            Duel.Log("=== hunts over");
            if (!string.IsNullOrEmpty(c.AfterSeries)) foreach (var step in Duel.Load(Duel.FindSave(c.AfterSeries), null)) yield return "hunts over, loading " + c.AfterSeries;
        }

        static IEnumerable One(Config c, Hunt hunt) {
            Duel.Log($"=== hunt \"{hunt.Name}\": rules from {hunt.Rules ?? "the game"}");
            foreach (var x in Duel.Load(Duel.FindSave(hunt.Save ?? c.A.Save), c.A.UnitId)) yield return hunt.Name + " - loading";
            On = true; Hero = Duel.Host = Game.Instance.Player.MainCharacter.Value; Duel.HostTeam.Add(Hero); Game.Instance.IsPaused = true;
            if (c.Arena != null) {
                Hero.Translocate(ObstacleAnalyzer.GetNearestNode(new Vector3(c.Arena[0], c.Arena[1], c.Arena[2])).position, 0f);
                Game.Instance.UI.GetCameraRig()?.ScrollTo(Hero.Position);
            }
            Duel.ClearArena();
            if (hunt.Rules != null) WrathTacticsBridge.AddRules(c.A, Path.Combine(Main.Entry.Path, hunt.Rules));
            for (int i = 0; i < 60; i++) yield return hunt.Name + " - settling";
            recorder = new Recorder(); Kingmaker.PubSubSystem.EventBus.Subscribe(recorder);
            Recorder.T0 = Duel.Now; Recorder.State("start", Hero); Duel.Log($"the game's own AI is {(Hero.IsAIEnabled ? "ON" : "off")}; slots: " + Slots());

            for (int w = 0; w < hunt.Waves.Count; w++) {
                string title = $"{hunt.Name} {w + 1}/{hunt.Waves.Count}";
                Mobs.Clear(); Casts.Clear(); Dealt = Taken = 0; GameOverAt = -1; Recorder.ClearSwings();
                Spawn(hunt.Waves[w], hunt.Distance);
                Recorder.T0 = Duel.Now;
                foreach (var m in Mobs) Duel.Log($"enemy {m.Blueprint.name} CR {m.Blueprint.CR}: HP {m.MaxHP}, AC {m.Stats.AC.ModifiedValue}, saves {m.Stats.SaveFortitude.ModifiedValue}/{m.Stats.SaveReflex.ModifiedValue}/{m.Stats.SaveWill.ModifiedValue}, "
                    + $"{(m.Get<UnitPartSpellResistance>() == null ? "no spell resistance" : "spell resistance")}, type {m.Descriptor.Blueprint.Type?.name}, {F(m.DistanceTo(Hero))} m, enemy={m.IsPlayersEnemy}");
                float t0 = Duel.Now, next = t0 + 6, down = -1, won = -1, pausedAt = -1, contact = -1; int least = Hero.HPLeft, deaths = 0; bool wasDown = false;
                Game.Instance.IsPaused = false;
                string result = null;
                while (result == null) {
                    yield return title + $" - {Duel.Now - t0:F0} s";
                    if (Game.Instance.IsPaused) {
                        if (pausedAt < 0) pausedAt = Time.realtimeSinceStartup;
                        if (Time.realtimeSinceStartup - pausedAt > 0.5f) { Game.Instance.IsPaused = false; pausedAt = -1; }
                    }
                    float t = Duel.Now; bool isDown = !Hero.Descriptor.State.IsConscious;
                    if (contact < 0 && Hero.IsInCombat) { contact = t; Duel.Log($"contact after {F(t - t0)} s, nearest enemy {F(Mobs.Min(m => m.DistanceTo(Hero)))} m away"); }
                    if (contact < 0 && t - t0 > 1f && Hero.Commands.Empty) {   // as a player does: walk up to them until one side notices the other
                        var near = Mobs.Where(Lives).OrderBy(m => m.DistanceTo(Hero)).FirstOrDefault();
                        if (near != null) Hero.Commands.Run(new UnitMoveTo(near.Position, 2f));
                    }
                    least = Mathf.Min(least, Hero.HPLeft);
                    if (isDown && !wasDown) { deaths++; down = t; } if (!isDown) down = -1; wasDown = isDown;
                    won = Mobs.Any(Lives) ? -1 : won < 0 ? t : won;
                    if (t >= next) { next = t + 6; Recorder.State("round", Hero); foreach (var m in Mobs.Where(Lives)) Recorder.State("enemy", m); }
                    if (won >= 0 && t - won > 1.5f && !isDown) result = $"won after {F(won - (contact < 0 ? t0 : contact))} s";
                    else if (down >= 0 && t - down > c.DeadSeconds) result = $"LOST, dead after {F(down - (contact < 0 ? t0 : contact))} s";
                    else if (t - t0 > hunt.MaxSeconds) result = "TIME LIMIT";
                }
                Recorder.State("end", Hero); Recorder.WriteSwings();
                Duel.Log($"--- HUNT {title}: {result}; HP {Hero.HPLeft}/{Hero.MaxHP}, lowest {least}, deaths {deaths}{(GameOverAt >= 0 ? $" (without the mod the game would have been lost at {F(GameOverAt - t0)} s)" : "")}, dealt {Dealt}, taken {Taken}, "
                    + $"left {string.Join(", ", Mobs.Where(Lives).Select(m => m.Blueprint.name + " " + m.HPLeft))}; casts {string.Join(", ", Casts.Select(k => k.Key + " " + k.Value))}; slots {Slots()}");
                if (!result.StartsWith("won")) break;
                foreach (var m in Mobs) m.IsInGame = false;
                for (float t = Duel.Now; Duel.Now - t < 8f;) { if (Game.Instance.IsPaused) Game.Instance.IsPaused = false; yield return title + " - after the fight"; }
            }
        }

        // The monsters stand side by side, 3 m apart, on an arc in front of the character, and belong to one group, so that all of them notice the fight at once.
        static void Spawn(List<string> ids, float distance) {
            var state = Game.Instance.State.LoadedAreaState.MainState; string group = Guid.NewGuid().ToString();
            var mobs = ResourcesLibrary.TryGetBlueprint<BlueprintFaction>("0f539babafb47fe4586b719d02aff7c4");
            float step = Mathf.Min(360f / ids.Count, 3f / distance * Mathf.Rad2Deg);
            for (int i = 0; i < ids.Count; i++) {
                var blueprint = ResourcesLibrary.TryGetBlueprint<BlueprintUnit>(ids[i]);
                if (blueprint == null) throw new Exception("no such monster: " + ids[i]);
                var place = ObstacleAnalyzer.GetNearestNode(Hero.Position + Quaternion.Euler(0, Hero.Orientation + (i - (ids.Count - 1) / 2f) * step, 0) * Vector3.forward * distance).position;
                var look = Hero.Position - place; look.y = 0;
                var unit = Game.Instance.EntityCreator.SpawnUnit(blueprint, place, Quaternion.LookRotation(look), state);
                if (unit == null) throw new Exception("the game could not make " + blueprint.name);
                if (!unit.IsPlayersEnemy) unit.SwitchFactions(mobs);
                unit.GroupId = group; Mobs.Add(unit);
            }
        }

        // What is left of the day: free slots by spellbook and level, charges of the rods and usable items.
        static string Slots() {
            var books = Hero.Descriptor.Spellbooks.Select(b => b.Blueprint.name.Replace("Spellbook", "") + " " + string.Join("/", Enumerable.Range(1, 10).Select(l => b.GetSpontaneousSlots(l))));
            var items = Hero.Inventory.Items.Where(i => i.Blueprint is Kingmaker.Blueprints.Items.Equipment.BlueprintItemEquipmentUsable).GroupBy(i => i.Blueprint.name).Select(g => $"{g.Key} {g.Sum(i => i.Count)}x{g.Sum(i => i.Charges)}");
            return string.Join("; ", books) + " | " + string.Join(", ", items);
        }
    }

    [HarmonyPatch(typeof(Player), nameof(Player.GameOver))]
    static class SayGameOver {
        static bool Prefix() {
            if (!Hunts.On) return true;
            if (Hunts.GameOverAt < 0) { Hunts.GameOverAt = Duel.Now; Duel.Log("GAME OVER here without the mod"); }
            return false;
        }
    }
}
