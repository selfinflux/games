# Pathfinder: Wrath of the Righteous — builds

Endgame build guides for *Pathfinder: Wrath of the Righteous – Enhanced Edition*, checked against the game's own data files. Each solo duel category has one complete build with a natural level 1-20 progression: no retraining, no mods, no prerequisite bypasses.

## Solo duel builds

| Build | Core | Initiative with listed gear | Score | Guide |
|---|---|---:|---:|---|
| Lich | Divination Wizard 20 / Lich MR10 | 62 | 7.0-7.6 | [lich-divination-wizard.md](pathfinder-wrath/lich-divination-wizard.md) |
| Aeon | Divination Wizard 20 / Aeon MR10 | 65 (62 without Perfect Form) | 6.8-7.6 | [aeon-divination-wizard.md](pathfinder-wrath/aeon-divination-wizard.md) |
| Trickster Sword Saint | INT Sword Saint 20 / Trickster MR10, Death's Consonant heavy pick | 57 | 5.8-6.2 | [trickster-sword-saint.md](pathfinder-wrath/trickster-sword-saint.md) |
| Swarm Sword Saint | INT Sword Saint 20 / Swarm MR10, Size 15, up to five clones; fresh Inevitable Excess character with supplied equipment | 76 (clones 69) | 7.6-8.0 | [swarm-sword-saint.md](pathfinder-wrath/swarm-sword-saint.md) |

All four follow the same rules (all DLC, level 20 / MR10, turn-based, about 10 metres apart, owned summons allowed, finite resources). The rules and the mechanics the builds share (action economy, Razmir's Mask, dispel checks, Trick Fate, critical immunity, stacking, initiative) are in [Duel rules and shared mechanics](pathfinder-wrath/duel-rules-and-mechanics.md); the item-by-item scores are in the [duel score sheet](pathfinder-wrath/duel-score-sheet.md).

## Boss PvE builds

Party-supported builds for boss fights, outside the duel comparison: [pve-boss-builds.md](pathfinder-wrath/pve-boss-builds.md).

| Build | Core |
|---|---|
| [Angel Oracle](pathfinder-wrath/pve-boss-builds.md#angel-oracle) | Seeker Oracle 16 / Scaled Fist Monk 1 / Paladin 2 / Hellknight 1 / Angel MR10 |
| [Kinetic Sharpshooter](pathfinder-wrath/pve-boss-builds.md#kinetic-sharpshooter) | Kinetic Sharpshooter 20 / Trickster MR10, heavy crossbow |
| [Inciter Skald](pathfinder-wrath/pve-boss-builds.md#inciter-skald) | Inciter Skald 20 / Trickster MR10 |

## How the duel builds compare

The scores come from the [duel score sheet](pathfinder-wrath/duel-score-sheet.md): five equally weighted factors (initiative; actions and owned units; pressure on removable buffs; offense after immunities and Spell Turning; survival and recovery), each scored 0-10 from checklist items that can be checked against the guides. The low end of each range counts every untested interaction against the build, the high end for it. They rank these four builds against each other; they are not win rates. No live duel or round robin has been played.

| Build | Score | Main strength | Main limit |
|---|---:|---|---|
| **INT Sword Saint / Swarm** | **7.6-8.0** | Highest initiative (76); six bodies with about 50 feet of touch-attack reach; mind, fear and death-descriptor immunities | Needs five equipped clones and, for its default gear, the supplied-equipment rule (Inevitable Excess starts it at Size 15, confirmed in game); no critical immunity; weak dispels against the Lich; area damage, force damage and the Swarmbane Clasp hurt it |
| **Divination Wizard / Lich** | **7.0-7.6** | Corrupt Magic at d20 + 45; Absolute Death, which no opponent here is immune to; two critical-immunity sources, Last Stand and the phylactery | Initiative 62 is behind the Swarm and the Aeon; its targeted spells meet the enemy's Spell Turning |
| **Divination Wizard / Aeon** | **6.8-7.6** | Zero State at d20 + 45; a Bane move-action spell each round; Edict of Invulnerability | Zero State needs a 5-foot step; no immunity to mind-affecting or death effects |
| **INT Sword Saint / Trickster** | **5.8-6.2** | Trick Fate (automatic saves and hits); swift Hop into a full attack | Last on initiative; one full-level body; its dispels cannot beat the Lich's buffs; critical immunity and Edict cut its damage |

The Swarm scores highest, but its range touches the Lich's, and the Lich and the Aeon cannot be separated. Without initiative and unit count the Lich leads. Under strict Inevitable Excess rules, where a new character has only what the DLC sells, the scores become Swarm 7.6, Aeon 7.0-7.2, Lich 7.0 and Trickster 5.6 ([details](pathfinder-wrath/duel-score-sheet.md#inevitable-excess-rules)). Other candidates (Demon, Angel Oracle, Azata with Aivu, Mutation Warrior Legend and others) have no complete build and are not scored; the [score sheet](pathfinder-wrath/duel-score-sheet.md#not-scored) lists them.

## Verification

Checked against Steam build 20212986, most recently on 2026-12-13: class features, feats, mythic menus, spells and items were read from `blueprints.zip` and the English localization in the game folder, and engine behavior from the decompiled game code. Interactions that need an in-game combat log are listed as untested on each page and in [Untested interactions](pathfinder-wrath/duel-rules-and-mechanics.md#untested-interactions). Details: [Sources and verification](pathfinder-wrath/duel-rules-and-mechanics.md#sources-and-verification).

The Swarm Sword Saint was built in game on 2026-12-21 (Inevitable Excess, Unfair, saved as "Fan Swarm SwordSaint L20 MR10 Unfair"). The game differed from the guide in three ways: the character starts at level 1 and is levelled in a dialog; Swarm-that-Walks can only be taken at MR8, so MR3-7 need another path whose own features are then lost; and Resist Energy is not on the Magus list. Size 15 was confirmed: the Swarm stays at Size 0 until the opening dialog ends and then gets 12,100 strength, but only if Swarm was taken before that dialog. One Swarm Clone cast then made five clones. The save to continue from is "Fan Swarm SwordSaint L20 MR10 Unfair Size15 5Clones". Every pick, including the replaced mythic-path picks and spells, is in the [creation log](pathfinder-wrath/swarm-sword-saint-ie-character-plan.md#creation-log-2026-12-21).
