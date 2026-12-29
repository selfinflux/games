# Duel Test

A small mod for *Pathfinder: Wrath of the Righteous – Enhanced Edition* that lets the main characters of two saves fight each other. Written on 2026-12-24 for [Fan Angel](../../angel-oracle-fan-angel.md) against [Fan Lich](../../undead-sorcerer-fan-lich.md), because no mod for a duel between two own characters was found.

One of them is the **host**: the mod loads that save. The other is the **guest**: the mod takes the character out of the other save, with level, spells, gear and running buffs, and puts the character into the host's game as an enemy. In real time both are played by their own rules of [Wrath Tactics](../../mod-setup.md#wrath-tactics), [in turns](#turn-based-mode) each has a plan in the mod itself. Nobody presses a key. Since version 0.3.0 (2026-12-25) a [Swarm](#fan-swarm-against-fan-lich) can take part with all six bodies, in real time. Version 0.4.0 makes the saves with the buffs by itself and takes [orders from a file](#orders-from-a-file), so that a series runs while somebody else uses the computer.

**No save is changed.** Saving is blocked while a duel runs, and the last step loads the save named in `AfterSeries`.

## Results

Fan Angel against Fan Lich on 2026-12-25, nobody at the keys:

| Mode | Duels | Fan Lich wins | Draws | Fan Angel wins |
|---|---:|---:|---:|---:|
| [Real time](#in-real-time) | 20 | **19** | 0 | **1** |
| [Turns](#in-turns) | 40 | **35** | 0 | **5** |

[Fan Dragon](../../gold-dragon-oracle-fan-dragon.md) against Fan Lich on the same day, in [real time](#fan-dragon-against-fan-lich): 20 duels, **Fan Dragon won 20**, Fan Lich 0.

[Fan Legend](../../legend-archer-fan-legend.md), a Legend archer from outside the ranking, against Fan Dragon in the evening, in [real time](#fan-legend-against-fan-dragon): 20 duels, **Fan Legend won 20**, Fan Dragon 0.

[Fan Trickster](../../trickster-sword-saint-fan-trickster.md), the Trickster Sword Saint, against Fan Dragon on 2026-12-26, in [real time](#fan-trickster-in-the-game): 20 duels, **Fan Dragon won 19**, Fan Trickster 1.

Trials on the same day, which do not count for the ranking: [Fan Axe](../../legend-axe-thrower-fan-axe.md), a Legend who throws the Throwing Axe of Silence, against Fan Lich in [real time](#fan-axe-against-fan-lich): 20 duels, **Fan Axe won 12**, Fan Lich 8.

[Fan Bow Dragon](../../gold-dragon-oracle-fan-bow-dragon.md), a Gold Dragon Oracle with a longbow, in the evening of 2026-12-26: 8 trials, 2 each against Fan Lich, Fan Angel, Fan Legend and Fan Axe, **she won all 8** ([details](../../gold-dragon-oracle-fan-bow-dragon.md#test-results)).

What this means for the ranking is in the [duel score sheet](../../duel-score-sheet.md#the-duel-in-the-game).

A trial on the same day, which does not count for the ranking: Fan Swarm with all six bodies against Fan Lich, in real time. **Fan Lich won all 6** ([details](#fan-swarm-against-fan-lich)).

### In real time

Both with the [better rules](#the-better-rules).

| # | Host | Winner | Length | She is silenced from | She falls at | He falls at |
|---:|---|---|---:|---:|---|---|
| 1 | Fan Angel | Fan Lich | 38.2 s | 6.0 s | 24.3 s, 38.2 s | — |
| 2 | Fan Lich | Fan Angel | 51.9 s | 6.0 s | 24.2 s | 51.9 s |
| 3 | Fan Angel | Fan Lich | 38.3 s | 6.0 s | 24.3 s, 38.3 s | — |
| 4 | Fan Lich | Fan Lich | 50.4 s | 6.0 s | 24.2 s, 50.4 s | — |
| 5 | Fan Angel | Fan Lich | 54.4 s | 6.0 s | 24.3 s, 54.4 s | — |
| 6 | Fan Lich | Fan Lich | 50.5 s | 6.0 s | 24.3 s, 50.5 s | — |
| 7 | Fan Angel | Fan Lich | 54.4 s | 6.0 s | 24.3 s, 54.4 s | — |
| 8 | Fan Lich | Fan Lich | 50.3 s | 6.0 s | 24.2 s, 50.3 s | — |
| 9 | Fan Angel | Fan Lich | 50.8 s | 6.0 s | 24.2 s, 50.8 s | — |
| 10 | Fan Lich | Fan Lich | 50.6 s | 6.0 s | 24.2 s, 50.6 s | — |
| 11 | Fan Angel | Fan Lich | 50.5 s | 6.0 s | 24.3 s, 50.5 s | — |
| 12 | Fan Lich | Fan Lich | 37.9 s | 6.0 s | 24.2 s, 37.9 s | — |
| 13 | Fan Angel | Fan Lich | 38.1 s | 6.0 s | 24.2 s, 38.1 s | — |
| 14 | Fan Lich | Fan Lich | 50.5 s | 6.0 s | 24.1 s, 50.5 s | — |
| 15 | Fan Angel | Fan Lich | 50.9 s | 6.0 s | 24.3 s, 50.9 s | — |
| 16 | Fan Lich | Fan Lich | 37.9 s | 6.0 s | 24.2 s, 37.9 s | — |
| 17 | Fan Angel | Fan Lich | 54.2 s | 6.0 s | 24.3 s, 54.2 s | — |
| 18 | Fan Lich | Fan Lich | 50.4 s | 6.0 s | 24.2 s, 50.4 s | — |
| 19 | Fan Angel | Fan Lich | 50.4 s | 6.0 s | 24.2 s, 50.4 s | — |
| 20 | Fan Lich | Fan Lich | 37.9 s | 6.0 s | 24.2 s, 37.9 s | — |

The rules of both sides, the limit for a likely win (75%) and the plan were fixed before duel 1 of this table: 20 duels, and 20 more if the first 20 end near the limit (12 to 17 wins for him). They did not, so it stayed at 20. None was left out.

A few duels under automatic rules show how these rules do against each other, not how two players would do who pause and choose.

### In turns

Each side followed its [plan](#the-plans), with the gear of 2026-12-25: Fan Lich wears a haramaki in the armor slot that was empty in real time. The column "Back in the fight she is" tells whether the silence still ran when she could act again, 12 seconds after her first death.

| # | Host | Winner | Length | She falls at | Back in the fight she is | He falls at | Silences | Potions |
|---:|---|---|---:|---|---|---|---:|---:|
| 1 | Fan Angel | Fan Lich | 48.1 s | 36 s, 48.1 s | silenced | — | 7 | 3 |
| 2 | Fan Lich | Fan Lich | 66.1 s | 48 s, 66.1 s | silenced | — | 5 | 5 |
| 3 | Fan Angel | Fan Lich | 72.2 s | 42 s, 72.2 s | able to cast | — | 7 | 6 |
| 4 | Fan Lich | Fan Lich | 48.2 s | 30 s, 48.2 s | silenced | — | 6 | 2 |
| 5 | Fan Angel | Fan Lich | 66.2 s | 36 s, 66.2 s | able to cast | — | 7 | 5 |
| 6 | Fan Lich | Fan Lich | 60.2 s | 36 s, 60.2 s | able to cast | — | 7 | 3 |
| 7 | Fan Angel | Fan Lich | 54.1 s | 36 s, 54.1 s | silenced | — | 6 | 3 |
| 8 | Fan Lich | Fan Lich | 48.2 s | 30 s, 48.2 s | silenced | — | 4 | 2 |
| 9 | Fan Angel | Fan Lich | 48.1 s | 30 s, 48.1 s | silenced | — | 3 | 2 |
| 10 | Fan Lich | Fan Lich | 54.1 s | 36 s, 54.1 s | silenced | — | 6 | 3 |
| 11 | Fan Angel | Fan Angel | 102.2 s | 60 s | able to cast | 102.2 s | 6 | 6 |
| 12 | Fan Lich | Fan Lich | 48.1 s | 30 s, 48.1 s | silenced | — | 5 | 2 |
| 13 | Fan Angel | Fan Lich | 54.2 s | 36 s, 54.2 s | silenced | — | 5 | 3 |
| 14 | Fan Lich | Fan Angel | 96.2 s | 30 s | able to cast | 96.2 s | 9 | 4 |
| 15 | Fan Angel | Fan Lich | 54.2 s | 36 s, 54.2 s | silenced | — | 4 | 3 |
| 16 | Fan Lich | Fan Lich | 48.2 s | 30 s, 48.2 s | silenced | — | 3 | 2 |
| 17 | Fan Angel | Fan Lich | 66.2 s | 36 s, 66.2 s | able to cast | — | 6 | 5 |
| 18 | Fan Lich | Fan Angel | 102.1 s | 36 s | able to cast | 102.1 s | 7 | 3 |
| 19 | Fan Angel | Fan Lich | 60.1 s | 42 s, 60.1 s | silenced | — | 5 | 4 |
| 20 | Fan Lich | Fan Angel | 102.1 s | 36 s | able to cast | 102.1 s | 7 | 5 |
| 21 | Fan Angel | Fan Lich | 60.2 s | 42 s, 60.2 s | silenced | — | 6 | 4 |
| 22 | Fan Lich | Fan Lich | 60.1 s | 36 s, 60.1 s | able to cast | — | 7 | 3 |
| 23 | Fan Angel | Fan Lich | 54.2 s | 36 s, 54.2 s | silenced | — | 3 | 3 |
| 24 | Fan Lich | Fan Lich | 48.2 s | 30 s, 48.2 s | silenced | — | 4 | 2 |
| 25 | Fan Angel | Fan Lich | 48.1 s | 30 s, 48.1 s | silenced | — | 5 | 2 |
| 26 | Fan Lich | Fan Lich | 48.1 s | 30 s, 48.1 s | silenced | — | 4 | 2 |
| 27 | Fan Angel | Fan Lich | 60.1 s | 42 s, 60.1 s | silenced | — | 5 | 4 |
| 28 | Fan Lich | Fan Lich | 60.2 s | 42 s, 60.2 s | silenced | — | 3 | 4 |
| 29 | Fan Angel | Fan Lich | 54.1 s | 36 s, 54.1 s | silenced | — | 6 | 3 |
| 30 | Fan Lich | Fan Lich | 48.1 s | 30 s, 48.1 s | silenced | — | 6 | 2 |
| 31 | Fan Angel | Fan Lich | 48.1 s | 30 s, 48.1 s | silenced | — | 3 | 2 |
| 32 | Fan Lich | Fan Angel | 102.1 s | 36 s | able to cast | 102.1 s | 8 | 3 |
| 33 | Fan Angel | Fan Lich | 60.2 s | 42 s, 60.2 s | silenced | — | 6 | 4 |
| 34 | Fan Lich | Fan Lich | 54.2 s | 36 s, 54.2 s | silenced | — | 5 | 3 |
| 35 | Fan Angel | Fan Lich | 48.1 s | 30 s, 48.1 s | silenced | — | 3 | 2 |
| 36 | Fan Lich | Fan Lich | 60.2 s | 42 s, 60.2 s | silenced | — | 5 | 4 |
| 37 | Fan Angel | Fan Lich | 72.1 s | 42 s, 72.1 s | able to cast | — | 7 | 6 |
| 38 | Fan Lich | Fan Lich | 60.2 s | 42 s, 60.2 s | silenced | — | 4 | 4 |
| 39 | Fan Angel | Fan Lich | 54.1 s | 36 s, 54.1 s | silenced | — | 5 | 3 |
| 40 | Fan Lich | Fan Lich | 60.1 s | 42 s, 60.1 s | silenced | — | 4 | 4 |

The plans, the limit for a likely win (75%) and the number of duels were fixed before duel 1, as in real time: 20 duels, and 20 more if the first 20 end near the limit (12 to 17 wins for him). The first 20 ended 16 : 4, so there are 40. Nothing was changed in between, and the second 20 ended 19 : 1. None was left out. He won 16 of 20 in his own game and 19 of 20 in hers.

**Whenever she was still silenced on her return, he won: 29 of 29.** When she could cast, he won 6 and she won 5, and each time she won, his Deadly Magic was used up. More on this is in the [duel score sheet](../../duel-score-sheet.md#the-same-duel-in-turns).

34 duels in turns were begun before these, to write the plans and to correct them. They do not count:

| Begun on 2026-12-25 at | Duels | Lich | Angel | Stopped | Why they do not count |
|---|---:|---:|---:|---:|---|
| 03:34 to 05:02, first trials | 20 | 15 | 2 | 3 | The plans were still being written. In both that she won, a fault kept him from casting: a Dimension Door that was ordered 40 times and never took place, and a walk that ended 0.9 m out of reach |
| 05:07, a first series | 3 | 2 | 0 | 1 | It was meant to count, but in duel 3 his Deadly Magic was used up, and the way that the game found to him ended at a gap in the ground. She ran to and fro there for 40 rounds. The fault was to her disadvantage, and neither plan had good rules for this end game |
| 05:23 to 05:46, trials of that end game | 11 | 1 | 6 | 4 | He had no Deadly Magic from her return on (`"LichSpent"`). He won the one in which she was still silenced, she won the other six |

### Fan Dragon against Fan Lich

20 duels in real time on 2026-12-25 between 17:47 and 18:10, with version 0.4.0. Her rules were [rules-dragon.json](rules-dragon.json) without its second rule, "Just back from death", which was added in the evening after trial F had been prepared; it can only fire after a death, and nobody came back from death in these duels. His are the [better rules](#the-better-rules) made against the Angel, because he dealt the most damage with them in the trials. Both characters wear the gear of their ready saves, he with the haramaki.

| # | Host | Winner | Length | Her first breath | He is in Last Stand from | He dies at | Damage he deals | Her lowest HP | Potions |
|---:|---|---|---:|---|---:|---:|---:|---:|---:|
| 1 | Fan Dragon | Fan Dragon | 15.2 s | 535 + 534 | 3.2 s | 15.2 s | 364 | 286 | 1 |
| 2 | Fan Lich | Fan Dragon | 15.2 s | 531 + 508 | 3.2 s | 15.2 s | 359 | 276 | 1 |
| 3 | Fan Dragon | Fan Dragon | 15.1 s | 517 + 525 | 3.1 s | 15.1 s | 362 | 288 | 1 |
| 4 | Fan Lich | Fan Dragon | 15.2 s | 513 + 525 | 3.2 s | 15.2 s | 371 | 264 | 1 |
| 5 | Fan Dragon | Fan Dragon | 15.2 s | 511 + 522 | 3.2 s | 15.2 s | 360 | 290 | 1 |
| 6 | Fan Lich | Fan Dragon | 15.2 s | 523 + 253 | 3.2 s | 15.2 s | 365 | 270 | 1 |
| 7 | Fan Dragon | Fan Dragon | 15.2 s | 507 + 526 | 3.2 s | 15.2 s | 357 | 293 | 1 |
| 8 | Fan Lich | Fan Dragon | 15.2 s | 528 + 523 | 3.2 s | 15.2 s | 368 | 267 | 1 |
| 9 | Fan Dragon | Fan Dragon | 23.2 s | 508 | 3.1 s | 23.2 s | 400 | 250 | 1 |
| 10 | Fan Lich | Fan Dragon | 15.3 s | 514 + 525 | 3.2 s | 15.3 s | 446 | 189 | 2 |
| 11 | Fan Dragon | Fan Dragon | 15.2 s | 517 + 505 | 3.2 s | 15.2 s | 369 | 281 | 1 |
| 12 | Fan Lich | Fan Dragon | 15.2 s | 517 + 510 | 3.2 s | 15.2 s | 367 | 268 | 1 |
| 13 | Fan Dragon | Fan Dragon | 15.2 s | 517 + 510 | 3.2 s | 15.2 s | 364 | 286 | 1 |
| 14 | Fan Lich | Fan Dragon | 15.2 s | 520 + 507 | 3.2 s | 15.2 s | 372 | 263 | 1 |
| 15 | Fan Dragon | Fan Dragon | 15.2 s | 532 + 507 | 3.1 s | 15.2 s | 371 | 279 | 1 |
| 16 | Fan Lich | Fan Dragon | 15.2 s | 519 + 522 | 3.2 s | 15.2 s | 362 | 273 | 1 |
| 17 | Fan Dragon | Fan Dragon | 15.2 s | 525 + 508 | 3.2 s | 15.2 s | 368 | 282 | 1 |
| 18 | Fan Lich | Fan Dragon | 15.2 s | 523 + 522 | 3.2 s | 15.2 s | 374 | 261 | 1 |
| 19 | Fan Dragon | Fan Dragon | 15.2 s | 508 + 517 | 3.2 s | 15.2 s | 372 | 278 | 1 |
| 20 | Fan Lich | Fan Dragon | 15.2 s | 507 + 519 | 3.2 s | 15.2 s | 362 | 273 | 1 |

"Her first breath" is the damage of the breath plus that of Disrupting Breath. Where only one number stands, he passed the Reflex save with a 20 and took nothing from the breath itself. His Reflex saves against the breath and its burning failed 56 times of 61.

The plan was fixed before duel 1, as for the Angel: 20 duels, 10 as each host, and 20 more if the first 20 end near the limit of 75%. None was left out. The game ran in a small window behind others or minimized, at 50 to 97 frames a second; that changed nothing in the results.

**Trials** before and after the series, which do not count:

| Trial | Rules of Fan Lich | Duels | Fan Dragon wins | Length | Damage he deals |
|---|---|---:|---:|---|---|
| D1 | Better rules against the Angel | 2 | 2 | 21.2 and 15.2 s | 552 and 459 |
| D2 | His rules in the game | 2 | 2 | 17.3 and 17.2 s | 318 and 329 |
| D3 | [Made against her](make-lich-dragon-rules.js): every spell a Feast of Blood, Deadly Magic from the first second | 2 | 2 | 15.3 s both | 277 and 373 |
| E | [The same with a heal](rules-lich-dragon-heal.json): Restore Undead with the Greater Quicken Rod in the last seconds of his Last Stand | 4 | 4 | 17.1 to 17.2 s | 208 to 312 |
| F, 19:33 to 19:38, version 0.5.0 | Better rules against the Angel. **She was not allowed to attack before her first death,** to see her return | 2 | 2 | 98.8 and 83.0 s | 1842 and 1850 |

### Fan Swarm against Fan Lich

A trial on 2026-12-25 between 14:18 and 14:38, in real time: the [Swarm Sword Saint](../../swarm-sword-saint.md), the best weapon build of the ranking, with all six bodies against the Lich, then the first place. It had two questions: can he beat the Lich, and does Incorporeal Form really halve weapon damage? Four duels were planned, and 20 more only if they were close. They were not.

| # | Begun at | Host | Winner | Length | His lowest HP of 452 | Bodies in Last Stand from | Feasts of Blood | Heals |
|---:|---|---|---|---:|---|---|---:|---:|
| 1 | 14:24 | Fan Swarm | Fan Lich | 30.9 s | 141 at 6.0 s | 6.0 to 14.0 s | 12 | 1 |
| 2 | 14:27 | Fan Swarm | Fan Lich | 31.0 s | 177 at 5.8 s | 6.0 to 14.1 s | 12 | 1 |
| 3 | 14:29 | Fan Swarm | Fan Lich | 36.6 s | 198 at 5.7 s | 6.0 to 20.7 s | 12 | 2 |
| 4 | 14:32 | Fan Swarm | Fan Lich | 30.6 s | 208 at 5.9 s | 6.0 to 14.1 s | 12 | 1 |
| 5 | 14:35 | Fan Lich | Fan Lich | 31.9 s | 224 at 12.1 s | 6.0 to 14.1 s | 12 | 1 |
| 6 | 14:36 | Fan Lich | Fan Lich | 31.9 s | 168 at 5.8 s | 6.0 to 14.1 s | 12 | 1 |

All six bodies were down in every duel, and he never went into Last Stand.

- **Incorporeal Form halves weapon damage.** The combat log of the game says it for every hit: "(Multiplied by x0.5): Incorporeal". Indestructible Bones takes 10 more off, and Fiery Body makes him immune to the fire part. The 2d6 force damage of Arcane Weapon Enhancement is not halved. About 32 damage a hit gets through.
- **Swarm Feast deals him nothing.** Every tick says "Immune: Incorporeal".
- **The Swarm has 6 seconds.** It acts first, and the six bodies deal 302 to 389 damage before his first spell. He has 452 HP and 78 temporary HP.
- **One Feast, one body.** Of the 72 Feasts of Blood 67 dealt 414 to 684 to a body with 408 to 428 HP, and 5 dealt about 200. Each one gives him temporary HP. In the half circle each one hit a single body. He casts three in 6 seconds; the second Feast on a body kills it once its Last Stand has run out.
- **It took 31 to 37 seconds**, where the [kill clock](../../duel-score-sheet.md#kill-clock) says 25. The Swarm would need 91.

These fights of the same trial do not count:

| Begun at | Host | Winner | Why it does not count |
|---|---|---|---|
| 14:18 | Fan Swarm | **Fan Swarm**, 40.9 s, all six bodies standing | Fan Lich had the [better rules](#the-better-rules), which are made for one living spellcaster. He cast only 5 Feasts in 41 seconds, besides 5 heals, a Slow and a Sunburst. **Against several bodies he needs [other rules](#rules-against-several-bodies)** |
| 14:19 | Fan Lich | Fan Lich, 18.1 s | Only the main body came along |
| 14:26, 14:31 | Fan Lich | Fan Lich, 27.9 and 30.8 s | As guests the bodies had lost Arcane Weapon Enhancement, and in the first one the bonus of the Ring of Guiding Star as well: 23 to 24 damage a hit instead of 32 |
| 14:21, 14:28, 14:34 | both | none | Stopped to correct these faults |

Not tested: the rules that Fan Lich has in the game, a duel without Incorporeal Form, and a Swarm that moves.

### Fan Swarm Five

Real time, 2026-12-27 from 05:01, version 0.11.15 and later, Ivory Blood Arena. His rules are [rules-swarm5.json](rules-swarm5.json), the plan is [duel-swarm5.json](duel-swarm5.json). Against him the Lich uses [rules-lich-group.json](rules-lich-group.json). The main body's death loses the fight unless a clone raises him in time.

| Opponent | Won | Lost | Length | Main body died in | Won after a rescue |
|---|---:|---:|---|---:|---:|
| [Fan Lich](../../undead-sorcerer-fan-lich.md) | 1 | 0 | 17 s | 0 of 1 | 0 |
| [Fan Angel](../../angel-oracle-fan-angel.md) | 2 | 0 | 34 to 40 s | 2 of 2 | 2 |
| [Fan Dragon](../../gold-dragon-oracle-fan-dragon.md) | 2 | 0 | 31 to 33 s | 0 of 2 | 0 |
| [Fan Bow Dragon](../../gold-dragon-oracle-fan-bow-dragon.md) | 2 | 0 | 31 s | 0 of 2 | 0 |
| [Fan Legend](../../legend-archer-fan-legend.md) | 2 | 0 | 31 to 32 s | 0 of 2 | 0 |
| [Fan Axe](../../legend-axe-thrower-fan-axe.md) | 2 | 0 | 16 to 17 s | 0 of 2 | 0 |
| [Fan Devil](../../devil-axe-thrower-fan-devil.md) | 2 | 0 | 15 to 16 s | 0 of 2 | 0 |
| [Fan Swarm](../../swarm-sword-saint.md) | 2 | 0 | 24 s | 2 of 2 | 2 |

**Six against six:** Fan Swarm Five won 4 of 4 fights against Fan Lich with five companions, in 15 to 18 seconds, and 4 of 4 again on 2026-12-27 with full buffs on both sides, in 19 to 21 seconds ([why nobody can raise the Lich](../../swarm-five-classes.md)). The Lich's side uses [rules-lich-party.json](rules-lich-party.json) (his rules, and one rule for each companion that attacks the main body first) and the plan [duel-swarm5-party.json](duel-swarm5-party.json). The save must have the five companions in the party.

What the duels before 05:01 showed is on the [page of the build](../../swarm-five-classes.md#tested-in-the-game).

### Fan Legend against Fan Dragon

20 duels in real time on 2026-12-25 between 22:02 and 22:37, with version 0.6.0. His rules were [rules-legend.json](rules-legend.json), hers [rules-dragon-archer.json](rules-dragon-archer.json). The game ran in the background at about 60 frames a second.

| # | Host | Winner | Length | Her Last Stand | She dies at | His Last Stand | He dies at | His lowest HP | His bow | Burning on him | Other damage to him | Heals his / hers | Failed saves |
|---:|---|---|---:|---:|---|---:|---|---:|---:|---|---:|---|---:|
| 1 | Fan Dragon | Fan Legend | 55.6 s | 14.5 s | 26.5 and 55.6 s | — | — | 313 | 3758 in 62 hits | 333 + 333 + 327 + 193 + 192 | 0 | 7 / 4 | 0 |
| 2 | Fan Legend | Fan Legend | 63.7 s | 20.8 s | 33.4 and 63.7 s | — | — | 224 | 4375 in 70 hits | 317 + 188 + 324 + 323 + 200 + 185 | 253 | 8 / 6 | 1 |
| 3 | Fan Dragon | Fan Legend | 51.0 s | 14.5 s | 28.6 and 51 s | — | — | 184 | 3080 in 52 hits | 313 + 333 + 326 + 329 | 0 | 6 / 1 | 0 |
| 4 | Fan Legend | Fan Legend | 51.2 s | 14.6 s | 29 and 51.2 s | — | — | 225 | 3060 in 52 hits | 306 + 317 + 308 + 334 | 0 | 7 / 1 | 0 |
| 5 | Fan Dragon | Fan Legend | 57.1 s | 14.2 s | 35.8 and 57.1 s | — | — | 172 | 4043 in 65 hits | 329 + 328 + 327 + 185 + 327 | 0 | 7 / 4 | 0 |
| 6 | Fan Legend | Fan Legend | 46.4 s | 14.2 s | 26.5 and 46.4 s | — | — | 352 | 3120 in 47 hits | 314 + 317 + 323 | 0 | 6 / 1 | 0 |
| 7 | Fan Dragon | Fan Legend | 54.7 s | 20.9 s | 33.3 and 54.7 s | — | — | 321 | 3682 in 58 hits | 318 + 193 + 324 + 314 + 185 | 0 | 7 / 3 | 0 |
| 8 | Fan Legend | Fan Legend | 52.3 s | 15.5 s | 28.6 and 52.3 s | — | — | 325 | 3610 in 56 hits | 326 + 333 + 322 + 190 | 0 | 7 / 2 | 0 |
| 9 | Fan Dragon | Fan Legend | 55.5 s | 20.8 s | 33.1 and 55.5 s | — | — | 296 | 4174 in 61 hits | 317 + 192 + 329 + 324 + 194 | 260 | 7 / 4 | 1 |
| 10 | Fan Legend | Fan Legend | 51.7 s | 14.8 s | 28 and 51.7 s | — | — | 210 | 3444 in 52 hits | 331 + 343 + 334 + 182 | 498 | 8 / 2 | 2 |
| 11 | Fan Dragon | Fan Legend | 56.1 s | 20.5 s | 34.2 and 56.1 s | 9.2 s | — | -45 | 3676 in 58 hits | 333 + 311 + 319 | 564 | 7 / 4 | 1 |
| 12 | Fan Legend | Fan Legend | 50.1 s | 15.8 s | 29.5 and 50.1 s | — | — | 161 | 3323 in 51 hits | 332 + 329 + 334 + 193 | 0 | 7 / 2 | 0 |
| 13 | Fan Dragon | Fan Legend | 54.9 s | 14 s | 26.2 and 54.9 s | — | — | 173 | 3916 in 59 hits | 314 + 336 + 333 + 191 + 194 | 0 | 7 / 4 | 0 |
| 14 | Fan Legend | Fan Legend | 52.3 s | 14.5 s | 26.6 and 52.3 s | — | — | 190 | 3611 in 55 hits | 317 + 326 + 323 + 331 + 199 | 0 | 8 / 3 | 1 |
| 15 | Fan Dragon | Fan Legend | 35.4 s | 14.9 s | — | — | — | 177 | 2566 in 39 hits | 326 + 329 + 324 + 183 | 0 | 7 / 1 | 0 |
| 16 | Fan Legend | Fan Legend | 55.9 s | 13.4 s | 25.5 s | — | — | 324 | 2987 in 50 hits | 341 + 339 + 329 + 184 + 203 | 0 | 8 / 1 | 0 |
| 17 | Fan Dragon | Fan Legend | 63.4 s | 15 s | 33.5 s | 15.6 s | — | -290 | 3930 in 62 hits | 334 + 334 + 185 + 196 | 954 | 8 / 4 | 1 |
| 18 | Fan Legend | Fan Legend | 49.5 s | 14.7 s | 27.8 and 49.5 s | — | — | 334 | 3383 in 53 hits | 326 + 322 + 324 + 199 | 0 | 7 / 1 | 1 |
| 19 | Fan Dragon | Fan Legend | 56.7 s | 14.4 s | 32.9 and 56.7 s | — | — | 171 | 4249 in 64 hits | 327 + 329 + 329 + 183 + 197 | 0 | 7 / 4 | 0 |
| 20 | Fan Legend | Fan Legend | 49.1 s | 14 s | 26.1 and 49.1 s | — | — | 343 | 3731 in 52 hits | 332 + 313 + 318 + 184 | 0 | 6 / 3 | 0 |

- **"Failed saves"** are Reflex saves on which he rolled a 1. "Other damage" is what those let through.
- **Duels 15, 16 and 17** ended with her unconscious and not dead. In 16 and 17 that was her second life. In 15 it was the first: her return from death needs a death, and until version 0.7.0 nobody attacked an unconscious duelist, so `DeadSeconds` (18) decided the duel. The table shows no death for her there. With the rule of today he would have had to win her second life too, as in the 19 others.
- **Test duels before the series, not counted:** 2 with [rules-dragon.json](rules-dragon.json) and 2 with earlier versions of the rules above; he won all 4. Two more were stopped to change her rules.

What it means is on [his page](../../legend-archer-fan-legend.md#what-was-seen-in-the-duels).

**His rules changed after this series.** It was fought with rules 5 to 9 of today's [rules-legend.json](rules-legend.json) and with Deadly Aim always on. Rules 1 to 4 came with the trial against Fan Lich.

### Fan Legend against Fan Lich

A trial of 6 duels in real time on 2026-12-25 between 22:56 and 23:07, which does not count for the ranking. **Fan Lich won all 6.** The planned series of 20 was not fought: the arrows miss, and no gear, buff or rule changes that ([why](../../legend-archer-fan-legend.md#against-fan-lich-tried-and-given-up)).

| # | Host | His rules | The Lich's rules | Winner | Length |
|---:|---|---|---|---|---:|
| 1 | Fan Legend | The five of the series, and Smite Evil | [All Feasts](rules-lich-dragon.json) | Fan Lich | 40.3 s |
| 2 | Fan Lich | The same | The same | Fan Lich | 45.2 s |
| 3 | Fan Legend | [All nine](rules-legend.json) | [All Feasts](rules-lich-dragon.json) | Fan Lich | 39.6 s |
| 4 | Fan Lich | The same | The same | Fan Lich | 45.2 s |
| 5 | Fan Legend | The same | [Better rules](rules-lich-better.json) | Fan Lich | 35.8 s |
| 6 | Fan Lich | The same | The same | Fan Lich | 52.9 s |

In duels 3 to 6 33 of 190 arrows hit, for 61 damage each. In 1 and 2, with Deadly Aim on, 4 of 75 did.

### Fan Trickster in the game

20 duels against Fan Dragon in real time on 2026-12-26 from 02:53, with version 0.7.0. His rules were [rules-trickster.json](rules-trickster.json), hers [rules-dragon-archer.json](rules-dragon-archer.json), the settings [duel-trickster.json](duel-trickster.json). The game ran in the background at about 80 frames a second.

| # | Host | Winner | Length | She dies at | His Last Stand | He dies at | His blows | Of them above 300 | Damage to him |
|---:|---|---|---:|---|---:|---|---:|---:|---:|
| 1 | Fan Trickster | Fan Dragon | 26.2 s | — | 14.1 s | 26.2 s | 2019 in 23 hits | 1 | 1161 |
| 2 | Fan Dragon | **Fan Trickster** | 55.4 s | 25.5 s, 55.4 s | 13.7 s | — | 5646 in 40 hits | 6 | 1136 |
| 3 | Fan Trickster | Fan Dragon | 35.1 s | 19.5 s | 10.8 s | 35.1 s | 2235 in 21 hits | 1 | 1777 |
| 4 | Fan Dragon | Fan Dragon | 51.8 s | 31.4 s | 13.7 s | 52.2 s | 4767 in 39 hits | 5 | 1275 |
| 5 | Fan Trickster | Fan Dragon | 48.3 s | 28.0 s | 13.6 s | 48.3 s | 5994 in 34 hits | 7 | 1240 |
| 6 | Fan Dragon | Fan Dragon | 25.9 s | — | 13.7 s | 25.9 s | 3121 in 23 hits | 3 | 1018 |
| 7 | Fan Trickster | Fan Dragon | 40.7 s | 23.1 s | 11.0 s | 40.7 s | 2707 in 22 hits | 2 | 1773 |
| 8 | Fan Dragon | Fan Dragon | 25.9 s | — | 13.7 s | 25.9 s | 4252 in 21 hits | 6 | 1019 |
| 9 | Fan Trickster | Fan Dragon | 25.8 s | — | 13.7 s | 25.8 s (unconscious) | 1944 in 22 hits | 1 | 996 |
| 10 | Fan Dragon | Fan Dragon | 48.6 s | 28.9 s | 13.7 s | 48.6 s | 4975 in 34 hits | 6 | 1250 |
| 11 | Fan Trickster | Fan Dragon | 40.4 s | 23.3 s | 10.9 s | 40.4 s | 3500 in 24 hits | 3 | 1575 |
| 12 | Fan Dragon | Fan Dragon | 25.9 s | — | 13.7 s | 28.0 s | 2366 in 23 hits | 1 | 1195 |
| 13 | Fan Trickster | Fan Dragon | 46.3 s | 26.6 s | 13.6 s | 46.3 s | 5890 in 31 hits | 7 | 1343 |
| 14 | Fan Dragon | Fan Dragon | 26.3 s | — | 13.8 s | 26.3 s | 3466 in 25 hits | 3 | 1010 |
| 15 | Fan Trickster | Fan Dragon | 45.6 s | 25.9 s | 13.7 s | 45.6 s (unconscious) | 3097 in 31 hits | 2 | 1226 |
| 16 | Fan Dragon | Fan Dragon | 34.1 s | 18.4 s | 10.1 s | 34.1 s | 2470 in 20 hits | 2 | 1771 |
| 17 | Fan Trickster | Fan Dragon | 25.7 s | — | 13.6 s | 25.7 s (unconscious) | 3805 in 22 hits | 5 | 995 |
| 18 | Fan Dragon | Fan Dragon | 52.0 s | 31.8 s | 13.8 s | 52.0 s | 4326 in 38 hits | 4 | 1369 |
| 19 | Fan Trickster | Fan Dragon | 23.2 s | — | 10.9 s | 23.2 s | 2906 in 19 hits | 3 | 1399 |
| 20 | Fan Dragon | Fan Dragon | 48.1 s | 27.9 s | 13.7 s | 48.1 s | 5234 in 35 hits | 6 | 1354 |

- **Median length 37.8 seconds.** 74 of his 547 hits did more than 300; those are the criticals that got through her fortification.
- **He won 0 as host and 1 as guest.**
- [summarize-trickster.js](summarize-trickster.js) makes this table from `duels.log`.

**Trials before the series.** They do not count for the ranking:

| Trials | Against | Duels | He won | He lost | Draw | Length |
|---|---|---:|---:|---:|---:|---|
| T1, T4, T11, T12 | Fan Lich | 8 | 0 | 8 | 0 | 18.1 to 18.5 s |
| T3, T6 to T9 | Fan Angel | 14 | 0 | 14 | 0 | 13.2 to 26.5 s |
| T2, T10, T13, T14 | Fan Dragon | 10 | 2 | 7 | 1 | 22.1 to 55.6 s |

- **T4** brought Ghost Touch against Incorporeal Form, **T6** the second Ring of Guiding Star, **T7** potions during Last Stand, **T8** and **T9** compared Spell Combat and the walk with Dimensional Hop, **T12** had the Hasting Expanse on. **T13** tried both sets of rules of Fan Dragon: with the ones against an archer she won twice, with the others once and once it was a draw.
- **T5,** two more duels lost against Fan Angel, is not counted: a second rest had taken 2 INT from him by Abyssal Corruption.
- **T10:** he won the second duel because she lay there unconscious and nobody attacked her. That led to [the change in version 0.7.0](#what-is-made-equal). In T14, the first trial with it, he won a duel in which she died twice.
- **A first series was stopped** after 3 duels, all won by Fan Dragon, to put that change in.

### Fan Axe against Fan Lich

20 trial duels in real time on 2026-12-26 from 06:05, with version 0.7.0. All in the Ivory Blood Arena, the round arena the owner asked for. His rules are [rules-axe.json](rules-axe.json); Fan Lich had [rules-lich-better.json](rules-lich-better.json) or, with nothing but Feasts of Blood at the start, [rules-lich-dragon.json](rules-lich-dragon.json). The settings are in [duel-axe-lich.json](duel-axe-lich.json).

| # | His rules; rules of Fan Lich | Host | Winner | Length | His hits, first 7 s / all | Fan Lich silenced at | Fan Lich back from 0 HP | Fan Lich Last Stand | His Last Stand | Heals his / of Fan Lich |
|---:|---|---|---|---:|---:|---|---|---:|---:|---:|
| 1 | First rules; better rules | Fan Axe | Fan Lich | 27.5 s | 4 / 30 | — | 11 s | 14.9 s | 9.6 s | 3 / 2 |
| 2 | First rules; better rules | Fan Lich | **Fan Axe** | 24.8 s | 4 / 29 | 5 s | 8.3 s | 12.2 s | — | 0 / 0 |
| 3 | First rules; all Feasts | Fan Axe | Fan Lich | 21.1 s | 5 / 23 | 8.6 s | 11.3 s | 10.8 s | 6 s | 3 / 0 |
| 4 | First rules; all Feasts | Fan Lich | **Fan Axe** | 29.8 s | 4 / 36 | 3.2, 21.5, 23.8 s | 9.7 s | 9.1 s | 15.3 s | 2 / 1 |
| 5 | Accuracy first; better rules | Fan Axe | **Fan Axe** | 22.5 s | 8 / 30 | 1.6 s | 4.9 s | 9.9 s | 21.2 s | 2 / 0 |
| 6 | Accuracy first; better rules | Fan Lich | **Fan Axe** | 24.7 s | 8 / 32 | 15.3 s | 5.2 s | 12.6 s | 7.4 s | 3 / 0 |
| 7 | Accuracy first; better rules | Fan Axe | Fan Lich | 21.8 s | 8 / 28 | — | 4.9 s | 17.5 s | 9.5 s | 3 / 1 |
| 8 | Accuracy first; better rules | Fan Lich | **Fan Axe** | 25.5 s | 8 / 34 | 16.3 s | 9.8 s | 13.2 s | 7.4 s | 3 / 0 |
| 9 | Accuracy first; all Feasts | Fan Axe | **Fan Axe** | 26.2 s | 8 / 36 | 2.2, 17.9 s | 6 s | 14.1 s | 8.6 s | 4 / 0 |
| 10 | Accuracy first; all Feasts | Fan Lich | **Fan Axe** | 18.0 s | 9 / 26 | 15.8 s | 9.1 s | 5.4 s | 5.9 s | 2 / 0 |
| 11 | Accuracy first; all Feasts | Fan Axe | **Fan Axe** | 18.5 s | 7 / 23 | 3.3 s | 8.1 s | 6 s | — | 0 / 0 |
| 12 | Accuracy first; all Feasts | Fan Lich | **Fan Axe** | 18.2 s | 9 / 24 | 3.2, 10.1 s | 5.9 s | 5.3 s | 9.5 s | 1 / 0 |
| 13 | Accuracy first, 11 throws; better rules | Fan Axe | Fan Lich | 23.2 s | 4 / 26 | — | 10.6 s | 16.6 s | 8.9 s | 2 / 1 |
| 14 | Accuracy first, 11 throws; better rules | Fan Lich | Fan Lich | 20.1 s | 10 / 32 | 13.3 s | 5 s | 11.6 s | 7.4 s | 2 / 1 |
| 15 | Accuracy first, 11 throws; better rules | Fan Axe | Fan Lich | 21.5 s | 9 / 28 | — | 5 s | 13.7 s | 8.9 s | 3 / 1 |
| 16 | Accuracy first, 11 throws; better rules | Fan Lich | Fan Lich | 20.5 s | 9 / 27 | — | 5 s | 12.2 s | 7.4 s | 2 / 2 |
| 17 | Accuracy first, 11 throws; all Feasts | Fan Axe | **Fan Axe** | 18.3 s | 8 / 26 | — | 10.7 s | 5.7 s | 6 s | 4 / 0 |
| 18 | Accuracy first, 11 throws; all Feasts | Fan Lich | **Fan Axe** | 17.8 s | 9 / 28 | — | 9.3 s | 5.7 s | 6 s | 2 / 0 |
| 19 | Accuracy first, 11 throws; all Feasts | Fan Axe | Fan Lich | 18.5 s | 8 / 27 | — | 5.7 s | 15.6 s | 6 s | 2 / 0 |
| 20 | Accuracy first, 11 throws; all Feasts | Fan Lich | **Fan Axe** | 17.6 s | 10 / 25 | — | 5.7 s | 5.1 s | 6 s | 2 / 0 |

- **Duels 1 to 4 had a first version of his rules.** Greater Bane took his first swift action, and he hit 4 to 5 times in the first 7 seconds. From duel 5 on Arcane Accuracy comes first, and he usually hits 8 to 10 times.
- **In duels 1 to 12 he wore a second Ring of Guiding Star instead of the Hasting Expanse by mistake:** 10 throws a round instead of 11, initiative 72 instead of 68. From duel 13 on he has the gear of his ready save.
- **A second run of the order `equip` did that:** it puts on the second copy of a ring that lies in the pack. In [gear-axe.json](gear-axe.json) the Expanse now comes last. The line `equip: pack` in the log shows what is left over.
- **In 11 of the 20 duels Fan Lich was silenced at least once,** and Fan Axe won 9 of those; without a silence 3 of 9.
- **A duel before these,** in the camp of Threshold, was stopped after he had killed Fan Lich. It is not in the table.
- [summarize-axe.js](summarize-axe.js) makes this table from `duels.log`.

### Dropped duels

These are the dropped duels in real time; those in turns are [above](#in-turns). The first series was published here on 2026-12-24 at 18:47. An audit within the hour found that it rested on a fault. The duels below do not count. They are listed because they show how much depends on the rules: **with a silence that comes half a second late, or without Deadly Magic, the Angel wins.**

| Begun on 2026-12-24 at | Duels | Lich | Draws | Angel | Why they do not count |
|---|---:|---:|---:|---:|---|
| 17:11 to 18:12, first tests | 36 | 12 | 0 | 24 | The game let the fallen get up again after 9 seconds, and both sides still had their rules against monsters or a first draft of the better ones |
| 18:13, the series published first | 20 | 17 | 3 | 0 | Nobody walked. A spell that waits for its turn keeps the character on the spot, and she had no rule to walk away from his Feasts, which reach 13.7 m |
| 19:40 to 21:04, six pilots | 42 | 16 | 1 | 25 | She walked away now, and he had no answer yet: standard casts kept him on the spot, his silence ended before his next free spell, and nothing of Deadly Magic was left for her second life. The first pilots also had a camp and walls in the way |
| 21:11 | 2 | 2 | 0 | 0 | She died with four of her six potions in the pack |
| 21:16 | 20 | 12 | 2 | 6 | In 10 of 20 the silence of round 2 did not come: the quick spell was ordered before the swift action was back, or in the moment in which Deadly Magic went off |
| 21:47 | 20 | 12 | 6 | 2 | In her second life his standard action was idle as long as Deadly Magic was on. His damage was enough only at 54 seconds, and that is when a last silence of one round ends |
| 22:42 to 01:02 in the night, eight tests | 22 | 16 | 2 | 4 | Ways to use that action, tried one after the other: Feasts that a walking Angel left behind, a Negative Eruption that silenced him too, two casts at herself that Razmir's Mask turned back, casts that used up his free spell. In one he ran into a hollow of the terrain and died there. The last four had the final rules; he won them all |

Between two series only rules, the arena and the [equal treatment](#what-is-made-equal) were corrected, never a score, a feat or a piece of gear. Before the last one a small model of Wrath Tactics, fitted to the logs of the duels, played both sets of rules many thousand times. It found spells that come too early or too late and charges of rods spent for nothing, and it chose what is best for each side against the other one: for her when to walk and when to drink, for him the order of his spells. It flatters him: with the rules of 21:47 it has him ahead in 86% of its duels, where the game gave 60%. With the final rules it says 97 to 100%, and the game gave 95%. His rules were corrected more often than hers, because the tests showed more faults in them, and they were tuned against exactly her rules.

## The better rules

The rules in the game were written for fights against monsters, and both sides threw actions away with them. For the duels in real time both got a changed copy, in memory only. The rules in the game stay as they are.

| Side | Change | Why |
|---|---|---|
| Fan Angel | In her first life she stays where she is. In the second one she walks away while she is silenced | He follows as fast as she walks and casts quick spells on the way, so in the first life the walk only took her to the edge of the map. With room behind her in the second life, his slower spells can miss her |
| Fan Angel | No Storm of Justice while his Last Stand runs; as soon as it is spent, Storm first and heal second: the free one, the quick one, then the standard one | He cannot die for those 12 seconds. After them one or two Storms end the fight, and a heal would use up the free spell of Razmir's Mask |
| Fan Angel | No Sun Form, Bolt of Justice or Sun Form ray against him; a new Phoenix Gift only when he is beyond 20 m or in Last Stand | They cost the free spell, or his mask turns them back at her |
| Fan Angel | She keeps all six Potions of Heal for her second life. There she drinks from 322 HP down, as fast as she can, from the pack too | In the first life they change nothing: she dies when her Last Stand ends, with 1 HP or with 250. In the second one his spells come so fast that a potion saved for later is still in the pack when she dies. The rule in the game finds only the potion in the quick slot |
| Fan Angel | Back from death she cannot act for 6 seconds: she gives the order for her first spell in the last half second of them | A Storm goes where he stood when it was ordered |
| Fan Lich | He goes after her from the first second on, and casts only quick spells while she runs | A standard cast keeps him on the spot for about 2 seconds, and she would be 16 m away |
| Fan Lich | Deadly Magic on just before he casts, off as soon as her silence outlasts her Last Stand. In her second life it goes on only in the moment she can be hit | It lasts 5 rounds a day: two until the heal, one in her Last Stand, two are left for her second life |
| Fan Lich | The quick spell of a round 0.5 to 1.5 seconds after the free one, not with it | A silence lasts 1 to 3 rounds and the last roll counts. If it lasts only one, it must not end before his next free spell |
| Fan Lich | Fixed times for the quick spells, at least 6 seconds apart | The Greater Quicken Rod does nothing while the swift action is not back. Wrath Tactics casts the spell without it then, and a Feast with metamagic takes 5.6 seconds |
| Fan Lich | Slow instead of Feast of Blood while her Last Stand runs, Sunburst beyond 10 m, both without a rod | She cannot die then, and both silence just as well. Draven's Hat makes every Slow a swift action without a charge, and Sunburst reaches 16.7 m |
| Fan Lich | Restore Undead only after his Last Stand, and while she is silenced | During Last Stand he cannot die, and her next Storm would take the HP away again |
| Fan Lich | No Grandmaster's Rod for a small rest of HP, up to 130: the 72 after his first Feast, the 1 at the end of her Last Stand. In her second life all slots of level 7 go into Feasts | The two rods have 6 charges a day, and each one is worth 100 to 180 damage in her second life, where he needs everything he has left. A rod stays on after a spell, so a rule of its own switches it off first |
| Fan Lich | Draven's Hat only for the first quick Feast of her second life, together with the Grandmaster's Rod. For the quick Feasts before and after it, a Greater Quicken Rod is switched on first | The hat works together with the Grandmaster's Rod, a Greater Quicken Rod replaces it: 322 damage instead of 214. A rule that names a rod takes the hat first, and it waits for the standard action if it has to change the rod |
| Fan Lich | In her first life a standard Feast after the quick one | Then the free Feast of second 12 brings her to Last Stand in every duel. Without it, that took one more quick Feast in half of them |
| Fan Lich | In her second life he uses his standard action too: a Negative Eruption if she is beyond 10 m, a Feast of Blood if she is nearer. Before the second one he stops following her for a moment, and the distance shows whether she walks | While Deadly Magic was on, his standard action used to be idle, and 6 of 20 duels ended in a draw. Negative Eruption reaches 9 m around the place where she stood when he began, a Feast only 6 m, and she walks out of that. From less than about 11 m the Negative Eruption would silence him too. All spells are aimed at the ground, because Razmir's Mask turns back every spell aimed at her |
| Fan Lich | A mark for himself: if his free spell is back 10 seconds after her return, he switches off "accept Inspired Rage", which does nothing without a Skald in the party. Then the second quick spell and the standard cast after it come earlier | His free spell comes back with the round of the fight, 11.5 seconds after her return, or 10 if she lived one spell longer in her first life, and no condition of Wrath Tactics shows which. The first spell after that is the free one, whatever it is: a standard cast begun too late takes the place of a Feast with 322 damage |
| Fan Lich | While she comes back from death he goes more than 20 m away, in two parts, and returns when she can be hit | Next to her he would be hit by her first Storm, which kills him. In one go he ran into a hollow of the terrain 16.6 m from her, and died there |

### Rules against several bodies

**Generators of 2026-12-28:** [make-caster-rules.js](make-caster-rules.js) writes the rules for six casters against every opponent, [add-raise-clones.js](add-raise-clones.js) adds the scroll for a dead clone to a Swarm's rules, [make-angel-group-rules.js](make-angel-group-rules.js) and [add-lich-fallback.js](add-lich-fallback.js) tell the Angel and the Lich what to do when their best spells are used up. Until then both stood still in a long fight.

For the [trial against Fan Swarm](#fan-swarm-against-fan-lich) both sides got rules of their own, again in memory only.

| Side | Rules |
|---|---|
| Fan Swarm, each of the six bodies | Arcane Accuracy whenever the swift action is free, and full attacks on the nearest enemy. The bodies begin in a [half circle](../../swarm-sword-saint.md#where-the-bodies-stand) and hit him from there without a step |
| Fan Lich | No Deadly Magic: weapons need no voice. Every free, swift and standard action is a Feast of Blood at the nearest body that is not in Last Stand, with Grandmaster's Rod or Greater Quicken Rod. Restore Undead below 50% HP. Negative Eruption when the slots for Feasts are used up. While all bodies are in Last Stand he heals, or casts a Feast for the temporary HP |

## Turn-based mode

`"TurnBased": true` in `duel.json` lets the two fight in the game's own turn-based mode. Only the duel is turn-based: the setting of the game is not touched, and after the last duel everything is in real time again. `"Speed": 3` shows it 3 times as fast, which changes nothing else, because turns know only actions and metres.

**Wrath Tactics cannot play turns.** Its clock is the time of the game, and that stands still during a turn. So each side has a plan in the mod itself ([Turns.cs](Turns.cs)), which is asked for the next action whenever the last one has taken effect. The code that walks, aims and casts is the same for both, and the ground comes from the game's own map of squares ([Ground.cs](Ground.cs)). A plan uses what a player can see as well: HP, buffs with the time they have left, charges and distances.

### What is different in turns

| | In real time | In turns |
|---|---|---|
| Who is first | Her initiative is 45 and his 25, so she acts at second 1 and he at second 6 | The same: she always has the first turn |
| Spells | One free (Razmir's Mask), one quick and one standard every 6 seconds, and he follows her while he casts quick ones | One turn has a free spell, a swift action, and either a standard action and one move or two moves. Whoever walks more than 24 m has no standard spell left |
| Distance | Nobody gets away: both walk 8.1 m/s | In her turn she runs up to 49 m and jumps 9 m more with the Cloak of Morta, while he stands still. How many spells he has in his next turn depends on that: three up to about 43 m, two up to 67 m, one with a Dimension Door before it, or none |
| Silence of 1 to 3 rounds | Half a second too late is enough for a Storm of Justice | It counts her turns: a roll of 2 takes two turns from her |
| Deadly Magic, 5 rounds a day | Every 6 seconds cost one, used or not | Only a turn in which it is switched on costs one, however many spells he casts in it |
| Potions of Heal | Wrath Tactics drank from the pack without any action, as fast as it could. The game itself forbids that in a fight, so **the real-time duels helped her here, and he still won 19 of 20** | From the belt, as a move action or as the free spell |

### The plans

| Side | Plan |
|---|---|
| Fan Angel | First turn: Storm of Justice with the Grandmaster's Rod as the free spell, a second one with the Greater Quicken Rod. They use up Your Phylactery and start his Last Stand, so that he can be killed two turns later. Then she runs |
| Fan Angel | While she is silenced or he cannot die, she goes to the place at which he can cast the fewest spells in his next turn, round corners and across gaps, with the Cloak of Morta as the last step. She avoids dead ends. If he can cast three spells wherever she goes, she drinks instead |
| Fan Angel | The free action is a Potion of Heal, except while her Last Stand lasts beyond his next turn: he would take the HP away again |
| Fan Angel | As soon as she can cast and he can die: Storms, all that the turn allows, walking into reach if that is needed. If he is out of reach: a new Phoenix Gift, a Heal, and a place out of his reach but as near as that allows |
| Fan Angel | Back from death she calls the Sword of Heaven again. It works while she is silenced and brings Haste back |
| Fan Angel | When his Deadly Magic is used up and she can cast, she goes after him, but no nearer than to where he could bring her down in his next turn: that takes him three spells while she has a Phoenix Gift, two without it |
| Fan Lich | He walks into reach and casts under Deadly Magic until the silence is long enough. A small calculation over the turns to come weighs his rounds of Deadly Magic against the length of the silence |
| Fan Lich | **He does not kill her as soon as he can.** She comes back 6 seconds after her death with full HP and can act 6 seconds later. Only a silence of 3 rounds, cast in the turn in which she dies, lasts until then. So he keeps her silenced and nearly dead, rolls again every turn with Slow, which costs no rod, and kills her when the 3 comes or his rounds run low |
| Fan Lich | Feasts of Blood are aimed at the ground next to her, because Razmir's Mask turns back every spell aimed at her. Draven's Hat goes with the Grandmaster's Rod into the quick Feast that needs it most |
| Fan Lich | While her Last Stand lasts he heals with Restore Undead and comes as near as he can, with a Dimension Door if the way is long |
| Fan Lich | If she can cast in her next turn, he leaves the reach of her Storms, but stays near enough to silence her in the turn after |
| Fan Lich | When his Deadly Magic is used up and she can cast, he only keeps away. He looks 3 turns ahead for dead ends and spends a Dimension Door only where a walk does not do. He attacks when the three spells of this turn bring her down, through a new Phoenix Gift if need be |

### Two rules of these duels

The game was not made for two characters who run from each other, so the mod sets two rules, the same for both:

- **Hiding does not end the fight.** The game ends a fight when the two have not seen each other for 9 seconds, and then every buff of the fight and the order of turns would begin anew.
- **A teleport goes where the caster himself can see.** The game asks what the player's party sees, and the guest would depend on the eyes of the host.

Summons were used by neither side, in turns or in real time.

## Fights against monsters

Since version 0.5.0 the mod also tests the rules a character uses in normal play. The word `hunts` in `order.txt` starts it: side A meets each group listed under `Hunts` in `duel.json`, and the log says how the fight went. [Fan Dragon's](../../gold-dragon-oracle-fan-dragon.md#automatic-rules) rules against monsters were made this way on 2026-12-25.

- **How a fight begins.** The mod loads the save with the buffs up, empties the arena and puts the monsters side by side on an arc 12 m in front of her. She walks up until one side notices the other. From there on the rules of Wrath Tactics play her and the game's own AI plays the monsters.
- **Nothing is made equal here:** the monsters have the strength of Unfair, their buffs and their spells. The monsters come from the game itself; the strongest have a challenge rating of 31.
- **Every group meets a fresh character,** except "six groups in a row": there she fights six groups one after the other, 8 seconds apart, with no rest and no new buffs.
- **A whole party can fight** since version 0.16.0: everybody who is in the save takes part, the file with the rules may hold the rules of all of them, and the log says for each what he dealt, took and cast. `"Alone": true` leaves the companions out. A fight of a party counts as lost only when nobody has stood for 6 seconds.
- **Other gear or another weapon set for one group:** `Put` and `WeaponSet`, as in a duel. The file with the rules also says how often Wrath Tactics thinks (`TickIntervalSeconds`); in a duel that is 0.5 seconds for both sides.
- **If she falls,** the mod keeps the game from ending, so that her return from death can be seen. The log says when the game would have been lost without the mod.

**The final rules, 2026-12-25, 19:09 to 19:26:** 21 fights with 17 different set-ups, all won, and she never fell. In two of the four fights against the Memitims she went down to 1 HP, which is her Last Stand. The HP of the enemies are the ones before their buffs: a Memitim with 954 has 1,638 in the fight.

| Group | Enemies | Won after | Her lowest HP | Damage she took | Damage she dealt | She cast |
|---|---|---:|---:|---:|---:|---|
| Memitim | 2 × CR 27, 954 HP | 17.2 s | 1 | 1884 | 3513 | Dragon Might 2, Dragon Wrath 2, Breath 3 |
| Memitim | 2 × CR 27, 954 HP | 8.8 s | 369 | 278 | 3509 | Dragon Might 1, Dragon Wrath 1, Breath 2 |
| Memitim | 2 × CR 27, 954 HP | 17.3 s | 1 | 2300 | 3934 | Dragon Might 1, Dragon Wrath 2, Breath 3 |
| Memitim | 2 × CR 27, 954 HP | 9.3 s | 297 | 350 | 3487 | Dragon Might 1, Dragon Wrath 2, Breath 2, Heal 1 |
| Painajai and Mythic Vrock | 1 × CR 26, 662 HP; 1 × CR 28, 1117 HP | 20.6 s | 601 | 46 | 2381 | Dragon Might 1, Dragon Wrath 2, Breath 4 |
| Painajai and Mythic Vrock | 1 × CR 26, 662 HP; 1 × CR 28, 1117 HP | 14.6 s | 533 | 116 | 1954 | Dragon Might 1, Dragon Wrath 2, Breath 3 |
| six groups in a row, group 1 | 3 × CR 23, 647 HP | 3.3 s | 613 | 34 | 4341 | Dragon Storm 1, Breath 1, Sunburst 1 |
| six groups in a row, group 2 | 1 × CR 23, 500 HP; 2 × CR 23, 530 HP; 1 × CR 23, 506 HP | 7.7 s | 616 | 0 | 3615 | Dragon Storm 1, Breath 2 |
| six groups in a row, group 3 | 1 × CR 28, 1531 HP; 2 × CR 27, 637 HP; 1 × CR 17, 816 HP | 8.7 s | 616 | 0 | 4403 | Dragon Might 1, Dragon Wrath 1, Fire Storm 1, Breath 2 |
| six groups in a row, group 4 | 2 × CR 25, 680 HP; 2 × CR 24, 640 HP | 3.0 s | 616 | 0 | 4399 | Dragon Might 1, Dragon Wrath 1, Breath 1 |
| six groups in a row, group 5 | 2 × CR 26, 553 HP | 8.0 s | 584 | 32 | 1374 | Breath 2 |
| six groups in a row, group 6 | 1 × CR 30, 1060 HP | 20.2 s | 86 | 468 | 1807 | Dragon Might 1, Breath 4 |
| skeletons | 3 × CR 23, 647 HP | 8.6 s | 541 | 106 | 3117 | Dragon Storm 1, Breath 2, Sunburst 1 |
| undead casters | 2 × CR 25, 680 HP; 2 × CR 24, 640 HP | 2.9 s | 616 | 0 | 4154 | Dragon Storm 1, Breath 1 |
| Vavakia group | 1 × CR 28, 1531 HP; 2 × CR 27, 637 HP; 1 × CR 17, 816 HP | 8.0 s | 616 | 0 | 4324 | Dragon Might 1, Dragon Storm 1, Dragon Wrath 1, Breath 2 |
| Raveneers | 2 × CR 31, 1041 HP | 3.3 s | 616 | 0 | 4051 | Dragon Might 1, Dragon Storm 1, Breath 1 |
| Balor | 1 × CR 30, 1060 HP | 2.6 s | 616 | 0 | 1432 | Dragon Might 1, Dragon Wrath 1, Breath 1 |
| Kolyaruts | 2 × CR 26, 553 HP | 2.6 s | 616 | 0 | 1461 | Dragon Storm 1, Breath 1 |
| Axiomites | 1 × CR 23, 500 HP; 2 × CR 23, 530 HP; 1 × CR 23, 506 HP | 2.8 s | 616 | 0 | 2952 | Dragon Storm 1, Breath 1 |
| shadow demons | 3 × CR 26, 565 HP | 2.9 s | 616 | 0 | 2202 | Dragon Storm 1, Breath 1 |
| golems | 2 × CR 23, 693 HP | 1.0 s | 616 | 0 | 1560 | Dragon Storm 1 |
| Devastator | 1 × CR 29, 663 HP | 4.6 s | 616 | 0 | 1650 | Dragon Wrath 2, Breath 1 |
| Nightcrawler | 1 × CR 27, 1079 HP | 3.1 s | 616 | 14 | 1939 | Dragon Might 1, Dragon Wrath 1, Breath 1 |
| adventurers | 1 × CR 20, 396 HP; 1 × CR 20, 376 HP; 1 × CR 20, 416 HP; 1 × CR 20, 336 HP; 1 × CR 20, 356 HP; 1 × CR 20, 256 HP | 8.6 s | 616 | 0 | 3821 | Dragon Storm 1, Fire Storm 1, Breath 2 |
| crowd | 5 × CR 16, 421 HP; 4 × CR 18, 379 HP | 2.8 s | 616 | 0 | 6940 | Dragon Storm 1, Breath 1 |
| archers far | 2 × CR 27, 734 HP; 2 × CR 22, 530 HP | 3.5 s | 616 | 0 | 4763 | Dragon Might 1, Dragon Wrath 1, Breath 1 |

What the fights showed, and what became of it in the rules:

- **After a return from death the free spell of the mask is missing for about 3 seconds.** The rules took it for spent, ordered Dragon Might and lost the free spell with it, so Dragon Pride did not come. In a test in which she had to die first (`guard`) that cost her the fight against 2 Kolyaruts. The rule "Just back from death" waits for it now; with it she won all 4 such fights, 2 against a Balor and 2 against the Kolyaruts. It was added after the fights of the table; it can only fire after a death, and nobody died in them.
- **The game's own AI has to be off.** `Manual_63` still had it on. The game then ordered weapon attacks between the spells and ran her into melee. The order `aioff` made the ready save with it switched off.
- **A breath aimed at a point in front of an enemy who stands beside her goes backwards** and hits nobody; aimed at an enemy in a cloud, she walks up to him first. So there are two rules for the breath, one for each case.
- **Dragon Storm is for groups.** Whoever passes the Reflex save takes half, and with Evasion nothing. Against two Memitims (Reflex 43 and 46, Ring of Evasion) both Storms of the day did nothing at all.
- **Dragon Wrath is the spell against bosses:** 3 rays at every enemy within 9 m, no save, no spell resistance. Measured: 300 damage a ray, 450 with Dragon Might, 900 to 1,350 if all three hit. Each ray needs a ranged touch attack. It was not in the rules before, nor in the calculations of the duels.
- **Fire Storm and Sunburst rarely get through** to enemies with spell resistance 39 to 42, because she has caster level 20 and nothing on top. They are cast only from a chance of 40% up, or when she is in need.
- **Heal and Dragon Might compete for the swift action.** With the rod rule as it was, Wrath Tactics cast the Heal as a standard action after a Dragon Might, and in two fights against the Memitims the breath came 6 seconds late.
- **No Heal while her Last Stand runs.** She cannot die for those 12 seconds, so every action goes into damage. Heals at that time were lost: the next hits took her back to 1 HP.
- **A summoned dragon does not help.** Summon Dragon III as the first spell was tried once: the archer went on shooting at her, the dragon did no damage, and Dragon Wrath came 18 seconds later.
- **Dragon Pride lasts for one hard fight.** It takes 10 hits, and an archer uses it up in about 6 seconds. After that an arrow of the Memitim deals about 200 instead of 68. Press Normal Buffs again before the next hard fight.

`node make-dragon-monster-rules.js <file>` writes the rules, `node summarize-hunts.js duels.log` prints the table. In `duel.json` a group is a list of blueprint ids:

```
"Hunts": [ { "Name": "Balor", "Rules": "rules-dragon-monsters.json", "Waves": [ [ "c33d66055f934b66b60e3a4d61757baa" ] ], "Distance": 12, "MaxSeconds": 180 } ]
```

### Fan Ghost and his party

Tried on 2026-12-29, 200 hunts alone and with companions. The results are on [his page](../../fan-ghost-pve.md) and on [the page of the party](../../fan-ghost-party.md).

| File | What it is |
|---|---|
| [make-ghost-monster-rules.js](make-ghost-monster-rules.js) | Writes the 43 rules of Fan Ghost alone: `node make-ghost-monster-rules.js <file> <his unit id>` |
| [make-ghost-party-rules.js](make-ghost-party-rules.js) | Writes the rules of all six in one file: `node make-ghost-party-rules.js <file> <his unit id>`. The result is [wrath-tactics-fan-ghost-pve.json](../wrath-tactics-fan-ghost-pve.json) |
| [build-wenduag.json](build-wenduag.json), [build-arueshalae.json](build-arueshalae.json), [build-lann.json](build-lann.json), [build-seelah.json](build-seelah.json), [build-ember.json](build-ember.json) | The plans of the five companions. Copied to `build.json`, one after the other, for the order `respec` |
| [gear-ghost-party.json](gear-ghost-party.json) | What the five wear and prepare, for the order `equip` |
| [monsters-2026-12-29.csv](monsters-2026-12-29.csv) | The 397 monsters measured with `scan` on Unfair: HP, AC, saves, spell resistance, initiative, best attack bonus, and the number that demoralizes them. Without the buffs they cast in a fight |

### Fan Dragon breathes and runs

Asked by the owner on 2026-12-26: can she beat Fan Legend if she does not stand still? The idea: breathe, run out of the 15 m of his bow while he burns, come back when the breath is ready. Her rules: [rules-dragon-kite.json](rules-dragon-kite.json), made by `make-dragon-kite-rules.js`; his: [rules-legend.json](rules-legend.json). Trials, not a series. **She lost every duel that ended by the rules.**

| Trial | Where | Result |
|---|---|---|
| Camp | The Threshold, up to 45 m away | 2 lost, after 55.5 and 80.9 seconds; a third was stopped at 42 seconds with 1 of her 616 HP and 718 of his 819 |
| Ring | The same place, not further than 20 m from the middle | 1 lost, after 66.0 seconds |
| Round arena | Ivory Blood Arena, walls 12 to 17 m from the middle | 4 lost, after 65.9, 67.2, 64.6 and 51.5 seconds |

- **The round arena is too small to run from a bow that reaches 15 m,** so its 4 duels alone say little. The 2 in the open camp say the same, and standing still lost 20 of 20 ([series](#fan-legend-against-fan-dragon)).
- **Running costs her breaths.** Nothing but the burning hurts him, and he heals more while she is away than one burning takes.
- Earlier trials of the same day had faults of the mod and do not count: she ran into corners, and out of sight the game forgot the enemy and ended the fight. Version 0.8.0 mends both.

## What is made equal

The game treats an enemy differently from a character of the player. For the two duelists the mod switches these differences off:

| Difference | In the duel |
|---|---|
| Unfair: enemies hurt the player more, in HP and in ability scores | Normal damage in both directions |
| Unfair: +4 on the DC of an enemy's spells | None |
| Enemies see 8.5 m, the player 11.7 m | 11.7 m for both |
| The game's own Artificial Intelligence plays enemies | Off; only the rules of Wrath Tactics, or in turns the plans |
| An enemy is not his own ally, so Restore Undead does not heal him | The guest counts as his own ally |
| Outside a fight only the auras of the player's party work, so the guest rolled a lower initiative than on the character sheet | The auras of the guest work too: both roll with their full number |
| Rods: the game switches the oldest one off, by a clock that differs between two saves | The clock of the guest is reset |
| Buffs and tiredness carry the time of the other game | Moved to the time of the host's game |
| The free spell of Razmir's Mask comes back at a moment that depends on the save | The duel starts when both have it |
| The game ends when the player's only character falls | It goes on, so that Final Revelation can bring her back |
| Nine seconds after a fight the game lets every fallen character get up again | Off for both: only a return by an own ability counts |
| When the player's only character falls, the fog of war closes over both and they stand still for a moment | Neither of the two is ever in the fog |
| After a fight the game sends enemies back to where they stood when it began | The guest stays where he is, like the host |
| Wrath Tactics reads the rules again at once when a command of the player's party ends, but not for an enemy | At once for both |
| Two orders at the same moment: in real time the game and Wrath Tactics carry them out in the order of a list that has nothing to do with the builds | The order of turn-based mode: the higher initiative of this fight first, then the bonus, then Dexterity |
| Since 0.3.0: Arcane Weapon Enhancement and other enhancements with a duration end by the clock of the other game | Moved to the time of the host's game |
| Since 0.3.0: an item that helps "party members", such as the Ring of Guiding Star, helps the player's party, whoever wears it | It helps the team of the one who wears it |
| Since 0.10.0: a spell that asks whether its target is in the party, such as Second Breath and Heroes Never Surrender, filled up nothing for the guest: his songs ended after the first rounds | The team of the caster counts |
| Since 0.11.6: the clones and pets of a guest came without the Accord of Balance: 20 HP and 3 points of initiative less for each body. It touched the guest duels of Fan Swarm Five before 04:25 on 2026-12-27 (3 against Fan Lich, 2 against Fan Angel, 2 against Fan Dragon) and those of the old Fan Swarm | Every body of the guest gets it |
| Since 0.11.1: the Accord of Balance (+2 on all six scores) is not stored in a save; the game gives it again on loading. Fan Aeon, Fan Devil and Fan Azata, whose saves have it, came in as guests without it: 20 HP and 3 points of initiative less. Their 24 guest duels before 2026-12-27 01:08 had this handicap | The guest gets it when the host has it |
| Since 0.11.4: a Swarm in Swarm Feast eats whom it kills. The body leaves the game at once and the gear falls to the ground. The game spares the player's own characters, so only a guest could be eaten. An Enlightened Philosopher (Fan Angel, Fan Dragon, Fan Bow Dragon) was then alive with full HP, but no longer in the arena, and nobody moved any more | Neither duelist is eaten: both are players' characters. Whoever returns from death returns |
| Since 0.11.14: the time to raise a main body ran out 3 seconds after the enemy's **main character** was down. In the game the combat ends 3 seconds after the **last** enemy is down, so companions of a dead Lich still leave time | Counted from the last enemy; the 12 seconds after the death of the own main body stay |
| Since 0.11.13: the clones of a guest had no potions or scrolls: only the main body brought the usable items of the pack, and in the game the whole party shares one pack | Clones and pets of the guest use the pack of the main body |
| Since 0.11.11: **everybody sees only 11.7 m far, and with all six bodies 14.5 m away (0.11.8 to 0.11.10) nobody opened the fight.** One side joined first, or Swarm Feast hurt the other side for 6 seconds before anybody could act. All duels of Fan Swarm Five from 04:29 to 04:42 on 2026-12-27 are void | One clone stands 11 m away, everybody else 14.5 m: both sides see each other in the first moment, and the initiative decides as usual. The log says "UNFAIR START" if only one side is in combat |
| Since 0.11.9: **the rules of a single opponent look for any enemy that fits, so against several bodies they change the target all the time.** Fan Bow Dragon walked from one far body to the next (rule "walk into reach": nearest enemy farther than close range) and never came to her breath or her bow: 1 or 2 arrows a fight. Her 4 lost duels against Fan Swarm Five of 04:21 to 04:26 on 2026-12-27 do not count. Rules that ask for a dead enemy or a dead friend have another gap: "Is dead" of Wrath Tactics is false for everybody who is finally dead, on Unfair every dead character; ask for HP of 0% or less instead | Everybody has one target at a time: the main body. In its Last Stand with 1 HP left it is the nearest other body; as soon as the main body heals itself, and for the last 6 seconds of the Last Stand, it is the main body again (since 0.11.10). While nobody can aim at it, the nearest other body. Since 0.11.12 also for rules that ask for the lowest AC or the lowest HP, as the companions' rules do. Rules that count enemies still count all |
| Since 0.11.8: a side with several bodies had lost only when all of them were down. The game itself is lost with the main character | The main body decides ([rule](../../duel-rules-and-mechanics.md#duel-rules)). The log says "without the main body" when clones still stood. The bodies start 14.5 m away, the main body at one end of the half circle. Guests may raise their dead, as the host's party can |
| Since 0.11.7: nothing told whether the game itself would have ended | The log says "GAME RULE: the host has lost" with the game's reason |
| Since 0.11.5: the half circle had six places. Fan Swarm Five also has a horse, so his 5th clone stood on the same spot as the main body in the first 7 duels (6 against Fan Lich, 1 series against Fan Angel) and was hit together with him | A 7th place, for the animal |
| Since 0.3.0: the size of a Swarm is read from the player's main character, so a guest would have size 0 | Its own size counts |
| Since 0.3.0: auras such as Swarm Feast reach the enemy before both are in place | They begin with the fight |
| Since 0.3.0: Wrath Tactics uses the settings of the host's playthrough | Both sides are asked every 0.5 seconds, and rules for everybody are left out |
| Since 0.7.0: Wrath Tactics sees only units above 0 HP. Monsters die there, a character may only be unconscious, and then nobody attacked any more | A duelist below 0 HP is attacked until dead. One who is still awake there, by Ferocity, goes on by the rules |
| Since 0.8.0: whoever runs away ("Move away from target") takes the straight line and ends in a corner | Runs to where there is most room |
| Since 0.11.19: a rule with the Grandmaster's Rod takes only the rod with 3 charges, because the one with 6 charges calls itself "Maximize" in the game's data, not "Empower, Maximize" (found on 2026-12-27: Fan Lich and Fan Angel had used 3 charges a fight) | When the first rod is empty the rule goes on with the second one, 9 charges in all. This holds in normal play too. Without this mod: copy each rule with the rod, choose Maximize as its rod, and switch it off when the rod is empty |
| Until 0.12.0 a clone or a pet of the guest with a rod or a potion in its own quick slots did not reach into the pack of its main character, so it read no scroll there (found on 2026-12-27 with Fan Diviner as guest: no clone raised the main body) | What lies in its own quick slots does not count: without usable items in its own pack it uses the one of the main character, as in the game |
| Until 0.13.0 a scroll cost no action. Wrath Tactics takes scrolls and potions out of the pack with a direct cast and not with an order, so a body with nothing else to do read a new one at every look at its rules: up to 13 Scrolls of Heal, Mass in 6 seconds, even while it could not act (found on 2026-12-28 in the logs of both Swarms; 52 fights were set aside and fought again, and every one of these pairs had the same winner) | A scroll takes the standard action of its reader, except the one that is free with Razmir's Mask; whoever cannot act reads no rules; and of one side only one body reads the same scroll within a second. Potions stay as they are: a move action in the game, and at most 3 or 4 in 6 seconds were ever drunk |
| Until 0.13.3 a guest had fewer spells a day. The game counts the bonus spells of a player character from his whole casting score, but those of everybody else from the bare score without gear and buffs (found on 2026-12-28 with Fan Diviner) | A guest is counted like a player character, and what was ready in his save is ready again |
| Until 0.13.2 both sides could waste their attacks on a pet or on a main body in its Last Stand | Both aim at the main character first; while its Last Stand runs they take the nearest other body, and go back when it ends |
| Until 0.14.0 the main character of the guest could be [torn to pieces](../../duel-rules-and-mechanics.md#dismemberment) and was gone, which the game never does to a player's main character. Three trial wins were set aside, no duel that counts | The guest's main character is protected like the host's |
| Until 0.14.0 the trick Knowledge (World) 1 gave its +5 on every skill check to the host's team only, whoever had the trick. As the guest Fan Ghost had 5 less on Persuasion, Mobility and Athletics (found on 2026-12-28, after 23 guest duels; he had won all 14 against a single opponent all the same) | A guest's trick helps the guest's side. His duels against Fan Swarm Five were fought again |
| Since 0.8.0: an enemy out of sight is forgotten after some seconds and the fight ends | Both remember each other as long as both live, and join the fight again |

Each character still hosts half of the fights, because small differences can remain.

**What is not changed: scores, feats, gear and initiative.** Both roll initiative when a fight begins, and it decides who acts at second 1 and who at second 6. It also decides two orders at the same moment later in the fight, as it does in turn-based mode.

**Two sets of rules for one character** (since 0.16.0): the installed file of Wrath Tactics is the one for the story. If the folder of this mod holds `duel-rules-<GameId>.json`, a duel uses that one instead, for the host and for the guest. Fan Ghost has both.

## The rules of a fight

- An open place in the Threshold, 10 m apart, in sight of each other. Since 0.8.0 `Place` in `duel.json` names another area by the id of its entrance, with `Arena` as the place in it; nothing of the visit is saved. `RunWithin` keeps whoever runs away within that many meters of the middle; 0 is no limit. The mod takes away everybody else, the traps and the zones of the story, so that whoever walks meets only the other one.
- **Both walk.** She may run away and he may follow; how is part of [their rules](#the-better-rules) or [plans](#the-plans).
- Both have all their buffs up: each fights from a save made right after the two buff buttons, and Fan Lich is in Incorporeal Form too. The saves of both series went to the Recycle Bin on 2026-12-25 with all other test saves; [step 3](#playing-a-duel) makes new ones.
- Last Stand stands behind Phoenix Gift and Your Phylactery, as in both guides ([why](../../angel-oracle-fan-angel.md)). Loading a save shuffles that order, so the mod puts it right.
- No pets until 2026-12-27: `BringPets` was off, so the Skeletal Marksman of Fan Lich did not take part. Since then [both sides bring theirs](../../duel-buffs.md#pets), levelled up and with gear. `"Pets"` sets it for one side alone: the game treats the clones of a Swarm as pets, so Fan Swarm has it on. A side has lost only when all its bodies are down.
- With `"HalfCircle": true` the bodies of a Swarm begin in a half circle, turned to where the arena has most room: the main body at `DistanceMeters`, the clones 14.5 m away, with 8.7 m between neighbors.
- Whoever lies on the ground for 18 seconds has lost (`DeadSeconds`; 6 in the trial with the Swarm, where nobody can come back). A return to life by an own ability within that time counts.
- **Counting before he walks in:** a side with `"Gather": true` has a burst of 30 feet around itself as its strongest weapon, the Dazzling Display of a Trickster. Since 0.15.0 the duel plays the part of a person who counts, in four steps. (1) He stays while a body that no scroll can raise is in reach, or the main body has less than 500 HP. (2) Then he looks for the place, up to 21 m away, where the burst reaches the most enemies: 100 points for every body in reach, 60 for the main body, 60 less for everybody within 13 m whom it does not reach. (3) He goes only if the place is at least 50 points better, and so that his swift action and his free cast are ready on arrival; below 30% HP, or 70% where nobody can reach him, he heals first. (4) His Rain of Halberds falls where it hits most, up to 12 m away, and is kept if it would hit nobody worth it. `"GatherFrom": 20` starts this at second 20. The log says `counts and walks` and `aims at`. **No duel that counts uses it.** (Until 0.14.0 it was one walk at the start.)
- **Gear for one duel only:** since 0.13.0 `Put` is a list of `"slot:item id"` for the main character of a side (neck, head, eyes, armor, shirt, cloak, wrists, gloves, belt, feet, ring1, ring2, main, off). He takes the piece out of his pack or gets it for the fight; no id empties the slot. The log says what was worn instead of what, and nothing is saved. Used for the Swarmbane Clasp against a Swarm.
- **Tests that never count:** since 0.13.0 `TestFacts` gives the main character of a side features for one fight, and `TestOff` turns switches off. Nothing of it is saved, and the log says TEST ONLY. With it the control of a Trickster was tried on Fan Legend Five before anybody was built for it.
- **More for such tests (0.13.3 to 0.13.5):** `TestSlots` prepares spells for one fight in every body of a caster, `"<spell id>#<metamagic>@<slot level> x<number>"`; `TestAlignment` gives a side another alignment; `Step` sets the angle between the bodies of a Swarm (36 is the half circle, 60 a whole one; Fan Swarm Caster has stood at 48 since 14:09 on 2026-12-28). A caster Swarm was tried this way before anybody was built for it.
- **`Versions` (0.13.6) counts:** `"<spell id>#<metamagic>@<level>"` makes a metamagic version of a known spell ready, with the game's own `MetamagicBuilder`, so only with feats the character has and at the slot level the game works out. Wrath Tactics finds such versions only when they are in the spellbook.
- **`Put` for other bodies (0.13.3):** `"@<name>/<slot>:<item id>"`, also `quick1` to `quick5`. `"pack:<item id>:<count>"` (0.14.0) puts that many copies into the pack of the side for this fight.
- **Since 0.7.0 somebody who is only unconscious is attacked until dead** (asked by the owner on 2026-12-26). Of the older series only duel 15 of [Fan Legend against Fan Dragon](#fan-legend-against-fan-dragon) ended with somebody unconscious whose return from death was still unused.

### Other places

Measured with `look` on 2026-12-26. The mean is the distance to the walls over all directions, from the best place:

| Area | Id for `Place` | Nearest wall | Mean | |
|---|---|---:|---:|---|
| The Threshold (all series) | — | 10 m | 18 m | Open, with corners at the edge |
| Ivory Blood Arena (sixth DLC) | `fde61c0288804eafbf6af6f50e04fdcf`, `Arena` 33.1, 0, -21.0 | 12 m | 15 m | Round, flat, no corners: for fights at close range |
| Arena 1 of the sixth DLC | `11a97c8ece7f4ebea7f084a25bcda80a` | 6 m | 13 m | |
| Arena 2 of the sixth DLC | `8e28ac3fa67745749b5ac9b614909339` | 5 m | 12 m | |

## Playing a duel

1. Compile: set the two paths in `build.ps1` to your game folder and C# compiler, then run it. It takes the nine source files `DuelTest.cs`, `Hunts.cs`, `Turns.cs`, `Ground.cs`, `Gear.cs`, `Sheet.cs`, `Build.cs`, `Prepared.cs` and `Scan.cs`.
2. Copy `DuelTest.dll`, `Info.json`, `duel.json` and the two files with the better rules to a new folder `DuelTest` in the `Mods` folder of the game. Unity Mod Manager and Wrath Tactics have to be installed.
3. Make a save of each character with the buffs up: load the ready save, press Important Buffs and Normal Buffs, for Fan Lich Incorporeal Form as well (slot 14 of the action bar), and save to a new slot at once. Then write the two saves into `duel.json`, where `NN` stands now: the file name of the save, the id of the character (`UniqueId` in `party.json` inside the save) and the id of the playthrough (the number in the name of the rules file, `tactics-….json`). `Arena` is the middle between the two at the start; it has to lie in the area of both saves. With `"Survey": true` the first fight writes the most open places of the area into `duels.log`. Since 0.16.0 a playthrough can hold two sets of rules: the installed ones for the story, and a file `duel-rules-<id of the playthrough>.json` in this mod's folder that is used in duels instead.
4. Start the game, load any save, press `Ctrl+F10` and open the options of Duel Test:

| Button | Does |
|---|---|
| A hosts B (1 fight) | One fight in the game of A |
| B hosts A (1 fight) | One fight in the game of B |
| Series | `Pairs` fights in each game |
| Trials | The fights listed under `Trials`, with other rules for A, B or both, in memory only |
| Stop | Ends the series. Load a save afterwards, and do not save before that |

**For duels in turns** set `"TurnBased": true` and `"Pairs": 10` in `duel.json` before the game starts, or press Reload in the mod's window afterwards, and use the button Series. The files with rules are not used then. `"Speed"` can be 1 to 3. Three more switches are only for tests: `"AngelStays"` (she stands and drinks instead of running), `"LichHurries"` (he kills her as soon as he can) and `"LichSpent"` (no Deadly Magic from her return to life on).

A fight takes about a minute and a half with loading, in turns about 2 minutes at speed 3. `duels.log` in the mod's folder has every spell, hit, save and buff, and once a round where both stand; `results.csv` has one line per fight. `node summarize-log.js duels.log` prints one line per fight, `node summarize-turns.js duels.log` does it for duels in turns, and `node summarize-swarm.js duels.log` for the Swarm.

**For Fan Swarm against Fan Lich** copy [duel-swarm.json](duel-swarm.json) over `duel.json`, and [rules-swarm.json](rules-swarm.json) and [rules-lich-group.json](rules-lich-group.json) into the same folder. Make the two saves as in step 3 and use the button Trials. A Swarm cannot fight in turns: the plans are written for two fighters.

**For Fan Swarm Five** copy [duel-swarm5.json](duel-swarm5.json) (or for six against six [duel-swarm5-party.json](duel-swarm5-party.json)) over `duel.json`, and [rules-swarm5.json](rules-swarm5.json) and the rules of the opponent into the same folder. The rules name his six bodies by their ids, so they fit this character only. A clone without scrolls of its own uses the pack of the main body.

**For Fan Legend Five, Fan Dragon Saint and Fan Diviner** the rules are [rules-legend-five.json](rules-legend-five.json), [rules-dragon-saint.json](rules-dragon-saint.json) and [rules-swarm-diviner.json](rules-swarm-diviner.json) (with `-lich` and `-sonic` for [some opponents](../../swarm-diviner.md#duels-played)), written by `make-legend-five-rules.js`, `make-dragon-saint-rules.js` and `make-diviner-rules.js`. Two scripts add single rules to any file: [add-lawful-potion.js](add-lawful-potion.js) (a Potion of Align Weapon (Lawful) against the song of an Azata) and [add-mass-heal.js](add-mass-heal.js) (a Scroll of Heal, Mass for a main body in danger; the files that end in `-heal`).

**For Fan Swarm Caster** the rules are [rules-swarm-caster.json](rules-swarm-caster.json) against everybody. **Fan Ghost** has [rules-ghost.json](rules-ghost.json) against everybody, written by [make-ghost-rules.js](make-ghost-rules.js). For the tests against casters who keep their distance the rule "Magic Nullification: up to 10 m" was taken out of the file of every caster. **Fan Angel** has used [rules-angel-group.json](rules-angel-group.json) against everybody since 2026-12-28, and **Fan Swarm Five** with Magic Nullification switched on [rules-swarm5-null.json](rules-swarm5-null.json).

The two files with the [better rules](#the-better-rules) are in this folder: [Fan Angel](rules-angel-better.json), [Fan Lich](rules-lich-better.json). Two scripts made them; they only read the rules in the game:

```
node make-better-angel-rules.js <game>/Mods/WrathTactics/UserSettings/tactics-c5de300cb4ac42acbed715f7899fc231.json <game>/Mods/DuelTest/rules-angel-better.json
node make-better-lich-rules.js <game>/Mods/WrathTactics/UserSettings/tactics-5630ca76f8d642d0ae185d55b0ff4207.json <game>/Mods/DuelTest/rules-lich-better.json
```

The rules against several bodies come from two more scripts. `party.json` is inside the save of Fan Swarm, which is a zip file:

```
node make-swarm-rules.js <party.json> <any rules file of Wrath Tactics> <game>/Mods/DuelTest/rules-swarm.json
node make-lich-group-rules.js <game>/Mods/WrathTactics/UserSettings/tactics-5630ca76f8d642d0ae185d55b0ff4207.json <game>/Mods/DuelTest/rules-lich-group.json
```

The duels between Fan Angel and Fan Lich were played with version 0.2.0. They were not repeated with a later version.

**For Fan Dragon against Fan Lich** copy [duel-dragon.json](duel-dragon.json) over `duel.json`, and [rules-dragon.json](rules-dragon.json) and [rules-lich-better.json](rules-lich-better.json) into the same folder. `node summarize-dragon.js duels.log` prints one table row per duel. Two scripts made the rules of these duels:

```
node make-dragon-rules.js <game>/Mods/DuelTest/rules-dragon.json [guard]
node make-lich-dragon-rules.js <game>/Mods/WrathTactics/UserSettings/tactics-5630ca76f8d642d0ae185d55b0ff4207.json <game>/Mods/DuelTest/rules-lich-dragon.json [heal]
```

**For Fan Legend against Fan Dragon** copy [duel-legend.json](duel-legend.json) over `duel.json`, and [rules-legend.json](rules-legend.json) and [rules-dragon-archer.json](rules-dragon-archer.json) into the same folder. `node summarize-legend.js duels.log` prints one table row per duel. Two scripts made the rules:

```
node make-legend-rules.js <game>/Mods/DuelTest/rules-legend.json
node make-dragon-archer-rules.js <game>/Mods/DuelTest/rules-dragon-archer.json
```

**For Fan Bow Dragon** copy [duel-dragon-bow.json](duel-dragon-bow.json) over `duel.json`, and [rules-dragon-bow.json](rules-dragon-bow.json) and the rules of the opponent into the same folder. Her gear for the order `equip` is [gear-dragon-bow.json](gear-dragon-bow.json). `node summarize-dragon-bow.js duels.log 0 "Fan Lich"` prints one line per duel against the named opponent. The rules come from a script, with `bow` she never breathes:

```
node make-dragon-bow-rules.js <game>/Mods/DuelTest/rules-dragon-bow.json [bow]
```

**For Fan Demon, Fan Aeon, Fan Devil and Fan Azata** the rules are [rules-demon.json](rules-demon.json), [rules-aeon.json](rules-aeon.json), [rules-devil.json](rules-devil.json) and [rules-azata.json](rules-azata.json), written by four scripts; [rules-devil-song.json](rules-devil-song.json) is the version with the Song of Defiance, and Fan Azata has three more for other enemies. [duel-aeon.json](duel-aeon.json) is an example with Fan Aeon and Fan Lich: write the names of your own two buffed saves into `Save`. The rules of the opponent go into the same folder. `node summarize-pair.js duels.log "Fan Aeon" "Fan Lich"` ([summarize-pair.js](summarize-pair.js)) prints one table row per duel for any two characters. The gear for the order `equip` is in [gear-demon.json](gear-demon.json), [gear-aeon.json](gear-aeon.json), [gear-devil.json](gear-devil.json) and [gear-azata.json](gear-azata.json) with [gear-azata-first-set.json](gear-azata-first-set.json) and [gear-azata-night-flash.json](gear-azata-night-flash.json). Every line `[swings]` at the end of a fight now also counts the attack bonuses thrown with and the armor classes met:

```
node make-demon-rules.js <game>/Mods/DuelTest/rules-demon.json
node make-aeon-rules.js <game>/Mods/DuelTest/rules-aeon.json [zero] [jump]
node make-devil-rules.js <game>/Mods/DuelTest/rules-devil.json [song]
node make-azata-rules.js <game>/Mods/DuelTest/rules-azata.json [living] [holy] [robe]
```

- `living` ([rules-azata-living.json](rules-azata-living.json)): with Destroyer of Planes against the living. `holy` ([rules-azata-holy.json](rules-azata-holy.json)): against a Swarm and an Edict of Invulnerability. `robe` ([rules-azata-robe.json](rules-azata-robe.json)): against lawful weapons.

**The answer to a Song of Defiance** comes on top of the rules of anybody who carries a lawful weapon, with [add-lawful-shot.js](add-lawful-shot.js): while the singer is below 0 HP, take that weapon and shoot, then go back to the first one. The weapon sets count from 0. [rules-angel-lawful.json](rules-angel-lawful.json) and [rules-lich-lawful.json](rules-lich-lawful.json) were made with it:

```
node add-lawful-shot.js rules-angel-better.json dd909f7a-b308-4b16-8b23-175f9c31762f 2 rules-angel-lawful.json 1
node add-lawful-shot.js rules-lich-better.json cb3a486d-9a35-400a-ab64-9fa6705d22c9 1 rules-lich-lawful.json
node add-lawful-shot.js rules-aeon.json fd0308b1-0484-4bd8-bce8-eb7adf93d6b8 3 rules-aeon.json
node add-lawful-shot.js rules-dragon-bow.json 35e4766a-8f3b-48d4-a345-bf9b79ab5db1 3 rules-dragon-bow.json
node add-lawful-shot.js rules-demon.json 4140b979-df43-4cab-941a-9e6018d3342c 3 rules-demon.json
```

**Two Grandmaster's Rods with different charges** are two different switches. [add-second-rod.js](add-second-rod.js) gives every rule for the rod with 3 charges a twin for the one with 6. It was run on [rules-lich-better.json](rules-lich-better.json) and [rules-lich-lawful.json](rules-lich-lawful.json) on 2026-12-27.

**For Fan Legend against Fan Lich** copy [duel-legend-lich.json](duel-legend-lich.json) over `duel.json`, and [rules-legend.json](rules-legend.json), [rules-lich-dragon.json](rules-lich-dragon.json) and [rules-lich-better.json](rules-lich-better.json) into the same folder. For this fight put Holy instead of Brilliant Energy on his bow. The order `trials` starts the pairs.

### Orders from a file

Since version 0.4.0 nobody has to touch the game. Write one word into a file `order.txt` in the mod's folder; the mod looks every 2 seconds, deletes the file and reads `duel.json` anew. A save has to be loaded before the first order; since 0.11.0 the order `open` does that from the main menu.

| Word | Does |
|---|---|
| `open <file name of a save>` | From the main menu only: closes the window of the mod manager and loads that save. Added on 2026-12-27, after the game had hung on a loading screen (36%, no answer for 4 minutes, one processor core busy). The process had to be ended; after a new start this order was enough to go on without the screen or the mouse |
| `create` | Since 0.12.0, from the main menu only: a new character by the plan in `build.json` ([below](#building-a-character-without-the-screen)): story, difficulty, crusade automode, portrait, race, scores, first level, start of the game |
| `cast <ability id> [name]` | Since 0.14.0: the main character uses an ability, on somebody if a name or a unit id follows. This is how the five clones of a Swarm were made. Without a match the log lists all abilities with their ids |
| `bodies` | Since 0.14.0: writes the names and unit ids of the party, clones and pets into the log |
| `fx` | Since 0.15.0, also during a duel: writes the areas on the ground and all visual effects that are playing into the log, with the place and the nearest character. It answers "what is this circle?": the dark one beside clone 5 of the casters is only the glow of an unholy weapon |
| `build`, `build 20` | Since 0.12.0: the level-ups and mythic ranks of the same plan, as far as the experience goes, or up to that character level |
| `newgame` | Since 0.11.23, from the main menu only: opens the New game page |
| `menu` | Since 0.12.0: back to the main menu **without saving** |
| `accept` | Since 0.12.0: accepts the group window that opens at an exit |
| `portraits` | Since 0.12.0, from the main menu only: writes the portraits of the creation into `portraits` in the mod folder and their names into the log |
| `prepare` | Makes the two saves with the buffs up: loads the save named in `Ready` for each side, presses Important Buffs and Normal Buffs, casts the ability in `LastCast` (Incorporeal Form of Fan Lich) and saves to a new slot. The names are in `duels.log`; write them into `duel.json` as `Save`. Since 0.10.0 three more fields of a side: `"Twice": true` presses both buttons a second time, because Buff It 2 skips what is there and casts what failed; `"MoreTries": 5` (0.14.0) presses Important Buffs five more times, because a scroll of level 8 or 9 fails in more than half of the tries; `"First"` (0.14.0) lists switches by id that go on before the buffs, and `"NoBuffs": true` presses no buff button at all (both for a test with Magic Nullification, which dispels its wearer's own buffs every round); `"Wear"` lists pieces of the pack to put on after the buffs, such as a heavy armor in which the character's own spells would fail; `"Cast"` lists abilities and switches, by id, to use on himself at the very end, one after the other, such as Sword of Heaven and a song. Since 0.16.0 `"Again": 1` presses both buttons once more at the end, for a party in which one button takes longer than the wait |
| `trials`, `series` | Like the two buttons |
| `a`, `b` | One fight in the game of A or of B |
| `hunts` | Since 0.5.0: side A fights the groups of monsters listed under `Hunts` ([below](#fights-against-monsters)) |
| `scan` | Since 0.16.0: makes every monster named in `scan.txt` (one blueprint id a line) once, far away and with the game paused, writes what it really has on the chosen difficulty into `scan.jsonl` (HP, AC, saves, attack bonus and damage of each weapon, DC to demoralize it, abilities, spells) and takes it away again. 397 monsters needed 10 GB of memory: start the game anew afterwards |
| `arms` | Since 0.16.0: puts every weapon named in `arms.txt` into the main hand, one after the other, and writes attack bonus, damage and number of attacks into the log, with the buffs and stances of that moment |
| `party <name>, <name> ...` | Since 0.16.0: takes these companions along, at most five, as the group window of the game does. They have to be in the camp |
| `respec` | Since 0.16.0: trains the companion named in `build.json` anew the way Hilor does: with the game's own function, for its price in gold, and with the first levels that the game keeps. Then it takes all levels and mythic ranks of the plan, as `build` does |
| `save <name>` | Since 0.16.0: the group as it stands goes into a new save with that name. Rods are off, and the game's own AI is off for everybody but the animals |
| `aioff` | Since 0.5.0: loads the ready save of side A, switches the game's own AI off for the character and saves to a new slot |
| `regear` | Since 0.11.15: the same, and puts on what `gear.json` in the mod folder says before it saves to a new slot |
| `equip` | Since 0.6.0: puts on the gear listed in `gear.json` from the pack, by the game's own check for each slot, and writes the pack and the scores into the log. Since 0.10.0 a list `Give` fills the pack up to the number written there and identifies the pieces; keep to [what one playthrough gives](../../item-availability.md). Without that list it adds no item. Since 0.11.2 `Name` may also be a pet or a clone, for example "Fan Clone 1". Since 0.11.3 a list `SwitchOn` turns on switches that a save keeps, such as Swarm Feast, on every body of the party; since 0.11.16 `SwitchOff` turns them off. Since 0.11.17 `Swap` takes a worn piece off and puts another one from the pack into the same slot, for example the rod with 3 charges against the one with 6: worn item id, then new item id. It works after `Give` and before `Drop`. Since 0.11.18 `LevelPets` gives the pets the levels they have the experience for, with the game's own automatic level-up for pets (feats: first those of `PetFeats`, where the pet may take them, then the game's list), and `PetWear` puts gear on a pet: the start of its unit id, then the item ids. Examples: [gear-legend.json](gear-legend.json), with `Give` [gear-demon.json](gear-demon.json), [gear-aeon.json](gear-aeon.json) and [gear-devil.json](gear-devil.json). Since 0.12.0 a list `Study` lets a body copy spells from scrolls, clear prepared spells and prepare others (`"<spell id>#256 x3"` is 3 times the Selective version), `RestAfter` rests at the end, and `Give` no longer counts what companions outside the party wear. Since 0.13.0 `"Mythic": true` in a `Study` entry means the book of the mythic path, and in a book without preparation `Fill` makes the metamagic version of a spell ready to cast ([gear-ghost.json](gear-ghost.json): Trick Fate, extended and completely normal, on level 7) Since 0.14.0 the file may be a list of such lists, one for each body: [gear-swarm-caster.json](gear-swarm-caster.json) (names and gear of six bodies) and [gear-swarm-caster-spells.json](gear-swarm-caster-spells.json) (scrolls in the pack and the prepared spells). `Rename` gives a clone a name of its own, and `Study` copies scrolls into a spellbook and prepares spells, metamagic versions included, through the game's own builder: a version at a wrong level is refused |
| `walk`, `walk 2`, `walk 10.5 0 -33` | Since 0.6.0: writes the exits of the area into the log; walks to exit 2; walks to that place. Normal pace, and everything on the way happens Since 0.14.0 it also lists the places where a story scene starts |
| `enter 2` | Since 0.6.0: goes through exit 2 when it is within 6 m |
| `talk`, `talk 1` | Since 0.6.0: writes the open dialog and its answers into the log; gives answer 1 |
| `rest` | Since 0.6.0: the rest the game uses where the story gives one. Spells and daily uses come back; the log shows them before and after. Since 0.12.0 it ends the pause first: a loaded save is paused, and the game refuses a rest then |
| `ready` | Since 0.6.0: switches the game's own AI off for the main character and saves to a new slot, "… READY". Since 0.9.0 it first switches every rod off, since 0.11.3 also Perfect Strike and Perfect Critical, on every body of the party: the game switches a rod on when it goes into a quick slot, and a rod that is on loses its charges to the buffs. Since 0.10.0 also Perfect Strike and Perfect Critical of a Sword Saint, which are on from the moment he learns them and [empty his arcane pool in the first round](../../duel-rules-and-mechanics.md#sword-saint-details-seen-in-game); `prepare` does the same |
| `sheet`, `sheet party`, `sheet <name>` | Since 0.9.0: writes the character sheet of the main character into the log, since 0.16.0 also those of the whole party or of one companion, as it is at that moment, buffs included: HP, AC, saves, abilities, skills, attack bonus and damage of the weapon in hand, DCs of the breath and of the spells of level 6 and up, caster level, concentration, buffs. `prepare` does the same with all buffs up. It only reads |
| `look` | Since 0.8.0: visits the areas listed under `Look` in `duel.json`, writes into the log the place with the most room (the distance to the nearest wall and the mean over 24 directions), saves a picture and loads the save in `AfterSeries` again |
| `reload` | Since 0.5.0: Unity Mod Manager loads the mod again after it was compiled |
| `stop` | Ends the series |

### Building a character without the screen

Since version 0.12.0. The plan is a file `build.json` in the mod folder; the ones of Fan Legend Five and Fan Ghost are [build-legend-five.json](build-legend-five.json) and [build-ghost.json](build-ghost.json). `create` takes about 15 seconds, and 39 levels with 3 mythic ranks about 40 seconds. By hand the same took 35 minutes and some 900 clicks.

- **Nothing is edited.** The orders use the level-up controller behind the game's own level-up window, and every choice has to pass its check: experience, prerequisites, points, alignment.
- **A mistake in the plan stops it before the level is accepted.** The log then names the choice that was refused or the page that was forgotten, with everything the game offers there. Correct the plan and send `build` again; it goes on where it stopped.
- A step has the level, the class (id), the archetype (only at its first level), the attribute point, `Picks` (the internal names of feats and features, `WeaponFocus:ThrowingAxe` where a weapon is asked for) and `Spells`. Skill points go round the list `Skills` until they are spent. Since 0.13.4 a school or a spell can follow a feat the same way: `SpellFocus:Necromancy`, `SpellSpecializationFirst:HorridWilting`.
- A step of a mythic rank can also hold `Portrait`, the id of a mythic portrait, where the game offers one (MR9). Without it the character keeps his face. Both portraits can be changed later at the character sheet.
- A new character of the DLC starts in the window that counts levels and mythic ranks. The game cannot save there, so the first save comes by itself when the last step is done.
- Since 0.13.0 it waits until the window of the last level-up has closed before it saves; until then the save after level 20 failed ("saving took more than 90 seconds"), and the order `ready` made it.
- **The clones of a Swarm have no spell slots before their first rest.** So: gear, rest, prepare the spells (`Study` of the gear list), rest again. Each rest outdoors costs [Abyssal Corruption](../../duel-rules-and-mechanics.md#abyssal-corruption), so not more than two.
- **Check it afterwards:** the log shows HP, scores, saves and initiative. Fan Legend Five was built twice, by hand and by plan, with the same numbers: HP 457, saves 42/34/34, initiative 24.

**Never send `look`, `prepare`, `trials` or `regear` while an unsaved character is in the game:** they load another save. That is how the one built by hand was lost.

The game goes on when its window is behind others or minimized. After every fight the log says how many frames a second it had.

To remove the mod, delete the folder `Mods\DuelTest`. It leaves nothing in a save.
