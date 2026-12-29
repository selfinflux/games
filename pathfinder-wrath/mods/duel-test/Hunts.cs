// Fights against monsters, to test the rules a character uses in normal play: order.txt "hunts". Each hunt loads the save of side A, puts groups of monsters of the game
// in front of the character, one group after the other without a rest, and writes into the log how it went. Whoever is in the party of the save takes part, pets too.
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
        public string Rules;                // a file in this mod's folder with the rules of everybody who takes part, in memory only; empty: the rules the game uses
        public bool Alone;                  // leave the companions of the party out
        public List<List<string>> Waves = new List<List<string>>();   // the monsters of each group, by the id of their blueprint
        public float Distance = 12f;        // meters from the character to the monsters when they appear; she then walks up to them
        public float MaxSeconds = 180f;     // for one group
        public List<string> Put = new List<string>();                 // other gear for this hunt alone, like Put of a duel: "neck:<item id>"
        public int? WeaponSet;              // the weapon set in his hands, 0 to 3; empty: as in the save
    }

    public static class Hunts {
        public static bool On;
        public static UnitEntityData Hero;
        public static readonly List<UnitEntityData> Team = new List<UnitEntityData>();       // the hero first, then the companions and all pets
        // what each of the team did in this fight
        public class Tally { public int Dealt, Taken, Kills, Deaths, Least = int.MaxValue; public bool Down; public readonly SortedDictionary<string, int> Casts = new SortedDictionary<string, int>(); }
        public static readonly Dictionary<UnitEntityData, Tally> Tallies = new Dictionary<UnitEntityData, Tally>();
        static int bySelf;                  // damage the monsters did to themselves: whoever is locked for a whole round strikes a coup de grace at himself
        public static readonly List<UnitEntityData> Mobs = new List<UnitEntityData>();
        public static readonly SortedDictionary<string, int> Casts = new SortedDictionary<string, int>();
        public static int Dealt, Taken; public static float GameOverAt = -1;
        static Recorder recorder;

        public static bool Known(UnitEntityData u) => On && u != null && (Team.Contains(u) || Mobs.Contains(u));
        public static void Damage(UnitEntityData from, UnitEntityData to, int n) {
            if (to == Hero) Taken += n; else if (from == Hero) Dealt += n;
            if (Tallies.TryGetValue(to, out var his)) his.Taken += n; else if (from == to) bySelf += n; else if (from != null && Tallies.TryGetValue(from, out var t)) { t.Dealt += n; if (to.HPLeft <= 0 && to.HPLeft + n > 0) t.Kills++; }
        }
        public static void Cast(UnitEntityData who, string what) {
            if (who == Hero) Casts[what] = Casts.TryGetValue(what, out var n) ? n + 1 : 1;
            if (who != null && Tallies.TryGetValue(who, out var t)) t.Casts[what] = t.Casts.TryGetValue(what, out var k) ? k + 1 : 1;
        }
        static bool Pet(UnitEntityData u) => u.Get<UnitPartPet>() != null;
        static string F(float x) => x.ToString("F1", CultureInfo.InvariantCulture);
        static bool Lives(UnitEntityData u) => u.Descriptor.State.IsConscious && u.IsInGame;

        public static void Finish() {
            if (recorder != null) { Kingmaker.PubSubSystem.EventBus.Unsubscribe(recorder); recorder = null; }
            On = false; Hero = null; Mobs.Clear(); Team.Clear(); Tallies.Clear(); Duel.HostTeam.Clear(); Duel.Host = null;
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
            On = true; Hero = Duel.Host = Game.Instance.Player.MainCharacter.Value; Game.Instance.IsPaused = true;
            Team.Clear(); Team.Add(Hero); Team.AddRange(Game.Instance.Player.PartyAndPets.Where(u => u != Hero && u.IsInGame).OrderBy(u => Pet(u) ? 1 : 0));
            if (hunt.Alone) foreach (var u in Team.Where(u => u != Hero && !(Pet(u) && u.Master == Hero)).ToList()) { u.IsInGame = false; Team.Remove(u); }
            Duel.HostTeam.AddRange(Team);
            if (c.Arena != null) {
                Hero.Translocate(ObstacleAnalyzer.GetNearestNode(new Vector3(c.Arena[0], c.Arena[1], c.Arena[2])).position, 0f);
                Game.Instance.UI.GetCameraRig()?.ScrollTo(Hero.Position);
                for (int i = 1; i < Team.Count; i++)      // the others behind him, three in a row
                    Team[i].Translocate(ObstacleAnalyzer.GetNearestNode(Hero.Position + new Vector3(((i - 1) % 3 - 1) * 2.5f, 0, -3f - (i - 1) / 3 * 2.5f)).position, 0f);
            }
            Duel.ClearArena();
            if (hunt.Rules != null) WrathTacticsBridge.AddRules(c.A, Path.Combine(Main.Entry.Path, hunt.Rules));
            foreach (var what in hunt.Put) Duel.PutOn(Hero, what);
            if (hunt.WeaponSet is int set) Hero.Body.CurrentHandEquipmentSetIndex = set;
            for (int i = 0; i < 60; i++) yield return hunt.Name + " - settling";
            recorder = new Recorder(); Kingmaker.PubSubSystem.EventBus.Subscribe(recorder);
            Recorder.T0 = Duel.Now; foreach (var u in Team) Recorder.State("start", u); Duel.Log($"the game's own AI is ON for: {string.Join(", ", Team.Where(u => u.IsAIEnabled).Select(u => u.CharacterName))}; slots: " + Slots());

            for (int w = 0; w < hunt.Waves.Count; w++) {
                string title = $"{hunt.Name} {w + 1}/{hunt.Waves.Count}";
                Mobs.Clear(); Casts.Clear(); Dealt = Taken = bySelf = 0; GameOverAt = -1; Recorder.ClearSwings(); Tallies.Clear(); foreach (var u in Team) Tallies[u] = new Tally();
                Spawn(hunt.Waves[w], hunt.Distance);
                Recorder.T0 = Duel.Now;
                foreach (var m in Mobs) Duel.Log($"enemy {m.Blueprint.name} CR {m.Blueprint.CR}: HP {m.MaxHP}, AC {m.Stats.AC.ModifiedValue}, saves {m.Stats.SaveFortitude.ModifiedValue}/{m.Stats.SaveReflex.ModifiedValue}/{m.Stats.SaveWill.ModifiedValue}, "
                    + $"{(m.Get<UnitPartSpellResistance>() == null ? "no spell resistance" : "spell resistance")}, type {m.Descriptor.Blueprint.Type?.name}, {F(m.DistanceTo(Hero))} m, enemy={m.IsPlayersEnemy}");
                float t0 = Duel.Now, next = t0 + 6, down = -1, out_ = -1, won = -1, pausedAt = -1, contact = -1; int least = Hero.HPLeft, deaths = 0; bool wasDown = false, party = Team.Any(u => u != Hero && !Pet(u));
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
                    foreach (var k in Tallies) { k.Value.Least = Mathf.Min(k.Value.Least, k.Key.HPLeft); bool lies = !k.Key.Descriptor.State.IsConscious; if (lies && !k.Value.Down) k.Value.Deaths++; k.Value.Down = lies; }
                    if (isDown && !wasDown) { deaths++; down = t; } if (!isDown) down = -1; wasDown = isDown;
                    won = Mobs.Any(Lives) ? -1 : won < 0 ? t : won;
                    out_ = Team.Where(u => !Pet(u)).Any(Lives) ? -1 : out_ < 0 ? t : out_;       // nobody of the party stands
                    if (t >= next) { next = t + 6; foreach (var u in Team) Recorder.State("round", u); foreach (var m in Mobs.Where(Lives)) Recorder.State("enemy", m); }
                    if (won >= 0 && t - won > 1.5f && (!isDown || party)) result = $"won after {F(won - (contact < 0 ? t0 : contact))} s";
                    else if (party ? out_ >= 0 && t - out_ > 6f : down >= 0 && t - down > c.DeadSeconds) result = $"LOST, dead after {F((party ? out_ : down) - (contact < 0 ? t0 : contact))} s";
                    else if (t - t0 > hunt.MaxSeconds) result = "TIME LIMIT";
                }
                foreach (var u in Team) Recorder.State("end", u); Recorder.WriteSwings();
                foreach (var k in Tallies) Duel.Log($"member {k.Key.CharacterName}: dealt {k.Value.Dealt}, kills {k.Value.Kills}, taken {k.Value.Taken}, lowest {k.Value.Least}/{k.Key.MaxHP}, fell {k.Value.Deaths} times{(k.Value.Down ? ", DOWN at the end" : "")}; casts {string.Join(", ", k.Value.Casts.Select(x => x.Key + " " + x.Value))}");
                Duel.Log($"the monsters did {bySelf} damage to themselves");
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
