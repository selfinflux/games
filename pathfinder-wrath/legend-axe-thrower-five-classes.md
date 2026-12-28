# Five classes, Legend — the axe thrower against the Gold Dragon's bow

**Built in the game on 2026-12-27: [Fan Legend Five](legend-axe-thrower-fan-legend-five.md).** That page has the save, the rules, the measured numbers and the duels. This one is the calculation he was planned with. Four picks changed while he was built: Trained Initiative (level 9), Fighter's Reflexes (13), Arcane Strike instead of Endurance (39), the last ability point in CON (40); and MR1 gave two picks, so he has Close to the Abyss as well.

Asked by the owner on 2026-12-26: the build that counters [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md), with a high AC, a high Reflex save, Evasion and strong damage, from any number of classes. Everything here is calculated from the measured numbers of [Fan Axe](legend-axe-thrower-fan-axe.md). The [route](#route-level-by-level) is ready.

**The answer: Magus (Sword Saint) 19 / Fighter (Mutation Warrior) 15 / Inquisitor (Sacred Huntsmaster) 2 / Paladin 2 / Monk (Scaled Fist) 2,** a Legend with the Throwing Axe of Silence. No Oracle.

| Opponent | He is ahead | With 3 less to hit, 10 less damage and 10 less AC | Fan Axe | He needs, she or he needs (median) |
|---|---:|---:|---:|---|
| **Fan Bow Dragon** | **97%** | 95% | 2% | 52 s, 220 s |
| Fan Dragon, breath only | 100% | 99% | 64% | 45 s, 299 s |
| Sorcerer Lich | 71% | 62% | 66% | 22 s, 36 s |
| Wizard Lich | 85% | 79% | 85% | 20 s, 39 s |
| Angel | 80% | 73% | 68% | 40 s, 58 s |
| Swarm | 0% | – | 0% | never, 18 s |
| Azata, Aeon, Trickster | 100%, 79%, 100% | –, 77%, – | | |

2,000 runs a pair, `node kill-clock.js 2000 only=LegendAxeFive-Dragon dragon=oracle-bow`. **Score 7.2,** place 5 with the Ranger / Oracle archer and the best of all builds without an Oracle ([ranking](duel-score-sheet.md#ranking-of-all-builds)).

**Another path does it with 20 levels:** the [Gold Dragon with throwing axes](gold-dragon-axe-thrower.md), calculated later the same day, is ahead of her in every run and scores 7.8.

## What each class is for

| Levels | Class | What it brings |
|---:|---|---|
| 19 | Magus (Sword Saint), chosen weapon Gore, not Throwing Axe ([why](duel-rules-and-mechanics.md#sword-saint-details-seen-in-game)) | Initiative always 20 plus INT, Arcane Accuracy (INT to hit), arcane weapon, INT on AC without armor (Canny Defense) |
| 15 | Fighter (Mutation Warrior) | Greater Mutagen (DEX +6, CON +4, natural armor +4), Weapon Training 3, with the Gloves of Dueling 5, on hit and damage, Greater Weapon Focus and Specialization, 8 feats |
| 2 | Inquisitor (Sacred Huntsmaster) | WIS on initiative. Without it he starts after the Wizard Lich and falls from 87% to 54% |
| 2 | Paladin | Divine Grace: CHA on all saves |
| 2 | Monk (Scaled Fist) | CHA on AC without armor, Evasion without a ring, +3 on every save |

**More classes do not help.** Single levels of Slayer, Ranger or Shifter bring +2 on Reflex and Fortitude each, but every level taken from the Fighter costs hits, and 19 levels of Sword Saint have to stay: without the fixed 20 the Lich and the Angel act first.

## Two suits

He changes before the fight; armor cannot be changed in combat.

| | No armor | [Living Fortress](duel-score-sheet.md#living-fortress) |
|---|---|---|
| Against | Gold Dragon with the bow, Swarm, Azata, Trickster | Liches, Angel, Aeon: their spells ask for no attack roll |
| AC | **78** | 52 |
| Why | Her best arrows have +56 and need a natural 20 | A quarter less damage, damage reduction 10 |

**AC 78:** 10, DEX 20, CHA 9, INT 8, Combat Expertise 9, Scrolls of Mage Armor and Mage Shield 4 each, Greater Mutagen 4, Shield of Faith 5, gear and feats as on Fan Axe 4, Reduce Person 1.

- **Combat Expertise is free for a thrower.** It gives 1 + a quarter of the base attack bonus as dodge AC and lowers every attack except ranged ones (`CombatExpertiseBuff`, seen on Fan Bow Dragon). It needs INT 13. Fan Axe and Fan Legend do not have it.
- **The Reflex save counts as much as the AC.** Above AC 60 her rules breathe instead of shooting, DC 62. With Reflex 59 he dodges 90% of the breaths and takes nothing. With 5 less he is ahead in 87% of the runs, with 10 less in 66%.
- **With the Living Fortress on he is ahead of her in 68% only:** AC 52 lets her shoot.

## Numbers, calculated

| | |
|---|---|
| HP, initiative | 728, 68 |
| Fortitude, Reflex, Will | 64, 59, 55 |
| To hit | +82 before Deadly Aim, base attack bonus 34 (Fan Axe +71) |
| A full attack | 12 throws, 9 with the silence axe |
| Damage of a hit | 87 with the silence axe, 39 with the other one, 16 more with Deadly Aim |

**Creation:** Aasimar, heritage Musetouched (DEX +2, CHA +2), **lawful good** because of the Paladin and the Monk. 25 points: STR 7, DEX 17 + 2, CON 12, INT 14, WIS 13, CHA 14 + 2; 9 increases in DEX, 1 in WIS.

**Gear** as [Fan Axe](legend-axe-thrower-fan-axe.md#gear), with Gloves of Dueling instead of the Embroidered Gloves (2 less on the saves, already taken off above).

## Route, level by level

**The owner chose him on 2026-12-26 as the next character to build.** Every feat was checked by script against its prerequisites, the bonus feat lists of the classes and the base attack bonus at that level: 33 picks, no problem. Not clicked through in the game yet.

**Deity Iomedae:** a Paladin needs one of eight deities, she is one of them. All levels are taken as lawful good. Weapon proficiency and heavy armor come from Fighter level 1, so no feat is needed for the axe or the Living Fortress.

| Level | Class | Feat | Class pick |
|---:|---|---|---|
| 1 | Fighter (Mutation Warrior) 1 | Point-Blank Shot | Precise Shot |
| 2 | 2 | | Weapon Focus (Throwing Axe) |
| 3 | 3 | Two-Weapon Fighting | Mutagen |
| 4 | 4 | | Weapon Specialization |
| 5 | 5 | Rapid Shot | Weapon Training: Thrown |
| 6 | 6 | | Improved Two-Weapon Fighting |
| 7 | 7 | Deadly Aim | Discovery: Preserve Organs |
| 8 | 8 | | Greater Weapon Focus |
| 9 | 9 | Improved Critical (Throwing Axe) | A second group, Thrown rises |
| 10 | 10 | | Point-Blank Master (Throwing Axe) |
| 11 | 11 | Greater Two-Weapon Fighting | Discovery: Spontaneous Healing |
| 12 | 12 | | Greater Weapon Specialization |
| 13 | 13 | Improved Precise Shot | A third group, Thrown rises |
| 14 | 14 | | Hammer the Gap |
| 15 | 15 | Improved Initiative | Discovery: **Greater Mutagen** (needs level 12, so this is the first chance) |
| 16 | Magus (Sword Saint) 1 | | Chosen weapon: **Gore**. The list has melee weapons only, so no Throwing Axe (seen in game on 2026-12-26). With the mythic ability Close to the Abyss the gore is an additional limb, and that keeps Canny Defense for a thrower |
| 17 | 2 | **Combat Expertise** | |
| 18 | 3 | | **Arcane Accuracy** |
| 19 | 4 | Toughness | |
| 20 | 5 | | Blind Fight |
| 21 | 6 | Lightning Reflexes | Enduring Blade |
| 23 | 8 | Improved Lightning Reflexes | |
| 25 | 10 | Iron Will | |
| 26 | 11 | | Improved Blind Fight |
| 27 | 12 | Improved Iron Will | Ghost Blade |
| 29 | 14 | Great Fortitude | |
| 30 | 15 | | Bane Blade |
| 31 | 16 | Improved Great Fortitude | |
| 32 | 17 | | Greater Blind Fight |
| 33 | 18 | Critical Focus | Devoted Blade |
| 34 | 19 | | Perfect Reflexes: initiative always 20 |
| 35 | Inquisitor (Sacred Huntsmaster) 1 | Double Slice | No animal companion; any domain |
| 36 | 2 | | Cunning Initiative |
| 37 | Paladin 1 | Clustered Shots | |
| 38 | 2 | | Divine Grace |
| 39 | Monk (Scaled Fist) 1 | Endurance | Dodge |
| 40 | 2 | | Crane Style; Evasion |

- **Ability increases:** DEX at levels 4 to 36, WIS at level 40.
- **Skills:** Use Magic Device and Perception every level, the rest in Mobility. Use Magic Device carries the scrolls.
- **Legend is his mythic path.** It raises the level cap from 20 to 40, so it has to be taken before level 21: MR1 **Last Stand**, MR2 **Two-Weapon Fighting (Mythic)**, MR3 **Legend**.

**Checked in the game:** INT and CHA count together for the AC without armor, and Combat Expertise costs a thrower nothing (AC 74 at the start of a fight, 83 while he throws); the initiative is 75 (55 and always 20) instead of 68; Arcane Accuracy works on the throws. Smite Evil from the Paladin is not in the numbers above; against Fan Lich it would add CHA to hit.

## The mixes that were compared

1,500 runs a pair, the better suit for each opponent, on the same terms. The numbers differ by a few points from the table above: no summons here, and the gloves not taken off the saves.

| Legend, 40 levels | Weapon | Bow Dragon | Sorcerer Lich | Wizard Lich | Angel |
|---|---|---:|---:|---:|---:|
| **Sword Saint 19 / Mutation Warrior 15 / Sacred Huntsmaster 2 / Paladin 2 / Scaled Fist 2** | axe | 99% | 64% | 87% | 79% |
| Sword Saint 19 / Sacred Huntsmaster 12 / Mutation Warrior 5 / Paladin 2 / Scaled Fist 2 | axe | 96% | 62% | 81% | 81% |
| Sword Saint 19 / Mutation Warrior 17 / Paladin 2 / Scaled Fist 2 | axe | 99% | 68% | 54% | 69% |
| Sword Saint 20 / Sacred Huntsmaster 16 / Paladin 2 / Scaled Fist 2 | axe | 89% | 54% | 75% | 62% |
| Sohei 20 / Mutation Warrior 16 / Sacred Huntsmaster 2 / Paladin 2 | axe | 99% | 56% | 79% | 55% |
| Sohei 20 / Sacred Huntsmaster 18 / Paladin 2 | axe | 98% | 55% | 82% | 50% |
| Sword Saint 19 / Mutation Warrior 15 / Sacred Huntsmaster 2 / Paladin 2 / Scaled Fist 2 | bow | 98% | 42% | 68% | 59% |
| Mutation Warrior 20 / Ranger 16 / Paladin 2 / Scaled Fist 2 | bow | 98% | 50% | 32% | 4% |
| Flamewarden 20 / Mutation Warrior 16 / Paladin 2 / Scaled Fist 2 | bow | 98% | 51% | 33% | 9% |
| Oracle 20 / Mutation Warrior 16 / Paladin 2 / Scaled Fist 2 | bow | 100% | 42% | 56% | 90% |
| Oracle 20 / Mutation Warrior 16 / Paladin 2 / Scaled Fist 2 | axe | 100% | 62% | 67% | 88% |

**With an Oracle** he gains 9 points against the Angel through the second life and loses 20 against the Wizard Lich, who acts before him.

## Not seen in the game yet

- Canny Defense, the Scaled Fist's CHA and Combat Expertise together on a thrower. All three were read from the game files.
- The base numbers: only Fan Axe was measured, the rest is the difference between the classes.
- Whether he hits her as often as calculated: Fan Axe brought her to 1 to 5 HP in her Last Stand in both trial duels, with 11 less to hit.
