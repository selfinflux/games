# Swarm Sword Saint — how to play it

The short, practical page: what to press after a rest, before a fight and in a fight. It is written from the fight won on 2026-12-22 on Unfair ([fight log](swarm-sword-saint-ie-character-plan.md#won-fight-2026-12-22)). The build itself (feats, items, spells) is in the [guide](swarm-sword-saint.md); what the test character owns and has prepared is in the [character plan](swarm-sword-saint-ie-character-plan.md#current-setup-2026-12-22).

Played in **real time with pause**. Turn-based mode (`T`) is not used.

## The idea

- Six bodies (Fan and Fan Clone 1 to 5) stand about 50 feet away and full attack the **same** target. Swarm Feast gives them that reach and turns every swing into a touch attack.
- Each body also has its own Swarm Feast aura: 19d6 to every enemy within 50 feet each round, with no roll.
- One critical hit deals about 460 to 540 (critical ×7, dice maximized by Perfect Strike). So kill one enemy at a time and let the criticals come.
- The danger is not damage taken, it is **losing control of the bodies**: a feared body runs away and does nothing.

## Which save to load

| Save | Use it for |
|---|---|
| **Fan Swarm READY** | Everything set, just before the Vavakia fight. All spells prepared, gear on, 6 Potions of Heroism, Greater in the stash. Load this one to replay the fight |
| **Fan Swarm WON Vavakia Fight** | Right after the win, same gear, 1 potion left. Load this one to go on with the story |

## After every rest

Clones 3 to 5 came back from a rest in Swarm Form, and all five clones had Spell Combat on. Check all six bodies:

| Ability | State |
|---|---|
| **Swarm Feast** | **On** (never Swarm Form) |
| **Spell Combat** | **Off**, otherwise the attack is not a two-handed full attack |
| **Magic Nullification** | **Off**: it removes your own buffs every round, the fear immunity included |
| Power Attack, Spellstrike, Perfect Strike, Perfect Critical | On |
| Arcane Weapon choices | Speed, Flaming Burst, Bane, Enduring Blade |

An ordinary rest fills spells and the arcane pool of every body. The prepared spells are kept.

## Before a hard fight

1. **Save to a new slot.**
2. **Arcane Weapon Enhancement on each body.** 3 pool points, 20 minutes.
3. **Fear immunity on each body.** Main and clones 1, 2, 3 and 5 drink a Potion of Heroism, Greater (inventory → right-click → Use; about 11 minutes). Clone 4 wears the Boots of the Battle Herald, which keep the same effect on permanently. It also gives +4 to attacks and saves.
4. Close the inventory and let a few seconds pass: potions are drunk only while time runs.
5. Open the character sheet (`C`) of each body and look for "Heroism, Greater" under Effects and Conditions. If the boots' effect is missing, take the boots off and put them on again.

Only a condition immunity to fear works against mythic enemies. The "immune to mind-affecting" items (the +8 headbands) do **not** stop a mythic monster's fear ([why](swarm-sword-saint-ie-character-plan.md#why-the-party-lost-before)).

## In the fight

1. **Pause** as soon as the fight starts (Space).
2. **Select everybody** (`Ctrl+A`), then click **one** enemy. Six yellow lines should run to it.
3. Let time run for 2 to 5 seconds, pause, and look: who is dead, who is low, which enemy is next.
4. **Kill order:** first the enemy that takes control away or breathes on everybody (the Vavakia), then the one standing next to you, then the casters one by one.
5. **Arcane Accuracy** (swift, 1 pool point, +20 to +22 to every attack that round) when the target's touch AC is above about 50. Select the bodies one by one for it: each spends its own point. On the Vavakia (touch 45 to 53) plain attacks at +43 already hit.
6. Do not run after anything. Enemies that move inside the 50 feet provoke attacks of opportunity from all six bodies; that is where much of the damage comes from.
7. Every body heals 20 HP a round by itself. Pull a body back only when it is under about 100 HP.

### Enemies met so far

| Enemy | HP | Touch AC | What it does | Answer |
|---|---:|---|---|---|
| **Vavakia** | 2,071 | 45 to 53 | Fear aura of 60 feet every round (Will DC 50 to 55), breath 118 to 156 per body (about half on a save), Devour 164 | Greater Heroism on everybody, kill it **first** |
| **Kalavakus Marauder** | 816 | 57 to 62 | Bite and claws do 0 (Eye of the Swarm). Winds of Vengeance deals 64 to an attacker whose Fortitude save rolls a 1 (the Vavakia has it too) | Arcane Accuracy; second |
| **Coloxus Dominator** ×2 | 1,037 each | 52 to 60 | Up to 16 mirror images, Chain Lightning 88 per body, Tsunami up to 408, Mass Hold Monster (you are immune) | Arcane Accuracy, all six on one; the images are gone after 1 to 2 rounds; last |

### When to turn Magic Nullification on

Leave it off by default; the won fight never needed it.

- **Never** while an enemy with a fear aura is alive: it dispels the Greater Heroism.
- **Worth it** when only casters are left and a spell that allows spell resistance is killing you (Chain Lightning, Insanity).
- It does **not** stop abilities that ignore spell resistance (Tsunami) or breath weapons.
- Turn it off again afterwards, then renew the buffs it removed.

## After the fight

- Look for "Body Desynchronization" (blind, -4 to attacks, -10 damage) or "Mind Desynchronization". Remove them with Greater Dispel Magic or a Scroll of Synchronization before the next hard fight.
- Look at the pool: after the won fight every body still had 29 to 33 points, enough for several more fights without a rest.
- Save to a new slot.

## If it goes wrong

| What you see | Cause | Fix |
|---|---|---|
| A body runs away and ignores orders | No fear immunity: potion ran out, or Magic Nullification removed it | Nullification off, drink again, boots off and on |
| Little damage, no aura damage in the log | Swarm Form instead of Swarm Feast | Swarm Feast on |
| Nearly every attack misses | Shaken (-2), no Arcane Accuracy, or the target's touch AC is above 55 | Greater Heroism and Arcane Accuracy |
| "Miss (Mirror Image)" | Normal: each one removes an image | Keep attacking the same target |
| A body stands still | It is out of reach or has no line of effect | Move it a little closer, then attack again |
| A yellow "M" on a clone's portrait | The game wants a **name** for that clone; it is not a missing mythic rank | Click it, type a name, finish the window |

## Potions are limited

One playthrough gives at least 13 Potions of Heroism, Greater, Inevitable Excess included ([count](item-availability.md#fear-immunity-and-other-items-added-on-2026-12-22)). Six were added, five were drunk, so up to seven more may still be added with ToyBox. Use them only for fights with a fear aura.
