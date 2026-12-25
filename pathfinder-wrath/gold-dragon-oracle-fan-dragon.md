# Oracle 20 / Gold Dragon MR10 — the character "Fan Dragon"

The [Gold Dragon Oracle](gold-dragon-wizard.md) of the [duel score sheet](duel-score-sheet.md), built in game on 2026-12-25 (Inevitable Excess, Unfair, crusade automode on, real time with pause). This page holds everything about the character: the save, how to play her, the automatic play, the test results, and all numbers, gear, spells and buffs. Why the build is what it is, and her match-ups, are in the [guide](gold-dragon-wizard.md).

- **First place of the duel ranking:** 8.6 of 10.
- **20 duels against [Fan Lich](undead-sorcerer-fan-lich.md) in the game,** the first place until then: she won 20, he won 0, most of them after 15 seconds ([what was seen](duel-score-sheet.md#the-gold-dragon-against-the-lich-in-the-game)).
- **She plays by herself.** 13 rules cast everything, and two buttons put all buffs on.
- **Not played:** duels against the other builds, and fights against monsters with these rules.

## Which save to load

**"Fan Dragon READY Tidy Pack"** (`Manual_63`): rested, all gear on, weapon set 1 in hand, **Perfect Mind** switched on, all rods off, action bar and buff buttons set, no buffs running.

She stands alone in the camp of Threshold, reached on the same way as [Fan Angel's](angel-oracle-fan-angel.md#which-save-to-load). The save lies outside the gate, on the upper part of the ramp, where the camp can be placed.

**In the pack:** only what she uses, 5 Potions of Heal and 6 Potions of Heroism, Greater. The starting gear was dropped.

## How to play her

### Automatic play

The mod Wrath Tactics casts everything by itself.

1. Load `Manual_63` and save to a new slot.
2. Out of combat click **Important Buffs** (the star). Wait 16 seconds.
3. Click **Normal Buffs** right before the fight. Wait 10 seconds. The shortest of them last 2 minutes.
4. Walk up to the enemy. The fight runs alone. An order by hand always comes first, and the rules go on after it.
5. The small `T` on her portrait switches the rules off and on.

### By hand

Pause (Space) as soon as she can act. **In this order,** because the first spell of a round is the free one:

| Round | Free: the first spell | Swift | Standard |
|---:|---|---|---|
| 1 | `2` Dragon Storm, within 12 m of the enemy | `3` Dragon Might | `1` breath, clicked on the ground beside the enemy |
| 2 and later | `2` the second Dragon Storm; then `5` Bolstered Sunburst against undead, `6` Bolstered Fire Storm against everybody else | `3` Dragon Might, or below half of her HP `0` (rod on) and `8` Heal | `1` breath |
| The enemy is in Last Stand | Keep it | `0` and `8` Heal | Nothing: damage is wasted for 12 seconds |
| She is silenced | — | `9` Potion of Heal, for her a swift action | `1` breath: it is not a spell |

- **Never click the breath on an enemy with Razmir's Mask.** Clicked on him it comes back; clicked on the ground beside him it does not.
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

13 rules of Wrath Tactics, checked twice a second from top to bottom; the first one that fits is done. They were the same in the 20 duels.

| # | When | Does |
|---:|---|---|
| 1 | Always | Switches **Perfect Mind** on: all her damage is holy |
| 2 | A duel with a Lich, first second | Nothing. An order given before her turn would wait, and the breath would go to the place where he stood when it was given |
| 3 | Free spell ready, Dragon Pride gone and no cooldown, enemy above 200 HP | **Dragon Pride** again |
| 4 | Below 45% HP, or below 70% while the enemy's Last Stand runs | **Heal** with the Greater Quicken Rod |
| 5, 6 | Silenced and below 50% HP | **Potion of Heal**, from the quick slot or from the pack |
| 7 | Free spell ready, enemy within 10 m, not in Last Stand, and worth it: more than 350 HP, another Lich, or 4 enemies near her | **Dragon Storm** |
| 8 | Free spell ready, enemy undead | **Sunburst**, Bolstered |
| 9, 10 | Free spell ready | **Fire Storm**, Bolstered, from the Dragon book, then from the Oracle book (only above 300 HP) |
| 11 | Free spell spent, breath ready, enemy above 300 HP | **Dragon Might** |
| 12 | Enemy within 10 m, not in Last Stand | **Breath**, at the ground beside the enemy |
| 13 | Enemy too far away | Walks closer |

- **Free spell** means the first spell every 6 seconds, which costs no action with Razmir's Mask.
- **She never uses the crossbow.** Against an Azata take over and switch to weapon set 2.
- The rules are in [mods/wrath-tactics-fan-dragon.json](mods/wrath-tactics-fan-dragon.json); [mods and their settings](mod-setup.md#fan-dragon) says how to put them back.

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

**Not seen:** her Last Stand, her return from death and a second Dragon Pride, because no duel lasted long enough; the breath against the living; the rules against monsters.

**How she differs from the calculation of the guide:** more HP, saves and breath DC than the sums on paper, and a Dragon Storm that cannot be Bolstered. The [score sheet](duel-score-sheet.md#what-moved-from-the-first-version) was calculated again with these numbers.
