# Duel score sheet

Scores for a **duel of one player against one player, in real time with pause**, under the [duel rules](duel-rules-and-mechanics.md). This is the measure that decides which build is the strongest; boss fights are only a side note on the build pages. The two characters on the Swarm path are scored with the same sheet for comparison.

A score answers one question: of the 7 duels against the other builds, how many should this build win? 10 means all of them. It is calculated from the game's rules and the guides' numbers. It is not a win rate, and no such duel has been played. The winner's main spells were tested in game against monsters on 2026-12-22 and work as calculated ([results](undead-sorcerer-fan-lich.md#test-results)).

## Results

| Place | Build | Points in 7 duels | **Score** | If nobody brings a lawful weapon | With the Diviner Swarm in the field | With the undead Gold Dragon in the field |
|---:|---|---:|---:|---:|---:|---:|
| 1 | [Undead Sorcerer / Lich](undead-sorcerer-lich.md) | 6.5 | **9.3** | 8.2 | 9.3 | 8.9 |
| 2 | [Divination Wizard / Lich](lich-divination-wizard.md) | 5.5 | **7.9** | 6.8 | 7.5 | 7.1 |
| 3 | [Angel Oracle](angel-oracle.md) (outline) | 4.75 | **6.8** | 6.8 | 6.8 | 6.8 |
| 4 | [Gold Dragon Wizard](gold-dragon-wizard.md) (outline) | 4.0 | **5.7** | 4.6 | 5.7 | 6.4 (undead version) |
| 5 | [Swarm Sword Saint](swarm-sword-saint.md), for comparison | 3.75 | **5.4** | 4.3 | — | 5.4 |
| 5 | [Swarm Diviner](swarm-diviner.md), for comparison | 3.75 | **5.4** | — | 5.4 | — |
| 6 | [Undying Azata](azata-paladin.md) (Paladin) | 1.5 | **2.1** | 7.1 | 2.5 | 2.5 |
| 7 | [Aeon Wizard](aeon-divination-wizard.md) | 1.0 | **1.4** | 1.4 | 1.4 | 1.4 |
| 7 | [Trickster Sword Saint](trickster-sword-saint.md) | 1.0 | **1.4** | 0.7 | 1.4 | 1.4 |

The field has eight seats, and one of them belongs to a Swarm. The main score puts the Sword Saint there, the next-to-last column the [Diviner](#the-divination-wizard-swarm). Each Swarm is scored against the same seven opponents. The last column gives the Gold Dragon's seat to his [undead version](#the-undead-gold-dragon), who was made to beat a Lich.

- **The strongest build is a Lich, and the best Lich is the Undead Sorcerer**, whichever Swarm is in the field. Both Lich builds are ahead of every living opponent. Feast of Blood allows no save against its damage, ignores spell resistance, hits whole groups and, clicked on the ground, is not turned back by Razmir's Mask. Restore Undead heals them to full, free every 6 seconds.
- **Only one duel separates the two Lich builds: the one against each other.** Against everybody else both have 5.5 points. The Sorcerer beats the Wizard in 100% of the runs ([why](#the-duel-of-the-two-liches)): an open slot is the spell he needs, and in Incorporeal Form almost nothing the Wizard has prepared hurts him. If that duel did not count, they would be level.
- **His two closest duels in this field:** the Gold Dragon, 18 against 24 seconds, where he loses about 1 run in 8; and the Angel, 32 against 58 seconds, which gets much closer if Deadly Magic does not silence her (72%).
- **Only the undead can meet him as equals.** A Gold Dragon who turns undead for the fight is ahead of him in 58% of the runs and of the Wizard in 90%, but he loses to the Angel and to both Swarms. In the field he comes to 6.4, behind the Angel.
- **Neither Swarm is first any more.** Six bodies take one and a half times the damage of every area, all at the same moment, and the four builds above them fight with areas. The Diviner beats the Sword Saint in every run, but both end up with the same points.
- **The Azata is a surprise weapon.** If no opponent carries a lawful weapon, she is ahead of everyone except the Angel in every run. The column for that case still counts these as likely wins only, because one rule carries all of them that nobody has seen in game: regeneration below 0 HP. If a test confirms it, that column gives her 9.3 and the first place. One lawful weapon in the second weapon set ends all this, and it costs nothing, so the main score assumes that everybody has one ([lawful weapons](#lawful-weapons)).

Points that each build in the first column takes from the build at the top:

| | Sorcerer Lich | Wizard Lich | Angel | Gold Dragon | Swarm | Azata | Aeon | Trickster | Sum |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Sorcerer Lich | — | 1 | 0.75 | 0.75 | 1 | 1 | 1 | 1 | **6.5** |
| Wizard Lich | 0 | — | 0.75 | 0.75 | 1 | 1 | 1 | 1 | **5.5** |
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
| Sorcerer Lich – Wizard Lich | 66 (34–160) | never (never–never) | 100% | Incorporeal Form does not work | 99%, 72 against never s | Clear |
| Sorcerer Lich – Angel | 32 (26–43) | 58 (51–73) | 100% | Deadly Magic does not silence her | 72%, 39 against 45 s | Likely |
| Sorcerer Lich – Gold Dragon | 18 (16–29) | 24 (23–35) | 87% | The phylactery does not restore him | 53%, 18 against 18 s | Likely |
| Sorcerer Lich – Swarm | 19 (17–23) | 113 (52–130) | 100% | Restore Undead does not work | 100%, 19 against 39 s | Clear |
| Sorcerer Lich – Azata | 14 (13–16) | 117 (63–144) | 100% | The skeleton does nothing | 100%, 23 against 117 s | Clear |
| Sorcerer Lich – Aeon | 17 (16–17) | 162 (127–195) | 100% | Restore Undead does not work | 100%, 16 against 75 s | Clear |
| Sorcerer Lich – Trickster | 16 (16–17) | 120 (54–144) | 100% | Restore Undead does not work | 100%, 16 against 51 s | Clear |
| Wizard Lich – Angel | 31 (25–38) | 57 (49–68) | 96% | Deadly Magic does not silence her | 65%, 38 against 42 s | Likely |
| Wizard Lich – Gold Dragon | 18 (16–28) | 24 (23–35) | 90% | The phylactery does not restore him | 54%, 18 against 18 s | Likely |
| Wizard Lich – Swarm | 19 (16–23) | 42 (36–55) | 100% | Restore Undead does not work | 100%, 19 against 34 s | Clear |
| Wizard Lich – Azata | 14 (13–16) | 45 (38–56) | 100% | The skeleton does nothing | 98%, 18 against 40 s | Clear |
| Wizard Lich – Aeon | 14 (13–14) | 87 (70–113) | 100% | Restore Undead does not work | 100%, 14 against 67 s | Clear |
| Wizard Lich – Trickster | 14 (13–14) | 66 (51–86) | 100% | Restore Undead does not work | 100%, 14 against 50 s | Clear |
| Angel – Gold Dragon | 28 (17–64) | 68 (50–99) | 88% | Phoenix Gift does not work | 65%, 30 against 38 s | Likely |
| Angel – Swarm | 17 (16–22) | 167 (128–215) | 100% | Magic Nullification stops her rods too | 96%, 29 against 168 s | Clear |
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
| Wizard Lich – Diviner Swarm | 21 (17–23) | 74 (54–96) | 100% | Deadly Magic does not silence it | 85%, 21 against 66 s | Likely |
| Sorcerer Lich – Diviner Swarm | 18 (17–23) | 219 (172–270) | 100% | Deadly Magic does not silence it | 100%, 19 against 207 s | Clear |
| Angel – Diviner Swarm | 17 (16–19) | never (never–never) | 100% | Phoenix Gift does not work | 100%, 17 against never s | Clear |
| Diviner Swarm – Gold Dragon | 16 (15–18) | 29 (25–39) | 100% | Only 1 plain spell a round from each body | 40%, 29 against 27 s | Likely |
| Diviner Swarm – Azata | 24 (23–456) | 434 (238–never) | 81% | Only 1 plain spell a round from each body | 75%, 24 against 426 s | Likely |
| Diviner Swarm – Aeon | 15 (14–15) | 35 (29–47) | 100% | Only 1 plain spell a round from each body | 97%, 18 against 35 s | Clear |
| Diviner Swarm – Trickster | 15 (15–16) | 174 (116–269) | 100% | Only 1 plain spell a round from each body | 100%, 18 against 173 s | Clear |
| Diviner Swarm – Sword Saint Swarm | 15 (15–16) | 30 (28–30) | 100% | Only 1 plain spell a round from each body | 100%, 22 against 30 s | Likely |

- **Points:** 0.25 + 0 + 0 + 0.75 + 0.75 + 1 + 1 = 3.75 of 7, the same 5.4 as the Sword Saint. It wins more easily against the Gold Dragon and the Aeon and less surely against the Azata. The duel of the two Swarms is not in any score.
- **The Wizard Lich depends on two things here.** If Deadly Magic does not silence the bodies, he is ahead in 85% of the runs. If nothing keeps him on his feet when Tsunami hits, the duel is about even (41%), so his kit has Boots of Outbreak and a Scroll of Freedom of Movement. If both go wrong, he loses (9%).
- **The Sorcerer does not:** in Incorporeal Form Tsunami does nothing to him, and Meteor Swarm only half of its fire. The Swarm's best answer is **Sunburst**, 87 divine damage to an undead, 225 with the Grandmaster's Rod. The character in the save has not learned it. With 5 on every body he is still ahead in 100% of the runs, and in 99% if the silence fails too.
- **The character in the test game has no lawful weapon.** The table gives the main the Axiomatic Bleed Heavy Crossbow +5 in the second set. Without it the Azata is ahead in 61% of the runs.

### The duel of the two Liches

Feast of Blood does nothing to an undead, so this pair was first left out and counted half a point each. It has been calculated since, with everything that still hurts an undead ([list](duel-rules-and-mechanics.md#undead-opponents)), and it decides the first place.

| | Sorcerer | Wizard |
|---|---|---|
| Tsunami, up to 288 (144 after a Fortitude save) | Any slot of level 9, with Heighten Spell also of level 10, DC 39 | 1 prepared, and it does nothing to an incorporeal target |
| Explosive Runes, up to 72 without a save | About 11 slots of levels 3 and 4 | 10 prepared: his only spell that hurts the Sorcerer in full |
| Skeleton and summons | Arrows; summons 20 to 60 a round | Half of the arrow damage, nothing from summons |
| Restore Undead | Any slot of level 7, with Heighten Spell also of levels 8 to 10 | 2 prepared |
| Silence | Deadly Magic, 5 rounds, also on a quickened Slow | The same, and he acts first |

The Wizard would have to prepare most of his slots for this one opponent to change that, and the kit is fixed before the opponent is known. The Sorcerer does not have to choose. One large guess is in the numbers: Explosive Runes go off 2 seconds after the cast, so every second one is counted as a miss.

| What if | The Sorcerer is ahead in | Seconds he needs |
|---|---:|---:|
| Nothing fails | 100% | 66 |
| Incorporeal Form does not work | 99% | 72 |
| The Sorcerer has no Heighten Spell | 100% | 88 |
| Every Explosive Runes hits | 100% | 66 |
| No Explosive Runes hits | 100% | 65 |
| Deadly Magic does not silence | 100% | 91 |
| Restore Undead does not work | 100% | 59 |
| The phylacteries do not work | 99% | 33 |
| Explosive Runes always hit, and no Incorporeal Form | 89% | 70 |
| No Restore Undead and no Incorporeal Form | 90% | 60 |
| Explosive Runes always hit, and the phylacteries do not work | 72% | 40 |
| Explosive Runes always hit, no Restore Undead and no Incorporeal Form | 65% | 65 |

Every failure counts for both sides. One alone changes nothing. With the worst two or three together the duel gets close, and he is still ahead in more than half of the runs. Incorporeal Form lasts 20 rounds, once a day; the numbers include its end.

### The undead Gold Dragon

A [Gold Dragon with ten Bloodseeker levels](gold-dragon-wizard.md#the-undead-gold-dragon) can be undead for a whole fight. He was made to refute the first place: Feast of Blood does nothing to him, and his breath counts double against a Lich. This table puts him in the seat of the ordinary Gold Dragon.

| Pair | First needs | Second needs | First is ahead | Check run | Result of the check | Verdict |
|---|---:|---:|---:|---|---|---|
| Undead Gold Dragon – Sorcerer Lich | 24 (23–30) | 26 (22–34) | 58% | The Lich's Explosive Runes always hit | 57%, 24 against 25 s | Close |
| Undead Gold Dragon – Wizard Lich | 25 (23–32) | 46 (29–100) | 90% | The Lich's Explosive Runes always hit | 63%, 25 against 29 s | Likely |
| Angel – Undead Gold Dragon | 18 (16–30) | 73 (55–104) | 97% | Phoenix Gift does not work | 85%, 19 against 38 s | Likely |
| Gold Dragon – Undead Gold Dragon | 36 (23–54) | 38 (23–56) | 53% | No Dragon Pride | 55%, 20 against 20 s | Close |
| Swarm – Undead Gold Dragon | 18 (17–21) | 25 (16–32) | 82% | The smaller kit of the Swarm guide | 54%, 19 against 19 s | Likely |
| Undead Gold Dragon – Azata | 24 (22–29) | 31 (27–40) | 93% | No Dragon Pride | 70%, 23 against 27 s | Likely |
| Undead Gold Dragon – Aeon | 18 (16–24) | 70 (57–82) | 100% | No Dragon Pride | 99%, 18 against 48 s | Clear |
| Undead Gold Dragon – Trickster | 14 (13–16) | 33 (26–44) | 100% | No Dragon Pride | 100%, 14 against 26 s | Clear |
| Diviner Swarm – Undead Gold Dragon | 16 (15–19) | 32 (25–40) | 96% | Only 1 plain spell a round from each body | 62%, 24 against 30 s | Likely |

- **Points in that seat:** 0.5 + 0.75 + 0.25 + 0.25 + 0.75 + 1 + 1 = 4.5 of 7, a score of 6.4. That is more than the 5.7 of the ordinary Gold Dragon, because two of the seven opponents are Liches.
- **The first three places stay:** Sorcerer 8.9, Wizard Lich 7.1, Angel 6.8, then he.
- **His edge is thin.** Without Dragon Pride the Sorcerer is ahead in 97% of the runs. Without Carrion Form both Liches beat him (88% and 92%). On the other side, without his phylactery the Sorcerer has only 8%.
- The numbers of this build are estimates from the feat and item lists; its level-by-level route is not worked out.

### Inputs

| Build | HP and recovery | Damage | Protection |
|---|---|---|---|
| Both Lich builds | 412 + 76 (Sorcerer 79); Restore Undead to full (Wizard 2, Sorcerer any slot of level 7, or higher with Heighten Spell); temporary HP equal to the damage of the hit, replaced by every new one; phylactery once | Feast of Blood on every living enemy: 456 with the Grandmaster's Rod (6 a day; 342 for the Sorcerer's standard cast), 313 Bolstered and Empowered, 133 plain. Against undead Tsunami up to 288 and Explosive Runes up to 72. Skeleton 7 arrows of about 15; summons 20-60 a round | Damage reduction 10; no critical hits, fire or negative energy; 8 images; Deadly Magic 5 rounds; the Sorcerer in Incorporeal Form (the first 2 minutes) takes nothing from Tsunami, auras and summons and half from enchanted weapons and ordinary energy |
| Angel | 353; Phoenix Gift and 2 renewals; 6 quickened heals of 160, 6 Potions of Heal; comes back once after her death with full HP and without buffs (1 round dead, 1 round out of reach) | Storm of Justice ×8: 127 to 201 by target, 315 to 525 with the rod; Word spells ×13: a failed Will save against DC 39, with −3 on the save, kills | Incorporeal in Sun Form (33 rounds, can be cast again), 50% miss chance without True Seeing; saves 49/46/51; resistance 10 to unholy and holy |
| Diviner Swarm (measured in game) | 487 and five clones of 467 to 487; 20 a round each | 1 standard spell a round from each body, 1 free one from the main, 3 quickened ones from each of clones 1 to 4: Tsunami ×30 for 84/42, Meteor Swarm ×12 for 112/56 that burns through fire immunity, 6 of these spells with a Grandmaster's Rod for 216/108 and 288/144; six auras of about 66 a round | No damage from ordinary weapons; area damage ×1.5; no critical hits, fire or negative energy; damage reduction 20 |
| Gold Dragon | 395 + 20; 6 Potions of Heal | Dragon Storm 900/450 twice, Meteor Swarm 480/240 ×4, breath 375/187 a round, half as much again with Dragon Might | Dragon Pride: 10 hits halved, renewed twice; no critical hits |
| Swarm (measured in game, plus the Bracers of Slaughter on the main) | 428 and five clones of about 415; 20 a round each | 28 weapon attacks a round, about 45 + 2d6 force each; six auras of about 66 a round | No damage from ordinary weapons; area damage ×1.5; Scroll of Death Ward on every body; Magic Nullification against the Angel |
| Azata | 314; 45 a round, Lay On Hands 60 as the swift action | 6 attacks a round, +54/+54/+54/+49/+44/+39, about 90 + 3d10 force each; without smite (Gold Dragon, Angel) +43 and about 67 | Regeneration until a lawful hit; area damage halved; damage reduction 5 to 15; Death Ward; saves rolled twice |
| Aeon | 352 with Perfect Form, + 20; 6 Potions of Heal | Supernova ×3 for 34 a round each (57 with the rod), Tsunami 84/42 (216/108 with the rod), summons 40-110 a round; a second standard cast a round once Aeon's Bane runs, which takes his first or second swift action | 2 casts that are Edicts of Invulnerability (30 s each) or Black Holes; Zero State twice; no critical hits |
| Trickster | 293 + 20 | 4 attacks a round, about 55 + 2d6 + 3d10 force, critical hits ×6 | Trick Fate 18 s, three times; no critical hits |

Every main character has Last Stand (12 s); the start delays follow the [start order](duel-rules-and-mechanics.md#start-of-the-fight). Every caster has 2 Grandmaster's Rods and 2 Greater Quicken rods. A new silence replaces the old one, even with a shorter roll. Damage during a 2-second cast can stop it ([concentration](duel-rules-and-mechanics.md#cooldowns-and-cast-times)). An attacker loses part of its swings to a caster who walks away: up to 35% for one unit, up to 12% for the Swarm.

Every kit is assumed to have an answer to [being knocked down](duel-rules-and-mechanics.md#knock-downs): Boots of Outbreak, the Freedom of Movement spell or a scroll of it. The Wizard Lich and the Gold Dragon both have Inspirational Leader (+6 initiative and concentration).

Left out: terrain and exact positions, the 40-foot push of Tsunami, renewed mirror images, the Aeon's Heal, and two things that help everybody equally: the Tome of Ancient Perfection, and the Vile Ichor of Undying Mold, a random Midnight Isles potion that gives one more life with 50 HP.

### Other checks

| Question | Answer |
|---|---|
| What if only the main body counted, not the clones? | Both Lich builds and the Angel still beat the Swarm in every run. The Azata needs 22 s against it instead of 105, still behind its 17. The Gold Dragon would pull ahead of the Sword Saint (63%) |
| What if the Swarm spreads out and only half of the bodies attack? | The Sorcerer Lich needs 23 instead of 19 s, the Swarm 113 as before. Same verdict |
| What if the Swarm uses Magic Nullification against every caster? | It gains nothing: rods and Deadly Magic pass through it, and the Swarm loses its own spell buffs. Gold Dragon 56% instead of 81%, Aeon 98% instead of 100%; the Diviner still wins every run with the six spells of its Grandmaster's Rods, 18 against 30 s |
| What if a Lich has 1 rod of each kind instead of 2? | Against the Gold Dragon the Sorcerer is ahead in 85% of the runs and the Wizard in 88%, against all other living opponents in at least 95% and 93% |
| What if the Wizard Lich follows his old guide, INT first with 252 HP? | 76% against the Gold Dragon, at least 93% against the other living opponents |
| What if the Angel does not come back after her death? | The Sorcerer Lich needs 14 seconds for her instead of 32, and the Gold Dragon 54 instead of 68. If Phoenix Gift fails as well, her duel with him is even (48%) |
| Does it matter by how much a build wins initiative? | No, only the order does. Being first is worth up to 5 seconds, once |
| What if the Gold Dragon has no Inspirational Leader (66 instead of 72)? | Then the Wizard Lich (67) silences him before his first storm and is ahead in 100% of the runs, 15 against 27 s, and in 97% without the phylactery. The Sword Saint Swarm is ahead in 98%. Nothing changes for the Sorcerer, who acts later in both cases |
| What if a knock-down cannot be stopped, except by the Azata and the Swarms? | The Wizard Lich drops to 41% against the Diviner Swarm; the Sorcerer stays at 100%, because Tsunami cannot touch him. The undead Gold Dragon would lose his edge: the Sorcerer has 98% against him, the Wizard 40%. No other pair changes sides or verdict |
| What if summons deal half the damage? | Every verdict stays the same |
| What if the Sorcerer's Incorporeal Form does not work at all? | 99% against the Wizard, 87% against the Gold Dragon, 100% against the others. Every verdict in the main table stays the same |
| What if the Sorcerer has no Heighten Spell, like the character in the test game? | His slots of levels 9 and 10 then hold no Feast and no Restore Undead. 94% against the Angel, 87% against the Gold Dragon, 100% against the others, the Wizard Lich included; the undead Gold Dragon gets to 65%. Every verdict stays the same |
| What if the favored class counts, 20 HP more for every build added up by hand? | It is missing in all of them; only the two Swarms were read in game. With it (1,000 runs a pair) no verdict changes: the Sorcerer has 84% against the Gold Dragon and 40% against the undead one |
| Which verdicts sit on the line? | Angel – Swarm (96% in the check run, 95% is needed), Swarm – Aeon (in the check run the Aeon needs 28 s, and 27 is the limit), Swarm – Gold Dragon (81%), Angel – Azata (74%) and Trickster – Azata (77%): 75% is needed there. However they fall, the first three places stay, the Swarm can at most draw level with the Gold Dragon, and the last three stay the last three |

## Lawful weapons

The [duel rules](duel-rules-and-mechanics.md#duel-rules) fix each kit before the opponent is known. A second weapon set costs nothing, so every kit now holds a lawful weapon: 1 point of lawful damage a round switches the Azata's regeneration off, and she dies if she is more than 44 below 0 HP.

| Build | What it carries | Against the Azata with it | Without it |
|---|---|---|---|
| Both Lich builds | Deadeye for the skeleton; Axiomatic Bleed Heavy Crossbow +5 for True Strike and 1 shot | Clear win: 14 against 117 s (Sorcerer), 14 against 45 s (Wizard) | Likely loss: 193 against 105 s and 185 against 49 s |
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
| Save, spell resistance, spell immunity, Spell Turning | No save against the damage; spell resistance is not asked; the area is placed on the ground, because [a click on a mask wearer is turned back](duel-rules-and-mechanics.md#razmirs-mask-and-spell-turning); rods and Deadly Magic pass Magic Nullification: holds |
| Interrupt him | The Sorcerer's casts cannot be stopped (Arcane Apotheosis, +100 on the check), the Wizard's only in the standard cast (d20 + 47). Without Arcane Apotheosis the Sorcerer has at least 99%, and 83% against the Gold Dragon: holds |
| Dispel him with Zero State | It takes images, critical immunity, True Seeing and Incorporeal Form, not the damage or the healing: holds |
| The silence of Deadly Magic fails | The Angel becomes nearly an even match (72% for the Sorcerer, 65% for the Wizard). Against the other living opponents the Sorcerer stays at 83% or more, the Wizard at 85%: **real dependence** |
| Knock him down (Tsunami, another Lich's Domain of the Hungry Flesh) | Without an answer the Wizard has 41% against the Diviner Swarm. Boots of Outbreak and a Scroll of Freedom of Movement are the answer: **the kit needs them** |
| Restore Undead fails | The Sorcerer stays at 86% or more against every living opponent, the Wizard at 88%: holds |
| Silence, Restore Undead and temporary HP all fail | The Angel wins (the Sorcerer has 31%, the Wizard 33%), and the Wizard loses to the Diviner Swarm as well (16%, the Sorcerer 100%). Against the others at least 83% and 84%: holds except against these two |
| The phylactery fails | The Gold Dragon becomes an even match (53% for the Sorcerer, 54% for the Wizard), the other living opponents stay at 93% or more: **real dependence** |
| No Bolster Spell and no Empower Spell, and Restore Undead fails | The Sorcerer has 39% against the Angel and 34% against the Gold Dragon, the Wizard 20% and 29%: **the metamagic feats are needed** |
| Damage that an incorporeal undead takes in full: holy, divine, force | The Angel and the Gold Dragon have it and are his two closest duels. Sunburst gives it to every Wizard and Sorcerer: the best user, the [Diviner Swarm](#the-divination-wizard-swarm), gets to 1% if the silence fails too: holds |
| An opponent who is undead too | Feast of Blood does nothing. Two kinds exist: another Lich, whom the Sorcerer beats, and a Bloodseeker in Carrion Form. As a [Gold Dragon](#the-undead-gold-dragon) he is slightly ahead of the Sorcerer (58%) and beats the Wizard (90%): **real gap**, but it does not cost the first place |

Not refuted. The parts tested in game on 2026-12-22 hold: the damage of Feast of Blood after a successful save, its metamagic, Restore Undead as the free spell and the silence ([results](undead-sorcerer-fan-lich.md#test-results)). A whole duel has not been played. What is still open is on the [winner's page](undead-sorcerer-lich.md#limits-and-open-questions).

## The Lich against the two Swarms

For information only: the question behind this sheet was the strongest build without the Swarm path.

- **For the Lich:** one Feast hits most bodies at once, for 684 each with the rod. All six Last Stands start in the first seconds and end together 12 seconds later, and the next Feast finishes the bodies. That takes 19 seconds.
- **For the Swarm:** it acts first and empties him within seconds, but he has Last Stand, a full heal, temporary HP from every Feast and the phylactery. That takes 113 seconds against the Sorcerer and 42 against the Wizard.
- **What the Swarm can do:** keep the bodies apart and stay out of one area. It gains seconds, not the duel. No item or spell was found that takes much off unholy damage.
- **Against the Diviner Swarm** the same Feasts need 18 seconds for the Sorcerer and 21 for the Wizard, and 23 and 25 if the bodies stand far apart. All six casters act before him, but the first Feast silences most of them and the next ones keep them silent. The Swarm needs 219 seconds for the Sorcerer and 74 for the Wizard. Far apart and without the silence the Wizard is ahead in 78% of the runs, the Sorcerer in 100%.

## What moved from the first version

Until 2026-12-22 this sheet judged duels in turns, by counting tools on a checklist. Its order was the Swarm, then the Lich and the Aeon together, then the Trickster.

- **Lich: now first.** His old opening, Corrupt Magic, comes back from every mask. The first version had missed Feast of Blood and Restore Undead. In real time his free, quickened and standard cast land within 2 seconds. The first real-time version of the same day had both Lich builds level at 8.6, because it left their own duel out.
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

Looked at on 2026-12-22 and left out, because none can clearly pass the Lich:

| Candidate | Why it is behind |
|---|---|
| Other Lich merges: Arcanist, Witch, Exploiter Wizard, Crossblooded Sorcerer, Overwhelming Mage | The same two spells decide, so they land close behind. Only an Undead-bloodline Sorcerer with all 20 levels has Incorporeal Form, open slots and a second full bloodline together. The Arcanist has flexible slots and metamagic at normal speed, but no Incorporeal Form, and he needs INT and CHA. The Crossblooded Sorcerer gets 1 power of the two bloodlines at each level, knows fewer spells and has −2 on Will saves. The Overwhelming Mage only adds spell penetration, which Feast of Blood does not need |
| Geomancer (Undead bloodline) / Lich | Not behind but about equal: extra damage with every spell in 4 of 6 terrains, 3 feats less. Ahead of the undead Gold Dragon in 66% instead of 43% of the runs, and no verdict changes ([comparison](undead-sorcerer-lich.md#geomancer-or-no-archetype)) |
| Divination Wizard / Demon | Its best area (Abyssal Storm) deals far less than the areas of the first four; targeted spells come back from masks; no second life |
| Dual-Cursed Oracle / Angel | Scored in the form of the [Angel Oracle](angel-oracle.md). War Sight rolls three dice for initiative and does not replace a fixed 20 |
| Magic Deceiver / Azata with Aivu | Its fused targeted spells are turned back. It could use the Azata's song, but in banded mail it risks arcane spell failure, and its saves are weak: the Paladin does the same better |
| Sword Saint / Mutation Warrior through Trickster to Legend | Legend is offered only right after Mythic Hero 2 and removes the mythic levels; very high initiative, no second life |
| Sword Saint / Gold Dragon | The same breath, but without the Wizard's 9th-level spells. Its best form, with ten Bloodseeker levels, is calculated as the [undead Gold Dragon](#the-undead-gold-dragon) |
| Ghost Rider 14 (Cavalier) in front of any path | The only other regeneration a player can have. Spiritual Bond has no counter, but the mount pays for it: every hit that would take the rider below 1 HP comes out of the mount's 200 to 300 HP, and the same areas hit the mount. One more life for 14 class levels |
| Kineticists | Blasts and the damage of a kinetic blade come back from masks |
| Devil, taken at MR8 on top of Azata or Aeon | Keeps the Azata's song but loses Incredible Might and the last superpower; its own powers are targeted or mind-affecting |
| Other classes with the Azata's song | Fighter: more damage, weak Reflex and Will saves, no smite, no swift healing. Archer: the Swarm makes half its shots miss. Casters: lower saves and armor |

These verdicts come from reading path features, spell lists and item effects; none of these builds was put through the kill clock.
