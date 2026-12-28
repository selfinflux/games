# Mutation Warrior 7 / Paladin 2 / Sword Saint 9 / Scaled Fist 2 / Demon — the character "Fan Demon"

A Demon who throws two axes, one of them the Throwing Axe of Silence. Built in the game on 2026-12-26 (Inevitable Excess, Unfair, crusade automode on, real time with pause), because the owner asked for the strongest Demon, one that can fight everybody if possible.

**Place 12 of 13 in the [ranking](duel-score-sheet.md#ranking-of-all-builds) with 1.5 of 10,** from [duels with the full buffs](#duels-with-the-full-buffs) from 2026-12-27 to 2026-12-29. He wins most duels against Fan Devil. He loses most against Fan Swarm Five, Fan Angel, Fan Bow Dragon, Fan Lich, Fan Aeon, Fan Axe, Fan Azata, Fan Swarm Caster, Fan Dragon Saint, Fan Legend Five and Fan Ghost.
- **A Demon is mainly physical.** Demonic Rage is a free action that lasts the whole fight and adds 4 to hit and damage, the aspects add damage, saves and scores. His spell book is separate, on Charisma, and reaches level 5 only ([who can merge](duel-rules-and-mechanics.md#mythic-spellbooks-who-can-merge)).
- **An axe thrower again, because no melee weapon does it** ([794 checked](#no-melee-weapon-instead)).

## Which save to load

**"Fan Demon READY 3"** (`Manual_356`): level 20, MR10, rested, light suit and all gear on, spells memorized, aspects set, the game's own AI off, Perfect Strike off, no buffs running, a demon portrait. He stands in the camp of Threshold with the Accord of Balance (+2 on all six scores, +20 HP).

**Do not rest there without need.** Every rest outdoors at Threshold adds 30 Abyssal Corruption.

## How to play him

1. Load `Manual_356` and save to a new slot.
2. Out of combat click **Important Buffs** (the star), wait, then **Normal Buffs**. If one is missing, press both once more.
3. **Against a caster change into the plate now,** after the buffs: Living Fortress and Calming Warden are in the pack. In plate 35% of his own spells would fail, so the buffs come first.
4. Start within 9 m (30 feet) of the enemy. The rules do the rest.
5. **If a character of the player's kind lies on the ground and is not dead, order the attack again** ([why](duel-rules-and-mechanics.md#when-a-unit-dies)). Monsters die at 0 HP.

| Suit | AC in the fight | Saves | For |
|---|---:|---|---|
| Haramaki of Divine Guidance + Cloth of Heavy Fortification | 67 | 49 / 46 / 38 | Weapons, monsters |
| Living Fortress + Calming Warden | 45 | 45 / 42 / 34 | Casters: 25% less damage from everything |

| # | Rule | Only if | Does |
|---:|---|---|---|
| 1 | Demonic Rage | In combat, not running | Free action, the whole fight |
| 2 | Aspects, Close to the Abyss, Combat Expertise on | One of them is off | Vrock, Incubus, Nabasu, Shadow Demon |
| 3 | Free cast: Potion of Heal | The free spell of Razmir's Mask is ready, HP below 60%; below 75% when silenced, out of level 5 spells or against an undead | 150 HP, the throws go on |
| 4 | Free cast: Abyssal Storm | The free spell is ready, enemy near and not undead | 20d6 unholy and as much electricity around him, Reflex for half; his own Evasion saves him |
| 5 | Smite Evil | An evil monster with more than 300 HP. Never a mask wearer: the mask sends it back | Once a fight |
| 6 | Arcane Accuracy every round | Enemy within medium range | INT modifier to hit, 1 point of the arcane pool |
| 7 | Deadly Aim on or off | By attack bonus minus AC | 5 to hit for 10 damage |
| 8 | Far away: Demonic Charge | Enemy farther than medium range | Lands next to the enemy, 20d6 unholy |
| 9 | Walk closer, full attack with both axes | | |
| 10 | Free cast: Potion of Align Weapon (Lawful) | The enemy sings the [Song of Defiance](azata-estoc-fan-azata.md) and the free spell of Razmir's Mask is ready | Every weapon is lawful for 3 minutes, the throws go on, and a hit kills a singer below 0 HP. This rule stands at the top of the file |

The file is [mods/wrath-tactics-fan-demon.json](mods/wrath-tactics-fan-demon.json), written by [make-demon-rules.js](mods/duel-test/make-demon-rules.js).

- **Demonic Charge is a trap in a duel.** Razmir's Mask sends it back: Fan Lich charged the Demon and hit him for 64 and 65. It is also a move action, and used every round it leaves single throws instead of full attacks: 15 and 5 throws in 18 to 20 seconds instead of about 35. Both duels with it were lost.
- **Abyssal Storm did 0 damage to Fan Lich** both times it was used.

## Buffs

**Added on 2026-12-27 for the [full buff set](duel-buffs.md),** all from scrolls and potions in the pack, read by the same two buttons. Important Buffs: Legendary Proportions (with 1 Dinosaur Bone), Fiery Body, Foresight, Heroic Invocation, Blessing of Luck and Resolve, a Potion of Barkskin. Normal Buffs: Vampiric Shadow Shield, Prayer. Press Important first: Reduce Person in Normal has to come after Legendary Proportions ([why](duel-buffs.md#order-reduce-person-last)). The numbers with these buffs are in [the table](duel-buffs.md#what-it-brought).

| Button | Buffs |
|---|---|
| **Important** | Reduce Person, Shield, Greater Heroism (potion), True Seeing, Death Ward, Freedom of Movement, Echolocation (scrolls); switches on Enduring Blade and Ghost Touch |
| **Normal** | Mutagen (DEX), Keen Edge on both axes, Haste (Demon book), Arcane Weapon; switches on Rapid Shot, Combat Expertise, Close to the Abyss and the four aspects |

The settings file is [mods/buff-it-2-fan-demon.json](mods/buff-it-2-fan-demon.json). Stoneskin is not in it: Buff It 2 did not cast it from the Demon book.

## Numbers

| | No gear | Gear on, Accord of Balance | Buffed, light | Buffed, plate |
|---|---:|---:|---:|---:|
| HP | 334 | 434 | 434 + 11 | 434 + 11 |
| AC | 21 | 46 | 57 | 35 |
| Fortitude / Reflex / Will | 24 / 18 / 15 | 45 / 39 / 36 | 49 / 47 / 38 | 45 / 43 / 34 |
| STR DEX CON INT WIS CHA | 7 24 22 20 17 12 | 17 34 32 30 27 22 | | |
| Initiative | +28 | | +48 | +48 |

- **11 throws in a full attack:** 8 with the silence axe and 3 with the other one. Buffed +47 for the first one; in the fight +62, and +71 with Arcane Accuracy. Damage 40 to 86 a hit on Fan Lich.
- **Demon book:** caster level 20 although he has only 9 levels of a half caster, slots 6/6/6/6/5.

## Picks

Aasimar (Musetouched), Pickpocket, Iomedae, Lawful Good. STR 7, DEX 17 + 2, CON 16, INT 14, WIS 11, CHA 10 + 2; every increase in DEX. Skills: Mobility, Perception and Use Magic Device 20, Persuasion 9.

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
| 3 | **Demon**; Expose Vulnerability |
| 4 | Improved Initiative (Mythic); Vrock |
| 5 | Always a Chance; Incubus, Shadow Demon, Balor |
| 6 | Weapon Specialization (Mythic); Nabasu |
| 7 | Ranging Shots; Coloxus, Kalavakus |
| 8 | Lightning Reflexes (Mythic); Succubus |
| 9 | Rupture Restraints; Babau, **Socothbenoth** |
| 10 | Toughness (Mythic); Brimorak, **Pazuzu** |

- **Three minor aspects and one major one run at once.** On: Vrock (+4 to hit at range, enemies -3 Reflex), Incubus (+8 weapon damage), Nabasu (+4 saves), Shadow Demon (WIS +6, incorporeal). The two lords are always on during the rage: Socothbenoth makes enemies roll every save twice and take the worse result, Pazuzu adds one attack and 30 feet of speed.
- **Socothbenoth helps the silence axe:** two rolls instead of one for a natural 1.

### Spells

| Book | Known |
|---|---|
| Magus 1 | **Shield ×4, Reduce Person ×3** memorized; Magic Missile, Expeditious Retreat, Enlarge Person, True Strike, Vanish, Magic Weapon, Grease |
| Magus 2 | **Glitterdust ×3, Mirror Image ×3;** Effortless Armor, Invisibility, Blur, Cat's Grace |
| Magus 3 | **Keen Edge ×4;** Haste, Displacement, Dispel Magic, Greater Magic Weapon, Slow |
| Demon 1 | Ray of Sickening, Ray of Enfeeblement, Shocking Grasp, Ear-Piercing Scream, Snowball |
| Demon 2 | See Invisibility, Scorching Ray, Mirror Image, Molten Orb, Acid Arrow |
| Demon 3 | Haste, Stinking Cloud, Lightning Bolt, Fireball, Hold Person |
| Demon 4 | Stoneskin, Enervation, Controlled Fireball, Bestow Curse, Dragon's Breath; Teleport, Infectious Rage, Channel Rage (Communal), Abyssal Skin, Abyssal Chains come by themselves |
| Demon 5 | Wracking Ray, Profane Nimbus, Cone of Cold, Call Lightning Storm; Abyssal Storm, Lifebane, Telekinetic Burst, Demonic Form IV, Devour come by themselves |

**Better next time:** take Greater Magic Weapon at Demon level 3 instead of Fireball or Hold Person. At caster level 20 it gives +5 on both axes; the Magus book gives +2, which is less than the axes have.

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
| Pack | 5 Potions of Heal, 6 Potions of Greater Heroism, 6 scrolls each of Echolocation, True Seeing, Death Ward and Freedom of Movement |
| Neck, against a Swarm | [Swarmbane Clasp](item-availability.md#weapons-tried-against-the-swarm-2026-12-28) instead of the usual amulet. Without it no weapon hurts the body of a Swarm; it lies in the pack of the save: **put it on before a fight against a Swarm** |

All counts are within [one normal playthrough](item-availability.md).

## Duels with the full buffs

Fought from 2026-12-27 to 2026-12-29 with the [full buff set](duel-buffs.md), pets on both sides and the best rules known. **Place 12 of 13 with 1.5 of 10** ([ranking](duel-score-sheet.md#ranking-of-all-builds)).

| Opponent | Won | Lost | Drawn | Length |
|---|---:|---:|---:|---|
| [Fan Ghost](trickster-bloodrager-fan-ghost.md) | 0 | 2 | 0 | 24 to 25 s |
| [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) | 0 | 2 | 0 | 16 to 18 s |
| [Fan Swarm Five](swarm-five-classes.md) | 0 | 2 | 0 | 16 s |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | 0 | 2 | 0 | 17 s |
| [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md) | 0 | 2 | 0 | 17 s |
| [Fan Legend Five](legend-axe-thrower-fan-legend-five.md) | 0 | 2 | 0 | 17 s |
| [Fan Angel](angel-oracle-fan-angel.md) | 4 | 6 | 0 | 13 to 64 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | 4 | 6 | 0 | 19 to 70 s |
| [Fan Azata](azata-estoc-fan-azata.md) | 0 | 2 | 0 | 17 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | 0 | 4 | 0 | 18 to 21 s |
| [Fan Axe](legend-axe-thrower-fan-axe.md) | 0 | 2 | 0 | 19 to 23 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | 2 | 0 | 0 | 21 s |

## Duels in the round arena

**The results in this section are from before the full buffs and do not count any more** ([current ones](#duels-with-the-full-buffs)).

Real time, round arena, both sides with their automatic rules. All fights are listed, also those with a suit or weapon that was given up later.

| Opponent | His suit | Won | Lost | Drawn | Length |
|---|---|---:|---:|---:|---|
| [Fan Lich](undead-sorcerer-fan-lich.md) | Haramaki of Divine Guidance | 0 | 4 | 0 | 18 to 45 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | Living Fortress | 1 | 3 | 0 | 19 to 40 s |
| [Fan Angel](angel-oracle-fan-angel.md) | Living Fortress | 1 | 1 | 0 | 48 to 49 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | Living Fortress | 1 | 1 | 0 | 23 to 55 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | — | 0 | 1 | 1 | 16 to 23 s |
| [Fan Azata](azata-estoc-fan-azata.md) | — | 0 | 2 | 0 | 19 to 21 s |

- **Fan Lich is the hard one:** the axe silences on a natural 1 only, and until then every Feast of Blood hits him in full. The [Devil](devil-axe-thrower-fan-devil.md) has the same axes and survives that time.
- **The heavier suit is better:** all his wins came in the [Living Fortress](duel-score-sheet.md#living-fortress).
- Twenty-four of these duels, played before 01:08 on 2026-12-27, had a fault of the test mod: a guest from another save lost the Accord of Balance (20 HP and up to 3 initiative). It hit Fan Aeon in 6, Fan Devil in 14 and Fan Azata in 4 of them.

## No melee weapon instead

The owner asked on 2026-12-26 whether really none of the many melee weapons works. All 794 melee item variants of the game files were searched for something that stops a caster on every hit.

| Weapon | What it does | Why it is not enough |
|---|---|---|
| **Throwing Axe of Silence** (thrown) | A save against silence on **every** hit. Only a natural 1 fails it, so 5% a hit, but he throws 8 to 10 times a round and nothing is immune | This is the one in use |
| Flame's Cleansing (bardiche), Void's Kiss (shortsword) | Save against Fortitude DC 32 or Will DC 31 | Only on the first hit against a new enemy |
| Slaughtering Silence (double axe) | Silence, Will DC 30 | Only on a critical hit, and Lich, Dragon and most others cannot be hit critically |
| Entomber | | Only on a charge |
| The Priceless Woe (longsword +5, vorpal, unholy) | Every hit: Fortitude DC 15 + character level or crystal for 1 round | Undead, Freedom of Movement and swarms are immune; everybody in the field has one of the three |

For a **Demon** that is the end of it: with a two-handed or a vorpal melee weapon he is ahead of either Lich or the Angel in 0% to 3% of the calculated runs, against 51% to 62% with the axes. He hits harder, but nothing stops the caster, and he takes every spell.

Calculated again with the full buffs on 2026-12-27, with two melee weapons and touch attacks: 0% to 4% against either Lich and the Angel, 52% to 72% with the axes. Only the Gold Dragon can [do without the axe](gold-dragon-axe-thrower.md#melee-instead-of-the-axes).

**One melee build does work: [Fan Azata](azata-estoc-fan-azata.md) with an estoc in both hands.** She does not stop the caster either, but her Song of Defiance keeps her fighting below 0 HP. So the answer to the question is: the weapon alone, no; a melee weapon together with that song, yes.

## Demon or Devil

**Over the whole field they are level** (2.3 and 2.3 of 10, duels with the full buffs). They are good at different things:

- **Against each other the Demon won both duels.**
- **The Devil beats Fan Lich** (2:0, and 10:0 before the full buffs) **and is ahead of Fan Angel** (6:4). The Demon loses to the Lich (0:2) and is behind the Angel (4:6).
- **Neither is needed when there is [Fan Aeon](aeon-axe-thrower-fan-aeon.md):** the same classes and the same axes, and he beats both of them, Fan Lich and Fan Bow Dragon.
- **For normal play the Demon is the simpler character:** one path from start to end, more HP, no song that a lawful weapon can break.

What makes the difference:

| | Fan Demon | [Fan Devil](devil-axe-thrower-fan-devil.md) |
|---|---|---|
| First throw in the fight | +62 to +68 | +77 to +79 |
| Throws that hit Fan Lich (AC 70) | 30 of 71 | 58 of 66 |
| Below 0 HP | Last Stand, then dead | Fights on as long as the song runs, unless the enemy has a lawful weapon |
| HP | 434 | 312 |
