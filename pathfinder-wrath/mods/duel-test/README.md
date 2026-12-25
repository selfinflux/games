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

20 duels in real time on 2026-12-25 between 17:47 and 18:10, with version 0.4.0. Her rules are [rules-dragon.json](rules-dragon.json), the same as in the game. His are the [better rules](#the-better-rules) made against the Angel, because he dealt the most damage with them in the trials. Both characters wear the gear of their ready saves, he with the haramaki.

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
| Since 0.3.0: the size of a Swarm is read from the player's main character, so a guest would have size 0 | Its own size counts |
| Since 0.3.0: auras such as Swarm Feast reach the enemy before both are in place | They begin with the fight |
| Since 0.3.0: Wrath Tactics uses the settings of the host's playthrough | Both sides are asked every 0.5 seconds, and rules for everybody are left out |

Each character still hosts half of the fights, because small differences can remain.

**What is not changed: scores, feats, gear and initiative.** Both roll initiative when a fight begins, and it decides who acts at second 1 and who at second 6. It also decides two orders at the same moment later in the fight, as it does in turn-based mode.

## The rules of a fight

- An open place in the Threshold, 10 m apart, in sight of each other. The mod takes away everybody else, the traps and the zones of the story, so that whoever walks meets only the other one.
- **Both walk.** She may run away and he may follow; how is part of [their rules](#the-better-rules) or [plans](#the-plans).
- Both have all their buffs up: each fights from a save made right after the two buff buttons, and Fan Lich is in Incorporeal Form too. The saves of both series went to the Recycle Bin on 2026-12-25 with all other test saves; [step 3](#playing-a-duel) makes new ones.
- Last Stand stands behind Phoenix Gift and Your Phylactery, as in both guides ([why](../../angel-oracle-fan-angel.md)). Loading a save shuffles that order, so the mod puts it right.
- No pets: `BringPets` is off, so the Skeletal Marksman of Fan Lich does not take part. `"Pets"` sets it for one side alone: the game treats the clones of a Swarm as pets, so Fan Swarm has it on. A side has lost only when all its bodies are down.
- With `"HalfCircle": true` the bodies of a Swarm begin in a half circle, turned to where the arena has most room: the main body at `DistanceMeters`, the clones 14.5 m away, with 8.7 m between neighbors.
- Whoever lies on the ground for 18 seconds has lost (`DeadSeconds`; 6 in the trial with the Swarm, where nobody can come back). A return to life by an own ability within that time counts.

## Playing a duel

1. Compile: set the two paths in `build.ps1` to your game folder and C# compiler, then run it. It takes the three source files `DuelTest.cs`, `Turns.cs` and `Ground.cs`.
2. Copy `DuelTest.dll`, `Info.json`, `duel.json` and the two files with the better rules to a new folder `DuelTest` in the `Mods` folder of the game. Unity Mod Manager and Wrath Tactics have to be installed.
3. Make a save of each character with the buffs up: load the ready save, press Important Buffs and Normal Buffs, for Fan Lich Incorporeal Form as well (slot 14 of the action bar), and save to a new slot at once. Then write the two saves into `duel.json`, where `NN` stands now: the file name of the save, the id of the character (`UniqueId` in `party.json` inside the save) and the id of the playthrough (the number in the name of the rules file, `tactics-….json`). `Arena` is the middle between the two at the start; it has to lie in the area of both saves. With `"Survey": true` the first fight writes the most open places of the area into `duels.log`.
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
node make-dragon-rules.js <game>/Mods/DuelTest/rules-dragon.json
node make-lich-dragon-rules.js <game>/Mods/WrathTactics/UserSettings/tactics-5630ca76f8d642d0ae185d55b0ff4207.json <game>/Mods/DuelTest/rules-lich-dragon.json [heal]
```

### Orders from a file

Since version 0.4.0 nobody has to touch the game. Write one word into a file `order.txt` in the mod's folder; the mod looks every 2 seconds, deletes the file and reads `duel.json` anew. A save has to be loaded before the first order.

| Word | Does |
|---|---|
| `prepare` | Makes the two saves with the buffs up: loads the save named in `Ready` for each side, presses Important Buffs and Normal Buffs, casts the ability in `LastCast` (Incorporeal Form of Fan Lich) and saves to a new slot. The names are in `duels.log`; write them into `duel.json` as `Save` |
| `trials`, `series` | Like the two buttons |
| `a`, `b` | One fight in the game of A or of B |
| `stop` | Ends the series |

The game goes on when its window is behind others or minimized. After every fight the log says how many frames a second it had.

To remove the mod, delete the folder `Mods\DuelTest`. It leaves nothing in a save.
