# Sword Saint 20 / Trickster — the character "Fan Trickster"

**What he lacked was control.** On 2026-12-28 a Trickster built around the [lock of Persuasion 3](duel-rules-and-mechanics.md#the-tricksters-lock) was made: [Fan Ghost](trickster-bloodrager-fan-ghost.md).

The [Trickster Sword Saint](trickster-sword-saint.md) of the duel ranking, built in game on 2026-12-26 (Inevitable Excess, Unfair, crusade automode on, real time with pause). The owner asked for the strongest version of him as a ready save, and for real fights instead of calculations.

- **He always acts first and never misses while Trick Fate runs.** Initiative 67, every d20 is a 20 for 36 seconds, three times a day.
- **He still loses to the top three.** Fan Angel won all 14 valid trial duels, Fan Lich all 8. Against Fan Dragon he won 1 of 20 in the series that counts, she won 19.
- **Why:** no opponent dies in one burst. Each has a Last Stand of 12 seconds and at least one more life, and each deals 300 to 900 to him every 6 seconds. He has 393 HP and one Last Stand.
- **The class is right, the path is not.** The same Sword Saint on the [Swarm path](swarm-sword-saint.md) scores 5.7, as a Legend with Oracle 20 5.3 ([scores](duel-score-sheet.md#results)).

## Which save to load

**Retired on 2026-12-27, the save is in the Recycle Bin:** he lost all duels against Fan Angel and Fan Lich. The page stays as a record. It was "Fan Trickster READY 6" (`Manual_88`): level 20, MR10, rested, all gear on, spells memorized, the game's own AI off, no buffs running. He stands alone in the camp of Threshold with the Accord of Balance (+2 on all six scores, +20 HP).

**Do not rest there without need.** Every rest outdoors at Threshold adds 30 Abyssal Corruption. He is at 60. At 90 he loses 2 INT and 2 WIS and 15% of his spells fail (seen on 2026-12-26).

## How to play him

1. Load `Manual_88` and save to a new slot.
2. Out of combat click **Important Buffs** (the star). Wait 19 seconds.
3. Click **Normal Buffs** right before the fight. Wait 12 seconds.
4. Start within 10 m of the enemy. The rules do the rest: Trick Fate, walk up, attack, one free potion every 6 seconds.
5. **If a character of the player's kind lies on the ground and is not dead, order the attack again.** The rules see nobody below 0 HP, and an unconscious enemy can be healed. Monsters die at 0 HP, so it does not matter there ([why](duel-rules-and-mechanics.md#when-a-unit-dies)).

| # | Rule | Only if | Does |
|---:|---|---|---|
| 1 | Free cast: Trick Fate | The free spell is ready, not silenced, Trick Fate not running | Extended and Completely Normal Trick Fate |
| 2 | Free cast: Potion of Heal | The free spell is ready, HP below 72% | 110 HP; the attacks go on |
| 3 | Free cast: Haste when it is gone | Trick Fate is running | Haste |
| 4 | Free cast: Mirror Image when it is gone | Trick Fate is running | Mirror Image |
| 5 | Free cast: Shocking Grasp through the pick | Trick Fate is running, enemy near | Fires in about every second duel, when his own attack leaves a gap |
| 6 | Enemy down, Last Stand spent: Potion of Heal | Out of combat, HP below 75% | For enemies that come back from death |
| 7 | Swift: Dimension Strike without Trick Fate | Silenced, or all three casts used | Attacks go against touch AC for one round |
| 8 | Full attack with the pick | An enemy in medium range | Attacks the nearest one |

The file is [mods/wrath-tactics-fan-trickster.json](mods/wrath-tactics-fan-trickster.json), written by [make-trickster-rules.js](mods/duel-test/make-trickster-rules.js). The rules were made for a duel and have not been tried against monsters.

**Against somebody slow** (Fan Lich has 45 at most) put the **Hasting Expanse** from the pack on in place of one Ring of Guiding Star: one more attack a round, and 63 is still first. In the trial it brought about 300 more damage in 18 seconds and did not change the result.

## Buffs

| Button | Buffs |
|---|---|
| **Important** (long) | Mind Blank, Foresight, Greater Magic Weapon, Greater Heroism, Seamantle, Fiery Body, True Seeing, **Echolocation**, Greater False Life; switches on Power Attack and the arcane weapon: Enduring Blade, **Bane, Ghost Touch, Icy Burst, Shocking Burst** (5 points) |
| **Normal** (short) | Arcane Weapon, **Legendary Proportions** (1 Dinosaur Bone a cast), Heroic Invocation, Vampiric Shadow Shield, Shield, Displacement, Haste, Mirror Image; switches on **Destructive Aura** |

- **All of them were seen working from the buttons.**
- **Echolocation matters.** Without it 9 of 22 swings against Fan Angel and 14 of 36 against Fan Lich were lost to concealment, although he has True Seeing. With it none was.
- **Ghost Touch** gives full damage against Incorporeal Form.
- **Speed is useless with Haste.** Frightful Aspect and Fiery Body are both polymorphs, so only one of them works; Legendary Proportions goes with either.
- The settings file is [mods/buff-it-2-fan-trickster.json](mods/buff-it-2-fan-trickster.json).

## Numbers

| | Gear on, with the Accord of Balance | Both buttons |
|---|---:|---:|
| HP | 353 | 393, and about 64 temporary |
| AC | 45 | 56 |
| Fortitude / Reflex / Will | 34 / 27 / 30 | 40 / 34 / 34 |
| STR, DEX, CON | 24, 25, 27 | 30, 25, 31 |
| INT, WIS, CHA | 35, 19, 18 | 35, 19, 18 |

- **Attack:** 5 attacks a round, critical 16–20 / ×8, INT on attack and damage. A normal hit does about 115, a critical about 780, before armor.
- **Initiative 67:** 20 (Perfect Reflexes) + 47. Fan Angel reaches 65 at most, Fan Dragon 64, Fan Lich 45.
- **Speed of the blows:** the attacks of a round are spread over 6 seconds, one every 1.2 seconds, one a second with the Hasting Expanse. The first hit lands at 2.3 seconds, the opponent acts at about 5.9. That is 3 or 4 blows.

## Picks

### Creation

Human Sword Saint, chosen weapon **Heavy Pick**; background Pickpocket; Chaotic Neutral, Atheism. STR 13, DEX 14, CON 16, INT 17 + 2, WIS 8, CHA 7; INT at 4, 8, 12, 16 and 20.

**Skills at level 20:** Athletics, Mobility, Knowledge (Arcana), Knowledge (World), Perception and Use Magic Device 20 each, Trickery 10.

### Feats and arcana

| Level | Feat | Sword Saint bonus feat or arcana |
|---:|---|---|
| 1 | Power Attack, Improved Initiative | |
| 3 | **Extend Spell** (Trick Fate lasts 6 rounds instead of 3) | Arcane Accuracy |
| 5 | Toughness | Blind Fight |
| 6 | | Enduring Blade |
| 7 | Weapon Specialization | |
| 9 | Lunge | |
| 11 | Improved Critical | Greater Weapon Focus |
| 12 | | Dimension Strike |
| 13 | Improved Improved Critical | |
| 15 | Improved Improved Improved Critical | Ghost Blade |
| 17 | Improved Improved Improved Critical Improved | Greater Weapon Specialization |
| 18 | | Bane Blade |
| 19 | **Metamagic (Completely Normal Spell)** (the extended Trick Fate stays at level 7) | |

### Mythic

| MR | Ability or feat | Tricks |
|---:|---|---|
| 1 | Bit of Fun, **Last Stand** | |
| 2 | Power Attack (Mythic) | |
| 3 | **Trickster**; Magic Nullification | Perception 1 |
| 4 | Improved Critical (Mythic) | Athletics 1, **Perception 2** |
| 5 | Unrelenting Assault | Use Magic Device 1 |
| 6 | Weapon Focus (Mythic) | Lore (Religion) 1, Athletics 2 |
| 7 | Abundant Arcane Pool | Mobility 1, **Athletics 3** (base attack bonus 20) |
| 8 | Improved Initiative (Mythic) | Knowledge (World) 1, **Lore (Religion) 2: Destruction and Travel** |
| 9 | Domain Zealot | Knowledge (Arcana) 1, Use Magic Device 2 |
| 10 | Weapon Specialization (Mythic) | Trickery 1, **Use Magic Device 3** (the Wizard book) |

- **Magic Nullification stays off.** Everybody can take it from MR3 on. It would remove his own buffs, Trick Fate included.
- **Domain Zealot turned out to be wasted.** Dimensional Hop delays the first hit: 2.8 to 4.7 seconds instead of 2.4 on foot. A new build would take **Inspirational Leader** (+6 initiative) there; then one Ring of Guiding Star is enough and the Hasting Expanse stays on.

### Spells

| Book | Memorized |
|---|---|
| Magus | Shield ×2, Shocking Grasp ×5; Mirror Image ×5, Blur, Frigid Touch; Haste ×3, Displacement ×2, Greater Magic Weapon ×2; Stoneskin and others; Vampiric Shadow Shield; True Seeing |
| Trickster | Level 7, 3 casts a day: **Trick Fate, Extended and Completely Normal** |
| Wizard, caster level 20 | Greater False Life ×7; Echolocation ×6; Greater Heroism ×3; Legendary Proportions ×6; Mind Blank, Seamantle, Protection from Spells; Foresight, Fiery Body, Heroic Invocation |

The Wizard book of Use Magic Device 3 is empty at first. Each spell in it was copied from a scroll (right click, Copy to Spellbook).

## Gear

Added with ToyBox within the [caps](item-availability.md). The list as a file for the order `equip` is [gear-trickster.json](mods/duel-test/gear-trickster.json).

| Slot | Item | Why |
|---|---|---|
| Main hand | **Death's Consonant,** heavy pick | INT on attack and damage, multiplied by a critical. No other heavy pick does more |
| Off-hand | Empty | Two-handed grip |
| Glasses | **Razmir's Mask** | A free spell or potion every 6 seconds; turns targeted spells back |
| Rings | **2 Rings of Guiding Star** | +4 initiative each: first against everybody he met |
| Neck | Wind Breath | +4 initiative |
| Head, belt | Flawless Headband of Mental Perfection +8, Belt of Physical Perfection +8 | |
| Cloak | Cloak of Resistance +7 | |
| Armor, shirt | Haramaki of Divine Guidance, Cloth of Heavy Fortification | |
| Bracers, gloves, boots | Bracers of Slaughter, Embroidered Gloves, Boots of Perfect Grounding | |
| Pack | 6 Potions of Heal, Hasting Expanse, 10 Dinosaur Bones | |

**Cannot be worn by him:** Tidebringer and Night Flash (no proficiency).

## What was seen in the duels

All in real time, nobody at the keys, both sides with their best automatic rules, all buffs on, 10 m apart. The list is in the [README of the mod](mods/duel-test/README.md#fan-trickster-in-the-game).

| Opponent | Duels | Won | Lost | Draw | How long he lives |
|---|---:|---:|---:|---:|---|
| Fan Angel, trials | 14 | 0 | 14 | 0 | 13 to 27 s |
| Fan Lich, trials | 8 | 0 | 8 | 0 | 18 s |
| Fan Dragon, trials | 10 | 2 | 7 | 1 | 22 to 56 s |
| **Fan Dragon, series** | 20 | **1** | **19** | 0 | 23 to 52 s |

- **Every swing hits, but few criticals get through.** Trick Fate confirms them all. Then heavy fortification (the Living Fortress of Fan Angel and Fan Dragon) turns 75% of them into normal hits: about 24% were criticals, 550 to 612 damage each, against 90 for a normal hit. Nothing in the game bypasses fortification.
- **Fan Lich is immune to criticals.** Every hit does 100 to 129. He empties the Lich's first HP bar at about 10.7 seconds, the Phylactery fills it again, and at 18.2 the fifth Feast of Blood ends the fight, with the Lich at about 40 HP. With the Hasting Expanse the Lich was in Last Stand by then.
- **Fan Angel has three HP bars and a Last Stand.** A critical in the first three blows took the first bar in at least three duels, and he lost them all the same: Storm of Justice does 414 without a save.
- **Fan Dragon is the only one he can beat.** In the series he took her first life in 12 of 20 duels. She comes back with full HP, and he has to do it again with what he has left. Her heals and Dragon Pride keep her up, and the burning of her breath, up to 406, usually ends it.
- **One of the two trials he won was won only because she lay there unconscious.** Under the rules of that hour nobody attacked her any more. Since then [the mod](mods/duel-test/README.md#what-is-made-equal) lets both finish an unconscious duelist; the series was fought that way.

### Two weapons, on Intelligence

Asked by the owner on 2026-12-26, after [Fan Azata](azata-estoc-fan-azata.md) had beaten Fan Angel. **Fan Trickster already plays on INT and already holds one weapon in both hands,** as she does. What is new is a second weapon. Calculated with 200 runs a pair; the cells show how often he is ahead:

| Trickster | Sorcerer Lich | Wizard Lich | Angel | Gold Dragon | Aeon | Seconds he needs for the Angel |
|---|---:|---:|---:|---:|---:|---:|
| As built: one heavy pick in both hands, INT 35 | 0% | 0% | 1% | 0% | 55% | 46 |
| A heavy pick in each hand, INT 35 | 0% | 0% | 1% | 3% | **91%** | 39 |
| **Two throwing axes, one of them of Silence, INT 35** (Sword Saint 20) | 25% | 19% | 23% | 100% | 8% | 56 |
| The same axes on DEX (Sword Saint 9, Mutation Warrior 5, Paladin 2, Scaled Fist 2, Sacred Huntsmaster 2) | **40%** | **23%** | **24%** | **100%** | 12% | 51 |

- **A second pick saves him 7 seconds, and he lacks 20.** The Angel needs 19 seconds for him.
- **The axes help more, by their silence:** every hit has a chance of 5%, and with Trick Fate all 8 or 9 throws of a round hit.
- **INT is no advantage with axes.** To hit he needs nothing while Trick Fate runs, and the damage of the DEX version is higher (Weapon Training, mutagen).
- **None of them is ahead of the Liches or the Angel in half of the runs,** so no new character was built.

**Why Fan Azata beats Fan Angel and he does not:** the Azata goes on fighting below 0 HP as long as he sings, so he has a minute. Fan Trickster has 393 HP and one Last Stand, which last 13 to 27 seconds. His strength are critical hits, and the Living Fortress turns 75% of them into normal ones; the Destroyer of Planes of the Azata ignores the armor altogether. **That was only true because the Angel left her lawful crossbow in the pack.** Since 2026-12-27 her rules use it as soon as the Azata is below 0 HP, and she wins such duels too ([results](azata-estoc-fan-azata.md#duels-in-the-round-arena)). So the Azata has no answer to her that he lacks.

### Tried and dropped

| Idea | Result |
|---|---|
| Spell Combat with Shocking Grasp | First hit at 9 seconds instead of 2.4, and the spell met Fan Angel's spell resistance of 42 |
| Dimensional Hop into reach | Slower than walking |
| Trip as control | By the code a natural 20 always succeeds, and somebody on the ground cannot act for at least 3 seconds. But each Trip costs the standard action, which is the whole full attack, and it needs Combat Expertise and Improved Trip. The heavy flail Overthrow trips on the first hit of a full attack without that cost. **It does not matter against the two he has to beat:** Incorporeal Form makes Fan Lich immune to Trip, and Winds of Vengeance makes Fan Angel airborne, which is the same immunity (read on 2026-12-26). Not tried in game |
| Throwing Axe of Silence | Calculated on 2026-12-26: 17 to 27% against the Sorcerer Lich, 4 to 12% against the Wizard Lich, 13 to 32% against the Angel. Better than 0%, still behind. The Sword Saints who are ahead are Legends, and one of them is built: [Fan Axe](legend-axe-thrower-fan-axe.md) ([comparison](legend-archer-fan-legend.md#which-sword-saint-can-beat-the-lich-and-the-angel)). Not tried in game |
| Two-weapon fighting | Estimated at a third more damage. Needs DEX 19 and 3 feats, so a new character. Enough to help against Fan Dragon, not against Fan Lich. Not built |
| Student of War 10 | The one class that ignores immunity to criticals (Deadly Blow). Fortification still stops 75% of them, and it costs Sword Saint 11 to 20 with the fixed 20 on initiative. Not built |

**Not tested:** his rules against monsters, Fan Swarm, a duel in turns.
