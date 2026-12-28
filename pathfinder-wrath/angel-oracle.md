# Oracle 20 / Angel MR10 — solo duel build

**In the game she is [Fan Angel](angel-oracle-fan-angel.md), place 7 of 13 with 4.0** ([ranking from duels in the game](duel-score-sheet.md#ranking-of-all-builds)). In the older [calculated ranking](duel-score-sheet.md#calculated-ranking-until-2026-12-27) she has place 10 with 6.4; before [Fan Swarm Five](swarm-five-classes.md) came into that field she was third of eight with 6.8, behind the [Gold Dragon](gold-dragon-wizard.md), who is the same kind of Oracle on another path, and the [Undead Sorcerer / Lich](undead-sorcerer-lich.md). Of the other [eleven Angels](#all-angels-compared) calculated on 2026-12-24 none is clearly better. She acts before him, hits an undead for up to 936 without a save, kills the living with words that do not ask for their HP, and comes back once after her death. **She loses to the Undead Sorcerer:** in 20 [duels played in the game](duel-score-sheet.md#the-duel-in-the-game) he won 19 of 20, she won 1, although the calculation has her ahead in 64% of the runs. With the [Wizard Lich](lich-divination-wizard.md) (31%) it is close, and the Gold Dragon is the likely winner against her (92%). She beats everybody else.

**Built and tested in game on 2026-12-24** as the character [Fan Angel](angel-oracle-fan-angel.md): the save, automatic play, real numbers and test results are on that page. The numbers held, the words kill. The test also showed in which order the lives of both sides are used, and a way not to waste her Phoenix Gift ([what changed](#what-the-test-changed)).

**She is an Aasimar of human height,** because the owner does not want a small character. The first version of this page was a Halfling with 2 more initiative and the same score ([race](#race)).

**Changed on 2026-12-25:** the field's Gold Dragon is an Oracle now, no longer a Wizard ([why](duel-score-sheet.md#what-moved-from-the-first-version)). That cost the Angel a quarter of a point and the second place. The Oracle was then [built in the game](gold-dragon-oracle-fan-dragon.md), and her measured numbers cost the Angel another quarter: 6.8 instead of 7.1. The Angel's own numbers are the same.

**She does not take the first place.** Deadly Magic silences her, and nothing she can prepare before the fight prevents that ([answers to the Lich](#answers-to-the-lich)). One other Angel beats both Liches, in 98% and 97% of the runs: the [undead Angel](#the-undead-angel). But the undead one loses to both Gold Dragons and mostly to the Azata.

Everything is judged in real time with pause ([duel rules](duel-rules-and-mechanics.md)). The build is one natural progression from level 1 to 20: no class dips, no retraining, no mods. Rules and items were read from the game files and the game code, the character was tested against monsters, and the seconds of the duels are calculated: no duel has been played. What is still open is [listed at the end](#limits-and-open-questions).

## At a glance

| | |
|---|---|
| Class | Oracle 20, **Enlightened Philosopher** archetype, **Battle** mystery, Powerless Prophecy curse |
| Mythic | Angel at MR3, merged into the Oracle spellbook |
| Race and alignment | Aasimar, Musetouched heritage; Lawful Good |
| Key numbers with the listed gear | HP 343 (363 with the favored class); initiative best of three d20 + 44; saves 50 / 52 / 53, 6 more against evil; AC 53, 56 against melee, 62 against evil melee; caster level 30; DC of the Words 42, 44 with the Robe of Runes. [Read in game](angel-oracle-fan-angel.md#numbers), less the Accord of Balance |
| Damage | Storm of Justice, no save. With a Grandmaster's Rod 936 to an undead, 519 to an evil and 414 to any other enemy as the free cast; 788, 420 and 315 as the standard cast |
| Opening plan | Phoenix Gift, Sun Form and the other buffs, [save and load](#before-contact), then a free, a swift and a standard spell in the first pause |
| Main weakness | Deadly Magic: a silenced Angel has her potions and her legs, nothing else |

## Why she wins duels

- **She acts early.** The Battle mystery's War Sight rolls three dice for initiative and keeps the best, and gear and feats add 44 ([sum](#initiative)). She is always before the Undead Sorcerer and the Azata. The Trickster, 67 since 2026-12-26, is before her.
- **Storm of Justice allows no save and no spell resistance.** Level 8, 30 feet around a point, long range, one die per caster level without a cap: d10 to undead, d8 to other evil creatures, d6 to the rest. The Sword of Heaven adds 2 maximized dice, and its upgrade **Abolish Undeath** adds half of the whole hit against undead.
- **Words kill whatever the HP.** Holy Word reaches every creature that is not good, Blasphemy every creature that is not evil, 40 feet around her. A level-20 character who fails the Will save against caster level 30 dies. The spells have no death descriptor, so being undead or having Death Ward does not help. They are bursts around the caster: Razmir's Mask does not turn them back, and Magic Nullification does not stop them.
- **Five lives.** Phoenix Gift, which heals her to full instead of letting her fall; Last Stand (12 seconds at 1 HP or more); 2 renewals of Phoenix Gift as the free spell; and the **Final Revelation** of the Enlightened Philosopher: once a day she comes back with full HP, 6 seconds after her death, and can act 6 seconds later. The score counts this return by the owner's decision ([duel rules](duel-rules-and-mechanics.md#duel-rules)); in the game itself a fight she fights alone is lost 3 seconds after she falls ([seen in game](angel-oracle-fan-angel.md#what-did-not-work-as-calculated)).
- **Saves of about 50.** Charisma counts twice on every save: once through the Final Revelation, once through Bestow Grace of the Champion.
- **Little gets through in full.** In Sun Form she is incorporeal: no critical hits, no trips, half damage from weapons and from most energy. The [Living Fortress](duel-score-sheet.md#living-fortress) takes another 25% off every kind of damage, and divine spells do not fail in it. A Feast of Blood is unholy: against it only the armor and the 10 resistance of Solar Winds help.

## Character creation

| Field | Choice |
|---|---|
| Race | Aasimar, heritage **Musetouched (Azata-Blooded)**: +2 DEX, +2 CHA, no penalty; Glitterdust once a day; acid, cold and electricity resistance 5 ([other races](#race)) |
| Class | Oracle at every level, archetype **Enlightened Philosopher** |
| Mystery | **Battle** |
| Curse | **Powerless Prophecy**: +4 initiative from level 5, +4 on saves and AC in the first round from level 15 |
| Cure or inflict | Cure spells |
| Background | Pickpocket: +2 initiative |
| Alignment and deity | Lawful Good (Bestow Grace of the Champion works only on a Lawful Good target), any deity that allows it |
| Ability increases | CHA at levels 4, 8, 12, 16 and 20 |

The curse leaves her staggered in the first round. By the code that stops only full-round casts and full attacks; a free, a swift and a plain standard cast go through. In real time it costs this build nothing.

**The archetype gives** Mental Acuity (+1 INT at levels 7, 10, 13, 16 and 19) in place of the revelation of level 7, and its own Final Revelation at level 20. Revelations come at levels 1, 3, 11, 15 and 19.

### 25-point buy

| Ability | Bought | After race | Cost |
|---|---:|---:|---:|
| STR | 7 | 7 | −4 |
| DEX | 16 | **18** | 10 |
| CON | 16 | **16** | 10 |
| INT | 7 | 7 | −4 |
| WIS | 10 | 10 | 0 |
| CHA | 17 | **19** | 13 |

Total cost 25. All five increases go to **CHA**: 24 at level 20, 32 with the mask (in Inevitable Excess the Accord of Balance adds 2 to every ability). Charisma gives her spells, save DCs, saves twice, and AC in Sun Form. With the belt DEX is 26 and CON 24.

Skills: no duel depends on one. Mental Acuity raises INT, and the points come after the fact: Perception, Persuasion and Use Magic Device 20 each, Mobility 10.

### Race

What this build needs from a race is +2 DEX and +2 CHA. Changed from Halfling to Aasimar on 2026-12-24, because the owner finds a Halfling too short. No verdict against the Gold Dragon, the Swarm or the weaker builds depends on it, and the two Liches stay close with every race but one.

| Race | What changes | Score |
|---|---|---:|
| **Aasimar, Musetouched** | This page | **7.5** calculated, 7.1 after the duels in the game |
| Halfling, Hasty | +2 initiative, +1 on AC and on every save, −2 STR; a small character | 7.5 |
| Kitsune; Tiefling, Spitespawn or Beastbrood; Half-Elf, Kindred-Raised with the free +2 in DEX | Medium size and the same +2 DEX and +2 CHA. The Kitsune loses 2 STR, the Spitespawn 2 INT, the Beastbrood 2 WIS and with it 1 on Will | 7.5, with the same inputs, not calculated on their own |
| Aasimar, Idyllkin | +2 CON instead of DEX: 20 HP more, 1 initiative less | 7.1, on the line to 7.5 |

**Not a Dhampir,** although it has the same +2 DEX and +2 CHA: positive energy harms one, so Heal and the potions would hurt her.

### Initiative

Best of three d20 + 44: Improved Initiative 4, Improved Initiative (Mythic) 10, Inspirational Leader 6, DEX 26 +8, Ring of Guiding Star 4, Wind Master Helmet 4, Powerless Prophecy 4, Pickpocket 2, Eaglesoul 2. With the estoc **Night Flash** in hand it is 49. One [swap](#equipment) adds 4 more.

| Opponent | Initiative | She acts first |
|---|---:|---|
| [Undead Sorcerer / Lich](undead-sorcerer-lich.md), [Azata](azata-paladin.md) | d20 + 24, d20 + 4 | Always |
| [Trickster](trickster-sword-saint.md) | 67 with two Rings of Guiding Star | 0%: her best is 64, 69 with Night Flash |
| [Wizard Lich](lich-divination-wizard.md) | 67 | 33% with Night Flash in hand, never without it |
| [Gold Dragon](gold-dragon-wizard.md) | Best of three d20 + 44, the same as hers | 50% |
| [Aeon](aeon-divination-wizard.md), [Swarm Sword Saint](swarm-sword-saint.md), [Diviner Swarm](swarm-diviner.md) | 65, 76, 78 | Never |

Only the order counts, not the margin ([start of the fight](duel-rules-and-mechanics.md#start-of-the-fight)).

## Level by level

Spells in bold are used in a duel. The rest are free picks for the campaign. Level 2 brings nothing to choose.

| Level | Feat | Class | New spells known |
|---:|---|---|---|
| 1 | **Improved Initiative** | Revelation **War Sight** (two dice); curse; Skill Focus (Knowledge (World)) | Shield of Faith, Bless |
| 3 | **Toughness** | Revelation **Skill at Arms**: martial weapons and heavy armor | Divine Favor |
| 4 | — | CHA | Eagle's Splendor |
| 5 | **Spell Focus (Evocation)** | Curse: +4 initiative | Remove Fear; Restoration, Lesser |
| 6 | — | — | Magical Vestment |
| 7 | **Greater Spell Focus (Evocation)** | War Sight: Uncanny Dodge; Mental Acuity | Protection from Alignment; Blessing of Luck and Resolve; Dispel Magic |
| 8 | — | CHA | **Freedom of Movement** |
| 9 | **Bolster Spell** | — | **Effortless Armor**; Prayer; **Death Ward** |
| 10 | — | Mental Acuity; curse: Improved Uncanny Dodge | Burst of Glory |
| 11 | **Persistent Spell** | War Sight: **third die**; revelation Iron Skin | Resist Energy; Protection From Energy; **Divine Power**; Breath of Life |
| 12 | — | CHA | **Heal** |
| 13 | **Empower Spell** | Mental Acuity | Restoration; Angelic Aspect; **Eaglesoul** |
| 14 | — | — | **Holy Word** |
| 15 | **Exotic Weapon Proficiency (Estoc)** | Revelation Battlefield Clarity; curse: +4 on saves and AC in the first round | Cleanse; Dispel Magic, Greater; **Bestow Grace of the Champion** |
| 16 | — | CHA; Mental Acuity | Angelic Aspect, Greater |
| 17 | **Spell Focus (Conjuration)** | — | **Blasphemy**; Holy Aura |
| 18 | — | — | Heal, Mass |
| 19 | **Spell Specialization: Storm of Justice** | Mental Acuity; revelation Combat Healer | Fire Storm; Winds of Vengeance |
| 20 | — | CHA; **Final Revelation** | Overwhelming Presence |

- **Without picking them** she also knows every Angel spell as soon as she can cast its level (Aegis of the Faithful, Storm of Justice, Sun Form, Phoenix Gift and the others), the cure spells, and the spells of the Battle mystery: Enlarge Person, Owl's Wisdom, Remove Blindness, Confusion, **True Seeing**, Owl's Wisdom, Mass, True Seeing, Communal, Mind Blank and Mind Blank, Communal.
- **Bolster Spell** adds 2 damage a die and costs no spell level with its Favorite Metamagic, **Empower Spell** costs 1 with its favorite, **Persistent Spell** costs 2: a Persistent Word is a level-9 spell.
- **Spell Specialization** adds 2 caster levels to Storm of Justice. The game offers only spells of a school with Spell Focus, so Spell Focus (Conjuration) comes first. **It lists Storm of Justice only after the merge at MR3** (seen in game), so take MR1 to MR3 before level 19. Level 20 asks again: keep it.
- **Exotic Weapon Proficiency (Estoc)** is for Night Flash and the Destroyer of Planes.
- Iron Skin (damage reduction 10/adamantine) adds nothing to the armor's own 10/—, and the last two revelations play no part in a duel.

## Mythic progression

At MR3 choose **Angel** and merge the Oracle and Angel spellbooks. From then on the caster level is Oracle level + mythic rank, 30 at the end. The merge gives level-10 slots from caster level 28.

| MR | Mythic ability or feat | Angel path |
|---:|---|---|
| 1 | **Last Stand** | First Ascension: free, not in the numbers (Fan Angel took Close to the Heavens) |
| 2 | **Improved Initiative (Mythic)** | — |
| 3 | **Inspirational Leader**: +6 initiative and concentration at MR10 | Merged spellbook; Angelic Halo: +6 on AC and saves against evil at MR10; Sword of Heaven |
| 4 | **Toughness (Mythic)** | Sword: **Grand Blessing** (its extra dice count as maximized) |
| 5 | **Favorite Metamagic: Bolstered** | Halo: **Piercing Rays** (−2 on enemy saves, read in the combat log; −6 spell resistance) |
| 6 | **Spell Focus (Mythic): Evocation** | Sword: **Abolish Undeath** |
| 7 | **Favorite Metamagic: Empower** | Halo's Holy Aura: −2 on enemy AC, attacks and saves, for her +4 deflection on AC and immunity to mind-affecting effects; Halo: **Solar Winds** (resistances) |
| 8 | **School Mastery: Conjuration** (+1 caster level for Storm of Justice) | Greater sword: **Speed of Light** (every spell of level 7 or lower is quickened: Words and Heal become swift actions without a rod) |
| 9 | **Rupture Restraints**: ends fear, stun, paralysis, confusion and the like by itself, 3 times a day | Halo: Flame of Life |
| 10 | **Mythic Resolve** (10 HP, +1 on saves) | Greater sword: **Everlasting Flame** (the Sword of Heaven lasts 10 minutes instead of 1) |

The two Favorite Metamagic picks need their ordinary feats first, Bolster Spell (level 9) and Empower Spell (level 13). In Inevitable Excess, where the ranks can be taken at any time: levels 1 to 18, MR1 to MR3, levels 19 and 20, MR4 to MR10. The merged book also teaches further spells at each rank by itself ([list](angel-oracle-fan-angel.md#picks)); **Spell Resistance** (42 for 30 minutes) and **Dictum** are the useful ones.

## Slots in a duel

| Level | Slots | Before the fight | In the fight |
|---:|---:|---|---|
| 10 | 3 | **Phoenix Gift** | 2 renewals of it |
| 9 | 7 | **Sun Form** | 6, and 1 more with each use of the Robe of Runes: Persistent Holy Word or Blasphemy, or Storm of Justice, Bolstered and Empowered |
| 8 | 7 | — | **Storm of Justice**, Bolstered, or plain as the standard cast |
| 7 | 8 | **Bestow Grace of the Champion** | 7 Holy Word or Blasphemy |
| 6 | 8 | **Eaglesoul**, **Aegis of the Faithful** | 6 **Heal**, 151 HP each |
| 5 | 8 | **True Seeing**, **Spell Resistance** | — |
| 4 | 8 | **Death Ward** | Divine Power, before the shot at an Azata |
| 1–3 | 9 each | Effortless Armor | — |

**Never put a metamagic feat on a standard cast.** For an Oracle it would take 6 seconds instead of 2. The mask's free cast, a quickened cast and the rods do not have this problem.

## Equipment

Every item is within the copies one playthrough gives ([item availability](item-availability.md#items-of-the-lich-angel-azata-and-gold-dragon-builds-2026-12-22)). "0 / 1" means none in the main campaign and 1 with Inevitable Excess.

| Slot | Item | Copies | What it gives this build |
|---|---|---:|---|
| Glasses | **Razmir's Mask** | 1 | +8 CHA, INT and WIS; the first spell every 6 seconds is free; [Spell Turning](duel-rules-and-mechanics.md#razmirs-mask-and-spell-turning) |
| Head | **Wind Master Helmet** | 1 | +4 initiative. A mental headband would add nothing beside the mask |
| Neck | **Heartstone of the Night Hag Queen** | 1 | +3 DC on all spells, +7 natural armor, spell resistance 38 |
| Cloak | **Cape of Morta** | 1 | +6 on saves, +1 DC, damage reduction 5/— |
| Armor | **Living Fortress** | 1 | 25% less damage of every kind, damage reduction 10/—, heavy fortification |
| Body | **Robe of Runes** | 1 | Twice a day, as a free action: 1 spent slot of any level back, and +2 on all spell DCs for 2 rounds |
| Wrists | **Scorching Bracers** | 1 | +2 DC on Evocation spells, the Words among them |
| Gloves | Embroidered Gloves | 1 | +3 luck on AC and saves |
| Belt | Flawless Belt of Physical Perfection +8 | 0 / 1 | DEX for initiative, CON for HP, STR to carry the armor |
| Boots | **Boots of Outbreak** | 1 / 2 | +20 feet speed; immunity to prone, against the Lich's Domain of the Hungry Flesh |
| Rings | **Ring of Guiding Star**, Ring of Evasion | 1 / 2, 2 | +4 initiative; Evasion |
| Weapon set 1 | **Night Flash** (estoc) | 1 | +5 initiative. In hand at the start against the Wizard Lich |
| Weapon set 2 | **Destroyer of Planes** (estoc) and **Dagger of the Betrayer** | 1 / 2, 1 | +2 DC on Evocation spells and +2 DC on all spells. In hand at the start against everybody else |
| Weapon set 3 | Axiomatic Bleed Heavy Crossbow +5 | 1 | The lawful weapon against an Azata |
| Quick slots | 2 **Grandmaster's Rods**, 2 **Greater Quicken** rods, 6 Potions of Heal | 1 / 2, 3 / 4, 6 or more | 6 casts empowered and maximized that ignore spell immunity; 6 quickened spells; 110 HP a potion |
| Before the fight | Potion of Heroism, Greater | 10 or more | +4 on saves and attacks, immunity to fear, 11 temporary HP |

**One swap is a matter of taste: Wind Breath (1 copy) or an Amulet of Quick Draw (3 copies) in place of the Heartstone.** It gives 4 initiative and costs 3 DC and 7 AC. Against the Wizard Lich she is then ahead in 52% instead of 31%, against the Gold Dragon in 5% instead of 8%; no verdict changes (`wind-breath` in the calculation). The Heartstone is the pick for an unknown opponent.

Two others were calculated and rejected. The Bound of Possibility, whose Angel form gives the Sword of Heaven 4 extra dice instead of 2, changes little against either Lich and costs saves and DC against the Gold Dragon. The Sin Mage's Staff gives 3 caster levels but takes the hands of the two DC weapons, and the Storm already does enough damage.

**The armor is heavy.** Full plate weighs 50 pounds, a heavy load for STR 7. With the belt and Eaglesoul her STR is 19, and the whole kit is a light load again (by the game's formula). In the campaign wear light armor until the belt is there.

## Numbers

| Value | Sum |
|---|---|
| HP 343 | 103 (d8) + 140 (CON 24) + 20 Toughness + 20 Toughness (Mythic) + 50 mythic + 10 Mythic Resolve; 11 temporary HP from the potion on top. The favored class is not counted, as in the other builds of the [kill clock](duel-score-sheet.md#kill-clock) |
| Fortitude 50 / Reflex 52 / Will 53 | Base 6 / 6 / 12, abilities 7 / 8 / 4, CHA twice 22, Cape of Morta 7, Heroism, Greater 4, gloves 3, Mythic Resolve 1, on Reflex Haste 1. The halo adds 6 against evil, the curse 4 in the first round |
| AC 53 | 10 + 14 armor + 1 DEX + 7 natural + 4 Shield (Aegis) + 11 CHA as deflection (Sun Form) + 3 gloves + 2 Eaglesoul + 1 Haste (Speed of Light). The wings add 3 against melee, the halo 6 against evil |
| DC of the Words 42 | 10 + 7 spell level + 11 CHA + 4 Spell Focus line with its mythic version + 3 Heartstone + 1 cape + 2 bracers + 2 estoc + 2 dagger. 44 for 2 rounds after a use of the Robe of Runes. The halo takes 4 off the enemy's saves on top |
| Caster level 30 | 20 + MR10; Storm of Justice rolls 33 dice (School Mastery 1, Spell Specialization 2) |
| Concentration | d20 + 47. A hit of 100 during a standard cast asks for 68, so big hits stop it |

| Storm of Justice, damage without a save | Undead | Evil | Others | Slot |
|---|---:|---:|---:|---:|
| Free cast, Bolstered, **Grandmaster's Rod** | **936** | 519 | 414 | 8 |
| Standard cast, plain, **Grandmaster's Rod** | **788** | 420 | 315 | 8 |
| Free or quickened, Bolstered and Empowered | 602 | 346 | 290 | 9 |
| Free or quickened, Bolstered | 401 | 231 | 194 | 8 |
| Standard cast, plain | 302 | 165 | 128 | 8 |

Those without the rod are averages. Seen in game: 936 to an undead, 414 to a human, and more than the table to evil outsiders (624 as the free cast).

How often a Word kills an opponent who stands within 40 feet (calculated):

| Opponent | Word | Will save | Plain, DC 42 | Persistent, DC 42 | Persistent, DC 44 |
|---|---|---|---:|---:|---:|
| Aeon | Either | 26 | 95% | 100% | 100% |
| Trickster | Either | 24; every save made while Trick Fate runs | 95%, 0% | 100%, 0% | 100%, 0% |
| Gold Dragon | **Blasphemy** (she is good) | 53, and 41 after her return from death | 5%, 25% | 10%, 44% | 10%, 58% |
| Undead Gold Dragon | **Holy Word** (he is evil) | 37, and 47 after his first storm | 45%, 5% | 70%, 10% | 80%, 10% |
| Wizard Lich | Holy Word | 28, rolled twice | 81% | 96% | 99% |
| Undead Sorcerer | Holy Word | 33, rolled twice | 42% | 67% | 81% |
| Azata | **Blasphemy** | 38, rolled twice | 16% | 29% | 44% |
| Swarm Sword Saint, each body | Holy Word | 43 | 15% | 28% | 44% |

Last Stand stops the first kill like any other death, so a Word has to work twice. Whoever makes the save still takes about 43 sonic damage.

## Combat plan

### Before contact

1. **Long buffs:** Death Ward, True Seeing, Spell Resistance, Effortless Armor, Aegis of the Faithful (Shield, Shield of Faith, Displacement and resistances in one spell), **Phoenix Gift**. They last 28 minutes or more. Freedom of Movement is permanent with her gear. She casts them herself: the mask sends an ally's single-target buff back.
2. **About 10 minutes:** Potion of Heroism, Greater; Sword of Heaven. The extra dice hang on her own buff, not on the weapon, so changing weapon sets does not end them (by the code).
3. **Switch the Angelic Halo on.** It costs no action.
4. **In sight of the enemy, 3 minutes or less:** Bestow Grace of the Champion, Eaglesoul, Summon Astral Devas (four, for 1 minute; the clock gives them no damage), and last **Sun Form**, 30 rounds.
5. Hold the right weapon set: Night Flash against the Wizard Lich, the two DC weapons against everybody else. Put the Grandmaster's Rod on.
6. **Save to a new slot and load that save.** This puts Phoenix Gift before Last Stand, and both count in full. Without it the Phoenix Gift goes off during Last Stand and is wasted ([seen in game](angel-oracle-fan-angel.md#phoenix-gift-before-last-stand)).

The kit is the same for every opponent. Only the weapon set in hand and the first spells depend on who stands there. **The two buff buttons of the mod cast all of this except the summons**, and the mod Wrath Tactics can play the fight itself ([Fan Angel](angel-oracle-fan-angel.md#how-to-play-her)).

### The action bar

| Key | Ability | Slot |
|---:|---|---:|
| 1 | Storm of Justice, Bolstered | 8 |
| 2 | Storm of Justice, Bolstered and Empowered | 9 |
| 3 | Storm of Justice, plain | 8 |
| 4 | Holy Word, Persistent | 9 |
| 5 | Blasphemy, Persistent | 9 |
| 6 | Holy Word | 7 |
| 7 | Blasphemy | 7 |
| 8 | Heal | 6 |
| 9 | Phoenix Gift | 10 |
| 0 | Potion of Heal | — |
| Next to them | Grandmaster's Rod, Greater Quicken rod, Robe of Runes, Sun Form | — |

**Key 9 needs a click on her own portrait,** otherwise nothing is cast. **The Robe of Runes** is used through the small arrow above a spell whose slot is spent, not through its own icon.

Only one rod can be on at a time, and switching costs nothing. The first spell after the mask's marker appears is the free one, so give the free spell first, then the swift one, then the standard one. Speed of Light looks at the level with metamagic (by the code): keys 6, 7 and 8 are swift actions, the Persistent Words of keys 4 and 5 are not, and that is why those take the free cast. A standard spell that is still being cast when the next marker comes uses the marker up (seen in game with the Lich on 2026-12-24): if the two would overlap, wait for the marker, cast the free spell, then the standard one.

### Opening against a Lich

| Order | Action | Effect |
|---:|---|---|
| 1 | Pause as soon as she can act | About 1 second after contact, before the Sorcerer has done anything |
| 2 | Grandmaster's Rod on. **Key 1**, clicked on the ground so that the Lich and his skeleton both stand in the 30 feet | Free: 936. His Last Stand starts, 12 seconds |
| 3 | Greater Quicken rod on. **Key 2** on the skeleton, if it still stands | Swift: 602. The skeleton has to die too, or the duel is not won |
| 4 | **No standard spell.** Walk away from him. Against the Wizard Lich change to weapon set 2 on the way, in the inventory | Nothing hurts him for 12 seconds. His Feasts reach 60 feet in all |

He now silences her, usually 3 to 5 seconds after contact, brings her to her Last Stand and heals himself to full before his own ends.

**Against the Wizard Lich she gets this opening in 1 duel of 3.** In the others he acts first, and his first Feast silences her: go on with step 1 of the next rounds.

### Next rounds against a Lich

1. **Silenced:** drink a Potion of Heal every 3 seconds once her Last Stand is about to end (key 0), and keep walking. In the [duels in the game](duel-score-sheet.md#the-duel-in-the-game) the Undead Sorcerer had two or three Feasts ready for that moment, and potions did not save her there: against him keep all six for her second life. Spells, scrolls and wands do not work; potions, weapon attacks and supernatural abilities do. Phoenix Gift goes off by itself. **Against the Sorcerer do not renew it:** the free spell is worth more as a Storm. If she renews it whenever it is gone, he is ahead in 45% instead of 36%; against the Wizard it makes little difference (71% and 69%).
2. **The silence is over** (it lasts 1 to 3 rounds, and he renews it when he can): pause at once and give everything in one go.
   - Grandmaster's Rod on, **key 1**, free: 936.
   - Greater Quicken rod on, **key 2**, swift: 602.
   - Grandmaster's Rod on, **key 3**, standard: 788 after 2 seconds.

   Together that is his 432 HP and Your Phylactery, which fills him up at the first hit that would kill him. Last Stand comes after it.
3. **His Last Stand is about to end and she can cast:** start key 3 two seconds before the end and keep key 1 for the moment it is over. He heals himself in his last half second, so one hit is not enough. **A Holy Word that he does not save against ends it at once:** a kill deals no damage, so neither the phylactery nor his HP help him once Last Stand is used up.
4. **After her death** she comes back once, 12 seconds later, with full HP and without her buffs. A silence that still runs goes on. If he is within 80 feet, give everything at once, as in step 2, before he can act; a Storm clicked on the ground in front of him reaches that far. If he stays farther away, the free spell is a new Phoenix Gift. Once he has silenced her again, drink the potions as fast as possible, from 320 HP down. In the game itself this can only work while a companion or a pet still stands, and that was not tested.

### Opening against everybody else

| Opponent | Free | Swift | Standard |
|---|---|---|---|
| [Gold Dragon](gold-dragon-wizard.md) | Grandmaster's Rod, **key 1** | Greater Quicken rod, key 2 | Key 3. Her Will save of 57 stops the words at first, so use up Dragon Pride with Storms and end her first life. When she comes back, 1 round after her death, she has no buffs and 12 less on the saves: now Robe of Runes and **key 5**, before she casts another storm |
| [Undead Gold Dragon](gold-dragon-wizard.md#the-undead-gold-dragon) | Robe of Runes, then **key 4** | Key 6 | Key 6. The same plan with Holy Word |
| [Swarm Sword Saint](swarm-sword-saint.md) | Grandmaster's Rod, **key 1** on as many bodies as possible | Key 6 | Grandmaster's Rod, key 3. All six rod charges go here, because [Magic Nullification](swarm-sword-saint.md#magic-nullification) stops every other Storm. Then the robe and keys 4 and 6 |
| [Diviner Swarm](swarm-diviner.md) | Grandmaster's Rod, **key 1** | Greater Quicken rod, key 2 | Key 3. Its Tsunami does nothing to her in Sun Form |
| [Azata](azata-paladin.md) | Grandmaster's Rod, **key 1** | Greater Quicken rod, key 2 | Grandmaster's Rod, key 3. After her Last Stand push her below −44 HP; then weapon set 3, Divine Power as the free spell, and 1 shot with the lawful crossbow (attack +38 against AC 42) |
| [Aeon](aeon-divination-wizard.md) | Grandmaster's Rod, **key 1** | Heal, if needed | Key 3 two seconds before his Last Stand ends. His Zero State takes her buffs: renew Phoenix Gift as the free spell |
| [Trickster](trickster-sword-saint.md) | Grandmaster's Rod, **key 1** | Heal, if needed | Key 3 at the end of his Last Stand. Storm of Justice asks for no save, so Trick Fate does not help him |

### Every round after that

- **Below about 45% HP:** key 8, Heal, as the swift action (Speed of Light makes it one).
- **Phoenix Gift has gone off:** the next free spell is key 9 and a click on her portrait, unless a free Storm or Word ends the fight now. **Best is to renew it in the last 6 seconds of her own Last Stand:** cast then, it waits until Last Stand is over. Do not renew it before Last Stand is used: that one would go off during it. The [automatic rules](angel-oracle-fan-angel.md#automatic-rules) keep to this.
- **Her own Last Stand runs:** keep attacking. Heal in its last half second.
- **The enemy's Last Stand runs:** nothing hurts him. Save the rods, heal, renew what is missing, and start a standard spell 2 seconds before it ends.
- **Sun Form has less than 8 seconds left** (3 minutes after the first cast): cast it again as the free spell, a level-9 slot.

## Match-ups

Seconds from the [kill clock](duel-score-sheet.md#kill-clock), 4,000 runs a pair with HP and damage 30% up and down. They are a calculation; only the duel with the Undead Sorcerer has also been [played](duel-score-sheet.md#the-duel-in-the-game), and there the game counts. The middle value, and in brackets the fastest and the slowest 10%.

| Opponent | She needs | The opponent needs | She is ahead | Check with her weakest assumption gone | Verdict |
|---|---:|---:|---:|---|---|
| [Undead Sorcerer / Lich](undead-sorcerer-lich.md) | 32 (18–54) | 37 (30–49) | 64% | Phoenix Gift does not work: 58%; no return after death: 26% | Close by the calculation; **in the game he won [19 of 20](duel-score-sheet.md#the-duel-in-the-game): a likely loss** |
| [Divination Wizard / Lich](lich-divination-wizard.md) | 45 (27–59) | 34 (27–41) | 31% | No return after death: 9%. Deadly Magic does not silence her: 99% | Close |
| [Gold Dragon](gold-dragon-wizard.md) | never (77–never) | 89 (60–139) | 8% | Words do not kill: 0%; no Robe of Runes: 3%. The dragon without Dragon Pride: 76% | Likely loss |
| [Swarm Sword Saint](swarm-sword-saint.md), all six bodies | 23 (22–29) | 216 (160–290) | 100% | Magic Nullification stops the rods too: 77% | Likely win |
| [Azata](azata-paladin.md) | 23 (21–37) | 226 (154–345) | 100% | Words do not kill: 99% | Clear win |
| [Aeon](aeon-divination-wizard.md) | 16 (16–23) | 149 (116–205) | 100% | Phoenix Gift does not work: 100% | Clear win |
| [Trickster](trickster-sword-saint.md) | 17 (16–21) | 49 (41–61) | 100% | Phoenix Gift does not work: 100% | Clear win; in the game she won all [14 trial duels](trickster-sword-saint-fan-trickster.md#what-was-seen-in-the-duels) |
| [Diviner Swarm](swarm-diviner.md), in the Swarm's seat | 23 (18–24) | never | 100% | The bodies form a whole circle: 100% | Clear win |
| [Undead Gold Dragon](gold-dragon-wizard.md#the-undead-gold-dragon), in the Gold Dragon's seat | 34 (22–40) | 515 (232–never) | 100% | No Robe of Runes: 100% | Clear win |

**Points:** 0.25 + 0.5 + 0.25 + 0.75 + 1 + 1 + 1 = 4.75 of 7, a score of **6.8**. The Gold Dragon and the Undead Sorcerer have 5.75 points each, 8.2. If a test confirms that the rods get through Magic Nullification, the duel with the Swarm becomes a clear win and she has 7.1.

### What the test changed

The calculation was corrected with what the [test in game](angel-oracle-fan-angel.md#test-results) and the code showed on 2026-12-24.

| Finding | Before | Now |
|---|---|---|
| **The return after death** comes too late for a player who fights alone: the game ends the fight 3 seconds after she falls | It counted | It still counts, by the owner's decision. Without it the Sorcerer would be ahead in 74% and the Wizard in 91%, and she would have 6.8 (the Gold Dragon would lose her return too) |
| **A Phoenix Gift cast before the fight goes off during Last Stand** and is mostly wasted | It counted as a full life after Last Stand | With [save and load](#before-contact) it goes off before Last Stand and is a full life. Without that trick she would be ahead in 57% and 27% instead of 64% and 31%, with the same verdicts |
| **A Lich's phylactery goes off before his Last Stand,** and a kill word goes past it | It went off after Last Stand and stopped a kill too | He gets fewer seconds out of the same lives. It is worth 2 of 100 runs to her against the Sorcerer and 2 against the Wizard, and changes no verdict |
| **Holy Word and Blasphemy do kill** level-20 characters | An open question | Confirmed. The undead Gold Dragon is a clear win. Against the living one the words are her main way to win: without them she would have 0% instead of 8% |
| AC and saves are a little higher, Heal and the DC cut a little lower, than calculated | | Changes no verdict |

The first one applies to every Enlightened Philosopher, also to the [Legends with Oracle 20](duel-score-sheet.md#legends-and-the-kinetic-sharpshooter), the second one to every Angel who has Phoenix Gift. The commands are `no-rebirth`, `no-reload` and `late-phylactery`.

## Answers to the Lich

**The question behind this study was whether any preparation, any Angel spell or any item turns the duel with the [Undead Sorcerer / Lich](undead-sorcerer-lich.md) around.** The answer: no. The former build of this page is ahead in 9% of the calculated runs, this one in 64%, but in the game he won [19 of 20](duel-score-sheet.md#the-duel-in-the-game). What decides is the silence: without it she would be ahead in 100% against the Sorcerer and in 99% against the Wizard.

What was tried, and whether he can use it as well. The percentages say how often **he** is ahead (Sorcerer / Wizard Lich); with her full kit it is 36% / 69%.

| Answer | He is ahead without it | Can the Lich use it too? |
|---|---:|---|
| **The return after death** | 74% / 91% | No |
| **Acting first:** best of three d20 + 44 | One die instead of three: 36% / 80% | The gear yes: d20 + 47 at best, and then he is ahead in 57%. For that he gives up Draven's Hat, the Heartstone, his staff and a mythic ability, which is not even counted here. War Sight no |
| **Night Flash** at the start | – / 87% | He has no use for it |
| **Phoenix Gift** | 42% / 73% | No |
| The same with the [save and load](#before-contact) that puts it before Last Stand | 43% / 73% | He needs none: his phylactery comes first anyway |
| **Storm of Justice with Abolish Undeath:** two lives in one pause | — | No. His own answer to an undead is Tsunami, which does nothing to her in Sun Form |
| **The Living Fortress** | 38% / 71% | He could wear it, but 35% of his arcane spells would fail |
| **The Robe of Runes** | 36% / 68% | Yes, it is open to every caster |
| **Potions and equipment under silence** | — | Yes, both sides |

He has one more answer of his own: he wins time by renewing the silence **as soon as 12 seconds or less of it are left**, not in the last second. That costs him nothing and is already in all numbers. If he waits until the last second, she is ahead of the Sorcerer in 88% and of the Wizard in 41%.

Checked and rejected, because it does nothing or he passes it:

- **What works while she is silenced** (looked up again on 2026-12-26 in `AbilityData`): the silence stops spells and spell-like abilities, also from scrolls and wands. Potions and supernatural abilities stay. The strongest of those that an Oracle on the Angel path can have deal far less than one Feast of Blood (313 to 456): First Ascension, a ranged touch ray of 24d6 (about 84) that can also heal her; Storm of Souls, a revelation, 20d8 against undead (about 90, Fortitude halves it); Channel Energy, 10d6. So Potions of Heal stay the best answer, and the real one is to have her heals and her best spells out before it lands.
- **Protection from the silence.** Deadly Magic allows no save and needs no attack roll; it rides on every spell of his that reaches her. Spell resistance does not stop a Feast of Blood, Spell Turning does not turn an area on the ground, and no buff, scroll or item in the files protects from it or ends it. Magic Nullification does not either: everybody can take it from MR3 on, but spells under Deadly Magic pass it ([list](swarm-sword-saint.md#magic-nullification)).
- **Silencing him.** All 66 effects in the files that forbid casting were read. Each asks for a save he makes, or for a weapon hit that does not reach him in time.
- **Not being a target of Feast of Blood.** No obtainable item makes a living character undead or a construct. A class does: see the [undead Angel](#the-undead-angel).
- **More healing.** Temporary HP, fast healing, a second potion and Radiant Ground change nothing: he deals about 833 damage in 6 seconds through the armor, against 343 HP.
- **Blinding him, Repel the Profane, Burning Bright, the ray of Sun Form, an animal companion.** Too weak, too slow, or he is immune (Repel the Profane frightens, and Heroism, Greater protects him from fear). A companion makes it worse, because he gets temporary HP from hitting it too. Time Stop exists in the files, but it is unfinished.

## All Angels compared

Twelve ways to build an Angel, with the same rules and item counts and gear of their own, against the seven other builds of the score sheet: 2,000 to 4,000 runs a pair, all calculated again on 2026-12-24 with the [findings of the test](#what-the-test-changed), and the column of the Gold Dragon on 2026-12-25 for the Oracle as measured in game (1,500 runs). The cells show how often the Angel is ahead. The points follow the [verdicts](duel-score-sheet.md#how-a-score-is-made) with a check run each; every win of a Lich over a living Angel counts as likely only, because it hangs on the silence. The first three and the one with another archetype are the same Oracle with one thing changed. The inputs of the other eight are rough and at the upper end of what the rules allow.

| Angel | Sorcerer Lich | Wizard Lich | Gold Dragon | Swarm | Azata | Aeon | Trickster | Points | Score |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Oracle 20, Enlightened Philosopher, Battle, Aasimar (Musetouched)** | 64% | 31% | 8% | 100% | 100% | 100% | 100% | **5.0** | **7.1** |
| The same as a Halfling (Hasty) | 63% | 43% | 9% | 100% | 100% | 100% | 100% | 5.0 | 7.1 |
| The same as an Aasimar (Idyllkin) | 66% | 25% | 8% | 100% | 100% | 100% | 100% | 4.75 | 6.8 |
| The first one with another Oracle archetype | 26% | 9% | 1% | 100% | 100% | 100% | 99% | 4.5 | 6.4 |
| [Undead Angel](#the-undead-angel): Slayer (Bloodseeker) 10 / Magus (Sword Saint) 7 / Wizard (Divination) 3 | **98%** | **97%** | 0% | 89% | 41% | 99% | 99% | 4.5 | 6.4 |
| Paladin 20 with a two-handed weapon | 14% | 3% | 6% | 100% | 100% | 99% | 95% | 4.25 | 6.1 |
| Paladin (Divine Hunter) 20 with a bow | 16% | 0% | 5% | 100% | 100% | 99% | 98% | 4.25 | 6.1 |
| Cleric 18 / Inquisitor 2 | 26% | 11% | 0% | 100% | 98% | 100% | 99% | 4.25 | 6.1 |
| Oracle 20, Enlightened Philosopher, Nature (the former build of this page) | 9% | 12% | 0% | 100% | 95% | 100% | 100% | 4.25 | 6.1 |
| Undead Angel: Slayer (Bloodseeker) 10 / Oracle 10, merged | 86% | 80% | 0% | 95% | 72% | 97% | 72% | 4.0 | 5.7 |
| Druid 20 or Shaman 20 | 24% | 0% | 0% | 93% | 94% | 100% | 99% | 3.75 | 5.4 |
| Wizard (Divination) 20 | 20% | 19% | 0% | 89% | 47% | 100% | 100% | 3.5 | 5.0 |

**The one of this page is the recommendation:** in this calculation only she and her Halfling twin reach 7.1 (the Paladin fell to 6.4 on 2026-12-25, because Razmir's Mask sends Smite Evil back), and only her numbers were read in game. The [duels in the game](duel-score-sheet.md#the-duel-in-the-game) took her to 6.8; no other Angel has been played, and against that Lich they would hardly do better, because the silence stops all of them. The inputs of the others are rough and at the upper end. The Idyllkin has the same strength with 20 HP more and 1 initiative less; the Wizard Lich is ahead of her in 75%, right on the line between a close and a likely loss.

The reason for each in one line:

| Angel | Why it ends there |
|---|---|
| **Enlightened Philosopher, Battle** | The only kind that acts early, comes back after death, casts from a merged book and has Charisma twice on every save |
| Halfling | 2 initiative more. She acts before the Wizard Lich in 53% of the duels instead of 33%; the duel stays close |
| Idyllkin | 20 HP more, 1 initiative less |
| Another Oracle archetype | No return after death, and Charisma only once on the saves: the Wizard Lich and the Gold Dragon are likely losses |
| Cleric 18 / Inquisitor 2 | Wisdom on initiative through the Inquisitor, and no 6-second casts, but no return after death, 9 to 18 points less on the saves and 4 dice less |
| Paladin, two-handed | The most HP and Lay On Hands under silence, but the Paladin book does not merge: 4 Storms at caster level 20, and its Holy Word kills nobody. Behind the Gold Dragon (6%), but a clear win over the Swarm even if the rods fail there, because a weapon does the work. No return after death |
| Divine Hunter, bow | The same with 40 HP less. In Incorporeal Form the Sorcerer takes half of what the arrows deal |
| Undead Angel, own book | Feast of Blood does nothing to her. Two dragons and the Azata are not stopped by that. No return after death |
| Nature mystery | Acts last (d20 + 9), so both Liches silence her before her first spell |
| Undead Angel, merged | The merge at 10 Oracle levels gives caster level 20 and no slots of level 10: no Phoenix Gift |
| Druid or Shaman | They merge, but neither list has Holy Word or Blasphemy: no kill on the living |
| Wizard | Always first against a Lich (72), but no merge, 322 HP and low saves |

**Which spellbooks merge** (read from `AngelIncorporateSpellbook`): Cleric, Oracle, Druid, Shaman, and the books of the archetypes Crusader, Angelfire Apostle and Feyspeaker. **Paladin, Warpriest, Inquisitor, Hunter, Ranger and every arcane class do not merge.** They get a separate Angel book: prepared, caster level 20, 4 slots of each level from 1 to 9 and 2 of level 10, a DC of 10 + spell level + mythic rank.

Not calculated one by one, because a stronger relative is in the table:

- **Crusader and Angelfire Apostle** cast like the Cleric, the Crusader with fewer slots; **Feyspeaker** is a Druid with Charisma. None of them returns after death.
- **Warpriest, Inquisitor, Hunter and Ranger** stand where the Paladin stands, without a merged book and with fewer HP or lower saves. **The Sword of Heaven upgrades for a weapon Angel** do little in a duel: Demon Bane needs demons, Heavenly Host needs allies, and Overwhelming Flames needs several enemies side by side.
- **Dips into other classes** cost the best Angel her level-20 revelation: the return after death and a second time Charisma on the saves. The row with another Oracle archetype shows what that is worth.
- **Other mysteries:** War Sight belongs to Battle. With one die instead of three the Wizard Lich is ahead in 80%, a likely loss, and she would score 6.8. Against the Trickster it no longer matters: with 67 he starts.
- **Oracle 20 on the Legend path** is a different build ([Legends](duel-score-sheet.md#legends-and-the-kinetic-sharpshooter)).

## The undead Angel

The runner-up worth its own section, because she does what the best Angel cannot, and does it more surely than any other build in the score sheet: **she beats both Liches.** Feast of Blood does nothing to an undead. The [undead Gold Dragon](gold-dragon-wizard.md#the-undead-gold-dragon) uses the same trick, but beats only the Wizard Lich (88%) and is even with the Sorcerer (48%). The living [Gold Dragon](gold-dragon-wizard.md) is likely to beat both as well (98% and 93%). Over the whole field the undead Angel scores 6.8, and her inputs are rough.

| | |
|---|---|
| Classes | Slayer (**Bloodseeker**) 10 / Magus (**Sword Saint**) 7 / Wizard (**Divination**) 3, in this order; Angel at MR3 with the separate Angel spellbook |
| Alignment | Evil while she takes the Bloodseeker levels: every level-up in that archetype asks for it |
| Key numbers, calculated | HP 351, 310 in Carrion Form; saves 34 / 32 / 29; initiative d20 + 60; Storm of Justice with 23 dice; 1 Phoenix Gift and 1 renewal |
| Initiative d20 + 60 | INT 16 through Lightning Draw (Sword Saint 7), Improved Initiative and its mythic version 14, DEX 9, Wind Breath and Ring of Guiding Star 8, Inspirational Leader 6, Hare familiar 4, Pickpocket 2, Divination school 1 |

**How she fights a Lich:** Carrion Form just before contact, then Sun Form on top. Carrion Form is a spell-like ability of the Bloodseeker (A Dance of Masks), a standard action, 1 of 10 blood points for 120 seconds. In it she is undead and a swarm: no Feast of Blood, no critical hits, no spell can be aimed at her, and she may still cast her own spells. Areas deal one and a half times the damage, and armor, shield, held weapon and potions do nothing. Tsunami, the Lich's weapon against undead, fails against Sun Form. His Explosive Runes and the arrows of his skeleton are all that is left: he needs more than 500 seconds or never gets there.

| Opponent | She needs | The opponent needs | She is ahead |
|---|---:|---:|---:|
| Undead Sorcerer / Lich | 45 s | 598 s | 98% |
| Divination Wizard / Lich | 43 s | 562 s | 97% |
| Gold Dragon | never | 26 s | 0%; 3% if Dragon Pride failed |
| Undead Gold Dragon | — | — | 1% |
| Swarm Sword Saint | 23 s | 151 s | 89%, 0% if Magic Nullification stops the rods |
| Azata | never | 123 s | 41% |
| Aeon, Trickster | 14 s against the Aeon | 89 s | 99%, 100% |

**Why she is not the recommendation.** Everything that makes her undead for one opponent is paid for against the others: no merged book, 10 dice less, no Word that kills, no return after death, saves 16 to 24 points lower. In Carrion Form nothing of the Living Fortress is left. The form is no secret weapon in the score either: both wins count as likely, not clear, because without it she has 24% and 18%.

**What to watch, read from the files:**

- The Angel path has no alignment requirement and is open from the start. It binds the alignment to Lawful Good, Neutral Good, Lawful Neutral or True Neutral only once the character has one of these. So take Bloodseeker 1 to 10 while Evil. Whether later level-ups work as planned has not been tried.
- **Heal, Potions of Heal and Radiant Ground hurt her** in the form. Phoenix Gift has no such check. Eaglesoul staggers an evil caster, so she goes without it.
- With 10 Oracle levels in place of Sword Saint and Wizard the book merges and she keeps Charisma for HP in the form, but she acts later and has no Phoenix Gift: 86% and 80% against the Liches, 5.7 over the field.

This is an outline: feats and spells were not laid out level by level.

## Party and boss play

A side note, because this page is about duels. In a party the duel build works without changes: Storm of Justice asks for no save and no spell resistance, the Angelic Halo covers every ally within 50 feet, and Heal, Mass and Phoenix Gift can go to others. The Words lose their point, because they kill only up to 20 hit dice. For boss fights with a party there is a separate [Angel Oracle](pve-boss-builds.md#angel-oracle).

## Limits and open questions

**Seen in game with [Fan Angel](angel-oracle-fan-angel.md#test-results) on 2026-12-24:** the Words kill at caster level 30; best of three dice and no spell lost to the first-round stagger; the Sword of Heaven's extra dice on every Storm; the Robe of Runes; a Phoenix Gift renewed during Last Stand, and one that went off before Last Stand after [save and load](angel-oracle-fan-angel.md#phoenix-gift-before-last-stand). The return after death came too late for a solo character.

**Seen in game,** though not on her: a silence of Deadly Magic does land on somebody who wears Razmir's Mask when the area is placed on the ground ([Glitterdust on an ally](duel-rules-and-mechanics.md#razmirs-mask-and-spell-turning)).

**Not seen in game, in the order of what hangs on it:**

| What | How to test it | If it fails |
|---|---|---|
| The rods get a spell through Magic Nullification | Storm of Justice with a Grandmaster's Rod at a Swarm | 77% instead of 100% against the Swarm Sword Saint, still a likely win. If it works, a clear one |
| Potions of Heal while Deadly Magic silences her | A fight against another Lich | Shorter fights against the Liches |
| Sword of Heaven: the extra dice still there after a change of weapon sets | Combat log against an undead | Keep one weapon set in hand |
| The return after death with a companion or a pet still standing | A fight with an ally | The score counts the return by decision, not by test. Without it 6.8 |
| Phoenix Gift before Last Stand after loading, a second time | Buffs up, save, load, fight | It worked again in a [second fight](angel-oracle-fan-angel.md#the-renewal-of-phoenix-gift) from the same save. A newly made save was not tested. If it fails, 57% and 27% against the Liches, the same score |
| Carrion Form together with Sun Form and with spells from the Angel book | The undead Angel only | The undead Angel is no better than the others |

**Simplifications of the calculation:**

- **Distance is not modelled.** She wants 40 feet for the Words and more than 60 against a Lich.
- **Night Flash against the Wizard Lich** assumes that she sees who stands in front of her and takes that weapon set in hand before contact. Without it he is ahead in 87% instead of 69%, and she would have 6.8.
- AC, saves, HP, DCs and healing are the values of the character sheet, less the Accord of Balance and the 20 HP of the favored class.
- **How the free spell is used** makes a difference against the Liches: five ways to spend it were compared and the best one is counted.

**Open to every build and counted for none:** the three artifacts of Aroden from The Last Sarkorians (one of the three), meals and Vile Ichors, the Tome of Ancient Perfection, and the Demongraft of Act 4, which raises DCs but sets off a frenzy below 20% HP.

**The way through the campaign was not planned out:** story choices, companions and the gear before the final kit. Only the picks and their prerequisites were checked.

## Sources

Read on 2026-12-22 and 2026-12-24 from Steam build 20212986 ([verification](duel-rules-and-mechanics.md#sources-and-verification)). The calculation is [kill-clock.js](kill-clock.js): `node kill-clock.js 4000 only=Angel-Dragon` prints one pair, `node kill-clock.js 1200 angels` the table of all Angels.

| Data | What it supports |
|---|---|
| `Mythic/Angel/AngelProgression.jbp`, `AngelIncorporateSpellbook` | Path rank by rank; which spellbooks merge |
| `Mythic/Angel/AngelAbilitiesOfJustice/AngelStormOfJusticeAbility.jbp`, `AngelBoltOfJusticeAbility.jbp` | Damage dice by target, area, no save against the damage |
| `Mythic/Angel/AngelSpells/AngelPhoenixGift*.jbp`, `AngelSunForm*.jbp`, `AngelAegisOfTheFaithful.jbp` | Phoenix Gift, incorporeal form, defenses and durations |
| `Mythic/Angel/AngelHalo/`, `Mythic/Angel/AngelSword/`, `AngelSwordAdditionalDamageAndHeal` | Halo and Sword of Heaven with their upgrades; the extra dice are on the buff |
| `Mythic/MythicAbilities/InspirationalLeader/` | +6 initiative and concentration at MR10 |
| `Spells/Level6/HolyWord.jbp`, `Blasphemy.jbp`, `Dictum.jbp`, `WordOfChaos.jbp` | Effects by hit dice and caster level, alignment filter, 40 feet, never the caster herself |
| `Classes/Oracle/OracleSpellbook.jbp` and its tables | Spells known by level, slots at caster level 30 |
| `Classes/Oracle/Archetypes/EnlightenedPhilosopher/`, `ContextActionResurrect`, `ResurrectionLogic` | Mental Acuity; Charisma to saves; return after 1 round with full HP; 1 more round out of reach, too late for a solo character |
| `OracleRevelationWarSight`, `PowerlessProphecyCurse*` | Dice, initiative, first round |
| `AasimarRace`, `AzataHeritage`, `HastyHalfling`, `KitsuneHeritageClassic`, `TieflingHeritageDiv`, `TieflingHeritageRakshasa`, `KindredRaisedHalfElf`, `NegativeEnergyAffinityDhampir` | What each race gives and costs |
| `AbilityData.get_CanBeCastByCaster`, `get_RequireFullRoundAction`, `AutoMetamagic.ShouldApplyTo`, `RazmirMaskBuff` | What a staggered character may cast; which spells Speed of Light quickens; the free cast |
| `RobeOfRunes`, `ScorchingBracersWristItem`, `DestroyerOfPlanesItem`, `DaggerOfTheBetrayerFeature`, `CloakOfMorta`, `LivingFortress*` | Gear |
| `EncumbranceHelper` | Load limits by Strength |
| `UnitBody.GeneratePolymorphEquipment`, `ItemEntity.OnWillUnequip` | In Carrion Form the armor slot is off, the other slots are only locked |
| `GameOverController`, `CombatRoot.m_TbmRoundDelayAfterDeath`, `UnitCombatLeaveController` | In combat a defeat counts only after 2 rounds, but the group leaves combat 3 seconds after its last member falls, and then it counts at once |
| `Classes/Slayer/Archetypes/Bloodseeker/`, `Classes/Magus/Archetypes/SwordSaint/`, `AngelStates`, `PlayerIsAngel` | The undead Angel: Carrion Form, Lightning Draw, alignment on the path |
