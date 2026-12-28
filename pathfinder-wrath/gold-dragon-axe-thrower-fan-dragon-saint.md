# Mutation Warrior 7 / Paladin 2 / Sword Saint 9 / Scaled Fist 2 / Gold Dragon — the character "Fan Dragon Saint"

A Gold Dragon who throws two axes, one of them the Throwing Axe of Silence. Built in the game on 2026-12-27 (Inevitable Excess, Unfair, crusade automode on, real time with pause), from the [calculated plan](gold-dragon-axe-thrower.md).

**Place 5 of 13 in the [ranking](duel-score-sheet.md#ranking-of-all-builds) with 6.3 of 10,** from [duels with the full buffs](#duels-with-the-full-buffs) from 2026-12-27 to 2026-12-29. He wins most duels against Fan Angel, Fan Devil, Fan Bow Dragon, Fan Lich, Fan Demon, Fan Axe and Fan Azata. Even with Fan Legend Five. He loses most against Fan Swarm Five, Fan Aeon, Fan Swarm Caster and Fan Ghost.

## Which save to load

**"Fan Dragon Saint READY 3"** (`Manual_358`): level 20, MR10, rested, light suit and all gear on, spells memorized, the game's own AI off, Perfect Strike off, no buffs running, the gold dragon portrait. He stands in the camp of Threshold with the Accord of Balance (+2 on all six scores, +20 HP).

**Do not rest there without need.** Every rest outdoors at Threshold adds 30 Abyssal Corruption.

## How to play him

1. Load `Manual_358` and save to a new slot.
2. Out of combat click **Important Buffs** (the star), wait, then **Normal Buffs**. If one is missing, press both once more.
3. **Against a caster change into the plate now,** after the buffs: Living Fortress and Calming Warden are in the pack. In plate 35% of his Magus spells would fail, so the buffs come first.
4. Start within 9 m (30 feet) of the enemy. The rules do the rest.
5. **If a character of the player's kind lies on the ground and is not dead, order the attack again** ([why](duel-rules-and-mechanics.md#when-a-unit-dies)). Monsters die at 0 HP.

## Two suits

He changes before the fight; armor cannot be changed in combat.

| | Light | Plate |
|---|---|---|
| Pieces | Haramaki of Divine Guidance, Cloth of Heavy Fortification | [Living Fortress](duel-score-sheet.md#living-fortress), Calming Warden |
| AC with all buffs | **71** | 45 |
| Fortitude, Reflex, Will | 53, 64, 48 | 49, 60, 44 |
| Worn against | Fan Axe | Everybody else: a quarter less damage, damage reduction 10 |

## Automatic rules

| # | Rule | Only if | Does |
|---:|---|---|---|
| 1 | Perfect Mind on | It is off | All his damage is holy: no damage reduction, but resistance to holy counts |
| 2 | Close to the Abyss, Combat Expertise on | One of them is off | Combat Expertise costs a thrower nothing |
| 3 | Free cast: Dragon Storm | The free spell of Razmir's Mask is ready, its blessing is not running | **+10 to hit, damage and saves for 1 minute,** twice a day; the throws go on |
| 4 | Free cast: Dragon Pride | It is used up and its pause of 1 minute is over | |
| 5 | Free cast: Scroll of Echolocation | The enemy has Winds of Vengeance and his own Echolocation is gone | |
| 6 | Free cast: Potion of Heal | HP below 75% | 150 HP |
| 7 | Smite Evil | An evil enemy with more than 460 HP and without Last Stand. Characters of the player's kind wear [the mask that sends it back](duel-rules-and-mechanics.md#razmirs-mask-and-spell-turning) | Once a fight |
| 8 | Dragon Might and the breath | The enemy is an undead within 9 m | A saving throw does not stop Disrupting Breath |
| 9 | Swift: Dragon Might | The throws hit anyway (attack bonus 3 or more above the AC with Deadly Aim) | Half as much damage again for 1 round, 4 times a day |
| 10 | Swift: Arcane Accuracy | Otherwise | INT modifier to hit, 1 point of the arcane pool |
| 11 | Deadly Aim on or off | By attack bonus minus AC | 7 to hit for 14 damage |
| 12 | Walk closer, full attack with both axes | | |
| 13 | Free cast: Potion of Align Weapon (Lawful); if it does not run, one shot with the lawful crossbow | The enemy sings the [Song of Defiance](azata-estoc-fan-azata.md) | Kills a singer below 0 HP. These rules stand at the top of the file |

The file is [mods/wrath-tactics-fan-dragon-saint.json](mods/wrath-tactics-fan-dragon-saint.json), written by [make-dragon-saint-rules.js](mods/duel-test/make-dragon-saint-rules.js).

## Buffs

| Button | Buffs |
|---|---|
| **Important** | From the Dragon book: Foresight, Greater Heroism, Aid. Magus: Shield. Scrolls: True Seeing, Death Ward, Freedom of Movement, Echolocation, Legendary Proportions (with 1 Dinosaur Bone), Fiery Body, Heroic Invocation. A Potion of Barkskin. Switches on Enduring Blade and Ghost Touch |
| **Normal** | From the Dragon book: Dragon Pride, Divine Power, Haste. Mutagen (DEX), Keen Edge on both axes, Arcane Weapon, Reduce Person. Scroll of Vampiric Shadow Shield. Potion of Align Weapon (Lawful). Switches on Rapid Shot, Combat Expertise, Close to the Abyss |

Blessing of Luck and Resolve is not in the list: a Gold Dragon is immune to it, because it is mind-affecting. Press Important first: Reduce Person has to come after Legendary Proportions. The settings file is [mods/buff-it-2-fan-dragon-saint.json](mods/buff-it-2-fan-dragon-saint.json).

## Numbers

| | With gear | All buffs, light | All buffs, plate |
|---|---:|---:|---:|
| HP | 420 | 460 + 81 temporary | 460 + 81 temporary |
| AC | 50 | 71 | 45 |
| Fortitude, Reflex, Will | 47, 54, 45 | 53, 64, 48 | 49, 60, 44 |
| Initiative | +49 | +52 | +52 |
| STR, DEX, CON, INT, WIS, CHA | 28, 42, 28, 28, 28, 30 | 32, 48, 32, 28, 26, 30 | the same |
| First throw | +51 | +66 | +66 |
| Breath DC | 56 | 59 | 59 |
| Speed | 50 feet | 80 feet | 70 feet |

- **A full attack is 12 throws:** 4 of the main hand, 3 additional ones, 1 from Haste, 4 of the second axe. Critical on 18 to 20 with Keen Edge.
- **Spell resistance 40** from the dragon.
- Without gear: 320 HP, AC 21, saves 26/29/24, initiative +27.

- **Dragon book:** caster level 20, spontaneous, 4 slots on levels 1 to 8, 3 on level 9, 2 on level 10. It has no Heal.
- **Gold Dragon Form is not used:** it takes the weapons and the potions away.

## Picks

Aasimar (Musetouched), male, Pickpocket, Iomedae, Lawful Good. STR 7, DEX 17 + 2, CON 16, INT 14, WIS 11, CHA 10 + 2; every increase in DEX. The Gold Dragon lifts every score to at least 18 and gives DEX another 8.

| Level | Class | Picks |
|---:|---|---|
| 1 | Fighter (Mutation Warrior) 1 | Point-Blank Shot, Precise Shot |
| 2 | Fighter 2 | Weapon Focus (Throwing Axe) |
| 3 | Fighter 3 | Two-Weapon Fighting; Mutagen |
| 4 | Fighter 4 | Weapon Specialization (Throwing Axe) |
| 5 | Fighter 5 | Rapid Shot; Weapon Training (Thrown) |
| 6 | Fighter 6 | Improved Two-Weapon Fighting |
| 7 | Fighter 7 | Deadly Aim; Preserve Organs |
| 8–9 | Paladin 1–2 | Toughness (9); Smite Evil, Divine Grace |
| 10 | Magus (Sword Saint) 1 | Chosen weapon **Gore** ([why](duel-rules-and-mechanics.md#sword-saint-details-seen-in-game)) |
| 11 | Magus 2 | Lightning Reflexes |
| 12 | Magus 3 | Arcane Accuracy |
| 13 | Magus 4 | Greater Two-Weapon Fighting |
| 14 | Magus 5 | Hammer the Gap |
| 15 | Magus 6 | Improved Precise Shot; Enduring Blade |
| 17 | Magus 8 | Combat Expertise |
| 19 | Monk (Scaled Fist) 1 | Extra Arcana: Ghost Blade; Improved Initiative |
| 20 | Monk 2 | Dodge; Evasion |

| MR | Picks |
|---:|---|
| 1 | Close to the Abyss, Last Stand |
| 2 | Two-Weapon Fighting (Mythic) |
| 3 | **Angel, own spellbook** (the way to the Gold Dragon); Expose Vulnerability |
| 4 | Improved Initiative (Mythic) |
| 5 | Always a Chance |
| 6 | Weapon Specialization (Mythic) |
| 7 | Ranging Shots |
| 8 | **Gold Dragon**; Lightning Reflexes (Mythic); Overwhelming Breath |
| 9 | Dragon feats **Point-Blank Master, Clustered Shots, Greater Weapon Focus** (all Throwing Axe); Rupture Restraints; Empowered Breath |
| 10 | Rapid Shot (Mythic); Disrupting Breath, Scorching Breath |

- **The Angel picks of MR4 to MR7** (Abolish Undeath, Flame of Life, Bestow the Divine, Piercing Rays) are gone when he becomes a dragon.
- **Point-Blank Master:** without it every throw in reach of an enemy brings an attack of opportunity, and a Swarm has six bodies.

### Magus spells

| Level | Known |
|---|---|
| 1 | **Shield ×4, Reduce Person ×3** memorized; Magic Missile, Expeditious Retreat, Enlarge Person, True Strike, Vanish, Magic Weapon, Grease |
| 2 | **Mirror Image ×3, Glitterdust ×2;** Effortless Armor, Invisibility, Blur, Cat's Grace |
| 3 | **Keen Edge ×2, Displacement ×2;** Haste, Dispel Magic, Greater Magic Weapon, Slow |

## Gear

| Slot | Item |
|---|---|
| Hands | Throwing Axe of Silence, Nordic Welcome |
| Fourth weapon set | Axiomatic Bleed Heavy Crossbow +5: one shot kills an [Azata who sings below 0 HP](azata-estoc-fan-azata.md#the-song-holds-only-until-somebody-takes-a-lawful-weapon) |
| Head, glasses | Wind Master Helmet, Razmir's Mask |
| Belt, neck, cloak | Flawless Belt of Physical Perfection +8, Legacy of the Last Azlanti, Cloak of Resistance +7 |
| Wrists, gloves, boots | Bracers of Slaughter, Gloves of Dueling, Boots of Outbreak |
| Rings | Ring of Guiding Star, Hasting Expanse |
| Armor and shirt | Haramaki of Divine Guidance + Cloth of Heavy Fortification, or Living Fortress + Calming Warden |
| Quick slots | 3 Greater Quicken Metamagic Rods, Potion of Heal |
| Pack | 5 Potions of Heal, 6 Potions of Greater Heroism, 6 of Barkskin; 6 scrolls each of Echolocation, True Seeing, Death Ward and Freedom of Movement; 3 each of Legendary Proportions, Fiery Body, Heroic Invocation; 2 of Vampiric Shadow Shield; 3 Potions of Align Weapon (Lawful); 3 Dinosaur Bones |
| Neck, against a Swarm | [Swarmbane Clasp](item-availability.md#weapons-tried-against-the-swarm-2026-12-28) instead of the usual amulet. Without it no weapon hurts the body of a Swarm; it lies in the pack of the save: **put it on before a fight against a Swarm** |

All counts are within [one normal playthrough](item-availability.md). The list is [gear-dragon-saint.json](mods/duel-test/gear-dragon-saint.json).

## Duels with the full buffs

Fought from 2026-12-27 to 2026-12-29 with the [full buff set](duel-buffs.md), pets on both sides and the best rules known. **Place 5 of 13 with 6.3 of 10** ([ranking](duel-score-sheet.md#ranking-of-all-builds)).

| Opponent | Won | Lost | Drawn | Length |
|---|---:|---:|---:|---|
| [Fan Ghost](trickster-bloodrager-fan-ghost.md) | 0 | 2 | 0 | 27 to 29 s |
| [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) | 0 | 2 | 0 | 22 to 23 s |
| [Fan Swarm Five](swarm-five-classes.md) | 0 | 2 | 0 | 17 s |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | 0 | 4 | 0 | 16 to 19 s |
| [Fan Legend Five](legend-axe-thrower-fan-legend-five.md) | 3 | 3 | 0 | 18 to 24 s |
| [Fan Angel](angel-oracle-fan-angel.md) | 2 | 0 | 0 | 40 to 41 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | 2 | 0 | 0 | 38 to 40 s |
| [Fan Azata](azata-estoc-fan-azata.md) | 4 | 0 | 0 | 18 to 24 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | 2 | 0 | 0 | 15 to 30 s |
| [Fan Axe](legend-axe-thrower-fan-axe.md) | 2 | 0 | 0 | 17 to 24 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | 2 | 0 | 0 | 17 s |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | 2 | 0 | 0 | 17 s |

**No weapon helps him against Fan Swarm Five.** Better axes, a longbow, one estoc in both hands and two estocs were tried on 2026-12-28; he was dead after 17 to 18 seconds each time ([every weapon tried](duel-score-sheet.md#other-weapons-against-fan-swarm-five)).
