# Project requirements and game settings

What the owner of this repo asked for, and the settings of the test game. Read this page first; when another page disagrees with it, this page wins. Last updated 2026-12-22.

## Requirements

### Build

- Find and maintain the strongest build, above all for **solo PvP**. The current answer is the [Swarm Sword Saint](swarm-sword-saint.md) at 8.0-8.4 ([scores](duel-score-sheet.md)).
- Progression is natural: levels, feats, mythic picks and spells come from the game's own menus, with no retraining. Scores, feats, path features, Swarm Size and resources are not edited.
- Record every pick, mythic ranks and every spell included ([creation log](swarm-sword-saint-ie-character-plan.md#creation-log-2026-12-21)).

### Items

- **Every item in the whole game may be used**, not only what the Inevitable Excess vendors sell.
- **Cap:** at most as many copies as one normal playthrough of the whole game gives. The main character and the five clones share one count. The counts are in [item availability](item-availability.md); count an item there before adding it if it is not listed yet.
- **Do not buy gear in the test game. Add it with ToyBox**, up to the cap (decided 2026-12-22). ToyBox is used for items only.

### Test game

- Difficulty **Unfair**; crusade mode **automatic**.
- **Save before a fight**, so that it can be repeated, and save when a piece of work is finished.
- Always use a new save slot. Never overwrite or delete an existing save.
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
| Combat | Real time with pause in the fights logged so far |

### Mods installed

Read from the game's `Mods` folder and the Unity Mod Manager settings on 2026-12-22.

| Mod | State | Used here for |
|---|---|---|
| ToyBox 1.7.36 | Enabled | Adding items, up to the cap |
| BuffIt2TheLimit | Enabled | Nothing so far |
| HansenEquipmentManager | Enabled | Nothing so far |
| PuzzleSkip | Enabled | Nothing so far |
| WrathTactics | Enabled | Nothing so far |
| HansenRuntimeEquipFix | In the folder, not listed in the manager's settings | Nothing so far |

## Character settings

| Field | Value |
|---|---|
| Name | Fan; the five clones are all named "Knight Commander" |
| Race, class | Human; Magus (Sword Saint) 20, chosen weapon Heavy Pick, INT raised at every step |
| Mythic | Mythic Hero 7 / Swarm That Walks 3 (MR10); Swarm Size 15, five clones |
| Alignment, deity | Neutral Evil, Atheism |
| Gear on 2026-12-22 | Main: 2 plain heavy picks (one of them cold iron). Clones: nothing. 6,250,411 gold unspent |

## Combat log on disk

The game writes a full text combat log, with every roll and modifier, to `combatLog.txt` in `%USERPROFILE%\AppData\LocalLow\Owlcat Games\Pathfinder Wrath Of The Righteous`. It is more reliable than reading the log window from screenshots. It also held the earlier fights of the same play session.
