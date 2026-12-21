# Duel rules and shared mechanics

The rules every solo duel build in this folder follows, and the game mechanics the builds share. The build pages link here instead of repeating them:

- [Divination Wizard / Lich](lich-divination-wizard.md)
- [Divination Wizard / Aeon](aeon-divination-wizard.md)
- [INT Sword Saint / Trickster](trickster-sword-saint.md)
- [INT Sword Saint / Swarm](swarm-sword-saint.md)

The item-by-item comparison of these four is the [duel score sheet](duel-score-sheet.md).

## Duel rules

- All DLC. Character level 20 and MR10 (a Legend uses its level-40 progression).
- Turn-based combat. The two main characters start about 10 metres apart.
- Both sides use the same player-character numbers and difficulty; no one-sided "Unfair" enemy bonuses.
- Normal self-preparation is allowed. Every duration keeps running during preparation and combat, so the shortest buffs must still be up when they matter.
- Owned units may fight: legal self-summons, path companions, class pets and Swarm clones. Declare each one before initiative with its resources, gear and position. They start on their controller's side of the gap; no surrounding the opponent and no hostile actions before combat. Each acts on its own initiative with its own actions. A summon does not automatically interrupt a cast, hit or block a teleport.
- Not allowed: outside teammates, an imported army of captured enemies (Repurpose), unlimited rest or preparation loops, repeated combat resets, more copies of an item than one playthrough gives ([equipment access](#equipment-access)). Each side has one rest's prepared and daily resources plus a declared, finite consumable inventory.
- Natural progression: every selection must meet its prerequisites and come from the right menu when it is taken. Delaying a level-up or a mythic pick until its prerequisite exists is allowed. No respec at the end, and no ToyBox or other mod for the progression.
- A Swarm must declare a fixed Swarm Size, a legal clone count and real gear for every clone.

## Equipment access

- Declare the loadout before initiative. An alternative item replaces the default in its slot; no free swaps during combat.
- **Any item may be used, up to the number of copies one normal playthrough gives:** the main campaign with the DLC content inside it, continued into Inevitable Excess by import. How the character was made does not matter. The counts, either-or rewards and what is not counted are in [item availability](item-availability.md). One build's main character and everything it fields (clones, pets, summons) share one count. Gear worn by a named enemy at a fixed place counts as a copy, because a dead unit's equipped items are lootable; random content and separate DLC campaigns do not. Both sides get the same allowance.
- Path-bound items stay with their path: only a Lich has a phylactery, and taking the wrist phylactery uses up the Engraved Lucky Bracers.
- **Inevitable Excess.** The DLC either imports a main-campaign save from before Threshold, with its inventory, gold, companions and pets, or creates a new character who has only what the DLC sells or contains. In game (checked 2026-12-21) the new character is made at level 1 and raised to level 20 / MR10 in a level-up dialog; Swarm-that-Walks is offered there only from MR8 ([creation log](swarm-sword-saint-ie-character-plan.md#how-inevitable-excess-actually-starts-a-new-character)). See [what that changes](duel-score-sheet.md#inevitable-excess-rules).
- In the test game, items are added with ToyBox instead of being bought or looted, never above these counts ([requirements](requirements-and-settings.md#items)).
- The item rule supplies items only. Scores, feats, path features, Swarm Size, resources and actions still come from the character's own progression.

## Action economy

- A turn has one standard, one move and one swift action, or one full-round action plus a swift. A 5-foot step is separate from ordinary movement.
- **Summon Monster spells take a full round.** Every Summon Monster spell from I to IX, in every variant, has the full-round flag in its blueprint, even though its action type reads "Standard". This applies during preparation too.
- **Quickening.** A Greater Quicken Metamagic Rod turns a spell of level 9 or lower into a swift action and uses a charge; Draven's Hat does the same once per day (and always quickens Haste and Slow). Neither works on a level-10 spell such as Absolute Death. A quickened Summon Monster VIII or IX is a swift action.
- **Razmir's Mask free spell.** The first Spell-type cast each round is a free action. It still uses the spell slot, it is not an extra swift action, and spell-like abilities (domain powers) do not qualify. Using another ability first can use up the round's marker, so cast the intended free spell first. One cast cannot count as both the mask's free spell and a quickened spell.
- Unverified: whether the mask turns a full-round Summon Monster into a free action. Budget the full round until a combat log shows otherwise.

## Razmir's Mask and Spell Turning

- **Slot:** glasses. It conflicts with Goggles of Pure Sight, not with a headband.
- **Scores:** +8 enhancement to INT, WIS and CHA, which does not stack with a +8 mental headband.
- **Divination protection:** aimed at information-gathering effects such as See Invisibility, Thoughtsense and True Seeing used on the wearer. Do not assume it blocks the wearer's own Divination buffs.
- **Spell Turning:** not limited to spells that allow spell resistance. The code cancels an eligible spell and casts it back at its caster, so "SR: no" on Corrupt Magic, Greater Dispel Magic or Absolute Death does not make them safe. Untested: area spells, spells centered on the caster, and two masks against each other.
- **Source:** a quest choice in the A Dance of Masks DLC; Razmir's Ring is the alternative reward.

## Dispel checks

- **Check:** d20 + caster level + dispel bonuses against 11 + the buff's caster level. A natural 20 is not an automatic success.
- **Bonuses that help:** Dispel Focus and Greater Dispel Focus (+2 each, they stack), Spell Specialization (+2 caster level for its spell), School Mastery (+1 caster level for its school), caster level items (Sin Mage's Staff; the Robe of the Seven Sins would add 3 more but has no counted copy), the Aeon's Caster Level gaze, and the Divination school's Foretell (+2 luck on caster level checks).
- **Bonuses that do not:** spell DC bonuses from Spell Focus, the Save DC gaze or the Heartstone.
- **Targeted Greater Dispel Magic:** one roll for all effects; removes one effect per four caster levels, highest caster level first. You cannot choose which.
- **Corrupt Magic (Lich, level 9):** no caster level cap and a separate roll per effect; removes every spell effect it beats, from the highest spell level down, and gives −1 to attack, damage, saves and AC per removed effect. Spell effects only: no items, feats or class features.
- **Zero State (Aeon, level 5):** a 30-foot burst around the caster with +10 on every check, separate rolls and no caster level cap; the caster is skipped.
- **Trick Fate:** on the dispeller it fixes the dispel die at 20; on the target it does nothing against your dispel.

## Trick Fate

A Trickster level-7 spell: standard action, touch, 3 rounds. Only a Greater Extend rod could make it 6, and that rod has no counted copy; the ordinary Extend rod stops at spell level 6. The target rolls a natural 20 on every d20: attacks, saves, skill checks and dispel checks.

- It affects only its owner's rolls. It does not set an enemy's dispel die, and it does not protect against effects without a roll, such as Corrupt Magic.
- It does not get through critical immunity, concealment, spell resistance or fortification.
- It is a spell effect, so it can be dispelled.

## Critical immunity

- Bone Shield (Lich spell, level 6) and Fiery Body (Wizard, level 9) each give critical immunity; Fiery Body also gives stun immunity. Both must be gone before criticals count.
- Natural 20s, automatic confirmation (Sword Saint Weapon Mastery), Dimension Strike and critical feats do not override it. Ordinary weapon damage still lands.
- **Cloth of Heavy Fortification** (body slot, the default for all four builds once the Robe of the Seven Sins is out) negates a critical hit or sneak attack 75% of the time. It is an item, so dispels do not remove it, but it is not immunity.

## Last Stand and death effects

- **Last Stand** (mythic ability): once per day, when HP drops low, 2 rounds of immunity to damage that would knock you out.
- Its standby feature already carries the health guard before it visibly triggers. The code honors that guard for ordinary death, and Absolute Death does not use the forced-kill path, so **Absolute Death is not shown to bypass Last Stand**. The first lethal hit and the expiry are untested.
- **Your Phylactery** (Lich only): once per day, when HP falls below 0, it is restored to full.

## Bonus stacking

- **Same type, no stacking:** enhancement (mask +8 with headband +8), luck (Foretell +2 with Engraved Lucky Bracers +1), morale (Greater Heroism with Heroic Invocation), armor (Mage Armor and Archmage Armor with Bracers of Armor), shield (Shield with Bone Shield).
- **Stacking:** untyped (Sin Mage's Staff +6 INT, the Swarm's +19, Unrelenting Assault), dodge, and racial bonuses with each other (the game's default stacking list includes Racial). Different types add together: the mask's +8 enhancement, the staff's +6 untyped and Draven's Hat's +2 profane give INT +16.
- **Damage reduction** does not add: Indestructible Bones' DR 10/— with Stoneskin's DR 10 is still DR 10.
- Temporary HP from different sources do not add.
- **Ring of Triumphant Advance** doubles morale bonuses only on the stats it lists (saves, attack, AC, damage, skills, ability scores, temporary HP, BAB). Initiative is not listed, so Wind Breath stays +4. Untyped bonuses are not doubled. The ring has no counted copy, so no build uses it now.
- Two "initiative roll is a natural 20" features give one 20, not 40.
- Fiery Body and Frightful Aspect are alternative body changes, not a pair.

## Physical immunity and force damage

- **Edict of Invulnerability** (Aeon): allies within 30 feet are immune to bludgeoning, piercing and slashing damage for 1 round per 5 caster levels. Force, energy and divine damage still hurt.
- **Swarm weapon protection:** stops physical damage from weapons only. An attacker with the Swarmbane Clasp ignores it, and the Swarm takes 1.5× damage from area attacks. Seen in game on 2026-12-22: a monster's natural attacks, a critical hit included, dealt 0 to the main, logged as "(Immune): Eye of the Swarm" ([combat log](swarm-sword-saint-ie-character-plan.md#feast-combat-log-2026-12-22)).
- **Bane of Spirit** (ring, one copy): swift action; you lose HP equal to half your level, and the target creature gets +2 attack and a force-damage weapon for 1 round. Older reports of a free action are outdated.
- **Bane Blade** (Magus arcana) adds +2d6 force damage to every hit.

## Initiative comparison

For the loadouts listed on each page. Food, other permanent rewards and temporary effects such as Reduce Person are left out; declare and add them for both sides.

| Unit | Fixed die | Class bonus | Hare | INT (Lightning Draw) | DEX | Pickpocket | Improved Initiative + Mythic | Wind Breath | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Lich | 20 | +10 | +4 | — | +8 | +2 | +14 | +4 | **62** |
| Aeon, Perfect Form active | 20 | +10 | +4 | — | +11 | +2 | +14 | +4 | **65** |
| Aeon, no Perfect Form | 20 | +10 | +4 | — | +8 | +2 | +14 | +4 | **62** |
| Trickster Sword Saint | 20 | — | — | +11 | +6 | +2 | +14 | +4 | **57** |
| Swarm Sword Saint, main | 20 | — | — | +21 | +15 | +2 | +14 | +4 | **76** |
| Swarm clone with its +6 kit | 20 | — | — | +19 | +14 | +2 | +14 | — | **69** |
| Swarm clone without items | 20 | — | — | +16 | +11 | +2 | +14 | — | **63** |

The Wizard's class bonus is Forewarned (half Wizard level); its fixed die comes from Forewarned at Wizard 20, the Sword Saint's from Perfect Reflexes at level 19. A Wizard adds DEX, not INT. Each Swarm unit rolls on its own: six bodies do not all act before the opponent unless the order says so.

## Untested interactions

These need an in-game turn-based combat log. Until then, every page plans as if the answer is unfavorable.

1. Spell Turning against area spells, spells centered on the caster (Zero State), and two masks.
2. Absolute Death against Last Stand at the first lethal hit and at expiry.
3. Razmir's Mask on full-round Summon Monster casts.
4. The Walk through Space teleport as the mask's free spell (a player report).
5. Greater Aeon's Bane converting full-round casts to move actions.
6. Magic Nullification against Deadly Magic, Absolute Death and Corrupt Magic.
7. Swarm clones: flanking at long reach. Settled on 2026-12-22: in a real fight, six Swarm Feast auras each roll their own 19d6, with damage reduction subtracted from each roll ([combat log](swarm-sword-saint-ie-character-plan.md#feast-combat-log-2026-12-22)). An ordinary rest fills a clone's arcane pool to the same cap as the main's (37 for every body at INT 45; [rest check](swarm-sword-saint-ie-character-plan.md#rest-check-2026-12-22)).
8. Selective lingering areas sparing your own summons.

No live duel or round robin has been played, so there are no win rates.

## Sources and verification

- **Game version:** Steam build 20212986 (app 1184370). The most recent check was on 2026-12-13 and covered class features, feats, mythic menus, spells, items and the arithmetic on every page.
- **Data:** `blueprints.zip` in the game folder, English text from `Wrath_Data/StreamingAssets/Localization/enGB.json`, and engine behavior from the installed `Wrath_Data/Managed/Assembly-CSharp.dll`, read alongside the public [decompiled snapshot](https://github.com/xADDBx/WrathDecompiled/tree/6ce4a6ba6d35039cc73ba16faf70c2d9952a63c2/Assembly-CSharp/Kingmaker) (older than the installed build): `ContextActionKill`, `UnitHealthGuard`, `UnitLifeController`, `SpellTurning`, `RuleDispelMagic`, `ModifyD20`, `ExpandedArsenalMagicSchools`, `ModifierDescriptorHelper`.
- **Links:** bubbleprints.dev pages show a public blueprint export that may lag behind the installed version; the installed data wins where they differ.
- **How claims are marked:** plain statements were read from blueprints; "the code suggests" means decompiled code; "untested" means it needs a combat log.

| Shared data | Link |
|---|---|
| Razmir's Mask | [item](https://wrath.bubbleprints.dev/bp/get/9338510a8d5c4b43b1284470b706128d?strings=true), [feature](https://wrath.bubbleprints.dev/bp/get/13d5818737694021b001641437a4ba29?strings=true), [free-cast marker](https://wrath.bubbleprints.dev/bp/get/40d4548a8b1f42ba92f70fcc1c50b491?strings=true) |
| Corrupt Magic | [spell](https://wrath.bubbleprints.dev/bp/get/6fd7bdd6dfa9dd943b36d65faf97ac41?strings=true) |
| Absolute Death and Last Stand | [Absolute Death](https://wrath.bubbleprints.dev/bp/get/7d721be6d74f07f4d952ee8d6f8f44a0?strings=true), [Last Stand standby](https://wrath.bubbleprints.dev/bp/get/c5455f88975e16648b4abc47a28fa120?strings=true) |
| Trick Fate | [buff](https://wrath.bubbleprints.dev/bp/get/29d646e16e2539e45964f708f4c4f000?strings=true) |
| Wind Breath | [initiative enchantment](https://wrath.bubbleprints.dev/bp/get/de1d3eee66d7cff478b55384dcbd735d?strings=true) |
| Summon Monster VIII and IX | [VIII](https://wrath.bubbleprints.dev/bp/get/d3ac756a229830243a72e84f3ab050d0?strings=true), [IX](https://wrath.bubbleprints.dev/bp/get/52b5df2a97df18242aec67610616ded0?strings=true) |
