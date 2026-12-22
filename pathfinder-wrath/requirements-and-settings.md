# Project requirements and game settings

What the owner of this repo asked for, and the settings of the test game. Read this page first; when another page disagrees with it, this page wins. Last updated 2026-12-22.

## Requirements

### Build

- Find and maintain the strongest build, above all for **solo PvP**. The current answer is the [Swarm Sword Saint](swarm-sword-saint.md) at 8.0-8.4 ([scores](duel-score-sheet.md)).
- Progression is natural: levels, feats, mythic picks and spells come from the game's own menus, with no retraining. Scores, feats, path features, Swarm Size and resources are not edited.
- Record every pick, mythic ranks and every spell included ([creation log](swarm-sword-saint-ie-character-plan.md#creation-log-2026-12-21)), and everything that matters for the build: gear, prepared spells, and the main's and the clones' picks ([current setup](swarm-sword-saint-ie-character-plan.md#current-setup-2026-12-22)).
- Write down how to play it, not only how to build it ([how to play](swarm-sword-saint-how-to-play.md)).

### Items

- **Every item in the whole game may be used**, not only what the Inevitable Excess vendors sell.
- **Cap:** at most as many copies as one normal playthrough of the whole game gives. The main character and the five clones share one count. The counts are in [item availability](item-availability.md); count an item there before adding it if it is not listed yet.
- **Do not buy gear in the test game. Add it with ToyBox**, up to the cap (decided 2026-12-22). ToyBox is used for items only.

### Test game

- Difficulty **Unfair**; crusade mode **automatic**.
- **Play in real time with pause, not turn-based** (decided 2026-12-22).
- **Save before a fight**, so that it can be repeated, and save when a piece of work is finished.
- **Always keep one save with everything set up** (gear, spells, abilities). It is "Fan Swarm READY"; when the setup changes, make a new one and say which save is the latest.
- Always use a new save slot. Never overwrite a save. Remove saves only when the owner asks, and to the Recycle Bin; that was done on 2026-12-22 for the 13 superseded saves of this character ([saves in use](swarm-sword-saint-ie-character-plan.md#difficulty-and-save)).
- Claims about the build are checked in game where possible, and the result is written down, failures included. Anything not checked is marked as not checked.

### Repo

- English only: file names, content, commit messages and branch names. Numbers are Arabic numerals.
- Commit and push only when asked. Work on a branch, fast-forward `main`, push to `origin` only.
- Commit trailers name the model and reasoning effort that did the work.

## Game settings

| Setting | Value |
|---|---|
| Game | Pathfinder: Wrath of the Righteous – Enhanced Edition, Steam build 20212986 |
| Campaign | Inevitable Excess, new character (not an import) |
| Difficulty | Unfair preset: damage to party ×2.0, number of enemies Increased, additional enemy behaviors on, critical hits Normal, Death's Door off, dead companions rise after combat off, auto level-up off, retrain off ([full list](swarm-sword-saint-ie-character-plan.md#difficulty-and-save)) |
| Crusade | Automode on (locked in this campaign) |
| Combat | Real time with pause; turn-based mode off |

### Mods installed

Read from the game's `Mods` folder and the Unity Mod Manager settings on 2026-12-22.

| Mod | State | Used here for |
|---|---|---|
| ToyBox 1.7.36 | Enabled | Adding items, up to the cap (done for all six bodies on 2026-12-22) |
| BuffIt2TheLimit | Enabled | Nothing so far |
| HansenEquipmentManager | Enabled | Nothing so far |
| PuzzleSkip | Enabled | Nothing so far |
| WrathTactics | Enabled | Nothing so far |
| HansenRuntimeEquipFix | In the folder, not listed in the manager's settings | Nothing so far |

## Character settings

| Field | Value |
|---|---|
| Name | Fan; the clones are Fan Clone 1 to Fan Clone 5 |
| Race, class | Human; Magus (Sword Saint) 20, chosen weapon Heavy Pick, INT raised at every step |
| Mythic | Mythic Hero 7 / Swarm That Walks 3 (MR10); Swarm Size 15, five clones |
| Alignment, deity | Neutral Evil, Atheism |
| Gear on 2026-12-22 | All six bodies equipped: [current setup](swarm-sword-saint-ie-character-plan.md#current-setup-2026-12-22). No gold was spent on it |

## Combat log on disk

The game writes a full text combat log, with every roll and modifier, to `combatLog.txt` in `%USERPROFILE%\AppData\LocalLow\Owlcat Games\Pathfinder Wrath Of The Righteous`. It is more reliable than reading the log window from screenshots. It also held the earlier fights of the same play session.
