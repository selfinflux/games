# Mods and their settings

Every mod of the test game, how it is set up, and how to put the setup back. Last updated 2026-12-25.

| Mod | Version | Used for | Settings |
|---|---|---|---|
| Unity Mod Manager | 0.32.4 | Loads the other mods | Nothing set |
| ToyBox | 1.7.36 | Adding items up to the [cap](item-availability.md), and "Change Party" | [Below](#toybox) |
| Buff It 2 The Limit | 1.22.3 | The buff buttons before a fight | [Below](#buff-it-2-the-limit) |
| Wrath Tactics | 1.43.1, since 2026-12-24 | Plays [Fan Lich](undead-sorcerer-fan-lich.md) and his [five companions](lich-party.md), [Fan Angel](angel-oracle-fan-angel.md), [Fan Dragon](gold-dragon-oracle-fan-dragon.md), [Fan Legend](legend-archer-fan-legend.md), [Fan Trickster](trickster-sword-saint-fan-trickster.md) [Fan Axe](legend-axe-thrower-fan-axe.md) and [Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md), in a fight by rules | [Below](#wrath-tactics) |
| Puzzle Skip | 1.2.1 | Skipping puzzles in the story | None |
| [Duel Test](mods/duel-test/README.md) | 0.16.0, written here on 2026-12-24. Since 2026-12-25 it can fight in turns (0.2.0), bring the six bodies of a Swarm (0.3.0), make the buffed saves by itself and take orders from a file (0.4.0), let one character fight groups of monsters (0.5.0), and dress a new character, walk and rest without the screen (0.6.0); since 2026-12-26 a duelist who is only unconscious is attacked until he is dead (0.7.0), a look at other areas for a duel place (0.8.0) and the character sheet in the log (0.9.0); since 2026-12-27 a new character can be created and leveled by orders alone (0.12.0), and gear can be changed for one duel only (0.13.0); since 2026-12-28 the bodies of a Swarm of casters fight with their own prepared spells, on both sides (0.13.3 to 0.14.0); since 2026-12-29 it measures the monsters of the game (0.15.0), trains companions anew and saves a finished party (0.16.0) | Lets the characters of two saves fight each other by their rules, and tests the rules against monsters | [Its page](mods/duel-test/README.md) |

All folders are in `Pathfinder Second Adventure\Mods` in the Steam library. **None of the mods changes a rule, a score or the damage of a spell,** except Duel Test while a duel runs: it takes away what an enemy gets from the difficulty. A new or updated mod takes effect after a restart of the game.

## Wrath Tactics

It gives a character a list of rules: if this is true, cast that. Fan Lich then plays his whole routine alone: free, swift and standard Feast of Blood every round, the rods, Deadly Magic and the heal. Against undead and constructs, which are immune to Feast of Blood, he casts Tsunami instead, or Stormbolts when companions are with him. When the slots for Feast of Blood are gone, Negative Eruption takes over. **Another Lich is silenced first, by the rules.** The five companions have rules too, and so have [Fan Angel](#fan-angel) and [Fan Dragon](#fan-dragon).

### Playing with it

1. Load **"Fan Lich READY 1"** (`Manual_365`) for normal play with the companions, or **"Fan Lich READY"** (`Manual_364`) to play alone.
2. Out of combat click **Important Buffs**, and right before contact **Normal Buffs**, as before.
3. Walk up to the enemy. The rules start with the fight; nothing has to be pressed.
4. **To take over**, give any order by hand. The rules wait until it is finished.
5. **To switch the rules off**, click the small `T` on a portrait; each character has one. Do that with his against weak enemies: the rules spend the same slots and rods on them.
6. `Ctrl+T` opens the rule window.

Pausing with Space works as always.

### Two settings that matter

- **The game's own Artificial Intelligence is off for Fan Lich.** It is the lower of the two round buttons to the right of the portraits; select only him, then click it. With it on, the game orders staff attacks between his spells. In the first tests they cost him a standard cast, held a heal back for 2 seconds and walked him into melee. The switch is stored in the save: off for him in both of these saves. For the companions it stays on.
- **The rules belong to the playthrough, not to the save.** Every save of Fan Lich uses the same rules, alone and with the party.

### The rules of Fan Lich

Checked from top to bottom twice a second of game time. Every rule but the last works only in combat. The words used:

- **Living enemy:** the nearest enemy within Medium range (20 m) that is neither undead nor a construct; a nearer skeleton or golem is passed over.
- **Undead caster:** an undead enemy with a spellbook within 20 m, such as another Lich.
- **Close:** within Short range (10 m).
- **The range words of Wrath Tactics,** measured from center to center: Melee 2 m, Cone 5 m (not the 30 feet of a cone in the game), Short 10 m (two characters who stand 10.0 m apart at the start of a duel are not yet in it), Medium 20 m, Far 30 m, Long 40 m.
- **A condition that counts enemies leaves out whoever lies below 0 HP,** also the main body of a Swarm in its Last Stand. The condition for the nearest enemy still finds him in the duels (since version 0.7.0 of the duel mod).
- **In one look it starts at most one action of each kind:** free, swift, move and standard. So a free cast and a swift ability begin in the same moment. Besides the two looks a second there is one right after an ability of its own has ended (seen in its log on 2026-12-29).
- **The action "Do nothing" ends the list for that look:** no rule below it runs. A rule waits half a second at most for the next look.
- **Alone / party:** without or with at least one companion. The skeleton does not count.
- **Free / used:** the free spell of Razmir's Mask is ready, or was used less than 6 seconds ago.
- **GM rod:** a Grandmaster's Rod. **Quicken rod:** Draven's Hat, then a Greater Quicken rod.

| # | Rule | Only if | Does | Cooldown |
|---:|---|---|---|---|
| 1 | Deadly Magic off | Deadly Magic on, and rule 2, 3 or 30 would apply | Switches Deadly Magic off, because those spells would silence him and his friends | None |
| 2 | Low HP: Restore Undead | His HP below 50%, or an undead companion (or Arueshalae under Blessing of Unlife) within 30 m below 40%; Deadly Magic off; 1 slot of level 7 left | Restore Undead with a Quicken rod. It heals him and the whole undead party | 1 round |
| 3 | Low HP, level 7 used up | As in 2, but the companion close; no slot of level 7, 1 of level 9 | Negative Eruption with a Quicken rod: heals the undead close to him and hurts the living | 1 round |
| 4 | After a heal: Feast 1 | Deadly Magic could be switched on again, used, 2 slots of level 7, living enemy | Plain Feast with a GM rod, before Deadly Magic goes on again | None |
| 5 | Deadly Magic on | Nobody needs a heal, a use is left, first 5 rounds, living enemy with a slot for a Feast left, or undead caster. Also in any round against a close construct: in a party at once, alone when level 9 is used up | Switches Deadly Magic on | 1 round |
| 6 | **Undead caster: silence with Slow** | Deadly Magic on, undead caster, 1 slot of level 3. While the free spell is ready and he is close, Slow waits for it | Slow, quickened by Draven's Hat without a charge, on the ground beside him: nobody hit can cast for 1 to 3 rounds. Again every round | 1 round |
| 7 | Free cast: Feast 3 | Free, 3 slots of level 7, living enemy | Bolstered Feast of Blood (key `3`) with a GM rod | None |
| 8 | Free cast: Feast 2 | Free, 1 slot of level 8, living enemy | Bolstered and Empowered Feast (key `2`), with a GM rod if one has charges left | None |
| 9 | Swift cast: Feast 2 | Used, 1 slot of level 8, living enemy; not while the swift action belongs to rule 6 | The same with a Quicken rod | 1 round |
| 10 | Opening, standard cast: Feast 1 | Used, 2 slots of level 7, living enemy | Plain Feast (key `1`) with a GM rod | Once per fight |
| 11 to 28 | Second round: free cast first | As in 10 | Nothing, for half a second each: the next standard cast waits until the free spell is ready again | Once per fight each |
| 29 | Standard cast: Feast 1 | As in 10 | As in 10 | None |
| 30 | Feast slots used up | Deadly Magic off, 1 slot of level 7 or none, none of level 8, 1 of level 9, living enemy close | Negative Eruption with a GM rod, on every action he has | None |
| 31 | Living enemy near: stop here | Living enemy, slots for a Feast left | Nothing: the rules below are not reached | None |
| 32 | Alone, free cast: Tsunami | Alone, free, 1 slot of level 9, undead or construct close but more than 2 m away | Bolstered Tsunami with a GM rod | None |
| 33 | Alone, swift cast: Tsunami | Used, otherwise as in 32; not while the swift action belongs to rule 6 | Bolstered Tsunami with a Quicken rod | 1 round |
| 34 | Alone, opening, standard cast: Tsunami | Used, otherwise as in 32 | Bolstered Tsunami with a GM rod | Once per fight |
| 35 to 52 | Second round: free cast first | As in 34 | Nothing, as in 11 to 28 | Once per fight each |
| 53 | Alone, standard cast: Tsunami | As in 34 | As in 34 | None |
| 54 | Alone, construct in reach | Alone, construct within 2 m, 1 slot of level 9 | The same, aimed at the construct itself | None |
| 55 | Alone, undead caster too far | Alone, Deadly Magic on, undead caster between 10 and 20 m | Walks until he is close | None |
| 56 | Free cast: Stormbolts | Free, 1 slot of level 8, close undead; or close construct under Deadly Magic | Stormbolts with a GM rod | None |
| 57 | Swift cast: Stormbolts | Used, otherwise as in 56; not while the swift action belongs to rule 6 | Stormbolts with a Quicken rod | 1 round |
| 58 | Standard cast: Stormbolts | Used, otherwise as in 56 | Stormbolts with a GM rod | None |
| 59 to 61 | Chain Lightning | The same three casts with level 6, undead within 20 m. Alone never at an undead caster, whose Razmir's Mask could turn it back | Chain Lightning with a GM rod or a Quicken rod | As in 56 to 58 |
| 62 | After combat | Out of combat, Deadly Magic on | Switches Deadly Magic off | None |

- **Feast, Slow and Tsunami are aimed at the ground** (target "point at condition target"), and Stormbolts has no target, so Spell Turning cannot send them back.
- **That point lies 1.5 m from the enemy toward him.** With an enemy in reach it would lie behind him, and the wave would run the wrong way. This happened in a test and killed his own skeleton; therefore the 2 m in rule 32.
- **Tsunami hits everybody in its way**, 50 feet from him toward the enemy, companions and the skeleton too. **With companions the rules never cast it.** Stormbolts and Chain Lightning, which only hit enemies, take its place. **Alone they cast it, whether the skeleton stands in the way or not:** on 2026-12-25 three Tsunamis and one blow of a golem killed it ([test](undead-sorcerer-fan-lich.md#the-new-gear-in-a-fight)). Before a fight with undead or constructs place it behind him.
- **Constructs are immune to most spells.** Stormbolts hurts them only because Deadly Magic ignores that immunity: 240 to the Adamantine Golem.
- **The swift rules stand before the standard ones.** The mod judges a rule before it switches the rod on, so it takes a swift rule for a standard cast and skips it once the standard action is spent. With the other order, used in a party until fight 21, he cast almost no swift Feast.
- **The one wait in the second round (rules 11 to 28 and 35 to 52)** saves the free spell of every later round. The marker of Razmir's Mask comes every 6 seconds, and his standard cast is ready every 6 seconds too. A standard cast that is running when the marker comes uses it up, and then this repeats every round. After one wait the order is right for the rest of the fight.
- **Stormbolts is no answer to demons.** They are immune to electricity: 0 damage. So a living enemy always comes first, also with undead beside him.
- **After a heal the swift Feast has no rod.** The heal has spent the swift action, and the mod has no condition for that. If rule 4 does not get its cast out, rule 9 becomes a Feast without a rod that takes 6 seconds.
- **The answer to another Lich's Incorporeal Form stays with you.** Tsunami does not hurt an incorporeal body; Stormbolts deals half.
- **One slot of level 7 is always kept** for the heal.
- **A rod with no charges left is skipped.** The spell is then cast without it.
- **When the slots of levels 6 to 9 are used up he stands still.** So he does with only level 9 left and the last living enemy more than 10 m away. Take over by hand then.
- General settings: tick 0.5 seconds in combat and 2 seconds outside, portrait toggles on, debug logging off, no global rules. The presets and packs that the mod brings along are not used.

**Against a living caster who hits as hard as [Fan Angel](angel-oracle-fan-angel.md)** rules 1 and 2 are not the best: they heal him while Last Stand still protects him, and her next spell takes the HP away again. The [better rules](mods/duel-test/README.md#the-better-rules) of the duels wait for the end of Last Stand. They were made for that one opponent and are not in use in the game.

**Against several strong bodies**, such as those of a Swarm, never use the rules made for that single opponent: with them he lost to [Fan Swarm](mods/duel-test/README.md#fan-swarm-against-fan-lich). With [rules for several bodies](mods/duel-test/README.md#rules-against-several-bodies) he won 6 of 6. The rules in the game were not tested against a Swarm.

### The rules of the companions

Their own Artificial Intelligence stays **on**: it makes the normal attacks. The rules add what it does not do. The skeleton has no rules. **Margin** is the companion's best attack bonus minus the enemy's AC; at -13 only a roll of 13 or more hits.

| Who | # | Rule | Only if |
|---|---:|---|---|
| **Kestoglyr** | 1, 2 | Power Attack off, or on | Margin below -13, or -5 and better, against his target |
| | 3 | Attack the lowest AC | Within 20 m |
| **Staunton** | 1 | Harm heals an undead companion (150 HP) | Below 30% HP, close |
| | 2 | Dispel Magic, Greater on the highest-level enemy | The enemy has one of 20 big buffs (Foresight, Displacement, Mirror Image, Winds of Vengeance and so on) and 30% HP or more |
| | 3 | Dispel Magic, when level 6 is used up | As in 2, and his margin is below -10 |
| | 4 | Aspect of War, once per fight | An enemy is close |
| | 5 | Fervor on himself | Below 75% HP |
| | 6, 7, 8 | Power Attack off or on; attack the lowest AC | As for Kestoglyr |
| **Queen Galfrey** | 1 | Inspire Courage on | It is off |
| | 2 | Haste | It is missing |
| | 3 | Slow | 2 enemies would need a 9 or more on the die to save |
| | 4 | Brilliant Inspiration on Kestoglyr, Delamere, Arueshalae, Staunton, in this order | The buff is missing, within 20 m |
| | 5 | Attack the lowest AC | Within 40 m |
| **Delamere** | 1 | Studied Target | Her target has not got it |
| | 2 | Hunter's Surprise, once per fight | Margin -12 or better |
| | 3, 4, 5 | Deadly Aim off or on; attack the lowest AC | As for Kestoglyr, within 40 m |
| **Arueshalae** | 1 | Instant Enemy | Her target is no outsider, undead or humanoid, has 60% HP or more and is within 20 m |
| | 2, 3, 4 | Deadly Aim off or on; attack the lowest AC | As for Delamere |

### Putting the rules back

The file is in this repo: [mods/wrath-tactics-fan-lich.json](mods/wrath-tactics-fan-lich.json).

1. Copy it to `Mods\WrathTactics\UserSettings\tactics-5630ca76f8d642d0ae185d55b0ff4207.json`.
2. Load a save. The mod reads the file at every load of an area.

- **For a new playthrough** two ids change: the long number in the file name (`GameId` in the save's `header.json`) and the character's id `cb3a486d-9a35-400a-ab64-9fa6705d22c9` inside the file. The companions have ids of their own there.
- **Every rule with a Grandmaster's Rod cannot be made in the window.** Their rod setting is `"MetamagicRod": 3` (Empower 1 + Maximize 2), which finds any Grandmaster's Rod with charges. The window's list only knows single metamagic, shows "none" for these rules, and would remove the rod if something else is chosen there. A rule that toggles the rod itself finds only the first of the two rods.
- After a change in the window the mod writes the file again: copy it back to this repo.

### Fan Angel

She has 38 rules of her own; the table with all of them is on [her page](angel-oracle-fan-angel.md#automatic-rules), and so are the [test fights](angel-oracle-fan-angel.md#automatic-fights). The file is [mods/wrath-tactics-fan-angel.json](mods/wrath-tactics-fan-angel.json). To put it back, copy it to `Mods\WrathTactics\UserSettings\tactics-c5de300cb4ac42acbed715f7899fc231.json` and load a save of hers. Her character id inside the file is `dd909f7a-b308-4b16-8b23-175f9c31762f`. The notes above on a new playthrough and on the Grandmaster's Rod count for this file too.

What the mod turned out not to be able to do, seen in its log while her rules were made:

- **The condition "DC minus save" does not work for Holy Word and Blasphemy:** the mod finds no save on them. The rules compare the Will save of the enemy with a fixed number instead.
- **The Robe of Runes cannot be used by a rule** (`engine-unavailable`): the game wants to know which slot to give back.
- **A quickening rod is not needed for spells of level 7 or lower** while the Sword of Heaven burns: Speed of Light makes them swift actions, and the mod counts them as swift.
- **After the buffs save to a new slot and load that save.** Then Phoenix Gift goes off before Last Stand and not during it ([test](angel-oracle-fan-angel.md#phoenix-gift-before-last-stand)). The rules and the buffs come back with the save.
- **The mod does not know Last Stand.** Conditions on its buffs do the work. `LastStandBuffEffect` (`f419534f15255be49a4f0117bc727cad`) is on her while it runs: no healing then if a Phoenix Gift is up. `LastStandBuff` (`c5455f88975e16648b4abc47a28fa120`) is hidden and stays on her until Last Stand goes off; a rest brings it back. As long as it is there, no new Phoenix Gift is cast.
- **A Heal takes the free spell of Razmir's Mask if that is ready,** although Speed of Light would make it a swift action anyway. A rule that needs the free spell has to stand before the healing rules ([seen in fight 3](angel-oracle-fan-angel.md#the-renewal-of-phoenix-gift)).

### Fan Dragon

She has 19 rules against monsters; the table is on [her page](gold-dragon-oracle-fan-dragon.md#automatic-rules). The file is [mods/wrath-tactics-fan-dragon.json](mods/wrath-tactics-fan-dragon.json). To put it back, copy it to `Mods\WrathTactics\UserSettings\tactics-774551d86e0b43d697bfd5eec779b364.json` and load a save of hers. Her character id inside the file is `8e5d4ccd-b265-4abe-9915-076a7375c8f6`. The script [make-dragon-monster-rules.js](mods/duel-test/make-dragon-monster-rules.js) writes the same file. For a duel put [rules-dragon.json](mods/duel-test/rules-dragon.json) in its place; [make-dragon-rules.js](mods/duel-test/make-dragon-rules.js) writes that one.

- **The breath is an ability, not a spell** (`CastAbility`), and the rule aims it at the ground 1.5 m in front of the enemy. Aimed at him, Razmir's Mask would send it back, and if a cloud hides him she walks up to him first. When he stands beside her, that point lies behind her back and the breath hits nobody; a second rule aims at him then.
- **The game's own AI has to be off for her** (the round button beside the portraits; it is saved with the character). With it on, the game orders weapon attacks between the spells of the rules and runs her into melee.
- **The condition `SpellResistMargin`** is her caster level minus the spell resistance of the enemy, for the spell of that rule. From -13 up the spell gets through in at least 4 of 10 casts.
- **An order given before her turn is not lost, it waits,** and the breath then goes where the enemy stood when it was given. A rule of its own keeps her still for the first second of a duel.
- **Dragon Pride needs two conditions:** its buff is gone and its cooldown is not running. The game refuses the cast otherwise, and the rule would try again and again.
- **Bolstered spells** are found by a mark in the name of the spell: `#512` after the level.

### Fan Legend

He has 9 rules; the table is on [his page](legend-archer-fan-legend.md#how-to-play-him). The file is [mods/wrath-tactics-fan-legend.json](mods/wrath-tactics-fan-legend.json). To put it back, copy it to `Mods\WrathTactics\UserSettings\tactics-84be5e6440c04654aff8876dfeb396c6.json` and load a save of his. The script [make-legend-rules.js](mods/duel-test/make-legend-rules.js) writes the same file.

- **`AttackTarget` is enough for an archer:** the order is a full attack, and the free Heal and the one with the rod do not stop it.
- **The game's own AI is off for him too,** otherwise it picks targets of its own.

### Fan Trickster

He has 8 rules; the table is on [his page](trickster-sword-saint-fan-trickster.md#how-to-play-him). The file is [mods/wrath-tactics-fan-trickster.json](mods/wrath-tactics-fan-trickster.json). To put it back, copy it to `Mods\WrathTactics\UserSettings\tactics-4dfa24ac975e4ce2998fdff287edfbd5.json` and load a save of his. The script [make-trickster-rules.js](mods/duel-test/make-trickster-rules.js) writes the same file.

- **A Potion of Heal can be the free cast of Razmir's Mask.** It then costs no action and does not stop the full attack.
- **Wrath Tactics leaves an enemy below 0 HP alone.** Monsters die at 0 HP, so it does not matter against them. A character of the player's kind may only be unconscious: order the attack again by hand ([why](duel-rules-and-mechanics.md#when-a-unit-dies)).
- **The game's own AI is off for him too.**

### Fan Bow Dragon

She has 22 rules for everyday play, not tried against monsters yet: [mods/wrath-tactics-fan-bow-dragon.json](mods/wrath-tactics-fan-bow-dragon.json), written by [make-dragon-bow-monster-rules.js](mods/duel-test/make-dragon-bow-monster-rules.js). To put them back, copy the file to `Mods\WrathTactics\UserSettings\tactics-f1d3c4e3c8144fc9856c6bcc200e6e1c.json` and load a save of hers. The rules for duels are [other files](gold-dragon-oracle-fan-bow-dragon.md#automatic-rules).

- **`ABMinusAC` uses the attack bonus of the sheet,** without the penalties of Deadly Aim and Rapid Shot. Her limits take that into account.
- **The game switches a rod on when it goes into a quick slot.** Switch all rods off before saving, or the buff buttons use up their charges.
- **The game's own AI is off for her too.**

### Fan Axe

He has 10 rules; the table is on [his page](legend-axe-thrower-fan-axe.md#how-to-play-him). The file is [mods/wrath-tactics-fan-axe.json](mods/wrath-tactics-fan-axe.json). To put it back, copy it to `Mods\WrathTactics\UserSettings\tactics-8da0bb54c4ca4add9c42e28748e0f403.json` and load a save of him.

- **Only one swift action a round.** Greater Bane and Arcane Accuracy both take it, and the rule that stands higher gets it. Accuracy is worth more: 9 of 11 throws hit instead of 4 to 5.
- **The rules wait until a full attack is over,** about 6 seconds, before they cast the free spell of Razmir's Mask or Arcane Accuracy again.
- **`ABMinusAC`** compares the attack bonus with the armor class of the nearest enemy. His rules for Deadly Aim and Greater Bane depend on it.
- **The game's own AI is off for him too.**

### The characters built since 2026-12-26

| Character | Rules | Copy to `Mods\\WrathTactics\\UserSettings\\` as |
|---|---|---|
| [Fan Demon](demon-axe-thrower-fan-demon.md) | [wrath-tactics-fan-demon.json](mods/wrath-tactics-fan-demon.json) | `tactics-9182a164b5ce4d17bef545cea5aa95da.json` |
| [Fan Aeon](aeon-axe-thrower-fan-aeon.md) | [wrath-tactics-fan-aeon.json](mods/wrath-tactics-fan-aeon.json) | `tactics-f4dbef8ebb9e48adaa1594b4ceed31ce.json` |
| [Fan Devil](devil-axe-thrower-fan-devil.md) | [wrath-tactics-fan-devil.json](mods/wrath-tactics-fan-devil.json) | `tactics-46b5dc43a77d470cbeb01a08a05853eb.json` |
| [Fan Azata](azata-estoc-fan-azata.md) | [wrath-tactics-fan-azata.json](mods/wrath-tactics-fan-azata.json) | `tactics-eea6e3a4b9774d3293abbf55f3ecf789.json` |
| [Fan Swarm Five](swarm-five-classes.md) | [wrath-tactics-fan-swarm-five.json](mods/wrath-tactics-fan-swarm-five.json) | `tactics-96499f1c42ee4720ab250f480daf3f94.json` |
| [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md) | [wrath-tactics-fan-dragon-saint.json](mods/wrath-tactics-fan-dragon-saint.json) | `tactics-8346b2628082431ba6343cb6ab429567.json` |
| [Fan Legend Five](legend-axe-thrower-fan-legend-five.md) | [wrath-tactics-fan-legend-five.json](mods/wrath-tactics-fan-legend-five.json) | `tactics-33f7e364e3a847f89fb57f84659318b7.json` |
| [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) | [wrath-tactics-fan-swarm-caster.json](mods/wrath-tactics-fan-swarm-caster.json) | `tactics-80aff0294ad448309161d4cafc30ccaf.json` |
| [Fan Ghost](fan-ghost-pve.md#automatic-rules) and his party, against monsters. **Installed** | [wrath-tactics-fan-ghost-pve.json](mods/wrath-tactics-fan-ghost-pve.json) | `tactics-4c5eec0959e14f70948b22897c2ced30.json` |
| [Fan Ghost](trickster-bloodrager-fan-ghost.md#automatic-rules) in duels. Installed too, in the folder of the duel mod, which takes them in every duel | [wrath-tactics-fan-ghost.json](mods/wrath-tactics-fan-ghost.json) | `Mods\DuelTest\duel-rules-4c5eec0959e14f70948b22897c2ced30.json` |

### Rules for somebody who fights with a weapon

Read in the debug log of the plugin on 2026-12-27, after Fan Azata had not cast a single free spell in a duel of 49 seconds:

- **The game starts the next full attack by itself,** a tenth of a second after the last one. The rule "Full attack" fires once, at the start of the fight, and conditions on it do not hold the later attacks back.
- **Every other rule has one moment a round:** when a full attack ends, the plugin runs its list once, and what is ready then goes out. A free spell that is not ready at that moment waits 6 more seconds.
- **So a power that fires by itself can lock the free spell out for good.** Thundering Blows takes the marker of Razmir's Mask at the first miss of every round. Against AC 70 there is a miss in every round, and her song ran out after 48.8 seconds both times. The cure is a rule without the marker as a condition: when the song is nearly over, the spell goes out in place of one full attack.
- **Arcane Strike takes the swift action of every round** as long as it is on. Together with Arcane Accuracy the accuracy comes once, at the start, and never again. Take one of the two: Arcane Strike (+5 damage) if nearly every blow hits, Arcane Accuracy if not.

### What the plugin does without saying so

Read in its code or seen in its log, up to 2026-12-28. Most of it was found because somebody stood idle or cast the wrong thing in a duel.

- **The range words are short:** Melee 2 m, Cone 5 m, Short 10 m, Medium 20 m, Far 30 m, Long 40 m, from center to center. "Cone" is not the 50 feet of a breath weapon.
- **A clone of a Swarm counts as a pet,** like a wolf. "Not a pet" leaves all five out, for friends and for enemies. Ask for the class Swarm That Walks instead.
- **An empty rod does not stop a rule.** The spell is then cast without the rod, as a standard action. So a rule with the Grandmaster's Rod has to stand before the rules that need the standard action for something else.
- **A swift or free action waits while the character's own attack runs.** [Fan Ghost](trickster-bloodrager-fan-ghost.md) shouts about every 10 seconds instead of every 6.
- **A rule whose action is on cooldown is skipped,** and the next one is tried. The order of the rules is the order of wishes, not a sequence.
- **Metamagic versions must exist in the spellbook,** also for somebody who does not prepare spells. A version that is missing there is silently not cast.
- **"Slots at this level"** counts every memorized spell of the level for somebody who prepares spells, not the one the rule wants to cast.
- **All conditions about "the enemy" are asked of the same enemy,** nearest first, and the first who meets all of them becomes the target.
- **"Number of enemies" is one statement for a whole group of conditions:** all counts in the group are read together, with the operator of the first and the largest number, and an enemy is counted only if he also meets every condition on "the enemy" that stands beside them. So a count belongs into a group of its own ([Fan Ghost](trickster-bloodrager-fan-ghost.md) displayed all the time, because "fewer than 2" was always true).
- **There is no condition for the time a buff still runs.** A rule that has to act before something ends needs the clock, "rounds of the fight", and that clock runs about 0.3 seconds ahead of the rounds in which cooldowns and [Razmir's Mask](duel-rules-and-mechanics.md#razmirs-mask-and-spell-turning) come back.
- **"Aim at the point of the target"** means 1.5 m in front of it, on the side of the caster. An area with a small radius misses whoever stands behind.
- **A condition can ask for a class, not for its level.** Stalwart comes at Inquisitor 11, so the rules of [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) ask for "Inquisitor and not Fighter".
- **Scrolls that are only in the pack cost no action** when the plugin reads them. [The duel mod](mods/duel-test/README.md) charges the action, for both sides.

### Tests of the first version on 2026-12-24

Unfair, real time with pause, Threshold, solo with the skeleton, both buff groups on. No spell was ordered by hand. These fights ran with the 12 rules of the first version. The numbers come from the combat log and the mod's log.

| Fight | Enemies | Artificial Intelligence | Result |
|---:|---|---|---|
| 1 | Vavakia, 2 Coloxus Dominators, Kalavakus Marauder | On | All dead after 7 Feasts, 18 seconds of game time, no HP lost. The skeleton died |
| 2 | Calamitous Keketar, with the slots and rods left from fight 1 | On | Dead in 15 seconds, no HP lost; one standard cast lost to a staff attack |
| 3 | 2 Malignant Succubus Deadeyes, Kalavakus Marauder, with 1 slot of level 7 and 2 of level 8 left | On | Healed from 130 to 452 HP by the rules, then out of slots and down to 29 HP. Broken off: he should not start a fight that empty |
| 4 | The same as in fight 1 | **Off** | All dead after 11 Feasts, 23 seconds, no HP lost, no staff attack, no warning in the log |
| 5 | The same as in fight 1 | **Off** | All dead after 8 Feasts, 25 seconds. The heal below was tested here |
| 6 | The same as in fight 1, with all 12 rules | **Off** | All dead after 6 Feasts, 16 seconds, no HP lost, no Tsunami |
| 7 | 2 Skeletal Champion Executors, Adamantine Golem Vanguard, Kalavakus Marauder; then the Vavakia of the map joined | **Off** | Both Feasts passed over the nearer undead and killed the Kalavakus, then Tsunami. Four strong attackers at once brought him to 1 HP twice; the heal worked. Broken off |
| 8 | Skeletal Champion Executor, Adamantine Golem Vanguard | **Off** | Only Tsunami, no Feast. The standard cast stood before the swift one, and the swift one never came. The order was changed, and the fight broken off |
| 9 | The same as in fight 8; then the 4 of fight 1 joined | **Off** | All 6 dead in 25 seconds: 5 Tsunamis and 5 Feasts, no HP lost, no warning in the log |

- **The heal while Deadly Magic is on works (fight 5).** Hit for the first time, he switched Deadly Magic off, was healed from 134 to 452 HP as soon as he could act, switched Deadly Magic on again and cast the next Feasts within half a second. For the test the limit was 99% HP instead of 50%; only that number was changed afterwards. It went from 40% to 50% because three enemies took over 300 HP from him in about a second.
- **Tsunami against undead and constructs:** 134 to a Skeletal Champion (save made) and 243 to the golem with a Grandmaster's Rod, each cast. The undead and the golems of fights 7 to 9 were placed with ToyBox for the test and are in no save.
- **When the swift action is already used, a swift rule becomes a standard cast without a rod.** That happened twice in fight 9: a Tsunami right after a swift Feast, and a Feast right after a swift Tsunami, which also broke off a Tsunami that had just begun. It costs some damage.
- **For about 5 seconds of fight 5 he was out of control.** That was Consciousness Malfunction, an effect of the Threshold map after a failed Will save: the victim attacks the nearest target. No rule can stop it.

### Tests of the silence and the party on 2026-12-24

The final rules came out of these fights; the faults found were fixed. Unfair, real time with pause, no spell ordered by hand. Except for the group of the Vavakia (2 Coloxus Dominators, a Kalavakus Marauder and the Keketars they call) the enemies were placed with ToyBox and are in no save. "CR 25 Lich" is the unit `DLC3_CR25_Lich`, "Champion" a Skeletal Champion Executor, "Golem" an Adamantine Golem Vanguard. Times are from the clock of the mod's log and include short pauses.

| Fight | Who | Enemies | Result |
|---:|---|---|---|
| 10 | Alone | 1 CR 25 Lich | Dead in 30 seconds, no HP lost, no spell from it |
| 11 | Alone | 2 CR 25 Liches | Both dead in 60 seconds, no HP lost, no spell from them. Found: the wave that ran the wrong way |
| 12 | Alone | 3 CR 25 Liches | All dead in 34 seconds, no HP lost, no spell from them |
| 13 | Party | Group of the Vavakia | Won in 52 seconds, Fan Lich at full HP. Arueshalae and Staunton fell |
| 14 | Party | 2 CR 25 Liches, 3 Champions, 1 Golem | All dead in 26 seconds, **nobody fell** |
| 15 | Party | 2 CR 25 Liches, 3 Champions | Won in 48 seconds, but **all five companions fell** and Fan Lich was down to 31 HP before a heal. Found: Stormbolts without a rod after a quickened heal |
| 16 | Party, **his rules off** | 2 Frost Giants, then 3 with 1 Champion; the group of the Vavakia joined | The companions beat the giants and the Champion, then lost |
| 17 | Party | 1 CR 25 Lich, 2 Champions, 2 zombie lords; the group of the Vavakia joined | **Lost.** He cast Feasts at the demons while the Champions beside him went on killing |
| 18 | Party | The same without the group of the Vavakia | All dead in 31 seconds. Only Fan Lich (lowest 330 HP) and Staunton stood at the end |
| 19 | Alone | 3 Golems | All dead in 35 seconds, no HP lost: Tsunami, then Stormbolts. With the rules before, the third Golem had lived and he had been down to 32 HP |
| 20 | Alone | Group of the Vavakia | All dead in 44 seconds, lowest 320 HP |
| 21 | Party | The mix of fight 17 again | **Lost** after 40 seconds. All 5 undead died, then the demons killed him. Found: Stormbolts first and the standard cast before the swift one were mistakes; both changed |
| 22 | Alone, new order | Group of the Vavakia | All dead in 30 seconds, lowest 258 HP. Found: the free cast was lost every round after the first |
| 23 | Alone, with the wait | Group of the Vavakia | All dead in 29 seconds, lowest 362 HP |
| 24 | Party, with the wait | Group of the Vavakia | All dead in 32 seconds, **nobody fell**, Fan Lich lost no HP |
| 25 | Party, with the wait | The mix of fight 17 again | The undead died in 20 seconds, only Galfrey fell. The demons came 15 seconds later: **lost.** Only the Kalavakus died. His slots of levels 7 and 8 were used up, and he stood still. Found: level 9 was never used in a party; Negative Eruption added |
| 26 | Party, final rules | The mix of fight 17 again | The undead died in 17 seconds, nobody fell. The demons came 10 seconds later: **lost, with 1 Coloxus Dominator left.** The Vavakia, the Kalavakus and the other Coloxus died. All his slots of levels 7, 8 and 9 were used up |
| 27 | Alone, final rules | 1 CR 25 Lich | Dead in 12 seconds, no HP lost, no spell from it |
| 28 | Alone, final rules | 3 Golems | All dead in 15 seconds, no HP lost |

- **The mix of fight 17 is still lost** (fights 17, 21, 25 and 26): 1 CR 25 Lich, 2 Champions and 2 zombie lords, and seconds later the group of the Vavakia. Each half alone is won (fights 18 and 24). In fight 26 the slots ran out one Coloxus too early; a Destructive Dispel had also kept him from acting for about 7 seconds. **Fight one half, rest, then the other.**
- **Rules that never came up:** Fan Lich 3, 54 and the free cast of Chain Lightning, and Delamere's Studied Target, which her own Artificial Intelligence casts. Rule 55 was tested with a shorter distance, the rules against constructs only alone. Every other rule of the companions ran at least once.
- **Who does the damage depends on the enemy.** Against the demons of fight 13 Fan Lich dealt 10,404 and the five companions together 862. Against the undead of fight 18, where he has no Feast, they dealt 2,258 (Kestoglyr alone 1,656) and he 613.
- **The companions die easily on Unfair.** A Champion hits with +62 for about 190 a blow.
- **Restore Undead heals Arueshalae under Blessing of Unlife:** 321 HP in one cast. The other side: a Keketar's Heal then hurts her like an undead, 300 HP at once.
- **His mask can silence friends.** It turned the Vavakia's breath back while Deadly Magic was on; Staunton stood in the way and could not cast for about 15 seconds. Deadly Magic works on everything that counts as his ability.
- **A real opponent plays better than these Liches.** The silence is proven, a duel against another player is not.

### Four Feasts in the first round

In fights 4 and 5 he cast four Feasts within 4 seconds of game time: 456 + 456 + 456 + 342 = **1,710** to the Vavakia. By hand the opening is three and 1,111. Two things come together:

1. **Two free casts close together.** Razmir's Mask gives a free spell every 6 seconds by its own clock, which does not start with the fight. A free spell that is ready is kept until it is used. He first had to walk into range, so the stored one was cast late, and the next one came half a second later. When the next one comes differs from fight to fight. **It is not one more cast per round:** the following free casts are 6 seconds apart again. Without that luck it is three casts, as in fight 1.
2. **The swift cast deals 456 instead of 313 in round 1.** The mod quickens it with **Draven's Hat** first. The hat is not in the group of the rods, so it does not switch the Grandmaster's Rod off, and both work on the same spell. By hand it would be `-` instead of `8` for the first swift cast (not tried by hand). It uses one more charge of the Grandmaster's Rod, so all 6 are gone earlier: after the free cast of round 3 in fight 1, after round 2 in fight 4. More damage at once, a little less in total.

### Why not another mod or the game's own automatic

- **AI Control** decides by itself what to cast. It cannot be told this fixed order of casts, rods and the heal, so it is not installed. The companions have rules in Wrath Tactics; never run both mods together.
- **The game's right-click automatic** repeats one ability before each attack. It cannot switch rods or alternate three versions of a spell ([rules](duel-rules-and-mechanics.md#extra-and-faster-spells)).
- **The Swarm characters do not need it:** six bodies get one target by hand, and Arcane Accuracy runs on the right-click automatic.

## Buff It 2 The Limit

What the buttons cast for a duel is listed in [the full buff set](duel-buffs.md).

It casts a whole list of buffs with one click. The three buttons are at the lower left: Normal, Important (star) and Quick (clock); the fourth opens the menu. In the settings files Normal is called `Long`.

| Setting | Value | Why |
|---|---|---|
| Allow in combat | **Off** | The mod casts without using actions. In a fight that would be free casts |
| Overwrite buffs | Off | A buff that is still running is skipped, so a second click wastes nothing |
| Scrolls, potions, equipment, songs, activatables | On | Freedom of Movement comes from a scroll, Heroism, Greater of the Swarm from potions |
| Use Magic Device tries | 3 | |
| Animations, casting at combat start, hotkeys | Defaults, nothing set | |

The lists belong to the playthrough and are on the pages of the characters:

| Character | Buttons in use | List | Settings file in this repo | Name in `Mods\BuffIt2TheLimit\UserSettings` |
|---|---|---|---|---|
| Fan Lich, alone and with the party | Important, Normal | [Alone](undead-sorcerer-fan-lich.md#buffs), [party](lich-party.md#buff-buttons) | [buff-it-2-fan-lich.json](mods/buff-it-2-fan-lich.json) | `bi2tl-5630ca76f8d642d0ae185d55b0ff4207.json` |
| Fan Angel | Important, Normal | [Groups](angel-oracle-fan-angel.md#buffs) | [buff-it-2-fan-angel.json](mods/buff-it-2-fan-angel.json) | `bi2tl-c5de300cb4ac42acbed715f7899fc231.json` |
| Fan Dragon | Important, Normal | [Groups](gold-dragon-oracle-fan-dragon.md#buffs) | [buff-it-2-fan-dragon.json](mods/buff-it-2-fan-dragon.json) | `bi2tl-774551d86e0b43d697bfd5eec779b364.json` |
| Fan Legend | Important, Normal | [Groups](legend-archer-fan-legend.md#buffs) | [buff-it-2-fan-legend.json](mods/buff-it-2-fan-legend.json) | `bi2tl-84be5e6440c04654aff8876dfeb396c6.json` |
| Fan Trickster | Important, Normal | [Groups](trickster-sword-saint-fan-trickster.md#buffs) | [buff-it-2-fan-trickster.json](mods/buff-it-2-fan-trickster.json) | `bi2tl-4dfa24ac975e4ce2998fdff287edfbd5.json` |
| Fan Axe | Important, Normal | [Groups](legend-axe-thrower-fan-axe.md#buffs) | [buff-it-2-fan-axe.json](mods/buff-it-2-fan-axe.json) | `bi2tl-8da0bb54c4ca4add9c42e28748e0f403.json` |
| Fan Bow Dragon | Important, Normal | [Groups](gold-dragon-oracle-fan-bow-dragon.md#buffs) | [buff-it-2-fan-bow-dragon.json](mods/buff-it-2-fan-bow-dragon.json) | `bi2tl-f1d3c4e3c8144fc9856c6bcc200e6e1c.json` |
| Fan Demon | Important, Normal | [Groups](demon-axe-thrower-fan-demon.md#buffs) | [buff-it-2-fan-demon.json](mods/buff-it-2-fan-demon.json) | `bi2tl-9182a164b5ce4d17bef545cea5aa95da.json` |
| Fan Aeon | Important, Normal | [Groups](aeon-axe-thrower-fan-aeon.md#buffs) | [buff-it-2-fan-aeon.json](mods/buff-it-2-fan-aeon.json) | `bi2tl-f4dbef8ebb9e48adaa1594b4ceed31ce.json` |
| Fan Devil | Important, Normal | [Groups](devil-axe-thrower-fan-devil.md#buffs) | [buff-it-2-fan-devil.json](mods/buff-it-2-fan-devil.json) | `bi2tl-46b5dc43a77d470cbeb01a08a05853eb.json` |
| Fan Azata | Important, Normal | [Groups](azata-estoc-fan-azata.md#buffs) | [buff-it-2-fan-azata.json](mods/buff-it-2-fan-azata.json) | `bi2tl-eea6e3a4b9774d3293abbf55f3ecf789.json` |
| Fan Swarm Five | Important, Normal | [Groups](swarm-five-classes.md#buffs-and-switches) | [buff-it-2-fan-swarm-five.json](mods/buff-it-2-fan-swarm-five.json) | `bi2tl-96499f1c42ee4720ab250f480daf3f94.json` |
| Fan Dragon Saint | Important, Normal | [Groups](gold-dragon-axe-thrower-fan-dragon-saint.md#buffs) | [buff-it-2-fan-dragon-saint.json](mods/buff-it-2-fan-dragon-saint.json) | `bi2tl-8346b2628082431ba6343cb6ab429567.json` |
| Fan Legend Five | Important, Normal | [Groups](legend-axe-thrower-fan-legend-five.md#buffs) | [buff-it-2-fan-legend-five.json](mods/buff-it-2-fan-legend-five.json) | `bi2tl-33f7e364e3a847f89fb57f84659318b7.json` |
| Fan Swarm Caster | Important, Normal | [Groups](swarm-wizard-fan-swarm-caster.md#buffs) | [buff-it-2-fan-swarm-caster.json](mods/buff-it-2-fan-swarm-caster.json) | `bi2tl-80aff0294ad448309161d4cafc30ccaf.json` |
| Fan Ghost, alone and with his party | Important, Normal | [Groups](trickster-bloodrager-fan-ghost.md#buffs), [party](fan-ghost-party.md#buffs) | [buff-it-2-fan-ghost.json](mods/buff-it-2-fan-ghost.json) | `bi2tl-4c5eec0959e14f70948b22897c2ced30.json` |
| Fan, Swarm Sword Saint | Normal, Important | [Groups](swarm-sword-saint-ie-character-plan.md#buff-groups-in-buff-it-2-the-limit) | [buff-it-2-swarm-sword-saint.json](mods/buff-it-2-swarm-sword-saint.json) | `bi2tl-79780339970444538bda1f8381a34737.json` |
| Fan Diviner | Normal, Quick | [Groups](swarm-diviner.md#buff-groups-in-buff-it-2-the-limit) | [buff-it-2-swarm-diviner.json](mods/buff-it-2-swarm-diviner.json) | `bi2tl-f80c6ef369c14edf95b9d1d5ac2eea01.json` |

To put a list back, copy the file to that folder under the name in the last column, then load a save of the character. In the file of Fan Lich the Scroll of Freedom of Movement is limited to 1 and to the main character; the mod's window cannot do that.

## ToyBox

- **Only two things are used:** adding items up to the cap (Search and Pick), and "Change Party" (Bag of Tricks, Common). No scores, feats, resources or charges are changed.
- **Time scale is 1** and the alternate time scale is off. No cheat for unlimited spells, charges or rests is on.
- After an item was added: save to a new slot and count it in [item availability](item-availability.md).

## All settings files

Copies of every settings file of the test game, made on 2026-12-24, those of Fan Dragon on 2026-12-25. Close the game before putting one back, and keep the file it replaces.

| File in this repo | Holds | Goes to |
|---|---|---|
| [general-settings.json](mods/general-settings.json) | Every option of the game: difficulty, automatic crusade, real time, auto-pause, graphics, key bindings ([what matters and why](requirements-and-settings.md)) | `general_settings.json` in `%USERPROFILE%\AppData\LocalLow\Owlcat Games\Pathfinder Wrath Of The Righteous` |
| [wrath-tactics-fan-lich.json](mods/wrath-tactics-fan-lich.json), [wrath-tactics-fan-angel.json](mods/wrath-tactics-fan-angel.json), [wrath-tactics-fan-dragon.json](mods/wrath-tactics-fan-dragon.json) | The automatic rules, the companions of the Lich included | [Above](#putting-the-rules-back) |
| [buff-it-2-fan-lich.json](mods/buff-it-2-fan-lich.json), [fan-angel](mods/buff-it-2-fan-angel.json), [fan-dragon](mods/buff-it-2-fan-dragon.json), [fan-demon](mods/buff-it-2-fan-demon.json), [fan-aeon](mods/buff-it-2-fan-aeon.json), [fan-devil](mods/buff-it-2-fan-devil.json), [fan-azata](mods/buff-it-2-fan-azata.json), [fan-swarm-five](mods/buff-it-2-fan-swarm-five.json), [swarm-sword-saint](mods/buff-it-2-swarm-sword-saint.json), [swarm-diviner](mods/buff-it-2-swarm-diviner.json) | The buff buttons | [Above](#buff-it-2-the-limit) |
| [toybox-settings.xml](mods/toybox-settings.xml) | ToyBox, no cheat switched on | `Mods\0ToyBox0\Settings.xml` |
| [toybox-key-bindings.json](mods/toybox-key-bindings.json) | Its keys | `Mods\0ToyBox0\UserSettings\bindings.json` |
| [duel-test/duel.json](mods/duel-test/duel.json), [rules-angel-better.json](mods/duel-test/rules-angel-better.json), [rules-lich-better.json](mods/duel-test/rules-lich-better.json); [duel-dragon.json](mods/duel-test/duel-dragon.json), [rules-dragon.json](mods/duel-test/rules-dragon.json), [rules-dragon-monsters.json](mods/duel-test/rules-dragon-monsters.json) | The duels, the fights against monsters and the rules used in them. In use at the moment is the set of Fan Dragon. Not installed: [duel-swarm.json](mods/duel-test/duel-swarm.json), [rules-swarm.json](mods/duel-test/rules-swarm.json) and [rules-lich-group.json](mods/duel-test/rules-lich-group.json) for the trial with the Swarm | `Mods\DuelTest` ([its page](mods/duel-test/README.md)) |

Puzzle Skip has no settings, and Unity Mod Manager runs with its defaults.

## Not installed

| Mod | Why |
|---|---|
| Hansen Equipment Manager, Hansen Runtime Equip Fix | Removed on 2026-12-22: they only served one old Angel Oracle party |
| AI Control | [Above](#why-not-another-mod-or-the-games-own-automatic) |
| Tabletop Tweaks and other rule or bug-fix mods | They change feats, stacking and items, so the numbers in this repo would no longer hold, and some cannot be removed from a save |
| ModFinder, Quick Cast | Useful but optional: one shows updates of mods, the other is a movable panel of spells |
