# Pathfinder: Wrath of the Righteous — builds

Endgame build guides for *Pathfinder: Wrath of the Righteous – Enhanced Edition*, checked against the game's own data files. **The measure that decides everything is a solo duel, one player against one player, in real time with pause.** Every complete guide has one natural level 1-20 progression: no retraining, no prerequisite bypasses. In the test game a mod (ToyBox) is used only to add items, never above the number of copies one playthrough gives.

**Start here:** [Project requirements and game settings](pathfinder-wrath/requirements-and-settings.md) lists what this repo is for, the item, save and repo rules, and the settings of the test game.

**The strongest duel build:** [Undead Sorcerer / Lich](pathfinder-wrath/undead-sorcerer-lich.md), first of eight in the [duel score sheet](pathfinder-wrath/duel-score-sheet.md). The result is calculated from the game files; nobody has played a duel yet. His spells were tested in game with the character [Fan Lich](pathfinder-wrath/undead-sorcerer-fan-lich.md), whose page has the save, how to play him, and all picks, gear, spells and buffs. For the campaign, [his party](pathfinder-wrath/lich-party.md) lists the five companions with gear, spells, buffs, how to play them and one won test fight.

**The Swarm characters in the test game:** [Swarm Sword Saint — how to play it](pathfinder-wrath/swarm-sword-saint-how-to-play.md) has the checklists for after a rest, before a fight and in a fight; [current setup](pathfinder-wrath/swarm-sword-saint-ie-character-plan.md#current-setup-2026-12-22) lists the gear, numbers and prepared spells of all six bodies, and [buff groups](pathfinder-wrath/swarm-sword-saint-ie-character-plan.md#buff-groups-in-buff-it-2-the-limit) what each buff button casts.

The other one is [Fan Diviner](pathfinder-wrath/swarm-diviner.md), a Divination Wizard 20 on the same Swarm path, tested against monsters. By calculation it beats the Sword Saint Swarm ([class comparison](pathfinder-wrath/swarm-class-comparison.md)) but not the two Lich builds and the Angel, and it is harder to play. Its page has the save, how to play it, and all gear, spells and buffs.

## Solo duel builds

| Place | Build | Core | Initiative with listed gear | Score | Guide |
|---:|---|---|---:|---:|---|
| 1 | Undead Sorcerer | Undead-bloodline Sorcerer 20 / Lich MR10 | d20 + 24 | **8.9** | [undead-sorcerer-lich.md](pathfinder-wrath/undead-sorcerer-lich.md), [the character](pathfinder-wrath/undead-sorcerer-fan-lich.md) |
| 2 | Wizard Lich | Divination Wizard 20 / Lich MR10 | 67 | **7.1** | [lich-divination-wizard.md](pathfinder-wrath/lich-divination-wizard.md) |
| 2 | Gold Dragon | Divination Wizard 20 / Gold Dragon MR10 | 72 | **7.1** (undead version 7.5) | [gold-dragon-wizard.md](pathfinder-wrath/gold-dragon-wizard.md) (outline) |
| 4 | Angel Oracle | Enlightened Philosopher Oracle 20 / Angel MR10 | d20 + 9 | **6.8** | [angel-oracle.md](pathfinder-wrath/angel-oracle.md) (outline) |
| 5 | Swarm Diviner | Divination Wizard 20 / Swarm MR10, Size 15, five clones; Inevitable Excess character | 78 (clones 78 to 81) | **5.4** | [swarm-diviner.md](pathfinder-wrath/swarm-diviner.md) |
| 5 | Swarm Sword Saint | INT Sword Saint 20 / Swarm MR10, Size 15, up to five clones; Inevitable Excess character | 76 (clones 69) | **5.0** | [swarm-sword-saint.md](pathfinder-wrath/swarm-sword-saint.md), [how to play](pathfinder-wrath/swarm-sword-saint-how-to-play.md) |
| 6 | Undying Azata | Hospitaler Paladin 20 / Azata MR10 | d20 + 4 | **2.1** | [azata-paladin.md](pathfinder-wrath/azata-paladin.md) |
| 7 | Aeon | Divination Wizard 20 / Aeon MR10 | 65 (62 without Perfect Form) | **1.4** | [aeon-divination-wizard.md](pathfinder-wrath/aeon-divination-wizard.md) |
| 7 | Trickster Sword Saint | INT Sword Saint 20 / Trickster MR10, Death's Consonant heavy pick | 57 | **1.4** | [trickster-sword-saint.md](pathfinder-wrath/trickster-sword-saint.md) |

The two Swarms share one of the eight seats in the field ([how](pathfinder-wrath/duel-score-sheet.md#results)). The scores were redone on 2026-12-23 with the [Living Fortress](pathfinder-wrath/duel-score-sheet.md#living-fortress), an armor that the Gold Dragon and the Angel wear. All builds follow the same rules: all DLC, level 20 / MR10, real time with pause, about 10 metres apart, owned summons allowed, finite resources, and a kit that is fixed before the opponent is known. The rules and the mechanics the builds share (start of the fight, cooldowns, Razmir's Mask, dispel checks, silence, critical immunity, when a unit dies, stacking) are in [Duel rules and shared mechanics](pathfinder-wrath/duel-rules-and-mechanics.md). Any item may be used up to the number of copies one normal playthrough gives; the counts are in [item availability](pathfinder-wrath/item-availability.md).

## Boss PvE builds

Party-supported builds for boss fights, outside the duel comparison: [pve-boss-builds.md](pathfinder-wrath/pve-boss-builds.md).

| Build | Core |
|---|---|
| [Angel Oracle](pathfinder-wrath/pve-boss-builds.md#angel-oracle) | Seeker Oracle 16 / Scaled Fist Monk 1 / Paladin 2 / Hellknight 1 / Angel MR10 |
| [Kinetic Sharpshooter](pathfinder-wrath/pve-boss-builds.md#kinetic-sharpshooter) | Kinetic Sharpshooter 20 / Trickster MR10, heavy crossbow |
| [Inciter Skald](pathfinder-wrath/pve-boss-builds.md#inciter-skald) | Inciter Skald 20 / Trickster MR10 |

## How the duel builds compare

A score says how many of its 7 duels against the other builds a build should win; 10 means all of them. It comes from a [kill clock](pathfinder-wrath/duel-score-sheet.md#kill-clock): a [small program](pathfinder-wrath/kill-clock.js) works out how many seconds each side needs to put the other one down, with every HP and damage input varied by 30% up and down, and a second run in which the weakest assumption goes against the side that is ahead. The scores rank these builds; they are not win rates. No duel has been played.

| Build | Score | Main strength | Main limit |
|---|---:|---|---|
| **Undead Sorcerer / Lich** | **8.9** | Feast of Blood: up to 456 damage to every living enemy within 20 feet, no save, no spell resistance, not turned back by a mask, three casts in the first 2 seconds. Restore Undead to full HP as the free spell. Deadly Magic silences casters. All of this was seen in game, against monsters. Incorporeal Form wins the duel against the other Lich | Feast of Blood does nothing to undead and constructs. **He is first over the whole field, but a Gold Dragon in the Living Fortress is ahead of him one on one:** 70% of the runs, and 95% for the one who turns undead. If the silence fails, the Angel is even with him |
| **Divination Wizard / Lich** | **7.1** | The same plan; acts earlier, and metamagic costs him no time on any cast | Loses to the Sorcerer: he has few prepared spells that hurt an undead. Even with the Angel and the Gold Dragon in the Living Fortress; the undead one beats him in every run |
| **Divination Wizard / Gold Dragon** | **7.1** | Every area empowered and maximized; a breath of 375 holy damage every 6 seconds that is not a spell; Dragon Pride and the Living Fortress together leave a quarter of the damage for 10 hits; ahead of the winner in 70% of the runs | No second life after Last Stand; without Dragon Pride he loses to both Lich builds and the Angel. Needs an armor from A Dance of Masks |
| **Oracle / Angel** | **6.8** | Storm of Justice without a save, words that kill on a failed Will save, five lives, saves of 46 and more | A silence stops everything; acts late |
| **Divination Wizard / Swarm** | **5.4** | Six casters who act first, with Tsunami and Meteor Swarm from every body; the same six auras; tested in game, against monsters | The same weakness to areas; a silence stops it; every spell is placed by hand |
| **INT Sword Saint / Swarm** | **5.0** | First in the start order; six bodies with about 50 feet of touch-attack reach; six stacking Swarm Feast auras; proven in game, against monsters | All six bodies take one and a half times the damage of every area, at the same moment; needs five equipped clones |
| **Paladin / Azata** | **2.1** | No damage kills her while her song runs: without a lawful weapon on the other side she is ahead of everybody except the Angel | One lawful weapon in the opponent's second weapon set ends that; acts last; the rule behind it has not been seen in game |
| **Divination Wizard / Aeon** | **1.4** | Zero State at d20 + 42; Edict of Invulnerability; Black Hole | Targeted spells come back from masks, and the areas deal little damage |
| **INT Sword Saint / Trickster** | **1.4** | Trick Fate (automatic hits and saves) for 18 seconds; swift Hop into a full attack | Critical immunity takes most of its damage; Trick Fate does nothing against damage that asks for no roll |

The two Lich builds are close against everybody else; the Sorcerer is first because he wins the [duel between the two](pathfinder-wrath/duel-score-sheet.md#the-duel-of-the-two-liches). Both are ahead of both Swarms. The order changed on 2026-12-22, when everything was redone for real time; the score sheet says [what moved and why](pathfinder-wrath/duel-score-sheet.md#what-moved-from-the-first-version), which [other candidates](pathfinder-wrath/duel-score-sheet.md#not-scored) were left out and why, and what changes for a [new Inevitable Excess character](pathfinder-wrath/duel-score-sheet.md#inevitable-excess-rules), who has only what the DLC sells or contains.

## Verification

Checked against Steam build 20212986, most recently on 2026-12-22: class features, feats, mythic menus, spells and items were read from `blueprints.zip` and the English localization in the game folder, and engine behavior from the decompiled game code. Interactions that need an in-game combat log are listed as untested on each page and in [Untested interactions](pathfinder-wrath/duel-rules-and-mechanics.md#untested-interactions). Details: [Sources and verification](pathfinder-wrath/duel-rules-and-mechanics.md#sources-and-verification). What was tested for the first place, and what is still open, is on the [winner's page](pathfinder-wrath/undead-sorcerer-lich.md#limits-and-open-questions).

The Swarm Sword Saint was built in game on 2026-12-21 (Inevitable Excess, Unfair, saved as "Fan Swarm SwordSaint L20 MR10 Unfair"). The game differed from the guide in three ways: the character starts at level 1 and is levelled in a dialog; Swarm-that-Walks can only be taken at MR8, so MR3-7 need another path whose own features are then lost; and Resist Energy is not on the Magus list. Size 15 was confirmed: the Swarm stays at Size 0 until the opening dialog ends and then gets 12,100 strength, but only if Swarm was taken before that dialog. One Swarm Clone cast then made five clones. On 2026-12-22 the character lost to two Coloxus Dominators, a Kalavakus and a Vavakia, first without gear and then with it, because the Vavakia's fear aura made the bodies flee ([causes](pathfinder-wrath/swarm-sword-saint-ie-character-plan.md#why-the-party-lost-before)). With Greater Heroism on all six bodies the same fight was won without losing one ([won fight](pathfinder-wrath/swarm-sword-saint-ie-character-plan.md#won-fight-2026-12-22)). Afterwards every empty gear slot of the six bodies was filled, two buff buttons were set up, and [Arcane Accuracy was put on automatic](pathfinder-wrath/swarm-sword-saint-ie-character-plan.md#automatic-arcane-accuracy-2026-12-22) and tried in five fights. The save to continue from is "Fan Swarm READY Auto Arcane Accuracy". Every pick, including the replaced mythic-path picks and spells, is in the [creation log](pathfinder-wrath/swarm-sword-saint-ie-character-plan.md#creation-log-2026-12-21).
