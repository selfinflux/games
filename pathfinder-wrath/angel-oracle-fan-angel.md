# Oracle 20 / Angel MR10 — the character "Fan Angel"

The [Angel Oracle](angel-oracle.md) of the [duel score sheet](duel-score-sheet.md), built and tested in game on 2026-12-24 (Inevitable Excess, Unfair, crusade automode on, real time with pause). This page holds everything about the character: the save, how to play her, the automatic play, the test results, and all numbers, gear, spells and buffs. The build itself and its match-ups are in the [guide](angel-oracle.md).

- **Checked in game:** the natural way from level 1 to 20 and MR1 to MR10, the merged spellbook, initiative, Storm of Justice, the words that kill, Phoenix Gift, Last Stand, the Robe of Runes, all buffs, and whole fights played by rules.
- **Phoenix Gift needs one trick.** Cast before the fight it goes off during Last Stand and is wasted. Put the buffs up, save, **load that save**, then fight: now it goes off first and Last Stand after it, 2 full lives ([seen in game](#phoenix-gift-before-last-stand)).
- **With the full buffs and both rods she won both duels against [Fan Lich](undead-sorcerer-fan-lich.md).** Before that, both played by automatic rules made for this duel: he won 19 of 20, she won 1 ([what was seen](duel-score-sheet.md#the-duel-in-the-game)). [In turn-based mode](duel-score-sheet.md#the-same-duel-in-turns) he won 35 of 40, she won 5.
- **Place 7 of 13 in the [ranking](duel-score-sheet.md#ranking-of-all-builds) with 4.0 of 10,** from [duels with the full buffs](#duels-with-the-full-buffs) from 2026-12-27 to 2026-12-29. She wins most duels against Fan Lich, Fan Demon, Fan Axe and Fan Legend Five. Even with Fan Bow Dragon. She loses most against Fan Swarm Five, Fan Devil, Fan Aeon, Fan Azata, Fan Swarm Caster, Fan Dragon Saint and Fan Ghost.
- **Not checked:** a duel against a player who pauses and chooses, and the rods against a Swarm with Magic Nullification.

## Which save to load

**"Fan Angel READY 2"** (`Manual_218`): rested, all gear on, weapon set 2 in hand, one Grandmaster's Rod switched on, action bar and buff buttons set, no buffs running, the game's own Artificial Intelligence off for her. On 2026-12-25 it replaced "Fan Angel READY": only the starting gear, a Potion of Cure Light Wounds and the torches left the pack, everything else is the same (compared in the save files).

A save with the buffs up is not kept: make it before the fight, as in the [steps below](#automatic-play). Loading it puts Phoenix Gift before Last Stand, and the short buffs, Sun Form among them, last only a few minutes.

She stands alone in the camp of Threshold. From the start of the DLC the way there is: rug hall, west stairs, down the curved stairs, hall with the blue cracks, south-west stairs, along the curved stairs to the east, tiled hall, north passage, blue portal, and in the Group Manager **Accept** with nobody else. The barrier of fog at the compass mark of the map cannot be passed. One rest on the plateau west of the white tent fills all spells.

## How to play her

### Automatic play

The mod Wrath Tactics casts everything by itself.

1. Load `Manual_218` and save to a new slot.
2. Out of combat click **Important Buffs** (the star). Wait 11 seconds.
3. Click **Normal Buffs** right before the fight. Wait 10 seconds.
4. **Save to a new slot and load that save.** This puts Phoenix Gift before Last Stand ([why](#phoenix-gift-before-last-stand)). Time stands still while the game loads, so no buff gets shorter.
5. Walk up to the enemy. The fight runs alone. An order by hand always comes first, and the rules go on after it.
6. The small `T` on her portrait switches the rules off and on. Do that against weak enemies, because the rules spend the same slots and rods on them.

What the rules cannot do, and you can:

- **The Robe of Runes.** Click the small arrow **above** a spell on the action bar, then the robe, not the icon of the robe itself. It gives back 1 spent slot of that level and +2 on all DCs for 2 rounds, twice a day. The best use is a slot of Phoenix Gift.
- **Changing weapon sets.** Set 2 (Destroyer of Planes and Dagger of the Betrayer) gives the Words DC 43 instead of 39. Set 1 (Night Flash) gives 5 initiative. Change them in the inventory: the key `x` did nothing in the test.
- **Choosing the enemy.** She aims at the nearest one.
- **Keeping the free spell for a Storm against another Lich.** Rule 2 renews Phoenix Gift against everybody, as soon as Last Stand has gone off. Against the Undead Sorcerer, who silences her, that costs a Storm that is worth more ([calculation](angel-oracle.md#next-rounds-against-a-lich)): give key `1` by hand there as soon as the free spell is ready.
- **Refilling the quick slot.** After a Potion of Heal is drunk, the slot stays empty although 5 more are in the pack. The rules find those in the pack too.

### By hand

The order of spells for each opponent is in the [combat plan](angel-oracle.md#combat-plan). Two things about the keys:

- **Key `9`, Phoenix Gift, asks for a target:** click her own portrait. Without that click nothing is cast.
- **Do not right-click a spell on the action bar.** That switches the game's own automatic on for it.

### Action bar

| Key | Ability | Slot level |
|---:|---|---:|
| `1` | Storm of Justice, Bolstered | 8 |
| `2` | Storm of Justice, Bolstered and Empowered | 9 |
| `3` | Storm of Justice, plain: the standard cast | 8 |
| `4` | Holy Word, Persistent | 9 |
| `5` | Blasphemy, Persistent | 9 |
| `6` | Holy Word | 7 |
| `7` | Blasphemy | 7 |
| `8` | Heal | 6 |
| `9` | Phoenix Gift | 10 |
| `0` | Potion of Heal | — |
| `-` | Grandmaster's Rod | — |
| `=` | Greater Quicken rod | — |
| Slot 13 | Robe of Runes | — |
| Slot 14 | Sun Form | 9 |

## Automatic rules

38 rules, checked from top to bottom twice a second of game time. All but the first work only in combat. "Free" is the free spell of Razmir's Mask, "used" means it was spent less than 6 seconds ago. Every Storm of Justice is aimed at the ground, so Spell Turning cannot send it back.

| # | Rule | Only if | Does |
|---:|---|---|---|
| 1 | Angelic Halo on | It is off, in or out of combat | Switches it on |
| 2 | Phoenix Gift again | Free, it is gone, **Last Stand has gone off**, 1 slot of level 10 | Phoenix Gift |
| 3 | Low HP: potion | HP below 50%, and silenced or no slot of level 6 left | Potion of Heal |
| 4 | Low HP: Heal | HP below 50%, not silenced, Sword of Heaven up | Heal, swift through Speed of Light: 151 HP |
| 5 | Low HP without Sword of Heaven | As in 4, but the sword has run out | Heal with a Greater Quicken rod |
| 6 | Sun Form again | Free, it has run out, from round 2, 1 slot of level 9 | Sun Form |
| 7 | Free cast: Holy Word | Free, a living **evil** enemy within 10 m, at most 20 hit dice, over 300 HP, Will save 30 or less, spell resistance no obstacle | Persistent Holy Word |
| 8 | Free cast: Blasphemy | The same for an enemy who is **not evil** | Persistent Blasphemy |
| 9 | Free cast: Storm | Free, 3 slots of level 8 | Bolstered Storm with a Grandmaster's Rod |
| 10 | Free cast: Storm, level 8 low | Free, 1 slot of level 9 | Bolstered and Empowered Storm with a Grandmaster's Rod |
| 11 | Free cast: last slots | Free, 1 slot of level 8 | As in 9 |
| 12, 13 | Swift cast: Holy Word, Blasphemy | Used, as in 7 and 8, but Will save 26 or less | The plain Word of level 7, swift through Speed of Light |
| 14 | Swift cast: Storm | Used, 2 slots of level 9 | Bolstered and Empowered Storm with a Greater Quicken rod |
| 15 | Swift cast: Bolt of Justice | Used, level 9 nearly spent, 4 slots of level 6 | Bolt of Justice, swift through Speed of Light |
| 16 | Swift: ray of Sun Form | Levels 9 and 6 nearly spent | The ray |
| 17 | Opening, standard cast | Used, 1 slot of level 8, once a fight | Plain Storm with a Grandmaster's Rod |
| 18 to 35 | Second round: free cast first | As in 17, once a fight each | Nothing for half a second each, so that the free spell of every later round is not lost ([why](mod-setup.md#the-rules-of-fan-lich)) |
| 36 | Standard cast: Storm | As in 17 | As in 17 |
| 37 | Eye of the Sun | Level 8 spent, 2 slots of level 10 | Eye of the Sun with a Grandmaster's Rod; the last slot stays for Phoenix Gift |
| 38 | Bolt of Justice | Levels 8 and 10 spent, 2 slots of level 6 | Bolt of Justice with a Grandmaster's Rod |

- **Rule 2 waits until Last Stand has gone off.** A Phoenix Gift renewed before that would go off during Last Stand and be wasted. Renewed during it, the spell waits for its end ([test](#phoenix-gift-before-last-stand)).
- **Rule 2 stands before the healing rules** for a reason. If the free spell of the mask is ready, a Heal uses it up and nothing is left for Phoenix Gift. The other way round both go out in the same round, because Heal is a swift action as well.
- **Rules 3 to 5 wait while Last Stand runs and a Phoenix Gift is up.** Nothing can kill her then, and the Phoenix Gift fills her up afterwards.
- **The mod cannot work out the save against a Word.** Its condition "DC minus save" never holds for Holy Word and Blasphemy, so the rules look at the Will save itself.
- **The mod cannot use the Robe of Runes**, because the game wants to know which slot it should give back.
- A Swarm with Magic Nullification is not covered: play that one by hand.

The file is [mods/wrath-tactics-fan-angel.json](mods/wrath-tactics-fan-angel.json); how to put it back is on the [mods page](mod-setup.md#fan-angel).

## Buffs

**Added on 2026-12-27 for the [full buff set](duel-buffs.md),** all from scrolls and potions in the pack, read by the same two buttons. Important Buffs: Legendary Proportions (with 1 Dinosaur Bone), Fiery Body, Foresight, Heroic Invocation, Echolocation, Blessing of Luck and Resolve, a Potion of Barkskin. Normal Buffs: Vampiric Shadow Shield, a Potion of Haste. The numbers with these buffs are in [the table](duel-buffs.md#what-it-brought).

| Button | Buffs |
|---|---|
| **Important** (long, press first) | Phoenix Gift; Death Ward; True Seeing; Spell Resistance (42 for 30 minutes, more than the 38 of the Heartstone); Effortless Armor; Aegis of the Faithful |
| **Normal** (short, right before contact) | Potion of Heroism, Greater; Sword of Heaven; Bestow Grace of the Champion; Eaglesoul; Sun Form |

- Both buttons together leave 2 slots of level 10, 6 of level 9, 8 of level 8, 7 of level 7, 6 of level 6 and 5 of level 5, and every charge of the rods, also with the Grandmaster's Rod switched on.
- **Freedom of Movement is permanent** on her with this gear, so the spell is not needed. The halo and the wings are permanent too.
- The settings file is [mods/buff-it-2-fan-angel.json](mods/buff-it-2-fan-angel.json).

## Numbers

Read in game. The Accord of Balance is a story bonus of the DLC, +2 to all abilities; a duel character does not have it. The second column is calculated from the first.

| Value | With the Accord of Balance | Without |
|---|---:|---:|
| HP | **383**, 11 temporary | 363, of them 20 favored class |
| STR / DEX / CON / INT / WIS / CHA, both buttons | 21 / 28 / 26 / 22 / 20 / 34 | 19 / 26 / 24 / 20 / 18 / 32 |
| Initiative, best of three d20 | + 45, with Night Flash **+ 50** | + 44, + 49 |
| AC with both buttons | 54; 57 against melee (wings), **63** against an evil one | 53, 56, 62 |
| AC without buffs | 39 | 39 |
| Saves with both buttons | 53 / 55 / 56, 6 more against evil | 50 / 52 / 53 |
| Saves without buffs | 37 / 38 / 40 | 35 / 36 / 38 |
| DC of Holy Word and Blasphemy | **43** with weapon set 2, 39 with Night Flash; 2 more after the robe | 42, 38 |
| DC of Storm of Justice (blindness only) | 37 with set 2, 35 with Night Flash | 1 less |
| Enemy saves | −4: halo 2, Piercing Rays 2 | the same |
| Caster level, concentration | 30, + 48 | 30, + 47 |
| Damage reduction | 15/—, 20 against arrows without magic | the same |
| Energy resistance | 50 acid, cold, electricity, fire; 30 sonic and negative; 10 holy, unholy, divine | the same |
| Speed | 40, with both buttons 80 | the same |

The guide's calculated numbers were right: HP 343 without the favored class, initiative 44 and 49, DC 42. Its AC had left out Eaglesoul (2), the wings (3) and Haste (1), its saves 1 point of the cape and on Reflex 1 of Haste. The Haste comes from Speed of Light, as long as the Sword of Heaven is up.

## Duels with the full buffs

Fought from 2026-12-27 to 2026-12-29 with the [full buff set](duel-buffs.md), pets on both sides and the best rules known. **Place 7 of 13 with 4.0 of 10** ([ranking](duel-score-sheet.md#ranking-of-all-builds)).

| Opponent | Won | Lost | Drawn | Length |
|---|---:|---:|---:|---|
| [Fan Ghost](trickster-bloodrager-fan-ghost.md) | 0 | 2 | 0 | 39 to 43 s |
| [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) | 1 | 9 | 0 | 42 to 93 s |
| [Fan Swarm Five](swarm-five-classes.md) | 0 | 2 | 0 | 35 to 36 s |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | 4 | 6 | 0 | 18 to 51 s |
| [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md) | 0 | 2 | 0 | 40 to 41 s |
| [Fan Legend Five](legend-axe-thrower-fan-legend-five.md) | 8 | 2 | 0 | 18 to 52 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | 2 | 2 | 0 | 218 to 412 s |
| [Fan Azata](azata-estoc-fan-azata.md) | 0 | 2 | 0 | 50 to 51 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | 2 | 0 | 0 | 20 to 38 s |
| [Fan Axe](legend-axe-thrower-fan-axe.md) | 2 | 0 | 0 | 41 to 63 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | 4 | 6 | 0 | 21 to 57 s |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | 6 | 4 | 0 | 13 to 64 s |

**Against Fan Bow Dragon it is a war of nerves:** 218 to 412 seconds, 2 won and 2 lost. The last Storm of Justice falls after 34 to 42 seconds, the last breath of the dragon after 95 to 129. Then both have only weapons and healing, and as long as Dragon Pride is up Fan Angel's weapon does nothing. In the 2 duels she won it ended while she was still alive, and the dragon was dead 46 to 55 seconds later. In the 2 she lost, she fell first.

## Test results

**The results in this section are from before the full buffs and do not count any more** ([current ones](#duels-with-the-full-buffs)).

All fights on 2026-12-24 on Unfair, solo, in real time with pause, with both buff buttons on. The enemies except the group of the Vavakia were placed with ToyBox and are in no save.

### What passed

| What | Seen |
|---|---|
| Holy Word and Blasphemy kill level-20 characters | 3 level-20 adventurers (Barbarian, Cleric, Fighter): Holy Word killed the 2 who failed their save, Blasphemy all 3. A Cleric who made the save twice (45 and 47 against DC 39) took 82 damage. Her own Words come back to her without effect |
| Initiative | Best of three dice, for example 9, 13 and 14 + 50 = 64. She is immune to the stagger of the first round, and no spell was lost |
| Storm of Justice, free cast with the Grandmaster's Rod | **936** to an undead, 624 to a demon, 414 to a human |
| Storm of Justice, standard cast with the rod | 456 to a demon |
| Storm of Justice from a slot of level 9, no rod | 561 to 603 to an undead dragon, 423 to 525 to demons, 270 to 330 to others |
| Phoenix Gift | Fills her up to full HP when she would die, and deals 142 to 182 to undead within 20 feet. **It can be cast again as the free spell** |
| Robe of Runes | A slot of Phoenix Gift back (2 to 3), DC of the Word from 39 to 41 |
| Heal | 151 HP as the swift action |
| Razmir's Mask | A Vavakia, 2 Coloxus Dominators and a Kalavakus cast at her for 107 seconds; every Feeblemind, Dominate Monster, Energy Drain, Chains of Light, Enslave Soul and breath went back |

### What did not work as calculated

- **The return after death comes too late for somebody who fights alone.** Twice she died with everything spent, and "Your party has been defeated" came at once. By the code the group leaves combat 3 seconds after its last member falls, and out of combat the game does not wait. The Final Revelation needs 6 seconds. The rule of 2 rounds that this repo had relied on only holds while combat runs. With a companion or a pet still standing she would probably come back; that was not tested.
- **A Phoenix Gift that is up before Last Stand goes off during it.** The hit that would kill her starts Last Stand with 1 HP, and the next hit already sets off the Phoenix Gift, although nothing could kill her for the next 12 seconds. Seen in all 4 long fights. One that is cast **during** Last Stand stays until its end and goes off then. For the one cast before the fight there is a way around it:

### Phoenix Gift before Last Stand

**Buffs up, save to a new slot, load that save, fight.** Tested on 2026-12-24 with the rules switched off and 2 Skeletal Champions hitting her:

| Order | Seen in the combat log |
|---:|---|
| 1 | The first hit that would have killed her set off Phoenix Gift: healed for 410, back to full HP, 150 and 170 damage to the 2 enemies. Last Stand was not touched |
| 2 | 6 more hits emptied her again. The next one would have killed her and did not: Last Stand |
| 3 | She stood under 21 more hits, about 1,250 damage, then died |

- **Why it works (by the code).** Phoenix Gift and the guard of Last Stand answer to the same hit, in the order in which they were switched on. Last Stand is switched on by a rest, so a Phoenix Gift cast later always comes second. Loading a save sorts all effects of a character anew, with a sorting that does not keep the order of equal entries, and with her full set of buffs Phoenix Gift comes out before Last Stand.
- **It depends on the number of effects on her.** With both buff buttons she has 258. By calculation it works from 245 to 277 and fails outside of that, so use both buttons and do not add a dozen other buffs.
- **It is worth** 7 of 100 runs against the Undead Sorcerer and 4 against the Wizard Lich ([calculation](duel-score-sheet.md#other-checks)). Without it her score is the same.
- **In the fight itself** the best moment to renew Phoenix Gift is while Last Stand runs, or after it (key `9` and a click on her portrait). Rule 2 does exactly that. She has 2 renewals. Silenced she cannot renew.
- **Last Stand does not wait for a deadly hit.** It starts as soon as a hit leaves her with less than 5% of her HP, that is 19 or fewer. If that comes first, the Phoenix Gift from before the fight still goes off during Last Stand, and nothing can prevent it. The enemies of the test hit for about 60, and it happened in 4 of the 5 fights below; the harder the hits, the rarer it is. The [calculation](duel-score-sheet.md) of the duels includes it.

### Automatic fights

Nothing was ordered by hand.

| Enemies | Result |
|---|---|
| 3 Skeletal Champions, CR 23 | All dead after 3.5 seconds: 1 Storm, 936 to each |
| 3 level-20 adventurers, CR 20 | All dead after 3.5 seconds: Persistent Blasphemy, then Blasphemy as the swift action |
| Vavakia CR 28, 2 Coloxus Dominators CR 27, Kalavakus Marauder | All dead after 9.7 seconds, no HP lost |
| 2 Raveneers, CR 36 | Both dead after 4 seconds |
| 2 Skeletal Champions, only rules 1 to 6 on | 4 Heals and 2 renewed Phoenix Gifts by themselves; alive for 32 seconds without a single attack |
| The same with the healing rules as they are now | No Heal wasted during Last Stand; the renewed Phoenix Gift filled her up at its end |
| The same with rule 2 as it is now | All 3 Phoenix Gifts went off, 2 of them as full lives after Last Stand; alive for 37 seconds without a single attack |
| The group of the Vavakia, only rules 1 to 6 on | 107 seconds without an attack: lowest 126 HP, 1 Heal, no Phoenix Gift used |

### The renewal of Phoenix Gift

Tested on 2026-12-24 in 5 fights against 2 Skeletal Champions, each after loading the save with the buffs up, with only rules 1 to 6 on. Times are seconds of the fight.

| Fight | Rules | Last Stand began | Renewals | She fell after |
|---:|---|---|---|---:|
| 1 | New condition, still behind the healing rules | At 15 HP | During Last Stand, went off at its end; the second one gave another full life | 32 |
| 2 | The same | At 4 HP | As in 1 | 31 |
| 3 | The same | At 2 HP | **None:** twice a Heal took the free spell at the moment it was ready | 21 |
| 4 | Moved in front of the healing rules | At 10 HP | Both, each a full life | **37** |
| 5 | As in 4, healing rules off | By a deadly hit, 3.5 seconds after the first Phoenix Gift | **Waited these 3.5 seconds**, renewed at the moment Last Stand began, went off at its end 12 seconds later; the second one as well | 32 |

After that all 38 rules ran against the same 2 enemies: both dead after 1 Storm, as before.

### Still open

- The rods against a Swarm with Magic Nullification. By the code the Grandmaster's Rod gets through.
- The potion rule under a silence of Deadly Magic.
- The late rules (6, 15, 16, 37, 38): no enemy lived long enough.
- Whether Sword of Heaven keeps its extra dice after a change of weapon sets. The buff itself stays.

## Picks

As in the guide's [level](angel-oracle.md#level-by-level) and [mythic](angel-oracle.md#mythic-progression) tables, 25-point buy included. What the guide did not say:

- **Take MR3 before level 19.** Spell Specialization lists Storm of Justice only once the spellbooks are merged. Order used: levels 1 to 18, MR1 to MR3, levels 19 and 20, MR4 to MR10. Levels 19 and 20 ask for Spell Specialization again: keep Storm of Justice.
- **Free picks:** MR1 Close to the Heavens as the First Ascension; MR9 Rupture Restraints, which ends fear, stun, paralysis, confusion and similar states by itself 3 times a day. MR8 asks for the path once more: Angel.
- **Skills:** Perception, Persuasion and Use Magic Device 20 each, Mobility 10.
- **More spells known.** The merged book adds these by itself:

| At | Spells |
|---|---|
| MR3 | Stunning Barrier, Unbreakable Heart; Delay Poison; Archon's Aura; Shield of Dawn; **Spell Resistance**, Life Bubble; Hellfire Ray, Cold Ice Strike |
| MR4 | Remove Sickness, Firebelly; Blessing of Courage and Life; Remove Curse; Order's Wrath; Break Enchantment; Chains of Light |
| MR5 | Grace, Aid; Resist Energy, Communal; Restoration, Greater, Repulsion |
| MR6 | Searing Light; Protection from Energy, Communal; Jolting Portent |
| MR7 | Holy Smite; Stormbolts, Rift of Ruin |
| MR8 | Flame Strike; Elemental Assessor; Shield of Law |
| MR9 | Dictum; Implosion, Energy Drain |
| MR10 | Frightful Aspect; Polar Midnight |

## Gear

Exactly the [equipment table](angel-oracle.md#equipment) of the guide, added with ToyBox within the [caps](item-availability.md): Razmir's Mask, Wind Master Helmet, Heartstone of the Night Hag Queen, Cape of Morta, Living Fortress, Robe of Runes, Scorching Bracers, Embroidered Gloves, Flawless Belt of Physical Perfection +8, Boots of Outbreak, Ring of Guiding Star, Ring of Evasion.

- **Weapons:** set 1 Night Flash; set 2 Destroyer of Planes and Dagger of the Betrayer; set 3 Axiomatic Bleed Heavy Crossbow +5, her answer to an Azata's or a Devil's [Song of Defiance](duel-rules-and-mechanics.md): when he fights on below 0 HP, take it in hand, shoot once, and go back to set 2. Until 2026-12-27 her automatic rules never did that, and [Fan Azata](azata-estoc-fan-azata.md) won the first 2 duels against her for that reason. In duels the 3 rules for it are in [rules-angel-lawful.json](mods/duel-test/rules-angel-lawful.json). In the normal game do it by hand, because Wrath Tactics does not see an enemy below 0 HP.
- **Quick slots:** 2 Greater Quicken rods, 2 Grandmaster's Rods, since 2026-12-27 one with 3 charges a day and one with 6, 1 Potion of Heal.
- **Pack:** 5 Potions of Heal, 10 Potions of Heroism, Greater.
