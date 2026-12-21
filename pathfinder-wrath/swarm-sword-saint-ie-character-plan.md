# Swarm Sword Saint — Inevitable Excess character plan and creation log

Build source: [swarm-sword-saint.md](swarm-sword-saint.md) (INT Sword Saint 20 / Swarm-that-Walks MR10), the top-scoring build in [../README.md](../README.md).

Game: Pathfinder: Wrath of the Righteous – Enhanced Edition, Steam build 20212986, Inevitable Excess DLC (Steam DLC 1889980) installed.

The character "Fan" was created and levelled in game on 2026-12-21. This page records what the game actually did, every pick that was made (including the mythic-path picks and spells that were later replaced) and where the game differed from the guide.

## How Inevitable Excess actually starts a new character

Checked in game on 2026-12-21. The guide assumed a creator that starts at level 20 / MR10 and lets you pick Swarm-that-Walks there; that is not what happens.

- **Creation is at level 1.** "Create new character" opens the normal level-1 creator (race, class, background, point buy, level-1 feats, skills and spells). After the intro, a **LEVEL-UP** dialog offers class levels up to 20 and mythic ranks 0 → 10. Each "+" or "M" press runs one ordinary level-up, so all 20 class levels and all 10 mythic ranks are picked one at a time. Doing the class levels first means Improved Critical (level 11) is in place before Improved Critical (Mythic) at MR4.
- **The creator defaults to Normal difficulty.** Change it afterwards in Options → Difficulty.
- **MR1–MR2: Mythic Hero only.** Every other path is greyed out. MR1 gives the First Ascension (Bit of Fun) and a mythic ability; MR2 gives Hard to Kill, Creative Approach and a mythic feat.
- **MR3: a base path must be chosen.** Aeon, Angel, Azata, Demon, Lich, Trickster and Legend are selectable; **Swarm That Walks, Devil and Gold Dragon are greyed out** and clicking them does nothing. The MR3 page cannot be finished without a path.
- **MR8: Swarm That Walks becomes selectable**, together with Gold Dragon and the path already taken.
- **Switching to Swarm at MR8 replaces the earlier path's ranks.** The sheet changed from "Mythic Hero 2 / Trickster 5" to "Mythic Hero 7 / Swarm That Walks 1" (3 at MR10).
  - Kept: the mythic ability or mythic feat picked at every rank (Last Stand, Ever Ready, Unrelenting Assault, Abundant Arcane Pool and the mythic feats), plus the Mythic Hero features Hard to Kill and Creative Approach.
  - Lost: the MR3–7 path's own features. For Trickster that is every trick, the Trickster Sneak Attack and the whole Trickster spellbook (the spellbook disappeared from the spells panel and the Spellbook tab shows only Magus).
  - So the MR3 path choice only matters while playing at MR3–7. Trickster was used here.
- **MR9 adds a portrait step** that offers the Swarm portrait; the human portrait was kept.
- **Swarm Size was 0 right after the level-ups** (+4 bonuses, SR 25) and **became 15 when the opening dialog ended** (confirmed in game and in the save file on 2026-12-21: Swarm strength 12,100, scale 15).
  - The dialog: from the start platform walk up the ruined corridor to the upper left; a voice says "Excess detected. Verbal exchange initiated." and asks the Commander to come to the fortress entrance. Any answer that ends it works ("Fine. Let's meet at the entrance to Threshold." was used).
  - Why: when that dialog ends, it starts the etude `Threshold_IndoorStart_Recruit`. A run-once trigger there gives the start effect (`SwarmDLC1StartBuff`, +12,100 Swarm strength) only if the etude `PlayerIsLocust` is playing (the player already has the Swarm-that-Walks class) and Chapter 6 has not started.
  - **Order matters:** take Swarm at MR8 in the level-up dialog **before** walking into that opening dialog. The trigger runs only once, so by the game data a character who ends the dialog first and switches to Swarm later never gets the 12,100 (not tested).

## Creator choices (as made)

| Field | Choice |
|---|---|
| Name, portrait, voice | Fan; Asian male human portrait; male "Confident" voice; default appearance |
| Race | Human (+2 INT, bonus feat) |
| Class | Magus, archetype Sword Saint, at all 20 levels; chosen weapon Heavy Pick |
| Background | Street Urchin → Pickpocket (+2 initiative) |
| Alignment, deity | Neutral Evil, Atheism |
| Point buy (25) | STR 13, DEX 14, CON 16, INT 17 (19 with race), WIS 8, CHA 7; 0 points left |
| Ability increases | INT at 4, 8, 12, 16, 20 (INT 24 at level 20) |
| Skills | +1 each level to Use Magic Device, Perception, Knowledge (Arcana), Mobility and Knowledge (World); spare points to Stealth; at level 20 the ten points left after those six reached their cap went to Trickery (the guide does not say where they go) |

## Creation log (2026-12-21)

### Class levels 1–20

| Level | Feat, arcana or ability score | Magus spells learned | Notes |
|---:|---|---|---|
| 1 | Power Attack; Human bonus: Improved Initiative; Weapon Focus: Heavy Pick (chosen weapon) | Shield, Grease, Enlarge Person, Reduce Person, Magic Weapon, Expeditious Retreat, Shocking Grasp | |
| 2 | — | True Strike, Vanish | |
| 3 | Dispel Focus; arcana Arcane Accuracy | Burning Hands, Magic Missile | |
| 4 | INT 20 | Blur, Mirror Image | |
| 5 | Greater Dispel Focus; bonus Blind Fight | Cat's Grace, Frigid Touch | |
| 6 | Arcana Enduring Blade | Invisibility, **Glitterdust** | Resist Energy is not on the in-game Magus list |
| 7 | Weapon Specialization: Heavy Pick | Haste, Greater Magic Weapon | |
| 8 | INT 21 | Displacement, Vampiric Touch | |
| 9 | Outflank | Greater Animal Aspect, Blink | |
| 10 | — | Dimension Door, Greater Invisibility | |
| 11 | Improved Critical: Heavy Pick; bonus Improved Blind Fight | Shield of Dawn, Stoneskin | Perception 11 ranks, enough for Improved Blind Fight |
| 12 | INT 22; arcana Ghost Blade | Mass Enlarge Person, Mass Reduce Person | |
| 13 | Spell Focus: Abjuration | Vampiric Shadow Shield, Baleful Polymorph | |
| 14 | — | Cone of Cold, Cloudkill | |
| 15 | Greater Weapon Focus: Heavy Pick; arcana Quickened Magic | Fire Snake, Elemental Body II | |
| 16 | INT 23 | Greater Dispel Magic, True Seeing | |
| 17 | Spell Specialization: Greater Dispel Magic; bonus Greater Weapon Specialization: Heavy Pick | Walk through Space, Transformation | From here every level-up adds a "Spell Specialization" step; Greater Dispel Magic was re-selected each time |
| 18 | Arcana Bane Blade | Chain Lightning, Sirocco | |
| 19 | Greater Blind Fight | Mass Cat's Grace, Mass Bull's Strength | |
| 20 | INT 24 | Elemental Body III, Mass Bear's Endurance | 10 spare skill points to Trickery |

At level 20, before any mythic rank: HP 183, INT 24; Mobility +22, Trickery +16, Stealth +26, Knowledge (Arcana) +30, Knowledge (World) +30, Perception +19, Use Magic Device +21.

### Mythic ranks 1–10

| MR | Path | Mythic ability or feat | Other path picks | Trickster spells learned (lost at MR8) |
|---:|---|---|---|---|
| 1 | Mythic Hero | Last Stand | First Ascension: Bit of Fun | — |
| 2 | Mythic Hero | Improved Initiative (Mythic) | Hard to Kill, Creative Approach (automatic) | — |
| 3 | Trickster | Ever Ready | Trick: Perception 1; Sneak Attack | Level 1: Feather Step, Vanish, Expeditious Retreat |
| 4 | Trickster | Improved Critical (Mythic): Heavy Pick | Trick: Knowledge (World) 1; improved trick: Perception 2 | Level 1: Grease. Level 2: Mirror Image, Cat's Grace |
| 5 | Trickster | Unrelenting Assault | Trick: Infuse Magic Device (the Use Magic Device trick); Sneak Attack | Level 1: Reduce Person. Level 2: Blur. Level 3: Slow, Hold Person |
| 6 | Trickster | Weapon Focus (Mythic): Heavy Pick | Trick: Knowledge (Arcana) 1; improved trick: Knowledge (World) 2 | Level 1: Shocking Grasp. Level 2: Invisibility. Level 3: Displacement. Level 4: Greater Invisibility, Rainbow Pattern |
| 7 | Trickster | Abundant Arcane Pool | Trick: Lore (Religion) 1; greater trick: Knowledge (World) 3; Sneak Attack | Level 2: Eagle's Splendor. Level 3: Stinking Cloud. Level 4: Greater Chameleon Stride. Level 5: Dominate Person, Feeblemind |
| 8 | Swarm That Walks | Power Attack (Mythic) | Swarm Form, Host of the Great Swarm, Devour, Swarm Infest, Swarm Feast, Swarm Clone | — |
| 9 | Swarm That Walks | Magic Nullification | Eye of the Swarm, Swarm Clone; portrait step (kept the human portrait) | — |
| 10 | Swarm That Walks | Weapon Specialization (Mythic): Heavy Pick | The Swarm, Swarm Clone | — |

The Trickster ranks also granted fixed spells automatically (Summon Monster 0, Bear's Grace, Fish Missile, Breath of Money, Glorious Beard, Almost Greater Invisibility, Hallucinogenic Cloud, Summon Small/Medium/Greater Beer Elemental, Summon Lager Beer Elemental, Summon Greasly Bear, Microscopic Proportions, Phantasmal Healer, Rain of Halberds). All of these went with the Trickster spellbook at MR8.

Each rank from MR2 also added a summon ability (Summon Will-o'-Wisp at MR2; Summon Nixie Prankster and Sneaky Quack at MR3; Summon Redcaps at MR4; Summon Wild Hunt Archer, Scout and Wild Hunt at MR5–7).

The Mythic Path page after the switch (read on a clone, which copies the main character, on 2026-12-21) lists what stayed: MR1 Last Stand, Bit of Fun, Bypass Epic Damage Reduction; MR2 Creative Approach, Hard to Kill, Improved Initiative (Mythic), Summon Will-o'-Wisp; MR3 Ever Ready; MR4 Improved Critical (Mythic) (Heavy Pick); MR5 Unrelenting Assault; MR6 Weapon Focus (Mythic) (Heavy Pick); MR7 Abundant Arcane Pool; MR8 Swarm Form, Power Attack (Mythic), Host of the Great Swarm, Devour, Swarm Clone, Swarm Feast, Swarm Infest; MR9 Eye of the Swarm, Magic Nullification, Swarm Clone; MR10 Weapon Specialization (Mythic) (Heavy Pick), The Swarm, Swarm Clone. So **Bit of Fun and Summon Will-o'-Wisp were kept**; the Trickster summons from MR3–7 are gone with the rest of the Trickster path.

### Final state (level 20 / MR10, before the opening scene)

| | |
|---|---|
| Classes | Sword Saint 20; Mythic Hero 7, Swarm That Walks 3 |
| Ability scores | STR 17, DEX 18, CON 16, INT 28, WIS 12, CHA 11 (Swarm Size 0: +4 to all but CON) |
| Defense | HP 253; AC 27, touch 23, flat-footed 14; Fortitude +15, Reflex +10, Will +13; SR 25; CMD 41 |
| Initiative | +29 |
| Skills | Athletics +6, Mobility +27, Trickery +21, Stealth +31, Knowledge (Arcana) +35, Knowledge (World) +35, Lore (Nature) +4, Lore (Religion) +4, Perception +24, Persuasion +3, Use Magic Device +26 |

### State after the opening dialog (Swarm Size 15, no items)

| | |
|---|---|
| Swarm | Strength 12,100, Size 15 (counter above the action bar: "12100/15") |
| Ability scores | STR 32, DEX 33, CON 16, INT 43, WIS 27, CHA 26 (+19 from the Swarm to all but CON); the same as the guide's "clone without items" row |
| Defense | HP 328; AC 41, touch 37, flat-footed 14; Fortitude +15, Reflex +17, Will +20; SR 40; DR 5; CMB +26, CMD 63 |
| Offense | Initiative +43; base attack +15/+10/+5; heavy pick +24/+19/+14, 1d6+20, critical 19-20 ×7 |
| Skills | Athletics +14, Mobility +34, Trickery +28, Stealth +38, Knowledge (Arcana) +42, Knowledge (World) +42, Lore (Nature) +11, Lore (Religion) +11, Perception +31, Persuasion +11, Use Magic Device +34 |

### Clones at Size 15 / MR10 (checked 2026-12-21)

- **Swarm Clone** sits in the ability column on the left of the screen. Tooltip: full-round action, target Personal; one clone per three points of Swarm size, but no more than one at MR8, two at MR9 and five at MR10.
- **One cast made five clones**: the party bar went from one portrait to six, and the log showed "Fan uses ability: Swarm Clone" once. The save file lists five spawned clones (`UnitPartLocustClonePets`, 5 references).
- Each clone is named "Knight Commander" and is a level-20 Magus (Sword Saint) / MR10 Swarm That Walks with the same mythic page as the main.
- Each clone without items: STR 32, DEX 33, CON 16, INT 43, WIS 27, CHA 26; HP 328; initiative +43; SR 40; unarmed attacks +26/+21/+16 for 1d3+11.
- Differences from the main: AC 21, touch 21, flat-footed 10 and CMD 47 (the main has AC 41 and CMD 63; Canny Defense needs the heavy pick in hand), and no DR (the main shows DR 5).
- Each clone has the full Magus spellbook but nothing prepared (seven empty level-6 slots, as the guide's unequipped-clone row says). They need items, a rest and their own preparation.
- Each clone portrait shows a yellow "M" mark; what it means was not checked.

### Clone check (2026-12-22)

Loaded state: the "Size15 5Clones" save (Threshold, five clones in the party, nothing equipped). Nothing was saved afterwards.

| Check | Main | Each clone |
|---|---|---|
| Swarm abilities | Swarm Clone, Swarm Feast, Swarm Form, Swarm Infest, Devour, Magic Nullification | The same without Swarm Clone |
| Arcane pool (Arcane Accuracy counter) | 29 | **17** |
| Arcane Weapon Enhancement counter | 14 | 8 |
| Quickened Magic | 3 | 3 |
| Bit of Fun | 3 | 3 |
| HP | 328/328 | 328/328 |

- **Swarm Feast tooltip:** "every round, all enemies in the area take (4 plus your swarm size)d6 physical damage", 50-foot radius, and 50% miss chance for ranged attacks against you; it cancels Swarm Form and Swarm Infest. Swarm Infest: 8d8 + 2d8 per point of size (38d8 at Size 15), Will DC 15 + 2 × MR.
- **Feast on several bodies at once:** turned on for the main and two clones in turn; none switched another off, and the swarm effect covered all three.
- **Stacking, from the game files:** the Feast aura (`SwarmFeastArea`, enemies only, 50 feet, no spell resistance) gives each enemy inside it `SwarmFeastEnemyBuff`, which has Stacking "Stack" and its UniqueBuff component disabled. Its round action deals the d6 damage (Physical, bludgeoning, piercing and slashing). So an enemy inside six auras carries six buffs and takes six separate rolls.
- **Not done:** no hostile unit was in reach. The only enemy-looking unit near the opening, a Balor by the gate, offers only a "Touch" interaction that did nothing, so this check has no combat log of the auras (the [Feast combat log](#feast-combat-log-2026-12-22) below has one). Camp could not be placed anywhere near the save point; the [rest check](#rest-check-2026-12-22) below settles the arcane pool question.

### Feast combat log (2026-12-22)

Fight: Calamitous Keketar, the first fight of Inevitable Excess. It is in the Threshold outdoor area (`DLC1_ThresholdOutdoor`), south of the camp, past the fenced stakes and up the slope. Reaching it needs the Valmallos dialog first (answers 2, 4, 5), which starts "A Threat to This World". A manual save just before the trigger, **"Fan Swarm FeastTest Before Keketar"**, allows the test to be repeated. Swarm Feast was switched on for the main and all five clones before the fight; the clones were still unequipped.

| Feast pulse | Five clones ("Knight Commander") | Main ("Fan") | Total after DR |
|---|---|---|---:|
| First logged | 61, 53, 44, 53, 46 | 43 | 300 |
| Second logged | 49, 47, 47, 66, 53 | 69 | 331 |
| Last | 49 (the others scrolled past) | 45 | the Keketar dies |

- Every entry's tooltip reads "19d6 - 15 … Bludgeoning, Piercing, Slashing; Source: Swarm Feast; -15: Damage Reduction 15 / Lawful". For example, roll 76 gave 61, and roll 58 gave 43.
- **Result:** each body's aura rolls its own 19d6 against the same enemy in the same pulse, and damage reduction is subtracted from each roll separately. This confirms the stacking read from the game files.
- The line just before "Calamitous Keketar dies!" is the main's Feast entry, so a Feast pulse killed it.
- The Keketar's Claw, Bite and Tail hits on the main each dealt 0 damage. The tooltip of a Tail critical hit reads "4d8 + 31 (×2) = 0 Bludgeoning … (Immune): Eye of the Swarm". This is the swarm weapon protection that Eye of the Swarm grants (`SwarmDamageResistance`, Diminutive or smaller): it stops weapon damage, natural attacks and critical hits included.
- The clones attacked with unarmed strikes, dealing 12-15 after DR when they hit; its touch AC was 42. Every heavy-pick attack by the main that the log showed missed.
- **Not checked:** the Keketar's HP, and how many pulses the fight took. The game window lost focus several times, so elapsed time does not count rounds.

### Rest check (2026-12-22)

Done right after the Keketar fight, in the same area; nothing was saved afterwards. Camp can be placed on the open ground south-west of the camp tents (the camp outline turns green there).

| Moment | Main | Each clone |
|---|---|---|
| Before resting | 29 | 17 |
| After the first rest | 29 | 17 |
| Clone 1 spends 1 point (Arcane Accuracy) | 29 | 16 for clone 1, 17 for the others |
| After the second rest | **37** | **37** |

- Arcane Weapon Enhancement's counter followed the same pattern, rising from 14 (main) and 8 (clones) to 18 on every body.
- **Result:** a rest fills a clone's arcane pool to the same cap as the main's. The cap is half the Sword Saint level (10), plus the INT modifier (+17 at INT 45), plus Abundant Arcane Pool (MR 10): 37. The 17 a clone starts with is only its starting amount.
- The first rest changed nothing on any body, the main included. During it a scripted Deskari dream appeared (answers chosen: 4, then 1), and it returned to the map without the usual summary screen. The second rest was an ordinary one: its summary read "The rest took 0d 9h". After a first rest in Inevitable Excess, check the counters and rest again if they did not move.
- At this point every body (the main and clone 5 checked on the character sheet) showed STR 34, DEX 35, CON 18, INT 45, WIS 29, CHA 28 and HP 348. That is 2 more on every score and 20 more HP than at the clone check. The main gained the same HP when the Valmallos dialog granted the Accord of Balance, so the Accord probably applies to the clones as well.
- After the rests, clone 5's effect list showed Swarm Form, not Swarm Feast; the other bodies were not checked. Turn Feast back on for every body after resting.
- The camp screen offered roles to the main only; the clones do not take camp roles.

### Coloxus Dominator fight (2026-12-22)

A lost fight in the Threshold outdoor area, up the slope from the camp: two Coloxus Dominators, one Kalavakus Marauder and one Vavakia. Read from the game's own text log ([where it is](requirements-and-settings.md#combat-log-on-disk)) and the Inspect window. Two attempts, both real time with pause, both with a naked party: the main had two plain heavy picks and nothing else, the clones had nothing, and nobody had a prepared buff. Attempt 1 was reloaded after the losses below. Attempt 2 was stopped on purpose with three clones down or nearly down and the main at 128/348, because it was already lost. The quicksave "Quicksave3 1" is just before the fight.

| Enemy | HP | AC / touch | SR | Saves (Fort / Ref / Will) | DR |
|---|---:|---|---:|---|---|
| Coloxus Dominator ×2 (`CR27_ColoxusCaster_DLC1`) | 1,037 each | 76 / 52 | 38 | +32 / +43 / +39 | 10/good |
| Kalavakus Marauder (`CR17_Prebuff_KalavakusAdvanced_DLC1`) | 816 | 91 / 62 | 28 | +36 / +32 / +29 | 10/good |
| Vavakia (`CR28_VavakiaMythic_DLC1`) | 2,071 | 76 / 39 (47 to 53 once its combat buffs are up) | 39 | +44 / +41 / +40 | 15/good and cold iron |

What killed the party:

| Attempt | Source | Damage per body (348 HP) |
|---|---|---|
| 1 | Anomaly Spell-Chain Lightning, one cast on all six bodies | 196 to five bodies, 96 to the one that saved |
| 1 | Vavakia's Breath Weapon | 156 to three bodies, 80 to the two that saved. 196 + 156 = 352, so a body that takes both is dead |
| 2 | Anomaly Spell-Tsunami | 408, 388 and 320 to three clones: two dead from full HP, one nearly dead |
| 2 | Anomaly Spell-Chain Lightning | 220 to the main |

- **Anomaly Spell.** Dominators are Anomaly casters. Per the ability text, whenever one uses a spell or spell-like ability, the Anomaly Spell also imitates a random spell: energy drain, tsunami, weird, polar ray, insanity, chain lightning or elemental assessor, or summons 1d4+1 Keketars. It only hits enemies.
- **How 408 comes about:** 24d6 rolled 91, ×1.5 swarm vulnerability = 136, plus 68 divine damage, ×2 for Unfair's damage to party. Tsunami and the breath get the ×1.5; Chain Lightning did not: (73 + 37) × 2 = 220.
- **Saves cannot help without gear.** The Anomaly Spell DC is 43 and the breath DC 48, against Will +19, Reflex +16 and Fortitude +14. Only a natural 20 passes.
- **SR 40 does nothing.** The Dominator's check is two d20, keeping the higher, + 50.
- **Eye of the Swarm did its job:** every Kalavakus bite, claw and gore dealt 0, and the party was immune to Enslave Soul and Mass Hold Monster.

Why the party could not win the race:

- **Half the auras were off.** Clones 3, 4 and 5 were in Swarm Form, left over from resting, so only three bodies dealt Feast damage in attempt 1. All six were switched on for attempt 2. Swarm Form is not useless: with Eye of the Swarm it dealt 144 and 72 back to the Kalavakus when that hit a clone in melee, but the Dominators and the Vavakia hurt the party with spells and the breath.
- **Feast alone is too slow.** About 56 per body per round after DR 10, so roughly 340 a round from six bodies against 1,037 HP: more than three rounds for one Dominator, and 4,961 HP in all.
- **Weapon attacks do not land.** The clones attacked at +21 unarmed and the main at +19 (two-weapon fighting -6, Power Attack -4, shaken -2) against touch AC 47. All 17 attacks in the two logs missed.

What to change, in this order:

1. Turn **Swarm Feast on for all six bodies** after every rest.
2. Turn **Magic Nullification on for all six bodies**. Its buff is immunity to all spells (`AddSpellImmunity`, `AllSpells`), and the Anomaly Spell is a spell-like ability. **Not tested yet:** whether it stops spell-like abilities and the Tsunami wave. It does not stop the Vavakia's breath, which is supernatural, and it strips the body's own spell buffs.
3. **Equip all six bodies** within the [item caps](item-availability.md).
4. Use **one heavy pick, not two**: the second pick costs the main 6 on every attack.
5. Spend Arcane Accuracy (+17 from INT) on full attacks; at touch AC 47 to 53 it is the difference between missing and hitting.
6. Do not bunch up near the Vavakia: the breath hit five of the six bodies.

### Final Magus spellbook (as shown in game)

| Spell level | Known spells |
|---:|---|
| 0 | Acid Splash, Daze, Dismiss Spell, Disrupt Undead, Flare, Ignition, Light, Ray of Frost, Touch of Fatigue |
| 1 | Burning Hands, Enlarge Person, Expeditious Retreat, Grease, Magic Missile, Magic Weapon, Reduce Person, Shield, Shocking Grasp, True Strike, Vanish |
| 2 | Blur, Cat's Grace, Frigid Touch, Glitterdust, Invisibility, Mirror Image |
| 3 | Blink, Displacement, Greater Animal Aspect, Greater Magic Weapon, Haste, Vampiric Touch |
| 4 | Dimension Door, Greater Invisibility, Mass Enlarge Person, Mass Reduce Person, Shield of Dawn, Stoneskin |
| 5 | Baleful Polymorph, Cloudkill, Cone of Cold, Elemental Body II, Fire Snake, Vampiric Shadow Shield |
| 6 | Chain Lightning, Elemental Body III, Greater Dispel Magic, Mass Bear's Endurance, Mass Bull's Strength, Mass Cat's Grace, Sirocco, Transformation, True Seeing, Walk through Space |

### Difficulty and save

- Options → Difficulty → **Unfair** preset, accepted and saved: critical hits Normal; Death's Door off; dead companions rise after combat off; remove negative effects on rest off; remove controlling effects after combat on; auto level-up off; enemy stat adjustments "Moderately stronger enemies"; damage to party 2.0; number of enemies Increased; additional enemy behaviors on; speed depends on carried weight on; weather Heavy; character retrain off.
- **Crusade automode is On** and Crusade management difficulty is Standard; both are greyed out (locked) in this game.
- This is the plain Unfair preset. The older Quicksave3 used Unfair with custom tweaks (stats adjustment StrongImprovement, enemy difficulty Normal, auto level-up off, respec off); those tweaks were not copied.
- Saved as **"Fan Swarm SwordSaint L20 MR10 Unfair"** (Threshold, 16 Arodus (VIII) 4715) in the "Fan - Inevitable Excess" group, before the opening dialog (Swarm Size 0); the game log showed "Game saved".
- After the opening dialog, saved again as **"Fan Swarm SwordSaint L20 MR10 Unfair Size15"** (file `Manual_15_Fan_Swarm_SwordSaint_L20_MR10_Unfair_Size15.zks`, 2026-12-21 21:56). The save file holds Swarm strength 12,100 and scale 15.
- After making the clones, saved again as **"Fan Swarm SwordSaint L20 MR10 Unfair Size15 5Clones"** (file `Manual_16_Fan_Swarm_SwordSaint_L20_MR10_Unfair_Size15_5Clones.zks`, 2026-12-21 22:15), with the five clones in the party. The save used for the fights after that is "Quicksave3 1" (2026-12-22 02:01), just before the [Coloxus Dominator fight](#coloxus-dominator-fight-2026-12-22).

## Differences from the guide

1. Inevitable Excess does not create a level-20 / MR10 character; it creates a level-1 character and the levels and ranks are taken one by one in a level-up dialog.
2. Swarm-that-Walks cannot be chosen at creation or at MR3, only at MR8. MR3–7 need another path, and that path's own features are replaced at MR8.
3. Resist Energy is not on the in-game Magus list; Glitterdust was learned at level 6 instead.
4. Size 15 does not come at creation or with the level-ups: the Swarm is at Size 0 until the opening dialog ends, and it only reaches Size 15 then if Swarm was already taken at MR8.
5. The guide does not place the spare skill points at level 20; they went to Trickery.
6. After Spell Specialization (level 17), each later level-up asks for the specialized spell again.
7. The creator defaults to Normal difficulty; Unfair was set afterwards.

## What is left to do in play

1. **Swarm Size 15: done** (2026-12-21). Next story step: go to the fortress entrance (objective "Final Barrier").
2. **Add gear with ToyBox**, not from the vendors, up to the number of copies one playthrough of the whole game gives ([requirements](requirements-and-settings.md#items), [counts](item-availability.md)). The kits for the main and the five clones are in the [guide](swarm-sword-saint.md#one-gear-allocation). Not done yet: on 2026-12-22 every body was still without gear.
3. **Clones: made** (five, 2026-12-21). Equip and buff each clone separately; clones copy no items or buffs.
4. **Prepare spells** per unit (base list in the guide), rest once.
5. **Default combat state**: Swarm Feast on, Spell Combat off. Magic Nullification off by default, but on against Anomaly casters (to be tested in the [Coloxus Dominator fight](#coloxus-dominator-fight-2026-12-22)).
6. **Replay the Coloxus Dominator fight** with gear and Magic Nullification, from a new save made just before it.
