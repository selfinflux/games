# Duel Test

A small mod for *Pathfinder: Wrath of the Righteous – Enhanced Edition* that lets the main characters of two saves fight each other. Written on 2026-12-24 for [Fan Angel](../../angel-oracle-fan-angel.md) against [Fan Lich](../../undead-sorcerer-fan-lich.md), because no mod for a duel between two own characters was found.

One of them is the **host**: the mod loads that save. The other is the **guest**: the mod takes the character out of the other save, with level, spells, gear and running buffs, and puts the character into the host's game as an enemy. Both are played by their own rules of [Wrath Tactics](../../mod-setup.md#wrath-tactics), in real time. Nobody presses a key.

**No save is changed.** Saving is blocked while a duel runs, and the last step loads the save named in `AfterSeries`.

## Results

Fan Angel against Fan Lich on 2026-12-24, both with the [better rules](#the-better-rules): **Fan Lich 17, draws 3, Fan Angel 0.** What this means for the ranking is in the [duel score sheet](../../duel-score-sheet.md#the-duel-in-the-game).

| # | Host | Winner | Length | She is silenced from | She falls at | He falls at |
|---:|---|---|---:|---:|---|---|
| 1 | Fan Angel | Fan Lich | 46.0 s | 6.0 s | 28.6 s, 46.0 s | — |
| 2 | Fan Lich | Fan Lich | 42.4 s | 6.0 s | 24.3 s, 42.4 s | — |
| 3 | Fan Angel | Fan Lich | 39.9 s | 6.0 s | 24.4 s, 39.9 s | — |
| 4 | Fan Lich | Fan Lich | 36.3 s | 6.0 s | 24.3 s, 36.3 s | — |
| 5 | Fan Angel | Fan Lich | 40.3 s | 6.0 s | 24.4 s, 40.3 s | — |
| 6 | Fan Lich | Fan Lich | 36.3 s | 6.0 s | 24.2 s, 36.3 s | — |
| 7 | Fan Angel | Fan Lich | 43.3 s | 6.0 s | 24.4 s, 43.3 s | — |
| 8 | Fan Lich | Fan Lich | 36.3 s | 6.0 s | 24.3 s, 36.3 s | — |
| 9 | Fan Angel | Fan Lich | 42.5 s | 6.0 s | 24.4 s, 42.5 s | — |
| 10 | Fan Lich | Fan Lich | 36.4 s | 6.0 s | 24.4 s, 36.4 s | — |
| 11 | Fan Angel | Fan Lich | 40.3 s | 6.0 s | 28.2 s, 40.3 s | — |
| 12 | Fan Lich | Fan Lich | 35.9 s | 6.0 s | 23.8 s, 35.9 s | — |
| 13 | Fan Angel | draw | 42.4 s | 6.0 s | 24.1 s, 42.4 s | 42.4 s |
| 14 | Fan Lich | draw | 39.2 s | 6.0 s | 27.2 s, 39.2 s | 39.2 s |
| 15 | Fan Angel | Fan Lich | 43.3 s | 6.0 s | 24.1 s, 43.3 s | — |
| 16 | Fan Lich | Fan Lich | 42.4 s | 6.0 s | 24.3 s, 42.4 s | — |
| 17 | Fan Angel | Fan Lich | 44.5 s | 6.0 s | 24.2 s, 44.5 s | — |
| 18 | Fan Lich | Fan Lich | 39.3 s | 6.0 s | 27.2 s, 39.3 s | — |
| 19 | Fan Angel | Fan Lich | 28.2 s | 6.0 s | 28.2 s | — |
| 20 | Fan Lich | draw | 43.3 s | 6.0 s | 31.3 s, 43.3 s | 43.3 s |

Earlier duels are not counted. In them the game itself let fallen characters get up again after 9 seconds, and both sets of rules threw actions away. That was fixed before duel 1 of this table. One fault in her rules was found only afterwards and is still in the file ([what it changes](../../duel-score-sheet.md#the-duel-in-the-game)).

A few duels under automatic rules show how these rules do against each other, not how two players would do who pause and choose.

## The better rules

The rules in the game were written for fights against monsters, and both sides threw actions away with them. For the duels both got a changed copy, in memory only. The rules in the game stay as they are.

| Side | Change | Why |
|---|---|---|
| Fan Angel | Storm of Justice first, heal second, as soon as the Lich's Last Stand is spent | A heal would use up the free spell of Razmir's Mask, and one Storm ends the fight |
| Fan Angel | No Storm while his Last Stand runs | He cannot die for those 12 seconds |
| Fan Angel | No new Phoenix Gift, Sun Form, Bolt of Justice or Sun Form ray against him | The first two cost the free spell; his mask turns the other two back at her |
| Fan Angel | While she is silenced: also Potions of Heal from the pack, one a round | The rule in the game finds only the one in the quick slot |
| Fan Lich | Restore Undead only after his Last Stand, and while she is silenced | During Last Stand he cannot die, and her next Storm would take the HP away again |
| Fan Lich | Deadly Magic on just before he casts, off when nobody is left to silence | It lasts 5 rounds a day, and he needs it again when she returns |
| Fan Lich | Slow instead of Feast of Blood while her Last Stand runs | She cannot die then, and Slow silences just as well |

## What is made equal

The game treats an enemy differently from a character of the player. For the two duelists the mod switches these differences off:

| Difference | In the duel |
|---|---|
| Unfair: enemies hurt the player more, in HP and in ability scores | Normal damage in both directions |
| Unfair: +4 on the DC of an enemy's spells | None |
| Enemies see 8.5 m, the player 11.7 m | 11.7 m for both |
| The game's own Artificial Intelligence plays enemies | Off; only the rules of Wrath Tactics |
| An enemy is not his own ally, so Restore Undead does not heal him | The guest counts as his own ally |
| Rods: the game switches the oldest one off, by a clock that differs between two saves | The clock of the guest is reset |
| Buffs and tiredness carry the time of the other game | Moved to the time of the host's game |
| The game ends when the player's only character falls | It goes on, so that Final Revelation can bring her back |
| Nine seconds after a fight the game lets every fallen character get up again | Off for both: only a return by an own ability counts |
| The free spell of Razmir's Mask comes back at a moment that depends on the save | The duel starts when both have it |
| Wrath Tactics thinks for the player's side first | Who comes first is drawn by lot, twice a second |

Each character still hosts half of the fights, because small differences can remain. One is known: some auras of Fan Angel as a guest start with the fight and not before it, so that she shows + 39 instead of + 45 on initiative when it begins.

**What is not changed: scores, feats, gear and initiative.** Who acts first follows from the build.

## The rules of a fight

- An empty place in the Threshold, 10 m apart, in sight of each other.
- Both have all their buffs up: the saves `Manual_51` and `Manual_52`, made with the two buff buttons.
- Last Stand stands behind Phoenix Gift and Your Phylactery, as in both guides ([why](../../angel-oracle-fan-angel.md)). Loading a save shuffles that order, so the mod puts it right.
- No pets: `BringPets` is off, so the Skeletal Marksman of Fan Lich does not take part.
- Whoever lies on the ground for 18 seconds has lost. A return to life by an own ability within that time counts.
- Nobody walks: both stand where they start and cast. The [calculation](../../duel-score-sheet.md) assumes the same between two casters.

## Playing a duel

1. Compile: set the two paths in `build.ps1` to your game folder and C# compiler, then run it.
2. Copy `DuelTest.dll`, `Info.json`, `duel.json` and the two files with the better rules to a new folder `DuelTest` in the `Mods` folder of the game. Unity Mod Manager and Wrath Tactics have to be installed.
3. Write the two saves into `duel.json`: the file name of the save, the id of the character (`UniqueId` in `party.json` inside the save) and the id of the playthrough (the number in the name of the rules file, `tactics-….json`). `Arena` is the place of the host; it has to lie in the area of both saves.
4. Start the game, load any save, press `Ctrl+F10` and open the options of Duel Test:

| Button | Does |
|---|---|
| A hosts B (1 fight) | One fight in the game of A |
| B hosts A (1 fight) | One fight in the game of B |
| Series | `Pairs` fights in each game |
| Trials | The fights listed under `Trials`, with other rules for A, B or both, in memory only |
| Stop | Ends the series. Load a save afterwards, and do not save before that |

A fight takes about 1 minute with loading. `duels.log` in the mod's folder has every spell, hit, save and buff; `results.csv` has one line per fight. `node summarize-log.js duels.log` prints one line per fight.

The two files with the [better rules](#the-better-rules) are in this folder: [Fan Angel](rules-angel-better.json), [Fan Lich](rules-lich-better.json). Two scripts made them; they only read the rules in the game:

```
node make-better-angel-rules.js <game>/Mods/WrathTactics/UserSettings/tactics-c5de300cb4ac42acbed715f7899fc231.json <game>/Mods/DuelTest/rules-angel-better.json
node make-better-lich-rules.js <game>/Mods/WrathTactics/UserSettings/tactics-5630ca76f8d642d0ae185d55b0ff4207.json <game>/Mods/DuelTest/rules-lich-better.json
```

To remove the mod, delete the folder `Mods\DuelTest`. It leaves nothing in a save.
