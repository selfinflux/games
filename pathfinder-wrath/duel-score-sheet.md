# Duel score sheet

Scores for a **duel of one player against one player, in real time with pause**, under the [duel rules](duel-rules-and-mechanics.md). This is the measure that decides which build is the strongest; boss fights are only a side note on the build pages. The two characters on the Swarm path are scored with the same sheet for comparison.

A score answers one question: of the 7 duels against the other builds, how many should this build win? 10 means all of them. It is calculated from the game's rules and the guides' numbers. It is not a win rate, and no such duel has been played.

## Results

| Place | Build | Points in 7 duels | **Score** | If nobody brings a lawful weapon | With the Diviner Swarm in the field |
|---:|---|---:|---:|---:|---:|
| 1 | [Divination Wizard / Lich](lich-divination-wizard.md) | 6.0 | **8.6** | 7.5 | 8.2 |
| 1 | [Undead Sorcerer / Lich](undead-sorcerer-lich.md) (outline) | 6.0 | **8.6** | 7.5 | 8.6 |
| 3 | [Angel Oracle](angel-oracle.md) (outline) | 4.75 | **6.8** | 6.8 | 6.8 |
| 4 | [Gold Dragon Wizard](gold-dragon-wizard.md) (outline) | 4.0 | **5.7** | 4.6 | 5.7 |
| 5 | [Swarm Sword Saint](swarm-sword-saint.md), for comparison | 3.75 | **5.4** | 4.3 | — |
| 5 | [Swarm Diviner](swarm-diviner.md), for comparison | 3.75 | **5.4** | — | 5.4 |
| 6 | [Undying Azata](azata-paladin.md) (Paladin) | 1.5 | **2.1** | 7.1 | 2.5 |
| 7 | [Aeon Wizard](aeon-divination-wizard.md) | 1.0 | **1.4** | 1.4 | 1.4 |
| 7 | [Trickster Sword Saint](trickster-sword-saint.md) | 1.0 | **1.4** | 0.7 | 1.4 |

The field has eight seats, and one of them belongs to a Swarm. The main score puts the Sword Saint there, the last column the [Diviner](#the-divination-wizard-swarm). Each Swarm is scored against the same seven opponents.

- **The strongest build is the Lich**, whichever Swarm is in the field. Both Lich builds are ahead of every living opponent. Feast of Blood allows no save against its damage, ignores spell resistance, hits whole groups and is not turned back by Razmir's Mask. Restore Undead heals them to full, free every 6 seconds.
- **The two Lich builds are level. Take the Wizard:** he acts earlier, puts metamagic on every cast without losing time, and does a little better in the closest duel (89% against 85% of the runs against the Gold Dragon). The Sorcerer is harder to kill in a long fight and the safer of the two against the Diviner Swarm, which gives him the lead in the last column. Their duel against each other was not calculated and counts half a point each.
- **His two closest duels:** the Gold Dragon, 18 against 24 seconds, where the Wizard loses about 1 run in 9; and the Angel, 31 against 58 seconds, which gets much closer if Deadly Magic does not silence her (64%).
- **Neither Swarm is first any more.** Six bodies take one and a half times the damage of every area, all at the same moment, and the four builds above them fight with areas. The Diviner beats the Sword Saint in every run, but both end up with the same points.
- **The Azata is a surprise weapon.** If no opponent carries a lawful weapon, she is ahead of everyone except the Angel in every run. The column for that case still counts these as likely wins only, because one rule carries all of them that nobody has seen in game: regeneration below 0 HP. If a test confirms it, that column gives her 9.3 and the first place. One lawful weapon in the second weapon set ends all this, and it costs nothing, so the main score assumes that everybody has one ([lawful weapons](#lawful-weapons)).

Points that each build in the first column takes from the build at the top:

| | Wizard Lich | Sorcerer Lich | Angel | Gold Dragon | Swarm | Azata | Aeon | Trickster | Sum |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Wizard Lich | — | 0.5 | 0.75 | 0.75 | 1 | 1 | 1 | 1 | **6.0** |
| Sorcerer Lich | 0.5 | — | 0.75 | 0.75 | 1 | 1 | 1 | 1 | **6.0** |
| Angel | 0.25 | 0.25 | — | 0.75 | 1 | 0.5 | 1 | 1 | **4.75** |
| Gold Dragon | 0.25 | 0.25 | 0.25 | — | 0.25 | 1 | 1 | 1 | **4.0** |
| Swarm | 0 | 0 | 0 | 0.75 | — | 1 | 1 | 1 | **3.75** |
| Azata | 0 | 0 | 0.5 | 0 | 0 | — | 0.75 | 0.25 | **1.5** |
| Aeon | 0 | 0 | 0 | 0 | 0 | 0.25 | — | 0.75 | **1.0** |
| Trickster | 0 | 0 | 0 | 0 | 0 | 0.75 | 0.25 | — | **1.0** |

## How a score is made

1. For each pair the [kill clock](#kill-clock) works out how many seconds each side needs to put the other one down, with every HP and damage input varied by 30% up and down, 4,000 runs a pair.
2. Each pair gets one check run in which its weakest assumption goes against the side that is ahead.
3. The verdict gives the points:

| Verdict | Condition | Points |
|---|---|---|
| **Clear** | Ahead in at least 95% of the runs, the other side needs at least 1.5 times as long, and both still hold in the check run | 1 and 0 |
| **Likely** | Ahead in at least 75% of the runs, but one of the other conditions fails | 0.75 and 0.25 |
| **Close** | Anything less | 0.5 each |

4. Score = points ÷ 7 × 10.

## Kill clock

Seconds until the other side is down: main character, clones and pets, each with its own Last Stand if it has one. First number: half of the runs are faster. In brackets: the fastest and the slowest 10%.

| Pair | First needs | Second needs | First is ahead | Check run | Result of the check | Verdict |
|---|---:|---:|---:|---|---|---|
| Wizard Lich – Angel | 31 (25–38) | 58 (49–68) | 98% | Deadly Magic does not silence her | 64%, 38 against 42 s | Likely |
| Wizard Lich – Gold Dragon | 18 (16–28) | 24 (23–32) | 89% | The phylactery does not restore him | 53%, 18 against 18 s | Likely |
| Wizard Lich – Swarm | 19 (16–23) | 42 (36–54) | 100% | Restore Undead does not work | 100%, 19 against 34 s | Clear |
| Wizard Lich – Azata | 14 (13–16) | 44 (38–54) | 99% | The skeleton does nothing | 97%, 18 against 39 s | Clear |
| Wizard Lich – Aeon | 14 (13–14) | 87 (68–116) | 100% | Restore Undead does not work | 100%, 14 against 64 s | Clear |
| Wizard Lich – Trickster | 14 (13–14) | 64 (49–82) | 100% | Restore Undead does not work | 100%, 14 against 49 s | Clear |
| Sorcerer Lich – Angel | 32 (26–38) | 58 (49–68) | 100% | Deadly Magic does not silence her | 67%, 39 against 42 s | Likely |
| Sorcerer Lich – Gold Dragon | 18 (16–29) | 24 (23–33) | 85% | The phylactery does not restore him | 50%, 18 against 18 s | Likely |
| Sorcerer Lich – Swarm | 19 (17–23) | 71 (43–89) | 100% | Restore Undead does not work | 100%, 19 against 36 s | Clear |
| Sorcerer Lich – Azata | 14 (13–16) | 65 (45–87) | 100% | The skeleton does nothing | 100%, 18 against 61 s | Clear |
| Sorcerer Lich – Aeon | 17 (16–17) | 103 (80–135) | 100% | Restore Undead does not work | 100%, 16 against 67 s | Clear |
| Sorcerer Lich – Trickster | 16 (16–17) | 84 (53–104) | 100% | Restore Undead does not work | 100%, 16 against 50 s | Clear |
| Angel – Gold Dragon | 28 (17–64) | 68 (50–99) | 88% | Phoenix Gift does not work | 65%, 30 against 38 s | Likely |
| Angel – Swarm | 17 (16–23) | 134 (109–162) | 100% | Magic Nullification stops her rods too | 96%, 29 against 134 s | Clear |
| Angel – Azata | 38 (26–never) | 258 (167–418) | 74% | Phoenix Gift does not work | 72%, 38 against 166 s | Close |
| Angel – Aeon | 18 (16–25) | 139 (86–199) | 100% | Phoenix Gift does not work | 100%, 16 against 116 s | Clear |
| Angel – Trickster | 16 (16–18) | 77 (50–110) | 100% | Phoenix Gift does not work | 100%, 16 against 42 s | Clear |
| Swarm – Gold Dragon | 19 (18–19) | 23 (17–30) | 81% | The smaller kit of the Swarm guide | 29%, 21 against 17 s | Likely |
| Gold Dragon – Azata | 24 (23–30) | 49 (36–63) | 100% | No Dragon Pride | 98%, 24 against 42 s | Clear |
| Gold Dragon – Aeon | 18 (16–23) | 70 (58–82) | 100% | No Dragon Pride | 100%, 17 against 51 s | Clear |
| Gold Dragon – Trickster | 15 (13–16) | 47 (37–58) | 100% | No Dragon Pride | 100%, 14 against 41 s | Clear |
| Swarm – Azata | 17 (16–18) | 105 (81–141) | 100% | The smaller kit of the Swarm guide | 100%, 17 against 52 s | Clear |
| Swarm – Aeon | 18 (16–20) | 29 (24–31) | 100% | The smaller kit of the Swarm guide | 99%, 18 against 28 s | Clear |
| Swarm – Trickster | 16 (16–17) | 37 (30–44) | 100% | The smaller kit of the Swarm guide | 100%, 17 against 33 s | Clear |
| Azata – Aeon | 28 (24–32) | 43 (34–58) | 97% | The regeneration rule fails | 64%, 28 against 32 s | Likely |
| Trickster – Azata | 20 (16–22) | 21 (20–25) | 77% | The regeneration rule fails | 80%, 20 against 21 s | Likely |
| Aeon – Trickster | 20 (19–22) | 40 (34–54) | 100% | Zero State does nothing | 99%, 20 against 27 s | Likely |

The percentages count runs of this calculation. They say how much the inputs may be wrong before the answer changes, nothing about how often a player wins. Many first numbers lie between 14 and 19 seconds for the same reason: a few seconds of waiting, one burst that triggers Last Stand, 12 seconds of Last Stand, and the next hit.

The calculation is [kill-clock.js](kill-clock.js); `node kill-clock.js 4000` prints the table, and checks are added by name, for example `node kill-clock.js 4000 no-silence only=Lich`. Its random numbers are seeded, so the same command always gives the same table. When a number is measured in game, change it there and run it again.

### The Divination Wizard Swarm

The [Diviner](swarm-diviner.md) in the seat of the Sword Saint. Its HP, saves, spell DCs, initiative and level-9 slots were measured in game, the Accord of Balance (+2 to all scores, +20 HP) included, which flatters it a little.

| Pair | First needs | Second needs | First is ahead | Check run | Result of the check | Verdict |
|---|---:|---:|---:|---|---|---|
| Wizard Lich – Diviner Swarm | 21 (17–22) | 72 (53–90) | 100% | Deadly Magic does not silence it | 82%, 21 against 63 s | Likely |
| Sorcerer Lich – Diviner Swarm | 22 (18–23) | 144 (109–179) | 100% | Deadly Magic does not silence it | 100%, 22 against 133 s | Clear |
| Angel – Diviner Swarm | 17 (16–23) | 390 (301–462) | 100% | Phoenix Gift does not work | 100%, 17 against 187 s | Clear |
| Diviner Swarm – Gold Dragon | 16 (15–18) | 29 (25–39) | 100% | Only 1 plain spell a round from each body | 40%, 29 against 27 s | Likely |
| Diviner Swarm – Azata | 24 (23–456) | 434 (238–never) | 81% | Only 1 plain spell a round from each body | 75%, 24 against 426 s | Likely |
| Diviner Swarm – Aeon | 15 (14–15) | 35 (29–47) | 100% | Only 1 plain spell a round from each body | 97%, 18 against 35 s | Clear |
| Diviner Swarm – Trickster | 15 (15–16) | 174 (116–269) | 100% | Only 1 plain spell a round from each body | 100%, 18 against 173 s | Clear |
| Diviner Swarm – Sword Saint Swarm | 15 (15–16) | 30 (28–30) | 100% | Only 1 plain spell a round from each body | 100%, 22 against 30 s | Likely |

- **Points:** 0.25 + 0 + 0 + 0.75 + 0.75 + 1 + 1 = 3.75 of 7, the same 5.4 as the Sword Saint. It wins more easily against the Gold Dragon and the Aeon and less surely against the Azata. The duel of the two Swarms is not in any score.
- **The Wizard Lich depends on two things here.** If Deadly Magic does not silence the bodies, he is ahead in 82% of the runs. If nothing keeps him on his feet when Tsunami hits, the duel is even (50%), so his kit now has Boots of Outbreak and a Scroll of Freedom of Movement. If both go wrong, he loses (8%). The Sorcerer takes half of every Tsunami: 100% without the silence, 89% without an answer to the knock-down.
- **The character in the test game has no lawful weapon.** The table gives the main the Axiomatic Bleed Heavy Crossbow +5 in the second set. Without it the Azata is ahead in 61% of the runs.

### Inputs

| Build | HP and recovery | Damage | Protection |
|---|---|---|---|
| Both Lich builds | 392 + 76; Restore Undead to full (Wizard 2, Sorcerer any open slot); temporary HP equal to the largest hit; phylactery once | Feast of Blood on every living enemy: 456 with the Grandmaster's Rod (6 a day), 313 Bolstered and Empowered, 133 plain; skeleton 7 arrows of about 15; summons 20-60 a round | Damage reduction 10; no critical hits, fire or negative energy; 8 images; Deadly Magic 5 rounds; the Sorcerer takes half damage from weapons |
| Angel | 353; Phoenix Gift and 2 renewals; 6 quickened heals of 160, 6 Potions of Heal; comes back once after her death with full HP and without buffs (1 round dead, 1 round out of reach) | Storm of Justice ×8: 127 to 201 by target, 315 to 525 with the rod; Word spells ×13: a failed Will save against DC 39, with −3 on the save, kills | Incorporeal, 50% miss chance without True Seeing; saves 49/46/51; resistance 10 to unholy and holy |
| Diviner Swarm (measured in game) | 487 and five clones of 467 to 487; 20 a round each | 1 standard spell a round from each body, 1 free one from the main, 3 quickened ones from each of clones 1 to 4: Tsunami ×30 for 84/42, Meteor Swarm ×12 for 112/56 that burns through fire immunity, 6 of these spells with a Grandmaster's Rod for 216/108 and 288/144; six auras of about 66 a round | No damage from ordinary weapons; area damage ×1.5; no critical hits, fire or negative energy; damage reduction 20 |
| Gold Dragon | 395 + 20; 6 Potions of Heal | Dragon Storm 900/450 twice, Meteor Swarm 480/240 ×4, breath 375/187 a round, half as much again with Dragon Might | Dragon Pride: 10 hits halved, renewed twice; no critical hits |
| Swarm (measured in game, plus the Bracers of Slaughter on the main) | 428 and five clones of about 415; 20 a round each | 28 weapon attacks a round, about 45 + 2d6 force each; six auras of about 66 a round | No damage from ordinary weapons; area damage ×1.5; Scroll of Death Ward on every body; Magic Nullification against the Angel |
| Azata | 314; 45 a round, Lay On Hands 60 as the swift action | 6 attacks a round, +54/+54/+54/+49/+44/+39, about 90 + 3d10 force each; without smite (Gold Dragon, Angel) +43 and about 67 | Regeneration until a lawful hit; area damage halved; damage reduction 5 to 15; Death Ward; saves rolled twice |
| Aeon | 352 with Perfect Form, + 20; 6 Potions of Heal | Supernova ×3 for 34 a round each (57 with the rod), Tsunami 84/42 (216/108 with the rod), summons 40-110 a round; a second standard cast a round once Aeon's Bane runs, which takes his first or second swift action | 2 casts that are Edicts of Invulnerability (30 s each) or Black Holes; Zero State twice; no critical hits |
| Trickster | 293 + 20 | 4 attacks a round, about 55 + 2d6 + 3d10 force, critical hits ×6 | Trick Fate 18 s, three times; no critical hits |

Every main character has Last Stand (12 s); the start delays follow the [start order](duel-rules-and-mechanics.md#start-of-the-fight). Every caster has 2 Grandmaster's Rods and 2 Greater Quicken rods. Damage during a 2-second cast can stop it ([concentration](duel-rules-and-mechanics.md#cooldowns-and-cast-times)). An attacker loses part of its swings to a caster who walks away: up to 35% for one unit, up to 12% for the Swarm.

Every kit is assumed to have an answer to [being knocked down](duel-rules-and-mechanics.md#knock-downs): Boots of Outbreak, the Freedom of Movement spell or a scroll of it. The Wizard Lich and the Gold Dragon both have Inspirational Leader (+6 initiative and concentration).

Left out: terrain and exact positions, the 40-foot push of Tsunami, renewed mirror images, the Aeon's Heal, and two things that help everybody equally: the Tome of Ancient Perfection, and the Vile Ichor of Undying Mold, a random Midnight Isles potion that gives one more life with 50 HP.

### Other checks

| Question | Answer |
|---|---|
| What if only the main body counted, not the clones? | Both Lich builds and the Angel still beat the Swarm in every run. The Azata needs 22 s against it instead of 105, still behind its 17. The Gold Dragon would pull ahead of the Sword Saint (63%) |
| What if the Swarm spreads out and only half of the bodies attack? | The Wizard Lich needs 23 instead of 19 s, the Swarm 63 instead of 42. Same verdict |
| What if the Swarm uses Magic Nullification against every caster? | It gains nothing: rods and Deadly Magic pass through it, and the Swarm loses its own spell buffs. Gold Dragon 56% instead of 81%, Aeon 98% instead of 100%; the Diviner still wins every run with the six spells of its Grandmaster's Rods, 18 against 30 s |
| What if a Lich has 1 rod of each kind instead of 2? | The Wizard is ahead in 88% of the runs against the Gold Dragon and in 96% to 100% against the others, the Sorcerer in 85% and in 99% to 100% |
| What if the Wizard Lich follows his old guide, INT first with 252 HP? | 79% against the Gold Dragon, 99% to 100% against the others |
| What if the Angel does not come back after her death? | Both Lich builds need 14 seconds for her instead of 31, and the Gold Dragon 54 instead of 68. If Phoenix Gift fails as well, her duel with him is even (48%) |
| Does it matter by how much a build wins initiative? | No, only the order does. Being first is worth up to 5 seconds, once |
| What if the Gold Dragon has no Inspirational Leader (66 instead of 72)? | Then the Wizard Lich (67) silences him before his first storm and is ahead in 100% of the runs, 15 against 27 s, and in 97% without the phylactery. The Sword Saint Swarm is ahead in 98% |
| What if a knock-down cannot be stopped, except by the Azata and the Swarms? | The Wizard Lich drops to 50% against the Diviner Swarm, the Sorcerer to 89%. No other pair changes sides or verdict |
| What if summons deal half the damage? | Every verdict stays the same |
| Which verdicts sit on the line? | Angel – Swarm (96% in the check run, 95% is needed), Swarm – Aeon (in the check run the Aeon needs 28 s, and 27 is the limit), Swarm – Gold Dragon (81%), Angel – Azata (74%) and Trickster – Azata (77%): 75% is needed there. However they fall, the first three places stay, the Swarm can at most draw level with the Gold Dragon, and the last three stay the last three |

## Lawful weapons

The [duel rules](duel-rules-and-mechanics.md#duel-rules) fix each kit before the opponent is known. A second weapon set costs nothing, so every kit now holds a lawful weapon: 1 point of lawful damage a round switches the Azata's regeneration off, and she dies if she is more than 44 below 0 HP.

| Build | What it carries | Against the Azata with it | Without it |
|---|---|---|---|
| Both Lich builds | Deadeye for the skeleton; Axiomatic Bleed Heavy Crossbow +5 for True Strike and 1 shot | Clear win: 14 against 44 s (Wizard), 65 s (Sorcerer) | Likely loss: 185 and 191 s against 48 and 80 s |
| Angel | The same crossbow | Close: 38 against 258 s, but ahead in only 74% of the runs | Close, 36%: her Word spells kill through regeneration |
| Gold Dragon | The same crossbow | Clear win: 24 against 49 s | Likely loss |
| Swarm | One clone with Tidebringer (+5 axiomatic trident) or the Axiomatic Holy Glaive +5 | Clear win: 17 against 105 s | Likely loss |
| Aeon | The same crossbow | Likely loss: 43 against 28 s | Likely loss |
| Trickster | Tidebringer in the second set, for the last hit | Likely win: 20 against 21 s, ahead in 77% of the runs | Likely loss |

Without such a weapon every build in this table except the Angel is behind her in every run. The verdict is still "likely", because the check run, in which the regeneration rule fails, turns most of these duels around. The column "If nobody brings a lawful weapon" in the [results](#results) shows the scores if nobody had thought of it: only the points against the Azata change. Copies and sources are in [item availability](item-availability.md); the full list of counters is on [her page](azata-paladin.md#what-beats-it).

## Attempts to refute the winner

Checked against the code, the data and the clock on 2026-12-22, none of it in game.

| Attempt | Result |
|---|---|
| Resist unholy damage | Only the Angel path does, by 10 a hit, and one Midnight Isles artifact in the glasses slot, by 20 a hit. One Feast deals 313 to 456: holds |
| Save, spell resistance, spell immunity, Spell Turning | No save against the damage; spell resistance is not asked; the area is not aimed at a unit; rods and Deadly Magic pass Magic Nullification: holds |
| Interrupt him | Only his standard cast can be stopped (d20 + 47). The free and the quickened one land at once: holds |
| Dispel him with Zero State | It takes images, critical immunity and True Seeing, not the damage or the healing: holds |
| The silence of Deadly Magic fails | The Angel becomes nearly an even match (64% for the Wizard, 67% for the Sorcerer), the Diviner Swarm gets closer for the Wizard (82%), the others stay at 81% or more: **real dependence** |
| Knock him down (Tsunami, another Lich's Domain of the Hungry Flesh) | Without an answer the Wizard is even with the Diviner Swarm (50%). Boots of Outbreak and a Scroll of Freedom of Movement are the answer: **the kit needs them** |
| Restore Undead fails | 88% to 100% for the Wizard, 85% to 100% for the Sorcerer: holds |
| Silence, Restore Undead and temporary HP all fail | The Angel wins (34% for the Wizard, 20% for the Sorcerer without his incorporeal form and safe casts as well). Against the others at least 84% for the Wizard and 76% for the Sorcerer: holds except against the Angel and the Diviner Swarm (13% for the Wizard, 14% for the Sorcerer, or 84% if his incorporeal form works) |
| The phylactery fails | The Gold Dragon becomes an even match (53% for the Wizard, 50% for the Sorcerer), the others stay at 95% or more: **real dependence** |
| No Bolster Spell and no Empower Spell, and Restore Undead fails | 21% against the Angel, 31% against the Gold Dragon, 83% against the Azata: **the metamagic feats are needed** |
| An opponent who is undead too | Feast of Blood does nothing: **real gap**, open only to another Lich |

Not refuted, but not proven either: no part of this has been seen in a game log. The three facts to test first are on the [Lich page](lich-divination-wizard.md#limits-and-open-questions).

## The Lich against the two Swarms

For information only: the question behind this sheet was the strongest build without the Swarm path.

- **For the Lich:** one Feast hits most bodies at once, for 684 each with the rod. All six Last Stands start in the first seconds and end together 12 seconds later, and the next Feast finishes the bodies. That takes 19 seconds.
- **For the Swarm:** it acts first and empties him within seconds, but he has Last Stand, a full heal, temporary HP from every Feast and the phylactery. That takes 42 seconds.
- **What the Swarm can do:** keep the bodies apart and stay out of one area. It gains seconds, not the duel. No item or spell was found that takes much off unholy damage.
- **Against the Diviner Swarm** the same Feasts need 21 seconds, 25 if the bodies stand far apart. All six casters act before him, but the first Feast silences most of them and the next ones keep them silent. In its fastest tenth of the runs the Swarm needs 53 seconds, and only 15 if the silence fails. Far apart and without the silence he is ahead in 75% of the runs.

## What moved from the first version

Until 2026-12-22 this sheet judged duels in turns, by counting tools on a checklist. Its order was the Swarm, then the Lich and the Aeon together, then the Trickster.

- **Lich: now first.** His old opening, Corrupt Magic, comes back from every mask. The first version had missed Feast of Blood and Restore Undead. In real time his free, quickened and standard cast land within 2 seconds.
- **Swarm: from first to fifth, second among the old four.** Its lead came from a high initiative total and from the number of units. In real time only the order of initiative counts, and six bodies side by side are six targets for one area.
- **Aeon: from second to last, level with the Trickster.** The targeted spells that carried it come back from masks, little damage is left, and its extra cast a round starts only after the first or second swift action.
- **Trickster: still last.** Trick Fate lasts 18 seconds and does nothing against damage that asks for no roll.
- **New:** the second Lich, the Angel, the Gold Dragon and the Azata were not scored before.

Among the old four alone the scores would be Lich 10.0, Swarm 6.7, Aeon 2.5 and Trickster 0.8.

## Inevitable Excess rules

The scores use each guide's loadout. Under the rules of the Inevitable Excess DLC itself there are two ways to start.

- **Imported character:** the DLC imports a main-campaign save from before Threshold together with its inventory, gold, companions and pets, and the mythic path cannot be changed. This is the route the item counts assume, so an imported character can carry the guides' loadouts and the scores above stand. Whether the import raises the character to level 20 and MR10 has not been checked.
- **New character:** is created at level 1, raised to level 20 and MR10 in a level-up dialog (checked in game 2026-12-21), and has only what the DLC sells or contains. That case is not scored. The Azata does not work there, because Indomitable Life is a main-campaign relic, and a Lich lacks his mask and his phylactery.
- **Swarm Size:** at the start of the DLC a player whose path is Swarm-that-Walks, in a campaign that has not reached Chapter 6, gets a start effect worth 12,100 Swarm strength. Size 15 needs 12,000, so the Swarm begins at Size 15 with five clones in either case. The effect is applied once, when the opening dialog ends; a new character must take Swarm at MR8 in the level-up dialog before that (Size 15 confirmed in game on 2026-12-21).

### What a new character can get

| | Items |
|---|---|
| Sold in the DLC | Headbands +6 (Vast Intelligence, Mental Perfection), belts +6 (including Physical Perfection), Cloak of Resistance +6, Ring of Protection +6, Bracers of Armor +7, Amulet of Natural Armor +6, Goggles of Pure Sight, Gloves of Enduring Wizard, Cloth of Heavy Fortification, +5 weapons including a Heavy Pick +5, Deadeye, Tidebringer, scrolls including Death Ward and Greater Dispel Magic |
| In the DLC's chests (recount 2026-12-21) | Boots of Perfect Grounding, Flawless Cloak of Resistance +7, Flawless Belt of Physical Perfection +8, Flawless Headband of Mental Perfection +8, Grandmaster's Rod, a Greater Quicken rod, Belt of Physical Perfection +8, Cloak of Resistance +7, Headband of Mental Perfection +8 |
| Not in the DLC | Razmir's Mask, Draven's Hat, Robe of the Seven Sins, Sin Mage's Staff, Wind Breath, Greater Extend and Greater Persistent rods, Ring of Triumphant Advance, Ring of Evasion, Bane of Spirit, Death's Consonant, Engraved Lucky Bracers, Bracers of Slaughter, Heartstone, Swarmbane Clasp, Indomitable Life, Embroidered Gloves, Axiomatic Bleed Heavy Crossbow +5, the Lich's phylactery |

How much gold a new character can spend has not been checked. The duel rules do not use this DLC-only view: items are capped by what one playthrough of the whole game gives ([item availability](item-availability.md)).

## Not scored

Looked at on 2026-12-22 and left out, because none can pass the Lich:

| Candidate | Why it is behind |
|---|---|
| Other Lich merges: Arcanist, Witch, Exploiter Wizard, Overwhelming Mage | The same two spells decide, so they land close behind. None has the Divination school's fixed 20 together with metamagic at normal speed on every cast, and the Overwhelming Mage only adds spell penetration, which Feast of Blood does not need |
| Divination Wizard / Demon | Its best area (Abyssal Storm) deals far less than the areas of the first four; targeted spells come back from masks; no second life |
| Dual-Cursed Oracle / Angel | Scored in the form of the [Angel Oracle](angel-oracle.md). War Sight rolls three dice for initiative and does not replace a fixed 20 |
| Magic Deceiver / Azata with Aivu | Its fused targeted spells are turned back. It could use the Azata's song, but in banded mail it risks arcane spell failure, and its saves are weak: the Paladin does the same better |
| Sword Saint / Mutation Warrior through Trickster to Legend | Legend is offered only right after Mythic Hero 2 and removes the mythic levels; very high initiative, no second life |
| Sword Saint / Gold Dragon | The same breath, but without the Wizard's 9th-level spells |
| Kineticists | Blasts and the damage of a kinetic blade come back from masks |
| Devil, taken at MR8 on top of Azata or Aeon | Keeps the Azata's song but loses Incredible Might and the last superpower; its own powers are targeted or mind-affecting |
| Other classes with the Azata's song | Fighter: more damage, weak Reflex and Will saves, no smite, no swift healing. Archer: the Swarm makes half its shots miss. Casters: lower saves and armor |

These verdicts come from reading path features, spell lists and item effects; none of these builds was put through the kill clock.
