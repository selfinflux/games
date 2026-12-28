# Mutation Warrior 5 / Paladin 2 / Sword Saint 9 / Scaled Fist 2 / Sacred Huntsmaster 2 / Aeon — the character "Fan Aeon"

An Aeon who throws two axes, one of them the Throwing Axe of Silence. Built in the game on 2026-12-26 (Inevitable Excess, Unfair, crusade automode on, real time with pause), because the owner asked for the strongest Aeon, one that beats everybody.

**Place 4 of 13 in the [ranking](duel-score-sheet.md#ranking-of-all-builds) with 7.0 of 10,** from [duels with the full buffs](#duels-with-the-full-buffs) on 2026-12-27 and 2026-12-28. He wins most duels against Fan Angel, Fan Devil, Fan Bow Dragon, Fan Lich, Fan Demon, Fan Axe, Fan Azata, Fan Dragon Saint and Fan Legend Five. He loses most against Fan Swarm Five, Fan Swarm Caster and Fan Ghost.

## Which save to load

**"Fan Aeon READY 1"** (`Manual_355`): level 20, MR10, rested, light suit and all gear on, spells memorized, rods, Perfect Strike and Perfect Critical off, the game's own AI off, no buffs running, the Aeon portrait. He stands in the camp of Threshold with the Accord of Balance (+2 on all six scores, +20 HP).

**Do not rest there without need.** Every rest outdoors at Threshold adds 30 Abyssal Corruption.

## How to play him

1. Load the save and save to a new slot.
2. Out of combat click **Important Buffs** (the star), wait, then **Normal Buffs**. If one is missing, press both once more. **Start within a minute:** Divine Power and Perfect Form last 2 minutes.
3. **Against a caster change into the plate now,** after the buffs: Living Fortress and Calming Warden are in the pack. In plate 35% of his Magus spells would fail, so the buffs come first.
4. Start within 9 m (30 feet) of the enemy. The rules do the rest.
5. **If a character of the player's kind lies on the ground and is not dead, order the attack again** ([why](duel-rules-and-mechanics.md#when-a-unit-dies)). Monsters die at 0 HP.

| Suit | AC in the fight | Saves | For |
|---|---:|---|---|
| Haramaki of Divine Guidance + Cloth of Heavy Fortification | 65 | 55 / 49 / 48 | Weapons, monsters |
| Living Fortress + Calming Warden | 44 | 51 / 45 / 44 | Casters: 25% less damage from everything |

| # | Rule | Only if | Does |
|---:|---|---|---|
| 1–3 | Enforcing Gaze: Attack, Damage, Relativity of Space | In combat, one after the other | Free actions, the whole fight |
| 4 | Edict of Invulnerability | The enemy fights with a weapon (his Rapid Shot, Deadly Aim, Power Attack or Spellstrike is on), not silenced | No physical damage for 24 seconds |
| 5 | Aeon's Bane | Enemy within medium range | Swift action |
| 6 | Free cast: Potion of Heal | The free spell of Razmir's Mask is ready, HP below 65%, silenced or out of level 6 spells | 110 HP, the throws go on |
| 7 | Free cast: Heal | The free spell is ready, HP below 60% | 200 HP with Boundless Healing |
| 8 | Heal with the Greater Quicken Rod | HP below 38%, not silenced | 200 HP, swift action |
| 9 | Smite Evil | An evil monster with more than 300 HP. Never a mask wearer: the mask sends it back | Once a fight |
| 10 | Arcane Accuracy every round | His attack bonus is less than 18 above the AC | INT modifier, +10, to hit |
| 11–12 | Deadly Aim off or on | By attack bonus minus AC | 5 to hit for 10 damage |
| 13–14 | Walk closer, full attack with both axes | | |
| 15 | Free cast: Potion of Align Weapon (Lawful) | The enemy sings the [Song of Defiance](azata-estoc-fan-azata.md) and the free spell of Razmir's Mask is ready | Every weapon is lawful for 3 minutes, the throws go on, and a hit kills a singer below 0 HP. This rule stands at the top of the file |

The file is [mods/wrath-tactics-fan-aeon.json](mods/wrath-tactics-fan-aeon.json), written by [make-aeon-rules.js](mods/duel-test/make-aeon-rules.js).

- **The three gazes need three steps.** Ordered at the same moment, only the last one started, and the others followed 12 and 18 seconds later. Each rule now waits for the one before.
- **The edict comes before the bane,** because the bane [uses up the free spell of the mask](duel-rules-and-mechanics.md#razmirs-mask-and-spell-turning) when it starts.
- **The edict does not save him from [Fan Swarm Five](swarm-five-classes.md).** Tried on 2026-12-28 with the edict up from the first second: lost after 18 and 25 seconds. The damage aura of a Swarm is not physical, and the ring Bane of Spirit turns the blows of its main body into force damage.

## Why the Aeon

| Power | What it does | Seen in the game |
|---|---|---|
| **Aeon's Bane** (swift, 22 rounds a day here) | +4 to hit and about 30 damage on every throw. Every hit tries to dispel, and the greater version of MR9 also takes 1 buff per hit without a check | Yes: [the Lich's AC fell from 70 to 41 in 3 seconds](#what-the-bane-takes-away) |
| **Enforcing Gaze**, 3 at once from MR10 (free action, whole fight) | Attack: +6 to hit. Damage: +6. Relativity of Space: half of all attacks against him miss, and his own miss chances fall by 50% | Yes, all 3 run on himself too |
| **MR8:** every attack roll, save and spell resistance check is rolled twice, the better one counts | The text says against chaotic enemies, the code has no such condition | Read from the code |
| **MR10:** the initiative roll is always 20 | Also every save roll against a chaotic enemy | Initiative 80 in the log = 60 + 20 |
| **Perfect Form** (level 7, 2 minutes) | Lifts the base of every score to the highest base, here DEX 22 | Yes: STR 15 → 28, CON 24 → 30, INT 22 → 30, WIS 19 → 28, CHA 20 → 32 with Reduce Person and the mutagen counted in |
| **Divine Power** (level 4, 2 minutes) | +6 luck to hit and damage, 1 more attack | Yes |
| **Edict of Invulnerability** (level 7, swift) | No physical damage for 4 rounds. Only against weapon users | It runs, but it did nothing against Fan Bow Dragon: her arrows dealt 43 to 47 with and without it. Their damage is not physical, which also explains why they do not [break an Azata's song](duel-rules-and-mechanics.md) |

He has no DR, no immunity to critical hits and no second life beyond Last Stand. What carries him is speed: he acts first, silences the enemy and strips his buffs.

### What the bane takes away

In the first duel Fan Lich lost these in 3 seconds, before he could cast much: Foresight, Shield, Seamantle, his incorporeal form, Freedom of Movement, Greater False Life, Greater Heroism, Mage Armor, Displacement, **Mirror Image**, Echolocation, Fiery Body, Bone Shield, Stoneskin and Haste. 33 of 38 throws hit him; Fan Demon hit the same Lich with 30 of 71.

## Buffs

**Added on 2026-12-27 for the [full buff set](duel-buffs.md),** all from scrolls and potions in the pack, read by the same two buttons. Important Buffs: Legendary Proportions (with 1 Dinosaur Bone), Fiery Body, Foresight, Heroic Invocation, Blessing of Luck and Resolve, a Potion of Barkskin. Normal Buffs: Vampiric Shadow Shield, a Potion of Haste. Press Important first: Reduce Person in Normal has to come after Legendary Proportions ([why](duel-buffs.md#order-reduce-person-last)). The numbers with these buffs are in [the table](duel-buffs.md#what-it-brought).

| Button | Buffs |
|---|---|
| **Important** | Reduce Person, Shield, Greater Heroism (potion), Perfect Form, Divine Power; switches on Enduring Blade and Ghost Touch |
| **Normal** | Mutagen (DEX), Keen Edge on both axes, Arcane Weapon, True Seeing, Death Ward, Freedom of Movement, Echolocation, Shield of Faith, Effortless Armor; switches on Rapid Shot, Combat Expertise and Close to the Abyss |

The settings file is [mods/buff-it-2-fan-aeon.json](mods/buff-it-2-fan-aeon.json).

## Numbers

| | No gear | Gear on, Accord of Balance | Buffed, light | Buffed, plate |
|---|---:|---:|---:|---:|
| HP | 232 | 312 | 372 + 31 | 372 + 31 |
| AC | 21 | 42 | 60, in the fight 65 | 39, in the fight 44 |
| Fortitude / Reflex / Will | 23 / 17 / 14 | 42 / 36 / 33 | 55 / 49 / 48 | 51 / 45 / 44 |
| STR DEX CON INT WIS CHA | 7 24 16 14 11 12 | 15 32 24 22 19 20 | 28 38 30 30 28 32 | the same |
| Initiative | +25 | +45 | +57 | +57 |

- In a duel he gets 20 HP and 3 initiative more from the Accord of Balance of the camp, and his initiative roll is always 20.
- **11 throws in a full attack:** 8 with the silence axe and 3 with the other one. +50 buffed for the first one, up to +66 in the fight with the gaze and the bane, +10 more with Arcane Accuracy. Damage 70 to 114 a hit on Fan Lich.

## Picks

Aasimar (Musetouched), Pickpocket, Iomedae, Lawful Good (an Aeon has to be lawful). STR 7, DEX 17 + 2, CON 16, INT 14, WIS 11, CHA 10 + 2; every increase in DEX. Skills: Mobility, Perception and Use Magic Device 20, Persuasion 11.

| Level | Class | Picks |
|---:|---|---|
| 1 | Fighter (Mutation Warrior) 1 | Point-Blank Shot, Precise Shot |
| 2 | Fighter 2 | Weapon Focus (Throwing Axe) |
| 3 | Fighter 3 | Two-Weapon Fighting; Mutagen |
| 4 | Fighter 4 | Weapon Specialization (Throwing Axe) |
| 5 | Fighter 5 | Rapid Shot; Weapon Training (Thrown) |
| 6–7 | Paladin 1–2 | Improved Two-Weapon Fighting (7); Smite Evil, Divine Grace |
| 8 | Magus (Sword Saint) 1 | Chosen weapon **Gore** ([why](duel-rules-and-mechanics.md#sword-saint-details-seen-in-game)) |
| 9 | Magus 2 | Deadly Aim |
| 10 | Magus 3 | Arcane Accuracy |
| 11 | Magus 4 | Lightning Reflexes |
| 12 | Magus 5 | Hammer the Gap |
| 13 | Magus 6 | Greater Two-Weapon Fighting; Enduring Blade |
| 15 | Magus 8 | Improved Precise Shot |
| 17 | Monk (Scaled Fist) 1 | Extra Arcana: Ghost Blade; Improved Initiative |
| 18 | Monk 2 | Dodge; Evasion |
| 19 | Inquisitor (Sacred Huntsmaster) 1 | Combat Expertise; Good domain; Smilodon |
| 20 | Inquisitor 2 | Cunning Initiative |

The Smilodon belongs to 2 levels of Inquisitor, stays tiny in HP and was not levelled. He fights without it.

| MR | Picks |
|---:|---|
| 1 | Close to the Abyss, Last Stand |
| 2 | Two-Weapon Fighting (Mythic) |
| 3 | **Aeon**; Boundless Healing; gaze **Attack** |
| 4 | Improved Initiative (Mythic); gaze **Damage** |
| 5 | Ranging Shots; gaze **Relativity of Space** |
| 6 | Weapon Specialization (Mythic); gaze Energy Shield |
| 7 | Rupture Restraints; gaze Power of Law |
| 8 | Lightning Reflexes (Mythic); gaze Temporal Jump |
| 9 | Expose Vulnerability; gaze Damage Reduction; the game offers the Aeon portrait here |
| 10 | Rapid Shot (Mythic); gaze Hit Points |

Toughness (Mythic) cannot be picked, it needs the ordinary Toughness.

### Spells

| Book | Known |
|---|---|
| Magus 1 | **Shield ×3, Reduce Person ×3** memorized; Magic Missile, Expeditious Retreat, Enlarge Person, True Strike, Vanish, Magic Weapon, Grease |
| Magus 2 | **Mirror Image ×3, Glitterdust ×2;** Effortless Armor, Invisibility, Blur, Cat's Grace |
| Magus 3 | **Keen Edge ×2, Displacement;** Haste, Dispel Magic, Greater Magic Weapon, Slow |
| Inquisitor 1 | Remove Fear, Protection from Alignment, Divine Favor |
| Aeon 1 | Shield of Faith, Protection from Alignment, Divine Favor, True Strike, Cure Light Wounds, Remove Fear |
| Aeon 2 | Effortless Armor, See Invisibility, Resist Energy, Cure Moderate Wounds, Delay Poison, Blessing of Courage and Life |
| Aeon 3 | Protection from Energy, Magical Vestment, Archon's Aura, Dispel Magic, Cure Serious Wounds, Resist Energy (Communal) |
| Aeon 4 | **Divine Power, Death Ward, Freedom of Movement, Echolocation,** Restoration, Dimension Door |
| Aeon 5 | Burst of Glory, Spell Resistance, Cleanse, Breath of Life, Break Enchantment |
| Aeon 6 | **Heal, True Seeing,** Greater Dispel Magic, Transformation |
| Aeon 7 | Walk through Space, Greater Restoration, Power Word Blind |

The edicts, Relativity, Starlight, Zero State, Supernova, Black Hole and **Perfect Form** come by themselves with the path. The Aeon book casts at level 20 on Charisma, spontaneously, with 5/5/5/5/5/4/3 slots.

**Zero State is not in his rules.** It reaches 30 feet and the fight starts at 33, and its +10 on the check is not enough against caster level 38. From the first second on his hits dispel better.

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
| Pack | 5 Potions of Heal, 6 Potions of Greater Heroism, the ring Bane of Spirit (against swarms) |
| Neck, against a Swarm | [Swarmbane Clasp](item-availability.md#weapons-tried-against-the-swarm-2026-12-28) instead of the usual amulet. Without it no weapon hurts the body of a Swarm; it lies in the pack of the save: **put it on before a fight against a Swarm** |

All counts are within [one normal playthrough](item-availability.md). The same pieces as Fan Demon and Fan Axe; [gear-aeon.json](mods/duel-test/gear-aeon.json) lists them for the order `equip`.

## Duels with the full buffs

Fought on 2026-12-27 and 2026-12-28 with the [full buff set](duel-buffs.md), pets on both sides and the best rules known. **Place 4 of 13 with 7.0 of 10** ([ranking](duel-score-sheet.md#ranking-of-all-builds)).

| Opponent | Won | Lost | Drawn | Length |
|---|---:|---:|---:|---|
| [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) | 0 | 2 | 0 | 17 to 18 s |
| [Fan Ghost](trickster-bloodrager-fan-ghost.md) | 0 | 2 | 0 | 21 to 23 s |
| [Fan Swarm Five](swarm-five-classes.md) | 0 | 2 | 0 | 34 to 35 s |
| [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md) | 4 | 0 | 0 | 16 to 19 s |
| [Fan Legend Five](legend-axe-thrower-fan-legend-five.md) | 4 | 0 | 0 | 19 to 22 s |
| [Fan Angel](angel-oracle-fan-angel.md) | 6 | 4 | 0 | 18 to 51 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | 2 | 0 | 0 | 37 to 38 s |
| [Fan Azata](azata-estoc-fan-azata.md) | 7 | 1 | 0 | 23 to 37 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | 9 | 1 | 0 | 19 to 26 s |
| [Fan Axe](legend-axe-thrower-fan-axe.md) | 2 | 0 | 0 | 19 to 20 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | 2 | 0 | 0 | 17 s |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | 2 | 0 | 0 | 17 s |

**No weapon helps him against Fan Swarm Five.** Better axes, a longbow, one estoc in both hands and two estocs were tried on 2026-12-28 and lost like the Throwing Axe of Silence ([every weapon tried](duel-score-sheet.md#other-weapons-against-fan-swarm-five)).

## Duels in the round arena

**The results in this section are from before the full buffs and do not count any more** ([current ones](#duels-with-the-full-buffs)).

Real time, round arena, both sides with their automatic rules. All fights are listed, also those with a suit or weapon that was given up later.

| Opponent | His suit | Won | Lost | Drawn | Length |
|---|---|---:|---:|---:|---|
| [Fan Lich](undead-sorcerer-fan-lich.md) | Living Fortress | 3 | 3 | 0 | 20 to 21 s |
| [Fan Angel](angel-oracle-fan-angel.md) | Living Fortress | 2 | 0 | 0 | 44 to 46 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | Living Fortress | 2 | 0 | 0 | 35 to 35 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | — | 2 | 0 | 0 | 32 to 38 s |

- **Even against Fan Lich, ahead of everybody else he met.** What decides the Lich duel is whether the silence comes before the second Feast of Blood.
- **He beats Fan Bow Dragon,** the best build with a single body: the greater bane takes her buffs away hit by hit.
- Twenty-four of these duels, played before 01:08 on 2026-12-27, had a fault of the test mod: a guest from another save lost the Accord of Balance (20 HP and up to 3 initiative). It hit Fan Aeon in 6, Fan Devil in 14 and Fan Azata in 4 of them.
