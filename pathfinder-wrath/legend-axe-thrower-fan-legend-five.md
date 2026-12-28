# Mutation Warrior 15 / Sword Saint 19 / Sacred Huntsmaster 2 / Paladin 2 / Scaled Fist 2, Legend — the character "Fan Legend Five"

A Legend of level 40 who throws two axes, one of them the Throwing Axe of Silence. Built in the game on 2026-12-27 (Inevitable Excess, Unfair, crusade automode on, real time with pause), from the [calculated plan](legend-axe-thrower-five-classes.md). No Oracle.

**Place 6 of 13 in the [ranking](duel-score-sheet.md#ranking-of-all-builds) with 5.4 of 10,** from [duels with the full buffs](#duels-with-the-full-buffs) on 2026-12-27 and 2026-12-28. He wins most duels against Fan Devil, Fan Bow Dragon, Fan Lich, Fan Demon, Fan Axe and Fan Azata. Even with Fan Dragon Saint. He loses most against Fan Swarm Five, Fan Angel, Fan Aeon, Fan Swarm Caster and Fan Ghost.

## Which save to load

**"Fan Legend Five READY 6"** (`Manual_359`): level 40, Legend MR3, rested, light suit and all gear on, spells memorized, the game's own AI off, Perfect Strike off, no buffs running. He stands in the camp of Threshold with the Accord of Balance (+2 on all six scores, +20 HP). His wolf is levelled as far as 2 levels of Inquisitor allow (level 2) and wears spare gear.

**Do not rest there without need.** Every rest outdoors at Threshold adds 30 Abyssal Corruption.

## How to play him

1. Load the save and save to a new slot.
2. Out of combat click **Important Buffs** (the star), wait, then **Normal Buffs**. If one is missing, press both once more.
3. **Against a caster change into the plate now,** after the buffs: Living Fortress and Calming Warden are in the pack. In plate 35% of his Magus spells would fail, so the buffs come first.
4. Start within 9 m (30 feet) of the enemy. The rules do the rest.
5. **If a character of the player's kind lies on the ground and is not dead, order the attack again** ([why](duel-rules-and-mechanics.md#when-a-unit-dies)). Monsters die at 0 HP.

## Two suits

He changes before the fight; armor cannot be changed in combat.

| | Light | Plate |
|---|---|---|
| Pieces | Haramaki of Divine Guidance, Cloth of Heavy Fortification | [Living Fortress](duel-score-sheet.md#living-fortress), Calming Warden |
| AC with all buffs, while he throws | **74, 83** | 47, 54 |
| Fortitude, Reflex, Will | 71, 71, 58 | 67, 67, 54 |
| Worn against | Fan Axe, Fan Bow Dragon, Fan Azata, Fan Swarm Five, Fan Dragon Saint | Everybody else: a quarter less damage, damage reduction 10 |

In the light suit he lost both duels against Fan Aeon and both against Fan Angel, in 18 to 22 seconds. Against Fan Lich the light suit won 2 of 2 and the plate 1 of 2.

Combat Expertise adds its 9 AC only while he attacks.

## Automatic rules

| # | Rule | Only if | Does |
|---:|---|---|---|
| 1 | Free cast: Potion of Align Weapon (Lawful) | The enemy sings the [Song of Defiance](azata-estoc-fan-azata.md) | Every weapon is lawful for 3 minutes, the throws go on |
| 2 | Lawful crossbow, one shot, back to the axes | The singer lies below 0 HP and the potion does not run | Kills the singer |
| 3 | Close to the Abyss, Combat Expertise on | One of them is off | Combat Expertise costs a thrower nothing |
| 4 | Free cast: Scroll of Echolocation | The enemy has Winds of Vengeance and his own Echolocation is gone | |
| 5 | Free cast: Potion of Heal | HP below 75% | 150 HP |
| 6 | Smite Evil | An evil enemy with more than 460 HP and without Last Stand. Characters of the player's kind wear [the mask that sends it back](duel-rules-and-mechanics.md#razmirs-mask-and-spell-turning) | Once a fight |
| 7 | Swift: Arcane Accuracy | A throw of the full attack can miss (by attack bonus minus AC) | INT modifier to hit for 1 round, 1 of 18 points of the arcane pool. Every swift action ends Arcane Strike |
| 8 | Deadly Aim on or off | By attack bonus minus AC | 9 to hit for 18 damage |
| 9 | Walk closer, full attack with both axes | | |

The file is [mods/wrath-tactics-fan-legend-five.json](mods/wrath-tactics-fan-legend-five.json), written by [make-legend-five-rules.js](mods/duel-test/make-legend-five-rules.js).

## Buffs

| Button | Buffs |
|---|---|
| **Important** | Magus: Greater Magic Weapon on both axes, Shield. Scrolls: True Seeing, Death Ward, Freedom of Movement, Echolocation, Legendary Proportions (with 1 Dinosaur Bone), Fiery Body, Foresight, Heroic Invocation, Blessing of Luck and Resolve. Potions of Greater Heroism and Barkskin. Switches on Enduring Blade, Bane, Ghost Touch, Holy and Shocking Burst |
| **Normal** | Greater Mutagen (DEX and CON), Arcane Weapon, Haste, Reduce Person. Scrolls of Vampiric Shadow Shield and Prayer. Potion of Align Weapon (Lawful). Switches on Rapid Shot, Combat Expertise, Close to the Abyss |

Press Important first: Reduce Person has to come after Legendary Proportions. The settings file is [mods/buff-it-2-fan-legend-five.json](mods/buff-it-2-fan-legend-five.json).

## Numbers

| | Without gear | With gear | All buffs, light | All buffs, plate |
|---|---:|---:|---:|---:|
| HP | 457 | 657 | 817 + 23 temporary | 817 + 23 temporary |
| AC | 21 | 50 | 74 | 47 |
| Fortitude, Reflex, Will | 42, 34, 34 | 63, 60, 55 | 71, 71, 58 | 67, 67, 54 |
| Initiative, and always 20 | +24 | +52 | +55 | +55 |
| STR, DEX, CON, INT, WIS, CHA | 11, 32, 18, 18, 17, 20 | 21, 42, 28, 28, 27, 30 | 25, 50, 36, 28, 25, 28 | the same |
| First throw, Deadly Aim on | – | +60 | +72 | +72 |
| Speed | 30 feet | 50 feet | 80 feet | 70 feet |

- **A full attack is 14 throws:** 4 of the main hand, 3 additional ones, 1 from Haste, 6 of the second axe. Critical on 18 to 20.
- **Base attack bonus 34,** caster level 19 for the Magus spells.
- **He acts first against everybody but** Fan Swarm Five (72 to 83 seen), most bodies of Fan Swarm Caster (73 to 86) and Fan Aeon (80 seen, 57 and a roll).

## Picks

Aasimar (Musetouched), male, Pickpocket, Iomedae, Lawful Good, the portrait of Sepal Lorentus. STR 7, DEX 17 + 2, CON 13, INT 14, WIS 13, CHA 14 + 2. DEX goes up at levels 4 to 36, CON at level 40. The complete plan with every spell is [build-legend-five.json](mods/duel-test/build-legend-five.json): with it the duel mod [builds him again in 1 minute](mods/duel-test/README.md#building-a-character-without-the-screen).

| Level | Class | Picks |
|---:|---|---|
| 1 | Fighter (Mutation Warrior) 1 | Point-Blank Shot, Precise Shot |
| 2 | Fighter 2 | Weapon Focus (Throwing Axe) |
| 3 | Fighter 3 | Two-Weapon Fighting; Mutagen |
| 4 | Fighter 4 | Weapon Specialization (Throwing Axe) |
| 5 | Fighter 5 | Rapid Shot; Weapon Training (Thrown) |
| 6 | Fighter 6 | Improved Two-Weapon Fighting |
| 7 | Fighter 7 | Deadly Aim; Preserve Organs |
| 8 | Fighter 8 | Greater Weapon Focus (Throwing Axe) |
| 9 | Fighter 9 | Improved Critical (Throwing Axe); **Trained Initiative**; Weapon Training rank 2 |
| 10 | Fighter 10 | Point-Blank Master (Throwing Axe) |
| 11 | Fighter 11 | Greater Two-Weapon Fighting; Spontaneous Healing |
| 12 | Fighter 12 | Greater Weapon Specialization (Throwing Axe) |
| 13 | Fighter 13 | Improved Precise Shot; **Fighter's Reflexes**; Weapon Training rank 3 |
| 14 | Fighter 14 | Hammer the Gap |
| 15 | Fighter 15 | Improved Initiative; Greater Mutagen |
| 16 | Magus (Sword Saint) 1 | Chosen weapon **Gore** ([why](duel-rules-and-mechanics.md#sword-saint-details-seen-in-game)) |
| 17–20 | Magus 2–5 | Combat Expertise (17), Arcane Accuracy (18), Toughness (19), Blind Fight (20) |
| 21–25 | Magus 6–10 | Lightning Reflexes and Enduring Blade (21), Improved Lightning Reflexes (23), Iron Will (25) |
| 26–30 | Magus 11–15 | Improved Blind Fight (26), Improved Iron Will and Ghost Blade (27), Great Fortitude (29), Bane Blade (30) |
| 31–34 | Magus 16–19 | Improved Great Fortitude (31), Greater Blind Fight (32), Critical Focus and Devoted Blade (33) |
| 35 | Inquisitor (Sacred Huntsmaster) 1 | Double Slice; Good domain; Wolf |
| 36 | Inquisitor 2 | WIS on initiative |
| 37–38 | Paladin 1–2 | Clustered Shots (37); Smite Evil, Divine Grace |
| 39 | Monk (Scaled Fist) 1 | **Arcane Strike**; Dodge |
| 40 | Monk 2 | Crane Style; Evasion |

| MR | Picks |
|---:|---|
| 1 | Close to the Abyss, Last Stand |
| 2 | Two-Weapon Fighting (Mythic) |
| 3 | **Legend**: levels 21 to 40, no more mythic ranks |

- **Trained Initiative and Fighter's Reflexes** are advanced weapon trainings. They add the weapon training bonus (3, with the Gloves of Dueling 5) to initiative and to the Reflex save. Found while he was built; the calculated plan did not have them.
- **MR1 gives two picks,** so Close to the Abyss and Last Stand both fit.
- **Point-Blank Master:** without it every throw in reach of an enemy brings an attack of opportunity, and a Swarm has six bodies.

### Magus spells

| Level | Memorized |
|---|---|
| 1 | Shield ×4, Reduce Person ×3 |
| 2 | Mirror Image ×6 |
| 3 | Greater Magic Weapon ×3, Haste ×2, Displacement |
| 4 | Greater Invisibility ×3, Dimension Door ×2 |
| 5 | Vampiric Shadow Shield ×5 |
| 6 | True Seeing ×2, Greater Dispel Magic ×2 |

## Gear

As [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md#gear), with 3 scrolls each of Foresight and Prayer, 6 of Blessing of Luck and Resolve, 3 Potions of Haste and 3 of Align Weapon (Lawful) more in the pack. The list is [gear-legend-five.json](mods/duel-test/gear-legend-five.json), within [one normal playthrough](item-availability.md). The wolf wears the second Belt of Physical Perfection +8, the second Cloak of Resistance +7, a Headband of Mental Perfection +8 and an Amulet of Mighty Fists +5.

**Against a Swarm** put on the [Swarmbane Clasp](item-availability.md#weapons-tried-against-the-swarm-2026-12-28) before the fight, instead of the usual amulet; it lies in the pack of the save. Without it no weapon hurts the body of a Swarm.

## Duels with the full buffs

Fought on 2026-12-27 and 2026-12-28 with the [full buff set](duel-buffs.md), pets on both sides and the best rules known. **Place 6 of 13 with 5.4 of 10** ([ranking](duel-score-sheet.md#ranking-of-all-builds)).

| Opponent | Won | Lost | Drawn | Length |
|---|---:|---:|---:|---|
| [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) | 0 | 2 | 0 | 19 to 20 s |
| [Fan Ghost](trickster-bloodrager-fan-ghost.md) | 0 | 2 | 0 | 27 to 28 s |
| [Fan Swarm Five](swarm-five-classes.md) | 0 | 2 | 0 | 16 s |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | 0 | 4 | 0 | 19 to 22 s |
| [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md) | 3 | 3 | 0 | 18 to 24 s |
| [Fan Angel](angel-oracle-fan-angel.md) | 2 | 8 | 0 | 18 to 52 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | 2 | 0 | 0 | 45 to 46 s |
| [Fan Azata](azata-estoc-fan-azata.md) | 2 | 0 | 0 | 31 to 35 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | 3 | 1 | 0 | 20 to 36 s |
| [Fan Axe](legend-axe-thrower-fan-axe.md) | 2 | 0 | 0 | 21 to 23 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | 2 | 0 | 0 | 18 to 19 s |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | 2 | 0 | 0 | 17 s |
