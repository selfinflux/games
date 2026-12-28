# Sword Saint 20 / Sacred Huntsmaster 20 / Legend — the character "Fan Axe"

A Legend who throws two axes, one of them the Throwing Axe of Silence. Built in the game on 2026-12-26 (Inevitable Excess, Unfair, crusade automode on, real time with pause). The owner asked for a Sword Saint who can beat Fan Lich and Fan Angel, and this pair of classes was the best one [calculated](legend-archer-fan-legend.md#which-sword-saint-can-beat-the-lich-and-the-angel).

- **Fan Lich beats him since both have the full buffs.** Before that they were about level: 12 of 20 trial duels in the round arena on 2026-12-26, and 10 of 16 with his final rules ([what was seen](#what-was-seen-in-the-duels)). No other weapon build has won a duel against Fan Lich in the game.
- **It depends on the rules of the Lich.** Against the ones with nothing but Feasts of Blood at the start he won 8 of 10, against the better ones only 4 of 10.
- **Place 11 of 13 in the [ranking](duel-score-sheet.md#ranking-of-all-builds) with 2.2 of 10,** from [duels with the full buffs](#duels-with-the-full-buffs) on 2026-12-27 and 2026-12-28. He wins most duels against Fan Devil and Fan Demon. He loses most against Fan Swarm Five, Fan Angel, Fan Bow Dragon, Fan Lich, Fan Aeon, Fan Azata, Fan Swarm Caster, Fan Dragon Saint, Fan Legend Five and Fan Ghost.
- **How:** he always acts first, usually 8 to 10 of his throws hit in the first 7 seconds, and every hit of the silence axe has a 5% chance to stop all casting for 1d4 rounds.
- **The next step, not built:** the same thrower with [five classes](legend-axe-thrower-five-classes.md) scores 7.2 by calculation and beats the Gold Dragon with the bow.
- **Not fought yet:** Fan Angel (68% by calculation), Fan Dragon (64%), the Swarm (0%).

## Which save to load

**"Fan Axe READY"** (`Manual_354`): level 40, MR3, rested, all gear on, spells memorized, the game's own AI off, no buffs running. He stands alone in the camp of Threshold with the Accord of Balance (+2 on all six scores, +20 HP).

**Do not rest there without need.** Every rest outdoors at Threshold adds 30 Abyssal Corruption.

## How to play him

1. Load `Manual_354` and save to a new slot.
2. Out of combat click **Important Buffs** (the star). Wait 19 seconds.
3. Click **Normal Buffs** right before the fight. Wait 12 seconds.
4. Start within 9 m (30 feet) of the enemy, the range of a thrown axe. The rules do the rest.
5. **If a character of the player's kind lies on the ground and is not dead, order the attack again** ([why](duel-rules-and-mechanics.md#when-a-unit-dies)). Monsters die at 0 HP.

| # | Rule | Only if | Does |
|---:|---|---|---|
| 1 | Destructive Aura on | In combat, not running | +10 morale damage on every attack, critical threats are confirmed. 20 rounds a day |
| 2 | Greater Bane on | He hits without Arcane Accuracy (attack bonus above AC + 7), or the arcane pool is empty | 20 rounds a day |
| 3 | Deadly Aim off | Too many throws would miss | |
| 4 | Deadly Aim on | Nearly every throw hits (attack bonus above AC + 7, or + 16 with Arcane Accuracy) | -8 to hit, +16 damage |
| 5 | Free cast: Heal | The free spell of Razmir's Mask is ready, not silenced, HP below 75% | 110 HP, the throws go on |
| 6 | Low HP: Heal + Greater Quicken Rod | The free spell is spent, HP below 45% | 150 HP |
| 7 | Free cast: Potion of Heal | Silenced or out of level 6 spells, HP below 75% | 110 HP, the throws go on |
| 8 | Arcane Accuracy every round | Enemy within medium range | INT modifier as a bonus to hit, 1 point of the arcane pool |
| 9 | Walk closer | Enemy farther than medium range | |
| 10 | Full attack with both axes | Enemy within medium range | Attacks the nearest one |

The file is [mods/wrath-tactics-fan-axe.json](mods/wrath-tactics-fan-axe.json), written by [make-axe-rules.js](mods/duel-test/make-axe-rules.js). The rules were made for a duel and have not been tried against monsters.

**Arcane Accuracy comes before Greater Bane.** Both take the swift action. With the bane first, he hit Fan Lich (AC 70) 4 to 5 times in the first 7 seconds; with Arcane Accuracy first usually 8 to 10 times.

## Buffs

**Added on 2026-12-27 for the [full buff set](duel-buffs.md),** all from scrolls and potions in the pack, read by the same two buttons. Important Buffs: Legendary Proportions (with 1 Dinosaur Bone), Fiery Body, Foresight, Heroic Invocation, Blessing of Luck and Resolve, a Potion of Barkskin. Normal Buffs: Vampiric Shadow Shield, a Potion of Haste. Press Important first: Reduce Person in Normal has to come after Legendary Proportions ([why](duel-buffs.md#order-reduce-person-last)). The numbers with these buffs are in [the table](duel-buffs.md#what-it-brought).

| Button | Buffs |
|---|---|
| **Important** (long) | Greater Magic Weapon on both axes, True Seeing, Death Ward, Freedom of Movement, Reduce Person, **Echolocation** (scroll), Greater Heroism (potion); switches on Rapid Shot, Deadly Aim and the arcane weapon: Enduring Blade, **Bane, Ghost Touch, Holy, Shocking Burst** (5 points) |
| **Normal** (short) | Arcane Weapon, Divine Power; switches on **Destructive Aura** |

- **All of them were seen working from the buttons.** Greater Bane is in the list too, but it does not stay on outside combat.
- **Ghost Touch** gives full damage against the Incorporeal Form of Fan Lich. Speed would be useless: the Hasting Expanse already gives that throw.
- **Holy** does nothing against a good enemy such as Fan Angel; Unholy would.
- **No Magus spell in a fight.** The Living Fortress is full plate, 35% of his Magus spells fail in it. The Inquisitor spells never do.
- The settings file is [mods/buff-it-2-fan-axe.json](mods/buff-it-2-fan-axe.json).

## Numbers

| | Gear on, with the Accord of Balance | Both buttons |
|---|---:|---:|
| HP | 638 | 638, and 31 temporary |
| AC | 29 | 30 |
| Fortitude / Reflex / Will | 47 / 42 / 47 | 51 / 47 / 51 |
| STR, DEX, CON | 22, 42, 28 | 20, 44, 28 |
| INT, WIS, CHA | 30, 28, 21 | the same |

- **Initiative 68 in every duel,** because the Sword Saint always rolls 20; 72 with the second Ring of Guiding Star. Fan Lich had 26 to 45 and Fan Angel has 65 at most.
- **11 throws in a full attack:** 8 with the silence axe and 3 with the other one. Without buffs, before the Accord of Balance, the main hand had +50, +50, +50, +45, +40, +35, +30, +25 (1d6 + 13) and the off hand +51, +46, +41 (1d6 + 14); critical 18 to 20, ×2; range 30 feet.
- **Damage of one hit on Fan Lich,** who is immune to criticals: about 85 to 120 with the silence axe, 40 to 53 with the other one.
- Arcane pool 19, Greater Bane 20 rounds, Destructive Aura 20 rounds, 6 level 6 slots for Heal.

## Picks

### Creation

Human male, Neutral Good, Nethys. Background **Mwangi Hunter:** it gives the proficiency with throwing axes and +1 damage with thrown weapons. **Without the proficiency the silence axe cannot be equipped at all.** STR 8, DEX 17 + 2, CON 14, INT 16, WIS 13, CHA 7; every increase in DEX, the last one (level 40) in WIS.

**Skills at level 40:** Athletics, Mobility, Perception and Use Magic Device 40 each; Knowledge (Arcana), Knowledge (World) and Persuasion 20 each.

Magus (Sword Saint) 1 to 20 first, then Inquisitor (Sacred Huntsmaster) 1 to 20.

### Feats and arcana

| Level | Feat | Class pick |
|---:|---|---|
| 1 | Point-Blank Shot, Precise Shot | |
| 3 | Two-Weapon Fighting | Arcane Accuracy |
| 5 | Weapon Focus (Throwing Axe), Rapid Shot | |
| 6 | | Enduring Blade |
| 7 | Weapon Specialization | |
| 9 | Improved Two-Weapon Fighting | |
| 11 | Greater Two-Weapon Fighting, Greater Weapon Focus | |
| 12 | | Ghost Blade |
| 13 | Improved Critical | |
| 15 | Greater Weapon Specialization | Bane Blade |
| 17 | Deadly Aim, Improved Precise Shot | |
| 18 | | Devoted Blade |
| 19 | Improved Initiative | |
| 21 | **Heavy Armor Proficiency** (Living Fortress) | Domain **Destruction**, animal companion Smilodon (**not levelled up yet;** the duels are fought without it) |
| 23 | Hammer the Gap | Shielded Caster |
| 25 | Toughness | Favored Enemy: Undead |
| 26 | | Shake It Off |
| 27 | Lightning Reflexes | |
| 29 | Improved Lightning Reflexes | Outflank |
| 30 | | Favored Enemy: Outsiders; Undead rises |
| 31 | Iron Will | |
| 32 | | Volley Fire |
| 33 | Improved Iron Will | |
| 35 | Great Fortitude | Precise Strike; Favored Enemy: Dragons; Undead rises |
| 37 | Improved Great Fortitude | |
| 38 | | Back to Back |
| 39 | Point-Blank Master (Throwing Axe) | |
| 40 | | Favored Enemy: Humans; Undead rises to + 8 |

- **DEX 19 for Greater Two-Weapon Fighting has to be there without the +4 of the Legend.** That bonus does not count for prerequisites.
- **Dimension Strike is not for him.** It turns melee attacks into touch attacks and leaves thrown ones as they are.

### Mythic

| MR | Ability or feat |
|---:|---|
| 1 | Bit of Fun, **Last Stand** |
| 2 | Two-Weapon Fighting (Mythic) |
| 3 | **Legend:** level cap 40, +4 on all six scores |

### Spells

| Book | Memorized or known |
|---|---|
| Magus, memorized | Shield, Reduce Person ×4, Magic Missile ×2; Mirror Image ×6; Haste ×3, Displacement ×3; Greater Invisibility ×4, Dimension Door ×2; Vampiric Shadow Shield ×6; True Seeing ×2, Greater Dispel Magic ×3 |
| Inquisitor, known, 1 | Divine Favor, Shield of Faith, Bless, Inflict Light Wounds, Remove Fear, Protection from Alignment |
| 2 | Aid, Blessing of Luck and Resolve, Lesser Restoration, See Invisibility, Resist Energy, Remove Paralysis |
| 3 | Greater Magic Weapon, Heroism, Magical Vestment, Prayer, Protection from Energy, Dispel Magic |
| 4 | Divine Power, Death Ward, Freedom of Movement, Stoneskin, Greater Invisibility, Cure Critical Wounds |
| 5 | Spell Resistance, True Seeing, Righteous Might, Break Enchantment, Flame Strike |
| 6 | **Heal,** Cleanse, Greater Dispel Magic, Blasphemy, Inspiring Recovery |

## Gear

Added with ToyBox within the [caps](item-availability.md). The list as a file for the order `equip` is [gear-axe.json](mods/duel-test/gear-axe.json).

| Slot | Item | Why |
|---|---|---|
| Main hand | **Throwing Axe of Silence** | Every hit asks for a Fortitude save against DC 14. A natural 1 always fails, and then the target cannot cast for 1d4 rounds |
| Off-hand | Nordic Welcome | 3 more throws |
| Armor | **Living Fortress** | Negates 75% of criticals |
| Glasses | **Razmir's Mask** | A free spell or potion every 6 seconds; turns targeted spells back; +8 on INT, WIS and CHA |
| Head | Wind Master Helmet | +4 initiative. The mask already has the scores of a headband |
| Belt | Flawless Belt of Physical Perfection +8 | |
| Neck | Legacy of the Last Azlanti | |
| Cloak | Cloak of Resistance +7 | |
| Shirt | Calming Warden | |
| Bracers, gloves, boots | Bracers of Slaughter, Embroidered Gloves, Boots of Outbreak | |
| Rings | Hasting Expanse, Ring of Guiding Star | One more throw a round; +4 initiative |
| Quick slots | 3 Greater Quicken Rods, Potion of Heal | |
| Pack | 5 Potions of Heal, 6 Scrolls of Echolocation, 6 Potions of Greater Heroism, second Ring of Guiding Star (72 instead of 68 on initiative, one throw less), Ring of Evasion | |
| Neck, against a Swarm | [Swarmbane Clasp](item-availability.md#weapons-tried-against-the-swarm-2026-12-28) | Without it no weapon hurts the body of a Swarm; it lies in the pack of the save: **put it on before a fight against a Swarm** |

- **Belt of the Last of the First Humans** instead of the Flawless Belt would bring about 3 to hit and 8 damage, about 7% more damage, and cost 80 HP and 2 initiative. Left out.
- **Transformation is of no use to him:** it sets the base attack bonus to 20, and he could neither cast nor use items.

## Duels with the full buffs

Fought on 2026-12-27 and 2026-12-28 with the [full buff set](duel-buffs.md), pets on both sides and the best rules known. **Place 11 of 13 with 2.2 of 10** ([ranking](duel-score-sheet.md#ranking-of-all-builds)).

| Opponent | Won | Lost | Drawn | Length |
|---|---:|---:|---:|---|
| [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) | 0 | 2 | 0 | 23 to 24 s |
| [Fan Ghost](trickster-bloodrager-fan-ghost.md) | 0 | 2 | 0 | 25 to 27 s |
| [Fan Swarm Five](swarm-five-classes.md) | 0 | 2 | 0 | 16 to 17 s |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | 0 | 2 | 0 | 19 to 20 s |
| [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md) | 0 | 2 | 0 | 17 to 24 s |
| [Fan Legend Five](legend-axe-thrower-fan-legend-five.md) | 0 | 2 | 0 | 21 to 23 s |
| [Fan Angel](angel-oracle-fan-angel.md) | 0 | 2 | 0 | 41 to 63 s |
| [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) | 0 | 2 | 0 | 25 to 30 s |
| [Fan Azata](azata-estoc-fan-azata.md) | 4 | 6 | 0 | 24 to 43 s |
| [Fan Lich](undead-sorcerer-fan-lich.md) | 1 | 7 | 2 | 22 to 34 s |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | 2 | 0 | 0 | 17 to 24 s |
| [Fan Demon](demon-axe-thrower-fan-demon.md) | 2 | 0 | 0 | 19 to 23 s |

## What was seen in the duels

**The results in this section are from before the full buffs and do not count any more** ([current ones](#duels-with-the-full-buffs)).

Real time, nobody at the keys, both sides with all buffs on, 10 m apart, in the round Ivory Blood Arena. All duels one by one are in the [README of the mod](mods/duel-test/README.md#fan-axe-against-fan-lich).

| Fan Axe with | Duels | Won | Lost |
|---|---:|---:|---:|
| The first rules (Greater Bane before Arcane Accuracy), 10 throws a round | 4 | 2 | 2 |
| **The final rules,** 10 throws a round | 8 | 7 | 1 |
| **The final rules and the final gear,** 11 throws a round | 8 | 3 | 5 |
| Sum | 20 | **12** | 8 |

| Fan Axe against | Duels | Won | Lost |
|---|---:|---:|---:|
| [Rules with nothing but Feasts of Blood](mods/duel-test/rules-lich-dragon.json) at the start | 10 | **8** | 2 |
| [The better rules](mods/duel-test/rules-lich-better.json) of Fan Lich | 10 | 4 | **6** |

A duel before these, in the camp of Threshold, was stopped after he had killed Fan Lich in 17 seconds; it is not in the table.

| Second | What happens |
|---:|---|
| 1 | Arcane Accuracy, then the full attack. The Lich has not acted yet |
| 5 to 10 | Fan Lich falls to 0 HP and comes back with 452 |
| 6 | The first Feast of Blood: up to 332 damage, which he also gets as temporary HP. With Deadly Magic it silences Fan Axe |
| 6 to 15 | The Last Stand of Fan Axe, 12 seconds, if no silence came before |
| 5 to 17 | The Last Stand of Fan Lich, 12 seconds. If a silence runs when it ends, he cannot cast Restore Undead and dies |
| 17 to 30 | He dies, in the duels Fan Axe won |

- **Restore Undead decides against the better rules.** Fan Lich cast it in all 6 duels he won there and in none of the 4 he lost.
- **The silence helps.** In 11 of the 20 duels Fan Lich was silenced at least once, and Fan Axe won 9 of those. Without a silence he won 3 of 9.
- **It comes as often as it should.** Fan Lich failed 19 of 385 saves, 4.9%, always with a natural 1. A duel has about 19 of these saves.
- **Luck shows in the groups of 4.** With 10 throws a round he won 7 of 8, with 11 only 3 of 8. One throw more cannot make him worse: in the 8 duels with 10 throws Fan Lich was silenced in 7, in the 8 with 11 throws in 1.
- **With the final rules 82% of his throws hit** (489 of 597). Nothing was lost to concealment, so Echolocation did its work.
- **Silenced himself, he can still drink.** The free cast of Razmir's Mask takes a Potion of Heal, and that is his only heal for most of the duel.
- **The icon of the silence** in the list of effects is a golden hand with a raised finger, without a name. Its tooltip shows only the time left.

**Not tested:** Fan Angel, Fan Dragon, the Swarm, a series of 20 duels with one set of rules, his rules against monsters, a duel in turns.
