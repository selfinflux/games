# Paladin 20 / Oracle 20, Legend — the archer "Fan Legend"

The Legend archer of the [duel score sheet](duel-score-sheet.md#legends-and-the-kinetic-sharpshooter), built in game on 2026-12-25 (Inevitable Excess, Unfair, crusade automode on, real time with pause). He was made to answer one question: does he beat the first place of the ranking, the [Gold Dragon Oracle](gold-dragon-oracle-fan-dragon.md), as the calculation said?

- **Yes, and clearly: in 20 duels in the game on 2026-12-25 he won 20 and she won 0,** ten with each of them as the host, in 35 to 64 seconds ([what was seen](#what-was-seen-in-the-duels), [all duels](mods/duel-test/README.md#fan-legend-against-fan-dragon)). In one of them, number 15, she still had her return from death left when the duel was called.
- **That does not make him the best build.** The [Undead Sorcerer / Lich](undead-sorcerer-lich.md) won all 6 trial duels against him ([why](#against-fan-lich-tried-and-given-up)), and by the calculation he never beats the Swarm ([the others](#against-the-other-builds)).
- **An archer with other points would be better.** Fan Legend has CHA 42 and DEX 29, so he misses whoever has a high AC. With DEX 44 and Fighter (Mutation Warrior) 20 instead of Paladin 20 the calculation gives 7.5 instead of 6.3, and he is ahead of both Liches and the Angel ([details](#the-strongest-archer-by-calculation)). Nobody has built that one.
- **He plays by himself.** Two buttons put all buffs on, and 9 rules cast the heals and keep the bow shooting.
- **A guest, not a member of the field.** His score of 6.3 is calculated, with his numbers from the game.

## Which save to load

**Retired on 2026-12-27, the save is in the Recycle Bin:** he hits too seldom; [Fan Axe](legend-axe-thrower-fan-axe.md) is the Legend that is kept. The page stays as a record. It was "Fan Legend READY" (`Manual_69`): level 40, rested, all gear on, the game's own AI off, no buffs running. He stands alone in the camp of Threshold with the Accord of Balance (+2 on all six scores, +20 HP), like the [other characters](angel-oracle-fan-angel.md#which-save-to-load).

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

## The strongest archer, by calculation

Asked by the owner on 2026-12-26: an archer who beats the Liches and the Angel, as violent as possible, and without an Oracle if that costs little. All 45 classes and 197 archetypes in the game files were searched for what helps a bow. **Everything here is calculated from the numbers of Fan Legend; nothing is built, and there is no level-by-level route yet.**

**The answer with a bow: Fighter (Mutation Warrior) 20 / Oracle (Enlightened Philosopher) 20.** Without the Oracle the Last Stand of the Sorcerer Lich comes a little faster, but no archer without an Oracle gets past the Angel, and none is ahead of the Wizard Lich. **Without an Oracle a thrower with the [Throwing Axe of Silence](#silence-for-a-weapon-build-the-throwing-axe-of-silence) does better than every bow.** That thrower has been built: [Fan Axe](legend-axe-thrower-fan-axe.md).

Two numbers for each opponent: how often his or her Last Stand begins **within 5 seconds**, then how often the archer is ahead in the end.

| Legend archer | Sorcerer Lich | Wizard Lich | Angel | Lives |
|---|---:|---:|---:|---:|
| **Fighter (Mutation Warrior) / Oracle** | 51%, **63%** | 2%, **73%** | 2%, **90%** | 2 |
| Fighter (Mutation Warrior) / Inquisitor (Sacred Huntsmaster) | **66%**, 72% | 3%, 31% | 8%, 5% | 1 |
| Ranger (Flamewarden) / Fighter (Mutation Warrior) | 64%, 69% | 2%, 35% | 1%, 4% | 2, the second with half HP |
| Inquisitor (Sacred Huntsmaster) / Magus (Sword Saint) | 64%, 66% | 2%, 20% | **66%**, 18% | 1 |
| Fighter (Mutation Warrior) / Inquisitor with judgments | 58%, 64% | 3%, 31% | 10%, 8% | 1 |
| Ranger (Flamewarden) / Magus (Sword Saint) | 55%, 61% | 2%, 20% | 60%, 29% | 2, the second with half HP |
| Fighter (Mutation Warrior) / Magus (Eldritch Archer) | 53%, 60% | 3%, 29% | 2%, 10% | 1 |
| Fighter (Mutation Warrior) / Magus (Sword Saint) | 48%, 60% | 2%, 22% | 71%, 19% | 1 |
| Fighter (Mutation Warrior) / Monk (Sohei) | 45%, 48% | 3%, 21% | 29%, 5% | 1 |
| Ranger / Paladin (Divine Hunter) | 42%, 51% | 3%, 24% | 1%, 1% | 1 |
| Fighter (Mutation Warrior) / Barbarian (Instinctual Warrior) | 41%, 54% | 1%, 28% | 5%, 2% | 1 |
| Ranger / Slayer | 33%, 38% | 2%, 16% | 1%, 1% | 1 |
| Kineticist (Kinetic Sharpshooter) / Fighter (Mutation Warrior) | 28%, 27% | 6%, 33% | 3%, 2% | 1 |
| Kineticist (Kinetic Sharpshooter) / Inquisitor (Sacred Huntsmaster) | 31%, 26% | 3%, 20% | 8%, 3% | 1 |
| Kineticist (Kinetic Sharpshooter) / Ranger (Flamewarden) | 32%, 27% | 6%, 33% | 1%, 1% | 2, the second with half HP |
| Kineticist (Kinetic Sharpshooter) / Magus (Sword Saint) | 20%, 14% | 1%, 9% | 44%, 8% | 1 |

The first four lines are guests of the [kill clock](kill-clock.js), 2,000 runs a pair (`node kill-clock.js 2000 guests last-stand only=LegendOracleFighter-Sorcerer`); the rest was compared with 500 to 600 runs, so a few points up or down mean nothing.

- **Nobody forces it every time in 5 seconds.** The Sorcerer Lich has two full lives before his Last Stand, because the phylactery gives him all HP back at the first deadly hit. Whether it works depends on who acts first and on how many arrows hit. The Wizard Lich heals in between, and the Angel almost always acts first (initiative 65) unless a Sword Saint or a Sohei shoots.
- **Why one life is not enough:** a Last Stand lasts 12 seconds. The Liches need 14 to 22 seconds for an archer with one life, so 2 to 8 seconds are left for the rest. The Angel has three lives and never falls before second 33.
- **Why the Oracle decides:** not only the return with full HP, but the quickened Heals. The same archer with a second life and no Heals is ahead of the Angel in 8% instead of 90%.

**What the classes bring to a bow:**

| Class | Bonus | Against a mask |
|---|---|---|
| Fighter (Mutation Warrior) | Weapon Training 4, with the Gloves of Dueling 6, on hit and damage; Greater Weapon Focus and Specialization; Grand Mutagen DEX + 8, STR + 6 | Works, all of it is his own |
| Ranger | Favored Enemy (undead) + 10 on hit and damage. The Flamewarden keeps it and returns once with half his HP | Works |
| Inquisitor (Sacred Huntsmaster) | Favored Enemy up to + 8, Greater Bane (2 to hit, 2 and 4d6 force damage), Wisdom on initiative, Divine Power | Works |
| Magus (Sword Saint) | Initiative always 20 plus Intelligence, Arcane Accuracy (Intelligence on every attack roll), ghost touch by Ghost Blade | Works |
| Monk (Sohei) | Initiative always 20 plus 10, one arrow more, Weapon Training 3 | Works |
| Paladin (Divine Hunter), Slayer, Cavalier, Hellknight, Student of War | Smite, Studied Target, Challenge, Know Your Enemy | **Sent back** by [Razmir's Mask](duel-rules-and-mechanics.md#razmirs-mask-and-spell-turning), because they are aimed at the enemy |
| Kineticist (Kinetic Sharpshooter) | Charged Ammunition, one Cloud a round, about 3 to hit | Charged arrows are **sent back**; the Cloud works but deals only about 129 |

- **Favored Enemy (outsiders) also counts for an Aasimar** (read from `FavoriteEnemyOutsider`), and [Fan Angel](angel-oracle-fan-angel.md) is one. The feature can be chosen once for each kind of enemy and grows only by the rank-ups: 4 of Ranger and 3 of Sacred Huntsmaster.
- **The ring Bane of Spirit** ([1 copy](item-availability.md)) makes the arrows force damage for a round, which Incorporeal Form does not weaken, and adds 2 to hit; it costs a swift action and 20 HP each round. By the data it is not limited to melee weapons. It was not seen with a bow in the game. Without it Mutation Warrior / Oracle has 20% against the Sorcerer Lich.
- **The areas of a Kineticist** pass the mask, because they lie on the ground. Cloud and Deadly Earth deal half of the blast without a save, again every round for rounds equal to his Constitution bonus; Wall deals the full damage of an energy blast, but only to somebody who enters it. A new Cloud replaces the old one (`UniqueAreaEffect`), and so does a new Deadly Earth, so at most one of each burns. With both on the ground the pair with Mutation Warrior has 22% against the Sorcerer Lich, 36% against the Wizard Lich and 3% against the Angel: two swift actions that the ring would have used better.
- **What does not help:** Dimension Strike turns only melee attacks into touch attacks. Deadly Blow of the Student of War ignores immunity to critical hits, but comes back from the mask. Nothing ignores the fortification of the Angel. Finnean's ghost touch as a bow has only an enhancement of 3.
- **What is uncertain:** with 2 less to hit and 7 less damage he has 42% instead of 57% against the Sorcerer Lich (calculated without the 10 more initiative of the Ring of Guiding Star and Inspirational Leader, which every archer in the table has). Winds of Vengeance is not in the calculation.

### Silence for a weapon build: the Throwing Axe of Silence

Asked by the owner on 2026-12-26: does control help a Sword Saint against the Lich and the Angel? Most control does not reach them: a Lich is undead, what is aimed at the enemy comes back from the mask, and both are immune to Trip ([why](trickster-sword-saint-fan-trickster.md)). **One item does: the Throwing Axe of Silence,** a + 3 throwing axe. Every hit asks for a Fortitude save against DC 14, and whoever fails cannot cast for 1d4 rounds. Their saves are far above 14, but a natural 1 always fails (`RuleSavingThrow`), so each hit silences in 5% of the cases, and 7 to 9 hits a round make about a third.

| Legend with the axe in the main hand and a second axe in the off hand, calculated | Sorcerer Lich | Wizard Lich | Angel |
|---|---:|---:|---:|
| **Inquisitor (Sacred Huntsmaster) / Magus (Sword Saint)** | **73%** | **65%** | **72%** |
| The same without the silence | 34% | 22% | 16% |
| Fighter (Mutation Warrior) / Magus (Sword Saint) | 61% | 63% | 69% |
| Fighter (Mutation Warrior) / Inquisitor (Sacred Huntsmaster) | 78% | 73% | 43% |
| Fighter (Mutation Warrior) / Oracle | 72% | 87% | 95% |

- **Calculated again with the numbers of [Fan Axe](legend-axe-thrower-fan-axe.md) in the game,** 4,000 runs: he has 66%, 85%, 68%. Over the whole field that is a [score](duel-score-sheet.md#ranking-of-all-builds) of 5.9. The pair Inquisitor (Sacred Huntsmaster) / Monk (Sohei) scores 6.3.
- **The pair with the Sohei is not built.** At 20 his initiative is a fixed 20 as well, plus 10. Flurry of Blows gives him 2 more throws: he may train the group Thrown, and the check of the flurry accepts every weapon he has trained (`MonkNoArmorAndMonkWeaponFeatureUnlock`). He has no Arcane Accuracy, no arcane weapon and no ghost touch. **The flurry works in no armor or light armor only, so he cannot wear the Living Fortress** (read on 2026-12-26). Without the armor it is 55%, 84%, 54%; in the armor, without the flurry, 44%, 81%, 42%. **[Five classes](legend-axe-thrower-five-classes.md) do better: 71%, 85%, 80%.**
- **It is the only way found for a build without an Oracle to be ahead of all three.** Against the Gold Dragon the first pair has 53%, against the Swarm 0%.
- **One copy is certain in a normal playthrough** ([count](item-availability.md)): it lies in the shrine of Desna in the Lost Chapel (Act 2) once the dialog of the vision of Arushalae there has ended. More can only come from the random loot of the Midnight Isles. One is enough for a thrower.
- **Seen in the game on 2026-12-26:** every hit asks for the save, and a natural 1 fails it. A silenced Fan Dragon only drank a potion and used her breath, a silenced Fan Lich cast nothing. The first pair is built as [Fan Axe](legend-axe-thrower-fan-axe.md): he won 12 of 20 trial duels against Fan Lich. Fan Angel has not been fought yet.
- **Estimated, 400 to 1,000 runs.** An axe does 28 less damage a hit than the bow: Killing Pace adds 20 from Mobility and the axe does not, and its die is smaller. Critical 20 / ×2. 10 throws of the main hand in 6 seconds and 3 of the off hand (Greater Two-Weapon Fighting); only the main hand silences. A first version of this table took only 15 off the damage and had no second axe. Not in the kill clock.
- **Second axe:** Fixed Obsession or Frost Embrace (dropped by Marhevok, Act 3) or Nordic Welcome (Storyteller, Acts 4 and 5).
- **Range 30 feet.** Winds of Vengeance on the Angel makes half of all thrown weapons miss as well; a [Scroll of Echolocation](#seeing-through-winds-of-vengeance) stops that.

### Plan with the Fighter, not built

**The owner chose the Sword Saint instead,** and he exists: [Fan Axe](legend-axe-thrower-fan-axe.md). This was the first plan of 2026-12-26: **Fighter (Mutation Warrior) 20, then Inquisitor (Sacred Huntsmaster) 20, Legend.** Every feat below was checked against its prerequisites in the game files.

| | |
|---|---|
| **Creation** | Human, background Mwangi Hunter (without the proficiency the axe cannot be equipped), STR 14, DEX 17 + 2, CON 14, INT 11, WIS 14, CHA 7. Every increase in DEX. Greater Two-Weapon Fighting needs a DEX of 19 without the + 4 of the Legend, which he has from level 1 |
| **Levels 1 to 10** | Point-Blank Shot, Precise Shot, Two-Weapon Fighting; Rapid Shot; Weapon Focus (Throwing Axe); Weapon Specialization; Deadly Aim; Improved Two-Weapon Fighting; Improved Initiative; Greater Weapon Focus; Improved Critical; Clustered Shots |
| **Levels 11 to 20** | Greater Two-Weapon Fighting; Greater Weapon Specialization; Improved Precise Shot; Double Slice; Hammer the Gap; Point Blank Master; Toughness; Blind Fight, Improved, Greater |
| **Levels 21 to 40** | Great Fortitude, Lightning Reflexes, Iron Will and the Improved version of each; Critical Focus, Dodge, Endurance, Diehard |
| **Fighter** | Weapon Training (Thrown) first; Greater Mutagen, Grand Mutagen, Preserve Organs, Spontaneous Healing |
| **Inquisitor** | Favored Enemy (Undead) first, and all three increases on it: + 8 against a Lich. Then Outsider. No animal companion |
| **Spells** | Greater Magic Weapon (the axe counts as + 5), Divine Power, Righteous Might, True Seeing, Freedom of Movement, Death Ward, Stoneskin, Heal |
| **Mythic** | Last Stand, Deadly Aim (Mythic), Legend |

- **Expected:** 78% against the Sorcerer Lich, 73% against the Wizard Lich, 43% against the Angel. With 3 less to hit and 10 less damage: 66%, 70%, 32%. Against the Gold Dragon 33%, against the Swarm 0%.
- **The same thrower with Sword Saint 20 instead of the Fighter is ahead of all three:** 73%, 65%, 72%, weaker 64%, 60%, 61%, and 53% against the Gold Dragon. His initiative always rolls 20, so he throws before the Angel acts. The Fighter mostly acts after her.

### Which Sword Saint can beat the Lich and the Angel

Asked by the owner on 2026-12-26, with every class, archetype and mythic path allowed. All numbers are calculated with changed copies of the kill clock, 500 to 1,500 runs a pair. The first line has been built since, as [Fan Axe](legend-axe-thrower-fan-axe.md), and fought Fan Lich.

| Sword Saint | Sorcerer Lich | Wizard Lich | Angel | What decides it |
|---|---:|---:|---:|---|
| **Legend, with Inquisitor (Sacred Huntsmaster) 20, Throwing Axe of Silence** | **73%** | **65%** | **72%** | Weaker by 3 to hit and 10 damage: 64%, 60%, 61%. The Gold Dragon: 53% |
| Legend, with Fighter (Mutation Warrior) 20, the axe | 61% | 63% | 69% | Weaker in the same way: 56%, 57%, 55% |
| Legend, with Ranger (Flamewarden) 20, the axe | 67% | 61% | 46% | |
| Demon, the axe | 10 to 48% | 20 to 39% | 20 to 54% | With Fighter (Mutation Warrior) 20 instead of the Sword Saint 3 to 31%, 31 to 37%, 12 to 29%. Aspect of Socothbenoth makes the target roll each save twice and keep the worse, so a hit silences in 9.75% of the cases. The range is 5 throws at + 50 to 7 throws at + 60 |
| Trickster, the axe, 5 to 7 throws | 17 to 27% | 4 to 12% | 13 to 32% | Trick Fate makes every throw hit, but there are too few of them |
| Lich, melee, silence with Slow | 19% | **93%** | 4% | He silences first and without a save, but does too little damage: the silence runs out before three lives are gone |
| Trickster, melee ([Fan Trickster](trickster-sword-saint-fan-trickster.md)) | 0% | 0% | 0% | Dead after 13 to 17 seconds |

- **Control was looked for in all classes and archetypes.** Stun, paralysis, daze and nausea need a failed save, and against a Lich most of them do nothing at all, because he is undead. What is aimed at one enemy comes back from Razmir's Mask. **The only silence without a save is Deadly Magic of the Lich path;** his own spellbook contains Slow, so any class on that path can use it.
- **Fixed 20 on initiative:** only Sword Saint 19, Sohei 20 and the Divination school of Wizard 20 have it.
- **Damage and control are both needed.** The Lich path has the control without the damage, the melee Trickster neither. Legend has the damage of 40 levels, and its many hits are what makes the 5% of the axe count.

## An archer who hits better

**The first comparison, of 2026-12-25, without the ring Bane of Spirit.** The [table above](#the-strongest-archer-by-calculation) is newer.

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
| Score over the field | 6.3 | **6.9** | 3.8 |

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
| [Azata](azata-paladin.md), [Aeon](aeon-divination-wizard.md), [Trickster](trickster-sword-saint.md) | 100% | 15, 78, 18 s | 99, 158, 86 s |

### What could beat him

**A Gold Dragon Oracle with a bow and about 20 more AC:** [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md), built on 2026-12-26. By calculation he is ahead of her in 1% of the runs ([the bow](gold-dragon-wizard.md#the-bow-for-archers)), and he lost both trial duels in the game.

**More AC helps the Angel, not the Gold Dragon.** In the game 91% of his arrows hit AC 46 and 17% hit AC 70. Calculated on 2026-12-26 with more AC on one side, 1,500 runs a line, both in the Living Fortress:

| Extra AC | He is ahead of the Angel (AC about 54) | He is ahead of the Gold Dragon (AC 46) |
|---:|---:|---:|
| 0 | 83% | 100% |
| 7 | 79% | — |
| 16 | 56% | — |
| 22 | 42% | — |
| 26 | 39% | 99% |

- **The Angel** needs about 20 more AC to be even. Fighting Defensively (3) and Combat Expertise (4 at her base attack) would bring 7; whether both stay on for somebody who only casts was not tested. The rest would have to come from a shield, and that costs her the caster weapons.
- **The Gold Dragon** lives longer with it, but she cannot kill him: his Reflex save of 68 with Evasion lets everything pass except the burning of her breath, and Heal gives most of that back.
- **Breathing and running away does not save her either** ([trials of 2026-12-26](mods/duel-test/README.md#fan-dragon-breathes-and-runs)): she lost the 2 that ended in the open camp and the 5 in a small ring or arena, where there is little room to run.

## Why these choices

- **Oracle 20 beside Paladin 20** costs 5 points of base attack, 35 instead of 40, and no arrow. It brings the return from death with full HP, Heal, and CHA on all saves a second time. In the calculation the archer with Ranger 20 instead has 29% against the Gold Dragon, with Oracle 20 93%.
- **Curse Hellbound, not Powerless Prophecy.** Powerless Prophecy staggers him in the first round of every fight: no full attack. Hellbound costs 3 points of Diplomacy and gives immunity to fire at curse level 10. **At curse level 15 it makes all his weapons lawful** (seen in the game on 2026-12-26): his arrows break the regeneration of the [Song of Defiance](devil-axe-thrower-fan-devil.md#the-song-of-defiance), and Fan Devil lost both trials to him.
- **Bestow Grace of the Champion does nothing** for somebody who is a paladin already.
