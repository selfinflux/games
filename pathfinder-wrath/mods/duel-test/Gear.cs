// Puts on the gear a new character has in the pack, without the screen and the mouse: order.txt "equip" reads gear.json in this mod's folder.
// It uses the game's own check and its own function for each slot, so nothing can be worn that the inventory window would refuse.
// "Give" fills the pack up to a number of copies first, in place of ToyBox's item list: a test character gets the copies that item-availability.md counts, never more.
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using Kingmaker;
using Kingmaker.Blueprints;
using Kingmaker.Blueprints.Classes;
using Kingmaker.Blueprints.Items;
using Kingmaker.Blueprints.Root;
using Kingmaker.Items;
using Kingmaker.Items.Slots;
using Kingmaker.UnitLogic.Commands;
using Kingmaker.UnitLogic.Parts;
using Kingmaker.View.MapObjects;
using Newtonsoft.Json;
using UnityEngine;

namespace DuelTest {
    public class GearList {
        public string Name;                 // the name of the main character the list is for: anyone else is left alone
        public List<string> Wear = new List<string>();      // ids of the items' blueprints, one entry for each piece, quick slots in the wanted order
        public int WeaponSet;               // 0 to 3: the weapon set the weapons go to and that is then in hand
        public bool EmptyHands;             // first take off whatever is in the hands and the quick slots
        public Dictionary<string, int> Give = new Dictionary<string, int>(); // ids of items and how many copies he should have, worn ones included; identified
        public List<string> Drop = new List<string>();      // ids of items in the pack to put down, all copies that are not worn
        public Dictionary<string, string> Swap = new Dictionary<string, string>(); // id of a worn item -> id of the one from the pack that takes its place, for the last slot that holds the first
        public List<string> SwitchOn = new List<string>();  // ids of switches (activatable abilities) to turn on, as with a click in the action bar, on every body of the party that has them
        public List<string> SwitchOff = new List<string>(); // the same, to turn off
        public bool LevelPets;              // pets with experience for more levels get them, by the game's own automatic level-up for pets
        public List<string> PetFeats = new List<string>();  // ids of feats the pets take before those of the game's own list, where they may
        public Dictionary<string, List<string>> PetWear = new Dictionary<string, List<string>>(); // start of a pet's unit id -> ids of the items from the pack it puts on
    }

    public static class Gear {
        public static void Equip(string file) {
            if (!File.Exists(file)) { Duel.Log("equip: no gear.json"); return; }
            Put(JsonConvert.DeserializeObject<GearList>(File.ReadAllText(file)));
        }
        public static void Put(GearList list) {
            // The main character, or one of its pets and clones by name ("Fan Clone 1").
            var unit = Game.Instance.Player.PartyAndPets.FirstOrDefault(u => u.CharacterName == list.Name);
            if (unit == null) { Duel.Log($"equip: nobody here is called {list.Name}; the main character is {Game.Instance.Player.MainCharacter.Value?.CharacterName}"); return; }
            if (Game.Instance.Player.IsInCombat) { Duel.Log("equip: not in combat"); return; }
            var body = unit.Body;
            var pack = Game.Instance.Player.Inventory;
            foreach (var want in list.Give) {
                var thing = ResourcesLibrary.TryGetBlueprint<BlueprintItem>(BlueprintGuid.Parse(want.Key));
                var has = pack.Where(i => i.Blueprint.AssetGuid.ToString() == want.Key).Sum(i => i.Count);
                if (thing == null) { Duel.Log($"equip: no item {want.Key}"); continue; }
                if (has < want.Value) { pack.Add(thing, want.Value - has); Duel.Log($"equip: {thing.Name} {has} -> {want.Value}"); }
                foreach (var i in pack.Where(i => i.Blueprint == thing && !i.IsIdentified)) i.Identify();
            }
            foreach (var pet in Game.Instance.Player.PartyAndPets.Where(u => { var p = u.Get<UnitPartPet>(); return p != null && !p.Type.ToString().Contains("Clone"); }).ToList()) {
                if (list.LevelPets) Pets.LevelUp(pet, list.PetFeats);
                foreach (var ids in list.PetWear.Where(p => pet.UniqueId.StartsWith(p.Key)).Select(p => p.Value)) foreach (var id in ids) Pets.Wear(pet, id, pack);
                Pets.Tell(pet);
            }
            if (list.EmptyHands)
                foreach (var s in body.HandsEquipmentSets.SelectMany(h => new ItemSlot[] { h.PrimaryHand, h.SecondaryHand }).Concat(body.QuickSlots).Where(s => s.HasItem && s.CanRemoveItem()).ToList()) s.RemoveItem();
            body.CurrentHandEquipmentSetIndex = list.WeaponSet;
            var filled = new HashSet<ItemSlot>();
            foreach (var id in list.Wear) {
                var item = pack.FirstOrDefault(i => i.HoldingSlot == null && i.Blueprint.AssetGuid.ToString() == id);
                if (item == null) { Duel.Log($"equip: {id} is not in the pack"); continue; }
                IEnumerable<ItemSlot> slots = item is ItemEntityWeapon || item is ItemEntityShield
                    ? new ItemSlot[] { body.HandsEquipmentSets[list.WeaponSet].PrimaryHand, body.HandsEquipmentSets[list.WeaponSet].SecondaryHand }
                    : body.EquipmentSlots.Where(s => !(s is HandSlot));
                var fits = slots.Where(s => !filled.Contains(s) && s.CanInsertItem(item)).ToList();
                var slot = fits.FirstOrDefault(s => !s.HasItem) ?? fits.FirstOrDefault();
                if (slot == null) { Duel.Log($"equip: no slot takes {item.Name}"); continue; }
                var before = slot.MaybeItem?.Name;
                var done = slot.InsertItem(item);
                if (done) filled.Add(slot);
                Duel.Log($"equip: {item.Name} -> {slot.GetType().Name}{(before == null ? "" : " instead of " + before)}: {(done ? "worn" : "REFUSED")}");
            }
            foreach (var sw in list.Swap) {
                var slot = body.EquipmentSlots.LastOrDefault(s => s.HasItem && s.Item.Blueprint.AssetGuid.ToString() == sw.Key);
                var item = pack.FirstOrDefault(i => i.HoldingSlot == null && i.Blueprint.AssetGuid.ToString() == sw.Value);
                if (slot == null || item == null) { Duel.Log($"equip: swap {sw.Key} not possible, slot {slot != null}, item {item != null}"); continue; }
                var before = slot.Item.Name; slot.RemoveItem(); var done = slot.InsertItem(item);
                Duel.Log($"equip: {item.Name} [{sw.Value}] instead of {before}: {(done ? "worn" : "REFUSED")}");
            }
            foreach (var item in pack.Where(i => i.HoldingSlot == null && list.Drop.Contains(i.Blueprint.AssetGuid.ToString())).ToList())
                Duel.Log($"equip: put down {item.Name} x{item.Count}: {pack.DropItem(item)}");
            foreach (var u in Game.Instance.Player.PartyAndPets) {
                foreach (var a in u.ActivatableAbilities.RawFacts.Where(a => !a.IsOn && list.SwitchOn.Contains(a.Blueprint.AssetGuid.ToString()))) { a.IsOn = true; Duel.Log($"equip: {u.CharacterName}, switched {(a.IsOn ? "on" : "NOT on")}: {a.Name}"); }
                foreach (var a in u.ActivatableAbilities.RawFacts.Where(a => a.IsOn && list.SwitchOff.Contains(a.Blueprint.AssetGuid.ToString()))) { a.IsOn = false; Duel.Log($"equip: {u.CharacterName}, switched {(a.IsOn ? "NOT off" : "off")}: {a.Name}"); } }
            Duel.Log("equip: pack " + string.Join(", ", pack.Where(i => i.HoldingSlot == null).Select(i => $"{i.Name} x{i.Count} [{i.Blueprint.AssetGuid}]")));
            var st = unit.Descriptor.Stats;
            Duel.Log($"equip: {unit.CharacterName} HP {st.HitPoints.ModifiedValue}, AC {st.AC.ModifiedValue}, saves {st.SaveFortitude.ModifiedValue}/{st.SaveReflex.ModifiedValue}/{st.SaveWill.ModifiedValue}, STR {st.Strength.ModifiedValue} DEX {st.Dexterity.ModifiedValue} CON {st.Constitution.ModifiedValue} INT {st.Intelligence.ModifiedValue} WIS {st.Wisdom.ModifiedValue} CHA {st.Charisma.ModifiedValue}, UniqueId {unit.UniqueId}, GameId {Game.Instance.Player.GameId}");
        }
    }

    // A pet levels up with its master, but only when somebody opens its level-up window. These are the levels it has the experience for, taken with the game's own code and lists.
    public static class Pets {
        public static void LevelUp(Kingmaker.EntitySystem.Entities.UnitEntityData pet, List<string> first) {
            var plan = pet.OriginalBlueprint.GetComponent<AddClassLevels>(); var p = pet.Descriptor.Progression;
            if (plan == null) { Duel.Log($"pets: {pet.CharacterName}: no automatic level-up in the game"); return; }
            var table = p.ExperienceTable ?? BlueprintRoot.Instance.Progression.XPTable; int may = p.CharacterLevel;
            while (may < 20 && table.GetBonus(may + 1) <= p.Experience) may++;
            if (may <= p.CharacterLevel) { Duel.Log($"pets: {pet.CharacterName} [{pet.UniqueId}] stays at level {p.CharacterLevel}, experience {p.Experience}"); return; }
            var before = p.CharacterLevel; var feats = first.Select(id => ResourcesLibrary.TryGetBlueprint<BlueprintFeature>(BlueprintGuid.Parse(id))).Where(x => x != null).Select(x => x.ToReference<BlueprintFeatureReference>()).ToArray();
            var lists = plan.Selections.Where(x => !x.IsParametrizedFeature).ToList(); var field = typeof(SelectionEntry).GetField("m_Features", System.Reflection.BindingFlags.Instance | System.Reflection.BindingFlags.NonPublic); var old = lists.Select(x => (BlueprintFeatureReference[])field.GetValue(x)).ToList();
            for (int i = 0; i < lists.Count; i++) field.SetValue(lists[i], feats.Concat(old[i]).ToArray());
            try { AddClassLevels.LevelUp(plan, pet.Descriptor, may - before, null); } finally { for (int i = 0; i < lists.Count; i++) field.SetValue(lists[i], old[i]); }
            Duel.Log($"pets: {pet.CharacterName} [{pet.UniqueId}] level {before} -> {p.CharacterLevel}, experience {p.Experience}");
        }
        public static void Wear(Kingmaker.EntitySystem.Entities.UnitEntityData pet, string id, ItemsCollection pack) {
            var item = pack.FirstOrDefault(i => i.HoldingSlot == null && i.Blueprint.AssetGuid.ToString() == id);
            if (item == null) { Duel.Log($"pets: {id} is not in the pack"); return; }
            var fits = pet.Body.EquipmentSlots.Where(s => !(s is HandSlot) && s.CanInsertItem(item)).ToList(); var slot = fits.FirstOrDefault(s => !s.HasItem) ?? fits.FirstOrDefault();
            if (slot == null) { Duel.Log($"pets: {pet.CharacterName} has no slot for {item.Name}"); return; }
            var before = slot.MaybeItem?.Name; Duel.Log($"pets: {pet.CharacterName}, {item.Name} -> {slot.GetType().Name}{(before == null ? "" : " instead of " + before)}: {(slot.InsertItem(item) ? "worn" : "REFUSED")}");
        }
        public static void Tell(Kingmaker.EntitySystem.Entities.UnitEntityData pet) {
            var st = pet.Descriptor.Stats;
            Duel.Log($"pets: {pet.CharacterName} [{pet.UniqueId}] {pet.OriginalBlueprint.name}, level {pet.Descriptor.Progression.CharacterLevel}, HP {st.HitPoints.ModifiedValue}, AC {st.AC.ModifiedValue}, saves {st.SaveFortitude.ModifiedValue}/{st.SaveReflex.ModifiedValue}/{st.SaveWill.ModifiedValue}, base attack {st.BaseAttackBonus.ModifiedValue}, STR {st.Strength.ModifiedValue} DEX {st.Dexterity.ModifiedValue} CON {st.Constitution.ModifiedValue}, wears "
                + string.Join(", ", pet.Body.EquipmentSlots.Where(s => s.HasItem && !(s is HandSlot)).Select(s => s.Item.Name)) + "; feats " + string.Join(", ", pet.Descriptor.Progression.Features.RawFacts.Where(x => x.Blueprint.Groups.Contains(FeatureGroup.Feat)).Select(x => x.Name)));
        }
    }

    // order.txt "walk": writes the exits of the area into the log. "walk 2" sends the main character to exit 2, "walk 10.5 0 -33" to that place, at the normal pace and
    // with everything that happens on the way (dialogs, traps, fights). Going through the exit itself is left to the player.
    public static class Walk {
        public static void Go(string order) {
            var unit = Game.Instance.Player.MainCharacter.Value;
            if (unit == null || Game.Instance.Player.IsInCombat) { Duel.Log("walk: not now"); return; }
            var exits = Game.Instance.State.MapObjects.Where(m => m.IsInGame && m.View != null && m.Get<AreaTransitionPart>() != null).OrderBy(m => Vector3.Distance(m.View.transform.position, unit.Position)).ToList();
            var words = order.Split(new[] { (char)32 }, System.StringSplitOptions.RemoveEmptyEntries).Skip(1).ToArray();
            if (words.Length == 0) {
                Duel.Log($"walk: {unit.CharacterName} is at {At(unit.Position)}, area {Game.Instance.CurrentlyLoadedArea.AreaName}, game mode {Game.Instance.CurrentMode}, moving {unit.View.AgentASP.IsReallyMoving}");
                for (var i = 0; i < exits.Count; i++) Duel.Log($"walk: exit {i + 1} to {exits[i].Get<AreaTransitionPart>().AreaEnterPoint?.name} at {At(exits[i].View.transform.position)}, {Vector3.Distance(exits[i].View.transform.position, unit.Position):F0} m");
                return;
            }
            Vector3 to;
            if (words.Length == 1) { var n = int.Parse(words[0]); if (n < 1 || n > exits.Count) { Duel.Log("walk: no such exit"); return; } to = exits[n - 1].View.transform.position; }
            else { var f = words.Select(w => float.Parse(w, CultureInfo.InvariantCulture)).ToArray(); to = new Vector3(f[0], f[1], f[2]); }
            Game.Instance.IsPaused = false;
            unit.Commands.InterruptAll();
            unit.Commands.Run(new UnitMoveTo(to, words.Length == 1 ? 3f : 0.5f));
            Duel.Log($"walk: from {At(unit.Position)} to {At(to)}");
        }
        // "enter 2": goes through exit 2 the way a click on it does, once the character stands next to it.
        public static void Enter(string order) {
            var unit = Game.Instance.Player.MainCharacter.Value;
            var n = int.Parse(order.Substring(5));
            var exits = Game.Instance.State.MapObjects.Where(m => m.IsInGame && m.View != null && m.Get<AreaTransitionPart>() != null).OrderBy(m => Vector3.Distance(m.View.transform.position, unit.Position)).ToList();
            if (n < 1 || n > exits.Count || Vector3.Distance(exits[n - 1].View.transform.position, unit.Position) > 6f || Game.Instance.Player.IsInCombat) { Duel.Log("enter: no exit within 6 m"); return; }
            Duel.Log("enter: " + exits[n - 1].Get<AreaTransitionPart>().AreaEnterPoint?.name);
            AreaTransitionGroupCommand.ExecuteTransition(exits[n - 1].Get<AreaTransitionPart>());
        }

        // "rest": the rest the game itself uses where a story gives one (an inn, for example): the time passes, spells and daily uses come back.
        public static void Rest() {
            var unit = Game.Instance.Player.MainCharacter.Value;
            if (unit == null || Game.Instance.Player.IsInCombat || Game.Instance.CurrentMode != Kingmaker.GameModes.GameModeType.Default) { Duel.Log("rest: not now, game mode " + Game.Instance.CurrentMode); return; }
            Slots(unit, "before the rest"); Game.Instance.RestController.StartScripted(true, false); Slots(unit, "after the rest");
        }
        static void Slots(Kingmaker.EntitySystem.Entities.UnitEntityData unit, string when) {
            foreach (var b in unit.Spellbooks) Duel.Log($"rest: {when} {b.Blueprint.name}, caster level {b.CasterLevel}: " + string.Join(" ", Enumerable.Range(1, 10).Select(l => $"{b.GetSpontaneousSlots(l)}/{b.GetSpellsPerDay(l)}")));
            Duel.Log($"rest: {when} " + string.Join(", ", unit.Descriptor.Resources.PersistantResources.Select(r => $"{r.Blueprint.name} {r.Amount}/{r.GetMaxAmount(unit.Descriptor)}")));
        }

        // "talk" writes what is said and the answers into the log, "talk 2" gives answer 2; where there is nothing to choose, "talk 1" goes on.
        public static void Talk(string order) {
            var d = Game.Instance.DialogController;
            if (d?.CurrentCue == null) { Duel.Log("talk: no dialog, game mode " + Game.Instance.CurrentMode); return; }
            var answers = d.Answers.ToList();
            if (answers.Count == 0) answers.Add(BlueprintRoot.Instance.Dialog.ContinueAnswer);
            var rest = order.Substring(4).Trim();
            if (rest != "") { var n = int.Parse(rest); if (n < 1 || n > answers.Count) { Duel.Log("talk: no such answer"); return; } Duel.Log("talk: chose " + answers[n - 1].DisplayText); d.SelectAnswer(answers[n - 1]); return; }
            Duel.Log($"talk: {d.CurrentSpeakerName}: {d.CurrentCue.DisplayText}");
            for (var i = 0; i < answers.Count; i++) Duel.Log($"talk: {i + 1} {answers[i].DisplayText}");
        }
        static string At(Vector3 p) => string.Format(CultureInfo.InvariantCulture, "{0:F1} {1:F1} {2:F1}", p.x, p.y, p.z);
    }
}
