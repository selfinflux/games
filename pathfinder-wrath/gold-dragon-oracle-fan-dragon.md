# Oracle 20 / Gold Dragon MR10 — the character "Fan Dragon"

The [Gold Dragon Oracle](gold-dragon-wizard.md) of the [duel score sheet](duel-score-sheet.md), built in game on 2026-12-25 (Inevitable Excess, Unfair, crusade automode on, real time with pause). This page holds everything about the character: the save, how to play her, the automatic play, the test results, and all numbers, gear, spells and buffs. Why the build is what it is, and her match-ups, are in the [guide](gold-dragon-wizard.md).

- **Retired on 2026-12-27:** in the [ranking from duels in the game](duel-score-sheet.md#ranking-of-all-builds) the version [with a bow](gold-dragon-oracle-fan-bow-dragon.md) stands for this Oracle, place 8 of 13 with 3.7. In the older [calculated ranking](duel-score-sheet.md#calculated-ranking-until-2026-12-27) this one had place 8 with 7.1, first with 8.2 until that day.
- **[Fan Devil](devil-axe-thrower-fan-devil.md) beats her:** he won all 6 duels in the game.
- **20 duels against [Fan Lich](undead-sorcerer-fan-lich.md) in the game,** the first place until then: she won 20, he won 0, most of them after 15 seconds ([what was seen](duel-score-sheet.md#the-gold-dragon-against-the-lich-in-the-game)).
- **She plays by herself.** 19 rules cast everything against monsters, 14 others in a duel, and two buttons put all buffs on.
- **21 fights against 17 set-ups of Unfair monsters,** alone and by rules: all won, no death ([results](#against-monsters)).
- **20 duels against [Fan Legend](legend-archer-fan-legend.md),** a Legend archer from outside the ranking: she lost all 20 ([why](#against-a-living-archer)).
- **20 duels against [Fan Trickster](trickster-sword-saint-fan-trickster.md):** she won 19 of 20, he won 1 ([what was seen](trickster-sword-saint-fan-trickster.md#what-was-seen-in-the-duels)). She used the [rules against an archer](mods/duel-test/rules-dragon-archer.json) there, which did at least as well as her other ones.
- **Not played:** duels against the other builds of the ranking.

## Which save to load

**Retired on 2026-12-27, the save is in the Recycle Bin:** [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) is the same Oracle with a bow and wins more. For play load her "Fan Bow Dragon READY 1" (`Manual_353`). The page stays as a record. It was "Fan Dragon READY AI off 1" (`Manual_67`): rested, all gear on, weapon set 1 in hand, **Perfect Mind** switched on, all rods off, the game's own AI off, action bar and buff buttons set, no buffs running.

She stands alone in the camp of Threshold, reached on the same way as [Fan Angel's](angel-oracle-fan-angel.md#which-save-to-load). The save lies outside the gate, on the upper part of the ramp, where the camp can be placed.

**In the pack:** only what she uses, 5 Potions of Heal and 6 Potions of Heroism, Greater. The starting gear was dropped.

## How to play her

### Automatic play

The mod Wrath Tactics casts everything by itself.

1. Load `Manual_67` and save to a new slot.
2. Out of combat click **Important Buffs** (the star). Wait 16 seconds.
3. Click **Normal Buffs** right before the fight. Wait 10 seconds. The shortest of them last 2 minutes.
4. Walk up to the enemy. The fight runs alone. An order by hand always comes first, and the rules go on after it.
5. The small `T` on her portrait switches the rules off and on.

### By hand

Pause (Space) as soon as she can act. **In this order,** because the first spell of a round is the free one:

| Round | Free: the first spell | Swift | Standard |
|---:|---|---|---|
| 1 | `2` Dragon Storm, within 12 m of the enemy | `3` Dragon Might | `1` breath, clicked on the ground beside the enemy |
| 2 and later | Dragon Wrath against one or two strong enemies within 9 m, `2` the second Dragon Storm against a group; then `5` Bolstered Sunburst against undead, `6` Bolstered Fire Storm against everybody else | `3` Dragon Might, or below half of her HP `0` (rod on) and `8` Heal | `1` breath |
| The enemy is in Last Stand | Keep it | `0` and `8` Heal | Nothing: damage is wasted for 12 seconds |
| She is silenced | — | `9` Potion of Heal, for her a swift action | `1` breath: it is not a spell |

- **Never click the breath on an enemy with Razmir's Mask.** Clicked on him it comes back; clicked on the ground beside him it does not.
- **Dragon Wrath** (Dragon book, level 9) has no key on the bar: cast it from the spellbook, or drag it onto key `7` in place of Cold Ice Strike. It hits every enemy within 9 m with 3 rays, with no save and no spell resistance: 300 damage a ray, 450 with Dragon Might. **Not against a wearer of Razmir's Mask:** each volley is cast at him, so by the code the mask turns it back.
- **Dragon Might lasts 6 seconds** and raises everything she deals in that time by half. 4 a day.
- **After her return from death** `4` Dragon Pride first, then the breath.
- **Leave the rods off** except for Heal. Dragon Storm, Dragon Might and Dragon Pride accept no metamagic at all.

### Action bar

| Key | Ability | Book, level |
|---:|---|---|
| `1` | Gold Dragon Breath | — |
| `2` | Dragon Storm | Dragon, 10 |
| `3` | Dragon Might | Dragon, 8 |
| `4` | Dragon Pride | Dragon, 9 |
| `5` | Sunburst, Bolstered | Dragon, 6 |
| `6` | Fire Storm, Bolstered | Dragon, 7 |
| `7` | Cold Ice Strike, Bolstered | Dragon, 6 |
| `8` | Heal | Oracle, 6 |
| `9` | Potion of Heal | — |
| `0` `-` | Greater Quicken Metamagic Rods | — |
| `=` | Perfect Mind (all damage is holy); stays on | — |
| Slot 13 | Robe of Runes | — |
| Slot 14 | Grandmaster's Rod | — |

## Automatic rules

Rules of Wrath Tactics, checked twice a second from top to bottom; the first one that fits is done. There are two sets:

- **Against monsters,** the set in the game since 2026-12-25: 19 rules, in the table below.
- **For a duel:** 14 rules, 13 of them from the 20 duels against Fan Lich, [below](#the-rules-for-a-duel).

| # | When | Does |
|---:|---|---|
| 1 | Always | Switches **Perfect Mind** on: all her damage is holy |
| 2 | Just back from death, free spell not there yet | Waits for it, 3 seconds at most: **Dragon Pride** has to come first |
| 3 | Between fights, below 75% HP | **Heal** |
| 4 | Below 55% HP, free spell spent, not in Last Stand and no Dragon Might running | **Heal** with the Greater Quicken Rod |
| 5 | Below 35% HP, free spell ready, Last Stand of the day already used up | **Heal** as the free spell |
| 6, 7 | Silenced and below 55% HP | **Potion of Heal**, from the quick slot or from the pack |
| 8 | Free spell ready, Dragon Pride gone and no cooldown, 2 enemies above 300 HP or one above 700 | **Dragon Pride** again |
| 9 | Free spell ready, within 10 m: 3 enemies above 250 HP, or 2 above 500 HP and with a Reflex save below 40 | **Dragon Storm** |
| 10 | Free spell ready, within 10 m: one enemy above 600 HP, 2 above 500 or 3 above 250; below 60% of her HP any enemy above 150 | **Dragon Wrath** |
| 11 | Free spell ready, enemy undead, above 150 HP, spell resistance not too high | **Sunburst**, Bolstered |
| 12, 13 | Free spell ready, enemy above 150 HP, spell resistance not too high | **Fire Storm**, Bolstered, from the Oracle book, then from the Dragon book |
| 14, 15 | Free spell ready, below 60% of her HP, any enemy above 150 HP | **Dragon Storm**, then **Fire Storm**: in need nothing is saved for later |
| 16 | Free spell spent, breath ready, the nearest enemy above 700 HP or 2 above 350 | **Dragon Might** |
| 17, 18 | Enemy within 10 m | **Breath**: at the ground in front of the nearest enemy, or at the enemy himself when he stands beside her |
| 19 | Enemy farther away | Walks up to **10 m** and no closer. The monsters do the rest of the way |

- **Free spell** means the first spell every 6 seconds, which costs no action with Razmir's Mask.
- **"Not too high"** means a chance of at least 40% to get through the spell resistance. She has caster level 20 and nothing on top, and many bosses have 39 to 42. Dragon Storm, Dragon Wrath and the breath ignore spell resistance.
- **Dragon Wrath** shares the 3 slots of level 9 with Dragon Pride. One goes into the buffs, so two are left. **Summon Dragon III** was tried as the first spell against bosses and made it worse: archers go on shooting at her, and the dragon of level 29 did no damage to them.
- **No Heal with the rod while Dragon Might runs.** Both are swift actions. Wrath Tactics then casts the Heal without the rod, as a standard action, and it takes the place of the breath. In two fights against the Memitims the breath came 6 seconds late because of it.
- **She never uses the crossbow.** Against an Azata take over and switch to weapon set 2.
- **The game's own AI has to be off,** as it is in the save. It is the round button beside the portraits. With it on, the game orders weapon attacks between the spells and runs her into melee.
- The rules are in [mods/wrath-tactics-fan-dragon.json](mods/wrath-tactics-fan-dragon.json); [mods and their settings](mod-setup.md#fan-dragon) says how to put them back.

### The rules for a duel

They are in [rules-dragon.json](mods/duel-test/rules-dragon.json). Copy that file over the one in the game before a duel against another character.

| # | When | Does |
|---:|---|---|
| 1 | Always | Switches **Perfect Mind** on: all her damage is holy |
| 2 | Just back from death, free spell not there yet | Waits for it, 3 seconds at most: **Dragon Pride** has to come first |
| 3 | A duel with a Lich, first second | Nothing. An order given before her turn would wait, and the breath would go to the place where he stood when it was given |
| 4 | Free spell ready, Dragon Pride gone and no cooldown, enemy above 200 HP | **Dragon Pride** again |
| 5 | Below 45% HP, or below 70% while the enemy's Last Stand runs | **Heal** with the Greater Quicken Rod |
| 6, 7 | Silenced and below 50% HP | **Potion of Heal**, from the quick slot or from the pack |
| 8 | Free spell ready, enemy within 10 m, not in Last Stand, and worth it: more than 350 HP, another Lich, or 4 enemies near her | **Dragon Storm** |
| 9 | Free spell ready, enemy undead | **Sunburst**, Bolstered |
| 10, 11 | Free spell ready | **Fire Storm**, Bolstered, from the Dragon book, then from the Oracle book (only above 300 HP) |
| 12 | Free spell spent, breath ready, enemy above 300 HP | **Dragon Might** |
| 13 | Enemy within 10 m, not in Last Stand | **Breath**, at the ground beside the enemy |
| 14 | Enemy too far away | Walks closer |

## Buffs

| Button | Buffs |
|---|---|
| **Important** (long, press first) | Oracle book: Death Ward, True Seeing, Effortless Armor, Shield of Faith, Winds of Vengeance. Dragon book: Foresight, Heroism, Greater, Aid |
| **Normal** (short, right before contact) | Oracle book: Eaglesoul, Bestow Grace of the Champion. Dragon book: Righteous Might, Haste, **Dragon Pride** |

- Both buttons say "Applied 8/8" and "Applied 5/5".
- **Righteous Might is worth casting:** its +4 CON adds to the +8 of the path, 40 HP and 2 on the DC of the breath.
- **Bestow Grace of the Champion works only on a lawful good character.** It is the second time her Charisma counts on saves; the first is the Final Revelation of her archetype. That is why she is lawful good.
- The settings file is [mods/buff-it-2-fan-dragon.json](mods/buff-it-2-fan-dragon.json).

## Numbers

Read in game. The Accord of Balance is a story bonus of the DLC, +2 to all abilities; a duel character does not have it. The last column is calculated from the one before.

| Value | Rested, no buffs | Both buttons | Both buttons, without the Accord |
|---|---:|---:|---:|
| HP | 576 | **616** and 36 temporary | 596, of them 20 favored class |
| STR / DEX / CON | 28 / 28 / 42 | 36 / 26 / **46** | 34 / 24 / 44 |
| INT / WIS / CHA | 33 / 28 / 30 | 33 / 28 / 30 | 31 / 26 / 28 |
| Saves | 53 / 48 / 46 | **69 / 64 / 60** | 66 / 61 / 57 |
| AC | 35 | 46; flat-footed 44, touch 23 | 46 |
| Speed | 40 | 140 | 140 |
| DC of the breath | 58 | **62** | 61 |
| DC of Dragon Storm / Fire Storm / Sunburst, Cold Ice Strike | 44 / 41 / 40 | the same | the same |
| Attack | — | +43 | +42 |

The sheet shows "35% Spell failure chance" for the Gold Dragon book in the Living Fortress. By the code it does not apply to the book of a mythic path, and in the duels no spell of it failed.

## Picks

### Creation

Aasimar, heritage Idyllkin; **lawful good**, deity Iomedae; Oracle, archetype **Enlightened Philosopher**, mystery **Battle**, curse Powerless Prophecy, cure spells; background Pickpocket.

| | STR | DEX | CON | INT | WIS | CHA |
|---|---:|---:|---:|---:|---:|---:|
| Level 1, 25 points | 10 | 14 | 19 | 10 | 12 | 16 |

CON at levels 4, 8, 12, 16 and 20.

### Feats and revelations

| Level | Pick |
|---:|---|
| 1 | Improved Initiative; revelation **War Sight** |
| 3 | Toughness; revelation **Skill at Arms** (heavy armor) |
| 5, 7 | Spell Focus and Greater Spell Focus: Evocation |
| 9 | Bolster Spell |
| 11 | Iron Will; revelation Iron Skin |
| 13 | Lightning Reflexes |
| 15 | Exotic Weapon Proficiency: Estoc (for Destroyer of Planes); revelation Battlefield Clarity |
| 17 | Great Fortitude |
| 19 | Persistent Spell; revelation Combat Healer |

### Mythic ranks

| MR | Picks |
|---:|---|
| 1 | First Ascension: Close to the Heavens; **Last Stand** |
| 2 | **Improved Initiative (Mythic)** |
| 3 | Path: Angel, spellbooks not merged; **Inspirational Leader** |
| 4 | Toughness (Mythic) |
| 5 | **Rupture Restraints** |
| 6 | Spell Focus (Mythic): Evocation |
| 7 | **Boundless Healing** |
| 8 | Path: **Gold Dragon**; **Emergency Potion** (a potion is a swift action); Overwhelming Breath |
| 9 | Favorite Metamagic: Bolstered; extra feats Diehard, Steel Soul, Improved Lightning Reflexes; Empowered Breath |
| 10 | Magic Nullification (stays off); Disrupting Breath, Scorching Breath |

### Oracle spells

| Level | Picks |
|---:|---|
| 1 | Shield of Faith, Bless, Divine Favor, Remove Fear, Protection from Alignment |
| 2 | Effortless Armor, Eagle's Splendor, Blessing of Luck and Resolve, Delay Poison |
| 3 | Dispel Magic, Magical Vestment, Protection from Energy, Prayer |
| 4 | Freedom of Movement, **Death Ward**, Divine Power, Restoration |
| 5 | Break Enchantment, Breath of Life, Angelic Aspect, Cleanse |
| 6 | **Heal**, **Eaglesoul**, Dispel Magic, Greater |
| 7 | **Bestow Grace of the Champion**, Blasphemy, Restoration, Greater |
| 8 | Angelic Aspect, Greater, Holy Aura, Fire Storm |
| 9 | Heal, Mass, Winds of Vengeance, Overwhelming Presence |

The cure spells come by themselves, and the mystery adds Confusion, True Seeing, Owl's Wisdom, Mass, True Seeing, Communal, Mind Blank and Mind Blank, Communal.

### The Gold Dragon book

Caster level 20, 4 slots a day on levels 1 to 8, 3 on level 9, 2 on level 10. Every spell is known at once:

| Level | Spells |
|---:|---|
| 1 | Command, Bless, Magic Missile, Divine Favor |
| 2 | Aid, Protection from Alignment, Communal, Invisibility, Blur |
| 3 | Daylight, Heroism, Prayer, **Haste** |
| 4 | Divine Power, Holy Smite, Dragon's Breath, Restoration |
| 5 | Cleanse, **Righteous Might**, Life Bubble, True Seeing, Communal |
| 6 | **Sunburst**, Cold Ice Strike, **Heroism, Greater**, Holy Word |
| 7 | **Foresight**, Sunbeam, Banishment, **Fire Storm** |
| 8 | Dragon Demand, **Dragon Might**, Summon Dragon I, Dragon Smite |
| 9 | Thousand Bites, Dragon Wrath, **Dragon Pride**, Summon Dragon II |
| 10 | Summon Dragon III, **Dragon Storm** |

Written into the book: **Bolstered Sunburst** and **Bolstered Cold Ice Strike** in slots of level 6 and **Bolstered Fire Storm** in slots of level 7, also in the Oracle's book in slots of level 8. Favorite Metamagic makes Bolstered free, so none of them needs a higher slot. In the metamagic window Bolster Spell is the symbol with the two arrows and the `0`; the one with the `2` is Persistent Spell.

## Gear

The [table of the guide](gold-dragon-wizard.md#equipment), added with ToyBox within the [caps](item-availability.md): Razmir's Mask, Wind Master Helmet, Heartstone of the Night Hag Queen, Cape of Morta, Living Fortress, Robe of Runes, Scorching Bracers, Embroidered Gloves, Flawless Belt of Physical Perfection +8, Boots of Outbreak, Ring of Guiding Star, Ring of Evasion.

- **Weapons:** set 1 Destroyer of Planes and Dagger of the Betrayer, the set for all spells; set 2 Axiomatic Bleed Heavy Crossbow +5.
- **Quick slots:** 1 Potion of Heal, 2 Greater Quicken rods, 2 Grandmaster's Rods, 3 charges a day each.
- **Pack:** 5 Potions of Heal, 6 Potions of Heroism, Greater.

## Test results

**Against Fan Lich:** 20 duels in real time on 2026-12-25, both played by rules, each the host in 10. She won 20. All of them are [in a table](mods/duel-test/README.md#fan-dragon-against-fan-lich), and why it goes that way is in the [duel score sheet](duel-score-sheet.md#the-gold-dragon-against-the-lich-in-the-game).

| Seen | Value |
|---|---|
| First breath with Dragon Might, against an undead | about 520 + 520 holy damage; without Dragon Might about 340 + 340 |
| Burning of Scorching Breath | 250 to 284 every 6 seconds, also on somebody immune to fire |
| Dragon Storm against a high Reflex save and Evasion | Nothing; it still gives her +10 on her saves |
| Feast of Blood under Dragon Pride and the Living Fortress | 104 from the strongest cast, 61 to 75 from a quickened one, 21 to 28 from a plain one |
| Potion of Heal | 110 HP, a swift action, also under a silence |
| Damage she took in a duel | 357 to 446; lowest HP 189 of 616 |

### Against monsters

Tested on 2026-12-25 with the [Duel Test](mods/duel-test/README.md#fights-against-monsters) mod: alone, in real time, both buff buttons pressed, nothing ordered by hand. 21 fights, all won, challenge ratings 16 to 31. Rule 2 was added afterwards; it only acts after a death, and she did not die in them. All of them are [in a table](mods/duel-test/README.md#fights-against-monsters).

| Group | Won after | Her lowest HP of 616 |
|---|---|---|
| 14 of the 17 set-ups, among them a Balor (CR 30), 2 Raveneers (CR 31), a Devastator, golems, a crowd of 9 | 1 to 9 s | 541 or more |
| 2 Memitims (CR 27, 1,638 HP each in the fight, one of them an archer), 4 fights | 9 to 17 s | 369, 297, 1 and 1 |
| Painajai and Mythic Vrock, 2 fights | 15 and 21 s | 533 |
| Six groups in a row, no rest and no new buffs | 51 s in all | 86, against the last one, a Balor |

- **The hardest are archers with a high Reflex save and Evasion,** such as the Memitim: 10 hits use Dragon Pride up in about 6 seconds, after that one arrow deals about 200, and Dragon Storm does nothing to them. HP 1 means that her Last Stand of the day had to catch her.
- **Her slots last for about 4 hard groups.** Then level 9 and 10 are empty, and against a high spell resistance only the breath is left: the Balor that dies in 3 seconds against a rested Fan Dragon took 20. Rest after 3 or 4 hard fights, and press **Normal Buffs** again before each of them.
- **A breath against the living** deals 320 to 370, with Dragon Might 480 to 535, half of that on a passed save, and burns for about 270 every 6 seconds. Disrupting Breath doubles it only against undead.

### Her return from death

Seen in the game on 2026-12-25, against monsters and against Fan Lich. In these tests she was not allowed to attack in her first life.

- **She stands up 6 seconds after her death** with full HP (576, without Righteous Might) and no buffs, and the cooldown of Dragon Pride is gone.
- **Then, by the rules:** Dragon Pride as the free spell, Dragon Might, breath, Dragon Storm. In two duels Fan Lich needed 51 and 64 seconds to kill her once although she only healed herself. After her return she killed him in 26 and 29 seconds and lost no HP. Against monsters she won all 4 fights after the return: a Balor in 15 and 26 seconds (502 and 458 of 576 HP left), 2 Kolyaruts in 14 seconds each (404 and 508 left).
- **Alone in real time the game itself is lost when she falls.** The mod keeps it running for the test. With a companion still standing the game goes on, by the code, and the return counts in normal play too; that was not played.
- **A fault that the test showed:** right after the return the free spell of the mask is missing for about 3 seconds. The rules took it for spent and ordered Dragon Might first, which used the free spell up; Dragon Pride never came, and the 2 Kolyaruts killed her a second time. Rule 2 of both sets waits for it now. The 20 duels against Fan Lich were played without that rule; nobody returned from death in them.

### Against a living archer

[Fan Legend](legend-archer-fan-legend.md) won 20 of 20 duels against her on 2026-12-25 ([table](mods/duel-test/README.md#fan-legend-against-fan-dragon)). He is what she is weakest against: 11 arrows in 6 seconds use the 10 hits of Dragon Pride up at once, and a Reflex save of 68 with Evasion lets breath, Dragon Storm and Fire Storm pass.

- **The burning is what still works.** Scorching Breath sets him on fire even when he evades the breath. 6 seconds later it deals up to 343 damage, and then he makes a Reflex save against the DC of the breath to put it out.
- **Breathe again only after the burning has ticked.** A new breath before that replaces the fire and the tick is lost.
- **Dragon Might counts for the burning only if it is up when the fire ticks,** so it is cast after the breath, not before it.
- **Stay 3 to 5 m away.** From 1 m the breath goes past him.
- **No Dragon Wrath against Razmir's Mask:** the mask sends it back.
- **Running out of his reach between two breaths does not help.** Tried on 2026-12-26: 2 duels in the open camp and 5 in smaller places, all lost ([trials](mods/duel-test/README.md#fan-dragon-breathes-and-runs)). While she is away he heals more than one burning takes.

11 rules do this by themselves: [rules-dragon-archer.json](mods/duel-test/rules-dragon-archer.json), used in all 20 duels. They are for a living opponent with Evasion; against everybody else the [duel rules above](#the-rules-for-a-duel) are the right ones.

**What beats him:** the same Oracle with a bow and more AC. She was built on 2026-12-26 as [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md) and won both trial duels against him.

**Not seen:** a duel against a living spellcaster.

**How she differs from the calculation of the guide:** more HP, saves and breath DC than the sums on paper, and a Dragon Storm that cannot be Bolstered. The [score sheet](duel-score-sheet.md#what-moved-from-the-first-version) was calculated again with these numbers.
