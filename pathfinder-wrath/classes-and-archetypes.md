# Classes and archetypes — what each one is worth in a solo duel

All 26 base classes with their **197 archetypes**, and the 13 prestige classes, read on 2026-12-25 for one question: which of them can carry a level 20 / MR10 character in a [solo duel](duel-rules-and-mechanics.md)? The scores of the finished builds are in the [duel score sheet](duel-score-sheet.md).

**Short answer:** the class matters less than the mythic path, and only a few archetypes change a duel.

| Archetype | Why it matters |
|---|---|
| **Enlightened Philosopher** (Oracle) | The only one who returns from death with full HP. Best class for the [Angel](angel-oracle.md) and for the [Gold Dragon](#the-best-class-for-a-gold-dragon) |
| No archetype, Undead bloodline (Sorcerer) | The [best Lich](undead-sorcerer-lich.md): Incorporeal Form and the Lich's merged spellbook. **Geomancer** (DLC) is about level with him |
| No archetype, Divination (Wizard) | Acts early in every fight: [Wizard Lich](lich-divination-wizard.md), [Aeon](aeon-divination-wizard.md), [Swarm Diviner](swarm-diviner.md) |
| **Sword Saint** (Magus) | The best weapon class: [Swarm of five classes](swarm-five-classes.md), and 9 levels of him in nearly every axe thrower since 2026-12-26 |
| **Mutation Warrior** (Fighter) | Mutagen, feats and a full base attack for few levels: in every axe thrower beside the Sword Saint, and 4 levels in [Fan Ghost](trickster-bloodrager-fan-ghost.md) |
| **Bloodrider** (Bloodrager) with the Undead bloodline | 16 levels make the melee Trickster [Fan Ghost](trickster-bloodrager-fan-ghost.md): the ghost form, a second bloodline with rage powers, and a horse |
| **Bloodseeker** (Slayer, DLC) | Truly undead in Carrion Form, so Feast of Blood does nothing |
| **Magic Deceiver** (Arcanist, DLC) | Counters one spell a round, or rewinds the fight once. Strong against casters, but [not enough](#magic-deceiver) |

## The DLC classes

The DLCs add 1 class and 28 archetypes: the Shifter (The Last Sarkorians), 15 archetypes in The Lord of Nothing, 2 free ones that came with it, and 11 in A Dance of Masks. **None of them beats the best base-game classes in a solo duel.** Three are worth a look: Magic Deceiver, Bloodseeker and Geomancer. Most of the others make a better weapon fighter or help a party, and the [weapon builds at the top](duel-score-sheet.md#can-a-weapon-build-reach-the-top) use classes of the base game only.

### Magic Deceiver

A Dance of Masks, Arcanist. Two of its ways matter; a character takes only one.

- **Way of the Razmiri Infiltrator, level 20: Most Trusted Follower.** A free toggle. Once a round it counters a spell of an enemy within 30 feet if a bluff check beats 11 + the enemy's caster level, which practically always works. Only real spells count, not breath weapons or other abilities. An opponent who knows it throws a cheap spell away first.
- **Way of the Time Manipulator, level 20: Split Timeline.** A standard action, once per combat: all spells and uses come back, and so does a used-up Last Stand. On **Unfair** it gives back only 20 HP, because resting does not heal there. It is a spell, so a silence stops it. By the code its cooldown is never set, so it could perhaps be repeated without limit; that is untested, and it is counted once here.
- **Magic Fusion** casts two spells of up to level 6 as one. It adds little next to Dragon Storm.

As a Gold Dragon (1,500 runs a pair, the share in which the Dragon is ahead; `dragon=deceiver-mask`, `bait` and `dragon=deceiver-time` in the [kill clock](kill-clock.js)):

| Version | Undead Sorcerer Lich | Wizard Lich | Angel | Swarm |
|---|---:|---:|---:|---:|
| Razmiri Infiltrator, opponent wastes his first spell of the round | 98% | 75% | 24% | 1% |
| Razmiri Infiltrator, opponent baits it with a weak spell | 97% | 72% | 1% | 1% |
| Time Manipulator | 78% | 28% | 1% | 23% |
| Any class without a special power, for comparison | 81% | 30% | 1% | 1% |

As a Lich with a spellbook of its own it stays far behind: the Undead Sorcerer is ahead in 93% of the runs or more, the Angel in 85 to 90%, and the Gold Dragon in every run (`deceiver-lich`).

### Shadowcaster

The Lord of Nothing, Wizard. **Shadowform** (level 20, once a day, 20 minutes) makes the caster incorporeal, so most damage is halved, and gives the *immunities* of the undead. It does **not** give the undead *type*, and Feast of Blood asks for the type, so a Lich still hurts him. The form also switches worn armor off. As a Gold Dragon he loses to both Liches (he is ahead in 17% of the runs against the Sorcerer and in none against the Wizard). As a Wizard Lich he does a little better against the Sorcerer than the usual one (22% instead of 0%) and worse against the Angel (46% instead of 69%), so he scores about the same.

## The best class for a Gold Dragon

**The Enlightened Philosopher.** Until this comparison the [Gold Dragon page](gold-dragon-wizard.md) used a Divination Wizard; it was rewritten on the same day. The path itself brings the damage, the saves and the spells, so the class only has to add what the path lacks: a second life. Share of the runs in which the Dragon is ahead (1,500 runs a pair, the first line 4,000; the names after `dragon=` in the [kill clock](kill-clock.js) are in brackets):

| Class 20 / Gold Dragon MR10 | Undead Sorcerer Lich | Wizard Lich | Angel | Swarm | Azata, Aeon, Trickster |
|---|---:|---:|---:|---:|---:|
| **Oracle, Enlightened Philosopher, Battle mystery, CON as main ability** (`oracle`) | **98%** | **93%** | **92%** | **85%** | 100% |
| The same Oracle with CHA as main ability (`oracle-cha`) | 95% | 81% | 77% | 53% | 100% |
| Flamewarden Ranger, returns with half HP (`flamewarden`) | 94% | 83% | 2% | 43% | 100% |
| Cleric (`cleric`) | 78% | 29% | 23% | 5% | 100% |
| Paladin (`paladin`) | 81% | 37% | 21% | 2% | 100% |
| Sorcerer (`sorcerer`) | 82% | 29% | 1% | 1% | 100% |
| Kineticist (`kineticist`) | 78% | 29% | 0% | 2% | 100% |
| Wizard, Divination, with items that raise the DC (`wizard-dc`) | 69% | 85% | 1% | 0% | 100% |
| Wizard, Divination, with the gear of the old page (`wizard`) | 63% | 71% | 2% | 3% | 100% |

- **The first line was measured, the others are sums on paper.** Built in the game, the Oracle with CON has 41 HP, 4 to 7 points on every save and 6 on the DC of the breath more than her sums had ([Fan Dragon](gold-dragon-oracle-fan-dragon.md)). The other lines would gain a part of that too. With her old sums, on the same terms as the others, she had 94%, 82%, 67% and 62% and was already the best.
- **Why the Oracle:** War Sight rolls three times for initiative, and Final Revelation brings her back with full HP 1 round after the first death, with a new Dragon Pride. Without that return she is ahead of the Wizard Lich in 33% of the runs only, and of the Swarm in 10%.
- **Why CON:** the path adds up to 8 to the ability with the highest base value. With CON she has 576 HP; the sums for CHA give 395. No ability score raises the DC of the Dragon's own spells, and none falls below 18.
- **What could turn it:** without Dragon Pride she falls to 75% against the Sorcerer, 44% against the Wizard Lich and 24% against the Angel.

**Verdicts by the [scoring rule](duel-score-sheet.md#how-a-score-is-made):** Clear against Azata and Aeon, Likely against both Liches, the Angel, the Swarm and, since he was measured on 2026-12-26, the Trickster. That is 5.75 points of 7, **8.2 of 10** and the first place. Until that day it was 8.6, as in the table. What she changed in the [score sheet](duel-score-sheet.md#results) when she took the Wizard's seat on 2026-12-25, first with the sums on paper, then with the numbers measured in game:

| Place | Build | Score with the measured Oracle | With the Oracle on paper | Before, with the Wizard |
|---:|---|---:|---:|---:|
| 1 | **Enlightened Philosopher Oracle / Gold Dragon** | **8.6** | 7.9 | – (Wizard: 6.4) |
| 2 | Undead Sorcerer / Lich | **8.2** | 8.2 | 8.6 |
| 3 | Angel Oracle | 6.8 | 7.1 | 7.5 |
| 4 | Divination Wizard / Lich | 6.4 | 6.4 | 6.8 |
| 5 | Swarm Sword Saint | 5.7 | 6.1 | 6.4 |
| 6 | Swarm Diviner, for comparison | 4.6 | 5.0 | 5.7 |
| 7 | Trickster, Aeon, Azata | 1.8, 1.4, 1.1 | 1.8, 1.4, 1.1 | 1.8, 1.4, 1.1 |

**With a bow, against archers:** five classes were calculated on 2026-12-26, and the Oracle is the only one that beats the Liches, the Angel and the archer and the axe thrower that were built ([table](gold-dragon-wizard.md#who-carries-the-bow)). She exists: [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md).

**Tested in game:** she was built on 2026-12-25 and won 20 of 20 duels against the Undead Sorcerer ([what was seen](duel-score-sheet.md#the-gold-dragon-against-the-lich-in-the-game)). With the measured Trickster of 2026-12-26 the last column is 98 to 100% for every class. None of the other classes was built, and of her duels with the other builds only those with the Trickster were played: she won 19 of 20, he won 1.

The comparison also found three mistakes in the numbers of the Wizard; they are corrected and listed on [the page of the build](gold-dragon-wizard.md#the-wizard-version).

## How the archetypes were read

The names, levels and descriptions come from the game files of version 2.7.0 (blueprints and the English localization), the same text the character creation screen shows. All 197 were read; only those marked *Calculated* went through the kill clock. The other verdicts are a judgment by reading:

| Verdict | Meaning |
|---|---|
| Weapon | Fights with weapons, bombs or claws. See [why that does not reach the top](duel-score-sheet.md#can-a-weapon-build-reach-the-top) |
| Caster | A full or strong caster without a power that changes a duel; no better than the class without an archetype |
| Party | Its strength needs allies, a pet or summoned creatures, and they are not allowed in a solo duel |
| Small defense | A minor protection or healing on top of a caster |

**Prestige classes** (Arcane Trickster, Assassin, Dragon Disciple, Duelist, Eldritch Knight, Hellknight, Hellknight Signifer, Loremaster, Mystic Theurge, Stalwart Defender, Student of War, Aldori Swordlord, Winter Witch): each costs the level 20 power of the main class. For the builds here that is the most valuable level, so none is used.

## All archetypes

### Alchemist

Base class, d8: Weapon (bombs).

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Grenadier | Base game | Martial Weapons Proficiency (1), Precise Bomb (2), Alchemical Weapon (2), Directed Blast (6), Staggering Blast (10) | Weapon |
| Vivisectionist | Base game | Sneak Attack (1), Advanced Talents (10), Medical Discovery (2) | Weapon |
| Chirurgeon | Base game | Infused Curative (2), Skill Focus — Lore (Religion) (5), Power Over Death (10) | Party |
| Preservationist | Base game | Bottled Ally I (2), Bottled Ally II (5), Bottled Ally III (8), Bottled Ally IV (10), Bottled Ally V (14), Bottled Ally VI (18) | Party |
| Metamorph | Base game | Adaptive Physiology (3), Shapechanger (4), Beast Shape I (4), Beast Shape II (9), Beast Shape III (11), Beast Shape IV (13), Dragonkind I (13), Dragonkind II (15) | Weapon |
| Incense Synthesizer | Base game | Incense Fog (1), Bardic Performance (1), Incense (3) | Party |
| Reanimator | The Lord of Nothing | Corpse Studying (1), Simple Reanimation (5), Improved Reanimation (11), Greater Reanimation (15) | Party |

### Arcanist

Base class, d6: Caster.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Brown-Fur Transmuter | Base game | Powerful Change (3), Share Transmutation (9), Transmutation Supremacy (20) | Party |
| Eldritch Font | Base game | Font of Power (1), Eldritch Surge (3), Improved Surge (7), Greater Surge (13), Bottomless Well (20) | Caster |
| Unlettered Arcanist | Base game | Witch Spells (1), Familiar (1) | Caster |
| White Mage | Base game | Spontaneous Healing (1) | Small defense |
| Phantasmal Mage | Base game | Arcane Metamagic (1), Metamagic Supremacy (20) | Caster |
| Nature Mage | Base game | Nature Magic (1) | Caster |
| Magic Deceiver | A Dance of Masks | Ways of the Deceiver (1), Magic Fusion (1) | Calculated. The most interesting DLC archetype, although it does not reach the top. See [above](#magic-deceiver). |

### Barbarian

Base class, d12: Weapon.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Armored Hulk | Base game | Indomitable Stance (1), Armor Proficiency (Heavy Armor) (1), Armored Swiftness (2), Improved Armored Swiftness (5), Resilience of Steel (3) | Weapon |
| Mad Dog | Base game | Animal Companion (1), Pack Tactics (2), Rage (4), Ferocious Trip (5), Throat Cutter (14), Damage Reduction (10) | Party |
| Invulnerable Rager | Base game | Damage Reduction (2), Extreme Endurance (6) | Weapon |
| Beastkin Berserker | Base game | Savage Rapport (1), Feral Transformation I (4), Feral Transformation II (8), Feral Transformation III (12) | Weapon |
| Pack Rager | Base game | Raging Tactician (7) | Party |
| Instinctual Warrior | Base game | Focused Rage (1), Instinctual Warrior Proficiencies (1), Fervent Reflexes (1), Cunning Elusion (2), Rage Power (Instinctual Warrior) (4), Blind Fight (6), Improved Blind Fight (10), Greater Focused Rage (11), 4 more | Weapon |
| Flesheater | The Lord of Nothing | Crush and Tear (1), Power from Flesh (2), Devour Essence (2), Changeable Form (7), Unbound Rage (11), You Are What You Eat (14), Unbound Form (20) | Weapon |

### Bard

Base class, d8: Party.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Archaeologist | Base game | Archaeologist's Luck (1), Clever Explorer (2), Confident Explorer (6), Uncanny Dodge (2), Evasion (6), Danger Sense (3), Advanced Talents (10) | Weapon |
| Thundercaller | Base game | Bound to the Land (1), Thunder Call (3), Incite Rage — Enemies (6), Storm Call (8), Storm Call, Greater (14) | Caster |
| Flame Dancer | Base game | Fire Dance (3), Fan the Flames (8) | Party |
| Tranquil Whisperer | Base game | Inspire Tranquility (1), Saving Tranquility (7), Tranquil Senses (13), Tranquil Apotheosis (20) | Party |
| Dirge Bard | Base game | Haunted Eyes (2), Secrets of the Grave (2), Haunting Refrain (5), Dance of the Dead (10) | Caster |
| Beast Tamer | Base game | Spontaneous Summoning (1), Inspire Ferocity (1), Beast Call (1), Summon Nature's Ally I (1), Augment Summoning (2), Summon Nature's Ally II (3), Summon Nature's Ally III (5), Summon Nature's Ally IV (7), 5 more | Party |
| Numerian Companion | Base game | Bardic Performance (1), Bound to the Land (1), Thunder Call (3), Fascinate (6), Incite Rage — Enemies (6), Storm Call (8), Storm Call, Greater (14) | Companion only |
| Chelaxian Diva | A Dance of Masks | Famous (1), Devastating Aria (2), The Tragedy of False Hope (3), Prima Donna (5), Deadly Vibrato (6), Blazing Rondo (9), Vindictive Soliloquy (12), Banshee's Requiem (16) | Caster |

### Bloodrager

Base class, d10: Weapon.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Bloodrider | Base game | Fast Rider (1), Animal Companion (5), Feral Mount (5) | Weapon |
| Greenrager | Base game | Unfettered Fury (3), Summoning Rager (6), Furious Summoning (9) | Party |
| Primalist | Base game | Primal Choices (4) | Weapon |
| Spelleater | Base game | Blood of Life (2), Spell Eating (5) | Weapon |
| Steelblood | Base game | Indomitable Stance (1), Armored Swiftness (2), Blood Deflection (7), Armor Training (5) | Weapon |
| Reformed Fiend | Base game | Bloodline (1), Hatred Against Evil (5), Damage Reduction (Reformed Fiend) (7), Way of Redemption (11) | Weapon |
| Mixed-Blood Rager | Base game | Mixed Bloodline (1), Second Mixed Bloodline (4) | Weapon |
| Hag-Riven | The Lord of Nothing | Claws of the Hag (1), Sorcerous Claws (5), Scarred Hide (7), Hexing Claws (10) | Weapon |

### Cavalier

Base class, d10: Weapon.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Beast Rider | Base game | Animal Companion (1), Armor Proficiency (1) | Weapon |
| Disciple of the Pike | Base game | Bigger They Are (1), Weapon Training (5), Pike Charge (3), Agile Charger (11), Deadly Charge (20), Monster Hunter (4) | Weapon |
| Knight of the Wall | Base game | Shield Focus (1), Deflective Shield (4), Soul Shield (9), Defensive Challenge (12) | Weapon |
| Gendarme | Base game | Transfixing Charge (20) | Weapon |
| Standard Bearer | Base game | Banner (1), Animal Companion (5), Banner of Solace (11), Awesome Pennon (20) | Party |
| Fearsome Leader | Base game | Dazzling Display (1), Fearsome Inspiration (1), Fearmonger (3) | Party |
| Cavalier of the Paw | Base game | Animal Companion (1), Challenge (1), Danger Ward (2), Canine Ferocity (8), Giant Slayer (15) | Weapon |
| Ghost Rider | The Lord of Nothing | Ghost Mount (1), Etheric Tether (1), Frightful Gaze (1), Magic Attacks (3), Spirited Mount (5), Ghost Wind (11), Spiritual Bond (14), Shared Minds (16) | Weapon |

### Cleric

Base class, d8: Caster. The best list of the divine casters, but no return from death.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Angelfire Apostle | Base game | Armor Proficiency (1), Diminished Spellcasting (1), Extra Channel (Cleric) (1), Channel Positive Energy (1), Versatile Healing Channel (5), Versatile Healing Channel — Remove Disease, Remove Paralysis (7), Versatile Healing Channel — Neutralize Poison (9), Cleansing Flames (9), 4 more | Small defense |
| Crusader | Base game | Crusader Bonus Feat (1) | Caster |
| Herald Caller | Base game | Dedicated Summoner (1), Call Heralds (1), Mighty Heralds (4), Numerous Heralds (8) | Party |
| Ecclesitheurge | Base game | Blessing of the Faithful (1), Ecclesitheurge Proficiencies (1), Domain Mastery (1), Bonded Holy Symbol (3) | Caster |
| Demonbane Priest | Base game | Armor Proficiency (Heavy Armor) (1), Diminished Spellcasting (1), Demonic Knowledge (1) | Caster |
| Priest of Balance | Base game | Channel Positive Energy (1), Channel Negative Energy (1), Energy Equilibrium (1), Empowered Equilibrium (11), Quickened Equilibrium (16) | Small defense |
| Separatist | The Lord of Nothing | Forbidden Rites (1) | Caster |

### Druid

Base class, d8: Caster, no kill words.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Blight Druid | Base game | Blight Bond (1), Miasma (5), Blightblooded (9), Plaguebearer (13) | Caster |
| Defender of the True World | Base game | Enemy of the Fey (1), Fey Stalker (3), Feybane (4), Beguiling Immunity (9) | Caster |
| Feyspeaker | Base game | Fey Magic (4), Wild Shape (Wolf) (6), Wild Shape (Leopard) (8), Wild Shape (Bear) (10), Wild Shape (Smilodon) (12) | Caster |
| Drovier | Base game | Animal Companion (1), Communal Aspect (4) | Party |
| Elemental Rampager | Base game | Claws (1), Rampage (1), Elemental Rampage (4) | Weapon |
| Primal Druid | Base game | Animal Companion (1), Primal Size (1) | Party |
| Winter Child | The Lord of Nothing | Ice in the Blood (1), Call a Feast (1), Arctic Native (4), Blizzard Servant (4), Blizzard Servant — Winter's Advance (6), Snowcaster (9), Call a Feast — Cover of Snow (10), Blizzard Servant — Crystallized Affinity (11), 2 more | Caster |

### Fighter

Base class, d10: Weapon.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Dragonheir Scion | Base game | Arcane Strike (1), Draconic Bloodline (1), Fearful Might (2), Draconic Presence (6) | Weapon |
| Aldori Defender | Base game | Weapon Proficiency (Dueling Sword) (1), Defensive Parry (3), Disarming Strike (6), Steel Net (8), Counterattack (10) | Weapon |
| Tower Shield Specialist | Base game | Burst Barrier (2), Tower Shield Training (3), Tower Shield Specialist (5), Tower Shield Defense (9), Total Cover (13), Tower Shield Evasion (16), Tower Shield Improved Evasion (20) | Weapon |
| Two-Handed Fighter | Base game | Strong Grip (2), Two-Handed Weapon Training (5), Overhand Chop (3), Backswing (7), Piledriver (11), Greater Power Attack (15), Devastating Blow (19) | Weapon |
| Armiger | Base game | Order (1), Studious Squire (1), Ardent (2) | Weapon |
| Mutation Warrior | Base game | Mutagen (3), Mutagen Discovery (7) | Weapon |
| Titan Fighter | A Dance of Masks | Giant Weapon Wielder (1), Massive Attacks (2), Incredible Heft (3), Giant's Might (9), Unstoppable Strike (17) | Weapon |
| Defender of the Hearth | Free, with The Lord of Nothing | Shield Block (1), Defender's Gift (20), Heaven Strike (5) | No help. Shield Block takes 20% off the first 5 hits of a round, but only off **weapon** attacks. Spells, areas and breath weapons go through in full. |

### Hunter

Base class, d8: Party (pet).

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Divine Hunter | Base game | Domain Selection (1), Otherworldly Companion (3), Animal Domain — Companion Ability Score Bonus (6) | Party |
| Urban Hunter | Base game | Animal Companion (1), Animal Insight (5), Captor (6), Frightful Ferocity (17) | Party |
| Colluding Scoundrel | Base game | Scapegoat (1), Backstabber (8), Master Backstabber (20) | Party |
| Forester | Base game | Animal Focus (1), Bonus Combat Feat (2), Tactician (3), Evasion (4), Favored Terrain (5), Camouflage (7), Breath of Life (10), Improved Evasion (11), 2 more | Weapon |
| Wandering Marksman | Base game | Planned Distraction (3), Self-Reliance (6), Emergency Swap (9), Imminent Attack (15) | Weapon |
| Divine Hound | Base game | Animal Companion (1), Judgment (1), Companion Judgment (1), Second Judgment (8), Third Judgment (16) | Party |
| Tandem Executioner | The Lord of Nothing | Studied Target (1), Aversion to Spellcasting (1), Tandem Executioner Techniques (4), Studied Target (Swift) (7) | Party |

### Inquisitor

Base class, d8: Weapon. 2 levels give WIS on initiative.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Faith Hunter | Base game | Sworn Enemy (1), Judgment (1), Sworn Enemy — Smite (6) | Weapon |
| Monster Tactician | Base game | Summon Monster (1), Summon Monster I (1), Summon Monster II (3), Summon Monster III (5), Summon Monster IV (7), Summon Monster V (9), Summon Monster VI (11), Summon Monster VII (13), 3 more | Party |
| Tactical Leader | Base game | Leader's Words (1), Swift Tactician (3), Battle Acumen (14) | Party |
| Sacred Huntsmaster | Base game | Animal Companion (1), Hunter Tactics (3), Favored Enemy (5) | Party |
| Sanctified Slayer | Base game | Studied Target (1), Sneak Attack (4), Studied Target (Swift) (7), Talented Slayer (8), Slayer Talents (8) | Weapon |
| Judge | Base game | Judgment Aura (3), Sentence (5), Greater Sentence (12) | Weapon |
| Living Grimoire | A Dance of Masks | Holy Book (1), Sacred Word (4), Blessed Script (5), Word of God (20) | Weak. Word of God: Fortitude save or die, DC 20 + INT modifier, 4 more after a spell. One use a target, 7 a day. The top builds have Last Stand, which uses a kill effect up. |

### Kineticist

Base class, d8: Caster without spells: silence does not stop the blasts.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Dark Elementalist | Base game | Dark Studies (1), Soul Power (1), Elemental Overflow (1) | Caster |
| Psychokineticist | Base game | Burn (1), Emotional Intensity (1), Mind Burn (1) | Caster |
| Kinetic Knight | Base game | Kinetic Blade (1), Elemental Focus (1), Elemental Blade (1), Kinetic Warrior (1), Elemental Bastion (1), Blade Whirlwind (9), Knight's Resolve (3) | Weapon |
| Blood Kineticist | Base game | Wrack (1), Bleeding Infusion (5), Blood Blast (7), Gut-Wrenching Infusion (9), Vampiric Infusion (11), Blood Mastery (20) | Caster |
| Overwhelming Soul | Base game | Mental Prowess (1), Mind Over Matter (1), Overwhelming Power (3) | Caster |
| Elemental Engine | Base game | Burnout (3), Elemental Burnout (7), Greater Elemental Burnout (13) | Caster |
| Kinetic Sharpshooter | A Dance of Masks | Kinetic Sharpshooter Proficiencies (1), Charged Ammunition (1), Kinetic Quiver (3), Critical Overdrive (20) | Calculated before. 2.2 points of 10 on the Aeon path ([calculation](duel-score-sheet.md#legends-and-the-kinetic-sharpshooter)). |

### Magus

Base class, d8: Weapon.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Eldritch Scion | Base game | Bloodline (1), Eldritch Pool (1), Improved Spell Combat (14), Greater Spell Combat (18), Magus Arcana (3), Arcane Weapon (+2) (5), Arcane Weapon (+3) (9), Arcane Weapon (+4) (13), 1 more | Weapon |
| Sword Saint | Base game | Chosen Weapon (1), Canny Defense (1), Perfect Strike (4), Fighter Training (7), Lightning Draw (7), Critical Perfection (9), Superior Reflexes (11), Lethal Focus (13), 2 more | **The chosen weapon is a melee weapon:** the list has no Throwing Axe and no bow. No Magus Arcana at 9. Calculated before. The best weapon class. On the Swarm path 6.1, on the Trickster path 1.4. |
| Eldritch Archer | Base game | Ranged Spell Combat (1), Ranged Spellstrike (2) | Weapon |
| Hexcrafter | Base game | Hex Magus (4), Hex Arcana (6), Major Hexes (12), Grand Hex (18) | Weapon |
| Armored Battlemage | Base game | Arcane Pool (1), Medium Armor (1), Armor Training (3), Arcane Armor +2 (5), Heavy Armor (7), Arcane Armor +3 (9), Arcane Armor +4 (13), Arcane Armor +5 (17) | Weapon |
| Spell Dancer | Base game | Spell Dance (1), Arcane Movement (5), Dance of Avoidance (7), Greater Dance of Avoidance (13) | Weapon |
| Arcane Rider | Base game | Animal Companion (1), Arcane Mount (1), Magus Bonus Feat (5), Dimensional Ride (8), Greater Dimensional Ride (14) | Weapon |
| Bladebound | A Dance of Masks | Black Blade (1), Sharpening the Black Blade (3), Independent Ego (5), Changeable Gist (9), Life Drinker (12), True Bond (20) | Weapon |

### Monk

Base class, d10: Weapon.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Scaled Fist | Base game | AC Bonus (1), Scaled Fist Bonus Feat (1), Draconic Heritage (3), Draconic Mettle (3), Ki Pool (3), Ki Power (4), Stunning Fist: Fatigue (4), Stunning Fist: Sicken (8) | Weapon |
| Sensei | Base game | Advice (1), Inspire Courage (1), Insightful Strike (2), Inspire Competence (3), Mystic Powers (6), Inspire Greatness (9), Mystic Wisdom (10) | Weapon |
| Traditional Monk | Base game | Ki Power: Wholeness of Body (6), Ki Power: Abundant Step (8), Ki Power: Diamond Body (10), Ki Power: Diamond Soul (12), Ki Power: Quivering Palm (14) | Weapon |
| Zen Archer | Base game | Perfect Strike (1), Zen Archer Weapon Proficiency (1), Zen Archer Bonus Feat (1), Flurry of Blows (1), Way of the Bow (2), Point-Blank Master (3), Zen Archery (3), Ki Arrows (5), 1 more | Weapon |
| Sohei | Base game | Flurry of Blows (1), Unarmed Strike (1), Monastic Mount (1), Animal Companion (1), Monk Bonus Feat (1), Devoted Guardian (1), Ki Strike — Magic (3), Ki Weapon (4), 4 more | Weapon |
| Student of Stone | Base game | Hard as Stone (2), Strength of Stone (3), Student of Stone Bonus Feat (6), Monk Bonus Feat (6), Bones of Stone (7), Body of Stone (9), Soul of Stone (12), Stone Self (20) | Weapon |
| Quarterstaff Master | Base game | Flurry of Blows (1), Perfect Strike (1), Quarterstaff Damage (4), Style Strike — Trip (5), Style Strike — Sunder (9), Style Strike — Disarm (13) | Weapon |
| Drunken Master | A Dance of Masks | Drunken Ki (3), Drunken Combat (3), Drunken Technique: Firewater Breath (4), Drunken Power (5), Drunken Technique: Cayden's Trick (6), Drunken Courage (7), Drunken Resilience (9), Eternal Drunkenness (20) | Weapon |

### Oracle

Base class, d8: Caster. War Sight (Battle mystery) rolls 3 times for initiative.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Lone Strider | Base game | Recluse's Stride (1), Mystery (1), Fade from Memory (7) | Caster |
| Enlightened Philosopher | Base game | Mystery (1), Skill Focus — Knowledge (World) (1), Revelation (1), Mental Acuity (7), Final Revelation (20) | **Best**. At level 20 the only class power that brings the character back from death with **full** HP, once a day. Charisma counts twice on saves. The best class for an Angel, and now also for a [Gold Dragon](#the-best-class-for-a-gold-dragon). |
| Divine Herbalist | Base game | Mystery (1), Master Herbalist (1), Brew Potions (1), Master Healing Technique (7), Healer's Way (2) | Party |
| Seeker | Base game | Seeker's Trapfinding (1), Seeker Bonus Feat (5) | Caster |
| Possessed Oracle | Base game | Powerless Prophecy (1), Two Minds (1) | Bad. Staggered for the whole first round of every fight. The first round decides a duel. |
| Purifier | Base game | Celestial Armor (7), Sin Eater (11), Sacred Scourge (5) | Caster |
| Wind Whisperer | Base game | Wind (1), Haste of the Wind (7), Freedom of the Wind (15) | Party |
| Dual-Cursed Oracle | The Lord of Nothing | Second Curse (1), Dual-Cursed Oracle Bonus Spells (1), Additional Revelations (1), Revelation (5) | Weaker. 2 more revelations and Misfortune, but no return from death. |

### Paladin

Base class, d10: Weapon. CHA on saves, Lay on Hands as a swift action.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Divine Hunter | Base game | Divine Hunter Proficiencies (1), Precise Shot (1), Shared Precision (3), Divine Hunter Bond (5), Distant Mercy (6), Aura of Clear Sight (8), Hunter's Blessing (11), Righteous Hunter (14) | Weapon |
| Hospitaler | Base game | Channel Positive Energy (4), Aura of Life (11) | Calculated before. The class of the [Undying Azata](azata-paladin.md), 1.1 points of 10. |
| Divine Guardian | Base game | Guarding Hands (2), Divine Troth (2), Courageous Defense (3), Divine Guardian Bonus Feat (7) | Party |
| Warrior of the Holy Light | Base game | Power of Faith (4), Shining Light (14) | Party |
| Martyr | Base game | Stigmata (1), Bardic Performance (1), Inspire Courage (1), See No Evil, Hear No Evil (2), Aura of Health (3), Martyr's Mercy (3), Aura Mastery (3), Aura of Courage (3), 6 more | Party |
| Divine Scion | Base game | Studied Target (1), Sneak Attack (5), Divine Insight (5), Studied Target (Swift) (7) | Weapon |
| Stonelord | Base game | Stonestrike (1), Heartstone (10), Defensive Powers (20), Stone Body (20), Stoneblood (3), Stonelord's Defensive Stance (4), Stonebane (11) | Weapon |
| Tortured Crusader | The Lord of Nothing | All Is Darkness (1), Torment (1), Self-Sufficient (1), Alone in the Dark (1), Bonus Combat Feat (2), Second Chance (2), Aura of Courage (3), Smite Evil — Alone in the Dark (4), 6 more | Weak. Swift self-healing and a stun with a high DC on Smite Evil, but no Divine Grace, so the saves are much lower. The stun does nothing to a Lich. |

### Ranger

Base class, d10: Weapon.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Demonslayer | Base game | Demonslayer Favored Enemy (1), Favored Enemy — Demons of Magic (5), Favored Enemy — Demons of Slaughter (5), Favored Enemy — Demons of Strength (5), Demonologist (3), Expanded Spell List (4), Fiendish Quarry (11), Improved Fiendish Quarry (19) | Weapon |
| Freebooter | Base game | Freebooter's Bane (1), Freebooter's Bond (4), Master Hunter (20) | Party |
| Flamewarden | Base game | Touch of Flame (4), Stoking the Embers (9), Burning Renewal (12), Phoenix Blast (16), Phoenix Rising (20) | Calculated. Phoenix Rising brings him back 1 round after death, but with **half** HP. Second-best return in the game. As a Gold Dragon: 71% against the Wizard Lich, 1% against the Angel. |
| Stormwalker | Base game | Archery (2), Wind Treader (4), Flash Step (11), One with the Storm (16), Flash Shot (19) | Weapon |
| Espionage Expert | Base game | Trapfinding (1), Undercover (3), Ranger's Bond (4), Espionage Expert Magic (4), Espionage Master (20) | Weapon |
| Nomad | Base game | Archery (2), Point-Blank Master (5), Animal Companion (1) | Weapon |
| Sable Company Marine | A Dance of Masks | Hippogriff Companion (1), Favored Enemy (3), The Strongest Wings (3), Feathered Confusion (12), Sable Strike (20) | Weapon |

### Rogue

Base class, d8: Weapon.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Eldritch Scoundrel | Base game | Eldritch Scoundrel (1), Scribe scrolls (1) | Weapon |
| Knife Master | Base game | Sneak Stab (1), Blade Sense (3) | Weapon |
| Thug | Base game | Frightening (1), Brutal Beating (3) | Weapon |
| Sylvan Trickster | Base game | Fey Tricks (2), Resist Nature's Lure (4), Fey Resistance (8), Major Hexes (10), Grand Hex (18) | Weapon |
| Underground Chemist | Base game | Brew Potions (1), Chemical Weapons (2), Precise Splash Weapons (4), Discovery (10) | Weapon |
| Rowdy | Base game | Martial Weapons Proficiency (1), Vital Strike (1), Vital Force (1), Improved Vital Strike (6), Greater Vital Strike (11) | Weapon |
| Master of All | Base game | Bardic Knowledge (1), Skill Focus (3) | Weapon |
| Dark Lurker | The Lord of Nothing | Blade from the Shadows (2), Blind Fight (2), Rogue Talent (4), Improved Blind Fight (8), Blade from the Shadows (Full Attack) (14), Greater Blind Fight (14), Instinctual Sense (20) | Weapon |

### Shaman

Base class, d8: Caster.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Possessed Shaman | Base game | Shared Skill (1), Crowded Vessel (2), Wandering Skills (6) | Caster |
| Spirit Hunter | Base game | Object Bond (1), Spirit Weapon Enchantment (1), Spirit Enchantment (+2) (5), Spirit Enchantment (+3) (9), Spirit Enchantment (+4) (13), Spirit Enchantment (+5) (17) | Weapon |
| Spirit Warden | Base game | Restless Magic (1), Unnatural Mien (1), Rebuke Spirits (2), Laugh at Death (10) | Caster |
| Unsworn Shaman | Base game | Minor Spirit (1), Wandering Spirit (2), Minor Spirit — Second (4), Minor Spirit — Third (8), Minor Spirit — Fourth (12), Minor Spirit — Fifth (16), Minor Spirit — Sixth (20) | Caster |
| Witch Doctor | Base game | Channel Energy (4), Counter Curse (8) | Party |
| Wildland Shaman | Base game | Battle (1), Animal Companion (1) | Party |
| Shadow Shaman | Base game | Stealth (1), Shadows (4), Sneak Attack (3) | Caster |
| Prophet of Pestilence | The Lord of Nothing | Pestilence Spirit (1), Plague of Abaddon (2), Carrier of Disease (2), Mutating Strain (4), A Thousand Diseases (20) | Caster |

### Shifter

Base class, d10: Weapon (natural attacks). The class of the DLC The Last Sarkorians.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Child of the Manticore | The Last Sarkorians | Grow Spikes (1), Manticore Aspect (1), Manticore Shape (4) | Weapon |
| Dragonblood Shifter | The Last Sarkorians | Draconic Aspect Selection (1), Wyrmshifter (9), Improved Wyrmshifter (14), Greater Wyrmshifter (20) | Weapon |
| Feyform Shifter | The Last Sarkorians | Fey Aspect (1), Fey Shape (4), Rogue Talent (8), Fey Shifter (9), Greater Fey Shifter (14), Final Fey Aspect (20) | Weapon |
| Fiendflesh Shifter | The Last Sarkorians | Infernal Claws (1), Fiendish Aspect (1), Fiendish Resilience (2), Chimeric Fiend (9), Greater Chimeric Fiend (14), Final Aspect (20) | Weapon |
| Rageshaper | The Last Sarkorians | Terrible Slam (1), Devastating Form (1), Invulnerable Defenses (2) | Weapon |
| Wild Effigy | The Last Sarkorians | Armor Plating (2), Heart of Earth (4), Stoneclaw Strike (6) | Weapon |
| Griffonheart Shifter | The Last Sarkorians | Griffon Aspect (1), Final Aspect (20), Griffon Shape (4) | Weapon |
| Weretouched | The Lord of Nothing | Lycanthropic Aspect (1), Lycanthropic Tracker (2), Major Lycanthropic Form (Wererat) (4), Major Lycanthropic Form (Weretiger) (4), Major Lycanthropic Form (Werewolf) (4), Final Aspect (20) | Weapon |

### Skald

Base class, d8: Party.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Battle Scion | Base game | Courtly Presence (1), Bardic Knowledge (1), Battle Prowess (3) | No help. Its return from death comes only when the fight is over. |
| Court Poet | Base game | Insightful Contemplation (1), Handling the Crowd (2), Song of Inspiration (6), Insightful Spell (4) | Party |
| Demon Dancer | Base game | Fiendish Maw (3), Fiend Totem (6), Demonic Conquest (7), Fiend Totem, Greater (9) | Party |
| Herald of the Horn | Base game | Arcane Bond — Object (1), Horn Call (7), Crumbling Blast (11) | Party |
| Hunt Caller | Base game | Song of the Senses (2), Inspire Scent (6), Scent (6), Call of the Wild (10) | Party |
| Battle Singer | Base game | Battle Song — First Verse (3), Battle Song — Second Verse (9), Battle Song — Final Verse (15) | Party |
| Inciter | A Dance of Masks | Mind Games (1), Insult (1), Serpent's Tongue (1), Sneak Attack (2), Skald Talent (4), Prompted Backstabbing (8), Caustic Ridicule (10), Sneaky Tricks (12), 1 more | Party |

### Slayer

Base class, d10: Weapon.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Vanguard | Base game | Vanguard Tactician (2), Vanguard's Bond (4), Uncanny Dodge (7) | Party |
| Deliverer | Base game | Determined Zeal (2), Divine Anathema (10) | Weapon |
| Spawn Slayer | Base game | Studied Spawn — Large (5), Studied Spawn — Huge (10), Studied Spawn — Gargantuan (15), Studied Spawn — Colossal (20), Gain Leverage (7) | Weapon |
| Executioner | Base game | Focused Killer (1), Painful Strike (4), Assassinate (10) | Weapon |
| Stygian Slayer | Base game | Stygian Slayer Proficiencies (1), Invisibility (4), Shadowy Mist Form (10) | Weapon |
| Arcane Enforcer | Base game | Arcane Reservoir (1), Arcanist Exploits (1), Greater Exploits (13) | Weapon |
| Imitator | Base game | Imitation (1), Master Slayer (20) | Weapon |
| Bloodseeker | A Dance of Masks | Bloodseeker's Cursed Lineage (1), Keen Senses (1), Bloodlust (2), Sharp Teeth (2), Blood Pool (2), Nocturnal Abilities (2), Growing Thirst (4), Vampire Bite (9), 2 more | Calculated before. With 10 levels Carrion Form makes him truly undead, so Feast of Blood does nothing. Apart from a Lich nobody else gets the undead type ([undead Angel](angel-oracle.md#the-undead-angel), [undead Gold Dragon](duel-score-sheet.md#the-undead-gold-dragon)). |

### Sorcerer

Base class, d6: Caster. **Best Lich** (Undead bloodline).

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Empyreal Sorcerer | Base game | Empyreal Bloodline (1) | Caster |
| Sylvan Sorcerer | Base game | Sylvan Bloodline (1), Animal Companion (1) | Party |
| Sage Sorcerer | Base game | Sage Sorcerer (1) | Caster |
| Crossblooded | Base game | Secondary Bloodline (1), Reduced Spellbook (1) | Compared before. Behind the Sorcerer without an archetype ([comparison](undead-sorcerer-lich.md#geomancer-or-no-archetype)). |
| Seeker | Base game | Seeker's Trapfinding (1), Bloodline (1), Seeker Bonus Feat (5) | Caster |
| Nine-Tailed Heir | Base game | Bloodline (Nine-Tailed Heir) (1), Magical Tail (3) | Caster |
| Overwhelming Mage | Base game | Overwhelming Penetration (1), Overwhelming Spell (6) | Caster |
| Geomancer | The Lord of Nothing | Geomancy (1), Favored Terrain (7) | Compared before. The only archetype about level with the plain Sorcerer Lich; ahead only in a terrain that adds damage ([comparison](undead-sorcerer-lich.md#geomancer-or-no-archetype)). |

### Warpriest

Base class, d8: Weapon.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Champion of the Faith | Base game | Chosen Alignment (1), Blessings (1), Sacred Weapon — Aligned Weapon (4), Smite (4), Sacred Weapon — Enchant Weapon (12) | Weapon |
| Cult Leader | Base game | Well-Hidden (1), Enthrall (4), Hide in Plain Sight (12), Sneak Attack (3) | Weapon |
| Feral Champion | Base game | Feral Blessing (1), Wild Shape (Wolf) (7), Wild Shape (Leopard) (9), Wild Shape (Bear) (11), Wild Shape (Smilodon) (13) | Weapon |
| Disenchanter | Base game | Mystic Interference (4), Banish Enchantment (6) | Small defense |
| Shieldbearer | Base game | Shield Adept (1), Shield Bash (1), Sacred Weapon (4), Sacred Shield (4), Channel Energy (4) | Not calculated. Sacred Shield can turn spells back, but everybody can wear Razmir's Mask, which does the same for free. |
| Proclaimer | Base game | Cleanser of Evil (2), Zone of Sanctification (4) | Weapon |
| Mantis Zealot | A Dance of Masks | Red Shroud (1), Saber Fighting (1), Deadly Fascination (3), Mantis Swarm (4), Fading (7), Aspect of the Mantis (20) | Weapon |

### Witch

Base class, d6: Caster. No area damage of the top level.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Stigmatized Witch | Base game | Oracle's Curse (1) | Caster |
| Hagbound | Base game | Hag's Claws (1), Hagbound Patron (1), Hunched Muscle (2), Vile Curse (10), Hag Transformation (20) | Weapon |
| Hex Channeler | Base game | Channel Energy (2) | Small defense |
| Ley Line Guardian | Base game | Conduit Surge (1), Ley Line Powered (1) | Caster |
| Witch of the Veil | Base game | Deception (1), Secrecy (1), Shrouded Step (16) | Small defense |
| Elemental Witch | Base game | Elemental Patron (1), Elemental Ray (1) | Caster |
| Hag of Gyronna | The Lord of Nothing | Curdle Thoughts (2), Sunder Hope (8), Hag Crony (12), Dark Pact (1) | Caster |
| Keen-Eyed Adventurer | Free, with The Lord of Nothing | Cantrip Mastery (20), Improved Cantrips (1), Elemental Vortex (6) | Caster |

### Wizard

Base class, d6: Caster. Divination gives up to +10 initiative and always acts early.

| Archetype | From | What it brings (level) | In a solo duel |
|---|---|---|---|
| Arcane Bomber | Base game | Opposition School (1), Arcane Bombs (1), Spellblast Bombs (1) | Caster |
| Thassilonian Specialist | Base game | Thassilonian Specialist (1) | Caster |
| Scroll Savant | Base game | Scroll Focus (1), Scroll Specialization (5), Scroll Mastery (10) | Caster |
| Exploiter Wizard | Base game | Arcane Reservoir (1), Exploiter Exploit (1), Greater Exploits (13) | Caster |
| Elemental Specialist | Base game | Specialist School — Evocation (1), Opposition School (1), Focused Element (1) | Caster |
| Spell Master | Base game | Specialist School — Universalist (1), Arcane Bond — Object (1), Focused Spells (1), Object Bond Specialization (5) | Caster |
| Cruoromancer | Base game | Blood Infusion (1), Specialist School — Necromancy (1), Commanding Infusion (5), Perfect Infusion (20) | Caster |
| Shadowcaster | The Lord of Nothing | Shadow Spells (1), Shadowsight (5), Summon Shadow (7), Umbral Mind (10), Shadowform (20) | Calculated. Shadowform (level 20, once a day, 1 minute per level) makes him incorporeal and keeps his spells. See [above](#shadowcaster). |
