# Divination Wizard 20 / Swarm MR10 — the character "Fan Diviner"

**The strongest Swarm is now [Fan Swarm Five](swarm-five-classes.md)** (built on 2026-12-27): by calculation with the full buffs the two are about level, this one ahead in 57% of the runs, but against the other builds he does far better.

It beats the other Swarm character, the [Sword Saint](swarm-sword-saint.md), in every run **of the calculation** ([class comparison](swarm-class-comparison.md)), but scores less over the whole field: 4.6 against 5.7, because it does worse against the Undead Sorcerer, the Angel and the Gold Dragon. It is not the strongest duel build of this repo: both Lich builds, the Gold Dragon and the Angel are ahead of it ([duels](#in-a-duel-by-calculation)). It has been created and tested in game. This page holds everything about the character: the save to load, how to play it, every pick, spell, item and buff of the main and the five clones, and the test fight. All of it was done on 2026-12-22 in Inevitable Excess on Unfair, in real time with pause.

- **Checked in game:** the level-ups, Size 15, five clones with full level-9 spellbooks, 24-hour buffs, Selective sparing the own bodies, and one hard fight won without losing a body.
- **Not checked:** a duel against another player or another Swarm. That ranking is still a calculation.

## Which save to load

**Retired on 2026-12-27, the save is in the Recycle Bin:** [Fan Swarm Five](swarm-five-classes.md) is the better Swarm. The page stays as a record. It was "Fan Diviner READY Tidy Pack" (`Manual_56`): rested, all 24-hour buffs on, Swarm Feast on, all gear, hotkeys 1 to 3 on all six bodies, metamagic rods off.

It was the only save of this character. On 2026-12-25 it replaced `Manual_35`: the starting weapons, four weak scrolls, a potion, a journal and the torches are gone, and everything else is the same (compared in the save files). The six earlier saves had gone to the Recycle Bin on 2026-12-22.

## How to play it

### Before a fight

1. **Save** to a new slot.
2. After a rest only: click **Normal Buffs** once. Everything in it lasts 24 hours. The ready save already has it.
3. Right before contact: click **Quick Buffs** (the clock). It lasts about 2 minutes.
4. **Then** switch the Greater Quicken Metamagic Rod on for clones 1 to 4 (belt group "B" on the action bar). Not earlier: the buffs would use up its 3 charges.
5. Walk in, until **all six bodies are within 50 feet** of the enemy. Against monsters `Ctrl+A` is good enough. **Against a player** send each body to its own place, in a half circle with about 30 feet between neighbors, so that one area does not hit them all ([stances](duel-score-sheet.md#how-a-swarm-stands)).

### In the fight

| Key | Spell | Use |
|---|---|---|
| `1` | Selective **Tsunami** | The main attack. Best on a low Fortitude. No spell resistance |
| `2` | Selective **Meteor Swarm** | Best on a low Reflex; useless against Evasion |
| `3` | Quickened **Dimension Door, Single** | Escape for one body in trouble |

1. **Pause** (Space). Click a portrait, press `1`, then **click the ground beside the enemy**. Clicking the enemy itself does nothing. Then the next portrait.
2. Let 1 to 3 seconds of game time run, pause, look, repeat. With the rod on, a body can cast a second spell in the same round.
3. Selective spares the own bodies, so aim without fear of hitting them. All hotkeys use the Selective versions.
4. **Tsunami pushes enemies away.** Move everybody after them, or Swarm Feast stops hitting. Feast needs no order and no roll, and against high saves it does most of the work.
5. A body under about 150 HP: key `3`. If its swift action is used up, cast the ordinary level-4 Dimension Door instead.
6. Each body heals 20 HP a round by itself.
7. **Against a Last Stand** (another player): stop casting damage once the enemy bodies are at 1 HP, wait out the 12 seconds, and **stagger** the second volley. Do not fire everything when the first Last Stand ends ([why](swarm-class-comparison.md#rerun-with-the-measured-numbers)).

The game runs in slow motion while all effects are on screen (about 1 game second in 10 to 12 real seconds). That is normal.

### After the fight

Save to a new slot. A full fight used 4 to 5 level-9 spells per body, about half. Rest when a body has fewer than 3 left. Each rest outdoors at Threshold adds about 30 Abyssal Corruption; the ready save stands at about 30 and the first penalty comes at 90, so do not rest for nothing.

## Test fight: the Vavakia group

The same four enemies the Sword Saint was tested against, on Unfair, in real time with pause. Read from the combat log.

| | Fan Diviner | Fan (Sword Saint), all buffs |
|---|---:|---:|
| Enemies killed | 4 of 4 | 4 of 4 |
| Bodies lost | 0 | 0 |
| Damage taken | about 630 | 426 |
| Lowest body at the end | Clone 2, 210 of 487 HP | Clone 5, 116 of 408 HP |
| Orders | Many: every spell is placed by hand | Few: one target for everybody |

The enemies went down in this order: Coloxus Dominator, Coloxus Dominator, Kalavakus Marauder, Vavakia.

| Source | Hits | Damage | Average |
|---|---:|---:|---:|
| Tsunami | 45 | 2,209 | 49 |
| Swarm Feast | 38 | 2,057 | 54 |
| Meteor Swarm (rock and fire counted apart) | 12 | 510 | 43 |
| Weapons | 12 | 394 | 33 |

- **Against the Vavakia the spells were weak:** its Fortitude save succeeded 14 of 15 times, so a Tsunami dealt 18 to 34 in most cases, and Evasion took all of every Meteor Swarm. Swarm Feast did 1,320 of the damage to it.
- **Against the others they were strong:** 57 to 89 for each failed save. The Dominators failed about 14 of 19.
- **Order of the reductions:** a Tsunami is halved by the save first, then DR is subtracted: 82 × 0.5 − 15 = 26. The fire of Meteor Swarm is not reduced by DR.
- **Damage taken:** two Devours of 164 each on clone 2, its breath 70 on two bodies, Longspear 146 in total on clone 5. Dimension Door ended the Devours: the third one missed.
- **Fear did nothing**: all six bodies had Greater Heroism.
- All six bodies acted first: initiative 78 to 81 against 22 to 40.
- **Last Stand was never needed**, so its 12 seconds are still not seen on this character.

## The character

| Field | Choice |
|---|---|
| Campaign | Inevitable Excess, Unfair, crusade automode on |
| Race | Dhampir, Vetala-Born |
| Class | Wizard 20, no archetype |
| Scores bought, after race | STR 7, DEX 18, CON 16, INT 19, WIS 8, CHA 7; INT raised at 4, 8, 12, 16 and 20 to 24 |
| Background, alignment, deity | Pickpocket; Neutral Evil; Atheism |
| School | Divination; opposition Enchantment and Necromancy |
| Arcane bond | Hare familiar |
| Skills | 20 ranks each: Knowledge (Arcana), Knowledge (World), Perception, Use Magic Device, Mobility; Stealth 10 |

### Feats

| Level | Feat | Wizard bonus feat |
|---:|---|---|
| 1 | Improved Initiative | Spell Focus: Conjuration |
| 3 | Toughness | — |
| 5 | Dispel Focus | Selective Spell |
| 7 | Greater Dispel Focus | — |
| 9 | Great Fortitude | — |
| 10 | — | Greater Spell Focus: Conjuration |
| 11 | Combat Casting | — |
| 13 | Spell Focus: Abjuration | — |
| 15 | Spell Specialization: Dispel Magic, Greater | Quicken Spell |
| 17 | Lightning Reflexes | — |
| 19 | Iron Will | — |
| 20 | — | Empower Spell |

Two changes from the first paper plan. Spell Specialization only lists spells of a school with Spell Focus, so Abjuration comes first at 13. Extend Spell was dropped: Greater Enduring Spells already gives 24 hours. The game asks for the specialized spell again at every level from 15 on; keep Dispel Magic, Greater.

### Mythic

| MR | Pick |
|---:|---|
| 1 | First Ascension: Bit of Fun; Last Stand |
| 2 | Improved Initiative (Mythic) |
| 3 | Trickster as the base path; Inspirational Leader |
| 4 | Spell Focus (Mythic): Conjuration |
| 5 | Favorite Metamagic: Selective |
| 6 | Expanded Arsenal: Evocation |
| 7 | Ascendant Element: Fire |
| 8 | **Swarm That Walks**; Toughness (Mythic) |
| 9 | Enduring Spells |
| 10 | Extra Mythic Ability: Greater Enduring Spells |

The Trickster picks between MR3 and MR7 are lost at MR8 and do not matter (tricks taken: Persuasion 1; Athletics 1, 2, 3; Knowledge (Arcana) 1, 2; Knowledge (World) 1; Lore (Nature) 1; spells: the first in each list).

### Spells learned

| Spell level | Spells |
|---:|---|
| 1 | True Strike, Expeditious Retreat, Grease, Mage Armor, Magic Missile, Protection from Alignment, Shield, Enlarge Person, Reduce Person |
| 2 | See Invisibility, Mirror Image, Invisibility, Resist Energy |
| 3 | Haste, Protection From Energy, Dispel Magic, Displacement |
| 4 | Protection from Energy, Communal; Stoneskin; Dimension Door; Invisibility, Greater |
| 5 | Stoneskin, Communal; Life Bubble; Echolocation; Break Enchantment |
| 6 | True Seeing; Dispel Magic, Greater; Chain Lightning; Cold Ice Strike |
| 7 | True Seeing, Communal; Legendary Proportions; Walk through Space; Caustic Eruption |
| 8 | Mind Blank; Protection from Spells; Angelic Aspect, Greater; Rift of Ruin |
| 9 | Foresight, Tsunami (level 17); Fiery Body, Meteor Swarm (18); Clashing Rocks; Mind Blank, Communal (19); Icy Prison, Mass; Winds of Vengeance (20) |

### From level 20 to the ready state

1. Finish all level-ups **before** the opening dialog, with Swarm taken at MR8. The sheet then shows HP 272, initiative +36, INT 28 and Swarm Size 0.
2. Walk up the corridor and take the branch to the left at the top. Answer "Who is that speaking?", then "Fine. Let's meet at the entrance to Threshold." The Swarm jumps to 12,100, Size 15: INT 43, HP 347.
3. Cast Swarm Clone **once**: five clones, each with HP 347 and SR 40.
4. Equip all six bodies, make the Selective and Quickened versions in **each** spellbook and memorize them. Clones copy levels, feats, mythic picks and known spells, but not items, buffs, prepared slots or metamagic versions.
5. Leave through the Threshold exit to the outdoor area. On arrival the party gets Accord of Balance: +2 to all scores and +20 HP. Valmallos: answers 2, 4, 5.
6. Camp on the sand north-west of the white tent. The **first** rest is a dream of Deskari (answers 4, Continue, 1, Close) and restores nothing; the second one fills all spells.
7. Rods off, Normal Buffs, Swarm Feast on for all six, save.

## The six bodies

### Numbers with all 24-hour buffs

| | Main | Clone 1 | Clone 2 | Clone 3 | Clone 4 | Clone 5 |
|---|---:|---:|---:|---:|---:|---:|
| HP | 487 | 487 | 487 | 467 | 467 | 467 |
| AC / touch / flat-footed | 54 / 36 / 28 | 76 / 58 / 28 | 79 / 61 / 37 | 76 / 58 / 34 | 73 / 56 / 31 | 83 / 66 / 35 |
| Fortitude / Reflex / Will | 29 / 39 / 38 | 29 / 39 / 38 | 28 / 38 / 37 | 25 / 36 / 35 | 27 / 39 / 39 | 22 / 32 / 28 |
| Initiative, die fixed at 20 | 78 | 78 | 78 | 78 | 81 | 81 |
| Tsunami DC in the fight | 49 | 51 | 48 | 48 | 43 | 43 |
| Meteor Swarm DC in the fight | 50 | 50 | not cast | 47 | 44 | not cast |

The main has INT 61, clone 1 INT 53, clone 4 INT 51. Main and clone 1 also have 20 temporary HP from Gloves of Enduring Wizard after a spell of level 7 or higher, clone 4 has 11. Every body: SR 40; immune to fire, acid, cold, electricity and negative energy; the sheet lists DR 20/—, DR 10/adamantine and DR 10/evil. The source of the DR 20/— was not found in the files.

### Gear

All added with ToyBox, within [the counts of one playthrough](item-availability.md). The only empty slot is the off-hand.

| Slot | Main | Clone 1 | Clone 2 | Clone 3 | Clone 4 | Clone 5 |
|---|---|---|---|---|---|---|
| Weapon | Sin Mage's Staff | Quarterstaff of the War Mage | Quarterstaff of the War Mage | Dagger of the Betrayer | Firestarter | Firestarter |
| Head | Draven's Hat | Flawless Headband of Mental Perfection +8 | Flawless Headband of Mental Perfection +8 | Flawless Headband of Mental Perfection +8 | Headband of Vast Intelligence +6 | Headband of Vast Intelligence +6 |
| Glasses | Razmir's Mask | Goggles of Pure Sight | Goggles of Pure Sight | Eyes of the Dragon | Goggles of Ferocious Pact | Goggles of Piercing Gaze |
| Shoulders | Flawless Cloak of Resistance +7 | Flawless Cloak of Resistance +7 | Flawless Cloak of Resistance +7 | Cloak of Resistance +6 | Cloak of Resistance +6 | Cloak of Resistance +5 |
| Neck | Wind Breath | Heartstone of the Night Hag Queen | Amulet of Quick Draw | Amulet of Quick Draw | Amulet of Quick Draw | Amulet of Natural Armor +6 |
| Armor | Haramaki of Divine Guidance | Haramaki of Divine Guidance | Impending Eclipse | Arrow Catcher | Arrow Catcher | Haramaki +5 |
| Shirt | Cloth of Heavy Fortification | Robe of Determination | Robe of Determination | Robe of Determination | Robe of Magma | Robe of the Overmind |
| Belt | Flawless Belt of Physical Perfection +8 | Flawless Belt of Physical Perfection +8 | Flawless Belt of Physical Perfection +8 | Belt of Physical Perfection +6 | Belt of Physical Perfection +6 | Belt of Physical Perfection +6 |
| Wrists | Bracers of Armor +8 | Bracers of Armor +8 | Bracers of Armor +8 | Bracers of Armor +8 | Bracers of Armor +8 | Bracers of Armor +8 |
| Gloves | Gloves of Enduring Wizard | Gloves of Enduring Wizard | Embroidered Gloves | Star Embroidered Gloves | Star Embroidered Gloves | Hammer Fists |
| Ring 1 | Ring of Evasion | Ring of Guiding Star | Caster's Dream | Ring of Pyromania | Ring of Pyromania | Ring of Guiding Star |
| Ring 2 | Caster's Dream | Ring of Evasion | Ring of Protection +6 | Ring of Protection +6 | Ring of Protection +6 | Ring of Protection +6 |
| Boots | Boots of Perfect Grounding | Boots of Freest Rein | Boots of Freest Rein | Ronneck's Sacrifice | Boots of the Battle Herald | Boots of Free Rein |
| Quick slot | Grandmaster's Rod | Greater Quicken Metamagic Rod | Greater Quicken Metamagic Rod | Greater Quicken Metamagic Rod | Greater Quicken Metamagic Rod | Grandmaster's Rod |

Stash in the ready save: 221 Diamond Dust, 54 Dinosaur Bone (Legendary Proportions uses 1 per cast, so one set of buffs costs 6), 10 Potions of Heroism, Greater.

What the important items do: Quarterstaff of the War Mage and Dagger of the Betrayer +2 DC; Robe of Determination +2 DC on Fortitude spells; Heartstone of the Night Hag Queen +3 DC; Caster's Dream one more level-8 and level-9 slot; Amulet of Quick Draw, Firestarter and Ring of Guiding Star +4 initiative each; Razmir's Mask one free spell a round, +8 to mental scores and Spell Turning. The Grandmaster's Rods (Empower and Maximize) were not used in the test fight.

### Prepared spells

"Sel." is the Selective version. Checked against the save file of 2026-12-22; the gear table too.

**One slip to fix at the next rest:** the main's third Meteor Swarm is the ordinary version, which also hits the own bodies. Key `2` is bound to the Selective one, so the hotkeys are safe. Do not cast the ordinary one from the spellbook near the clones; replace it with a Selective Meteor Swarm before the next rest.

**Free slots:** every body still has some empty slots on levels 1 to 8, for example five or six on level 6. The plan needs nothing there; more Dispel Magic, Greater is the obvious use against a buffed player.

| Level | Main | Clones 1 to 3 | Clones 4 and 5 |
|---:|---|---|---|
| 9 | Foresight, Sel. Tsunami ×6, Sel. Meteor Swarm ×2, **ordinary Meteor Swarm ×1**, Fiery Body | Foresight, Sel. Tsunami ×5 (clone 2 ×6), Sel. Meteor Swarm ×2, Fiery Body | Foresight, Sel. Tsunami ×4, Sel. Meteor Swarm ×2, Fiery Body |
| 8 | Quickened Dimension Door ×4; Mind Blank; Angelic Aspect, Greater ×2; Protection from Spells; Rift of Ruin ×2 | Quickened Dimension Door ×3 (clone 2 ×4); Mind Blank; Angelic Aspect, Greater; Protection from Spells; Rift of Ruin ×2 | Quickened Dimension Door ×3; Mind Blank; Angelic Aspect, Greater; Protection from Spells; Rift of Ruin |
| 7 | True Seeing, Communal; Legendary Proportions; Walk through Space; Caustic Eruption ×2 | Legendary Proportions; Walk through Space; Caustic Eruption ×2 (clone 3 also True Seeing, Communal) | Legendary Proportions; Walk through Space; Caustic Eruption ×2 |
| 6 | Dispel Magic, Greater ×4 | Dispel Magic, Greater ×4 | Dispel Magic, Greater ×4 (clone 5 also Cold Ice Strike) |
| 5 | Stoneskin, Communal; Life Bubble; Echolocation; Break Enchantment ×2 | Echolocation; Break Enchantment | Echolocation; Break Enchantment |
| 4 | Protection from Energy, Communal ×4 (cold, acid, electricity, sonic); Dimension Door ×2; Invisibility, Greater | Dimension Door ×2; Invisibility, Greater | Dimension Door ×2; Invisibility, Greater |
| 3 | Displacement; Haste ×2 | Displacement; Haste | Displacement; Haste |
| 2 | Mirror Image ×2 | Mirror Image ×2 | Mirror Image ×2 |
| 1 | Shield; Expeditious Retreat | Shield; Expeditious Retreat | Shield; Expeditious Retreat |

## Buff groups in Buff It 2 The Limit

| Button | When | Holds |
|---|---|---|
| **Normal** | Once after a rest, 24 hours | Shield; Expeditious Retreat; Mirror Image; Protection from Energy, Communal (acid, cold, electricity, sonic); Stoneskin, Communal; Life Bubble; Echolocation; Legendary Proportions; True Seeing, Communal; Angelic Aspect, Greater; Protection from Spells; Mind Blank; Fiery Body; Foresight |
| **Quick** (clock) | Right before a fight, about 2 minutes | Haste; Displacement; Heroism, Greater (potion; clone 4 has it from its boots); Walk through Space |
| **Important** | Not used, empty | — |

- "Applied 73/78" is the full result: the 5 missing ones are Life Bubble, counted per person although one cast covers everybody.
- Angelic Aspect, Greater already gives immunity to acid, cold and electricity, so those three Protection spells are only a reserve in case it is dispelled.
- While the main wears Razmir's Mask the log says "Fan Diviner reflects ... back to Fan Diviner" for his own buffs. They still land.

## In a duel, by calculation

Seconds from the [kill clock](duel-score-sheet.md#the-divination-wizard-swarm); none of this was played.

| Opponent | It needs | The opponent needs | Verdict |
|---|---:|---:|---|
| [Divination Wizard / Lich](lich-divination-wizard.md) | 60 s | 30 s | Likely loss |
| [Undead Sorcerer / Lich](undead-sorcerer-lich.md) | 158 s | 25 s | Clear loss |
| [Angel Oracle](angel-oracle.md) | never | 23 s | Clear loss |
| [Gold Dragon Oracle](gold-dragon-wizard.md) | 168 s | 30 s | Clear loss: the dragon is ahead in every run, without her return from death in 97% |
| [Undying Azata](azata-paladin.md) | 24 s | 450 s | Clear win with a lawful weapon |
| [Aeon Wizard](aeon-divination-wizard.md) | 15 s | 47 s | Clear win |
| [Trickster Sword Saint](trickster-sword-saint.md) | 15 s | 64 s | Clear win |
| [Swarm Sword Saint](swarm-sword-saint.md) | 18 s | 45 s | Clear win |

- **Give the main a lawful weapon** in the second weapon set, for example the Axiomatic Bleed Heavy Crossbow +5: True Strike and 1 shot kill an Azata who is far below 0 HP. The character in the save has none, and then she is ahead in 57% of the runs ([copies](item-availability.md#items-of-the-lich-angel-azata-and-gold-dragon-builds-2026-12-22)).
- **Against a Lich,** one Feast of Blood hits every body within 20 feet for about 684, and Deadly Magic stops their spells for 1 to 3 rounds. Keep the bodies about 30 feet apart, and use every spell on him while they can still cast. Tsunami also knocks him down if he has neither Boots of Outbreak nor Freedom of Movement: then it beats the Wizard in 92% of the runs.
- **Against the [Undead Sorcerer / Lich](undead-sorcerer-lich.md)** Tsunami does nothing at all, because he is incorporeal, and Meteor Swarm only half of its fire. **Sunburst** (level 8, not learned in the save) would do 87 divine damage to him, 225 with the Grandmaster's Rod. With 5 of them on every body, and if his silence fails too, he is still ahead in 97% of the runs.
- **Against the Gold Dragon** the saves are the problem: 66 / 61 / 57, so Tsunami and Meteor Swarm deal half, and Dragon Pride and the [Living Fortress](duel-score-sheet.md#living-fortress) take most of the rest. When she falls, she comes back once.

## Still open

| Question | Why it matters |
|---|---|
| Does Last Stand hold for 12 seconds on these clones? | The duel plan counts on it |
| How does it do against another Swarm or a player? | The ranking is a calculation |
| Can the opponent's Fortitude be too high? | In the test Fortitude +44 against DC 43 to 51 made Tsunami weak. The other Swarm's bodies have +28 to +38 |
