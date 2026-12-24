# Mods and their settings

Every mod of the test game, how it is set up, and how to put the setup back. Last updated 2026-12-24.

| Mod | Version | Used for | Settings |
|---|---|---|---|
| Unity Mod Manager | 0.32.4 | Loads the other mods | Nothing set |
| ToyBox | 1.7.36 | Adding items up to the [cap](item-availability.md), and "Change Party" | [Below](#toybox) |
| Buff It 2 The Limit | 1.22.3 | The buff buttons before a fight | [Below](#buff-it-2-the-limit) |
| Wrath Tactics | 1.43.1, since 2026-12-24 | Plays [Fan Lich](undead-sorcerer-fan-lich.md) in a fight by rules | [Below](#wrath-tactics) |
| Puzzle Skip | 1.2.1 | Skipping puzzles in the story | None |

All folders are in `Pathfinder Second Adventure\Mods` in the Steam library. **None of the mods changes a rule, a score or the damage of a spell.** A new or updated mod takes effect after a restart of the game.

## Wrath Tactics

It gives a character a list of rules: if this is true, cast that. Fan Lich then plays his whole routine alone: free, swift and standard Feast of Blood every round, the rods, Deadly Magic and the heal. Against undead and constructs, which are immune to Feast of Blood, he casts Tsunami instead.

### Playing with it

1. Load **"Fan Lich READY Wrath Tactics"** (`Manual_47`).
2. Out of combat click **Important Buffs**, and right before contact **Normal Buffs**, as before.
3. Walk up to the enemy. The rules start with the fight; nothing has to be pressed.
4. **To take over**, give any order by hand. The rules wait until it is finished.
5. **To switch the rules off**, click the small `T` on his portrait. Do that against weak enemies: the rules spend the same slots and rods on them.
6. `Ctrl+T` opens the rule window.

Pausing with Space works as always.

### Two settings that matter

- **The game's own Artificial Intelligence is off for Fan Lich.** It is the lower of the two round buttons to the right of the portraits; select only him, then click it. With it on, the game orders staff attacks between his spells. In the first tests they cost him a standard cast, held a heal back for 2 seconds and walked him into melee. The switch is stored in the save: off in `Manual_47`, still **on** in "Fan Lich Party READY" (`Manual_44`).
- **The rules belong to the playthrough, not to the save.** So they also run in the party save, for him only. Switch his Artificial Intelligence off there too, or switch the rules off with the `T`.

### The rules

Checked from top to bottom twice a second of game time. Every rule but the last works only in combat. **"Living enemy"** means the nearest enemy within Medium range (20 m) that is neither undead nor a construct; a nearer skeleton or golem is passed over.

| # | Rule | Only if | Does | Cooldown |
|---:|---|---|---|---|
| 1 | Low HP: Deadly Magic off | HP below 50%, Deadly Magic on, 1 slot of level 7 left | Switches Deadly Magic off, because the heal would silence him | None |
| 2 | Low HP: Restore Undead | HP below 50%, Deadly Magic off, 1 slot of level 7 left | Restore Undead on himself, with a Greater Quicken rod | 1 round |
| 3 | Deadly Magic on | First 5 rounds of the fight, HP 50% or more, a use left, living enemy | Switches Deadly Magic on | 1 round |
| 4 | Free cast | The mask's free spell is ready, 3 slots of level 7 left, living enemy | Bolstered Feast of Blood (key `3`) with a Grandmaster's Rod | None |
| 5 | Free cast, level 7 low | The mask's free spell is ready, 1 slot of level 8 left, living enemy | Bolstered and Empowered Feast (key `2`), with a Grandmaster's Rod if one has charges left | None |
| 6 | Swift cast | The free spell is used, 1 slot of level 8 left, living enemy | Bolstered and Empowered Feast (key `2`) with a Greater Quicken rod | 1 round |
| 7 | Standard cast | The free spell is used, 2 slots of level 7 left, living enemy | Plain Feast (key `1`) with a Grandmaster's Rod | 1 round |
| 8 | Living enemy near: no Tsunami | Living enemy | Nothing: rules 9 to 11 are not reached | None |
| 9 | Free cast: Tsunami | The mask's free spell is ready, 1 slot of level 9 left, undead or construct within Short range (10 m) | Bolstered Tsunami with a Grandmaster's Rod | None |
| 10 | Swift cast: Tsunami | The free spell is used, otherwise as in 9 | Bolstered Tsunami with a Greater Quicken rod | 1 round |
| 11 | Standard cast: Tsunami | The free spell is used, otherwise as in 9 | Bolstered Tsunami with a Grandmaster's Rod | None |
| 12 | After combat | Out of combat, Deadly Magic on | Switches Deadly Magic off | None |

- **Every Feast is aimed at the ground** under the nearest living enemy (target "point at condition target"), so Spell Turning cannot send it back.
- **Tsunami hits everybody in its way**, 50 feet from him toward the enemy, companions and the skeleton too. The rules cannot see where they stand: with companions in front click the `T`.
- **Tsunami waits until the last living enemy near him is dead.** Feast of Blood does more, and Tsunami would cost its turn.
- **Another Lich is undead too.** The rules then cast only Tsunami. Deadly Magic and the silence, which come first in [that duel](undead-sorcerer-lich.md), stay an order by hand; so does the answer to Incorporeal Form, which Tsunami does not hurt.
- **One slot of level 7 is always kept** for the heal.
- **A rod with no charges left is skipped.** The spell is then cast without it.
- **When the slots are used up he stands still.** The same happens with an undead or a construct farther than 10 m away. Take over by hand then.
- General settings: tick 0.5 seconds in combat and 2 seconds outside, portrait toggles on, debug logging off, no global rules. The presets and packs that the mod brings along are not used.

### Putting the rules back

The file is in this repo: [mods/wrath-tactics-fan-lich.json](mods/wrath-tactics-fan-lich.json).

1. Copy it to `Mods\WrathTactics\UserSettings\tactics-5630ca76f8d642d0ae185d55b0ff4207.json`.
2. Load a save. The mod reads the file at every load of an area.

- **For a new playthrough** two ids change: the long number in the file name (`GameId` in the save's `header.json`) and the character's id `cb3a486d-9a35-400a-ab64-9fa6705d22c9` inside the file.
- **Rules 4, 5, 7, 9 and 11 cannot be made in the window.** Their rod setting is `"MetamagicRod": 3` (Empower 1 + Maximize 2), which finds any Grandmaster's Rod with charges. The window's list only knows single metamagic, shows "none" for these rules, and would remove the rod if something else is chosen there. A rule that toggles the rod itself finds only the first of the two rods.
- After a change in the window the mod writes the file again: copy it back to this repo.

### Tests on 2026-12-24

Unfair, real time with pause, Threshold, solo with the skeleton, both buff groups on. No spell was ordered by hand. The numbers come from the combat log and the mod's log.

| Fight | Enemies | Artificial Intelligence | Result |
|---:|---|---|---|
| 1 | Vavakia, 2 Coloxus Dominators, Kalavakus Marauder | On | All dead after 7 Feasts, 18 seconds of game time, no HP lost. The skeleton died |
| 2 | Calamitous Keketar, with the slots and rods left from fight 1 | On | Dead in 15 seconds, no HP lost; one standard cast lost to a staff attack |
| 3 | 2 Malignant Succubus Deadeyes, Kalavakus Marauder, with 1 slot of level 7 and 2 of level 8 left | On | Healed from 130 to 452 HP by the rules, then out of slots and down to 29 HP. Broken off: he should not start a fight that empty |
| 4 | The same as in fight 1 | **Off** | All dead after 11 Feasts, 23 seconds, no HP lost, no staff attack, no warning in the log |
| 5 | The same as in fight 1 | **Off** | All dead after 8 Feasts, 25 seconds. The heal below was tested here |
| 6 | The same as in fight 1, with the 12 rules of now | **Off** | All dead after 6 Feasts, 16 seconds, no HP lost, no Tsunami |
| 7 | 2 Skeletal Champion Executors, Adamantine Golem Vanguard, Kalavakus Marauder; then the Vavakia of the map joined | **Off** | Both Feasts passed over the nearer undead and killed the Kalavakus, then Tsunami. Four strong attackers at once brought him to 1 HP twice; the heal worked. Broken off |
| 8 | Skeletal Champion Executor, Adamantine Golem Vanguard | **Off** | Only Tsunami, no Feast. The standard cast stood before the swift one, and the swift one never came. The order was changed, and the fight broken off |
| 9 | The same as in fight 8; then the 4 of fight 1 joined | **Off** | All 6 dead in 25 seconds: 5 Tsunamis and 5 Feasts, no HP lost, no warning in the log |

- **The heal while Deadly Magic is on works (fight 5).** Hit for the first time, he switched Deadly Magic off, was healed from 134 to 452 HP as soon as he could act, switched Deadly Magic on again and cast the next Feasts within half a second. For the test the limit was 99% HP instead of 50%; only that number was changed afterwards. It went from 40% to 50% because three enemies took over 300 HP from him in about a second.
- **Tsunami against undead and constructs:** 134 to a Skeletal Champion (save made) and 243 to the golem with a Grandmaster's Rod, each cast. The undead and the golems of fights 7 to 9 were placed with ToyBox for the test and are in no save.
- **When the swift action is already used, a swift rule becomes a standard cast without a rod.** That happened twice in fight 9: a Tsunami right after a swift Feast, and a Feast right after a swift Tsunami, which also broke off a Tsunami that had just begun. It costs some damage.
- **For about 5 seconds of fight 5 he was out of control.** That was Consciousness Malfunction, an effect of the Threshold map after a failed Will save: the victim attacks the nearest target. No rule can stop it.

### Four Feasts in the first round

In fights 4 and 5 he cast four Feasts within 4 seconds of game time: 456 + 456 + 456 + 342 = **1,710** to the Vavakia. By hand the opening is three and 1,111. Two things come together:

1. **Two free casts close together.** Razmir's Mask gives a free spell every 6 seconds by its own clock, which does not start with the fight. A free spell that is ready is kept until it is used. He first had to walk into range, so the stored one was cast late, and the next one came half a second later. **It is not one more cast per round:** the following free casts are 6 seconds apart again. Without that luck it is three casts, as in fight 1.
2. **The swift cast deals 456 instead of 313 in round 1.** The mod quickens it with **Draven's Hat** first. The hat is not in the group of the rods, so it does not switch the Grandmaster's Rod off, and both work on the same spell. By hand it would be `-` instead of `8` for the first swift cast (not tried by hand). It uses one more charge of the Grandmaster's Rod, so all 6 are gone earlier: after the free cast of round 3 in fight 1, after round 2 in fight 4. More damage at once, a little less in total.

### Why not another mod or the game's own automatic

- **AI Control** decides by itself what to cast. It cannot be told this fixed order of casts, rods and the heal, so it is not installed. It would suit companions better; never run it together with Wrath Tactics.
- **The game's right-click automatic** repeats one ability before each attack. It cannot switch rods or alternate three versions of a spell ([rules](duel-rules-and-mechanics.md#extra-and-faster-spells)).
- **The Swarm characters do not need it:** six bodies get one target by hand, and Arcane Accuracy runs on the right-click automatic.

## Buff It 2 The Limit

It casts a whole list of buffs with one click. The three buttons are at the lower left: Normal, Important (star) and Quick (clock); the fourth opens the menu. In the settings files Normal is called `Long`.

| Setting | Value | Why |
|---|---|---|
| Allow in combat | **Off** | The mod casts without using actions. In a fight that would be free casts |
| Overwrite buffs | Off | A buff that is still running is skipped, so a second click wastes nothing |
| Scrolls, potions, equipment, songs, activatables | On | Freedom of Movement comes from a scroll, Heroism, Greater of the Swarm from potions |
| Use Magic Device tries | 3 | |
| Animations, casting at combat start, hotkeys | Defaults, nothing set | |

The lists belong to the playthrough and are on the pages of the characters:

| Character | Buttons in use | List | Settings file in this repo | Name in `Mods\BuffIt2TheLimit\UserSettings` |
|---|---|---|---|---|
| Fan Lich, alone and with the party | Important, Normal | [Alone](undead-sorcerer-fan-lich.md#buffs), [party](lich-party.md#buff-buttons) | [buff-it-2-fan-lich.json](mods/buff-it-2-fan-lich.json) | `bi2tl-5630ca76f8d642d0ae185d55b0ff4207.json` |
| Fan, Swarm Sword Saint | Normal, Important | [Groups](swarm-sword-saint-ie-character-plan.md#buff-groups-in-buff-it-2-the-limit) | [buff-it-2-swarm-sword-saint.json](mods/buff-it-2-swarm-sword-saint.json) | `bi2tl-79780339970444538bda1f8381a34737.json` |
| Fan Diviner | Normal, Quick | [Groups](swarm-diviner.md#buff-groups-in-buff-it-2-the-limit) | [buff-it-2-swarm-diviner.json](mods/buff-it-2-swarm-diviner.json) | `bi2tl-f80c6ef369c14edf95b9d1d5ac2eea01.json` |

To put a list back, copy the file to that folder under the name in the last column, then load a save of the character. In the file of Fan Lich the Scroll of Freedom of Movement is limited to 1 and to the main character; the mod's window cannot do that.

## ToyBox

- **Only two things are used:** adding items up to the cap (Search and Pick), and "Change Party" (Bag of Tricks, Common). No scores, feats, resources or charges are changed.
- **Time scale is 1** and the alternate time scale is off. No cheat for unlimited spells, charges or rests is on.
- After an item was added: save to a new slot and count it in [item availability](item-availability.md).

## Not installed

| Mod | Why |
|---|---|
| Hansen Equipment Manager, Hansen Runtime Equip Fix | Removed on 2026-12-22: they only served one old Angel Oracle party |
| AI Control | [Above](#why-not-another-mod-or-the-games-own-automatic) |
| Tabletop Tweaks and other rule or bug-fix mods | They change feats, stacking and items, so the numbers in this repo would no longer hold, and some cannot be removed from a save |
| ModFinder, Quick Cast | Useful but optional: one shows updates of mods, the other is a movable panel of spells |
