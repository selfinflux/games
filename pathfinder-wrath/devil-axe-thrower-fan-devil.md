# Mutation Warrior 5 / Paladin 2 / Sword Saint 9 / Scaled Fist 2 / Sacred Huntsmaster 2 / Azata, then Devil — the character "Fan Devil"

A Devil who throws two axes, one of them the Throwing Axe of Silence, and who fights on far below 0 HP. Built in the game on 2026-12-26 (Inevitable Excess, Unfair, crusade automode on, real time with pause), because the owner asked for a Devil who stands up to all kinds of builds.

**Place 12 of 13 in the [ranking](duel-score-sheet.md#ranking-of-all-builds) with 1.5 of 10,** from [duels with the full buffs](#duels-with-the-full-buffs) from 2026-12-27 to 2026-12-29. He wins most duels against Fan Angel and Fan Lich. He loses most against Fan Swarm Five, Fan Bow Dragon, Fan Aeon, Fan Demon, Fan Axe, Fan Azata, Fan Swarm Caster, Fan Dragon Saint, Fan Legend Five and Fan Ghost.

## Which save to load

**"Fan Devil READY 1"** (`Manual_361`): level 20, MR10, rested, all gear on, spells memorized, rods, Perfect Strike and Perfect Critical off, the game's own AI off, no buffs running, the Devil portrait. He stands in the camp of Threshold with the Accord of Balance (+2 on all six scores, +20 HP).

**Do not rest there without need.** Every rest outdoors at Threshold adds 30 Abyssal Corruption.

## How to play him

1. Load the save and save to a new slot.
2. Out of combat click **Important Buffs** (the star), wait, then **Normal Buffs**. If one is missing, press both once more.
3. **Choose the armor by the enemy** (table below). Both suits lie in the pack.
4. Use **Hell's Authority** 3 times: Demonic Rage (Vrock), Abolish Undeath, Sword of Heaven. All 3 run together for 10 minutes.
5. In the song suit switch on **Song of Defiance** just before the fight, and start within 9 m (30 feet) of the enemy. The rules do the rest.
6. **When the enemy is dead and your HP are below 0, heal at once, before the song ends** ([why](#the-song-of-defiance)).

| Suit | For | Why |
|---|---|---|
| Indomitable Life + Calming Warden, with the song | Enemies without lawful weapons: dragons, most casters, monsters | Below 0 HP he neither falls nor dies |
| Living Fortress + Calming Warden | Everybody whose weapon is lawful, a Lich or an Angel with a crossbow, and the Aeon | 25% less damage from everything |

The rules are [rules-devil-song.json](mods/duel-test/rules-devil-song.json) and [rules-devil.json](mods/duel-test/rules-devil.json), both written by [make-devil-rules.js](mods/duel-test/make-devil-rules.js). The game uses the first one: [mods/wrath-tactics-fan-devil.json](mods/wrath-tactics-fan-devil.json).

| Rule | Only if | Does |
|---|---|---|
| Demonic Rage, Close to the Abyss on | In combat | Free, the whole fight |
| Combat Expertise off with the song, on without it | | Below 0 HP the AC is worth nothing |
| Song of Defiance on | Song suit | Free action |
| Free cast: Second Breath | The free spell of Razmir's Mask is ready, fewer than 5 rounds of song left, or no decree left | Fills up the song, the decrees and the arcane pool |
| The same instead of an attack | Fewer than 3 rounds left and no free spell came | A Lich silences him for most of the fight, so there may be only one chance |
| Free cast: Potion of Heal | The free spell is ready, HP below 60% (75% against undead or when silenced) | 110 HP, the throws go on |
| Potion of Heal | Song suit: the enemy is in Last Stand and nothing can kill him, or the fight is over | |
| Smite Evil | An evil monster with more than 300 HP. Never a mask wearer: the mask sends it back | Once a fight |
| Arcane Accuracy | His attack bonus is less than 3 above the AC | INT modifier to hit, swift action |
| Decree of Hell's Fires | Within medium range, else | 20d10 around him without a save, swift action |
| Deadly Aim off or on | By attack bonus minus AC | 5 to hit for 10 damage |
| Walk closer, full attack with both axes | | |

## The song of Defiance

**Tested in the game: it works as the text says.** While the song runs, he has regeneration that only lawful damage stops, and Indomitable Life keeps him on his feet below 0 HP. He fought on at −340, −994 and −2117 HP.

- **It lasts 7 rounds** (2 + 1 for each Azata level). Second Breath, the Azata spell of level 5, fills it up again, and with the free spell of Razmir's Mask that costs no action.
- **Trap: when the song ends below 0 HP, he dies on the spot.** The rules stop when the fight is over. Twice he had killed the enemy and died 15 seconds later beside the body.
- **What breaks it:** any damage from a lawful weapon stops the regeneration for 6 seconds, and he then dies at 0 HP like everybody else.

| Enemy | What makes the weapon lawful |
|---|---|
| Fan Legend and every Oracle with the curse Hellbound | From Oracle level 15 the curse makes all his weapons lawful. It is not a piece of gear |
| Fan Axe and every Magus with Devoted Blade | The arcana adds the alignment to the Arcane Weapon |
| Fan Devil himself | From MR9 his weapons count as lawful and evil, adamantine and ghost touch |
| Others | Axiomatic weapons, the quiver of the Elven Protector, Champion of the Faith (Sacred Law), Celestial Bloodrager, and Exploit Weakness of the Inquisitor on a critical hit |
| Fan Aeon | Not lawful damage: his bane takes away the buff of the song itself after 32 to 38 seconds. Whoever is below 0 HP then dies at once |

## Why the Devil

| Power | What it does | Seen in the game |
|---|---|---|
| **Hell's Authority**, 3 uses | Demonic Rage (Vrock), Abolish Undeath and Sword of Heaven run at the same time | Yes, with +77 to +79 on the first throw |
| **Decree of Hell's Fires**, 10 uses | 20d10 around him, no save, swift action | Yes |
| **MR9** | His weapons count as lawful, evil, adamantine and ghost touch | Yes: they break the regeneration of others |
| Devil abilities at will from MR9 and MR10 | | Sent back by Razmir's Mask, so they are not in the rules |
| **The Azata before it** (MR3 to 7) | Song of Defiance, Supersonic Speed (haste, 20% of attacks miss, half damage from areas), Incredible Might, a spellbook up to level 5 at caster level 14 | Yes |

- **There is no Devil before MR8.** The path is open only to an Azata or an Aeon, and it has no spellbook of its own. With 3 levels it is the shortest of all paths.
- **The Azata was chosen before the Aeon** because of the song.

## Buffs

**Added on 2026-12-27 for the [full buff set](duel-buffs.md),** all from scrolls and potions in the pack, read by the same two buttons. Important Buffs: Legendary Proportions (with 1 Dinosaur Bone), Fiery Body, Foresight, Heroic Invocation, Blessing of Luck and Resolve, a Potion of Barkskin. Normal Buffs: Vampiric Shadow Shield, Prayer. Press Important first: Reduce Person in Normal has to come after Legendary Proportions ([why](duel-buffs.md#order-reduce-person-last)). The numbers with these buffs are in [the table](duel-buffs.md#what-it-brought).

| Button | Buffs |
|---|---|
| **Important** | Reduce Person, Shield, Greater Heroism (potion), Burst of Glory; switches on Enduring Blade and Ghost Touch |
| **Normal** | Mutagen (DEX), Keen Edge on both axes, Arcane Weapon, True Seeing, Death Ward, Freedom of Movement, Echolocation; switches on Rapid Shot, Combat Expertise and Close to the Abyss |
| By hand | Hell's Authority ×3, then the armor, then the song |

The settings file is [mods/buff-it-2-fan-devil.json](mods/buff-it-2-fan-devil.json).

## Numbers

| | Gear on, Accord of Balance | Buffed, Living Fortress | Buffed, song suit |
|---|---:|---:|---:|
| HP | 312 | 312 + 25 | 312 + 25 |
| AC | 42 | 34 | 32 |
| Fortitude / Reflex / Will | 44 / 38 / 35 | 42 / 39 / 32 | the same |
| STR DEX CON INT WIS CHA | 15 32 24 22 19 20 | DEX 38 | DEX 38 |
| First throw | | +51, in the fight +77 to +79 | the same |
| Initiative | | +47 | +47 |

- **On Fan Lich 31 of 35 and 27 of 31 throws hit,** 90 to 130 damage a hit.
- **11 throws in a full attack:** 8 with the silence axe and 3 with the other one.
- Resources: arcane pool 10, song 7 rounds, decrees 10, Seal 10, Hell's Authority 3, Lay on Hands 6, Smite Evil 1.

## Picks

The levels 1 to 20 are those of [Fan Aeon](aeon-axe-thrower-fan-aeon.md#picks): Aasimar (Musetouched), Pickpocket, Iomedae, Lawful Good; STR 7, DEX 17 + 2, CON 16, INT 14, WIS 11, CHA 10 + 2; every increase in DEX.

| MR | Picks |
|---:|---|
| 1 | Close to the Abyss, Last Stand |
| 2 | Two-Weapon Fighting (Mythic) |
| 3 | **Azata**; Expose Vulnerability |
| 4 | Improved Initiative (Mythic); **Supersonic Speed** |
| 5 | Always a Chance |
| 6 | Weapon Specialization (Mythic, Throwing Axe); **Incredible Might** |
| 7 | Ranging Shots |
| 8 | **Devil**; Lightning Reflexes (Mythic) |
| 9 | Rupture Restraints; the game offers the Devil portrait here |
| 10 | Rapid Shot (Mythic) |

### Spells

| Book | Known |
|---|---|
| Magus 1 | **Shield ×3, Reduce Person ×3** memorized |
| Magus 2 | **Mirror Image ×3, Glitterdust ×2** |
| Magus 3 | **Keen Edge ×2, Displacement** |
| Azata 1 | Unbreakable Heart, Command, Bless, Bane, Challenge Evil, Haze of Dreams |
| Azata 2 | Blessing of Luck and Resolve, Aid, Cacophonous Call, Castigate, Hideous Laughter |
| Azata 3 | Prayer, Good Hope, Heroism, Litany of Eloquence |
| Azata 4 | **Freedom of Movement, Echolocation,** Shield of Dawn |
| Azata 5 | **Burst of Glory,** Hold Monster |

The mythic spells of the Azata, **Second Breath** among them, come by themselves with the path.

## Gear

| Slot | Item |
|---|---|
| Hands | Throwing Axe of Silence, Nordic Welcome |
| Head, glasses | Wind Master Helmet, Razmir's Mask |
| Belt, neck, cloak | Flawless Belt of Physical Perfection +8, Legacy of the Last Azlanti, Cloak of Resistance +7 |
| Wrists, gloves, boots | Bracers of Slaughter, Gloves of Dueling, Boots of Outbreak |
| Rings | Ring of Guiding Star, Hasting Expanse |
| Armor and shirt | Haramaki of Divine Guidance + Cloth of Heavy Fortification for the buffs, then Indomitable Life or Living Fortress + Calming Warden |
| Quick slots | 3 Greater Quicken Metamagic Rods, Potion of Heal |
| Pack | 5 Potions of Heal, 6 Potions of Greater Heroism, the ring Bane of Spirit (against swarms), a Ring of Evasion (against dragon breath), 6 scrolls each of Death Ward and True Seeing |
| Neck, against a Swarm | [Swarmbane Clasp](item-availability.md#weapons-tried-against-the-swarm-2026-12-28) instead of the usual amulet. Without it no weapon hurts the body of a Swarm; it lies in the pack of the save: **put it on before a fight against a Swarm** |

All counts are within [one normal playthrough](item-availability.md); [gear-devil.json](mods/duel-test/gear-devil.json) lists them for the order `equip`.

## Duels with the full buffs

Fought from 2026-12-27 to 2026-12-29 with the [full buff set](duel-buffs.md), pets on both sides and the best rules known. **Place 12 of 13 with 1.5 of 10** ([ranking](duel-score-sheet.md#ranking-of-all-builds)).

| Opponent | Won | Lost | Drawn | Length |
|---|---:|---:|---:|---|
| [Fan Ghost](trickster-bloodrager-fan-ghost.md) | 0 | 2 | 0 | 23 to 25 s |
| [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) | 0 | 2 | 0 | 21 s |
| [Fan Swarm Five](swarm-five-classes.md) | 0 | 2 | 0 | 16 s |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | 0 | 2 | 0 | 17 s |
| [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md) | 0 | 2 | 0 | 17 s |
| [Fan Legend Five](legend-axe-thrower-fan-legend-five.md) | 0 | 2 | 0 | 18 to 19 s |
| [Fan Angel](angel-oracle-fan-angel.md) | 6 | 4 | 0 | 21 to 57 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | 2 | 8 | 0 | 19 to 56 s |
| [Fan Azata](azata-estoc-fan-azata.md) | 0 | 2 | 0 | 17 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | 2 | 0 | 0 | 22 s |
| [Fan Axe](legend-axe-thrower-fan-axe.md) | 0 | 2 | 0 | 17 to 24 s |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | 0 | 2 | 0 | 21 s |

## Duels in the round arena

**The results in this section are from before the full buffs and do not count any more** ([current ones](#duels-with-the-full-buffs)).

Real time, round arena, both sides with their automatic rules. All fights are listed, also those with a suit or weapon that was given up later.

| Opponent | His suit | Won | Lost | Drawn | Length |
|---|---|---:|---:|---:|---|
| [Fan Lich](undead-sorcerer-fan-lich.md) | Indomitable Life | 2 | 0 | 0 | 19 to 21 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | Living Fortress | 8 | 0 | 0 | 17 to 23 s |
| [Fan Angel](angel-oracle-fan-angel.md) | Indomitable Life | 1 | 0 | 1 | 45 to 67 s |
| [Fan Angel](angel-oracle-fan-angel.md) | Living Fortress | 9 | 5 | 0 | 15 to 52 s |
| [Fan Dragon](gold-dragon-oracle-fan-dragon.md) | Living Fortress | 2 | 0 | 0 | 46 to 52 s |
| [Fan Dragon](gold-dragon-oracle-fan-dragon.md) | Living Fortress, Ring of Evasion | 2 | 0 | 0 | 47 to 48 s |
| [Fan Dragon](gold-dragon-oracle-fan-dragon.md) | Robe of Magma | 2 | 0 | 0 | 51 to 52 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | Indomitable Life | 1 | 1 | 0 | 38 to 46 s |
| [Fan Legend](legend-archer-fan-legend.md) | Indomitable Life | 0 | 2 | 0 | 19 to 22 s |
| [Fan Axe](legend-axe-thrower-fan-axe.md) | Indomitable Life | 1 | 1 | 0 | 18 to 20 s |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | Indomitable Life | 1 | 0 | 1 | 16 to 23 s |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | Indomitable Life | 0 | 2 | 0 | 32 to 38 s |
| [Fan Azata](azata-estoc-fan-azata.md) | — | 2 | 0 | 0 | 20 to 26 s |
| [Fan Swarm](swarm-sword-saint.md) | Robe of Magma, Swarmbane Clasp | 0 | 2 | 0 | 16 to 17 s |
| [Fan Swarm](swarm-sword-saint.md) | Indomitable Life, Swarmbane Clasp | 0 | 7 | 1 | 20 to 52 s |
| [Fan Swarm Five](swarm-five-classes.md) | — | 0 | 2 | 0 | 15 to 16 s |

- **Fan Lich: 10 of 10, in both suits.** The song keeps him throwing far below 0 HP, and the silence comes in that time.
- **Fan Dragon: 6 of 6, with 3 different sets.** The calculation gave him 16%; it counted her breath at full strength, but in the game he passes nearly every Reflex save.
- **Fan Angel is close.** The lawful weapon she got on 2026-12-27 (morningstar *Righteous Dawn*) breaks the song. In the Living Fortress he does better than in the light suit.
- **The old [Fan Swarm](swarm-sword-saint.md) beat him 9 times and drew once.** A swarm of any size is immune to weapon damage without the [Swarmbane Clasp](item-availability.md); even with it, one lawful crossbow among six bodies ends the song after about 21 seconds, and the axes silence only one body at a time.
- Twenty-four of these duels, played before 01:08 on 2026-12-27, had a fault of the test mod: a guest from another save lost the Accord of Balance (20 HP and up to 3 initiative). It hit Fan Aeon in 6, Fan Devil in 14 and Fan Azata in 4 of them.
