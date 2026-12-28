# Oracle 20 / Gold Dragon MR10 with a bow — the character "Fan Bow Dragon"

The [Gold Dragon Oracle](gold-dragon-oracle-fan-dragon.md) with a longbow, built in game on 2026-12-26 (Inevitable Excess, Unfair, crusade automode on, real time with pause). She breathes at undead and shoots at everybody else. This page has what differs from [Fan Dragon](gold-dragon-oracle-fan-dragon.md); the path, the breath and the rest of the play are described there, the calculation in the [guide](gold-dragon-wizard.md#the-bow-for-archers).

- **She won all 8 trial duels in the game,** 2 each against [Fan Lich](undead-sorcerer-fan-lich.md), [Fan Angel](angel-oracle-fan-angel.md), [Fan Legend](legend-archer-fan-legend.md) and [Fan Axe](legend-axe-thrower-fan-axe.md) ([what was seen](#test-results)). Fan Dragon with the breath alone lost all 20 duels against Fan Legend.
- **Place 8 of 13 in the [ranking](duel-score-sheet.md#ranking-of-all-builds) with 3.7 of 10,** from [duels with the full buffs](#duels-with-the-full-buffs) from 2026-12-27 to 2026-12-29. She wins most duels against Fan Devil, Fan Lich, Fan Demon and Fan Axe. Even with Fan Angel and Fan Azata. She loses most against Fan Swarm Five, Fan Aeon, Fan Swarm Caster, Fan Dragon Saint, Fan Legend Five and Fan Ghost.
- **Fan Swarm Five, Fan Aeon and Fan Azata beat her.** Against Fan Demon and Fan Devil she wins most duels.
- **By the old calculation she was the best build with a single body against everybody** ([table](duel-score-sheet.md#one-build-against-everybody)). The duels did not confirm it.
- **She plays by herself,** like Fan Dragon: rules cast and shoot, two buttons put the buffs on.
- **Not tried:** fights against monsters.

## Which save to load

**"Fan Bow Dragon READY 1"** (`Manual_353`): rested, all gear on, the bow in hand, rods off, the game's own AI off, rules and buff buttons set, no buffs running. She stands alone in the camp of Threshold.

**In the pack:** 5 Potions of Heal, 6 Potions of Heroism, Greater, 6 Scrolls of Echolocation, 6 Scrolls of Shield. The starting gear was dropped.

## How to play her

### Automatic play

1. Load the save and save to a new slot.
2. Out of combat click **Important Buffs** (the star). Wait 19 seconds.
3. Click **Normal Buffs** right before the fight. Wait 12 seconds. The Scroll of Shield lasts 1 minute, the other short ones 2 minutes.
4. Walk up to the enemy, within 12 m. The fight runs alone. An order by hand always comes first.

### By hand

| Round | Free: the first spell | Swift | The rest of the round |
|---:|---|---|---|
| 1 | **Dragon Storm**, within 12 m of the enemy | **Dragon Might** | Full attack with the bow; against undead the breath, clicked on the ground beside the enemy |
| 2 and later | Heal below 80% of her HP, Dragon Pride when it is used up; against undead Bolstered Sunburst | Dragon Might, or below 55% Heal with the Greater Quicken Rod | The same |
| After her return from death | Dragon Pride, then Dragon Storm, then the Scroll of Echolocation if the enemy has Winds of Vengeance | Dragon Might once one of them is up | The same |

- **Dragon Storm is worth casting even if it hurts nobody:** its blessing gives her +10 to hit, on damage and on all saves for 1 minute.
- **Combat Expertise, Fighting Defensively, Deadly Aim and Rapid Shot stay on.** Combat Expertise costs a bow nothing: +7 AC, and the penalty to hit is for every attack but the ranged ones (`CombatExpertiseBuff`, type Ranged, all types except). Fighting Defensively costs 4 to hit for 5 AC.
- **The two defensive modes only count in a round in which she shoots.** When she breathes or heals her AC is 56, not 68.
- **Against somebody with more than 54 AC** switch Deadly Aim off: 7 more to hit are then worth more than 21 damage an arrow. The rules do it by themselves. Above 60 AC breathe instead.

## Automatic rules

| File | Use |
|---|---|
| [wrath-tactics-fan-bow-dragon.json](mods/wrath-tactics-fan-bow-dragon.json) | Everyday rules, in the save's own Wrath Tactics file: the breath for 2 or more enemies in reach, the bow for one. The first rule is a Potion of Align Weapon (Lawful) with the free spell of Razmir's Mask against an [Azata who sings](azata-estoc-fan-azata.md). Not tried against monsters yet |
| [rules-dragon-bow.json](mods/duel-test/rules-dragon-bow.json) | Duels, 20 rules: the breath against undead and against more than 60 AC, the bow against everybody else ([source](mods/duel-test/make-dragon-bow-rules.js)) |
| [rules-dragon-bow-only.json](mods/duel-test/rules-dragon-bow-only.json) | Duels, 17 rules: the bow against everybody, for a comparison |

## Buffs

**Added on 2026-12-27 for the [full buff set](duel-buffs.md),** all from scrolls and potions in the pack, read by the same two buttons. Important Buffs: Legendary Proportions (with 1 Dinosaur Bone), Fiery Body, Heroic Invocation, Blessing of Luck and Resolve, a Potion of Barkskin. Normal Buffs: Vampiric Shadow Shield. The numbers with these buffs are in [the table](duel-buffs.md#what-it-brought).

| Button | Buffs |
|---|---|
| **Important** (long, press first) | Oracle book: Death Ward, True Seeing, Effortless Armor, Shield of Faith, Winds of Vengeance. Dragon book: Foresight, Heroism, Greater, Aid. Scroll of Echolocation. Switched on: Rapid Shot, Deadly Aim, Combat Expertise, Fighting Defensively |
| **Normal** (short, right before contact) | Oracle book: Eaglesoul, Bestow Grace of the Champion, **Divine Power**. Dragon book: Righteous Might, Haste, **Dragon Pride**. **Scroll of Shield** |

The settings file is [mods/buff-it-2-fan-bow-dragon.json](mods/buff-it-2-fan-bow-dragon.json).

## Numbers

Read in game on 2026-12-26 with the order `sheet` of [Duel Test](mods/duel-test/README.md), with the Accord of Balance of the DLC (+2 to all abilities).

| Value | Rested, no buffs | Both buttons |
|---|---:|---:|
| HP | 576 | **616** and 53 temporary |
| STR / DEX / CON | 28 / 28 / 42 | 36 / 26 / 46 |
| INT / WIS / CHA | 33 / 28 / 30 | 33 / 28 / 30 |
| Saves: Fortitude / Reflex / Will | 51 / 44 / 44 | **67 / 60 / 58**, 10 more under Dragon Storm |
| AC | 39 | 56, **68** in a round in which she shoots, with Combat Expertise and Fighting Defensively |
| Flat-footed / touch AC | 35 / 17 | 49 / 28 |
| Initiative | +35 | +36, the best of three d20 |
| Base attack bonus | 25 | 25 |
| Bow, first arrow on the sheet | +39 | **+48** |
| Damage of an arrow | 1d8 + 24 | **2d6 + 34**, critical 18–20 ×3 |
| Arrows in a full attack | 9 | 9 |
| CMD | 56 | 69 |
| Spell resistance | 40 | 40 |
| Speed | 40 feet | 140 feet |
| Breath, DC | 60 | **62** |
| Dragon Storm / Dragon Wrath, DC | 38 / 37 | 38 / 37 |
| Bolstered Sunburst, DC | 34 | 34 |
| Oracle spells of level 6 / 7 / 8 / 9, DC | 30 / 31 / 32 / 33 | the same |
| Caster level, both books | 20 | 20 |
| Concentration, both books | 36 | 36 |

| Skill | No buffs | Both buttons | Skill | No buffs | Both buttons |
|---|---:|---:|---|---:|---:|
| Mobility | 27 | 35 | Lore (Nature) | 21 | 25 |
| Athletics | 14 | 33 | Lore (Religion) | 19 | 23 |
| Perception | 34 | 38 | Persuasion | 33 | 37 |
| Knowledge (Arcana) | 34 | 38 | Stealth | 15 | 19 |
| Knowledge (World) | 24 | 28 | Trickery | 15 | 23 |
| | | | Use Magic Device | 33 | 37 |

### Her attack bonus in a fight

**The sheet leaves out two penalties.** Deadly Aim (7 at base attack bonus 25) and Rapid Shot (2) only come in when she shoots.

| Switched on, with Dragon Storm (+10) | First arrows | Against AC 37 | AC 54 | AC 60 | AC 70 |
|---|---:|---:|---:|---:|---:|
| Deadly Aim and Fighting Defensively | +45 | 95% | 60% | 30% | 5% |
| Fighting Defensively only | +52 | 95% | 95% | 65% | 15% |
| Neither | +56 | 95% | 95% | 85% | 35% |

- **Seen in game:** 89 of 96 arrows hit Fan Legend (AC 37), 49 of 58 hit Fan Axe (AC 29; for part of those fights she was silenced, without Dragon Storm), 37 of 66 hit Fan Angel (AC 54) in the first trial.
- **Against a high AC she breathes instead.** By calculation a Demon archer with AC 60 is ahead of her in 96% of the runs if she shoots and in 6% if she breathes. The rules change over by themselves above 60 AC.
- **What counters her** is a high AC together with a high Reflex save, Evasion and strong damage: the arrows miss and the breath is dodged. The build for it is worked out: [five classes in one Legend](legend-axe-thrower-five-classes.md) (or, by calculation, a [Gold Dragon with throwing axes](gold-dragon-axe-thrower.md)), ahead of her in 97% by calculation, not built.

## Picks

### Creation

Aasimar, heritage Idyllkin; **lawful good**, deity Iomedae; Oracle, archetype **Enlightened Philosopher**, mystery **Battle**, curse **Hellbound**, cure spells; background Pickpocket. The curse of Fan Dragon, Powerless Prophecy, staggers in the first round of every fight, and somebody staggered makes no full attack.

| | STR | DEX | CON | INT | WIS | CHA |
|---|---:|---:|---:|---:|---:|---:|
| Level 1, 25 points | 10 | 13 | 19 | 13 | 11 | 16 |

CON at levels 4, 8, 12, 16 and 20. INT 13 is for Combat Expertise. Manyshot is open with DEX 13. Skills: Mobility 20 (half of it is damage of Killing Pace, and it raises Fighting Defensively), Perception, Persuasion, Use Magic Device and Knowledge (Arcana) 20 each.

### Feats and revelations

| Level | Pick |
|---:|---|
| 1 | Improved Initiative; revelation **War Sight** |
| 3 | Point-Blank Shot; revelation **Skill at Arms** (heavy armor) |
| 5 | Spell Focus: Evocation |
| 7 | Rapid Shot |
| 9 | Manyshot |
| 11 | Bolster Spell; revelation Iron Skin |
| 13 | Greater Spell Focus: Evocation |
| 15 | Toughness; revelation Battlefield Clarity |
| 17 | Deadly Aim |
| 19 | **Combat Expertise**; revelation Combat Healer |

### Mythic ranks

| MR | Picks |
|---:|---|
| 1 | First Ascension: Close to the Heavens; **Last Stand** |
| 2 | Improved Initiative (Mythic) |
| 3 | Path: Angel, spellbooks not merged; Inspirational Leader |
| 4 | Toughness (Mythic) |
| 5 | Rupture Restraints |
| 6 | **Deadly Aim (Mythic)** |
| 7 | Boundless Healing |
| 8 | Path: **Gold Dragon**; Emergency Potion; Overwhelming Breath |
| 9 | Favorite Metamagic: Bolstered; extra feats **Cautious Fighter** (+2 AC while Fighting Defensively), **Armor Focus (Heavy)**, **Improved Critical (Longbow)**; Empowered Breath |
| 10 | **Mythic Armor Focus (Heavy): Avoidance** (half the STR bonus to AC instead of DEX); Disrupting Breath, Scorching Breath |

**Spells:** the lists of [Fan Dragon](gold-dragon-oracle-fan-dragon.md#oracle-spells). Written into the Dragon book: **Bolstered Sunburst** and **Bolstered Cold Ice Strike** in slots of level 6. Bolstered Fire Storm is not written.

## Gear

As [Fan Dragon](gold-dragon-oracle-fan-dragon.md#gear): Razmir's Mask, Wind Master Helmet, Heartstone of the Night Hag Queen, Cape of Morta, Living Fortress, Robe of Runes, Scorching Bracers, Embroidered Gloves, Flawless Belt of Physical Perfection +8, Boots of Outbreak, Ring of Evasion. Different:

- **Weapon:** **Killing Pace**, a +5 speed composite longbow, in set 1. Since 2026-12-27 the **Axiomatic Bleed Heavy Crossbow +5** in set 4: one shot kills an [Azata who sings below 0 HP](azata-estoc-fan-azata.md#the-song-holds-only-until-somebody-takes-a-lawful-weapon), and her arrows cannot.
- **Ring:** **Hasting Expanse** instead of the Ring of Guiding Star: one more arrow for 4 initiative.
- **Against a Swarm:** [Swarmbane Clasp](item-availability.md#weapons-tried-against-the-swarm-2026-12-28) instead of the usual amulet. Without it no weapon hurts the body of a Swarm; it lies in the pack of the save: **put it on before a fight against a Swarm**.
- **Quick slots:** 2 Greater Quicken Rods, 2 Grandmaster's Rods, 1 Potion of Heal.

All within the [caps](item-availability.md). The list for the mod Duel Test is [gear-dragon-bow.json](mods/duel-test/gear-dragon-bow.json).

## Duels with the full buffs

Fought from 2026-12-27 to 2026-12-29 with the [full buff set](duel-buffs.md), pets on both sides and the best rules known. **Place 8 of 13 with 3.7 of 10** ([ranking](duel-score-sheet.md#ranking-of-all-builds)).

| Opponent | Won | Lost | Drawn | Length |
|---|---:|---:|---:|---|
| [Fan Ghost](trickster-bloodrager-fan-ghost.md) | 0 | 2 | 0 | 46 to 51 s |
| [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) | 0 | 2 | 0 | 56 to 57 s |
| [Fan Swarm Five](swarm-five-classes.md) | 0 | 2 | 0 | 31 to 32 s |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | 0 | 2 | 0 | 37 to 38 s |
| [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md) | 0 | 2 | 0 | 38 to 40 s |
| [Fan Legend Five](legend-axe-thrower-fan-legend-five.md) | 0 | 2 | 0 | 45 to 46 s |
| [Fan Angel](angel-oracle-fan-angel.md) | 2 | 2 | 0 | 218 to 412 s |
| [Fan Azata](azata-estoc-fan-azata.md) | 2 | 2 | 0 | 23 to 39 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | 2 | 0 | 0 | 15 s |
| [Fan Axe](legend-axe-thrower-fan-axe.md) | 2 | 0 | 0 | 25 to 30 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | 8 | 2 | 0 | 19 to 56 s |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | 6 | 4 | 0 | 19 to 70 s |

**Against Fan Angel** Dragon Pride decides: she has to win before it ends ([how these duels went](angel-oracle-fan-angel.md#duels-with-the-full-buffs)).

## Test results

**The results in this section are from before the full buffs and do not count any more** ([current ones](#duels-with-the-full-buffs)).

Trial duels on 2026-12-26 in the round arena, real time, nobody at the keys, all buffs up on both sides, 10 m apart at the start. Each pair is one duel in her game and one in the other's.

| Opponent | Winner | Length | Damage she / other | Her Last Stand | The other's first Last Stand or fall |
|---|---|---:|---:|---|---|
| Fan Legend | Fan Bow Dragon, twice | 46.4 s, 44.8 s | 3254 / 1414, 2946 / 1857 | —, 19.1 s | 7.4 s, 6.1 s |
| Fan Axe | Fan Bow Dragon, twice | 25.6 s, 25.8 s | 1779 / 1638, 1755 / 1526 | 17.6 s, 23.2 s | 12.8 s, 13.3 s |
| Fan Lich | Fan Bow Dragon, twice | 14.9 s, 21.0 s | 1607 / 375, 1946 / 515 | — | 2.9 s, 9.0 s |
| Fan Angel | Fan Bow Dragon, twice | 96.1 s, 65.3 s | 3102 / 1479, 3225 / 1093 | — | 30.3 s, 9.6 s |

**The longer series,** with the same settings:

| Opponent | Duels won | Length |
|---|---:|---|
| Fan Angel | 20 of 20 | 54 to 108 s, mostly 65 to 100 s |
| Fan Lich | 20 of 20 | 17 of them 15 s, the other three 26 to 27 s |
| Fan Legend | 4 of 4 | 41 to 47 s |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | 0 of 2 | 35 s each |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | 1 of 2 | 23 s, lost one after 55 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | 1 of 2 | 38 s, lost one after 46 s |
| [Fan Azata](azata-estoc-fan-azata.md) | 0 of 2, one drawn | 37 and 45 s |

What the first 8 trials showed:

- **She never died in them,** so her second life was not needed once.
- **Fan Axe came closest.** Both times she stood in Last Stand with 1 to 5 HP when he fell. In the first duel his axe silenced her for 17 seconds, which stops Heal and Dragon Storm but not the bow; in the second it never did.
- **Fan Lich falls to the breath,** as against Fan Dragon. Three arrows in 100 seconds hit his AC of 70 in a first trial, in which the rules let her shoot from 10 m instead of walking up; that duel was broken off and is not counted, and the rule was corrected.
- **Fan Angel acts first** and deals about 300 damage before Dragon Storm is up. The arrows then kill her twice; the breath fails against her Reflex save about every second time.
- **What the trials changed in the rules:** she walks to 6 m first; Deadly Aim no longer switches to and fro; potions from the pack are drunk with the free cast of Razmir's Mask while she is silenced.
