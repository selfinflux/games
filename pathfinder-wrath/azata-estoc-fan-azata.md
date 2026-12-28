# Mutation Warrior 5 / Paladin 2 / Sword Saint 9 / Scaled Fist 2 / Sacred Huntsmaster 2 / Azata — the character "Fan Azata"

An Azata with one estoc in both hands, who fights on far below 0 HP as long as he sings. Built in the game on 2026-12-26 (Inevitable Excess, Unfair, crusade automode on, real time with pause), because the owner asked for an Azata who can cope with all the others, and not for one more axe thrower without looking at melee weapons and spells first.

**Place 9 of 13 in the [ranking](duel-score-sheet.md#ranking-of-all-builds) with 3.5 of 10,** from [duels with the full buffs](#duels-with-the-full-buffs) from 2026-12-27 to 2026-12-29. He wins most duels against Fan Angel, Fan Devil, Fan Demon and Fan Axe. Even with Fan Bow Dragon. He loses most against Fan Swarm Five, Fan Lich, Fan Aeon, Fan Swarm Caster, Fan Dragon Saint, Fan Legend Five and Fan Ghost.

## Which save to load

**"Fan Azata READY 1"** (`Manual_363`): level 20, MR10, rested, robe on, spells memorized, rods, Perfect Strike and Perfect Critical off, the game's own AI off, no buffs running, the Azata portrait. He stands in the camp of Threshold with the Accord of Balance (+2 on all six scores, +20 HP).

**Do not rest there without need.** Every rest outdoors at Threshold adds 30 Abyssal Corruption.

## How to play him

1. Load the save and save to a new slot.
2. **Take the right estoc in hand before the buffs** (weapon set 1 or 2), because Arcane Weapon goes on the weapon in hand.
3. Out of combat click **Important Buffs** (the star), wait, then **Normal Buffs**. If one is missing, press both once more.
4. **Put on the armor for this enemy** (table below).
5. Cast the short ones from the Azata book: Burst of Glory, Prayer, Shield of Dawn, Songs of Steel, **Protection of Nature.** They last 2 minutes. One spell every 6 seconds: ordered faster, every second one was lost.
6. Switch on **Song of Defiance** and start within 9 m (30 feet) of the enemy. The rules do the rest.
7. **Do not take him against somebody who carries a lawful weapon and knows about the song** ([why](#the-song-holds-only-until-somebody-takes-a-lawful-weapon)).
8. **When the enemy is dead and his HP are below 0, heal at once, before the song ends.** Otherwise he dies beside the body ([tested](devil-axe-thrower-fan-devil.md#the-song-of-defiance)).

| Enemy | Weapon set | Why |
|---|---|---|
| Undead and constructs: both Liches, an Angel in Carrion Form | 2: **Night Flash** (+5 speed shock, +5 initiative) | Brilliant Energy never hits them |
| Everybody else | 1: **Destroyer of Planes** (+5 agile brilliant energy) | Ignores armor and shield, about 15 to 25 points of the AC |

| Enemy | Armor | Why |
|---|---|---|
| Without a lawful weapon, or with a crossbow they first have to take in hand | Indomitable Life + Calming Warden | The song keeps him alive, the armor keeps him on his feet below 0 HP |
| With a weapon that is always lawful: Fan Axe, Fan Legend, Fan Devil | Haramaki of Divine Guidance + Cloth of Heavy Fortification | The song does not hold, so the higher AC of the robe counts |

| Rules file | For |
|---|---|
| [rules-azata.json](mods/duel-test/rules-azata.json) | Undead and constructs, Night Flash |
| [rules-azata-living.json](mods/duel-test/rules-azata-living.json) | Everybody else, Destroyer of Planes, song armor. Also his everyday file: [wrath-tactics-fan-azata.json](mods/wrath-tactics-fan-azata.json) |
| [rules-azata-robe.json](mods/duel-test/rules-azata-robe.json) | The same in the robe: Combat Expertise stays on |
| [rules-azata-holy.json](mods/duel-test/rules-azata-holy.json) | With Joy of Life, against an Aeon and a swarm |

All four are written by [make-azata-rules.js](mods/duel-test/make-azata-rules.js). In this order:

| Rule | Only if |
|---|---|
| Song of Defiance on, Close to the Abyss on | In combat |
| Combat Expertise off | Song armor: below 0 HP the AC is worth nothing |
| Free: Heroes Never Surrender, else Second Breath | The song has less than 7 rounds left |
| Instead of an attack: the same two spells | Less than 4 rounds left, and no free spell came |
| Free: Joy of Life | Aeon or swarm |
| Free: Potion of Heal | HP below 60%, or below 75% when the song is broken |
| Free: Protection of Nature, Songs of Steel | Not running |
| Potion of Heal | The enemy is in Last Stand, HP below 80% |
| After the fight: Second Breath or Heroes Never Surrender, then Potion of Heal | The song still runs, HP low |
| Arcane Strike **or** Arcane Accuracy | [Never both](mod-setup.md#rules-for-somebody-who-fights-with-a-weapon): the accuracy against undead, the strike against everybody else |
| Power Attack off and on | Undead only: off when too many blows would miss |
| Full attack | Always |

**Why he does not drink when nothing is going on** (asked by the owner): a potion is free only once in 6 seconds, and only while Thundering Blows has not taken that free spell. In the enemy's Last Stand and after the fight he drinks at once.

## Why this build

The owner asked to compare weapons and spells first. Calculated for an Azata with the same levels ([the clock](duel-score-sheet.md)):

| Way to fight | Result |
|---|---|
| Two throwing axes with the song | Works, but it is a weaker [Fan Devil](devil-axe-thrower-fan-devil.md) |
| **One weapon in both hands with the song** | **The best:** more damage a hit, and the time he needs does not matter while nobody can kill him |
| Two melee weapons | In between |
| Spells with the song | 0% against the Gold Dragon: his spell levels stop at 7 |

- **So melee does work after all, but only with this song.** Every other melee build here dies before it has done its work, because no melee weapon silences a caster ([794 checked](demon-axe-thrower-fan-demon.md#no-melee-weapon-instead)).
- **Why an estoc:** it is the only kind of weapon with both a Brilliant Energy and a +5 speed piece that one playthrough gives, it can be used with Weapon Finesse, and it is held in both hands (Power Attack ×1.5).

| Power | What it does |
|---|---|
| **Song of Defiance** (MR3) | Regeneration that only lawful damage stops. 10 rounds; Second Breath and Heroes Never Surrender fill it up again, free with Razmir's Mask |
| **Supersonic Speed** | Haste all the time, 20% of attacks and 10% of spells miss, half damage from areas |
| **Incredible Might** | +10 morale to hit and damage |
| **Marvelous Endurance** | Fast healing, temporary HP when critically hit, DR 10/— below 25% HP |
| **Protection of Nature** (level 6, 2 minutes) | Half of all attacks against him miss, immunity to cold |
| **Songs of Steel** (level 6, 2 minutes) | 2d6 + 20 sonic damage on the first attack of every round |
| **Joy of Life** (level 6, 10 rounds) | All his damage is holy: it hurts a swarm that is immune to weapons, and it passes the Aeon's Edict of Invulnerability |
| **Unbreakable Bond** (level 7) | +3 luck on saves, DR 5/—, immunity to mind-affecting effects |
| **Deadly Beauty** (level 4) | DR 5/adamantine, 1d6 + 20 back for every melee hit |

### The song holds only until somebody takes a lawful weapon

Fan Angel lost the first 2 duels against him. The owner asked at once why the Angel had no lawful weapon. **She had one all the time:** Fan Angel carries an [Axiomatic Bleed Heavy Crossbow +5](item-availability.md) as her third weapon set and Fan Lich carries the same as his second, but no rule ever took it in hand. With three more rules ([add-lawful-shot.js](mods/duel-test/add-lawful-shot.js): below 0 HP take the crossbow and shoot, then back to the first weapon) the same duels end the other way ([results](#duels-in-the-round-arena)).

**Three more characters had none at all, seen by the owner on 2026-12-27:** Fan Azata stood at -5800 HP and went on hitting Fan Aeon. Fan Aeon, Fan Bow Dragon and Fan Demon now carry the same crossbow in their fourth weapon set, with the same three rules.

| Opponent | Without the crossbow | With it |
|---|---|---|
| Fan Aeon | He lost all 4 | **He won 7 of 8.** At -529 HP the first bolt that hit killed the Azata at once |
| Fan Bow Dragon | She lost both | She won 2 of 10. She is mostly dead before she can shoot |

**A crossbow is no sure win.** Taking it in hand costs a move action and the shot a standard action. Whoever brings the Azata below 0 HP with his last action has to live another 3 to 6 seconds. Fan Angel lost both duels with the full buffs for that reason, although her rules worked.

**A potion is better than the crossbow** (found on 2026-12-27, after Fan Dragon Saint had lost a duel during the 6 seconds of the change). A [Potion of Align Weapon (Lawful)](duel-buffs.md#the-set) makes the weapons in hand lawful for 3 minutes. Fan Aeon, Fan Demon, Fan Bow Dragon, Fan Dragon Saint and Fan Legend Five have it on the Normal button now, and a rule on top of the list drinks another one as a free cast of Razmir's Mask while the song runs ([add-lawful-potion.js](mods/duel-test/add-lawful-potion.js)). The crossbow stays as a reserve.

**So the strength of this build is a trap for whoever does not know it.** One bolt with 1 point of damage is enough, and the crossbow is a simple weapon that everybody can use.

### Would Dimension Strike have been better?

Found after he was built, while Fan Lich turned 37 of 56 blows with his AC of 70: the Magus arcana Dimension Strike turns melee attacks into touch attacks for 1 round, for a swift action and 2 points of the pool. He has the 9 Magus levels for it and could take it at level 19 with Extra Arcana, instead of Arcane Strike. Then Night Flash would hit Fan Lich with nearly every blow.

Calculated with his measured numbers, 150 runs a pair, everybody with a lawful weapon:

| Against | As built | With Dimension Strike, song armor | With Dimension Strike, Living Fortress |
|---|---:|---:|---:|
| Sorcerer Lich | 0% | 20% | 25% |
| Wizard Lich | 5% | 5% | 15% |
| Angel | 17% | 25% | 17% |
| Fan Axe | – | 5% | 24% |
| Fan Devil | – | 24% | 56% |

**Better, but it does not change who wins,** so he was not built again.

## Buffs

**Added on 2026-12-27 for the [full buff set](duel-buffs.md),** all from scrolls and potions in the pack, read by the same two buttons. Important Buffs: Legendary Proportions (with 1 Dinosaur Bone), Fiery Body, Foresight, Heroic Invocation, Blessing of Luck and Resolve, a Potion of Barkskin. Normal Buffs: Vampiric Shadow Shield. The numbers with these buffs are in [the table](duel-buffs.md#what-it-brought).

| Button | Buffs |
|---|---|
| **Important** | Reduce Person, Shield, Greater Heroism (potion), Good Hope, Friendly Hug, Unbreakable Bond; switches on Power Attack, Enduring Blade, Ghost Touch, Flaming and Frost |
| **Normal** | Mutagen (DEX), Arcane Weapon, True Seeing, Death Ward, Freedom of Movement, Echolocation, Deadly Beauty; switches on Combat Expertise and Close to the Abyss |
| By hand | The armor, Burst of Glory, Prayer, Shield of Dawn, Songs of Steel, Protection of Nature, the song |

The settings file is [mods/buff-it-2-fan-azata.json](mods/buff-it-2-fan-azata.json).

## Numbers

Read in the game with all buffs, the potion and the Accord of Balance:

| | Song armor | Robe |
|---|---:|---:|
| HP | 332 + 40 | 332 + 40 |
| AC | 32, in the fight 38 | 51 before the fight, flat-footed 31 |
| Fortitude / Reflex / Will | 46 / 42 / 39 | 50 / 46 / 43 |
| Initiative with Night Flash / Destroyer of Planes | 54 / 49 | 49 |

| Attack | Night Flash | Destroyer of Planes |
|---|---|---|
| First blow | +58, with Arcane Accuracy +63 | +59, with Arcane Accuracy +64 |
| Full attack | 7 to 8 blows in 6 seconds: 4 at the full bonus, then −5, −10, −15 | the same |
| Damage a blow | 65 to 96, 81 on average against Fan Lich, and 17 once a round from Songs of Steel | 75 on average against Fan Angel |
| Hits seen | 19 of 56 against AC 70 (Fan Lich) | 52 of 56 against Fan Angel (his AC counts as 39) |

STR 19, DEX 38, CON 22, INT 21, WIS 17, CHA 20.

## Picks

Aasimar (Musetouched), Pickpocket, Iomedae, Lawful Good. STR 13, DEX 17 + 2, CON 14, INT 13, WIS 11, CHA 10 + 2; every increase in DEX (24 at level 20). Skills: Use Magic Device, Perception and Mobility, the rest Persuasion.

| Level | Class | Picks |
|---:|---|---|
| 1 | Fighter (Mutation Warrior) 1 | Weapon Finesse, Power Attack |
| 2 | Fighter 2 | Focused Strike (no Power Attack penalty on the first attack) |
| 3 | Fighter 3 | Iron Will; Mutagen |
| 4 | Fighter 4 | Combat Reflexes |
| 5 | Fighter 5 | Improved Initiative; Weapon Training (Heavy Blades) |
| 6–7 | Paladin 1–2 | Combat Expertise (7); Smite Evil, Divine Grace |
| 8 | Magus (Sword Saint) 1 | Chosen weapon **Estoc** |
| 9 | Magus 2 | Weapon Specialization (Estoc) |
| 10 | Magus 3 | Arcane Accuracy |
| 11 | Magus 4 | Improved Critical (Estoc) |
| 12 | Magus 5 | Critical Focus |
| 13 | Magus 6 | Toughness; Enduring Blade |
| 15 | Magus 8 | Greater Weapon Focus (Estoc) |
| 16 | Magus 9 | Arcane Weapon +3 |
| 17 | Monk (Scaled Fist) 1 | Extra Arcana: Ghost Blade; Dodge |
| 18 | Monk 2 | Blind Fight; Evasion |
| 19 | Inquisitor (Sacred Huntsmaster) 1 | Arcane Strike (+5 damage at his caster level 20); Good domain; Smilodon |
| 20 | Inquisitor 2 | Cunning Initiative |

- **Base attack +16/+11/+6/+1.** Monk has the full base attack bonus. The class page of the level-up shows the value before the level, the last page shows the one after it.
- **In lists of weapons the first line is not the chosen weapon** in Improved Critical and Weapon Training. Check the name in the tab above.

| MR | Picks |
|---:|---|
| 1 | Close to the Abyss, Last Stand |
| 2 | Weapon Finesse (Mythic) |
| 3 | **Azata**; Unrelenting Assault |
| 4 | Power Attack (Mythic); **Supersonic Speed** |
| 5 | Always a Chance |
| 6 | Iron Will (Mythic); **Incredible Might** |
| 7 | Rupture Restraints |
| 8 | Weapon Specialization (Mythic, Estoc); **Marvelous Endurance** |
| 9 | Thundering Blows; the game offers the Azata portrait here |
| 10 | Improved Initiative (Mythic); **Favorable Magic** |

**Improved Initiative (Mythic) and not Toughness (Mythic) at MR10:** calculated with the robe, +10 initiative lifts him from 32% to 44% against Fan Axe and from 22% to 41% against Fan Devil. 20 more HP changed nothing.

### Spells

| Book | Known |
|---|---|
| Magus 1 | **Shield ×3, Reduce Person ×3** memorized; Magic Missile, Expeditious Retreat, Vanish, True Strike, Enlarge Person, Grease |
| Magus 2 | **Mirror Image ×3, Glitterdust;** Effortless Armor, Invisibility, Blur, Cat's Grace |
| Magus 3 | **Displacement ×3;** Haste, Greater Magic Weapon, Dispel Magic, Slow, Keen Edge |
| Inquisitor 1 | Remove Fear, Protection from Alignment, Divine Favor |
| Azata 1 | Unbreakable Heart, Command, Bless, Bane, Challenge Evil, Haze of Dreams |
| Azata 2 | Blessing of Luck and Resolve, Aid, Cacophonous Call, Castigate, Hideous Laughter, Hold Animal |
| Azata 3 | **Prayer, Good Hope,** Heroism, Litany of Eloquence, Hold Person, Crushing Despair |
| Azata 4 | **Freedom of Movement, Echolocation, Shield of Dawn,** Confusion, Greater Animal Aspect, Forced Repentance |
| Azata 5 | **Burst of Glory,** Hold Monster, Greater Command, Mass Cacophonous Call, Mass Castigate |
| Azata 6 | Greater Heroism, Overwhelming Presence, Mass Blessing of Luck and Resolve, Cloak of Dreams |
| Azata 7 | Power Word Blind, Waves of Ecstasy, Mass Hold Person |

These come by themselves with the path: Field of Flowers, Ode to Miraculous Magic, Rejuvenating Poem, Voice of Renewal (2); Nature's Grasp, Optimistic Smile, Rainbow Dome (3); **Deadly Beauty,** Chaotic Healing, Waterfall (4); **Friendly Hug, Second Breath,** Sudden Squall (5); **Joy of Life, Protection of Nature, Songs of Steel,** Rainbow Starfall, Winds of the Fall (6); **Heroes Never Surrender, Unbreakable Bond,** Rainbow Arrows, Revolt, Water Torrent (7). The book casts at level 20 on Charisma, spontaneously, with 5/5/5/5/5/4/3 slots, and armor does not disturb it.

## Gear

| Slot | Item |
|---|---|
| Hands | Set 1: Destroyer of Planes. Set 2: Night Flash. The other hand stays empty |
| Head, glasses | Wind Master Helmet, Razmir's Mask |
| Belt, neck, cloak | Flawless Belt of Physical Perfection +8, Legacy of the Last Azlanti, Cloak of Resistance +7 |
| Wrists, gloves, boots | Bracers of Slaughter, Gloves of Dueling, Boots of Outbreak |
| Rings | Ring of Guiding Star, Hasting Expanse |
| Armor and shirt | Haramaki of Divine Guidance + Cloth of Heavy Fortification; in the pack Indomitable Life, Living Fortress and Calming Warden |
| Quick slots | 3 Greater Quicken Metamagic Rods, Potion of Heal |
| Pack | 5 Potions of Heal, 6 Potions of Greater Heroism, the ring Bane of Spirit (against swarms), 6 scrolls each of Death Ward and True Seeing |
| Neck, against a Swarm | [Swarmbane Clasp](item-availability.md#weapons-tried-against-the-swarm-2026-12-28) instead of the usual amulet. Without it no weapon hurts the body of a Swarm; it lies in the pack of the save: **put it on before a fight against a Swarm** |

Destroyer of Planes is sold once by the exotic vendor of Act 5, Night Flash once by the Virlong vendor of Act 4. All counts are within [one normal playthrough](item-availability.md); [gear-azata.json](mods/duel-test/gear-azata.json) lists them for the order `equip`, and [gear-azata-night-flash.json](mods/duel-test/gear-azata-night-flash.json) puts Night Flash into set 2.

## Duels with the full buffs

Fought from 2026-12-27 to 2026-12-29 with the [full buff set](duel-buffs.md), pets on both sides and the best rules known. **Place 9 of 13 with 3.5 of 10** ([ranking](duel-score-sheet.md#ranking-of-all-builds)).

| Opponent | Won | Lost | Drawn | Length |
|---|---:|---:|---:|---|
| [Fan Ghost](trickster-bloodrager-fan-ghost.md) | 0 | 2 | 0 | 23 to 27 s |
| [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) | 0 | 2 | 0 | 21 to 22 s |
| [Fan Swarm Five](swarm-five-classes.md) | 0 | 2 | 0 | 17 to 18 s |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | 1 | 7 | 0 | 23 to 37 s |
| [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md) | 0 | 4 | 0 | 18 to 24 s |
| [Fan Legend Five](legend-axe-thrower-fan-legend-five.md) | 0 | 2 | 0 | 31 to 35 s |
| [Fan Angel](angel-oracle-fan-angel.md) | 2 | 0 | 0 | 50 to 51 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | 2 | 2 | 0 | 23 to 39 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | 0 | 2 | 0 | 25 to 35 s |
| [Fan Axe](legend-axe-thrower-fan-axe.md) | 6 | 4 | 0 | 24 to 43 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | 2 | 0 | 0 | 17 s |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | 2 | 0 | 0 | 17 s |

## Duels in the round arena

**The results in this section are from before the full buffs and do not count any more** ([current ones](#duels-with-the-full-buffs)).

Real time, round arena, both sides with their automatic rules. All fights are listed, also those with a suit or weapon that was given up later.

| Opponent | His suit | Won | Lost | Drawn | Length |
|---|---|---:|---:|---:|---|
| [Fan Lich](undead-sorcerer-fan-lich.md) | Indomitable Life | 0 | 7 | 0 | 23 to 51 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | Indomitable Life, Greatclub (Disruption) | 0 | 9 | 0 | 24 to 74 s |
| [Fan Angel](angel-oracle-fan-angel.md) | Living Fortress | 3 | 1 | 0 | 32 to 59 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | Living Fortress | 1 | 0 | 1 | 37 to 45 s |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | Living Fortress | 2 | 0 | 0 | 19 to 21 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | Living Fortress | 0 | 2 | 0 | 20 to 26 s |

- **Fan Lich: 0 of 16.** Nothing in this build stops a caster. A Greatclub of Disruption does not help: 353 swings, 70 hits, 39 Will saves, none failed, because Iron Will (Mythic) lets him roll two dice ([why](duel-rules-and-mechanics.md#disruption-weapons-and-natural-1)).
- **Fan Angel: 3 of 4,** as long as the Angel had no lawful weapon. With one the song ends early.
- **Fan Devil beats him:** the axe is lawful.
- Twenty-four of these duels, played before 01:08 on 2026-12-27, had a fault of the test mod: a guest from another save lost the Accord of Balance (20 HP and up to 3 initiative). It hit Fan Aeon in 6, Fan Devil in 14 and Fan Azata in 4 of them.
