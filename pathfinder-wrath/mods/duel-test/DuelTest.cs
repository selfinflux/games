// Duel Test: lets the main characters of 2 saves fight each other, both driven by their own Wrath Tactics rules.
// The guest is taken out of his save file as he is (spells, items, buffs) and put into the host's game as an enemy.
// The mod never writes a save: saving is blocked while a duel runs.
using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Reflection.Emit;
using System.Text.RegularExpressions;
using HarmonyLib;
using Kingmaker;
using Kingmaker.Blueprints;
using Kingmaker.Blueprints.Items.Ecnchantments;
using Kingmaker.Blueprints.Root;
using Kingmaker.Controllers;
using Kingmaker.Controllers.Combat;
using Kingmaker.EntitySystem;
using Kingmaker.EntitySystem.Entities;
using Kingmaker.EntitySystem.Stats;
using Kingmaker.EntitySystem.Persistence;
using Kingmaker.EntitySystem.Persistence.JsonUtility;
using Kingmaker.Controllers.Units;
using Kingmaker.Items;
using Kingmaker.Items.Slots;
using Kingmaker.PubSubSystem;
using Kingmaker.RuleSystem;
using Kingmaker.UnitLogic.Mechanics.Conditions;
using Kingmaker.RuleSystem.Rules;
using Kingmaker.RuleSystem.Rules.Abilities;
using Kingmaker.RuleSystem.Rules.Damage;
using Kingmaker.UnitLogic;
using Kingmaker.UnitLogic.Abilities;
using Kingmaker.UnitLogic.Abilities.Components;
using Kingmaker.UnitLogic.ActivatableAbilities;
using Kingmaker.UnitLogic.Buffs;
using Kingmaker.UnitLogic.Commands;
using Kingmaker.UnitLogic.Commands.Base;
using Kingmaker.UnitLogic.Mechanics;
using Kingmaker.Blueprints.Area;
using Kingmaker.ElementsSystem;
using Kingmaker.UnitLogic.Mechanics.Actions;
using Kingmaker.UnitLogic.Mechanics.Properties;
using Kingmaker.UnitLogic.Parts;
using Kingmaker.View;
using Kingmaker.View.MapObjects.SriptZones;
using Kingmaker.View.MapObjects.Traps;
using Newtonsoft.Json;
using Owlcat.Runtime.Visual.RenderPipeline.RendererFeatures.FogOfWar;
using UnityEngine;
using UnityModManagerNet;

namespace DuelTest {
    public class Side {
        public string Name; public string Save; public string UnitId; public string GameId;
        public bool? Pets;                  // do the pets and clones of this side take part? Empty: as BringPets says
        public string Ready, LastCast;      // for the order "prepare": the save without buffs to start from, and an ability to cast after the two buff buttons (its id), such as Incorporeal Form
        public bool Twice;                  // for the order "prepare": press both buff buttons again at the end. Buff It 2 skips what is there and casts what failed
        public int Again;                   // the same, so many more times: with companions more is left out at the first try
        public int MoreTries;               // for the order "prepare": press Important Buffs so many more times before the second group. A scroll of level 9 fails in more than half of the tries
        public bool NoBuffs;                // for the order "prepare": no buff button, only First, Wear, LastCast and Cast. For a caster with Magic Nullification, which dispels his own buffs again every round
        public List<string> First = new List<string>(); // for the order "prepare": switches (their ids) that go on before the buffs, in every body that has them. Magic Nullification dispels the buffs of its wearer when it goes on and again every round, also those he casts on himself. TestFacts are lent before
        public List<string> Wear = new List<string>();      // for the order "prepare": pieces of the pack to put on after the buffs, such as a heavy armor his own spells would fail in
        public List<string> Cast = new List<string>();      // for the order "prepare": abilities, known spells and switches (their ids) to use on himself at the very end, one after the other, such as Sword of Heaven, a spell of 1 round a level and a song
        public int Hand = -1;              // for the order "prepare": the weapon set (0 to 3) to take in hand before the buffs; -1 leaves the one of the save
        public bool HalfCircle;             // a Swarm: the bodies stand in a half circle around the enemy, out of each other's way
        public float Step = 36;             // degrees between two neighbors of a Swarm: 36 is the half circle, 60 the whole circle around the enemy (then no area of 30 feet that is aimed at a body reaches the next one)
        public bool Gather;                 // his strongest weapon is a burst of 30 feet around himself (the Dazzling Display of a Trickster): the duel counts how many bodies it reaches from every place and walks him to the best one (0.15.0)
        public float GatherFrom;            // from this second of the fight on; until then his own rules walk him
        public List<string> Put = new List<string>();       // "slot:item id", worn in these fights only and never saved, such as an amulet or a weapon for one opponent: neck, head, eyes, armor, shirt, cloak, wrists, gloves, belt, feet, ring1, ring2, main, off. Without an id the slot is emptied. Keep to what one playthrough gives
        public List<string> TestFacts = new List<string>(); // only to see how a rule of the game works: features (their ids) the main character has in these fights and nowhere else. Such a fight never counts for a ranking
        public List<string> TestOff = new List<string>();   // switches (their ids) that are off in such a test fight
        public List<string> Versions = new List<string>();  // "<spell id>#<metamagic mask>@<level>": metamagic versions of known spells to make ready in the book before the fight, as a player does on the spellbook page. Only with feats the character has
        public string TestAlignment;        // only to see how a rule of the game works: all bodies of this side have this alignment in these fights, such as TrueNeutral. In memory, never saved; such a fight never counts for a ranking
        public List<string> TestSlots = new List<string>(); // "<spell id>#<metamagic mask>@<slot level> x<number>": what every body of a caster has prepared in such a test fight, instead of what is in the slots of that level. Then TestFacts are for every body too
    }

    // The same fight with other rules for A, B or both. RulesA and RulesB are rules files in this mod's folder, used in memory only. Builds and gear are never changed.
    public class Trial { public string Name; public string RulesA, RulesB; public int Pairs = 1; public int? PairsB; }

    public class Config {
        public Side A, B;
        public string AfterSeries;          // save to load when the series is over
        public int Pairs = 1;               // fights with A as host and with B as host
        public float[] Arena;               // x, y, z of the middle between the two: an open place, the same for every fight
        public string Place;                // the id of an area enter point: every duel is fought in that area instead of the one the saves stand in. Nothing of it is ever saved
        public List<string> Look = new List<string>();                 // for the order "look": enter points of areas to measure, with a picture of each
        public bool Survey;                 // true: first write the most open places of the area into the log
        public bool Watch;                                             // a line in the log whenever one of the two starts or stops to notice the other
        public float RunWithin = 0f;       // whoever runs from the enemy stays this many meters around the middle of the arena, out of the narrow parts of the map; 0: anywhere
        public float DistanceMeters = 10f;
        public float MaxGameSeconds = 300f;
        public float DeadSeconds = 18f;     // a fighter who stays dead this long has lost
        public bool BringPets = true;
        public bool TurnBased;              // true: the duel is fought in the game's turn-based mode (see Turns.cs), whatever the player's own setting is
        public bool AngelStays;             // turn-based only, to compare: she stands her ground and drinks instead of keeping away
        public float Speed = 1f;            // turn-based only: how many times as fast the duel is shown, 3 at most
        public bool LichHurries;            // turn-based only, to compare: he kills her as soon as he can instead of waiting for a long silence
        public bool LichSpent;              // turn-based only, for a test: from her return to life on he has no Deadly Magic
        public float MaxRealMinutes = 30f;  // turn-based only: the clock of the game stands still during a turn
        public List<Trial> Trials = new List<Trial>();
        public List<Hunt> Hunts = new List<Hunt>();                    // fights of side A against monsters (see Hunts.cs)
    }

    [EnableReloading]
    public static class Main {
        public static UnityModManager.ModEntry Entry;
        static Harmony harmony;
        static IEnumerator job;
        static string status = "idle";

        public static bool Load(UnityModManager.ModEntry entry) {
            Entry = entry;
            harmony = new Harmony(entry.Info.Id);
            harmony.PatchAll(Assembly.GetExecutingAssembly());
            entry.OnGUI = OnGUI;
            entry.OnUpdate = OnUpdate; Application.runInBackground = true;
            entry.OnUnload = e => { Stop("unloaded"); harmony.UnpatchAll(e.Info.Id); return true; };
            return true;
        }

        static Config ReadConfig() =>
            JsonConvert.DeserializeObject<Config>(File.ReadAllText(Path.Combine(Entry.Path, "duel.json")));

        static void OnGUI(UnityModManager.ModEntry e) {
            GUILayout.Label("Status: " + status);
            GUILayout.BeginHorizontal();
            if (job == null) {
                if (GUILayout.Button("A hosts B (1 fight)", GUILayout.Width(220))) Start(1, 0);
                if (GUILayout.Button("B hosts A (1 fight)", GUILayout.Width(220))) Start(0, 1);
                if (GUILayout.Button("Series (duel.json: Pairs)", GUILayout.Width(260))) { var n = ReadConfig().Pairs; Start(n, n); }
                if (GUILayout.Button("Trials (duel.json)", GUILayout.Width(220))) Start(0, 0);
            } else if (GUILayout.Button("Stop", GUILayout.Width(220))) Stop("stopped by the user");
            GUILayout.EndHorizontal();
        }

        static void Start(int aHosts, int bHosts) {
            try {
                WrathTacticsBridge.Install(harmony);
                job = aHosts + bHosts > 0 ? Duel.Series(ReadConfig(), aHosts, bHosts) : Duel.AllTrials(ReadConfig());
                if (UnityModManager.UI.Instance != null && UnityModManager.UI.Instance.Opened) UnityModManager.UI.Instance.ToggleWindow(false);
            } catch (Exception ex) { Duel.Log("start failed: " + ex); status = "start failed, see duels.log"; }
        }

        static void Stop(string why) {
            if (job != null) Duel.Log("series " + why);
            job = null; Duel.End(); Hunts.Finish(); Duel.CurrentTrial = null; status = why;
        }

        // A series can be started without touching the game, so that the computer stays free for something else: write one word into order.txt in the
        // mod's folder (prepare, trials, series, a, b, hunts, aioff, regear, equip, walk, enter, talk, rest, ready, pause, stop, or reload after a new build of the mod). The mod looks every 2 seconds, deletes the file and reads duel.json anew. A save has to be loaded before the first one.
        static float nextLook;
        static void LookForOrder() {
            if (Time.realtimeSinceStartup < nextLook) return;
            nextLook = Time.realtimeSinceStartup + 2f;
            var file = Path.Combine(Entry.Path, "order.txt");
            if (!File.Exists(file)) return;
            string order, written;   // in lower case, and as it was written (names)
            try { written = File.ReadAllText(file).Trim(); order = written.ToLowerInvariant(); File.Delete(file); } catch (IOException) { return; }   // still being written
            Duel.Log($"order.txt: {order}, status {status}");
            if (order == "stop") { Stop("stopped by order.txt"); return; }
            if (order == "reload") { Stop("reloaded by order.txt"); AccessTools.Method(typeof(UnityModManager.ModEntry), "Reload").Invoke(Entry, null); return; }
            if (order == "newgame") { NewGame(); return; }
            if (order == "create" || order == "portraits") {
                if (job != null || Game.Instance?.CurrentlyLoadedArea != null || Kingmaker.UI.MVVM.RootUIContext.Instance?.MainMenuVM == null) { Duel.Log(order + ": only from the main menu"); return; }
                Application.runInBackground = true; job = order == "create" ? Build.Create() : Build.Pictures(); return;
            }
            if (order.StartsWith("open ")) { OpenFromMenu(order.Substring(5).Trim()); return; }
            if (order == "fx") { Effects(); return; }
            if (job != null || Game.Instance?.CurrentlyLoadedArea == null) { Duel.Log("not started: " + (job != null ? "a series is running" : "no save is loaded")); return; }
            Application.runInBackground = true;
            if (order.StartsWith("enter")) { Application.runInBackground = true; Walk.Enter(order); return; }
            if (order == "accept") { var group = Kingmaker.UI.MVVM.RootUIContext.Instance.InGameVM?.StaticPartVM?.GroupChangerContextVM?.GroupChangerVM?.Value; Duel.Log("accept: " + (group == null ? "no group window is open" : "group window, possible " + group.AcceptEnabled.Value)); group?.Go(); return; }
            if (order == "menu") { Duel.Log("menu: back to the main menu, nothing is saved"); Game.Instance.ResetToMainMenu(); return; }
            if (order == "pause") { Game.Instance.IsPaused = true; Duel.Log("pause: asked for; the game stands still from its next frame on, but not in a dialog or a cutscene"); return; }   // after tests, so that the game waits for its player
            if (order == "rest") { job = Walk.RestSoon(); return; }
            if (order.StartsWith("sheet")) { var who = written.Substring(5).Trim(); foreach (var u in Game.Instance.Player.PartyAndPets.Where(u => who == "" ? u == Game.Instance.Player.MainCharacter.Value : who.ToLowerInvariant() == "party" || string.Equals(u.CharacterName, who, StringComparison.OrdinalIgnoreCase)).ToList()) Sheet.Write(u); return; }   // "sheet", "sheet party" or "sheet <name>"
            if (order.StartsWith("talk")) { Walk.Talk(order); return; }
            if (order.StartsWith("walk")) { Application.runInBackground = true; Walk.Go(order); return; }
            if (order == "bodies") { Gear.Bodies(); return; }
            if (order.StartsWith("cast ")) { Application.runInBackground = true; Gear.Cast(order); return; }
            if (order == "scan") { job = Scan.All(); return; }
            if (order == "arms") { job = Scan.Arms(); return; }
            if (order.StartsWith("save ")) { job = Duel.SaveNow(written.Substring(5).Trim()); return; }
            if (order == "equip") { Gear.Equip(Path.Combine(Entry.Path, "gear.json")); return; }
            if (order == "respec") { job = Build.Retrain(); return; }
            if (order.StartsWith("party")) { job = Build.Group(written.Substring(5)); return; }
            if (order.StartsWith("build")) { job = Build.Levels(int.TryParse(order.Substring(5), out var to) ? to : 99); return; }
            if (order == "ready") job = Duel.Ready(); else if (order == "regear") job = Duel.AiOff(ReadConfig(), true); else if (order == "look") job = Duel.Look(ReadConfig()); else if (order == "prepare") job = Duel.Prepare(ReadConfig()); else if (order == "aioff") job = Duel.AiOff(ReadConfig()); else if (order == "hunts") { WrathTacticsBridge.Install(harmony); job = Hunts.All(ReadConfig()); } else if (order == "trials") Start(0, 0); else if (order == "a") Start(1, 0); else if (order == "b") Start(0, 1);
            else if (order == "series") { var n = ReadConfig().Pairs; Start(n, n); } else Duel.Log("unknown order");
        }

        // "fx": the visual effects that are playing at this moment and where they are, also during a duel, to say which ability a circle on the ground belongs to
        static void Effects() {
            if (Game.Instance?.CurrentlyLoadedArea == null) return;
            string At(Vector3 p) { var u = Game.Instance.State.Units.Where(x => x.IsInGame).OrderBy(x => (x.Position - p).sqrMagnitude).FirstOrDefault(); return $"({p.x:F1}, {p.z:F1})" + (u == null ? "" : $", {(u.Position - p).magnitude:F1} m from {u.CharacterName}"); }
            foreach (var a in Game.Instance.State.AreaEffects) Duel.Log($"fx: area {a.Blueprint.name} of {a.Context?.MaybeCaster?.CharacterName} at {At(a.Position)}");
            var root = Kingmaker.Visual.Particles.FxHelper.FxRoot; int n = 0;
            if (root != null) foreach (Transform c in root) if (c.gameObject.activeInHierarchy && n++ < 120) Duel.Log($"fx: {c.name} at {At(c.position)}");
            foreach (var g in UnityEngine.Object.FindObjectsOfType<ParticleSystem>().Where(p => p.isPlaying && (root == null || !p.transform.IsChildOf(root))).GroupBy(p => { var t = p.transform; while (t.parent != null && t.parent.parent != null) t = t.parent; return t.name; }).Take(40))
                Duel.Log($"fx: part of the place: {g.Key}, " + string.Join("; ", g.Take(4).Select(p => p.name + " " + At(p.transform.position))));
        }

        // "open <file name of a save>": loads a save from the main menu, so that a series can go on after a crash without the screen and the mouse
        static void OpenFromMenu(string name) {
            var menu = Kingmaker.UI.MVVM.RootUIContext.Instance?.MainMenuVM;
            if (job != null || Game.Instance?.CurrentlyLoadedArea != null || menu == null) { Duel.Log("open: only from the main menu"); return; }
            Application.runInBackground = true;
            try { if (UnityModManager.UI.Instance != null && UnityModManager.UI.Instance.Opened) UnityModManager.UI.Instance.ToggleWindow(false); } catch (Exception ex) { Duel.Log("open: the window of the mod manager stays: " + ex.Message); }
            Game.Instance.SaveManager.UpdateSaveListIfNeeded();
            foreach (var x in Game.Instance.SaveManager)
                if (string.Equals(Path.GetFileNameWithoutExtension(x.FolderName), name, StringComparison.OrdinalIgnoreCase)) { Duel.Log("open: " + x.Name); menu.EnterLoadGame(x); return; }
            Duel.Log("open: save not found: " + name);
        }

        // "newgame": the button New game of the main menu, for a screen where another window lies on top of it
        static void NewGame() {
            var menu = Kingmaker.UI.MVVM.RootUIContext.Instance?.MainMenuVM;
            if (job != null || Game.Instance?.CurrentlyLoadedArea != null || menu == null) { Duel.Log("newgame: only from the main menu"); return; }
            menu.ShowNewGameSetup(); Duel.Log("newgame: page opened");
        }

        public static void RestNow() { if (job == null) job = Walk.RestSoon(); else Walk.Rest(); }

        static void OnUpdate(UnityModManager.ModEntry e, float dt) {
            LookForOrder();
            if (job == null) return;
            try {
                if (!job.MoveNext()) { job = null; Duel.End(); Hunts.Finish(); status = "series finished"; return; }
                if (job.Current is string s) status = s;
            } catch (Exception ex) { Duel.Log("ERROR " + ex); Stop("error, see duels.log"); }
        }
    }

    public static class Duel {
        public static bool Active;                                     // a guest is in the game or on the way
        public static readonly List<UnitEntityData> Guests = new List<UnitEntityData>();
        public static UnitEntityData Host, Guest;
        static Recorder recorder;
        public static readonly List<UnitEntityData> HostTeam = new List<UnitEntityData>();   // the host with the pets and clones that take part; Guests is the same for the guest
        public static readonly HashSet<UnitEntityData> Ruled = new HashSet<UnitEntityData>(); // whoever has rules is played by them, not by the game's own AI
        public static bool Calm;                                       // before contact: the auras of one side do not reach the other yet

        static string LogPath => Path.Combine(Main.Entry.Path, "duels.log");
        public static void Log(string line) {
            File.AppendAllText(LogPath, DateTime.Now.ToString("HH:mm:ss ") + line + "\n");
        }
        public static float Now => (float)Game.Instance.Player.GameTime.TotalSeconds;
        public static Vector3? Middle; public static float RunWithin;
        public static bool IsDuelist(UnitEntityData u) => Active && u != null && (Guests.Contains(u) || u == Host || HostTeam.Contains(u));
        static bool Down(List<UnitEntityData> team) => team.All(u => !u.Descriptor.State.IsConscious || !u.IsInGame);
        // The main character decides, as in the game itself (owner's decision of 2026-12-27): a Swarm whose main body is dead has lost, clones or not,
        // unless somebody raises it within 2 rounds, and no later than 3 seconds after the enemy's last death, when the game would end the combat.
        const float RaiseWithin = 12f, AfterCombat = 3f;
        static bool Several(List<UnitEntityData> team) => team.Count(u => !Animal(u)) > 1;
        static bool Fallen(List<UnitEntityData> team, UnitEntityData main) => Down(team) || Several(team) && (main.Descriptor.State.IsDead || !main.IsInGame);
        // Against several bodies everybody has one target at a time: the main body, whose death decides the duel. In its Last Stand it cannot die: with 100 HP or less left the
        // nearest other body is the target. A bigger heal counts beyond the Last Stand, so then it is the target again at once, and for the last 2 seconds in any case:
        // the next hit after the Last Stand kills. The same while nobody can aim at it. Without this the rules, which were written for one enemy, look for any body that fits: Fan Bow Dragon walked from one far body to the next
        // and never came to her breath or her bow (seen on 2026-12-27).
        // Worked out once a frame: the rules ask for it thousands of times at every look, and with long lists of rules the game ran at half its speed (2026-12-29).
        static int focusFrame = -1; static UnitEntityData focusOwner, focus;
        public static UnitEntityData Focus(UnitEntityData owner) {
            if (focusFrame == Time.frameCount && focusOwner == owner) return focus;
            focus = FindFocus(owner); focusOwner = owner; focusFrame = Time.frameCount; return focus;
        }
        static UnitEntityData FindFocus(UnitEntityData owner) {
            if (!Active || owner == null || !IsDuelist(owner)) return null;
            bool mine = Guests.Contains(owner); var foes = mine ? HostTeam : Guests; var main = mine ? Host : Guest;
            if (main == null || foes.Count < 2) return null;
            bool Open(UnitEntityData u) => u.IsInGame && !u.Descriptor.State.IsDead && !u.Descriptor.State.Features.IsUntargetable;
            bool Guarded(UnitEntityData u) => u.Buffs.RawFacts.Any(x => x.Blueprint.name == "LastStandBuffEffect");
            // One character with a pet: the character, on both sides (owner's wish of 2026-12-28). The pet in front of him cost Fan Ghost the first 5 seconds of four duels.
            if (!Several(foes)) return Open(main) ? main : null;
            // Last Stand of the main body with nothing to gain: one more hit takes what is left, and there are more than 2 seconds to go. Not 1 HP: the Diviner's bodies get 20 HP back every round,
            // and with 21 HP the main body was the target again although it could not die (seen on 2026-12-28)
            bool Wait(UnitEntityData u) => u.HPLeft <= 100 && u.Buffs.RawFacts.Any(x => x.Blueprint.name == "LastStandBuffEffect" && x.TimeLeft.TotalSeconds > 2);
            var open = foes.Where(Open).OrderBy(u => u.DistanceTo(owner)).ToList();
            // Whoever counts before he walks (Gather) fights the bodies he reaches from there: running after a main body far away has cost Fan Ghost a fight (2026-12-29)
            var reached = open.Where(u => Gather.Reaches(owner, u)).ToList(); if (reached.Count > 0 && !reached.Contains(main)) open = reached.OrderBy(u => Gather.Final(u) ? 0 : 1).ToList();
            return open.Contains(main) && !(Wait(main) && open.Any(u => u != main && !Animal(u) && !Guarded(u))) ? main : open.FirstOrDefault(u => !Animal(u) && !Guarded(u)) ?? open.FirstOrDefault(u => !Animal(u)) ?? open.FirstOrDefault();
        }
        public static void End() {
            if (recorder != null) { EventBus.Unsubscribe(recorder); recorder = null; }
            Gather.Clear(); Turns.Finish(); Active = Calm = false; Guests.Clear(); HostTeam.Clear(); Ruled.Clear(); Host = Guest = null; WrathTacticsBridge.Owner = null;
        }

        public static SaveInfo FindSave(string name) {
            Game.Instance.SaveManager.UpdateSaveListIfNeeded();
            foreach (var s in Game.Instance.SaveManager)
                if (Path.GetFileNameWithoutExtension(s.FolderName) == name) return s;
            throw new Exception("save not found: " + name);
        }

        public static IEnumerable Load(SaveInfo save, string unitId) {
            int calm = 0; float start = Time.realtimeSinceStartup;
            while (LoadingProcess.Instance.IsLoadingInProcess && Time.realtimeSinceStartup - start < 120) yield return null;   // an order to load is lost while another save is being loaded
            Game.Instance.LoadGame(save);
            yield return null;
            while (calm < 90) {
                if (Time.realtimeSinceStartup - start > 240) throw new Exception("loading took more than 4 minutes: " + save.Name);
                bool ready = !LoadingProcess.Instance.IsLoadingInProcess && Game.Instance.CurrentlyLoadedArea != null
                    && (unitId == null || Game.Instance.Player?.MainCharacter.Value?.UniqueId == unitId)
                    && Game.Instance.Player?.MainCharacter.Value?.View != null;
                calm = ready ? calm + 1 : 0;
                yield return null;
            }
            var off = Game.Instance.Player.GameTime - save.GameSaveTime;
            if (Math.Abs(off.TotalSeconds) > 30) throw new Exception($"this is not the save {save.Name}: its clock differs by {off}");
        }

        // The two saves with the buffs up, which every duel starts from: loads the ready save of each side, presses Important Buffs and Normal Buffs of Buff It 2 The Limit,
        // casts the last ability and saves to a new slot. The names of the new files are in the log and belong into duel.json as Save.
        // "ready": the character as it stands goes into a new save, with the game's own AI off, so that only the rules play it
        public static IEnumerator Ready() {
            var me = Game.Instance.Player.MainCharacter.Value; me.IsAIEnabled = false; Game.Instance.IsPaused = true;
            SwitchOff(me);
            for (int i = 0; i < 10; i++) yield return "ready - rods off";
            foreach (var x in SaveAs(me.CharacterName + " READY")) yield return "ready - saving";
            Log("=== ready: " + me.CharacterName);
        }
        // "save <name>": the group as it stands goes into a new save. Rods are off, and the game's own AI is off for everybody but the animals, so that only the rules play them.
        public static IEnumerator SaveNow(string name) {
            if (Game.Instance.Player.IsInCombat) { Log("save: not in combat"); yield break; }
            foreach (var u in Game.Instance.Player.PartyAndPets.Where(u => !Animal(u))) u.IsAIEnabled = false;
            foreach (var x in Build.CloseWindow()) yield return x;   // the game does not save while the window of the levels is open
            Game.Instance.IsPaused = true; SwitchOff(Game.Instance.Player.MainCharacter.Value);
            for (int i = 0; i < 10; i++) yield return "save - rods off";
            foreach (var x in SaveAs(name)) yield return "save - saving";
            Log("=== save: " + string.Join(", ", Game.Instance.Player.PartyAndPets.Select(u => u.CharacterName)));
        }
        // The game switches a rod on when it goes into a quick slot, and a rod that is on loses its charges to the buffs. Perfect Strike and Perfect Critical are on
        // from the moment a Sword Saint learns them: they empty the arcane pool in the first round, and Arcane Accuracy needs it.
        static void SwitchOff(UnitEntityData me) {
            // The clones of a Swarm That Walks learn the same features, so every body of the party is treated alike. A settings file of the buff mod may switch Perfect Critical on again.
            foreach (var u in Game.Instance.Player.PartyAndPets.Concat(new[] { me }).Distinct())
                foreach (var a in u.ActivatableAbilities.RawFacts.Where(a => a.IsOn && (a.Blueprint.name.Contains("Rod") || a.Blueprint.name.StartsWith("SwordSaintPerfectStrike")))) { a.IsOn = false; Log(u.CharacterName + ", switched off: " + a.Name); }
        }
        public static IEnumerator Prepare(Config c) {
            var buffs = AccessTools.TypeByName("BuffIt2TheLimit.GlobalBubbleBuffer"); var press = AccessTools.Method(buffs, "Execute"); var group = AccessTools.TypeByName("BuffIt2TheLimit.BuffGroup");
            foreach (var side in new[] { c.A, c.B }.Where(x => !string.IsNullOrEmpty(x.Ready))) {
                Log($"--- prepare {side.Name} from {side.Ready}");
                foreach (var x in Load(FindSave(side.Ready), side.UnitId)) yield return "preparing " + side.Name + " - loading";
                var me = Game.Instance.Player.MainCharacter.Value;
                foreach (var u in Game.Instance.Player.Party.Where(x => !x.IsPet || side.First.Count > 0 && !Animal(x)).Distinct().ToList()) {
                    foreach (var id in side.TestFacts) { var fact = ResourcesLibrary.TryGetBlueprint<Kingmaker.Blueprints.Facts.BlueprintUnitFact>(BlueprintGuid.Parse(id)); if (fact == null) Log("test feature not found: " + id); else if (!u.Descriptor.HasFact(fact)) { u.AddFact(fact); Log($"TEST ONLY, in this save: {u.CharacterName} has {fact.name}"); } }
                    foreach (var id in side.First) { var toggle = u.ActivatableAbilities.RawFacts.FirstOrDefault(x => x.Blueprint.AssetGuid.ToString() == id); if (toggle == null) { Log(u.CharacterName + " has no switch " + id); continue; } toggle.IsOn = true; if (!toggle.IsStarted) toggle.TryStart(); Log("before the buffs: " + u.CharacterName + ", " + toggle.Name); }
                }
                SwitchOff(me); if (side.Hand >= 0) { me.Body.CurrentHandEquipmentSetIndex = side.Hand; Log("in hand: " + me.Body.PrimaryHand.MaybeItem?.Name); }
                var steps = new List<(string, float)> { ("wait", 2f), ("Important", 19f) }; for (int i = 0; i < side.MoreTries; i++) steps.Add(("Important", 7f)); steps.Add(("Long", 12f)); for (int i = side.Twice ? 0 : 1; i < 1 + side.Again; i++) steps.AddRange(new[] { ("Important", 8f), ("Long", 8f) }); if (side.NoBuffs) steps = steps.Take(1).ToList(); steps.Add(("last", 4f));
                foreach (var (what, seconds) in steps) {
                    if (what == "last") {
                        var ability = side.LastCast == null ? null : me.Descriptor.Abilities.RawFacts.FirstOrDefault(a => a.Blueprint.AssetGuid.ToString() == side.LastCast);
                        if (ability == null) { if (side.LastCast != null) Log("ability not found: " + side.LastCast); continue; }
                        me.Commands.Run(UnitUseAbility.CreateCastCommand(ability.Data, new Kingmaker.Utility.TargetWrapper(me)));
                    } else if (what != "wait") press.Invoke(null, new[] { Enum.Parse(group, what) });
                    for (float t = Now; Now - t < seconds;) { if (Game.Instance.IsPaused) Game.Instance.IsPaused = false; yield return $"preparing {side.Name} - {what} buffs, {Now - t:F0} s"; }
                }
                if (side.Wear.Count > 0) Gear.Put(new GearList { Name = me.CharacterName, WeaponSet = me.Body.CurrentHandEquipmentSetIndex, Wear = side.Wear });
                foreach (var id in side.Cast) {
                    // "id", or "id@L7#72" for the version of a spell with these metamagic feats, written as in the rules
                    var spec = id.Split((char)64, (char)35); int mask = spec.Length > 2 ? int.Parse(spec[2]) : 0;
                    var ability = me.Descriptor.Abilities.RawFacts.SelectMany(a => new[] { a.Data }.Concat(a.Data.GetConversions())).Concat(me.Descriptor.Spellbooks.Where(b => b.Blueprint.Spontaneous).SelectMany(b => b.GetAllKnownSpells().Concat(Enumerable.Range(1, 10).SelectMany(l => b.GetCustomSpells(l)))))
                        .FirstOrDefault(a => a.Blueprint.AssetGuid.ToString() == spec[0] && (mask == 0 || a.MetamagicData != null && (int)a.MetamagicData.MetamagicMask == mask)); var toggle = me.ActivatableAbilities.RawFacts.FirstOrDefault(a => a.Blueprint.AssetGuid.ToString() == spec[0]);
                    if (ability == null && toggle == null) { Log("ability not found: " + id); continue; }
                    if (ability != null) me.Commands.Run(UnitUseAbility.CreateCastCommand(ability, new Kingmaker.Utility.TargetWrapper(me))); else { toggle.IsOn = true; if (!toggle.IsStarted) toggle.TryStart(); }
                    Log("at the end: " + (ability?.Name ?? toggle.Name));
                    for (float t = Now; Now - t < (ability == null ? 2.5f : ability.Spellbook != null ? 6.5f : 3.5f);) { if (Game.Instance.IsPaused) Game.Instance.IsPaused = false; yield return "preparing " + side.Name + " - the last casts"; }
                }
                Game.Instance.IsPaused = true;
                Log($"{me.CharacterName}: HP {me.HPLeft}, AC {me.Stats.AC.ModifiedValue}, saves {me.Stats.SaveFortitude.ModifiedValue}/{me.Stats.SaveReflex.ModifiedValue}/{me.Stats.SaveWill.ModifiedValue}, "
                    + "buffs with an end: " + string.Join(", ", me.Buffs.Enumerable.Where(b => !b.IsPermanent && !b.Blueprint.IsHiddenInUI).Select(b => $"{b.Name} {b.TimeLeft.TotalSeconds:F0} s")));
                Sheet.Write(me);
                foreach (var x in SaveAs(side.Name + " buffed test")) yield return "preparing " + side.Name + " - saving";
            }
            Log("=== prepared");
        }

        // Goes to another area without saving. The clock of the save stays as it is.
        static IEnumerable GoTo(string enterPoint) {
            var point = ResourcesLibrary.TryGetBlueprint<BlueprintAreaEnterPoint>(BlueprintGuid.Parse(enterPoint)) ?? throw new Exception("no such enter point: " + enterPoint);
            Game.Instance.LoadArea(point, AutoSaveMode.None);
            yield return null;
            float start = Time.realtimeSinceStartup;
            for (int calm = 0; calm < 90;) {
                if (Time.realtimeSinceStartup - start > 240) throw new Exception("going there took more than 4 minutes: " + point.name);
                calm = !LoadingProcess.Instance.IsLoadingInProcess && Game.Instance.CurrentlyLoadedArea == point.Area && Game.Instance.Player.MainCharacter.Value?.View != null ? calm + 1 : 0;
                yield return null;
            }
        }

        // "look": how much room there is in other areas, and a picture of the most open place of each
        public static IEnumerator Look(Config c) {
            foreach (var place in c.Look) {
                foreach (var x in Load(FindSave(c.AfterSeries), null)) yield return "look - loading";
                foreach (var x in GoTo(place)) yield return "look - going there";
                Host = Game.Instance.Player.MainCharacter.Value; Game.Instance.IsPaused = true;
                Log($"--- look: {Game.Instance.CurrentlyLoadedArea.name}, {Host.CharacterName} at {Host.Position}"); ClearArena();
                foreach (var x in OpenPlaces()) yield return "look - measuring";
                if (BestPlace.HasValue) { Host.Translocate(BestPlace.Value, 180f); Game.Instance.UI.GetCameraRig()?.ScrollTo(BestPlace.Value); }
                for (int i = 0; i < 60; i++) yield return "look - picture";
                ScreenCapture.CaptureScreenshot(Path.Combine(Main.Entry.Path, "look-" + Game.Instance.CurrentlyLoadedArea.name + ".png"));
                for (int i = 0; i < 20; i++) yield return "look - picture";
            }
            foreach (var x in Load(FindSave(c.AfterSeries), null)) yield return "look - back";
            Log("=== looked");
        }
        static Vector3? BestPlace;

        public static IEnumerable SaveAs(string name) {
            var save = Game.Instance.SaveManager.CreateNewSave(name); bool done = false;
            Game.Instance.SaveGame(save, () => done = true);
            float began = Time.realtimeSinceStartup;
            while (!done || LoadingProcess.Instance.IsLoadingInProcess) { if (Time.realtimeSinceStartup - began > 90) throw new Exception("saving took more than 90 seconds"); yield return null; }
            Log("saved as " + Path.GetFileNameWithoutExtension(save.FolderName));
        }

        // The game's own AI off for side A, as with the round button beside the portraits, and a new save: with it on the game orders weapon attacks between the spells of the rules
        // and runs the character into melee.
        // With gear: puts on what gear.json says as well (order "regear"), so that a ready save with other gear needs neither the screen nor the mouse.
        public static IEnumerator AiOff(Config c, bool gear = false) {
            foreach (var x in Load(FindSave(c.A.Ready), c.A.UnitId)) yield return "AI off - loading";
            var me = Game.Instance.Player.MainCharacter.Value; bool was = me.IsAIEnabled; me.IsAIEnabled = false; Game.Instance.IsPaused = true;
            Log($"{me.CharacterName}: the game's own AI was {(was ? "on" : "off")}, now {(me.IsAIEnabled ? "on" : "off")}");
            if (gear) { Gear.Equip(Path.Combine(Main.Entry.Path, "gear.json")); for (int i = 0; i < 90; i++) yield return "regear - waiting"; Recorder.State("regear", me); }
            foreach (var x in SaveAs(c.A.Name + (gear ? " READY" : " READY AI off"))) yield return "AI off - saving";
            Log("=== AI off");
        }

        public static Trial CurrentTrial;                              // the trial being played, null in a normal fight

        public static IEnumerator AllTrials(Config c) {
            var last = c.AfterSeries; c.AfterSeries = null;
            foreach (var trial in c.Trials) {
                CurrentTrial = trial;
                Log($"=== trial \"{trial.Name}\": rules of {c.A.Name} from {trial.RulesA ?? "the game"}, of {c.B.Name} from {trial.RulesB ?? "the game"}");
                var run = Series(c, trial.Pairs, trial.PairsB ?? trial.Pairs);
                while (run.MoveNext()) yield return trial.Name + ": " + run.Current;
            }
            CurrentTrial = null; Log("=== trials over");
            if (!string.IsNullOrEmpty(last)) foreach (var step in Load(FindSave(last), null)) yield return "trials over, loading " + last;
        }

        public static IEnumerator Series(Config c, int aHosts, int bHosts) {
            Log($"=== series: {aHosts} x {c.A.Name} as host, {bHosts} x {c.B.Name} as host, {c.DistanceMeters} m");
            int total = aHosts + bHosts, n = 0;
            var score = new Dictionary<string, int>();
            while (aHosts + bHosts > 0) {
                bool a = aHosts >= bHosts && aHosts > 0;
                if (a) aHosts--; else bHosts--;
                n++;
                foreach (var step in Fight(c, a ? c.A : c.B, a ? c.B : c.A, n, total, score)) yield return step;
                End();
            }
            Log("=== score: " + string.Join(", ", score.Select(k => k.Key + " " + k.Value)));
            if (!string.IsNullOrEmpty(c.AfterSeries))
                foreach (var step in Load(FindSave(c.AfterSeries), null)) yield return "series over, loading " + c.AfterSeries;
        }

        // A piece of gear for this fight alone. A player can change his amulet or his weapon before a fight too.
        internal static void PutOn(UnitEntityData u, string what) {
            var p = what.Split(':'); var b = u.Body; var id = p.Length > 1 ? p[1] : "";
            if (p[0] == "pack") {   // "pack:<item id>:<count>": scrolls and potions that a shop sells
                var bought = ResourcesLibrary.TryGetBlueprint<Kingmaker.Blueprints.Items.BlueprintItem>(BlueprintGuid.Parse(id)); if (bought == null) { Log("no such item: " + what); return; }
                int many = p.Length > 2 && int.TryParse(p[2], out var m) ? m : 1; u.Inventory.Add(bought, many); Log($"for this fight: {many} x {bought.Name} in the pack of {u.CharacterName}"); return;
            }
            var slots = new Dictionary<string, Kingmaker.Items.Slots.ItemSlot> { ["neck"] = b.Neck, ["head"] = b.Head, ["eyes"] = b.Glasses, ["armor"] = b.Armor, ["shirt"] = b.Shirt, ["cloak"] = b.Shoulders, ["wrists"] = b.Wrist, ["gloves"] = b.Gloves, ["belt"] = b.Belt, ["feet"] = b.Feet, ["ring1"] = b.Ring1, ["ring2"] = b.Ring2, ["main"] = b.PrimaryHand, ["off"] = b.SecondaryHand };
            for (int i = 0; i < b.QuickSlots.Length; i++) slots["quick" + (i + 1)] = b.QuickSlots[i];
            if (!slots.TryGetValue(p[0], out var slot)) { Log("no such slot: " + what); return; }
            var before = slot.MaybeItem?.Name; if (id == "") { if (slot.HasItem) slot.RemoveItem(); Log($"for this fight: {u.CharacterName}, {p[0]} empty instead of {before}"); return; }
            var thing = ResourcesLibrary.TryGetBlueprint<Kingmaker.Blueprints.Items.BlueprintItem>(BlueprintGuid.Parse(id)); if (thing == null) { Log("no such item: " + what); return; }
            var item = thing.CreateEntity(); item.Identify(); u.Inventory.Add(item); if (slot.HasItem) slot.RemoveItem(); var done = slot.InsertItem(item);
            Log($"for this fight: {u.CharacterName}, {p[0]}: {item.Name} instead of {before ?? "nothing"}: {(done ? "worn" : "REFUSED")}");
        }
        static IEnumerable Fight(Config c, Side host, Side guest, int n, int total, Dictionary<string, int> score) {
            string title = $"fight {n}/{total}: {host.Name} (host) v {guest.Name}";
            bool hostPets = host.Pets ?? c.BringPets, guestPets = guest.Pets ?? c.BringPets, spread = host.HalfCircle || guest.HalfCircle;
            Log("--- " + title);
            foreach (var x in Load(FindSave(host.Save), host.UnitId)) yield return title + " - loading";
            if (!string.IsNullOrEmpty(c.Place)) foreach (var x in GoTo(c.Place)) yield return title + " - going to the arena";
            Active = true;
            Host = Game.Instance.Player.MainCharacter.Value;
            Game.Instance.IsPaused = true;
            Log($"host at {Host.Position}, orientation {Host.Orientation:F0}");
            List<Vector3> stance = null; Vector3? guestPlace = null;
            var hisPets = Game.Instance.Player.PartyAndPets.Where(u => u != Host).OrderBy(u => Animal(u) ? 1 : 0).ToList();
            HostTeam.Add(Host); if (hostPets) HostTeam.AddRange(hisPets);
            Middle = c.Arena == null ? (Vector3?)null : new Vector3(c.Arena[0], c.Arena[1], c.Arena[2]); RunWithin = c.RunWithin;
            if (c.Arena != null) {
                var middle = new Vector3(c.Arena[0], c.Arena[1], c.Arena[2]);
                var spot = ObstacleAnalyzer.GetNearestNode(middle + Vector3.forward * (c.DistanceMeters / 2f)).position; float looks = 180f;
                if (spread) {                                          // the single fighter stands in the middle of the arena, whoever hosts: there is room for the half circle
                    middle = ObstacleAnalyzer.GetNearestNode(middle).position; stance = HalfCircle(middle, (host.HalfCircle ? host : guest).Step);
                    spot = host.HalfCircle ? stance[0] : middle; guestPlace = host.HalfCircle ? middle : stance[0]; looks = Towards(spot, guestPlace.Value);
                }
                Host.Translocate(spot, looks);
                for (int i = 0; i < hisPets.Count; i++) {
                    var place = host.HalfCircle ? stance[(i + 1) % stance.Count] : Beside(spot, i);
                    if (hostPets) hisPets[i].Translocate(place, spread ? Towards(place, guestPlace.Value) : 180f); else hisPets[i].IsInGame = false;
                }
                Game.Instance.UI.GetCameraRig()?.ScrollTo(spread ? middle : spot);
            } else if (!hostPets) foreach (var pet in hisPets) pet.IsInGame = false;
            ClearArena();
            if (c.Survey) { c.Survey = false; foreach (var x in OpenPlaces()) yield return title + " - looking for open places"; }
            yield return title + " - bringing the guest in";
            Calm = true;
            Import(FindSave(guest.Save), guest.UnitId, c, guestPets, guestPlace, guest.HalfCircle ? stance : null);
            for (int i = 0; i < 60; i++) yield return title + " - settling";
            Prepared.Return();
            foreach (var (s, u, team) in new[] { (host, Host, HostTeam), (guest, Guest, Guests) }) foreach (var what in s.Put) {
                var other = System.Text.RegularExpressions.Regex.Match(what, "^@(.+?)/(.*)$");               // "@Diviner Clone 5/quick1:<item id>": another body of a Swarm
                var body = other.Success ? team.FirstOrDefault(x => x.CharacterName == other.Groups[1].Value) : u;
                if (body == null) Log("no such body: " + what); else PutOn(body, other.Success ? other.Groups[2].Value : what);
            }
            // A playthrough can hold two sets of rules: the installed ones for the story, and "duel-rules-<GameId>.json" in this mod's folder for duels.
            string rulesOf(Side s) {
                var file = s == c.A ? CurrentTrial?.RulesA : CurrentTrial?.RulesB; if (file != null) return Path.Combine(Main.Entry.Path, file);
                var own = Path.Combine(Main.Entry.Path, "duel-rules-" + s.GameId + ".json"); return File.Exists(own) ? own : null;
            }
            WrathTacticsBridge.AddRules(guest, rulesOf(guest));
            if (rulesOf(host) != null) WrathTacticsBridge.AddRules(host, rulesOf(host));
            foreach (var (s, u) in new[] { (host, Host), (guest, Guest) }.SelectMany(x => x.Item1.TestSlots.Count == 0 ? new[] { x } : (x.Item2 == Host ? HostTeam : Guests).Where(b => !Animal(b)).Select(b => (x.Item1, b)).ToArray())) foreach (var id in s.TestFacts) {
                var fact = ResourcesLibrary.TryGetBlueprint<Kingmaker.Blueprints.Facts.BlueprintUnitFact>(BlueprintGuid.Parse(id)); if (fact == null) { Log("test feature not found: " + id); continue; }
                u.AddFact(fact); Log($"TEST ONLY, for this fight: {u.CharacterName} has {fact.name}; Persuasion {u.Stats.SkillPersuasion.ModifiedValue}, to intimidate {u.Stats.CheckIntimidate.ModifiedValue}");
            }
            foreach (var (s, u) in new[] { (host, Host), (guest, Guest) }) foreach (var id in s.TestOff)
                foreach (var a in u.ActivatableAbilities.Enumerable.Where(x => x.Blueprint.AssetGuid.ToString() == id && x.IsOn).ToList()) { a.IsOn = false; Log($"TEST ONLY, for this fight: {u.CharacterName} has {a.Blueprint.name} off"); }
            foreach (var (s, team) in new[] { (host, HostTeam), (guest, Guests) }) foreach (var u in team.Where(b => !Animal(b))) foreach (var what in s.TestSlots) Prepared.Fill(u, what);
            foreach (var (s, u) in new[] { (host, Host), (guest, Guest) }) foreach (var what in s.Versions) Prepared.Version(u, what);
            foreach (var (s, team) in new[] { (host, HostTeam), (guest, Guests) }) if (!string.IsNullOrEmpty(s.TestAlignment)) foreach (var u in team.Where(b => !Animal(b))) {
                var was = u.Descriptor.Alignment.ValueRaw; u.Descriptor.Alignment.Set((Kingmaker.Enums.Alignment)Enum.Parse(typeof(Kingmaker.Enums.Alignment), s.TestAlignment));
                Log($"TEST ONLY, for this fight: {u.CharacterName} is {u.Descriptor.Alignment.ValueRaw} instead of {was}");
            }
            WrathTacticsBridge.FindRuled();
            foreach (var u in HostTeam.Concat(Guests)) LastStandAfterTheRest(u);
            // One second for the auras of both, still without a fight, and up to a round until the free spell of Razmir's Mask is ready for both.
            Guest.Passive.Retain(); float calm = Now; Game.Instance.IsPaused = false;
            while (Now - calm < 1.2f || (Now - calm < 7f && !(MaskReady(Host) && MaskReady(Guest)))) yield return title + " - auras";
            Log($"free spell of the mask after {Now - calm:F1} s: host {MaskReady(Host)}, guest {MaskReady(Guest)}");
            Game.Instance.IsPaused = true; Guest.Passive.Release(); Calm = false;
            if (c.TurnBased && HostTeam.Count + Guests.Count > 2) throw new Exception("the turn-based plans are written for two fighters, not for " + (HostTeam.Count + Guests.Count));
            AngelPlan.Stays = c.AngelStays; Odds.Hasty = c.LichHurries; LichPlan.Spent = c.LichSpent; Turns.Speed = Mathf.Clamp(c.Speed, 1f, 3f); if (c.TurnBased) Turns.Begin();
            recorder = new Recorder(); Recorder.ClearSwings();
            EventBus.Subscribe(recorder); Recorder.T0 = Now;
            foreach (var u in HostTeam.Concat(Guests)) Recorder.State("start", u);
            float t0 = Now; Recorder.T0 = t0;
            Game.Instance.IsPaused = false;
            int frames = Time.frameCount, behind = 0; float longest = 0;   // a slow or hidden game could change a fight, so the log says how it ran
            float began = Time.realtimeSinceStartup, hostDead = -1, guestDead = -1, hostOut = -1, guestOut = -1, nextState = t0 + 6, pausedAt = -1; float nextJoin = 0; bool looked = false, met = false, hostLate = false, guestLate = false, hostAsked = false, guestAsked = false;
            string result = null;
            while (result == null) {
                yield return title + $" - {Now - t0:F0} s";
                if (!Application.isFocused) behind++;
                longest = Mathf.Max(longest, Time.unscaledDeltaTime);
                if (Game.Instance.IsPaused) {                          // auto-pause options would stop the series
                    if (pausedAt < 0) pausedAt = Time.realtimeSinceStartup;
                    if (Time.realtimeSinceStartup - pausedAt > 1) { Game.Instance.IsPaused = false; pausedAt = -1; }
                }
                Turns.Tick();
                float t = Now;
                if (!looked && t - t0 > 1.5f) {
                    looked = true;
                    Log($"after 1.5 s: host sees guest={Host.HasLOS(Guest)} knows={Host.Group.Memory.Contains(Guest)} combat={Host.IsInCombat}; "
                        + $"guest sees host={Guest.HasLOS(Host)} knows={Guest.Group.Memory.Contains(Host)} combat={Guest.IsInCombat} awake={Guest.IsAwake} fog={Guest.IsInFogOfWar} "
                        + $"stealth={Guest.Descriptor.State.IsInStealth}/{Host.Descriptor.State.IsInStealth} peaceful={(bool)Game.Instance.LoadedAreaState.Settings.Peaceful}");
                }
                if (!met && Host.IsInCombat != Guest.IsInCombat) Log($"UNFAIR START: in combat after {t - t0:F1} s: host {Host.IsInCombat}, guest {Guest.IsInCombat}");
                met |= Host.IsInCombat || Guest.IsInCombat || t - t0 > 1.5f;
                if (c.Watch) Recorder.Watch();
                if (host.Gather) Gather.Tick(Host, Guests.Where(u => !Animal(u)), Guest, t - t0, host.GatherFrom); if (guest.Gather) Gather.Tick(Guest, HostTeam.Where(u => !Animal(u)), Host, t - t0, guest.GatherFrom);
                // Somebody who comes back from death more than 15 m away: the game has ended the fight by then, and both would stand still. The fight goes on.
                if (t - t0 > 1.5f && t >= nextJoin && !Down(HostTeam) && !Down(Guests)) {
                    nextJoin = t + 1f; Host.Group.Memory.Add(Guest); Guest.Group.Memory.Add(Host);       // the game forgets an enemy out of sight and ends the fight
                    if (t - t0 > 8f) foreach (var u in HostTeam.Concat(Guests)) if (!u.IsInCombat && u.Descriptor.State.IsConscious) { u.JoinCombat(true); Log($"{u.CharacterName} joins the fight again"); }
                }
                hostDead = Fallen(HostTeam, Host) ? (hostDead < 0 ? t : hostDead) : -1;
                guestDead = Fallen(Guests, Guest) ? (guestDead < 0 ? t : guestDead) : -1;
                if (t >= nextState) { nextState = t + 6; foreach (var u in HostTeam.Concat(Guests)) Recorder.State("round", u); }
                // The game ends the combat 3 seconds after the last enemy is down, not after their main character is: companions of a dead Lich still give the clones time to read the scroll.
                hostOut = Down(HostTeam) ? (hostOut < 0 ? t : hostOut) : -1; guestOut = Down(Guests) ? (guestOut < 0 ? t : guestOut) : -1;
                if (guestOut < 0) hostAsked = hostLate = false; else if (!hostAsked && t - guestOut >= AfterCombat) { hostAsked = true; hostLate = Several(HostTeam) && hostDead >= 0 && hostDead < guestOut; }
                if (hostOut < 0) guestAsked = guestLate = false; else if (!guestAsked && t - hostOut >= AfterCombat) { guestAsked = true; guestLate = Several(Guests) && guestDead >= 0 && guestDead < hostOut; }
                bool h = hostDead >= 0 && t - hostDead >= (Several(HostTeam) ? RaiseWithin : c.DeadSeconds), g = guestDead >= 0 && t - guestDead >= (Several(Guests) ? RaiseWithin : c.DeadSeconds);
                if (h && guestDead < 0) result = guestLate ? host.Name : guest.Name;
                else if (g && hostDead < 0) result = hostLate ? guest.Name : host.Name;
                else if (h && g) result = !Several(HostTeam) && !Several(Guests) ? "draw" : hostDead < guestDead ? guest.Name : host.Name;
                else if (t - t0 > c.MaxGameSeconds || Turns.On && Time.realtimeSinceStartup - began > c.MaxRealMinutes * 60) result = "time limit";
            }
            foreach (var u in HostTeam.Concat(Guests)) Recorder.State("end", u);
            Recorder.WriteSwings();
            score[result] = score.TryGetValue(result, out var k) ? k + 1 : 1;
            float len = (result == host.Name && guestDead >= 0 ? guestDead : hostDead >= 0 ? hostDead : guestDead >= 0 ? guestDead : Now) - t0;
            if (hostLate || guestLate) Log("the main body was still dead when the fight was over");
            string standing(List<UnitEntityData> team) => team.Count == 1 ? "" : $", {team.Count(u => u.Descriptor.State.IsConscious)} of {team.Count} standing" + (Several(team) && team[0].Descriptor.State.IsDead ? " without the main body" : "");
            Log($"--- RESULT fight {n}: winner {result} after {len:F1} s (host {host.Name}{standing(HostTeam)}, guest {guest.Name}{standing(Guests)})");
            frames = Time.frameCount - frames;
            Log($"{frames / Mathf.Max(0.1f, Time.realtimeSinceStartup - began):F0} frames a second, the longest took {longest:F2} s; {100 * behind / Mathf.Max(1, frames)}% of them behind another window");
            File.AppendAllText(Path.Combine(Main.Entry.Path, "results.csv"),
                string.Join(",", DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss"), host.Name, guest.Name, result, len.ToString("F1", CultureInfo.InvariantCulture),
                    Host.HPLeft, Guest.HPLeft) + "\n");
        }

        // Whoever walks must not run into the inhabitants of the area, its traps or its story. Nothing of this is ever saved.
        public static void ClearArena() {
            var state = Game.Instance.State; var party = Game.Instance.Player.PartyAndPets.ToList();
            var others = state.Units.All.Where(u => u.IsInGame && !party.Contains(u)).ToList();
            foreach (var u in others) u.IsInGame = false;
            var zones = state.ScriptZones.Where(z => z.IsActive).ToList();
            foreach (var z in zones) z.IsActive = false;
            var traps = state.MapObjects.All.OfType<TrapObjectData>().Where(x => x.TrapActive).ToList();
            foreach (var x in traps) x.TrapActive = false;
            Log($"arena cleared: {others.Count} units, {zones.Count} story zones, {traps.Count} traps");
        }

        // Logs the places with the most room on all sides: how far one can walk straight on, in 24 directions, up to 60 m.
        static IEnumerable OpenPlaces() {
            var from = Host.Position; var found = new List<(float Least, float Mean, Vector3 P)>(); int looked = 0; BestPlace = null;
            for (int x = -180; x <= 180; x += 2) {
                for (int z = -180; z <= 180; z += 2) for (int y = -20; y <= 20; y += 10) {
                    var want = from + new Vector3(x, y, z); var p = ObstacleAnalyzer.GetNearestNode(want).position;
                    if (new Vector2(p.x - want.x, p.z - want.z).magnitude > 1f || found.Any(f => (f.P - p).sqrMagnitude < 1f)) continue;
                    looked++; float least = 60, sum = 0;
                    for (int a = 0; a < 360; a += 15) {
                        var end = ObstacleAnalyzer.TraceAlongNavmesh(p, p + Quaternion.Euler(0, a, 0) * Vector3.forward * 60f);
                        float d = new Vector2(end.x - p.x, end.z - p.z).magnitude; sum += d; least = Mathf.Min(least, d);
                    }
                    found.Add((least, sum / 24, p));
                }
                yield return null;
            }
            var best = new List<(float Least, float Mean, Vector3 P)>();
            foreach (var f in found.OrderByDescending(f => f.Least)) { if (best.Count < 8 && best.All(b => (b.P - f.P).magnitude > 12f)) best.Add(f); }
            if (best.Count > 0) BestPlace = best[0].P;
            Log($"open places ({looked} looked at): " + string.Join("; ", best.Select(b => $"({b.P.x:F1}, {b.P.y:F1}, {b.P.z:F1}) least {b.Least:F0} m, mean {b.Mean:F0} m")));
        }

        // A party with companions stands around its main character: six places 2 m away, the next ones 4.5 m away.
        static Vector3 Beside(Vector3 spot, int i) => ObstacleAnalyzer.GetNearestNode(spot + Quaternion.Euler(0, 90 + 60 * i, 0) * Vector3.forward * (i < 6 ? 2f : 4.5f)).position;
        static float Towards(Vector3 from, Vector3 to) => Quaternion.LookRotation(new Vector3(to.x - from.x, 0, to.z - from.z)).eulerAngles.y;

        // Where the six bodies of a Swarm stand (swarm-five-classes.md): all 14.5 m from the enemy, the main body at one end of the half circle,
        // which Swarm Feast's reach of 50 feet still covers, about 9 m between neighbors, all on their own side of the enemy. The half circle is turned to where the arena has most room.
        // A 7th place in the middle is for an animal companion, so that no two bodies share a spot.
        // Everybody sees 11.7 m far (VisionRangeMeters). With all bodies farther away nobody opened the fight, and one side was hurt before it could act (2026-12-27): so one clone stands at 11 m.
        static readonly float[] Angles = { 90, 54, 18, -18, -54, -90, 0 };
        static bool Animal(UnitEntityData u) { var pet = u.Get<UnitPartPet>(); return pet != null && !pet.Type.ToString().Contains("Clone"); }
        static List<Vector3> HalfCircle(Vector3 enemy, float step) {
            List<Vector3> best = null; float least = float.MaxValue; int at = 0;
            for (int turn = 0; turn < 360; turn += 5) {
                var places = new List<Vector3>(); float missing = 0;
                for (int i = 0; i < Angles.Length; i++) {
                    float want = i == 2 ? 11f : 14.5f; var dir = Quaternion.Euler(0, turn + Angles[i] * step / 36f, 0) * Vector3.forward;
                    var end = ObstacleAnalyzer.TraceAlongNavmesh(enemy, enemy + dir * want); float got = new Vector2(end.x - enemy.x, end.z - enemy.z).magnitude;
                    if (LineOfSightGeometry.Instance.HasObstacle(enemy + LineOfSightGeometry.EyeShift, end, 0f)) got = 0;
                    missing += Mathf.Max(0, want - got) * (i == 0 ? 5 : 1); places.Add(ObstacleAnalyzer.GetNearestNode(end).position);
                }
                if (missing < least - 0.01f) { least = missing; best = places; at = turn; }
            }
            Log($"half circle turned to {at}, {least:F1} m short in all: " + string.Join("; ", best.Select((p, i) => $"{p} {(p - enemy).magnitude:F1} m away, "
                + $"{best.Where((q, k) => k != i).Min(q => (q - p).magnitude):F1} m to the next")));
            return best;
        }

        // Without the mask there is nothing to wait for.
        static bool MaskReady(UnitEntityData u) => !Has(u, "RazmirMaskFeature") || Has(u, "RazmirMaskBuff");
        public static bool Has(UnitEntityData u, string name) => u.Facts.List.Any(f => f.Blueprint.name == name);

        // Last Stand and a "return at 0 HP" effect (Phoenix Gift, Your Phylactery) answer to the same hit in the order in which they were
        // switched on, and loading a save shuffles that order. Both guides put the buffs up so that Last Stand comes second: same here.
        static void LastStandAfterTheRest(UnitEntityData u) {
            var fact = u.Facts.List.FirstOrDefault(f => f.Blueprint.AssetGuid.ToString() == "c5455f88975e16648b4abc47a28fa120");
            if (fact != null && fact.IsTurnedOn) { fact.TurnOff(); fact.TurnOn(); }
            Log($"{u.CharacterName}: Last Stand {(fact == null ? "MISSING" : fact.IsTurnedOn ? "ready, second in line" : "OFF")}");
        }

        // ---- the guest ----

        static void Import(SaveInfo save, string unitId, Config c, bool withPets, Vector3? place, List<Vector3> stance) {
            string json;
            using (var saver = save.Saver.Clone()) json = saver.ReadJson("party");
            // Pets have short ids such as "2738" which can exist in the host's game too: rename them ($id and $ref are the serializer's own numbers).
            var head = OwlcatJsonConvert.DeserializeObject<SceneEntitiesState>(json);
            var petIds = head.AllEntityData.OfType<UnitEntityData>().Where(u => PetMasterId(u) == unitId).Select(u => u.UniqueId).ToList();
            foreach (var id in petIds)
                json = Regex.Replace(json, "(?<!\"\\$id\":\\s*)(?<!\"\\$ref\":\\s*)\"" + Regex.Escape(id) + "\"", "\"duel_" + id + "\"");
            Log($"pets of the guest in the save: {petIds.Count}, brought along: {withPets}");
            var scene = petIds.Count == 0 ? head : OwlcatJsonConvert.DeserializeObject<SceneEntitiesState>(json);
            var units = scene.AllEntityData.OfType<UnitEntityData>()
                .Where(u => u.UniqueId == unitId || withPets && petIds.Contains(u.UniqueId.Replace("duel_", ""))).ToList();
            var main = units.First(u => u.UniqueId == unitId);
            var state = Game.Instance.State.LoadedAreaState.MainState;
            var shift = Game.Instance.Player.GameTime - save.GameSaveTime;
            var mobs = ResourcesLibrary.TryGetBlueprint<BlueprintFaction>("0f539babafb47fe4586b719d02aff7c4");
            string group = Guid.NewGuid().ToString();
            var front = place ?? FreeSpot(Host.Position, c.DistanceMeters);
            Host.Orientation = Quaternion.LookRotation(new Vector3(front.x - Host.Position.x, 0, front.z - Host.Position.z)).eulerAngles.y;

            foreach (var u in units) {
                if (EntityService.Instance.GetEntity(u.UniqueId) != null) throw new Exception("id already in the game: " + u.UniqueId);
                u.GroupId = group;
                u.VisionRangeMetersOverride = 11.7f;               // enemies see 8.5 m, the player 11.7 m: the same for both
                AccessTools.Field(typeof(UnitDescriptor), "m_Faction").SetValue(u.Descriptor, mobs);
                var enemies = (HashSet<BlueprintFaction>)AccessTools.Field(typeof(UnitAttackFactions), "m_Factions").GetValue(u.Descriptor.AttackFactions);
                enemies.Clear(); enemies.Add(BlueprintRoot.Instance.PlayerFaction);
                foreach (var b in u.Facts.List.OfType<Buff>()) Shift(b, shift);
                // Rods and other toggles: the one switched on last stays on, by the clock of real time played, which differs between two games.
                var turnedOn = AccessTools.Field(typeof(ActivatableAbility), "m_TurnOnTime");
                foreach (var a in u.Facts.List.OfType<ActivatableAbility>()) turnedOn.SetValue(a, TimeSpan.Zero);
                foreach (var i in u.Descriptor.m_Inventory?.Items ?? Enumerable.Empty<ItemEntity>()) if (i.ActivatableAbility != null) turnedOn.SetValue(i.ActivatableAbility, TimeSpan.Zero);
                foreach (var tired in Parts(u).OfType<UnitPartWeariness>()) tired.LastStackTime += shift;
                AccessTools.Property(typeof(UnitDescriptor), "LastRestTime")?.SetValue(u.Descriptor, u.Descriptor.LastRestTime + shift);
                AccessTools.Method(typeof(UnitBody), "CollectAllSlots").Invoke(u.Body, null);
                Prepared.Remember(u);
                state.AddEntityData(u);                            // also tells the game's lists of active units
                // His own bag: what he wears and his usable items (potions, scrolls, wands), not the rest of the stash of the other save.
                // A slot finds its item by id in the game's register, so the items have to be registered before the unit.
                var slots = new HashSet<ItemSlot>(u.Body.AllSlots);
                var mine = (u.Descriptor.m_Inventory?.Items ?? Enumerable.Empty<ItemEntity>())
                    .Where(i => i.HoldingSlot != null ? slots.Contains(i.HoldingSlot) : i is ItemEntityUsable && u.UniqueId == unitId).ToList();
                foreach (var item in mine) item.PrePostLoad();
                u.PrePostLoad();
                // Enhancements with a duration on weapons, such as Arcane Weapon Enhancement, end by the clock of the other game too.
                foreach (var item in mine) foreach (var e in item.Facts.List.OfType<ItemEnchantment>().Where(e => e.IsTemporary && e.EndTime < Far)) { e.EndTime += shift; Log($"{u.CharacterName}: {e.Blueprint?.name} on {item.Blueprint?.name} kept"); }
                var bag = new ItemsCollection(u);
                foreach (var item in mine) { bag.Items.Add(item); item.Collection = bag; }
                u.Descriptor.m_Inventory = bag;
                AccessTools.Property(typeof(UnitDescriptor), "HasOwnInventory").SetValue(u.Descriptor, true);
            }
            foreach (var u in units) u.PostLoad();
            foreach (var u in units) foreach (var i in u.Descriptor.m_Inventory.Items.Where(i => !i.IsPostLoadExecuted).ToList()) i.PostLoad();
            foreach (var u in units) {
                u.ApplyPostLoadFixes();
                foreach (var i in u.Inventory.Items.ToList()) i.ApplyPostLoadFixes();
            }
            int k = 0;
            foreach (var u in units.OrderBy(u => u != main && Animal(u) ? 1 : 0).ToList()) {
                var at = front + (u == main ? Vector3.zero : Quaternion.Euler(0, Host.Orientation, 0) * Vector3.right * 2f * ++k);
                if (stance != null && u != main) at = stance[k % stance.Count];
                u.Position = ObstacleAnalyzer.GetNearestNode(at).position;
                u.Orientation = Towards(u.Position, Host.Position);
                u.AttachToViewOnLoad(null);
                if (u.View != null) Game.Instance.DynamicRoot.Add(u.View.transform);
            }
            foreach (var u in units) if (!u.IsTurnedOn) u.TurnOn();
            foreach (var u in units) {
                Guests.Add(u);
                // Buffs given by an aura entity of the old area: the aura comes back below and gives them again.
                foreach (var b in u.Buffs.RawFacts.Where(b => !string.IsNullOrEmpty(b.SourceAreaEffectId)).ToList()) b.Remove();
                EventBus.RaiseEvent<IUnitHandler>(h => h.HandleUnitSpawned(u));
                EventBus.RaiseEvent<IUnitSpawnHandler>(h => h.HandleUnitSpawned(u));
            }
            // The Accord of Balance (+2 on all six scores): every character has it at home, but some saves do not hold it, because the game gives it again when they are loaded.
            // Such a guest came in without it, 20 HP and 3 initiative short (Fan Aeon, Fan Devil, Fan Azata, until 2026-12-27).
            var accord = ResourcesLibrary.TryGetBlueprint<Kingmaker.Blueprints.Classes.BlueprintFeature>(BlueprintGuid.Parse("4efeaad78afd422d981db536eeaefa73"));
            if (accord != null && Host.Buffs.RawFacts.Any(b => b.Blueprint.name == "PF2_DLC1_NeutralBuff")) foreach (var u in units.Where(u => !u.Buffs.RawFacts.Any(b => b.Blueprint.name == "PF2_DLC1_NeutralBuff")).ToList()) { u.AddFact(accord); Log($"{u.CharacterName}: Accord of Balance added, HP {u.Stats.HitPoints.ModifiedValue}, initiative {u.Stats.Initiative.ModifiedValue}"); }
            Guest = main;
            Log($"guest in: {main.CharacterName}, enemy={main.IsPlayersEnemy}, view={main.View != null}, items={main.Inventory.Items.Count}, "
                + $"buffs={main.Buffs.RawFacts.Count}, spellbooks={main.Descriptor.Spellbooks.Count()}, time shift={shift}, pets={units.Count - 1}, distance={main.DistanceTo(Host):F1} m");
        }

        // A place at the wanted distance that can be seen and walked to in a straight line.
        static Vector3 FreeSpot(Vector3 from, float distance) {
            for (int a = 0; a < 360; a += 15) {
                var want = from + Quaternion.Euler(0, 180 + a, 0) * Vector3.forward * distance;
                var p = ObstacleAnalyzer.GetNearestNode(want).position;
                if ((new Vector2(p.x - want.x, p.z - want.z)).magnitude > 0.5f || Mathf.Abs(p.y - from.y) > 2f) continue;
                if (LineOfSightGeometry.Instance.HasObstacle(from + LineOfSightGeometry.EyeShift, p, 0f)) continue;
                var end = ObstacleAnalyzer.TraceAlongNavmesh(from, p);
                if ((new Vector2(p.x - end.x, p.z - end.z)).magnitude > 0.5f) continue;
                Log($"guest's place: angle {180 + a}, {p}");
                return p;
            }
            throw new Exception("no free place in sight at " + distance + " m");
        }

        static IEnumerable Parts(UnitEntityData u) => AccessTools.Field(typeof(EntityPartsManager), "m_Parts")?.GetValue(u.Parts) as IEnumerable ?? new object[0];

        static string PetMasterId(UnitEntityData u) {
            var pet = Parts(u).OfType<UnitPartPet>().FirstOrDefault();
            if (pet == null) return null;
            foreach (var f in typeof(UnitPartPet).GetFields(BindingFlags.Instance | BindingFlags.NonPublic | BindingFlags.Public)) {
                var v = f.GetValue(pet); if (v == null || !f.Name.Contains("Master")) continue;
                if (v is UnitReference r) return r.UniqueId;
                if (v is EntityRef e) return e.Id;
                var er = v.GetType().GetProperty("EntityRef")?.GetValue(v) ?? v.GetType().GetField("EntityRef")?.GetValue(v);
                if (er is EntityRef e2) return e2.Id;
                if (er?.GetType().GetField("Id")?.GetValue(er) is string typed) return typed;
                var id = v.GetType().GetProperty("Id")?.GetValue(v) ?? v.GetType().GetField("Id")?.GetValue(v);
                if (id is string s) return s;
            }
            return null;
        }

        static readonly TimeSpan Far = TimeSpan.FromDays(100000);
        static void Shift(Buff b, TimeSpan by) {
            foreach (var name in new[] { "m_EndTime", "m_NextResourceSpendTime" }) {
                var f = AccessTools.Field(typeof(Buff), name);
                if (f.GetValue(b) is TimeSpan t && t < Far) f.SetValue(b, (TimeSpan?)(t + by));
            }
            foreach (var name in new[] { "NextTickTime", "AttachTime" }) {
                var p = AccessTools.Property(typeof(Buff), name);
                if (p != null && p.GetValue(b) is TimeSpan t && t < Far) p.GetSetMethod(true)?.Invoke(b, new object[] { t + by });
            }
        }
    }

    // ---- what happened ----

    public class Recorder : IGlobalRulebookHandler<RuleDealDamage>, IGlobalRulebookHandler<RuleCastSpell>, IGlobalRulebookHandler<RuleHealDamage>,
        IGlobalRulebookHandler<RuleSavingThrow>, IGlobalRulebookHandler<RuleAttackRoll>, IGlobalRulebookHandler<RuleSpellResistanceCheck>, IGlobalRulebookHandler<RuleSkillCheck>, IUnitBuffHandler, IUnitLifeStateChanged {
        public static float T0;
        static bool Mine(UnitEntityData u) => Duel.IsDuelist(u) || Hunts.Known(u);
        static void Line(string s) => Duel.Log($"t={(Duel.Now - T0).ToString("F1", CultureInfo.InvariantCulture)} {s}");
        static string N(UnitEntityData u) => u == null ? "-" : Hunts.On && Hunts.Mobs.IndexOf(u) is int k && k >= 0 ? u.CharacterName + " " + (k + 1) : u.CharacterName;
        static string B(BlueprintScriptableObject b) => b == null ? "-" : b.name;

        // How the swings of everybody ended, for the end of the log.
        static readonly SortedDictionary<string, SortedDictionary<string, int>> swings = new SortedDictionary<string, SortedDictionary<string, int>>();
        static readonly Dictionary<string, SortedDictionary<int, int>> bonuses = new Dictionary<string, SortedDictionary<int, int>>(); static readonly Dictionary<string, SortedDictionary<int, int>> classes = new Dictionary<string, SortedDictionary<int, int>>();
        static void Count(Dictionary<string, SortedDictionary<int, int>> all, string who, int n) { if (!all.TryGetValue(who, out var d)) all[who] = d = new SortedDictionary<int, int>(); d[n] = d.TryGetValue(n, out var k) ? k + 1 : 1; }
        public static void ClearSwings() { swings.Clear(); bonuses.Clear(); classes.Clear(); }
        public static void WriteSwings() { foreach (var k in swings) Line($"[swings] {k.Key}: {k.Value.Values.Sum()} ({string.Join(", ", k.Value.Select(r => r.Key + " " + r.Value))}); attack bonus {string.Join(", ", bonuses[k.Key].Reverse().Select(r => $"+{r.Key} x{r.Value}"))}; against AC {string.Join(", ", classes[k.Key].Reverse().Select(r => $"{r.Key} x{r.Value}"))}"); }
        public void OnEventAboutToTrigger(RuleAttackRoll e) { }
        public void OnEventDidTrigger(RuleAttackRoll e) {
            if (!Mine(e.Initiator) || !Mine(e.Target)) return;
            if (!swings.TryGetValue(N(e.Initiator), out var his)) swings[N(e.Initiator)] = his = new SortedDictionary<string, int>();
            var end = e.Result.ToString(); his[end] = his.TryGetValue(end, out var k) ? k + 1 : 1; Count(bonuses, N(e.Initiator), e.AttackBonus); Count(classes, N(e.Initiator), e.TargetAC);
        }

        static string watched;
        public static void Watch() {
            string S(UnitEntityData u, UnitEntityData o) {
                var m = u.Group.Memory.Find(o);
                return $"{N(u)}[{u.Descriptor.State.LifeState}{(u.Descriptor.State.IsHelpless ? " helpless" : "")}{(u.IsSleeping ? " asleep" : "")}{(u.IsInFogOfWar ? " fog" : "")} combat={(u.IsInCombat ? 1 : 0)}/{((bool)u.Group.IsInCombat ? 1 : 0)} "
                    + $"ready={(Game.Instance.ReadyForCombatUnitGroups.Contains(u.Group) ? 1 : 0)} near={(u.CanBeInVisionRange.Contains(o) ? 1 : 0)} sees={(u.HasLOS(o) ? 1 : 0)} knows={(m == null ? "no" : m.Visible ? "sees" : "recalls")} "
                    + $"waits={(u.CombatState.Cooldown.Initiative > 0 ? 1 : 0)} prepared={(u.CombatState.Prepared ? 1 : 0)} busy={(u.Commands.Empty ? 0 : 1)}]";
            }
            var now = S(Duel.Host, Duel.Guest) + " " + S(Duel.Guest, Duel.Host) + (Game.Instance.Player.IsInCombat ? " party in combat" : "");
            if (now != watched) { watched = now; Duel.Log($"watch {(Duel.Now - T0).ToString("F3", CultureInfo.InvariantCulture)} {now}"); }
        }

        static float Apart(UnitEntityData u) { var other = Hunts.On ? (u == Hunts.Hero ? Hunts.Mobs.Where(m => m.Descriptor.State.IsConscious).OrderBy(m => m.DistanceTo(u)).FirstOrDefault() : Hunts.Hero) : Duel.Guests.Contains(u) ? Duel.Host : Duel.Guest; return other == null ? 0 : u.DistanceTo(other); }

        // What a skill of a fighter is made of, once at the start of a fight: the two sides must have the same.
        static string Parts(UnitEntityData u, StatType s) => s + " " + Parts(u.Stats.GetStat(s));
        static string Parts(ModifiableValue v)
        {
            return v == null ? "-" : $"{v.ModifiedValue} = {v.BaseValue}" + string.Concat(v.Modifiers.Select(m => $" {(m.ModValue < 0 ? "" : "+")}{m.ModValue} {m.ModDescriptor} {m.Source?.Blueprint?.name ?? m.ItemSource?.Blueprint?.name}"));
        }

        public static void State(string tag, UnitEntityData u)
        {
            Line($"[{tag}] {N(u)} HP {u.HPLeft}/{u.MaxHP} temp {u.Stats.TemporaryHitPoints.ModifiedValue} AC {u.Stats.AC.ModifiedValue} init {u.Stats.Initiative.ModifiedValue} "
                + $"dead={u.Descriptor.State.IsDead} combat={u.IsInCombat} at ({u.Position.x:F1}, {u.Position.z:F1}) apart {Apart(u):F1} m speed {u.CurrentSpeedMps:F1} buffs({u.Buffs.RawFacts.Count})"
                + (tag == "start" ? ": " + string.Join(", ", u.Buffs.RawFacts.Select(b => b.Blueprint.name)) : ""));
            if (tag != "start" || u != Duel.Host && u != Duel.Guest) return;
            foreach (var s in new[] { StatType.SkillPersuasion, StatType.CheckIntimidate, StatType.SkillMobility, StatType.SkillAthletics }) Line("[skill] " + N(u) + " " + Parts(u, s));
        }

        public void OnEventAboutToTrigger(RuleDealDamage e) { }
        public void OnEventDidTrigger(RuleDealDamage e) { if (Hunts.On) Hunts.Damage(e.Initiator, e.Target, e.Result); if (Mine(e.Target) || Mine(e.Initiator)) Line($"{N(e.Initiator)} -> {N(e.Target)}: {e.Result} damage ({B(e.Reason.Ability?.Blueprint ?? (BlueprintScriptableObject)e.Reason.Fact?.Blueprint)}), HP left {e.Target.HPLeft}"); }
        public void OnEventAboutToTrigger(RuleHealDamage e) { }
        public void OnEventDidTrigger(RuleHealDamage e) { if (Mine(e.Target) && e.Value > 0) Line($"{N(e.Target)} healed {e.Value} ({B(e.Reason.Ability?.Blueprint ?? (BlueprintScriptableObject)e.Reason.Fact?.Blueprint)}), HP {e.Target.HPLeft}"); }
        public void OnEventAboutToTrigger(RuleCastSpell e) { }
        public void OnEventDidTrigger(RuleCastSpell e) { if (Hunts.On) Hunts.Cast(e.Initiator, B(e.Spell.Blueprint)); if (Mine(e.Initiator)) Line($"{N(e.Initiator)} CASTS {B(e.Spell.Blueprint)} DC {e.Context?.Params?.DC} at {N(e.SpellTarget?.Unit)} success={e.Success} apart {(Duel.Host != null && Duel.Guest != null ? Duel.Host.DistanceTo(Duel.Guest) : 0):F1} m"); }
        public void OnEventAboutToTrigger(RuleSpellResistanceCheck e) { }
        public void OnEventDidTrigger(RuleSpellResistanceCheck e) { if (Mine(e.Initiator) && e.IsSpellResisted) Line($"{N(e.Target)} RESISTS {B(e.Ability)}: spell resistance {e.SpellResistance}, roll {e.Roll}"); }
        public void OnEventAboutToTrigger(RuleSkillCheck e) { }
        public void OnEventDidTrigger(RuleSkillCheck e) { if (e.StatType == Kingmaker.EntitySystem.Stats.StatType.CheckIntimidate && Mine(e.Initiator)) Line($"{N(e.Initiator)} demoralizes: {(int)e.D20} + {e.TotalBonus} v DC {e.DC}: {(e.Success ? "works" : "FAILED")}" + (Duel.Now - T0 < 0.5 ? $" [skill] {e.StatValue} = {Parts(e.Initiator, StatType.CheckIntimidate)}, {Parts(e.Initiator, StatType.SkillPersuasion)}, beside it {Parts(e.Bonus)}" : "")); }
        public void OnEventAboutToTrigger(RuleSavingThrow e) { }
        public void OnEventDidTrigger(RuleSavingThrow e) { if (Mine(e.Initiator)) Line($"{N(e.Initiator)} save {e.Type} {e.RollResult} v DC {e.DifficultyClass}: {(e.IsPassed ? "passed" : "FAILED")} ({B(e.Reason.Ability?.Blueprint)})"); }
        public void HandleBuffDidAdded(Buff b) { if (Mine(b.Owner)) Line($"{N(b.Owner)} +buff {b.Blueprint.name}"); }
        public void HandleBuffDidRemoved(Buff b) { if (Mine(b.Owner)) Line($"{N(b.Owner)} -buff {b.Blueprint.name}"); }
        public void HandleUnitLifeStateChanged(UnitEntityData u, UnitLifeState prev) { if (Mine(u)) Line($"{N(u)} LIFE {prev} -> {u.Descriptor.State.LifeState}"); }
    }

    // ---- Wrath Tactics for both sides ----

    // A Trickster with Persuasion 3 stops everybody whom he demoralizes for a round, and Dazzling Display demoralizes everybody within 30 feet. So he counts before he walks in: he goes to the place where the display
    // reaches the most bodies and leaves the fewest of them free within the 13 m of a Horrid Wilting that a caster places on himself, and only when his swift action and his free cast are ready on arrival.
    // He does not leave a clone that no scroll can raise (Razmir's Mask turns the spell back), nor a main body that the next Rain of Halberds kills. Whoever else he kills is raised beside one of the others,
    // so a Swarm gathers by itself until one display holds all of it. His Rain falls where it hits most, as a player would place the circle; Wrath Tactics knows only points beside a body.
    public static class Gather {
        const float Radius = 9.144f, Spare = 0.15f, Harm = 13f, Round = 6f, Far = 21f, RainRadius = 6.096f, Throw = 11.9f, Enough = 1.7f;
        const string RainOfHalberds = "a759d339d98572a42a0c6e1dcc33453d", SwiftDisplay = "3de922e9946e9804a95500ad97ba2cb2", MoveDisplay = "08c10a3914fa5bf459054a34a7541704";
        class Walk { public Vector3 To, Point; public float Begun, Until, Next, Kept = -1f, Leaving = -1f, Aimed = -1f, Worth; public bool Started; public UnitEntityData Main; public List<UnitEntityData> Foes; }
        static readonly Dictionary<UnitEntityData, Walk> walks = new Dictionary<UnitEntityData, Walk>();
        static float Flat(Vector3 a, Vector3 b) => new Vector2(a.x - b.x, a.z - b.z).magnitude;
        static float Room(UnitEntityData body, Vector3 at) => Radius + body.Corpulence - Spare - Flat(body.Position, at);
        static bool Stands(UnitEntityData u) => u.Buffs.RawFacts.Any(x => x.Blueprint.name == "LastStandBuffEffect" && x.TimeLeft.TotalSeconds > 1.2);      // a Rain lands one second after the cast
        static bool Shielded(UnitEntityData u) => u.Descriptor.State.Features.IsUntargetable;
        static List<UnitEntityData> Living(IEnumerable<UnitEntityData> foes) => foes.Where(u => u.IsInGame && !u.Descriptor.State.IsDead).ToList();
        public static void Clear() => walks.Clear();
        public static bool OnTheWay(UnitEntityData u) => u != null && walks.TryGetValue(u, out var w) && w.Started;
        public static bool Reaches(UnitEntityData me, UnitEntityData body) => walks.ContainsKey(me) && Room(body, me.Position) >= 0;
        public static bool Final(UnitEntityData u) => Duel.Has(u, "RazmirMaskFeature");

        // 100 for every body the display reaches, 60 for the main body, which cannot raise itself and dies of a Rain from farther away too; 60 less for everybody who could hurt him there and is not reached.
        // With the weapon only: within a step of the one he aims at
        static float Score(Vector3 p, Vector3 from, List<UnitEntityData> bodies, UnitEntityData main, UnitEntityData aim, out int n) {
            n = 0; float score = -Flat(p, from), spare = 1f;
            foreach (var b in bodies) {
                float room = Room(b, p);
                if (room >= 0) { n++; score += b == main ? 60f : 100f; spare = Mathf.Min(spare, room); } else if (Flat(b.Position, p) < Harm) score -= 60f;
            }
            return score + (n > 0 ? 10f * spare : 0) + (aim != null && Flat(aim.Position, p) < 1.8f ? 60f : 0);
        }

        // What a Rain of Halberds is worth at a point: 1 for every body in its circle, more for the main body, for one that cannot be raised and for one that it kills
        static float Worth(Vector3 p, List<UnitEntityData> bodies, UnitEntityData main) {
            float sum = 0;
            foreach (var b in bodies) {
                if (Shielded(b) || Flat(b.Position, p) > RainRadius + b.Corpulence - 0.15f) continue;
                sum += Stands(b) ? 0.1f : 1f + (b == main ? 1f : 0) + (Final(b) ? 0.7f : 0) + (b.HPLeft + b.Stats.TemporaryHitPoints.ModifiedValue <= 520 ? 0.7f : 0);
            }
            return sum;
        }
        static void Aim(UnitEntityData me, Walk w) {
            if (w.Aimed == Duel.Now) return; w.Aimed = Duel.Now; w.Worth = 0; w.Point = me.Position;
            var bodies = Living(w.Foes); float best = float.MinValue;
            for (float x = -Throw; x <= Throw; x += 0.5f) for (float z = -Throw; z <= Throw; z += 0.5f) {
                float far = Mathf.Sqrt(x * x + z * z); if (far > Throw) continue; var p = me.Position + new Vector3(x, 0, z);
                float worth = Worth(p, bodies, w.Main); if (worth - 0.01f * far > best) { best = worth - 0.01f * far; w.Worth = worth; w.Point = p; }
            }
            if (bodies.Count > 0) w.Point.y = bodies.OrderBy(b => Flat(b.Position, w.Point)).First().Position.y;
        }
        // Harmony postfixes on Wrath Tactics: the point of his Rain; no Rain at a single healthy clone, no display that reaches nobody, and no new one while he waits for his swift action to leave
        public static void Place(UnitEntityData __1, ref Kingmaker.Utility.TargetWrapper __result) {
            if (!Duel.Active || __1 == null || __result == null || __result.Unit != null || !walks.TryGetValue(__1, out var w)) return;
            Aim(__1, w); __result = new Kingmaker.Utility.TargetWrapper(w.Point);
            Duel.Log($"{__1.CharacterName} aims at ({w.Point.x:F1}, {w.Point.z:F1}), {Flat(w.Point, __1.Position):F1} m away, worth {w.Worth:F1}");
        }
        public static bool Refuses(UnitEntityData me, string ability) {
            if (!walks.TryGetValue(me, out var w)) return false;
            if (ability == RainOfHalberds) { Aim(me, w); return w.Worth < Enough; }
            return (ability == SwiftDisplay || ability == MoveDisplay) && (Duel.Now - w.Leaving < 0.5f || !Living(w.Foes).Any(b => Room(b, me.Position) >= 0));
        }

        public static void Tick(UnitEntityData me, IEnumerable<UnitEntityData> foes, UnitEntityData main, float t, float begins) {
            if (t < begins) return;
            if (!walks.TryGetValue(me, out var w)) walks[me] = w = new Walk { Foes = foes.ToList(), Main = main };
            var state = me.Descriptor.State; float now = Duel.Now; bool moving = me.Commands.Raw.Any(c => c is UnitMoveTo && !c.IsFinished);
            if (!state.IsConscious || !state.CanAct || !state.CanMove) { w.Started = false; return; }
            if (w.Started) { if (Flat(me.Position, w.To) < 0.1f || now > w.Until || !moving && now > w.Begun + 0.4f) { w.Started = false; w.Next = now + 0.5f; } return; }
            if (now < w.Next) return; w.Next = now + 0.2f;
            if (me.Commands.Raw.Any(c => c != null && !c.IsFinished && !(c is UnitMoveTo))) return;                        // a display, a spell or a blow is on its way
            var living = Living(w.Foes); if (living.Count == 0) return;
            bool dry = me.Descriptor.Spellbooks.All(b => !b.Blueprint.Spontaneous || Enumerable.Range(5, 3).All(l => b.GetSpontaneousSlots(l) <= 0));   // no strong spell left: the weapon
            var aim = dry ? Duel.Focus(me) : null; var at = me.Position;
            float mine = Score(at, at, living, main, aim, out int here); if (here == living.Count && aim == null) return;
            bool safe = living.All(b => Flat(b.Position, at) >= Harm), quiet = living.All(b => Room(b, at) >= 0 || Flat(b.Position, at) >= Harm);
            if (me.HPLeft < (safe ? 0.7f : 0.3f) * me.MaxHP && t < begins + 60f) return;                                     // he heals first
            bool finish = !dry && living.Any(b => Room(b, at) >= 0 && (Final(b) && quiet || b == main && !Shielded(b) && b.HPLeft <= 500));
            if (finish) { if (w.Kept < 0) w.Kept = now; if (now - w.Kept < 36f) return; } else w.Kept = -1f;
            var places = new List<(float Score, Vector3 P, int N)>();
            for (float x = -Far; x <= Far; x += 0.5f) for (float z = -Far; z <= Far; z += 0.5f) {
                if (x * x + z * z > Far * Far) continue; var p = at + new Vector3(x, 0, z);
                float score = Score(p, at, living, main, aim, out int n); if (score >= mine + (dry ? 25f : 50f)) places.Add((score, p, n));
            }
            foreach (var c in places.OrderByDescending(c => c.Score).Take(40)) {
                if (Flat(ObstacleAnalyzer.TraceAlongNavmesh(at, c.P), c.P) > 0.3f) continue;
                float far = Flat(c.P, at), takes = far / Mathf.Max(3.5f, me.CombatSpeedMps), beat = (t + takes) % Round;
                if (c.N > here && (me.CombatState.Cooldown.SwiftAction > takes + 0.2f || !dry && far > 3f && (beat < 0.1f || beat > 1.8f))) { w.Leaving = now; return; }   // Razmir's Mask gives the free cast back on every sixth second
                w.To = c.P; w.Started = true; w.Begun = now; w.Until = now + takes * 1.4f + 0.6f; me.Commands.Run(new UnitMoveTo(c.P, 0.05f));
                Duel.Log($"t={t:F1} {me.CharacterName} counts and walks {far:F1} m to ({c.P.x:F1}, {c.P.z:F1}): there the display reaches {c.N} of {living.Count}, here {here}" + (living.Contains(main) ? "" : "; their main body is dead"));
                return;
            }
        }
    }

    public static class WrathTacticsBridge {
        public static UnitEntityData Owner;                            // the unit whose rules are being evaluated
        static bool installed;
        static Type T(string n) => AccessTools.TypeByName("WrathTactics." + n) ?? throw new Exception("Wrath Tactics type missing: " + n);

        static bool GuestSide => Owner != null && Duel.Guests.Contains(Owner);

        public static List<UnitEntityData> Party(Player p) {
            if (!Duel.Active) return p.PartyAndPets;
            if (GuestSide) return Duel.Guests;
            if (Owner != null) return p.PartyAndPets;
            // The main loop: everybody gets a turn. Both sides think at the same moments, twice a second: the higher initiative first.
            return p.PartyAndPets.Where(u => !Duel.IsDuelist(u)).Concat(Duel.HostTeam.Concat(Duel.Guests).OrderBy(u => u.CombatState, TiesByInitiative.Order)).ToList();
        }
        public static bool IsFoe(UnitEntityData u) => GuestSide ? u.Group.IsPlayerParty : u.IsPlayersEnemy;

        // The potions and scrolls of a guest are in the bag of the main character. In the game the whole party uses one pack, so a clone or a pet without usable items of its own reaches into it. A rod or potion in its own quick slots does not count: until 0.11.21 it did, and the clones of a guest with rods could not read his scrolls.
        public static ItemsCollection Bag(Player p) => !GuestSide ? p.Inventory : (Owner != Duel.Guest && !Owner.Inventory.Items.Any(i => i is ItemEntityUsable && i.HoldingSlot == null) ? Duel.Guest : Owner).Inventory;

        // Wrath Tactics takes nobody below 1 HP for a target, and stops the rules of such a character. Monsters die at 0 HP, but a duelist lies unconscious until
        // his Constitution below 0 is reached, and with Ferocity he even fights on for a round. So in a duel: whoever is not dead is still a target, and whoever is awake still follows his rules.
        static bool Lingers(UnitEntityData u) => Duel.Active && Duel.IsDuelist(u) && u.HPLeft <= 0 && !u.Descriptor.State.IsDead;
        public static int Left(UnitEntityData u) => Lingers(u) ? 1 : u.HPLeft;
        public static int OwnLeft(UnitEntityData u) => Lingers(u) && u.Descriptor.State.IsConscious ? 1 : u.HPLeft;
        public static bool StillFought(UnitEntityData u) => u.IsInCombat || Lingers(u) || Duel.Active && Duel.IsDuelist(u) && !u.Descriptor.State.IsDead;

        public static void Install(Harmony h) {
            if (installed) return;
            var getBag = AccessTools.PropertyGetter(typeof(Player), "Inventory");
            var getParty = AccessTools.PropertyGetter(typeof(Player), "PartyAndPets");
            var getFoe = AccessTools.PropertyGetter(typeof(UnitEntityData), "IsPlayersEnemy");
            var getLeft = AccessTools.PropertyGetter(typeof(UnitEntityData), "HPLeft");
            var swap = new HarmonyMethod(typeof(WrathTacticsBridge), nameof(Swap));
            int n = 0;
            foreach (var type in T("Engine.TacticsEvaluator").Assembly.GetTypes().Where(t => t.FullName.StartsWith("WrathTactics.Engine")))
                foreach (var m in AccessTools.GetDeclaredMethods(type)) {
                    if (m.IsAbstract || m.ContainsGenericParameters || m.GetMethodBody() == null) continue;
                    bool hit = PatchProcessor.ReadMethodBody(m).Any(x => Equals(x.Value, getParty) || Equals(x.Value, getFoe) || Equals(x.Value, getBag) || Equals(x.Value, getLeft));
                    if (!hit) continue;
                    h.Patch(m, transpiler: swap); n++;
                    Duel.Log("bridge: " + type.Name + "." + m.Name);
                }
            h.Patch(AccessTools.Method(T("Engine.TacticsEvaluator"), "EvaluateUnit"),
                prefix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(Enter)), finalizer: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(Leave)));
            h.Patch(AccessTools.Method(T("Engine.TacticsEvaluator"), "EvaluateUnit"), prefix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(NotOnTheWay)));
            h.Patch(AccessTools.Method(T("Engine.CommandDiagnostics"), "Relevant"), postfix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(GuestToo)));
            h.Patch(AccessTools.Method(T("Engine.TacticsEvaluator"), "Tick"), prefix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(RealTimeOnly)));
            findSpell = AccessTools.Method(T("Engine.ActionValidator"), "FindAbility");
            h.Patch(AccessTools.Method(T("Persistence.ConfigManager"), "Save"), prefix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(NoSave)));
            h.Patch(AccessTools.Method(T("Engine.ActionValidator"), "TryGetFleeDestination"), postfix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(IntoTheOpen)));
            foreach (var m in AccessTools.GetDeclaredMethods(T("Engine.TargetResolver")).Where(m => m.Name.StartsWith("GetEnemy") && m.Name != "GetEnemyMostEnemyNeighbors"))   // that one is for areas
                h.Patch(m, postfix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(FocusNearest)));
            h.Patch(AccessTools.Method(T("Engine.ConditionEvaluator"), "EvaluateEnemyPick"), prefix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(FocusPicked)));
            h.Patch(AccessTools.Method(T("Engine.ConditionEvaluator"), "EvaluateUnitProperty"), prefix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(FocusOnly)));
            h.Patch(AccessTools.Method(T("Engine.MetamagicRodResolver"), "TryResolve"), postfix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(SixChargesToo)));
            h.Patch(AccessTools.Method(T("Engine.CommandExecutor"), "ConsumeInventoryItem"), postfix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(ScrollCosts)));
            h.Patch(AccessTools.Method(T("Engine.ActionValidator"), "CanExecute"), postfix: new HarmonyMethod(typeof(WrathTacticsBridge), nameof(OneReader)));
            h.Patch(AccessTools.Method(T("Engine.CommandExecutor"), "BuildTargetWrapper"), postfix: new HarmonyMethod(typeof(Gather), nameof(Gather.Place)));
            installed = true;
            Duel.Log($"bridge: {n} methods of Wrath Tactics patched");
        }

        // There are two Grandmaster's Rods. The one with 3 charges says "Empower, Maximize" and Wrath Tactics finds it. The one with 6 charges says only "Maximize" and gets
        // its Empower from a second component, so a rule with this rod never took it. When the first has no charge left, the second one is taken.
        const string SixCharges = "32deec61b85a4a39921c94e94cc2554d";
        static void SixChargesToo(UnitEntityData __0, AbilityData __1, Metamagic __2, ref ActivatableAbility __result) {
            if (__result != null || __0 == null || __1 == null || __2 != (Metamagic.Empower | Metamagic.Maximize)) return;
            foreach (var rod in __0.ActivatableAbilities.RawFacts) {
                if (rod.Blueprint.AssetGuid.ToString() != SixCharges) continue;
                var mech = rod.Blueprint.Buff?.GetComponent<Kingmaker.Designers.Mechanics.Facts.MetamagicRodMechanics>();
                if (mech != null && mech.IsSuitableAbility(__1) && (rod.IsOn || rod.IsAvailable)) { __result = rod; return; }
            }
        }

        // Against several bodies the rules see one target at a time (Duel.Focus). Rules that count enemies still count them all.
        static string SubjectOf(object condition) => Traverse.Create(condition).Property("Subject").GetValue()?.ToString();
        static void FocusNearest(UnitEntityData __0, ref UnitEntityData __result) { if (__result != null) __result = Duel.Focus(__0) ?? __result; }
        // the nearest, the lowest AC, the lowest HP and so on: all of them mean the one target
        static void FocusPicked(object __0, UnitEntityData __1, ref Func<UnitEntityData, float> __2, bool __3) {
            var focus = Duel.Focus(__1); if (focus == null) return;
            var other = __2; float first = __3 ? float.MaxValue : float.MinValue; __2 = u => u == focus ? first : other(u);
        }
        static bool FocusOnly(object __0, UnitEntityData __1, ref bool __result) {
            var focus = Owner == null || __1 == null || !Duel.IsDuelist(__1) || Duel.Guests.Contains(__1) == Duel.Guests.Contains(Owner) ? null : Duel.Focus(Owner);
            if (focus == null || focus == __1) return true;
            var subject = SubjectOf(__0); if (subject == null || !subject.StartsWith("Enemy") || subject == "EnemyCount") return true;
            __result = false; return false;
        }

        // "Move away" of Wrath Tactics takes the farthest of 9 straight lines and so ends in a corner of the map, where she stands and is shot. A player would not do that.
        // In a duel the way with the most room at its end is taken instead, past the enemy if need be.
        static void IntoTheOpen(UnitEntityData owner, Vector3 anchor, float required, ref Vector3 destination, ref bool __result) {
            if (!Duel.Active || !Duel.IsDuelist(owner)) return;
            float Flat(Vector3 a, Vector3 b) => new Vector2(a.x - b.x, a.z - b.z).magnitude;
            Vector3 To(Vector3 a, float angle, float far) => ObstacleAnalyzer.TraceAlongNavmesh(a, a + Quaternion.Euler(0, angle, 0) * Vector3.forward * far);
            var from = owner.Position; float best = float.MinValue, room = 0; var to = from;
            for (int a = 0; a < 360; a += 10) foreach (var far in new[] { 12f, 18f, 24f }) {
                var end = To(from, a, far); float walked = Flat(end, from), apart = Flat(end, anchor);
                if (walked < 5f) continue;
                float open = 0; for (int b = 0; b < 360; b += 45) open += Mathf.Min(16f, Flat(To(end, b, 16f), end)) / 8f;
                float score = Mathf.Min(apart, required + 1f) - 2f * Mathf.Max(0, 18f - apart) - 0.7f * Mathf.Max(0, apart - required - 4f) + 0.7f * open - 0.15f * walked;
                for (int k = 1; k <= 4; k++) if (Flat(Vector3.Lerp(from, end, k / 4f), anchor) < 18f) score -= 1.5f;            // on the way he shoots too
                if (Duel.Middle is Vector3 middle && Duel.RunWithin > 0) score -= 3f * Mathf.Max(0, Flat(end, middle) - Duel.RunWithin);
                if (score > best) { best = score; to = end; room = open; }
            }
            if (best == float.MinValue) return;
            destination = to; __result = true;
            Duel.Log($"{owner.CharacterName} runs {Flat(to, from):F0} m to ({to.x:F0}, {to.z:F0}), {Flat(to, anchor):F0} m from the enemy, room {room:F0} m");
        }

        static IEnumerable<CodeInstruction> Swap(IEnumerable<CodeInstruction> code, MethodBase original) {
            var getParty = AccessTools.PropertyGetter(typeof(Player), "PartyAndPets");
            var getFoe = AccessTools.PropertyGetter(typeof(UnitEntityData), "IsPlayersEnemy");
            var getBag = AccessTools.PropertyGetter(typeof(Player), "Inventory");
            var getLeft = AccessTools.PropertyGetter(typeof(UnitEntityData), "HPLeft");
            var getFighting = AccessTools.PropertyGetter(typeof(UnitEntityData), "IsInCombat");
            bool own = original.Name == "Tick" || original.Name == "EvaluateUnit", foes = original.Name.Contains("GetVisibleEnemies") || original.Name == "IsLivingCombatEnemy";
            foreach (var c in code) {
                if (Equals(c.operand, getLeft)) { c.opcode = OpCodes.Call; c.operand = AccessTools.Method(typeof(WrathTacticsBridge), own ? nameof(OwnLeft) : nameof(Left)); }
                else if (foes && Equals(c.operand, getFighting)) { c.opcode = OpCodes.Call; c.operand = AccessTools.Method(typeof(WrathTacticsBridge), nameof(StillFought)); }
                else if (Equals(c.operand, getBag)) { c.opcode = OpCodes.Call; c.operand = AccessTools.Method(typeof(WrathTacticsBridge), nameof(Bag)); }
                else if (Equals(c.operand, getParty)) { c.opcode = OpCodes.Call; c.operand = AccessTools.Method(typeof(WrathTacticsBridge), nameof(Party)); }
                else if (Equals(c.operand, getFoe)) { c.opcode = OpCodes.Call; c.operand = AccessTools.Method(typeof(WrathTacticsBridge), nameof(IsFoe)); }
                yield return c;
            }
        }
        static void Enter(UnitEntityData unit) => Owner = unit;
        static void Leave() => Owner = null;
        // Wrath Tactics takes scrolls and potions out of the pack with a direct cast, not with an order that the game could refuse. So a body that cannot act went on reading scrolls: two clones, both stopped by a
        // Trickster, healed their main body (seen on 2026-12-28). In the game nobody can use an item in that state. So no rule is looked at while its owner cannot act.
        static bool Able(UnitEntityData u) => u == null || !Duel.Active || !Duel.IsDuelist(u) || !(u.Descriptor.State is var state && (state.IsHelpless || state.Prone.Active || state.HasCondition(UnitCondition.CantAct) || state.HasCondition(UnitCondition.Dazed) || state.HasCondition(UnitCondition.Stunned)));
        static bool NotOnTheWay(UnitEntityData unit) => Able(unit) && !Gather.OnTheWay(unit);   // an attack ordered by a rule would stop the walk
        // The direct cast also charges nothing. So a body without another order read a new Scroll of Heal, Mass at every look at its rules, up to 13 in 6 seconds (seen on 2026-12-28). In the game a scroll is a
        // standard action. So in a duel it takes the standard action of the round, as an order would. And one body reads at a time: a player who leads six bodies does not let four of them read the same scroll at once.
        static readonly Dictionary<string, float> read = new Dictionary<string, float>();
        static string ReadBy(UnitEntityData reader, string ability) => (Duel.Guests.Contains(reader) ? "guest " : "host ") + ability;
        static void ScrollCosts(Kingmaker.Blueprints.Items.Equipment.BlueprintItemEquipmentUsable __1, UnitEntityData __2) {
            if (!Duel.Active || __1 == null || __2 == null || !Duel.IsDuelist(__2) || __1.Type != Kingmaker.Blueprints.Items.Equipment.UsableItemType.Scroll) return;
            var rest = __2.CombatState.Cooldown; rest.StandardAction = Mathf.Max(rest.StandardAction, 6f); rest.MoveAction = Mathf.Max(rest.MoveAction, 3f);
            read[ReadBy(__2, __1.Ability.AssetGuid.ToString())] = Duel.Now;
        }
        static void OneReader(object __0, UnitEntityData __1, ref bool __result) {
            if (!__result || !Duel.Active || __1 == null || !Duel.IsDuelist(__1)) return;
            var id = Traverse.Create(__0).Property("AbilityId").GetValue()?.ToString(); if (id == null || id.Length < 32) return;
            if (read.TryGetValue(ReadBy(__1, id.Substring(0, 32)), out var at) && Duel.Now >= at && Duel.Now - at < 1f || Gather.Refuses(__1, id.Substring(0, 32))) __result = false;
        }
        static bool NoSave() => !Duel.Active && !Hunts.On;
        static bool RealTimeOnly() => !Turns.On;

        // A spell by the key that the rules files use: guid@Llevel#metamagic.
        static MethodInfo findSpell;
        public static AbilityData FindSpell(UnitEntityData u, string key) => (AbilityData)findSpell.Invoke(null, new object[] { u, key });

        // When a command of one of our own has ended, the rules are read again at once instead of at the next half second: for the guest's commands too.
        static void GuestToo(UnitCommand command, ref bool __result) {
            if (!__result && Duel.Active && command != null && Duel.Guests.Contains(command.Executor)) __result = command is UnitUseAbility || command is UnitAttack || command is UnitMoveTo;
        }

        // The guest's rules come from his own game's rules file; they are added in memory only.
        public static void AddRules(Side side, string otherFile = null) {
            var file = otherFile ?? Path.Combine((string)AccessTools.Property(T("Main"), "ModPath")?.GetValue(null) ?? (string)AccessTools.Field(T("Main"), "ModPath").GetValue(null),
                "UserSettings", "tactics-" + side.GameId + ".json");
            var set = new JsonSerializerSettings();
            set.Converters.Add((JsonConverter)Activator.CreateInstance(T("Persistence.SafeConditionConverter"), true));
            var type = T("Models.TacticsConfig");
            var his = JsonConvert.DeserializeObject(File.ReadAllText(file), type, set);
            var mine = AccessTools.Property(T("Persistence.ConfigManager"), "Current").GetValue(null);
            var rules = AccessTools.Property(type, "CharacterRules");
            var from = (IDictionary)rules.GetValue(his); var to = (IDictionary)rules.GetValue(mine);
            var team = side.UnitId == Duel.Host.UniqueId ? Duel.HostTeam : Duel.Guests;
            foreach (var u in team) { var id = u.UniqueId.Replace("duel_", ""); if (from.Contains(id)) to[u.UniqueId] = from[id]; else to.Remove(u.UniqueId); }
            // Both sides think equally often, whichever playthrough the host's settings belong to, and rules for everybody in that playthrough stay out.
            // Against monsters the file with the rules decides: 0.5 seconds is the default of Wrath Tactics.
            var tick = Hunts.On && AccessTools.Property(type, "TickIntervalSeconds").GetValue(his) is float wanted && wanted >= 0.1f ? wanted : 0.5f;
            AccessTools.Property(type, "TickIntervalSeconds").SetValue(mine, tick); if (tick != 0.5f) Duel.Log($"Wrath Tactics thinks every {tick} s");
            (AccessTools.Property(type, "GlobalRules").GetValue(mine) as IList)?.Clear();
            // When the host falls, the mod takes the fight for over and thinks only every 2 seconds, for the guest too. In memory, until the next save is loaded:
            if (Duel.Active) AccessTools.Property(type, "OutOfCombatTickIntervalSeconds").SetValue(mine, AccessTools.Property(type, "TickIntervalSeconds").GetValue(mine));
            AccessTools.Method(T("Engine.TacticsEvaluator"), "Reset")?.Invoke(null, null);
            Duel.Log($"rules of {side.Name}: " + string.Join(", ", team.Select(u => $"{u.CharacterName} {(to.Contains(u.UniqueId) ? ((IList)to[u.UniqueId]).Count : 0)}")) + (otherFile == null ? "" : " from " + Path.GetFileName(otherFile)));
        }

        // Whoever has rules follows only them: the game's own AI stays out, and so does the ability on automatic, which works for the player's side only.
        public static void FindRuled() {
            var rules = (IDictionary)AccessTools.Property(T("Models.TacticsConfig"), "CharacterRules").GetValue(AccessTools.Property(T("Persistence.ConfigManager"), "Current").GetValue(null));
            foreach (var u in Duel.HostTeam.Concat(Duel.Guests))
                if (rules.Contains(u.UniqueId) && ((IList)rules[u.UniqueId]).Count > 0) { Duel.Ruled.Add(u); if (Duel.HostTeam.Count + Duel.Guests.Count > 2) u.Brain.AutoUseAbility = null; }
        }
    }

    // ---- fair conditions and safety ----

    [HarmonyPatch(typeof(RuleInitiativeRoll), nameof(RuleInitiativeRoll.OnTrigger))]
    static class LogInitiative {
        static void Postfix(RuleInitiativeRoll __instance) {
            if (Duel.Active) Duel.Log($"initiative {__instance.Initiator.CharacterName}: {__instance.Result}");
        }
    }

    [HarmonyPatch(typeof(GameOverController), nameof(GameOverController.Tick))]
    static class NoGameOver {
        static readonly System.Reflection.MethodInfo reason = AccessTools.Method(typeof(GameOverController), "TryFindReasonToFail"); static bool lost;
        // The duel goes on, but the log says when the game itself would count the host as defeated, and why.
        static bool Prefix() {
            if (!Duel.Active) { lost = false; return true; }
            try {
                var a = new object[] { null }; var now = (bool)reason.Invoke(null, a) && Duel.Host != null && !Duel.Host.Descriptor.State.IsConscious;      // the guest, a main character too, does not count
                if (now != lost) { lost = now; Duel.Log(now ? $"GAME RULE: the host has lost, {a[0]} (counts after 2 rounds in combat)" : "GAME RULE: the host has not lost any more"); }
            } catch (Exception e) { if (!lost) { lost = true; Duel.Log("GAME RULE: " + e.Message); } }
            return false;
        }
    }

    // Raise Dead and Resurrection ask for a companion of the player. In a duel the guest's side may raise its own dead as well.
    [HarmonyPatch(typeof(Kingmaker.UnitLogic.Abilities.Components.TargetCheckers.AbilityTargetIsDeadCompanion), "IsTargetRestrictionPassed")]
    static class GuestsRaiseTheirDead {
        static void Postfix(UnitEntityData __0, Kingmaker.Utility.TargetWrapper __1, ref bool __result) {
            var u = __1?.Unit; if (!__result && Duel.Active && u != null && Duel.Guests.Contains(__0) && Duel.Guests.Contains(u)) __result = u.Descriptor.State.IsDead;
        }
    }

    // Both characters have the game's own AI switched off (the rules play them), but the game forces it on for enemies.
    [HarmonyPatch(typeof(UnitEntityData), nameof(UnitEntityData.IsAIEnabled), MethodType.Getter)]
    static class GuestPlaysByRules { static void Postfix(UnitEntityData __instance, ref bool __result) { if (Duel.Active && (__instance == Duel.Guest || Duel.Ruled.Contains(__instance))) __result = false; } }

    // The monsters' faction counts nobody as an ally, not even the caster: his own "allies around" spells (Restore Undead) would miss him.
    [HarmonyPatch(typeof(UnitEntityData), nameof(UnitEntityData.IsAlly))]
    static class GuestIsHisOwnAlly {
        static void Postfix(UnitEntityData __instance, UnitEntityData unit, ref bool __result) {
            if (Duel.Active && !__result && Duel.Guests.Contains(__instance) && Duel.Guests.Contains(unit)) __result = true;
        }
    }

    // The same for spells which may not be aimed at friends ("personal" range): the filter lets the player's side through, not the guest.
    [HarmonyPatch]
    static class GuestMayTargetHimself {
        static IEnumerable<MethodBase> TargetMethods() =>
            typeof(AbilityTargetsAround).GetNestedTypes(BindingFlags.NonPublic).SelectMany(t => AccessTools.GetDeclaredMethods(t)).Concat(AccessTools.GetDeclaredMethods(typeof(AbilityTargetsAround)))
                .Where(m => !m.IsAbstract && !m.ContainsGenericParameters && m.GetMethodBody() != null && PatchProcessor.ReadMethodBody(m).Any(x => Equals(x.Value, Get)));
        static readonly MethodInfo Get = AccessTools.PropertyGetter(typeof(UnitEntityData), "IsPlayerFaction");
        public static bool OneOfUs(UnitEntityData u) => u.IsPlayerFaction || Duel.Active && Duel.Guests.Contains(u);
        static IEnumerable<CodeInstruction> Transpiler(IEnumerable<CodeInstruction> code) {
            foreach (var c in code) {
                if (Equals(c.operand, Get)) { c.opcode = OpCodes.Call; c.operand = AccessTools.Method(typeof(GuestMayTargetHimself), nameof(OneOfUs)); }
                yield return c;
            }
        }
    }

    // Whoever is in the fog of war falls asleep when the fight is over: the clock of rounds stands still and nothing is noticed. When the host fell, the fog
    // closed over both. The guest got his free spell back 3 seconds late and saw the host's return late; the host, back from death, could not be ordered about
    // for a moment, counted as hidden and slept on for 0.8 seconds, and the first round of the new fight began that much late: longer than the 6 seconds in
    // which nobody can touch her, so she came first. Neither of the two is ever hidden.
    [HarmonyPatch(typeof(UnitEntityData), nameof(UnitEntityData.AlwaysRevealedInFogOfWar), MethodType.Getter)]
    static class BothStayAwake { static void Postfix(UnitEntityData __instance, ref bool __result) { if (Duel.IsDuelist(__instance)) __result = true; } }

    // Two orders at the same moment: in real time the game carries them out in the order of a list that has nothing to do with the builds. Here they go by the order of turn-based mode,
    // the game's own: the initiative rolled for this fight, then the bonus, then Dexterity, then one more roll.
    [HarmonyPatch(typeof(SleepingUnitsController), nameof(SleepingUnitsController.Tick))]
    static class TiesByInitiative {
        public static readonly UnitCombatPrepareController.UnitEntityOrderComaprer Order = new UnitCombatPrepareController.UnitEntityOrderComaprer();
        static void Postfix() {
            if (!Duel.Active || Duel.Host == null || Duel.Guest == null) return;
            var units = Game.Instance.State.AwakeUnits; var places = new List<int>();
            for (int i = 0; i < units.Count; i++) if (Duel.IsDuelist(units[i])) places.Add(i);
            var inOrder = places.Select(i => units[i]).OrderBy(u => u.CombatState, Order).ToList();
            for (int i = 0; i < places.Count; i++) units[places[i]] = inOrder[i];
        }
    }

    // The game reads the size of a Swarm from the player's main character. A Swarm that comes as a guest would have size 0: its own size counts, for its clones too.
    [HarmonyPatch(typeof(UnitPropertyExtension), nameof(UnitPropertyExtension.GetInt))]
    static class SwarmHasItsOwnSize {
        static void Postfix(UnitProperty property, UnitEntityData unit, ref int __result) {
            if (!Duel.Active || property != UnitProperty.SwarmScale || unit == null) return;
            __result = (unit.Get<UnitPartLocustSwarm>() ?? unit.Master?.Get<UnitPartLocustSwarm>())?.CurrentScale ?? 0;
        }
    }

    // "Party members" in an item means the player's party: in a duel it is the team of the one who wears it (Ring of Guiding Star).
    [HarmonyPatch(typeof(ContextActionPartyMembers), "RunAction")]
    static class PartyMembersOfTheWearer {
        static bool Prefix(ContextActionPartyMembers __instance) {
            var context = ContextData<MechanicsContext.Data>.Current?.Context;
            var caster = context?.MaybeCaster;
            if (!Duel.Active || caster == null || !Duel.IsDuelist(caster)) return true;
            foreach (var u in Duel.Guests.Contains(caster) ? Duel.Guests.ToList() : Duel.HostTeam.ToList())
                using (context.GetDataScope(u)) __instance.Action.Run();
            return false;
        }
    }

    // The same for a spell that asks whether its target is in the party: Second Breath and Heroes Never Surrender filled up nothing for the guest.
    [HarmonyPatch(typeof(ContextConditionIsPartyMember), "CheckCondition")]
    static class PartyOfTheCaster {
        static void Postfix(ContextConditionIsPartyMember __instance, ref bool __result) {
            var context = ContextData<MechanicsContext.Data>.Current?.Context; var caster = context?.MaybeCaster; var unit = ContextData<MechanicsContext.Data>.Current?.CurrentTarget?.Unit;
            if (!Duel.Active || caster == null || unit == null || !Duel.IsDuelist(caster) || !Duel.IsDuelist(unit)) return;
            __result = Duel.Guests.Contains(caster) == Duel.Guests.Contains(unit);
        }
    }

    // A Swarm eats whom it kills: the body leaves the game and the gear falls to the ground. The game spares the player's own characters.
    // Both duelists are players' characters, so neither is eaten, and one who returns from death returns.
    [HarmonyPatch(typeof(ContextActionDevourBySwarm), "RunAction")]
    static class NoDuelistIsEaten {
        static bool Prefix() {
            var unit = ContextData<MechanicsContext.Data>.Current?.CurrentTarget?.Unit;
            return !Duel.Active || unit == null || !Duel.IsDuelist(unit);
        }
    }

    // While both wait for the start, no aura of one side touches the other: Swarm Feast reaches 50 feet and would open the fight before both are ready.
    [HarmonyPatch(typeof(AreaEffectEntityData), "ShouldUnitBeInside")]
    static class NoContactBeforeTheStart {
        static void Postfix(AreaEffectEntityData __instance, UnitEntityData unit, ref bool __result) {
            if (!__result || !Duel.Calm || !Duel.IsDuelist(unit)) return;
            var caster = __instance.Context?.MaybeCaster;
            if (caster != null && Duel.IsDuelist(caster) && Duel.Guests.Contains(caster) != Duel.Guests.Contains(unit)) __result = false;
        }
    }

    // Outside a fight only the auras of the player's own party work: the guest's work too, so that both roll the same initiative.
    [HarmonyPatch(typeof(AreaEffectEntityData), nameof(AreaEffectEntityData.Tick))]
    static class GuestKeepsHisAuras {
        public static bool InRoster(UnitEntityData u) => u.IsInCompanionRoster() || Duel.Active && Duel.Guests.Contains(u);
        static IEnumerable<CodeInstruction> Transpiler(IEnumerable<CodeInstruction> code) {
            var faction = AccessTools.PropertyGetter(typeof(UnitEntityData), "IsPlayerFaction");
            var roster = AccessTools.Method(typeof(UnitHelper), nameof(UnitHelper.IsInCompanionRoster)); int n = 0;
            foreach (var c in code) {
                if (Equals(c.operand, faction)) { c.opcode = OpCodes.Call; c.operand = AccessTools.Method(typeof(GuestMayTargetHimself), nameof(GuestMayTargetHimself.OneOfUs)); n++; }
                else if (Equals(c.operand, roster)) { c.opcode = OpCodes.Call; c.operand = AccessTools.Method(typeof(GuestKeepsHisAuras), nameof(InRoster)); n++; }
                yield return c;
            }
            if (n != 2) throw new Exception("AreaEffectEntityData.Tick has changed: " + n);
        }
    }

    // After a fight the game sends enemies back to the place where they stood when it began: not the guest, the host stays where he is too.
    [HarmonyPatch(typeof(UnitCombatState), nameof(UnitCombatState.ReturnToStartingPositionIfNeeded))]
    static class GuestStaysWhereHeIs { static bool Prefix(UnitCombatState __instance) => !(Duel.Active && Duel.Guests.Contains(__instance.Unit)); }

    // When a fight is over, the game lets every fallen character get up again after 9 seconds. That is no ability of the build: only a return of her or his own counts.
    [HarmonyPatch(typeof(UnitReturnToConsciousController), nameof(UnitReturnToConsciousController.MakeUnitConscious))]
    static class NoGiftOfLife { static bool Prefix(UnitEntityData unit) => !Duel.IsDuelist(unit) && !Hunts.Known(unit); }

    [HarmonyPatch(typeof(SaveManager), nameof(SaveManager.IsSaveAllowed))]
    static class NoSaving { static void Postfix(ref bool __result) { if (Duel.Active || Hunts.On) __result = false; } }

    [HarmonyPatch(typeof(RuleDealDamage), "ApplyDifficultyModifiers")]
    static class FairDamage {
        static bool Prefix(RuleDealDamage __instance, int damage, ref int __result) {
            if (!Duel.IsDuelist(__instance.Initiator)) return true;
            __instance.DifficultyModifier = 1f; __result = Math.Max(0, damage); return false;
        }
    }

    // Unfair gives enemies more ability damage and +4 on the DC of their spells: not in a duel.
    [HarmonyPatch]
    static class FairStatDamage {
        static IEnumerable<MethodBase> TargetMethods() => new MethodBase[] {
            AccessTools.Method(typeof(RuleDealStatDamage), nameof(RuleDealStatDamage.OnTrigger)),
            AccessTools.Method(typeof(RuleCalculateAbilityParams), nameof(RuleCalculateAbilityParams.OnTrigger)) };
        public static bool Raised(UnitEntityData u) => u.IsPlayersEnemy && !Duel.IsDuelist(u);
        static IEnumerable<CodeInstruction> Transpiler(IEnumerable<CodeInstruction> code) {
            var get = AccessTools.PropertyGetter(typeof(UnitEntityData), "IsPlayersEnemy");
            foreach (var c in code) {
                if (Equals(c.operand, get)) { c.opcode = OpCodes.Call; c.operand = AccessTools.Method(typeof(FairStatDamage), nameof(Raised)); }
                yield return c;
            }
        }
    }
}
