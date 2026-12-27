# Which class for the Swarm-that-Walks duel build?

**Newer answer, 2026-12-27: no single class. A mix of five, [Fan Swarm Five](swarm-five-classes.md), beats every class on this page,** the Diviner too (96% by calculation), and in the game the Lich who beat the Sword Saint. This page compares 20 levels of one class each and is kept as it was.

**No, the Sword Saint is not the strongest class for the Swarm path in a solo duel. A Divination Wizard 20 beats it.** Against the current Sword Saint the margin is clear (every simulated duel). Against a Sword Saint with every improvement found here it is still clear with sensible timing (94 to 100%) and shrinks with poor timing: 58 to 83% in the first calculation, and 32% in the worst case with the numbers measured later in game ([rerun](#rerun-with-the-measured-numbers)). The Sword Saint stays the easiest strong Swarm build by a wide margin.

**Built and tested on 2026-12-22:** the Diviner now exists in game as [Fan Diviner](swarm-diviner.md) and won the fight against the Vavakia group without losing a body. That was a fight against monsters. The duel results on this page stay paper results: read from the game files, then calculated. No duel between two Swarms has been played. The model decides more than the dice do, so read "100%" as "the model leaves the other side no way to win", not as certainty.

Rules: [requirements and settings](requirements-and-settings.md), [duel rules](duel-rules-and-mechanics.md). Solo PvP, real time with pause, 10 metres, level 20 / MR10, one playthrough's items for all six bodies. This page keeps the Swarm path fixed and changes only the class. Builds without the Swarm path are compared on the [duel score sheet](duel-score-sheet.md); both Lich builds and the Angel are ahead of both Swarms there.

How each claim is marked: **read** = in the game files, code, save or combat log; **calculated** = from read numbers, simulation included; **estimated** = judgement.

## Ranking

| Rank | Class on the Swarm path | Wins against the current Sword Saint Swarm | Wins against the improved Sword Saint Swarm | Opening place against single builds | Ease of play (not part of the rank) |
|---:|---|---:|---:|---|---|
| 1 | **Divination Wizard 20** | 100% | 99 to 100% | Before Lich 62, Aeon 65, Trickster 57 | Hard: about 22 spells placed by hand in 18 seconds |
| 2 | Arcanist 20 | 100% | 98 to 100% | After Lich and Aeon most of the time | Hard |
| 3 | Druid or Shaman 20 | 100% | 89 to 95% | After Lich and Aeon most of the time | Hard |
| 4-5, too close | Kineticist 20 | 100% | 42 to 77% | After Lich and Aeon most of the time | Easy: one attack order, burn to watch |
| 4-5, too close | **INT Sword Saint 20, improved** | 100% | — | Before all three | Very easy: one order for everybody |
| 6 | INT Sword Saint 20, as built now | — | 0% | Before all three | Very easy |

All percentages are calculated: 400 to 500 simulated duels per pair, assumptions [below](#simulation). The Diviner also wins 100% against each of the other casters and the Kineticist, because all six of its bodies act first.

**Why the result is what it is**

1. **Swarm Feast cancels out.** Both sides have six auras of 19d6 a round, so the class decides everything else.
2. **A Swarm is nearly immune to weapons.** Eye of the Swarm sets the weapon's physical damage to 0 unless the attacker wears a Swarmbane Clasp (read; seen as "0 damage" in the combat log). A Sword Saint hit on another Swarm is then worth only its 2d6 force and 1d6 fire, about 10.
3. **A Swarm takes 1.5 times the damage from area spells** (read; seen in the combat log). One Tsunami deals 126 on average to **every** body that fails its save, with no spell resistance and no attack roll. SR 40 does nothing against it. Magic Nullification would stop it by the code ([list](swarm-sword-saint.md#magic-nullification)), but not the six spells cast with the Grandmaster's Rods, and those are enough: 18 against 30 seconds on the [score sheet](duel-score-sheet.md#other-checks).
4. **The path hands the caster its casting stat.** The Swarm's +19 INT puts every clone at INT 49 to 51 with a full level-9 spellbook.

## How clones work for other classes

| Question | Answer | Basis |
|---|---|---|
| What is copied | Race, class levels, archetypes, every selection, base scores, feats, mythic picks, familiar and school features, domains, resources, and each spellbook with all known spells | Read |
| What is not copied | Items, buffs, the content of prepared slots, custom metamagic versions | Read |
| Prepared casters | Every clone must memorize its own spells and make its own Selective or Quickened versions, then rest | Read; the same as for the Magus clones |
| Spontaneous casters | Slots are there after a rest, nothing to memorize | Read |
| Level-9 spells, metamagic | Nothing in the path or in Swarm Form or Swarm Feast blocks casting | Read; **seen in game** on 2026-12-22 |
| Do they cast on their own | No. Only one ability without variants can be automatic, a personal one or one aimed at an enemy, so every spell on a point is an order by hand. The mod [Wrath Tactics](mod-setup.md#wrath-tactics) can cast them by rules; it was not tried with a Swarm | Read |
| Animal companions | Never multiplied: a clone counts as a pet itself, and the game gives a pet no pet | Read |
| Last Stand | Each body has its own, once a day | Read in the save; **held in game** ([evidence](#new-evidence-from-the-combat-log)) |
| Fiery Body with Swarm Form or Feast | Compatible: the Swarm buffs are not polymorphs | Read |

## First pass

| Class or idea | Verdict | Why |
|---|---|---|
| Divination Wizard | **In** | Fixed die of 20 and +10 initiative at Wizard 20; Meteor Swarm, Tsunami, Fiery Body and Dimension Door on one list |
| Other Wizard schools and archetypes | Out | Same spells, but a rolled die and no +10, so they act after the Lich and the Aeon |
| Arcanist | **In** | Same spells; rolled die, fewer known spells ready, metamagic takes a full round |
| Sorcerer (Sage uses INT), Overwhelming Mage | Out | Like the Arcanist with fewer spells known |
| Magic Deceiver | Out | Its list ends at level 6; no Tsunami, Meteor Swarm or Fiery Body |
| Witch | Out | Dimension Door, but no large area spell that ignores spell resistance |
| Cleric, Oracle | Out | Mass Heal is good; Tsunami only through a domain, no Dimension Door, rolled die |
| Druid, Shaman | **In** | Tsunami on the class list; no Dimension Door, rolled die; the animal companion is not multiplied |
| Kineticist | **In** | A kinetic blade is exempt from the Swarm's weapon immunity (read); about 100 a hit, touch, 50 feet of reach; best damage on one target |
| Alchemist, Grenadier | Out | Bombs get the 1.5, but only about 3 fit into 6 seconds (2 seconds each), and every bomb thrown at the wearer of Razmir's Mask comes back |
| Other Magus archetypes | Out | No Perfect Reflexes and no Lightning Draw, same level-6 list |
| Dips on the Sword Saint | Out | Perfect Reflexes needs Sword Saint 19 and Weapon Mastery 20; a Wizard dip cannot reach Forewarned's fixed die, which needs Wizard 20 |
| Monk (Sohei also gets a fixed 20 at level 20) | Out | Weapon damage is 0 against a Swarm without a clasp; no area damage |
| Fighter, Slayer, Rogue, Warpriest, Paladin, Bloodrager, Barbarian, Ranger, Cavalier | Out | Same weapon problem, and a rolled die |
| Prestige classes | Out | They cost the level-20 features that fix the initiative die, or the level-9 slots |

The Alchemist's simulated 88 to 93% against the improved Sword Saint leaves out the bombs that the mask turns back, so it is not ranked.

## Finalists compared

Main character / clones, with the same item limits. The Sword Saint column is the current build.

| | Sword Saint 20 | Divination Wizard 20 | Arcanist 20 | Kineticist 20 |
|---|---|---|---|---|
| Initiative | 78 / 71 to 73 (clone with the Ring of Guiding Star 75); 84 / 77 to 81 with Inspirational Leader | 77 / 72 to 77, leader included | d20 + 43 / d20 + 39 | d20 + 43 / d20 + 39 |
| Opening | Two-handed full attack, 50 feet of touch reach | 6 standard + 5 swift + 1 free spell | Same as the Wizard | Kinetic blade full attack |
| Damage a round on six Swarm bodies, after DR 10 | About 270 on one body; 1,000 with clasps | Up to about 116 per body **per spell**, on all six at once | Same per spell | About 90 a hit on one body |
| Damage a round on one single build (DR 10, critical immune) | About 1,000, plus Feast 340 | About 600 to 890, plus Feast 340 | Same | Highest on one target |
| Through the Aeon's Edict of Invulnerability | Only force and fire dice | Fire, acid, cold and sonic areas | Same | Energy blasts |
| Greater Dispel Magic | d20 + 26 | d20 + 26 | d20 + 26 | None |
| Buffs of level | CL 20 (dispel DC 31) | CL 20 (dispel DC 31) | CL 20 | None of its own |
| Fortitude / Reflex | +38 / +40; clones +28 to +35 / +30 to +37 | About +32 / +40; clones +23 to +29 / +30 to +37 | As the Wizard | Good Fortitude and Reflex |
| Touch AC | 49 to 54 | About 33 to 35 | About 33 to 35 | About 35 |
| HP | 428 / 408 | About 407 / 387 | About 407 / 387 | About 500 |
| Healing | Host 20 a round, fast | Host 20 a round, fast | Same | Same |
| Critical immunity | 75% on the main only | Fiery Body on **all six** | Fiery Body on all six | 75% on the main only |
| Weak to area damage | Yes, 1.5 times; no energy protection on its list | Yes, 1.5 times; fire immune, Protection from Energy, Communal | As the Wizard | Yes, 1.5 times |
| Enemy with Razmir's Mask | Attacks are not turned | Tsunami and Meteor Swarm are placed on the ground: not turned. Targeted Greater Dispel Magic is | As the Wizard | Blast and blade damage are turned ([table](duel-rules-and-mechanics.md)) |

Low AC costs the casters little: the Sword Saint's touch attacks hit almost always either way.

## Simulation

Monte Carlo of six bodies against six, in steps of 0.05 seconds, 400 to 500 duels per pair.

**What it assumes**

- Start delay by initiative order, 1 to 6 seconds; a cast lasts 2 seconds; one standard, one swift and one free slot, 6 seconds each (read).
- Swarm Feast first ticks 6 seconds after contact, six auras, 66.5 on average each, DR 10 taken from each (read).
- Damage during a standard cast forces a concentration check of 10 + spell level + half the damage. The Wizard has +51: Feast almost never stops it, a Tsunami it failed to save against does (read, calculated).
- Every body has Last Stand: 12 seconds at 1 HP once it drops below 5% (read).
- Tsunami deals 24d6, Fortitude half, ×1.5 on a Swarm, minus DR. Meteor Swarm deals 8d6 + 24d6 fire, Reflex half, ×1.5 (read).
- Every area spell reaches all enemy bodies, because they stand together around their target. The sensitivity table below drops this to 50% (estimated).
- The casters hold their second volley until the enemy's Last Stands end; the improved Sword Saint may do the same with its scrolls.

**Improved Sword Saint** = Inspirational Leader, Swarmbane Clasps on the clones, one Scroll of Tsunami per body ([below](#improvements-for-the-sword-saint)).

| Pair | First wins | Second wins | Nobody | Average length |
|---|---:|---:|---:|---:|
| Diviner against Sword Saint as built | 100% | 0% | 0% | 17 s, all six bodies left |
| Diviner against improved Sword Saint, scrolls used first | 99% | 1% | 0% | 18 s, 4.3 bodies left |
| Diviner against improved Sword Saint, scrolls saved for after Last Stand | 100% | 0% | 0% | 18 s, 4.9 bodies left |
| Arcanist against improved Sword Saint | 98 to 100% | 0 to 2% | 0% | 18 s |
| Druid or Shaman against improved Sword Saint | 89 to 95% | 4 to 11% | 1% | 18 s |
| Kineticist against improved Sword Saint | 42 to 77% | 23 to 58% | 0% | 20 s |
| Diviner against Arcanist, Druid or Kineticist | 100% | 0% | 0% | 16 s, all six bodies left |
| Improved Sword Saint against the current one | 100% | 0% | 0% | 19 s, 5.5 bodies left |

**What would change the answer** (Diviner against the improved Sword Saint unless noted)

| Changed assumption | Diviner | Sword Saint | Nobody |
|---|---:|---:|---:|
| Never waits for the Last Stands to end | 78 to 83% | 17 to 23% | 0% |
| Badly timed second volley: each caster fires as soon as one Last Stand ends | 58% | 41% | 2% |
| Only one plain spell per body per round, no rods, no mask | 94% | 6% | 1% |
| Area spells reach 75% of the bodies | 98% | 1% | 1% |
| Area spells reach 50% of the bodies | 80 to 86% | 5 to 7% | 9 to 13% |
| Same, against the current Sword Saint | 97% | 0% | 3% |
| **Area spells reach 50% of the bodies and the caster never waits** | 37% | **60%** | 4% |
| Same, against the current Sword Saint | 93% | 0% | 7% |
| One plain spell per body per round, spell DC 8 lower and always acting last | 73% | 26% | 1% |
| Same, against the current Sword Saint | 100% | 0% | 1% |
| Spell DC 5 lower | 100% | 1% | 0% |
| No Fiery Body | 99% | 1% | 0% |
| **No Last Stand on either side** | 4% | **83%** | 14% |
| No Last Stand, against the current Sword Saint | 100% | 0% | 0% |

### Rerun with the measured numbers

On 2026-12-22 the simulation was run again with the HP, saves, initiative, spell DCs and level-9 slots of the real character, with Accord of Balance taken off (1,000 duels per row). The first calculation had assumed DC 43 for every body; the game shows 48 to 51 on the main and clones 1 to 3 and 43 on clones 4 and 5. DR was already handled the way the combat log shows it: save first, DR after.

| Case, against the improved Sword Saint | Diviner | Sword Saint | Nobody |
|---|---:|---:|---:|
| Normal play, scrolls used first or saved | 100% | 0% | 0% |
| Never waits for the Last Stands to end | 99% | 1% | 0% |
| Only one plain spell per body per round | 100% | 0% | 0% |
| Area spells reach 50% of the bodies | 89% | 2% | 9% |
| Area spells reach 50% and the caster never waits | 76% | 13% | 11% |
| No Last Stand on either side | 99% | 1% | 0% |
| One plain spell, DC 8 lower, always acting last | 93% | 7% | 0% |
| DR 20 instead of 10 on both sides | 100% | 0% | 0% |
| **All casters fire when the first Last Stand ends** | **32%** | **68%** | 1% |

Against the Sword Saint as built the Diviner wins 97 to 100% in every case that was run again.

The ranking stands and most cases got better, but one got worse. With these numbers the enemy's Last Stands start about 1.4 seconds apart, not 0.1. A second volley fired as one block at the first one that ends hits bodies that are still protected, and is wasted. **So stagger the second volley**, or simply keep casting: even never waiting wins 99%.

So the answer depends on three things: that Last Stand works on clones, which the log now supports, that the player times the second volley, and that the area spells reach most of the enemy bodies. Poor timing and poor reach together hand the win to the improved Sword Saint; the current Sword Saint loses in every tested case. Without Last Stand the improved Sword Saint won in the first calculation, because it acts first and opens with six Tsunami scrolls. With the measured numbers the Diviner wins that case too: it has more HP and better saves than assumed.

## Against the single builds

One body with 400 HP, DR 10, critical and fire immunity and Last Stand, against six Swarm bodies; 3,000 runs (calculated). First number: when it drops into Last Stand. Second: when it is dead.

| Opponent | Sword Saint Swarm | Diviner Swarm | Kineticist Swarm |
|---|---|---|---|
| Lich, initiative 62 (its phylactery adds one full refill) | 4.2 s / 16.2 s | 4.5 s / 16.5 s | 3.2 s / 15.3 s |
| Aeon, initiative 65, Edict of Invulnerability up | 9.6 s / 21.6 s | **4.1 s / 16.1 s** | 4.1 s / 16.1 s |
| Trickster, initiative 57, Trick Fate making its saves succeed | **4.2 s / 16.2 s** | 5.3 s / 17.3 s | 2.9 s / 15.0 s |

Every Swarm beats all three in this table, but **the Lich in it is out of date and nobody hits back**: it is the first version of his guide, with initiative 62 and without Feast of Blood, Restore Undead and the silence of Deadly Magic. On the [duel score sheet](duel-score-sheet.md), where both sides act, both Lich builds beat both Swarms; the Aeon and the Trickster lose to both, as here. The Diviner is much better against the Aeon, because the Edict stops picks and Feast but not fire, acid, cold or sonic areas. The Sword Saint is a second faster against the Trickster.

## Divination Wizard Swarm: the build

The character was created in game on 2026-12-22. **Its real picks, gear, prepared spells, buffs and hotkeys are on [its own page](swarm-diviner.md), which wins where the two differ.** This section is the plan it was built from; the feat table is corrected.

| Field | Choice |
|---|---|
| Race | Dhampir, Vetala-Born: +2 DEX, +2 INT, −2 WIS |
| Class | Wizard at every level, no archetype |
| Arcane school | Divination; opposition schools Enchantment and Necromancy |
| Arcane bond | Hare familiar: +4 initiative, copied to the clones |
| Background | Pickpocket: +2 initiative |
| Alignment | Neutral Evil (Draven's Hat needs a non-good wearer) |
| Ability increases | INT at 4, 8, 12, 16 and 20: INT 24 before the Swarm and items |

Keep Evocation (Meteor Swarm), Conjuration (Tsunami, Dimension Door), Transmutation (Fiery Body) and Abjuration (Mind Blank, Greater Dispel Magic) at normal cost.

| Ability | Bought | After race | Cost |
|---|---:|---:|---:|
| STR | 7 | 7 | −4 |
| DEX | 16 | **18** | 10 |
| CON | 16 | **16** | 10 |
| INT | 17 | **19** | 13 |
| WIS | 10 | 8 | 0 |
| CHA | 7 | 7 | −4 |

Total cost 25.

### Feats

| Level | Feat | Wizard bonus feat |
|---:|---|---|
| 1 | **Improved Initiative** | **Spell Focus: Conjuration** |
| 3 | Toughness | — |
| 5 | Dispel Focus | **Selective Spell** |
| 7 | Greater Dispel Focus | — |
| 9 | Great Fortitude | — |
| 10 | — | **Greater Spell Focus: Conjuration** |
| 11 | Combat Casting | — |
| 13 | Spell Focus: Abjuration (needed for the next one) | — |
| 15 | Spell Specialization: Dispel Magic, Greater | **Quicken Spell** |
| 17 | Lightning Reflexes | — |
| 19 | Iron Will | — |
| 20 | — | Empower Spell |

### Mythic

| MR | Pick | Path |
|---:|---|---|
| 1 | **Last Stand** | First Ascension: Bit of Fun |
| 2 | **Improved Initiative (Mythic)** | — |
| 3 | **Inspirational Leader** | Any base path; its features are lost at MR8 |
| 4 | Spell Focus (Mythic): Conjuration | — |
| 5 | **Favorite Metamagic: Selective** | — |
| 6 | Expanded Arsenal: Evocation | — |
| 7 | Ascendant Element: Fire | — |
| 8 | Toughness (Mythic) | **Switch to Swarm-that-Walks**; one clone |
| 9 | Enduring Spells | Eye of the Swarm; two clones |
| 10 | Extra Mythic Ability: Greater Enduring Spells | The Swarm; five clones |

- **Favorite Metamagic: Selective** is what makes the build possible: Selective costs +1 level, so without it a Selective Tsunami would need a level-10 slot. Selective spares the caster's own bodies.
- **Expanded Arsenal** gives Meteor Swarm the Conjuration focus bonuses.
- **Ascendant Element: Fire** lets Meteor Swarm burn through fire resistance and immunity, an enemy Fiery Body included.
- **Inspirational Leader** gives +6 initiative and concentration to allies within 50 feet. With six bodies carrying it, everybody has it.
- **Greater Enduring Spells** makes buffs that last longer than 5 minutes last 24 hours, so most buttons are pressed once a day.

### Numbers

| | Main | Clones |
|---|---|---|
| Initiative | 77 | 77 with the Ring of Guiding Star, others 72 to 73 |
| INT | 59 | 51 with a Flawless Headband, 49 with a +6 one |
| Tsunami DC | About 47 | About 41 to 43 |
| Meteor Swarm DC | About 47 | About 41 to 43 |
| Level-9 slots | 8 + 1 Divination | 7 + 1 Divination |
| Concentration | About +54 | About +50 |

Initiative: 20 fixed (Wizard 20) + 10 Forewarned + 4 familiar + 2 Pickpocket + 4 Improved Initiative + 10 Improved Initiative (Mythic) + 17 DEX + 6 Inspirational Leader, and 4 from Wind Breath or the ring.

### Prepared spells, each body (plan)

| Level | Slots used |
|---:|---|
| 9 | Foresight (Divination slot), Fiery Body, Selective Tsunami ×4, Selective Meteor Swarm ×2 (main ×3) |
| 8 | Mind Blank, **Quickened Dimension Door** ×2, the rest free |
| 7 | Free choice; not needed for the plan below |
| 6 | Greater Dispel Magic ×3, True Seeing |
| 5 to 1 | Stoneskin, Dimension Door ×2, Protection from Energy, Communal (cold, then acid), Haste on one body, Mirror Image ×2, Shield, Mage Armor |

About 4 level-9 area spells per body are used in one duel (22 for the whole side, calculated), so there is a reserve.

### Gear (plan)

The real gear is better than this plan: two Quarterstaffs of the War Mage, a Dagger of the Betrayer, three Robes of Determination and the Heartstone of the Night Hag Queen raise the DCs ([full table](swarm-diviner.md#gear)).

| Item | Copies | Who |
|---|---:|---|
| Razmir's Mask, Draven's Hat, Sin Mage's Staff, Wind Breath, Cloth of Heavy Fortification, Boots of Perfect Grounding | 1 each | Main |
| Grandmaster's Rod (Empower and Maximize, 3 a day) | 2 | Main and clone 5 |
| Greater Quicken Metamagic Rod (3 a day) | 4 | Clones 1 to 4 |
| Ring of Guiding Star | 1 of 2 | Clone 1 |
| Gloves of Enduring Wizard | 2 | Main and clone 1 |
| Flawless Headband of Mental Perfection +8 | 3 with drops | Clones 1 to 3; clones 4 and 5 Headband of Vast Intelligence +6 |
| Flawless Belt of Physical Perfection +8 | 3 with drops | Main, clones 1 and 2; the others Belt of Physical Perfection +6 |
| Flawless Cloak of Resistance +7 | 3 with drops | Main, clones 1 and 2; the others +5 |
| Bracers of Armor +8, Ring of Protection +6, Amulet of Natural Armor +5 | One per body | Everybody, as far as the [counts](item-availability.md) go |

Nothing here is above the counts in [item availability](item-availability.md). The three "with drops" rows need the named enemy drops, as for the Sword Saint.

## How to play it

1. **Preparation.** Create the clones first. Equip each one, make the Selective and Quickened versions in each spellbook, memorize, rest. Then buff: Fiery Body, Foresight, Mind Blank, Stoneskin, Protection from Energy, Communal and the short ones last. Swarm Feast on for all six.
2. **Start.** Pause. Give every body Selective Tsunami as its standard action, clicked on the **ground** at the enemy group (a click on an enemy does nothing). Clones 1 to 4 also cast a second one through the Quicken rod, the main casts one free through the mask. Main and clone 5 use the Grandmaster's Rod on the standard cast.
3. **Second 6 to 8.** The first volley and the first Feast tick drop the enemy bodies to 1 HP. **Now stop casting damage**: Last Stand makes them unkillable for 12 seconds. Move out of their aura with Dimension Door, or dispel, or simply wait.
4. **Second 16 to 18.** Start the second volley so that it lands just after the 12 seconds end. One caster aims at the first Last Stand that ends, the rest at the moment when three or more have ended.
5. **Spread matters on both sides.** Own bodies standing together are all hit by an enemy Tsunami, and enemy bodies that spread out cost the most casts.

Dimension Door, Mass takes allies within 10 feet along. Leaving the enemy's 50 feet removes the Feast buff, and its 6 seconds start again after returning (read). Meteor Swarm still reaches from 51 to 90 feet. In the simulation this is not needed against a Sword Saint and slightly worse than standing still; it is the answer to an enemy with stronger auras or more healing.

## Ease of play

| | Sword Saint Swarm | Diviner Swarm |
|---|---|---|
| Before the fight | Two buff buttons | Memorizing on six bodies once, then the buff buttons |
| Orders in the first round | 1 attack order for everybody | 11 to 12 spells, each placed on the ground |
| Orders in the whole duel | 1 to 3 | About 22 spells in 2 to 3 pauses, and a wait of about 10 seconds in the right place |
| Automatic ability | Arcane Accuracy | None useful |
| A wrong click costs | One weaker attack round | A friendly hit without Selective, or a volley wasted on Last Stand |
| Badly played, against the improved Sword Saint | — | Still 58 to 83% |

Pausing is allowed and costs nothing, so this is work, not a disadvantage in the rules. One plain spell per body per round, without rods and mask, is already enough for 94%.

## Improvements for the Sword Saint

Together these beat the current build in every simulated duel and cost little elsewhere. The Sword Saint still loses to the Diviner with them.

1. **Inspirational Leader** instead of Magic Nullification at MR9: +6 initiative for every body (84 / 77 to 81). Magic Nullification removes the owner's own buffs, and by the code it lets spells under a Grandmaster's Rod or the Lich's Deadly Magic through ([list](swarm-sword-saint.md#magic-nullification)).
2. **Scroll of Tsunami, one per body**, as the opening. Use Magic Device is about +30 with The Swarm's CHA against DC 29, so it cannot fail; the cast takes 2 seconds, Fortitude DC 23. Count: 5 to 6 without random drops. Scroll of Clashing Rocks (8 copies) is the reserve.
3. **Swarmbane Clasps on the five clones** against another Swarm: a hit goes from about 10 to about 41 before DR, and criticals work again. At least 7 copies exist. Like every item it is chosen before the opponent is known, so it costs the clones' Amulet of Natural Armor +5 in every duel. The main keeps Wind Breath and has Bane of Spirit.
4. **Protection from Energy, Communal (fire)** from a scroll: the Magus list has no energy protection, and Meteor Swarm is mostly fire.

For the owner's existing character Fan, points 2 to 4 are possible now. Point 1 is a mythic pick and needs a new character, because retraining is not allowed.

**Can Fan become the Diviner?** No. The 20 class levels are taken and retraining is excluded, so the Diviner needs a new character. The same items can be reused only inside its own playthrough.

## New evidence from the combat log

Read from the log of the lost Dominator fight and the later fights of 2026-12-22.

- **Last Stand holds on clones.** In attempt 2, Tsunami dealt 388 and 408 damage to two clones with 348 maximum HP. The log prints "dies!" for every unit that dies, the party included (read in the code), and there is no such line for any body in any fight. The clone hit for 408 made another weapon attack afterwards. So "two dead from full HP" in the [record of that fight](swarm-sword-saint-ie-character-plan.md#coloxus-dominator-fight-2026-12-22) was most likely Last Stand at 1 HP. The 12-second expiry has still not been seen.
- **Spell Turning works in game.** Razmir's Mask turned back Enslave Soul (Kalavakus), Devour twice (Vavakia) and Studied Target (Painajai). It also "reflects" the main's own Arcane Accuracy back to himself, which changes nothing.
- **Tsunami's 1.5 is real:** "24d6 (×1.5)" with the label Vulnerability, on three clones.

## Not checked, and the test that settles it

Settled by the [test fight](swarm-diviner.md#test-fight-the-vavakia-group) and the level-ups of 2026-12-22: Selective spares the own clones; a body with a Quicken rod casts more than one spell in a round; Meteor Swarm is on the level-up list. Tsunami also pushes its targets away, which can carry them out of Swarm Feast.

| Open point | Effect if wrong | Test in game |
|---|---|---|
| Does the mask's free spell run at the same time as a standard and a quickened one? | If one after the other: Diviner still 98 to 100% | Give all three on one pause, compare the times in the log |
| Does Last Stand end after 12 seconds on a clone, and does the clone then die? | The timing of the second volley depends on it | Let a clone take lethal damage twice in a hard fight and read the log |
| Do the clones live on when the main dies? | Focusing the main would decide every mirror | No removal found in the code; needs a fight in which the main dies |
| Does Dimension Door, Mass take all five clones? | Only the moving variant suffers | Cast it with the group close together |
| Does the mask make a scroll free? | The Sword Saint loses one of seven opening scrolls | Read a scroll with the mask on |
| How well can a player spread six bodies against area spells? | At 50% reach the Diviner drops to 80 to 86% | Only a real duel shows it |
| Can Scroll of Tsunami be crafted? | More scrolls for the Sword Saint | Camp crafting list with a Wizard who has Scribe Scroll |

The test proposed here, a new Diviner against the Vavakia group, was done on 2026-12-22 and won ([result](swarm-diviner.md#test-fight-the-vavakia-group)).

## Sources

Game files of Steam build 20212986, read on 2026-12-22: blueprints of the Swarm path, clones, Last Stand, the spells, feats, mythic picks and items named above, and the code of `UnitCombatPrepareController`, `UnitUseAbility`, `UnitConcentrationController`, `RuleCheckConcentration`, `SpellTurning`, `UnitHealthGuard`, `UnitLifeController` and `UnitLifeStateChangedLogThread`. The save "Fan Swarm READY Auto Arcane Accuracy" (since replaced) and `combatLog.txt` of 2026-12-22. Build numbers of the other builds: [Swarm Sword Saint](swarm-sword-saint.md), [Lich](lich-divination-wizard.md), [Aeon](aeon-divination-wizard.md), [Trickster](trickster-sword-saint.md), [score sheet](duel-score-sheet.md).
