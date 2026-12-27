# Swarm Sword Saint — Inevitable Excess character plan and creation log

Build source: [swarm-sword-saint.md](swarm-sword-saint.md) (INT Sword Saint 20 / Swarm-that-Walks MR10), the top-scoring build in [../README.md](../README.md).

Game: Pathfinder: Wrath of the Righteous – Enhanced Edition, Steam build 20212986, Inevitable Excess DLC (Steam DLC 1889980) installed.

The character "Fan" was created and levelled in game on 2026-12-21. This page records what the game actually did, every pick that was made (including the mythic-path picks and spells that were later replaced) and where the game differed from the guide.

Most useful parts: [current setup](#current-setup-2026-12-22) (gear, numbers, prepared spells), [buff groups](#buff-groups-in-buff-it-2-the-limit), [resting](#resting-and-abyssal-corruption), [won fight](#won-fight-2026-12-22), [saves](#difficulty-and-save). How to play the character is on its own page: [how to play](swarm-sword-saint-how-to-play.md).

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
- Each new clone is called "Knight Commander" until it is [given a name](#clone-names-and-mythic-rank), and is a level-20 Magus (Sword Saint) / MR10 Swarm That Walks with the same mythic page as the main.
- Each clone without items: STR 32, DEX 33, CON 16, INT 43, WIS 27, CHA 26; HP 328; initiative +43; SR 40; unarmed attacks +26/+21/+16 for 1d3+11.
- Differences from the main: AC 21, touch 21, flat-footed 10 and CMD 47 (the main has AC 41 and CMD 63; Canny Defense needs the heavy pick in hand), and no DR (the main shows DR 5).
- Each clone has the full Magus spellbook but nothing prepared (seven empty level-6 slots, as the guide's unequipped-clone row says). They need items, a rest and their own preparation.
- Each clone portrait shows a yellow "M" mark. It only asks for a name; the clones already are Mythic rank 10 ([details](#clone-names-and-mythic-rank)).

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

Fight: Calamitous Keketar, the first fight of Inevitable Excess. It is in the Threshold outdoor area (`DLC1_ThresholdOutdoor`), south of the camp, past the fenced stakes and up the slope. Reaching it needs the Valmallos dialog first (answers 2, 4, 5), which starts "A Threat to This World". The save made just before it was removed later, in the [clean-up of 2026-12-22](#difficulty-and-save). Swarm Feast was switched on for the main and all five clones before the fight; the clones were still unequipped.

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

**Won later the same day**: see [won fight](#won-fight-2026-12-22). This section is the record of the first two attempts.

A lost fight in the Threshold outdoor area, up the slope from the camp: two Coloxus Dominators, one Kalavakus Marauder and one Vavakia. Read from the game's own text log ([where it is](requirements-and-settings.md#combat-log-on-disk)) and the Inspect window. Two attempts, both real time with pause, both with a naked party: the main had two plain heavy picks and nothing else, the clones had nothing, and nobody had a prepared buff. Attempt 1 was reloaded after the losses below. Attempt 2 was stopped on purpose with three clones down or nearly down and the main at 128/348, because it was already lost.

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

Every point above was fixed before the next attempts: gear on all six bodies, prepared spells, Feast on, one heavy pick per body, Arcane Accuracy. That still was not enough, for the reason in the next section.

### Why the party lost before

With full gear a third attempt (a test, not saved) went well for the bodies that stayed: clone 5 hit the Kalavakus four times with Arcane Accuracy (+61 against touch 57), and an attack of opportunity by the main dealt 518. But **the main and clones 1 to 4 ran away in round 1**.

1. **Vavakia's Frightful Presence.** A 60-foot aura that acts every round: Will DC 55, then DC 50. The first failure makes a body Shaken, the second Frightened, and a frightened body flees. One success protects for 24 hours. The aura reaches farther than the party's 50 feet, so there is no safe place to attack from.
2. **"Immune to mind-affecting" does not help against mythic monsters.** They carry the hidden buff `MonsterMythicFeature3Buff` with `MythicReduceResistances`; with it, the game's `BuffDescriptorImmunity` check returns "not immune". So the +8 headbands and similar items do not stop this fear. **Condition immunity** (`AddConditionImmunity`: Greater Heroism, Remove Fear and the like) is a separate check and does work.
3. **Magic Nullification removed the cure.** It dispels its owner's own buffs every round, Greater Heroism included, so the two cannot be on together. What it stops, by the code: every spell and spell-like ability, Tsunami included, but not breath weapons, supernatural abilities, bursts around their caster and most lingering areas ([list](swarm-sword-saint.md#magic-nullification)).

### Won fight (2026-12-22)

The same four enemies on Unfair, played in real time with pause from the save "Fan Swarm READY" (since removed). The gear was less complete than now: no armor, gloves, second ring on clones 2 to 5, or glasses on clones 3 to 5. **All four died, no body was lost, and nobody ran away.** It took about 15 seconds of unpaused time after the first attack order, roughly three rounds.

What was different: Magic Nullification **off**, Greater Heroism on all six bodies (five potions, and the Boots of the Battle Herald on clone 4), and all six bodies always on one target.

| Order | Enemy | Touch AC in the fight | Damage dealt | What killed it |
|---:|---|---:|---:|---|
| 1 | Vavakia | 47 to 53 | 2,267 | Plain full attacks at about +43 (every one of them hit), criticals for 467 and 537, attacks of opportunity |
| 2 | Kalavakus Marauder | 62 | 916 | One critical for 499, Feast auras |
| 3 | Coloxus Dominator | 60 | 2,241 for the two | Arcane Accuracy on all six bodies; critical for 464 |
| 4 | Coloxus Dominator | 60 | (in the line above) | Critical for 481, then Feast and normal hits of 69 to 88 |

- **Initiative:** main 78, clones 73, 73, 72, 71, 71; the enemies 34, 30, 28 and 19. All six bodies act before every enemy.
- **Fear:** five of the six bodies failed the Will save against the aura (DC 50 to 55) and nothing happened to them. That is the whole difference from the lost attempts.
- **Damage taken:** 1,082 over the whole fight. The breath did 118 to four bodies and 58 to the two that saved, before the first order was given. Clone 1 took the most: breath 118, Devour 164.
- **Mirror images** ate 22 attacks. Each attack removes one, and six bodies clear them in one to two rounds.
- **One critical, from the log:** 7d6 maximized (42) + 60, ×7 = 462, plus 5 force after resistances = 467. The ×7 is the pick's 4 + Weapon Mastery + Improved Critical (Mythic) + Perfect Critical.
- **Not needed:** Magic Nullification, any prepared spell, Dimension Door.
- **Left over:** 29 to 33 arcane pool points on every body, all spells, 1 potion. Clone 1 left the fight with Body Desynchronization (blind, -4 to attacks) and clone 3 with 2 points of Wisdom drain.

How to repeat it is on the page [how to play](swarm-sword-saint-how-to-play.md).

### Automatic Arcane Accuracy (2026-12-22)

Five fights on Unfair, in real time with pause, with Arcane Accuracy set to automatic by a right-click on all six bodies: three in a row, then the ready save again and two in a row with both buff groups on. They were a test: the ready save was loaded again afterwards.

| Fight | Result | Attacks | With +20 to +22 | With +10 to +13 | Without | Hits |
|---|---|---:|---:|---:|---:|---:|
| 1 Calamitous Keketar | Dead within the first round; critical for 645 | 7 | 7 | 0 | 0 | 5 |
| 1 Kalavakus Marauder (touch 57), 2 Malignant Succubus Deadeyes (touch 34) | All dead in about two rounds; 138 damage taken | 26 | 15 | 3 | 8 | 23 |
| 1 Vavakia (touch 39 to 53), 3 Vrock Pillagers, 1 Painajai and 2 Babaus; no Important Buffs | All dead, no body lost; clones 3 and 4 ended at about a quarter of their HP; 844 damage taken | 31 | 12 | 17 | 2 | 26 |
| **Both buff groups:** the Kalavakus and Succubus group again | All dead, 291 damage taken | 23 | 14 | 9 | 0 | 22 |
| **Both buff groups:** the Vavakia group again, right after it | All dead, 426 damage taken; clone 5 ended at 116 of 408 HP, Fan at 407 of 428, clones 1, 3 and 4 at full HP | 38 | 12 | 11 | 15 | 36 |

Attacks of opportunity are not in the table.

- **Why it works:** a right-click stores the ability in the character's brain (`UnitBrain.AutoUseAbility`, written into the save). The game allows this for an ability without variants, a personal one like this or one aimed at an enemy (corrected on 2026-12-24 from the code). Every time the party AI is about to attack, it uses that ability first if it is ready and its action is not on cooldown.
- **Orders by hand:** a click on an enemy also casts it first and then attacks that enemy. An attack ordered while the swift action is on cooldown is not interrupted, so it runs without the bonus to its end. That fits the 8 attacks without it against the Succubi.
- **Why the bonus drops to +10 to +13 after a kill: a bug in the game.** It happens to every body, Fan included. When an enemy dies, the swarm devours it and The Swarm (+19 INT) is applied again, which makes the game recalculate the Arcane Accuracy that is running. During the devour the "current target" is the dead enemy, and the bonus is read from the current target (`ContextValue.Calculate`, type `TargetProperty`), so for the rest of that cast the body fights with the **dead enemy's** INT modifier.
  - Seen in the character sheet right after a kill: clone 2 still had INT 53 (+21) and Arcane Accuracy running, but its Combat Maneuver Bonus had gone from +57 to +46, exactly the 11 points between +21 and +10.
  - The value follows the enemy and is the same for all bodies: +10 after a Kalavakus or a Vrock (base INT 15 and 14), +12 after a Painajai, Babau or Vavakia (18), +13 after a Succubus (22).
  - **It costs nothing in practice.** The next cast, at most one round later, brings the full bonus back, and 38 of the 40 attacks with the smaller bonus hit. Nothing needs to be done about it.
- **Pool:** Fan went from 33 to 13 points and clone 5 from 31 to 14 over the first three fights; in the two fights with all buffs Fan went from 33 to 13 again and clones 3 and 4 ended at 11. Arcane Weapon Enhancement, Perfect Strike and Perfect Critical are included. So a hard fight costs about 10 points per body.
- **Buffs in the first three fights:** none in the first, Normal Buffs before the second. In the third the enemies noticed the party before the buttons were clicked, and the buttons did nothing any more.
- **Both buff groups in a hard fight: tested, and worth it.** Clicked far away from the enemies (17 of 17 and 31 of 31 buffs applied), one click of each group covered both fights: Haste had 1:52 left in the first and 1:30 at the start of the second. Against the same Vavakia group the damage taken was about half (426 instead of 844), and nobody ran away from the fear aura. One fight each, so the numbers are a comparison, not an average.
- **What hurt with all buffs on:** Devour (164) and the Painajai, both on clone 5.
- **Attacks without the bonus:** 15 in the last fight, after two orders were given by hand in the middle of rounds; 14 of them hit.
- **Consciousness Malfunction** (from the enemies' Anomaly Distortion, Will save): the body attacks the nearest creature, a friend included. Clone 2 hit clone 3 with it, and clone 5 hit Fan, for 9 to 16 per hit. It runs out by itself about 2 rounds after the fight.

### Clone names and mythic rank

- **Every clone is Mythic rank 10**: Magus (Sword Saint) 20, Mythic Hero 7, Swarm That Walks 3, with the same picks as the main (seen on the Mythic Path page and read from the save file for all five).
- **The yellow "M" on a clone's portrait only asks for a name.** The game shows it while a clone has no name of its own (`LevelUpController.CanLevelUpMythic` is true when `NeedToSetName`). It is not a missing mythic rank.
- To remove it: click the M, type a name, Next, Next, Complete. Ability scores, HP, gear, spells and rank stay the same (checked on clone 1). Done for all five on 2026-12-22: **Fan Clone 1 to Fan Clone 5**.

### Current setup (2026-12-22)

The state of the save **"Fan Swarm READY Tidy Pack"**, read from the save file and the character sheets of the saves before it. They differ only in Arcane Accuracy, which is now on automatic, and in the pack, which was tidied on 2026-12-25. Every one of the 72 gear slots (12 on each of six bodies) is filled. The off-hand stays empty on purpose: the heavy pick is held in two hands. All items were added with ToyBox inside the [item caps](item-availability.md); nothing was bought.

**Gear**

| Slot | Fan (main) | Clone 1 | Clone 2 | Clone 3 | Clone 4 | Clone 5 |
|---|---|---|---|---|---|---|
| Weapon | Death's Consonant (heavy pick) | Heavy Pick +5 | Heavy Pick +5 | Heavy Pick +5 | Heavy Pick +5 | Heavy Pick +5 |
| Head | Draven's Hat | Flawless Headband of Mental Perfection +8 | Flawless Headband of Mental Perfection +8 | Flawless Headband of Mental Perfection +8 | Headband of Vast Intelligence +6 | Headband of Vast Intelligence +6 |
| Glasses | Razmir's Mask | Goggles of Pure Sight | Goggles of Pure Sight | Eyes of the Dragon | Goggles of Ferocious Pact | Goggles of Piercing Gaze |
| Shoulders | Flawless Cloak of Resistance +7 | Flawless Cloak of Resistance +7 | Flawless Cloak of Resistance +7 | Cloak of Resistance +6 | Cloak of Resistance +6 | Cloak of Resistance +5 |
| Neck | Wind Breath | Amulet of Natural Armor +6 | Amulet of Natural Armor +6 | Amulet of Natural Armor +5 | Amulet of Natural Armor +5 | Amulet of Natural Armor +5 |
| Armor | Haramaki of Divine Guidance | Haramaki of Divine Guidance | Impending Eclipse | Arrow Catcher | Arrow Catcher | Haramaki +5 |
| Shirt | Cloth of Heavy Fortification | Calming Warden | True Serenity | Loremaster's Robe | Robe of Magma | Robe of the Overmind |
| Belt | Flawless Belt of Physical Perfection +8 | Flawless Belt of Physical Perfection +8 | Flawless Belt of Physical Perfection +8 | Belt of Physical Perfection +6 | Belt of Physical Perfection +6 | Belt of Physical Perfection +6 |
| Wrists | Bracers of Armor +8 | Bracers of Armor +8 | Bracers of Armor +8 | Bracers of Armor +8 | Bracers of Armor +8 | Bracers of Armor +8 |
| Gloves | Embroidered Gloves | Gloves of Resourceful Magus | Hammer Fists | Star Embroidered Gloves | Star Embroidered Gloves | Gloves of Resourceful Magus |
| Ring 1 | Bane of Spirit | Ring of Evasion | Ring of Protection +6 | Ring of Protection +6 | Ring of Protection +6 | Ring of Protection +6 |
| Ring 2 | Ring of Evasion | Ring of Protection +6 | Hasting Expanse | Zaoris's Beauty | Hasting Expanse | Ring of Guiding Star |
| Boots | Boots of Perfect Grounding | Boots of Freest Rein | Boots of Freest Rein | Ronneck's Sacrifice | **Boots of the Battle Herald** | Boots of Free Rein |

Fan's quick slots are empty since 2026-12-25; three weak scrolls from the character start were in them.

Shared stash: 5 Potions of Heroism, Greater; 100 Diamond Dust (Stoneskin costs 5 a cast). Taken out on 2026-12-25: 2 Gloves of Enduring Wizard, which are useless here, the starting weapons, the studded armor and the torches.

**Why the last pieces were chosen** (added after the won fight; the armor, gloves, second-ring and most glasses, shirt and boots slots were empty before)

| Item | Worn by | What it does here |
|---|---|---|
| Haramaki of Divine Guidance, Impending Eclipse, Arrow Catcher, Haramaki +5 | All six | A haramaki counts as light armor: its enhancement (+4 or +5) is added to AC, Canny Defense stays and spell failure is 0%. Divine Guidance adds +4 sacred to all saves; Impending Eclipse gives immunity to elemental damage in the first 3 rounds; Arrow Catcher DR 6/— against ranged attacks |
| Embroidered Gloves | Fan | +3 luck to AC and to all saves |
| Star Embroidered Gloves | Clones 3, 4 | +2 luck to all saves |
| Gloves of Resourceful Magus | Clones 1, 5 | +5 arcane pool |
| Hammer Fists | Clone 2 | +2 morale to AC (its +4 Strength does not add to the belt) |
| Hasting Expanse | Clones 2, 4 | One more attack at the full bonus in a full attack, on top of Haste |
| Zaoris's Beauty | Clone 3 | The other five get +2 to hit and +1d6 precision damage on the target that clone 3 attacks |
| Ring of Guiding Star | Clone 5 | +4 initiative; hitting an undamaged enemy gives the others +3 damage for one round |
| Calming Warden | Clone 1 | Immunity to fear from ordinary enemies only. It is a descriptor immunity (`BuffDescriptorImmunity`), which mythic monsters ignore ([why](#why-the-party-lost-before)), so clone 1 still needs Greater Heroism before a fear aura |
| Loremaster's Robe | Clone 3 | +2 Reflex |
| True Serenity | Clone 2 | SR 34 against chaotic enemies (its own SR is 40) |
| Robe of Magma | Clone 4 | Immunity to fire |
| Robe of the Overmind | Clone 5 | DR 2/— |
| Goggles of Ferocious Pact | Clone 4 | +4 damage, +3 Will, -2 AC, -2 Fortitude |
| Goggles of Piercing Gaze | Clone 5 | +1 to hit and damage against outsiders |
| Eyes of the Dragon | Clone 3 | Blindsense 60 feet: it notices invisible enemies |
| Boots of Freest Rein, Boots of Free Rein | Clones 1, 2, 5 | Constant freedom of movement; Freest Rein also +10 speed |
| Ronneck's Sacrifice | Clone 3 | +8 Dexterity; doubles what Haste gives to AC, attacks and Reflex |

**Tried and removed:** Fencer's Gift and Ring of Imminent Demise do nothing with a heavy pick. The game checks whether the weapon itself is a two-handed weapon (`BlueprintItemWeapon.IsTwoHanded`), not whether a one-handed weapon is held in two hands.

**Numbers on the character sheet** (Swarm Feast and Power Attack on, Arcane Weapon Enhancement and Greater Heroism running, no other buff)

| | Fan (main) | Clone 1 | Clone 2 | Clone 3 | Clone 4 | Clone 5 |
|---|---|---|---|---|---|---|
| STR / DEX / CON | 42 / 43 / 26 | 42 / 43 / 26 | 42 / 43 / 26 | 40 / 43 / 24 | 40 / 41 / 24 | 40 / 41 / 24 |
| INT / WIS / CHA | 55 / 37 / 36 | 53 / 37 / 36 | 53 / 37 / 36 | 53 / 37 / 36 | 51 / 31 / 28 | 51 / 29 / 28 |
| HP | 428 | 428 | 428 | 408 | 408 | 408 |
| AC / touch / flat-footed | 61 / 49 / 25 | 70 / 52 / 34 | 73 / 54 / 37 | 70 / 52 / 34 | 67 / 49 / 32 | 69 / 51 / 34 |
| Attack | +48/+48/+43/+38 | +44/+44/+39/+34 | +44/+44/+44/+39/+34 | +43/+43/+38/+33 | +43/+43/+43/+38/+33 | +43/+43/+38/+33 |
| Weapon damage | 36-46 | 40-50 | 40-50 | 38-48 | 42-52 | 38-48 |
| Critical | 18-20 ×7 | 18-20 ×7 | 18-20 ×7 | 19-20 ×7 | 19-20 ×7 | 19-20 ×7 |
| Fort / Ref / Will | +38 / +40 / +43 | +35 / +37 / +40 | +31 / +33 / +36 | +31 / +36 / +36 | +29 / +33 / +37 | +28 / +30 / +30 |
| Initiative bonus | +58 | +53 | +53 | +53 | +51 | +55 |
| Speed | 30 | 40 | 40 | 30 | 30 | 30 |
| Arcane pool: after a rest / in this save | 42 / 33 | 46 / 32 | 41 / 30 | 41 / 29 | 40 / 32 | 45 / 31 |

- Fan's initiative bonus is taken from the won fight (total 78 with the fixed 20); the clones' are on their sheets. Clone 3's Wisdom shows 35 because of 2 points of Wisdom drain from that fight; a rest or Restoration removes it.
- The scores are 2 higher than in the guide because of the Accord of Balance.
- Before the last gear round AC was 54 / 66 / 66 / 64 / 64 / 64 and the saves 4 to 7 lower on Fan and clones 1 and 3.
- With the Normal buff group on top, Fan showed AC 66, clone 1 AC 75 and clone 3 AC 76.

**Prepared spells** (read from the save file; every slot is filled and unspent)

| Level | Fan (main) | Clones 1 to 3 | Clones 4 and 5 |
|---:|---|---|---|
| 1 | Shield, Expeditious Retreat, Grease, Reduce Person, True Strike ×6 | Shield ×2, Expeditious Retreat, Grease, Reduce Person, True Strike ×5 | The same with True Strike ×4 |
| 2 | Mirror Image ×3, Blur ×3, Frigid Touch ×3, Glitterdust | Mirror Image ×4, Blur ×2, Frigid Touch ×2, Glitterdust | As clones 1 to 3 |
| 3 | Greater Magic Weapon, Haste ×4, Displacement ×2, Vampiric Touch ×2 | Haste ×3, Displacement ×3, Vampiric Touch ×2, Blink (clone 1: Haste ×4, Displacement ×2) | Haste ×3, Displacement ×3, Vampiric Touch ×2, Blink |
| 4 | Greater Invisibility ×3, Dimension Door ×5, Stoneskin | Greater Invisibility ×2, Dimension Door ×4, Stoneskin ×2, Shield of Dawn | As clones 1 to 3 |
| 5 | Vampiric Shadow Shield ×5, Cloudkill ×2, Baleful Polymorph ×2 | The same | Vampiric Shadow Shield ×4, Cloudkill ×2, Baleful Polymorph ×2 |
| 6 | True Seeing, Walk through Space, Greater Dispel Magic ×7 | True Seeing, Walk through Space, Greater Dispel Magic ×6 | As clones 1 to 3 |

**Switched on for all six:** Swarm Feast, Power Attack, Spellstrike, Perfect Strike, Perfect Critical; Arcane Weapon choices Speed, Flaming Burst, Bane and Enduring Blade. **Off:** Magic Nullification, Spell Combat, Swarm Form, Swarm Infest.

**Levels, feats and mythic picks of the clones:** each clone is a full copy of the main at level 20 / MR10, so it has every pick of the [creation log](#creation-log-2026-12-21); nothing is chosen separately ([details](#clone-names-and-mythic-rank)).

### Buff groups in Buff It 2 The Limit

Set up and tested on 2026-12-22. The mod keeps these groups per campaign, not per save, so every save of this character has them. The three buttons at the lower left of the screen do the same thing and only differ in the list of buffs you put in them; two lists are enough here.

| Button | Buff | On | Cast from | Lasts |
|---|---|---|---|---|
| **Normal Buffs** (first button) | Arcane Weapon Enhancement | All six | Own pool, 3 points each | 20 min |
| | Shield | All six | Own spell | 20 min |
| | Mirror Image | All six | Own spell | 20 min |
| | Haste | All six | One cast covers everybody nearby | 2 min |
| | Displacement | All six | Shared between the bodies | 2 min |
| | Invisibility, Greater | All six | Shared between the bodies | 2 min |
| **Important Buffs** (star button) | Heroism, Greater | Fan and clones 1, 2, 3, 5 (clone 4 has it from its boots) | Potion | 11 min |
| | True Seeing | All six | Own spell | 20 min |
| | Stoneskin | All six | Shared; 5 Diamond Dust each | 200 min |
| **Quick Buffs** (clock button) | Empty | — | — | — |

- **Test:** from the ready save, Normal and then Important put every listed buff on all six bodies, checked in the save file. A buff that is still running is skipped, so pressing again wastes nothing.
- **Casts per rest, all bodies together:** Haste 20, Displacement 16, Greater Invisibility 13, Shield 11 (Fan only 1), Mirror Image 23 (each body only its own), Stoneskin 11, True Seeing 6. That is two full Normal sets and one Important set.
- **"Allow in combat" stays off.** The mod casts at once without using actions, which in combat would be free actions. Use the buttons before the fight only.
- The log shows "Fan reflects ... back to Fan" for each spell cast on Fan. It is Spell Turning from Razmir's Mask; Fan still gets the buff.
- Blink is left out because it can make the caster's own attacks miss.

### Resting and Abyssal Corruption

- A rest restores every body's spells, arcane pool and Wisdom drain. The ready save was made **before** a rest on purpose.
- Each rest in this area adds 30 Abyssal Corruption. The ready save has 60; **the next rest there reaches stage I**: INT and WIS -2, CMB and CMD -2, and **15% spell failure on every spell** until a rest in a safe place. In a test after such a rest, 7 of the 25 spells behind the Normal button did not take effect; from the ready save, without corruption, none failed.
- Stage I starts at 90, stage II at 150, stage III at 210. Stage II adds STR, DEX and CHA -3; stage III adds -2 to five scores and -6 to concentration.
- So do not rest there just to refill: about 30 pool points and all spells are left in the ready save. Go to a safe place first.
- After this rest all six bodies kept Swarm Feast on and Spell Combat off. Earlier rests had switched clones 3 to 5 to Swarm Form, so still look.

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
- After the opening dialog, saved again as "Fan Swarm SwordSaint L20 MR10 Unfair Size15" (file `Manual_15_Fan_Swarm_SwordSaint_L20_MR10_Unfair_Size15.zks`, 2026-12-21 21:56). The save file holds Swarm strength 12,100 and scale 15.
- After making the clones, saved again as "Fan Swarm SwordSaint L20 MR10 Unfair Size15 5Clones" (file `Manual_16_Fan_Swarm_SwordSaint_L20_MR10_Unfair_Size15_5Clones.zks`, 2026-12-21 22:15), with the five clones in the party.
- **Clean-up on 2026-12-22:** the owner asked twice for useless saves to be removed. All older saves of this character went to the Windows Recycle Bin: first 13 superseded ones, then "Fan Swarm READY", "Fan Swarm WON Vavakia Fight", "Fan Swarm Full Gear Before Rest", two test saves, a quicksave and an autosave.
- **Save to use now:**

| Save | File | State |
|---|---|---|
| **Fan Swarm READY Tidy Pack** | `Manual_57_Fan_Swarm_READY_Tidy_Pack.zks` | **In the Recycle Bin since 2026-12-27** ([why](requirements-and-settings.md)). After the won Vavakia fight, all 72 gear slots filled, all spells prepared, not rested, Arcane Accuracy on automatic for all six bodies. Made on 2026-12-25 from `Manual_28`, which went to the Recycle Bin: only the pack was tidied. Compared in the save files, picks, spells, gear and action bars are the same; the Arcane Weapon Enhancement that was running has ended, and the Normal button renews it |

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
2. **Gear: done** (2026-12-22, all slots of all six bodies, with ToyBox, inside the [item caps](item-availability.md)); see [current setup](#current-setup-2026-12-22).
3. **Clones: made, named, equipped** (five). If a clone dies, a new one comes without items, buffs, spells or a name.
4. **Spells: prepared** on all six bodies.
5. **Buff buttons: set and tested** ([buff groups](#buff-groups-in-buff-it-2-the-limit)). **Default combat state**: Swarm Feast on, Spell Combat off, Magic Nullification off, Arcane Accuracy on automatic; the full checklist is in [how to play](swarm-sword-saint-how-to-play.md#what-must-be-on-and-off).
6. **Coloxus Dominator and Vavakia fight: won** (2026-12-22).
7. **Next:** go on with the story from the save "Fan Swarm READY Tidy Pack". Clone 1's Body Desynchronization has ended by itself.
