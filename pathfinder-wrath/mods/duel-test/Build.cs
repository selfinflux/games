// Builds a character from a written plan, without the screen and the mouse: order.txt "create" goes from the main menu through the New game pages and the
// character creation, "build" takes the level-ups the character has the experience for, "portraits" writes the portraits of the creation into numbered pictures.
// Everything goes through the game's own level-up controller, the one behind the level-up window, so each choice passes the game's own check (experience,
// prerequisites, points) and nothing is edited afterwards. A choice the game refuses, a page the plan forgot or a point that is left over stops the job before the
// level is accepted, and the log lists what the game offers there.
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using HarmonyLib;
using Kingmaker;
using Kingmaker.Blueprints;
using Kingmaker.Blueprints.Classes;
using Kingmaker.Blueprints.Classes.Selection;
using Kingmaker.Blueprints.Root;
using Kingmaker.EntitySystem.Entities;
using Kingmaker.EntitySystem.Stats;
using Kingmaker.Enums;
using Kingmaker.PubSubSystem;
using Kingmaker.Settings;
using Kingmaker.UI.MVVM._VM.CharGen;
using Kingmaker.UI.MVVM._VM.CharGen.Phases.Pregen;
using Kingmaker.UI.MVVM._VM.NewGame.Difficulty;
using Kingmaker.UI.MVVM._VM.NewGame.Story;
using Kingmaker.UnitLogic;
using Kingmaker.UnitLogic.Class.LevelUp;
using Newtonsoft.Json;
using UnityEngine;

namespace DuelTest {
    public class BuildStep {
        public int Level;                    // the character level or the mythic rank this step leads to
        public bool Mythic;
        public string Class, Archetype;      // ids of blueprints; the archetype only at the first level of the class
        public string Stat;                  // the attribute point of levels 4, 8, 12 ...
        public string Portrait;              // id of a mythic portrait, where the game offers one (mythic rank 9)
        public List<string> Skills;          // in this order, round after round, until the points are spent; null: the list of the plan
        public List<string> Picks = new List<string>();   // internal names of feats and features; "WeaponFocus:ThrowingAxe", "SpellFocus:Necromancy", "SpellSpecializationFirst:HorridWilting" for one that asks for a weapon, a school, an attribute or a spell
        public List<string> Spells = new List<string>();  // internal names of the spells to learn
    }
    public class BuildPlan {
        public string Name, Portrait, Voice, Campaign, Race, Difficulty = "Unfair", Alignment = "LawfulGood", Gender = "Male";
        public Dictionary<string, int> Scores = new Dictionary<string, int>();    // before the bonuses of the race
        public List<string> Skills = new List<string>();
        public List<int> SaveAt = new List<int>();        // character levels after which the game is saved in a new slot
        public List<BuildStep> Steps = new List<BuildStep>();
    }

    public static class Build {
        static BuildPlan Read() => JsonConvert.DeserializeObject<BuildPlan>(File.ReadAllText(Path.Combine(Main.Entry.Path, "build.json")));
        static T Get<T>(string id) where T : BlueprintScriptableObject => id == null ? null : ResourcesLibrary.TryGetBlueprint<T>(BlueprintGuid.Parse(id));
        static IEnumerable<string> Wait(float seconds, string what) { for (float t = Time.realtimeSinceStartup; Time.realtimeSinceStartup - t < seconds;) yield return what; }

        // Makes all the choices of one level; returns null when everything is chosen, else what is wrong
        static string Choose(LevelUpController c, BuildStep s, List<string> skills, bool first) {
            var cls = Get<BlueprintCharacterClass>(s.Class); if (cls == null) return "class not found: " + s.Class;
            if (!c.SelectClass(cls, true, false) || c.State.SelectedClass != cls) return "the game refuses the class " + cls.name;
            if (s.Archetype != null) { var a = Get<BlueprintArchetype>(s.Archetype); if (a == null || !c.AddArchetype(a)) return "the game refuses the archetype " + s.Archetype; }
            if (first) { var why = Scores(c); if (why != null) return why; }
            if (s.Portrait != null) { var face = Get<BlueprintPortrait>(s.Portrait); if (face == null || !c.SelectPortrait(face)) return "the game refuses the portrait " + (face?.name ?? s.Portrait); }
            if (s.Stat != null && !c.SpendAttributePoint((StatType)Enum.Parse(typeof(StatType), s.Stat))) return "the game refuses the attribute point in " + s.Stat;
            if (c.State.AttributePoints > 0) return $"{c.State.AttributePoints} attribute points left over";
            var spent = Skills(c, s.Skills ?? skills);
            var picks = new List<string>(s.Picks); var log = new List<string>(); var opened = new HashSet<string>();   // a feat with a page of its own (which weapon) is taken once, not on every page that offers it
            for (bool again = true; again;) {
                again = false;
                foreach (var sel in c.State.Selections.Where(x => !x.Selected).ToList()) {
                    var unit = c.GetUnit(sel.Selection) ?? c.Preview; var offers = Offers(c, sel);
                    foreach (var p in picks) {
                        var name = p.Split(':')[0]; var about = p.Contains(':') ? p.Split(':')[1] : null; bool open = false;
                        var item = about == null ? null : offers.FirstOrDefault(o => o.Feature?.name == name && About(o) == about);
                        if (item == null) { item = offers.FirstOrDefault(o => o.Feature?.name == name && About(o) == null); open = item != null && about != null; if (open && opened.Contains(p)) continue; }
                        if (item == null || !sel.Selection.CanSelect(c.Preview.Descriptor, c.State, sel, item)) continue;
                        if (!c.SelectFeature(sel, item)) continue;
                        if (!open) { picks.Remove(p); log.Add(p); } else opened.Add(p);
                        again = true; break;
                    }
                    if (again) break;
                }
            }
            if (picks.Count > 0) return "not possible at this level: " + string.Join(", ", picks) + "; open pages: " + Open(c);
            var open2 = Open(c); if (open2 != "") return "a choice is missing: " + open2;
            var spells = Spells(c, s.Spells); if (spells.StartsWith("!")) return spells.Substring(1);
            spent += Skills(c, s.Skills ?? skills);   // a feat or a class feature may have given more points
            if (c.State.SkillPointsRemaining > 0) return $"{c.State.SkillPointsRemaining} skill points left over";
            Duel.Log($"build: {(s.Mythic ? "mythic rank" : "level")} {s.Level}, {cls.name}{(s.Stat == null ? "" : ", " + s.Stat)}, {string.Join(", ", log)}{(spells == "" ? "" : "; spells " + spells)}; {spent} skill points");
            return null;
        }
        // what the choice is about: a weapon, a school, an attribute or a spell; null for a plain feat
        static string About(IFeatureSelectionItem o) => o.Param == null ? null : o.Param.WeaponCategory?.ToString() ?? o.Param.SpellSchool?.ToString() ?? o.Param.StatType?.ToString() ?? o.Param.Blueprint?.name;
        static List<IFeatureSelectionItem> Offers(LevelUpController c, FeatureSelectionState sel) =>
            (sel.Selection.ExtractSelectionItems(c.Unit.Descriptor, c.Preview.Descriptor) ?? sel.Selection.Items ?? Enumerable.Empty<IFeatureSelectionItem>()).ToList();
        static string Open(LevelUpController c) => string.Join(" | ", c.State.Selections.Where(x => !x.Selected).Select(x => (x, can: Offers(c, x).Where(o => x.Selection.CanSelect(c.Preview.Descriptor, c.State, x, o)).ToList())).Where(x => x.can.Count > 0)
            .Select(x => ((x.x.Selection as BlueprintScriptableObject)?.name ?? "?") + ": " + string.Join(" ", x.can.Select(o => o.Feature?.name + (About(o) == null ? "" : ":" + About(o))).Distinct().Take(90))));
        static int Skills(LevelUpController c, List<string> order) {
            int spent = 0;
            for (bool again = true; again && c.State.SkillPointsRemaining > 0;) {
                again = false;
                foreach (var k in order) { var before = c.State.SkillPointsRemaining; if (before <= 0) break; c.SpendSkillPoint((StatType)Enum.Parse(typeof(StatType), k)); if (c.State.SkillPointsRemaining < before) { spent++; again = true; } }
            }
            return spent;
        }
        static string Spells(LevelUpController c, List<string> want) {
            var left = new List<string>(want); var done = new List<string>();
            for (int guard = 0; guard < 60; guard++) {
                bool any = false;
                foreach (var d in c.State.SpellSelections.ToList()) {
                    for (int level = 9; level >= 0 && !any; level--) {
                        var slots = d.LevelCount[level]?.SpellSelections; if (slots == null && level <= d.ExtraMaxLevel && level > 0) slots = d.ExtraSelected;
                        if (slots == null) continue;
                        int slot = Array.FindIndex(slots, x => x == null); if (slot < 0 || !d.CanSpendSlot(level, slot)) continue;
                        var book = c.Preview.Descriptor.GetSpellbook(d.Spellbook);
                        var spell = d.SpellList.GetSpells(level).FirstOrDefault(x => left.Contains(x.name) && (book == null || !book.IsKnown(x)));
                        if (spell == null || !c.SelectSpell(d.Spellbook, d.SpellList, level, spell, slot)) continue;
                        left.Remove(spell.name); done.Add(spell.name); any = true;
                    }
                    if (any) break;
                }
                if (!any) break;
            }
            if (left.Count > 0) return "!spells not possible at this level: " + string.Join(", ", left) + "; learned " + string.Join(", ", done);
            foreach (var d in c.State.SpellSelections) if (d.HasEmpty() && d.CanSelectAnything(c.Preview.Descriptor))
                return "!a spell is missing in " + d.SpellList.name + ": " + string.Join(", ", d.LevelCount.Select((x, i) => x == null ? null : $"level {i}: {x.SpellSelections.Count(y => y == null)}").Where(x => x != null)) + $", free ones up to level {d.ExtraMaxLevel}: {d.ExtraSelected?.Count(y => y == null) ?? 0}";
            return string.Join(", ", done);
        }
        static Dictionary<string, int> scores;
        static string Scores(LevelUpController c) {
            var dist = c.State.StatsDistribution; if (!dist.Available) return "no points to distribute";
            foreach (var kv in scores.OrderBy(x => x.Value)) {   // the lowered scores first, they give the points
                var stat = (StatType)Enum.Parse(typeof(StatType), kv.Key); int now = 10;
                while (now < kv.Value) { if (!c.AddStatPoint(stat)) return $"the game refuses {kv.Key} {now + 1}, points left {dist.Points}"; now++; }
                while (now > kv.Value) { if (!c.RemoveStatPoint(stat)) return $"the game refuses {kv.Key} {now - 1}"; now--; }
            }
            if (c.State.StatsDistribution.Points != 0) return $"{c.State.StatsDistribution.Points} points of {c.State.StatsDistribution.TotalPoints} left over";
            return null;
        }
        static string Tell(UnitEntityData u) { var s = u.Descriptor.Stats; return $"HP {s.HitPoints.ModifiedValue}, base attack {s.BaseAttackBonus.ModifiedValue}, STR {s.Strength.ModifiedValue} DEX {s.Dexterity.ModifiedValue} CON {s.Constitution.ModifiedValue} INT {s.Intelligence.ModifiedValue} WIS {s.Wisdom.ModifiedValue} CHA {s.Charisma.ModifiedValue}, initiative {s.Initiative.ModifiedValue}, saves {s.SaveFortitude.ModifiedValue}/{s.SaveReflex.ModifiedValue}/{s.SaveWill.ModifiedValue}, AC {s.AC.ModifiedValue}"; }

        // "build": all the steps the main character has not taken yet, as far as the experience goes; "build 20" stops after character level 20
        public static IEnumerator Levels(int last) {
            var plan = Read(); var me = Companion(plan.Name); var p = me?.Descriptor.Progression;
            if (me == null) { Duel.Log($"build: nobody here is called {plan.Name}"); yield break; }
            // A new character of the DLC starts with the window that counts the levels up to 20 and the mythic ranks up to 10. The game saves nothing before it is complete.
            var window = Kingmaker.UI.MVVM.RootUIContext.Instance.InGameVM?.StaticPartVM?.CharGenContextVM?.RespecWindowVM; bool Counting() => window?.Value != null;
            if (Counting()) Duel.Log("build: the window of the start is open, saves only when it is complete");
            foreach (var s in plan.Steps) {
                if (s.Mythic ? p.MythicLevel >= s.Level : p.CharacterLevel >= s.Level) continue;
                if (!s.Mythic && s.Level > last) break;
                if (!(s.Mythic ? LevelUpController.CanLevelUpMythic(me.Descriptor, false) : LevelUpController.CanLevelUp(me.Descriptor, false))) { Duel.Log($"build: the game does not allow {(s.Mythic ? "mythic rank" : "level")} {s.Level} yet, experience {p.Experience}/{p.MythicExperience}"); break; }
                var c = LevelUpController.Start(me, s.Mythic ? LevelUpState.CharBuildMode.Mythic : LevelUpState.CharBuildMode.LevelUp, false, false);
                yield return "build - level " + s.Level;
                string why; try { why = Choose(c, s, plan.Skills, false); } catch (Exception ex) { why = ex.ToString(); }
                if (why != null) { Duel.Log($"build: STOPPED at {(s.Mythic ? "mythic rank" : "level")} {s.Level}, nothing accepted: {why}"); c.Stop(); yield break; }
                c.Commit(); EventBus.RaiseEvent<ILevelUpCompleteUIHandler>(h => h.HandleLevelUpComplete(me, false)); if (!c.Stopped) c.Stop();
                if (Counting()) window.Value.UpdateRespecState(me); foreach (var x in Wait(0.7f, "build - level " + s.Level)) yield return x;
                if ((s.Mythic ? p.MythicLevel : p.CharacterLevel) != s.Level) { Duel.Log($"build: STOPPED, level {p.CharacterLevel}, mythic rank {p.MythicLevel} after the step for {s.Level}"); yield break; }
                if (!s.Mythic && !Counting() && plan.SaveAt.Contains(s.Level)) {
                    // The window of the start closes by itself after the last step, and the game does not save while it is still on the screen.
                    for (float x = Time.realtimeSinceStartup; Game.Instance.CurrentMode == Kingmaker.GameModes.GameModeType.FullScreenUi && Time.realtimeSinceStartup - x < 30;) yield return "build - waiting for the window";
                    foreach (var x in Wait(1, "build - before saving")) yield return x;
                    Duel.Log($"build: level {s.Level}: " + Tell(me)); foreach (var x in Duel.SaveAs($"{plan.Name} level {s.Level}")) yield return "build - saving"; Duel.Log($"build: saved at level {s.Level}"); }
            }
            if (Counting() && !LevelUpController.CanLevelUp(me.Descriptor, false) && !LevelUpController.CanLevelUpMythic(me.Descriptor, false)) {
                window.Value.Complete(); foreach (var x in Wait(3, "build - closing the window")) yield return x;
                if (Counting()) Duel.Log("build: the window of the start stays open");
                else if (me == Game.Instance.Player.MainCharacter.Value) { foreach (var x in Duel.SaveAs($"{plan.Name} level {p.CharacterLevel}")) yield return "build - saving"; }   // a companion is saved with the whole party, by hand
            }
            Duel.Log($"build: done, level {p.CharacterLevel}, mythic rank {p.MythicLevel}: " + Tell(me));
        }

        static UnitEntityData Companion(string name) => Game.Instance.Player.AllCharacters.FirstOrDefault(u => string.Equals(u.CharacterName, name, StringComparison.OrdinalIgnoreCase));

        // "respec": the companion named in the plan is trained anew, the way Hilor does it: the game's own function, its price in gold, and the first levels that the game keeps.
        // Then all steps of the plan, as in "build". Nothing is saved.
        // A training that stopped half-way leaves the game in the state "window over the whole screen": it neither saves nor pauses then
        public static IEnumerable<string> CloseWindow() {
            for (int tries = 0; Game.Instance.CurrentMode == Kingmaker.GameModes.GameModeType.FullScreenUi && tries < 4; tries++) {
                var context = Kingmaker.UI.MVVM.RootUIContext.Instance.InGameVM?.StaticPartVM?.CharGenContextVM; string what;
                if (context?.CharGenVM?.Value != null) { HarmonyLib.AccessTools.Method(context.GetType(), "CloseCharGen").Invoke(context, null); what = "page of a level"; }
                else if (context?.RespecWindowVM?.Value != null) { context.RespecWindowVM.Value.Complete(); what = "window that counts the levels"; }
                else { Game.Instance.StopMode(Kingmaker.GameModes.GameModeType.FullScreenUi); what = "state without a window"; }
                Duel.Log("closed: " + what); foreach (var x in Wait(2, "closing the window")) yield return x;
            }
        }

        public static IEnumerator Retrain() {
            var plan = Read(); var old = Companion(plan.Name); if (old == null) { Duel.Log("respec: nobody here is called " + plan.Name + "; here are " + string.Join(", ", Game.Instance.Player.AllCharacters.Select(u => u.CharacterName))); yield break; }
            if (old == Game.Instance.Player.MainCharacter.Value) { Duel.Log("respec: only for companions"); yield break; }
            int price = Game.Instance.Player.GetRespecCost(); if (Game.Instance.Player.Money < price) { Duel.Log($"respec: {price} gold needed, {Game.Instance.Player.Money} there"); yield break; }
            Duel.Log($"respec: {plan.Name}, price {price}, before: {Tell(old)}"); bool done = false;
            UnitHelper.Respec(old, () => done = true);
            var context = Kingmaker.UI.MVVM.RootUIContext.Instance.InGameVM?.StaticPartVM?.CharGenContextVM;
            for (float t = Time.realtimeSinceStartup; context?.CharGenVM?.Value == null || Game.Instance.LevelUpController == null;) { if (Time.realtimeSinceStartup - t > 60) { Duel.Log("respec: the page of the first level did not open"); yield break; } yield return "respec - first level"; }
            foreach (var x in Wait(2, "respec - first level")) yield return x;
            var c = Game.Instance.LevelUpController; int first = c.Unit.Descriptor.Progression.CharacterLevel + 1; var step = plan.Steps.FirstOrDefault(s => !s.Mythic && s.Level == first);
            Duel.Log($"respec: the game keeps {first - 1} levels: {string.Join(", ", c.Unit.Descriptor.Progression.Classes.Select(k => k.CharacterClass.name + " " + k.Level))}; {Tell(c.Unit)}");
            string why; try { why = step == null ? "no step for level " + first : Choose(c, step, plan.Skills, false); } catch (Exception ex) { why = ex.ToString(); }
            if (why != null) { Duel.Log("respec: STOPPED, nothing accepted: " + why); yield break; }
            context.CharGenVM.Value.Complete(); foreach (var x in Wait(3, "respec - accepted")) yield return x;
            if (!done) { Duel.Log("respec: the game did not accept the first level"); yield break; }
            Game.Instance.Player.SpendMoney(price); Game.Instance.Player.RespecsUsed++;
            var levels = Levels(99); while (levels.MoveNext()) yield return levels.Current;
        }

        // "party <name>, <name> ...": who goes along with the main character, as the group window of the game sets it. Nothing is saved.
        public static IEnumerator Group(string names) {
            var p = Game.Instance.Player; var want = names.Split(',').Select(n => n.Trim()).Where(n => n != "").ToList(); var go = new List<UnitReference> { p.MainCharacter };
            foreach (var n in want) { var u = Companion(n); if (u == null) { Duel.Log($"party: nobody here is called {n}; here are " + string.Join(", ", p.AllCharacters.Select(x => x.CharacterName))); yield break; } go.Add(u); }
            if (go.Count > 6) { Duel.Log("party: more than five companions"); yield break; }
            p.ReInitPartyCharacters(go); foreach (var x in Wait(2, "party")) yield return x;
            foreach (var u in p.PartyAndPets.Where(u => u != p.MainCharacter.Value).Select((u, i) => (u, i))) u.u.Translocate(Kingmaker.View.ObstacleAnalyzer.GetNearestNode(p.MainCharacter.Value.Position + Quaternion.Euler(0, 60 * u.i, 0) * Vector3.forward * (u.i < 6 ? 2f : 4f)).position, 0f);
            foreach (var x in Wait(1, "party")) yield return x;
            Duel.Log("party: " + string.Join(", ", p.PartyAndPets.Select(u => $"{u.CharacterName} {(u.IsInGame ? "" : "(not in the game) ")}{u.UniqueId}")));
        }

        // the entries of that type in any list the object holds
        static List<T> Held<T>(object from) {
            var found = new List<T>();
            for (var type = from.GetType(); type != null && type != typeof(object); type = type.BaseType)
                foreach (var field in type.GetFields(System.Reflection.BindingFlags.Instance | System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.DeclaredOnly))
                    if (field.GetValue(from) is IEnumerable list && !(list is string)) found.AddRange(list.OfType<T>());
            return found.Distinct().ToList();
        }
        static BlueprintPortrait[] Portraits => BlueprintRoot.Instance.CharGen.Portraits.ToArray();
        // "create": New game, story, difficulty, creation, start
        public static IEnumerator Create() {
            var plan = Read(); scores = plan.Scores; var step = plan.Steps.First(); var menu = Kingmaker.UI.MVVM.RootUIContext.Instance.MainMenuVM;
            var portrait = Portraits.FirstOrDefault(x => x.name == plan.Portrait); var voices = plan.Gender == "Male" ? BlueprintRoot.Instance.CharGen.MaleVoices : BlueprintRoot.Instance.CharGen.FemaleVoices; var voice = voices.FirstOrDefault(x => x.name == plan.Voice);
            if (portrait == null || voice == null) { Duel.Log($"create: portrait {plan.Portrait} or voice {plan.Voice} not found; voices: " + string.Join(" ", voices.Select(x => x.name))); yield break; }
            if (menu.NewGameVM == null) menu.ShowNewGameSetup();
            foreach (var x in Wait(2, "create - new game")) yield return x;
            var story = menu.NewGameVM.StoryVM; var entity = Held<NewGamePhaseStoryScenarioEntityVM>(story.SelectionGroup).FirstOrDefault(x => Traverse.Create(x).Field("m_StoryCampaign").GetValue<BlueprintCampaign>().AssetGuid.ToString() == plan.Campaign);
            if (entity == null) { Duel.Log("create: story not found: " + plan.Campaign); yield break; }
            story.SelectionGroup.SelectedEntity.Value = entity; entity.SelectMe();
            foreach (var x in Wait(1, "create - story")) yield return x;
            Duel.Log("create: story " + entity.Title + ", start " + Game.NewGamePreset?.name);
            menu.NewGameVM.OnButtonNext();
            for (float t = Time.realtimeSinceStartup; !(menu.NewGameVM?.MenuSelectionGroup.SelectedEntity.Value.NewGamePhaseVM is NewGamePhaseDifficultyVM);) { if (Time.realtimeSinceStartup - t > 60) { Duel.Log("create: the difficulty page did not open"); yield break; } yield return "create - to the difficulty"; }
            foreach (var x in Wait(1, "create - difficulty")) yield return x;
            AccessTools.Method(SettingsController.DifficultyPresetsController.GetType(), "SetPreset").Invoke(SettingsController.DifficultyPresetsController, new[] { Enum.Parse(typeof(GameDifficultyOption), plan.Difficulty) }); SettingsRoot.Difficulty.AutoCrusade.SetTempValue(true); SettingsController.ConfirmAllTempValues();
            Duel.Log($"create: difficulty {SettingsRoot.Difficulty.GameDifficulty.GetValue()}, crusade automode {SettingsRoot.Difficulty.AutoCrusade.GetValue()}");
            menu.NewGameVM.OnButtonNext();
            for (float t = Time.realtimeSinceStartup; menu.CharGenContextVM.CharGenVM.Value == null || Game.Instance.LevelUpController == null;) { if (Time.realtimeSinceStartup - t > 90) { Duel.Log("create: the character creation did not open"); yield break; } yield return "create - to the creation"; }
            foreach (var x in Wait(3, "create - creation")) yield return x;
            var gen = menu.CharGenContextVM.CharGenVM.Value; var c = Game.Instance.LevelUpController;
            var own = Held<CharGenPregenPhaseVM>(gen).FirstOrDefault(); own?.SelectCreateCustomCharacter();
            foreach (var x in Wait(2, "create - own character")) yield return x;
            string why = null;
            try {
                var race = Get<BlueprintRace>(plan.Race);
                if (!c.SelectPortrait(portrait)) why = "the game refuses the portrait"; else if (!c.SelectGender((Gender)Enum.Parse(typeof(Gender), plan.Gender))) why = "the game refuses the gender"; else if (!c.SelectRace(race)) why = "the game refuses the race";
                why = why ?? Choose(c, step, plan.Skills, true);
                if (why == null && !c.SelectAlignment((Alignment)Enum.Parse(typeof(Alignment), plan.Alignment))) why = "the game refuses the alignment";
                if (why == null && !c.SelectVoice(voice)) why = "the game refuses the voice";
                if (why == null && !c.SelectName(plan.Name)) why = "the game refuses the name";
            } catch (Exception ex) { why = ex.ToString(); }
            if (why != null) { Duel.Log("create: STOPPED, the page is still open: " + why); yield break; }
            foreach (var x in Wait(1, "create - last look")) yield return x;
            Duel.Log($"create: {c.Preview.Gender} {c.Preview.Progression.Race?.name}, {c.Preview.Alignment.ValueRaw}, {Tell(c.Preview)}, portrait {c.Preview.Portrait?.SmallPortrait?.name}");
            gen.Complete(); Duel.Log("create: accepted, the game starts");
        }

        // "portraits": the pictures of the creation page, numbered and with their names in the log
        public static IEnumerator Pictures() {
            var dir = Path.Combine(Main.Entry.Path, "portraits"); Directory.CreateDirectory(dir); int n = 0; var names = new List<string>();
            foreach (var p in Portraits) {
                var s = p.SmallPortrait; names.Add(n + " " + p.name);
                if (s != null) {
                    var rt = RenderTexture.GetTemporary(s.texture.width, s.texture.height); Graphics.Blit(s.texture, rt); var old = RenderTexture.active; RenderTexture.active = rt;
                    var r = s.textureRect; var t = new Texture2D((int)r.width, (int)r.height, TextureFormat.RGB24, false); t.ReadPixels(new Rect(r.x, SystemInfo.graphicsUVStartsAtTop ? s.texture.height - r.y - r.height : r.y, r.width, r.height), 0, 0); t.Apply(); RenderTexture.active = old; RenderTexture.ReleaseTemporary(rt);
                    File.WriteAllBytes(Path.Combine(dir, $"{n:D3}.png"), t.EncodeToPNG()); UnityEngine.Object.Destroy(t);
                }
                n++; yield return "portraits " + n;
            }
            Duel.Log("portraits: " + string.Join(", ", names));
        }
    }
}
