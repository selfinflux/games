# Pathfinder: Wrath of the Righteous — builds

Endgame build guides for *Pathfinder: Wrath of the Righteous – Enhanced Edition*, checked against the game's own data files. Each solo duel category has one complete build with a natural level 1-20 progression: no retraining, no mods, no prerequisite bypasses.

## Solo duel builds

| Build | Core | Initiative with listed gear | Theory band | Guide |
|---|---|---:|---:|---|
| Lich | Divination Wizard 20 / Lich MR10 | 62 | 8.5-9.5 | [lich-divination-wizard.md](pathfinder-wrath/lich-divination-wizard.md) |
| Aeon | Divination Wizard 20 / Aeon MR10 | 65 (62 without Perfect Form) | 8.5-9.5 | [aeon-divination-wizard.md](pathfinder-wrath/aeon-divination-wizard.md) |
| Trickster Sword Saint | INT Sword Saint 20 / Trickster MR10, Death's Consonant heavy pick | 57 | 8.0-9.5 | [trickster-sword-saint.md](pathfinder-wrath/trickster-sword-saint.md) |
| Swarm Sword Saint | INT Sword Saint 20 / Swarm MR10, Size 15, up to five clones; fresh Inevitable Excess character with supplied equipment | 76 (clones 69) | 8.5-9.5 | [swarm-sword-saint.md](pathfinder-wrath/swarm-sword-saint.md) |

All four follow the same rules (all DLC, level 20 / MR10, turn-based, about 10 metres apart, owned summons allowed, finite resources). The rules and the mechanics the builds share (action economy, Razmir's Mask, dispel checks, Trick Fate, critical immunity, stacking, initiative) are in [Duel rules and shared mechanics](pathfinder-wrath/duel-rules-and-mechanics.md).

## Boss PvE builds

Party-supported builds for boss fights, outside the duel comparison: [pve-boss-builds.md](pathfinder-wrath/pve-boss-builds.md).

| Build | Core |
|---|---|
| [Angel Oracle](pathfinder-wrath/pve-boss-builds.md#angel-oracle) | Seeker Oracle 16 / Scaled Fist Monk 1 / Paladin 2 / Hellknight 1 / Angel MR10 |
| [Kinetic Sharpshooter](pathfinder-wrath/pve-boss-builds.md#kinetic-sharpshooter) | Kinetic Sharpshooter 20 / Trickster MR10, heavy crossbow |
| [Inciter Skald](pathfinder-wrath/pve-boss-builds.md#inciter-skald) | Inciter Skald 20 / Trickster MR10 |

## How the duel builds compare

The bands are qualitative ten-point judgments, not win rates. They weigh five things equally: initiative; usable actions and owned units; pressure on removable buffs; offense left after immunity and Spell Turning checks; and survival and recovery. Overlapping bands mean no proven order. No live duel or round robin has been played.

| Candidate | Band | Main strength | Main limit |
|---|---:|---|---|
| **Divination Wizard / Lich** | **8.5-9.5** | Fixed-20 initiative plus Divination and familiar bonuses; caster level 41 Corrupt Magic; critical immunity; skeleton and summons | An enemy mask may turn its targeted dispels and death spell; Absolute Death is not shown to beat Last Stand |
| **Divination Wizard / Aeon** | **8.5-9.5** | Fixed-20 initiative; Zero State's +10 dispels; Bane casts a standard spell as a move action; swift Edicts | Zero State's 30-foot burst is shorter than the opening gap; Edict of Invulnerability does not stop force damage |
| **INT Sword Saint / Trickster** | **8.0-9.5** | Fixed-20 initiative, Trick Fate, Wizard-book defenses, swift teleport into a full attack | Critical immunity blocks its burst; safe dispelling into a mask and recovery after enemy dispels decide the fight |
| **INT Sword Saint / Swarm** | **8.5-9.5** | At Size 15, +19 to five ability scores, six bodies, about 50 feet of touch-attack reach, highest initiative | Size 15 must be earned; every clone needs real gear; area damage, force damage and the Swarmbane Clasp hurt it |
| Divination Wizard / Demon | 8.0-9.5 | Wizard initiative core and extra actions during demonic rage | No complete guide; needs a real aspect and resource schedule |
| Dual-Cursed Oracle / Angel | 8.0-9.0 | Self-protection, healing, merged spells, summons | No complete guide; initiative and enemy dispels matter more than its PvE strengths |
| Magic Deceiver / Azata with Aivu | 7.5-9.5 | Fusion spells plus a legal extra companion | No complete guide; fusion targets, immunities and Aivu's spellbook unchecked |
| Sword Saint / Mutation Warrior, Trickster to Legend | 7.5-9.0 | Strong martial progression and initiative | No complete guide; loses Trick Fate and the Trickster spellbook |

There is no demonstrated universal winner. The Lich remains a strong prepared-caster recommendation and the Trickster Sword Saint a strong melee recommendation for a character with a natural campaign inventory; the bounded Swarm is a serious contender under the supplied-equipment rule.

## Verification

Checked against Steam build 20212986, most recently on 2026-12-13: class features, feats, mythic menus, spells and items were read from `blueprints.zip` and the English localization in the game folder, and engine behavior from the decompiled game code. Interactions that need an in-game combat log are listed as untested on each page and in [Untested interactions](pathfinder-wrath/duel-rules-and-mechanics.md#untested-interactions). Details: [Sources and verification](pathfinder-wrath/duel-rules-and-mechanics.md#sources-and-verification).
