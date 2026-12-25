# Paladin 20 / Oracle 20, Legend — the archer "Fan Legend"

The Legend archer of the [duel score sheet](duel-score-sheet.md#legends-and-the-kinetic-sharpshooter), built in game on 2026-12-25 (Inevitable Excess, Unfair, crusade automode on, real time with pause). He was made to answer one question: does he beat the first place of the ranking, the [Gold Dragon Oracle](gold-dragon-oracle-fan-dragon.md), as the calculation said?

- **Yes, and clearly: in 20 duels in the game on 2026-12-25 he won 20 and she won 0,** ten with each of them as the host, in 35 to 64 seconds ([what was seen](#what-was-seen-in-the-duels), [all duels](mods/duel-test/README.md#fan-legend-against-fan-dragon)). In one of them, number 15, she still had her return from death left when the duel was called.
- **That does not make him the best build.** The [Undead Sorcerer / Lich](undead-sorcerer-lich.md) won all 6 trial duels against him ([why](#against-fan-lich-tried-and-given-up)), and by the calculation he never beats the Swarm ([the others](#against-the-other-builds)).
- **An archer with other points would be better.** Fan Legend has CHA 42 and DEX 29, so he misses whoever has a high AC. With DEX 44 and Ranger 20 instead of Paladin 20 the calculation gives 6.9 instead of 6.3 ([details](#an-archer-who-hits-better)). Nobody has built that one.
- **He plays by himself.** Two buttons put all buffs on, and 9 rules cast the heals and keep the bow shooting.
- **A guest, not a member of the field.** His score of 6.3 is calculated, with his numbers from the game.

## Which save to load

**"Fan Legend READY"** (`Manual_69`): level 40, rested, all gear on, the game's own AI off, no buffs running. He stands alone in the camp of Threshold with the Accord of Balance (+2 on all six scores, +20 HP), like the [other characters](angel-oracle-fan-angel.md#which-save-to-load).

## How to play him

1. Load `Manual_69` and save to a new slot.
2. Out of combat click **Important Buffs** (the star). Wait 19 seconds.
3. Click **Normal Buffs** right before the fight. Wait 12 seconds. Divine Power, Righteous Might and Eaglesoul last 2 minutes.
4. Walk to within 15 m of the enemy, not further away ([why](#seeing-through-winds-of-vengeance)). The rules shoot and heal.

By hand it is the same: one order to attack, and every 6 seconds one Heal as the free spell of Razmir's Mask and one with a Greater Quicken rod. Neither of them stops the bow.

| # | Rule | Only if | Does |
|---:|---|---|---|
| 1 | Deadly Aim off: too many arrows would miss | Attack bonus minus AC below −3 | Switches Deadly Aim off: 9 more to hit, 27 less damage |
| 2 | Deadly Aim on: nearly every arrow hits | Attack bonus minus AC above 5 | Switches it on again |
| 3 | Free cast: True Seeing when it is gone | In combat, the free spell is ready, a slot of level 5 | True Seeing, after his return from death or a dispel |
| 4 | Free cast near an undead: Heal, Mass | The free spell is ready, an undead within 10 m, and either HP below 85% or the undead is not in Last Stand | Heal, Mass on the ground: heals him and burns the undead |
| 5 | Free cast: Heal | The free spell is ready, HP below 82%, a slot of level 6 | Heal, 150 HP |
| 6 | Low HP: Heal + Greater Quicken Rod | The free spell is spent, HP below 60% | Heal as the swift action |
| 7 | Low HP and silenced: Potion of Heal | Silenced, HP below 40%, the enemy is not undead | Potion of Heal |
| 8 | Walk closer | The nearest enemy is more than 20 m away | Walks to 10 m |
| 9 | Full attack with the bow | An enemy within 20 m | Attacks the nearest one |

Rules 1 to 4 and the condition about the undead in rule 7 are from the evening of 2026-12-25, after the series against Fan Dragon. That series was fought with the other five and with Deadly Aim always on. Against her the new ones change nothing as long as he lives: her AC is low, and he has True Seeing from the buttons.

The file is [mods/wrath-tactics-fan-legend.json](mods/wrath-tactics-fan-legend.json). The rules were made for a duel and have not been tried against monsters.

## Buffs

| Button | Buffs |
|---|---|
| **Important** (long) | Death Ward, True Seeing, Freedom of Movement, Effortless Armor, Shield of Faith, Winds of Vengeance, Angelic Aspect, Greater, **Scroll of Echolocation**, Potion of Heroism, Greater; switches on Deadly Aim, Rapid Shot and the qualities of the weapon bond |
| **Normal** (short) | Divine Weapon Bond, Divine Power, Righteous Might, Eaglesoul, Quiver of Rose's Thorns |

- **All of them were seen working from the buttons,** the scroll, the potion and the weapon bond among them.
- **Weapon bond against her:** Brilliant Energy, Flaming, Flaming Burst (6 points). Brilliant Energy ignores armor and shield. It does nothing to undead, so against a Lich or demons take Holy instead. Axiomatic only works on chaotic enemies, so on most demons but not on Fan Lich, who is neutral evil. Disruption only goes on blunt weapons, and enhancement beyond +5 adds nothing.
- **No Haste is needed.** Divine Power brings the same extra attack, and the Hasting Expanse adds one more on top.
- The settings file is [mods/buff-it-2-fan-legend.json](mods/buff-it-2-fan-legend.json).

## Numbers

| | Gear on, no buffs | With the Accord of Balance | Both buttons |
|---|---:|---:|---:|
| HP | 699 | 739 | 819 |
| AC | 29 | 29 | 37 |
| Fortitude / Reflex / Will | 72 / 64 / 72 | 75 / 67 / 75 | 81 / 70 / 79 |
| STR, DEX, CON | 24, 27, 30 | 26, 29, 32 | |
| INT, WIS, CHA | 27, 19, 40 | 29, 21, 42 | |

**10 attacks a round,** read from the combat log of the duels: +50 four times, then +45, +40, +35, +30, +25 and +20, and Manyshot puts a second arrow on the first one. An arrow does 2d6 + 71 with all buffs, before the 3d10 force and the dice of the bond, the quiver and the necklace; critical 18–20 / ×3. Base attack bonus +35, initiative +16 with everything on.

In the code (`RuleCalculateAttacksCount`) a high base attack bonus gives at most 3 extra attacks, except to companions. In the game he gets 6 of them, as the host and as the guest of a duel.

## Picks

### Creation

Aasimar, heritage Idyllkin; **lawful good**, deity Iomedae; background Pickpocket; levels 1 to 20 **Paladin (Hospitaler)**, levels 21 to 40 **Oracle (Enlightened Philosopher)**, mystery **Battle**, curse **Hellbound**, cure spells.

| | STR | DEX | CON | INT | WIS | CHA |
|---|---:|---:|---:|---:|---:|---:|
| Level 1, 25 points | 12 | 15 | 17 | 10 | 7 | 19 |

CON at level 4, CHA at levels 8 to 40. The Legend adds 4 to all six.

**Skills:** Mobility 40 ranks, Perception 40, Use Magic Device 40, Persuasion 20. **Mobility is damage:** Killing Pace adds half the ranks, so +20 on every arrow. When INT rises by a step, the game gives the points of all earlier levels at once (16 at level 31, 18 at level 37).

### Feats

| Level | Pick |
|---:|---|
| 1, 3, 5, 7, 9 | Point-Blank Shot, Rapid Shot, Deadly Aim, Manyshot, Precise Shot |
| 11 | Improved Initiative |
| 13, 15, 17 | **Blind Fight, Improved Blind Fight, Greater Blind Fight** |
| 19 | Toughness |
| 21 | Hammer the Gap |
| 23, 25 | Lightning Reflexes, Improved Lightning Reflexes |
| 27, 29 | Great Fortitude, Iron Will |
| 31 | Critical Focus |
| 33, 35 | Endurance, Diehard |
| 37, 39 | Improved Great Fortitude, Improved Iron Will |

- **Paladin:** Divine Weapon Bond; mercies Sickened, Staggered, Nauseated, Stunned, Paralyzed, Blinded.
- **Revelations:** War Sight, **Weapon Mastery (Longbow)** with Greater Weapon Focus, Iron Skin, Battlefield Clarity, Combat Healer.
- **Mythic:** MR1 First Ascension: Bit of Fun, and **Last Stand**; MR2 **Deadly Aim (Mythic)**; MR3 **Legend**, which the DLC offers at once.

### Oracle spells

| Level | Picks |
|---:|---|
| 1 | Shield of Faith, Divine Favor, Remove Fear, Bless, Protection from Alignment |
| 2 | Aid, Resist Energy, Delay Poison, Blessing of Luck and Resolve, Effortless Armor |
| 3 | Protection from Energy, Prayer, Magical Vestment, Dispel Magic |
| 4 | **Divine Power, Freedom of Movement, Death Ward,** Restoration |
| 5 | **Righteous Might,** Cleanse, Break Enchantment, Angelic Aspect |
| 6 | **Heal, Eaglesoul,** Dispel Magic, Greater |
| 7 | Restoration, Greater, Resurrection, Holy Word |
| 8 | **Angelic Aspect, Greater,** Frightful Aspect, Holy Aura |
| 9 | Heal, Mass, **Winds of Vengeance,** Overwhelming Presence |

The Paladin's own book, levels 1 to 4, is empty: nothing in it was needed.

## Gear

Added with ToyBox within the [caps](item-availability.md). The whole list as a file for the order `equip` is [gear-legend.json](mods/duel-test/gear-legend.json).

| Slot | Item | Why |
|---|---|---|
| Bow | **Killing Pace** | Half the ranks in Mobility as damage |
| Glasses | **Razmir's Mask** | The free spell every 6 seconds; turns targeted spells back |
| Head | Flawless Headband of Mental Perfection +8 | |
| Belt | Flawless Belt of Physical Perfection +8 | |
| Neck | Legacy of the Last Azlanti | 2d6 holy on every hit |
| Cloak | Flawless Cloak of Resistance +7 | |
| Armor | [Living Fortress](duel-score-sheet.md#living-fortress) | A quarter less damage, damage reduction 10 |
| Shirt | Calming Warden | |
| Bracers | **Bracers of Slaughter** | 3d10 force on every hit, ignores all damage reduction |
| Gloves, boots | Embroidered Gloves, Boots of Outbreak | |
| Rings | Hasting Expanse, **Ring of Evasion** | With Reflex 70 a breath deals nothing |
| Quick slots | 3 Greater Quicken rods, Quiver of Rose's Thorns, 1 Potion of Heal | |
| Pack | 6 Scrolls of Echolocation, 6 Potions of Heroism, Greater, 5 Potions of Heal | |

## Seeing through Winds of Vengeance

Fan Dragon has **Winds of Vengeance** up, and so can every Oracle and Wizard. Against ranged attacks it is total concealment: half of all arrows miss, whatever the attack roll. The [calculation](duel-score-sheet.md#legends-and-the-kinetic-sharpshooter) does not count it. Read from the code (`UnitPartConcealment`):

| Means | Arrows that miss |
|---|---:|
| Nothing, or True Seeing | 50% |
| Greater Blind Fight | 20% |
| Greater Blind Fight and Improved Precise Shot | still 20% |
| **Echolocation,** the target within 50 feet (15 m) | **0%** |

- **True Seeing only looks through** Blur, Displacement and images.
- **Improved Precise Shot adds nothing here.** The game first asks whether the concealment is partial, which is what the feat ignores, and only then lets Greater Blind Fight turn total into partial. Nobody asks a second time. The feat also needs a DEX of 19 without the +4 of the Legend.
- **Circle of Clarity** says it removes concealment; in the code it only gives +4 against illusions and on Perception.
- **Echolocation** comes from a scroll: caster level 9, 90 minutes, Use Magic Device; [31 of them](item-availability.md) can be had.
- **Blind Fight's second roll** against concealment is for melee attacks only.
- Greater Blind Fight is still worth its three feats: it needs no buff, so he keeps it in his second life.

## What was seen in the duels

20 duels in real time, nobody at the keys, 10 m apart at the start, all buffs of both sides on. Both sets of rules were fixed before the first of them. Hers, [rules-dragon-archer.json](mods/duel-test/rules-dragon-archer.json), were made for this duel, because with the rules against Fan Lich she did almost nothing to him.

| Second | What happens |
|---:|---|
| 1 | **She has the first 6 seconds to herself:** initiative 42 to 63 against 24 to 36. Fire Storm, breath, Dragon Might, Dragon Storm. His Reflex save of 68 and Evasion let all of it pass; only the burning of the breath stays on him |
| 6 | His first arrow. Under Dragon Pride and the Living Fortress one deals 27 on average: 309 damage in 6 seconds |
| 9 to 14 | The 10 hits of Dragon Pride are used up. From here an arrow deals 81 on average, 24 to 216: about 780 damage in the next 6 seconds |
| 13 to 21 | Her Last Stand |
| 25 to 36 | She dies |
| 31 to 42 | She stands up again with full HP, without her buffs |
| 46 to 64 | She falls for the second time |

- **91% of his shots hit:** 1,136 of 1,244. Armor and dodging stopped 77, and 31 missed. Not one was lost to concealment, so the scroll of Echolocation did its work.
- **The burning is her only steady weapon.** It dealt 1,264 of the 1,391 damage she did in an average duel, up to 343 every 6 seconds. His Heals gave 1,086 back.
- **Her big spells hurt him only when he rolled a 1.** That happened 8 times. Twice it was Dragon Storm, 282 + 282 and 477 + 477 damage, and sent him into Last Stand (duels 11 and 17). He never died, so his own return from death was not needed.
- **Outside those two duels his HP never fell below 161 of 819.**
- **Duel 15 ended early for her.** She went down at -76 HP, unconscious and not dead, so her return from death did not come, and he does not shoot at somebody who is down. After 18 seconds on the ground the mod counts that as lost. In the other 19 duels her return had come and was used up.
- **Before the series** 4 test duels were finished, 2 with her old rules and 2 with versions of the new ones. He won all 4, in 50 to 55 seconds.

**Not tested:** a player who walks out of the 15 m of Echolocation and stays away, a duel in turns, his rules against monsters, and every opponent except the two.

## Against Fan Lich: tried and given up

Six trial duels against [Fan Lich](undead-sorcerer-fan-lich.md) in real time on 2026-12-25 between 22:56 and 23:07. Fan Lich won all of them in 36 to 53 seconds ([list](mods/duel-test/README.md#fan-legend-against-fan-lich)). The series of 20 was not fought, because the reason was clear and nothing he can put on changes it.

**He does not hit.** With his 9 rules 33 of 190 arrows hit, for 61 damage each. Read from the combat log:

| | First life | After his return from death |
|---|---:|---:|
| Base attack 35, DEX 8 or 9, enhancement 5, three feats 3, Rapid Shot −2 | +49 | +50 |
| Divine Power 6, Heroism, Greater 4, Righteous Might −1 (size) | +9 | gone |
| **Best arrows** | **+58** | **+50** |
| AC of Fan Lich | 70 | 78 |

- **AC 70:** Incorporeal Form 13 (deflection), Mage Armor and haramaki 18, DEX 9, Heartstone 7, Bone Shield 6 and smaller ones. **Seamantle adds 8 more against everybody who has no Freedom of Movement,** and his spell of that name is gone after his death.
- **Smite Evil comes back.** [Razmir's Mask](duel-rules-and-mechanics.md#razmirs-mask-and-spell-turning) turned it on Fan Legend himself. So a paladin has no smite against anybody who wears the mask.
- **Images and Displacement** stop arrows only when True Seeing is gone. In his first life he had it. After his return he is silenced most of the time and cannot cast it.
- **Incorporeal Form** takes about a third of each hit.

What was calculated to help him, each with True Seeing that never ends:

| Change | He is ahead of the Lich in |
|---|---:|
| As he is, without that True Seeing | 0% |
| True Seeing from the Horns of Naraga | 0% |
| No Rapid Shot: 2 more to hit, one arrow less | 0% |
| Belt of the Last of the First Humans: 5 to hit and 10 damage, but 8 less STR, DEX and CON | 0% |
| If every arrow hit | 45% |

Other items do not help: the Gloves of Precise Shot (+5) and the Ring of Raw Holy Power are only in the campaign of the fifth DLC, the Bracers of Archery (+2) would replace 3d10 force on every hit, and the Merciless Shot ring gives 1.

## An archer who hits better

The owner's idea of 2026-12-25: a class that hits, instead of one with two lives. Calculated from the measured numbers of Fan Legend, **not built and without a level-by-level route:**

| | Fan Legend | Ranger 20 / Oracle 20 | Ranger 20 / Fighter 20 |
|---|---:|---:|---:|
| DEX with everything on (18 + 2 at level 1, all 10 level points) | 29 | **44** | **44** |
| Base attack | 35 | 35 | 40 |
| Best arrows against an undead, first life | +58 | **+76** | **+85** |
| Arrows in 6 seconds | 11 | 11 | 12 |
| Damage a hit before armor, against an undead | 90 | 100 | 103 |
| Fortitude, Reflex, Will | 81, 70, 79 | 56, 54, 54 | 49, 50, 27 |
| Lives | 2 | 2 | 1 |
| Ahead of the Undead Sorcerer / Lich | 0% | **17%** | 11% |
| Ahead of the Wizard Lich | 21% | **71%** | 25% |
| Ahead of the Angel | 84% | 78% | 0% |
| Ahead of the Gold Dragon Oracle | 100% | 100% | 70% |
| Score over the field | 6.3 | **6.9** | 4.1 |

- **Favored Enemy (undead)** of Ranger 20 gives 10 to hit and 10 damage. It is not aimed at the enemy, so no mask turns it back. Against the living the two Rangers have 10 less of each.
- **The points decide more than the class.** He needs CHA 13 for his spells, because Razmir's Mask adds 8. That leaves the head free for the **Horns of Naraga** ([1 copy](item-availability.md), Inevitable Excess): True Seeing that no death and no silence ends.
- **Keep the Oracle.** One life is too short: the Lich needs 19 seconds for it, and his own Last Stand alone lasts 12. Even if every arrow hit, one life would win 32%, two lives 79%.
- **Boots with Freedom of Movement** keep Seamantle from working after the return.

## Against the other builds

Played: the Gold Dragon, 20 of 20 won, and Fan Lich, 6 of 6 lost. The rest is calculated with his numbers from the game, 4,000 runs a pair:

| Opponent | He is ahead | He needs | The opponent needs |
|---|---:|---:|---:|
| [Gold Dragon Oracle](gold-dragon-wizard.md) | 100% | 54 s | never |
| [Undead Sorcerer / Lich](undead-sorcerer-lich.md) | 0% | 192 s | 39 s |
| [Angel Oracle](angel-oracle.md) | 84%, 45% if nobody wears the Living Fortress | 89 s | never |
| [Wizard Lich](lich-divination-wizard.md) | 21% | 54 s | 34 s |
| The [Swarm Sword Saint](swarm-sword-saint.md) | 0% | never | 44 s |
| [Azata](azata-paladin.md), [Aeon](aeon-divination-wizard.md), [Trickster](trickster-sword-saint.md) | 100% | 15, 78, 18 s | 99, 158, 138 s |

## Why these choices

- **Oracle 20 beside Paladin 20** costs 5 points of base attack, 35 instead of 40, and no arrow. It brings the return from death with full HP, Heal, and CHA on all saves a second time. In the calculation the archer with Ranger 20 instead has 29% against the Gold Dragon, with Oracle 20 93%.
- **Curse Hellbound, not Powerless Prophecy.** Powerless Prophecy staggers him in the first round of every fight: no full attack. Hellbound costs 3 points of Diplomacy and gives immunity to fire at curse level 10.
- **Bestow Grace of the Champion does nothing** for somebody who is a paladin already.
