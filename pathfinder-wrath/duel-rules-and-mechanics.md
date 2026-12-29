# Duel rules and shared mechanics

The rules every solo duel build in this folder follows, and the game mechanics the builds share. The build pages link here instead of repeating them:

- [Five classes / Swarm](swarm-five-classes.md), first place: the character Fan Swarm Five
- [Oracle / Gold Dragon](gold-dragon-wizard.md), and the characters [with the breath](gold-dragon-oracle-fan-dragon.md) and [with a bow](gold-dragon-oracle-fan-bow-dragon.md)
- [Undead Sorcerer / Lich](undead-sorcerer-lich.md) and [the character](undead-sorcerer-fan-lich.md)
- [Oracle / Angel](angel-oracle.md) and [her character in the test game](angel-oracle-fan-angel.md)
- [Divination Wizard / Lich](lich-divination-wizard.md)
- [INT Sword Saint / Swarm](swarm-sword-saint.md) and [Divination Wizard / Swarm](swarm-diviner.md), scored for comparison
- [Paladin / Azata](azata-paladin.md)
- [Divination Wizard / Aeon](aeon-divination-wizard.md)
- [INT Sword Saint / Trickster](trickster-sword-saint.md), and [the character](trickster-sword-saint-fan-trickster.md)
- [Paladin / Oracle, Legend](legend-archer-fan-legend.md), the archer
- [Sword Saint / Sacred Huntsmaster, Legend](legend-axe-thrower-fan-axe.md), the axe thrower
- One set of classes on 4 paths: [Demon](demon-axe-thrower-fan-demon.md), [Aeon](aeon-axe-thrower-fan-aeon.md) and [Devil](devil-axe-thrower-fan-devil.md) throw two axes, the [Azata](azata-estoc-fan-azata.md) holds one estoc in both hands

How they compare, pair by pair, is in the [duel score sheet](duel-score-sheet.md).

## Duel rules

- All DLC. Character level 20 and MR10 (a [Legend](duel-score-sheet.md#legends-and-the-kinetic-sharpshooter) uses its level-40 progression).
- **Real time with pause, nothing else.** Both players may pause and give orders whenever they want. The two main characters start about 10 metres apart.
- Both sides use the same player-character numbers and difficulty; no one-sided "Unfair" enemy bonuses.
- Normal self-preparation is allowed, saving with the buffs up and loading that save before contact included. Every duration keeps running during preparation and combat, so the shortest buffs must still be up when they matter. The buff buttons of the mod do nothing once combat has started (seen in game on 2026-12-22), so everything long is cast before contact.
- **A side has lost when its main character is dead, clones, pets or companions standing or not** (owner's decision of 2026-12-27). Two exceptions: the main character returns by itself (next rule), or somebody raises the main character **within 12 seconds, and no later than 3 seconds after the last enemy has died** (the last one of the whole enemy party, not only its main character). In exchange everybody who fights against several bodies aims at the main body first, as a player would. The nearest other body is the target only while nobody can aim at the main body, or while its Last Stand holds it at 1 HP. A heal during the Last Stand counts beyond it, so whoever heals is the target again at once, and for the last 6 seconds of the Last Stand in any case. Until 2026-12-27 a side had lost only when everybody was down; results by that rule are marked. **The rule is the game's own** (read in the code on 2026-12-27). `GameOverController` knows two ways to lose: the whole party with its pets is unconscious, or a unit that is essential for the game is finally dead, and the main character always is one. On Unfair (Death's Door off, dead companions rise after combat off) the main character is finally dead the moment he or she dies. In combat the defeat comes 2 rounds (12 seconds) later, outside combat at once. So a Swarm whose main body dies has lost, even if clones stand and win the fight, unless a clone raises the main body in time, for example with a [Scroll of Resurrection](item-availability.md): a standard action, any distance, full HP. Such a rescue counts as often as it works, like Last Stand and the return of the Angel; there is one score, not one with and one without scrolls (owner's decision of 2026-12-27). It is no immortality: a clone with a free action has to be alive, the buffs are gone, and Swarm Feast has to be [switched on anew](swarm-five-classes.md#how-to-play). The 3 seconds after the last enemy come from the end of the combat: outside combat the defeat comes at once. Being unconscious is not enough. With Death's Door on, the first death does not count as final. **A unit that returns by itself after its death has not lost yet** (owner's decision of 2026-12-24). This concerns the Final Revelation of the [Angel](angel-oracle.md) and of the Legends with Oracle 20: 1 round dead, 1 round untargetable, then back with full HP. It is a rule of the duel, not of the game: for a player who fights alone in real time the group leaves combat 3 seconds after its last unit is down (`UnitCombatLeaveController`), and then the defeat comes at once (seen twice in game on 2026-12-24, [Angel test](angel-oracle-fan-angel.md#what-did-not-work-as-calculated)). By the code the return works if a companion or a pet still stands, or if the character is not in the player's own party. The [score sheet](duel-score-sheet.md#other-checks) says what changes without it.
- **No order that targets an enemy before contact.** A side that already has such an order running acts without its start delay ([start of the fight](#start-of-the-fight)), which would decide the duel before it begins.
- **The kit is fixed before the opponent is known:** gear, prepared spells and feats are chosen for any opponent, not for this one. The [score sheet](duel-score-sheet.md) says separately what changes when an opponent prepares for exactly one build.
- **Both sides bring their pets** (owner's decision of 2026-12-27; [which ones](duel-buffs.md#pets)).
- Owned units may fight: legal self-summons, path companions, class pets and Swarm clones. Declare each one before contact with its resources, gear and position. They start on their controller's side of the gap; no surrounding the opponent and no hostile actions before combat. Each acts with its own cooldowns. A summon does not automatically interrupt a cast, hit or block a teleport.
- Not allowed: outside teammates, an imported army of captured enemies (Repurpose), unlimited rest or preparation loops, repeated combat resets, more copies of an item than one playthrough gives ([equipment access](#equipment-access)). Each side has one rest's prepared and daily resources plus a declared, finite consumable inventory.
- **Both sides carry the [full buff set](duel-buffs.md)** (owner's decision of 2026-12-27): a duel of a character who misses buffs that anybody can read from a scroll says nothing about the build. Results from before 2026-12-27 06:00 were fought without the whole set and do not count for the scores.
- Natural progression: every selection must meet its prerequisites and come from the right menu when it is taken. Delaying a level-up or a mythic pick until its prerequisite exists is allowed. No respec at the end, and no ToyBox or other mod for the progression.
- A Swarm must declare a fixed Swarm Size, a legal clone count and real gear for every clone.

The start distance, the preparation rule and the item rule are the same as in the first version of this page; real time did not force a change there. The bold rules about defeat, orders and kits are new.

## Equipment access

- Declare the loadout before contact. An alternative item replaces the default in its slot; no swaps during combat, except between the declared weapon sets, which is a move-type command (up to 3 seconds of cooldown).
- **Any item may be used, up to the number of copies one normal playthrough gives:** the main campaign with the DLC content inside it, continued into Inevitable Excess by import. How the character was made does not matter. The counts, either-or rewards and what is not counted are in [item availability](item-availability.md). One build's main character and everything it fields (clones, pets, summons) share one count. Gear worn by a named enemy at a fixed place counts as a copy, because a dead unit's equipped items are lootable; random content and separate DLC campaigns do not. Both sides get the same allowance.
- Path-bound items stay with their path: only a Lich has a phylactery, and taking the wrist phylactery uses up the Engraved Lucky Bracers.
- **Inevitable Excess.** The DLC either imports a main-campaign save from before Threshold, with its inventory, gold, companions and pets, or creates a new character who has only what the DLC sells or contains. In game (checked 2026-12-21) the new character is made at level 1 and raised to level 20 / MR10 in a level-up dialog; Swarm-that-Walks is offered there only from MR8 ([creation log](swarm-sword-saint-ie-character-plan.md#how-inevitable-excess-actually-starts-a-new-character)). See [what that changes](duel-score-sheet.md#inevitable-excess-rules).
- In the test game, items are added with ToyBox instead of being bought or looted, never above these counts ([requirements](requirements-and-settings.md#items)).
- The item rule supplies items only. Scores, feats, path features, Swarm Size, resources and actions still come from the character's own progression.

## Action economy

Read from the installed game code on 2026-12-22 (`UnitCombatPrepareController`, `UnitCombatCooldownsController`, `UnitCommand`, `UnitAttack`, `UnitUseAbility`). A round is 6 seconds. There are no turns: every unit acts whenever its own cooldowns allow, both sides at the same time.

### Start of the fight

- Every unit that enters combat in the same moment is sorted by initiative result. The first one waits **1 second**, the last one **6 seconds**, the others are spread evenly in between: place *k* of *N* waits 1 + 5 × (*k* − 1) / (*N* − 1) seconds.
- **Two orders in the same moment** go in the order of turn-based mode: the higher initiative result of this fight first, then the higher bonus, then Dexterity. Never by lot (owner, 2026-12-24). The [mod for duels](mods/duel-test/README.md#what-is-made-equal) does it this way.
- **Only the order counts, not the margin.** 78 against 57 gives the same head start as 58 against 57: 5 seconds in a duel of two units, less for the first of several own units.
- Summons take over their caster's initiative result and stand next to it in the order. Own units therefore shorten the wait of a slower main character: alone against one faster main it waits 6 seconds, with four summons of its own about 2.
- A waiting unit can walk, but it cannot act or make attacks of opportunity, and it is flat-footed.
- All cooldowns are cleared when the fight starts, so whatever was cast just before contact costs nothing.
- A unit that appears later (a summon, for example) waits 1 second; several that appear together are spread from 1 to 6 seconds.

| Units in the fight | Waiting time by place, in seconds |
|---:|---|
| 2 | 1.0, 6.0 |
| 3 | 1.0, 3.5, 6.0 |
| 5 | 1.0, 2.3, 3.5, 4.8, 6.0 |
| 7 (one body against a Swarm with five clones) | 1.0, 1.8, 2.7, 3.5, 4.3, 5.2, 6.0 |

### Cooldowns and cast times

| Order | Takes effect after | Blocks what, counted from its start |
|---|---|---|
| Standard action, most spells included | 2 s (touch spells about 1 s, wands at once) | The next standard action for 6 s and move-type abilities for 3 s |
| Full-round spell: every Summon Monster from I to IX, and a spontaneous caster's standard spell with a metamagic feat on it | 6 s; 2 s from a scroll | As a standard action, so the cast fills the whole round |
| Move-type ability, change of weapon set, drinking a potion | 2 s or less | Move-type abilities for 3 s |
| Swift action, quickened spell | At once | Swift actions for 6 s |
| Free action, the mask's free spell | At once | Nothing |
| Walking | — | Nothing: walking is not an action |

- So each 6 seconds a unit has one standard action, one swift action, one move-type ability and any number of free ones, and it can walk in between.
- **A full attack is a standard action that is spread over the round:** attack number *i* of *N* lands after *i* × 6 / *N* seconds. A bow shoots as fast as its animation allows, so its volley lands in the first seconds. A full attack is allowed right after walking up; it is not allowed within 3 seconds of a move-type ability, while staggered, or on a charge without Pounce.
- **Movement:** a speed of 30 feet covers 30 feet in 3 seconds. The 10-metre gap takes about 3.3 seconds at 30 feet and 1.6 at 60. There is no 5-foot step: a unit simply walks, and leaving an enemy's reach provokes an attack of opportunity.
- **Attacks of opportunity** come from leaving reach, standing up, shooting, and casting without a successful defensive check. A unit's own attacks of opportunity refill 5.4 seconds after the first one is used.
- **A cast can be stopped.** Damage during its 2 (or 6) seconds forces a concentration check: d20 + caster level + casting score modifier (+ 4 with Combat Casting) against 10 + spell level + half the damage. Stun, daze, prone, paralysis or death ends the cast. Swift and free spells cannot be hit this way, and breath weapons, supernatural abilities, potions and wands need no check.
- **Pausing** costs nothing. Orders given on pause start together when it ends, so the swift, the free and the standard order of one round are given in one pause.
- **Ranges of spells are fixed,** whatever the caster level (`BlueprintAbility.GetRange`): Close 30 feet (9.1 m), Medium 40 feet (12.2 m), Long 50 feet (15.2 m), measured from body to body. Reach Spell goes one step up. Whoever is too far away walks closer first, and closer to his own friends too.
- **Effects per round** tick every 6 seconds after they were gained, the first time after 6 seconds. A Swarm Feast aura therefore deals its first damage about 6 seconds after contact.

### Extra and faster spells

- **Razmir's Mask free spell.** Every 6 seconds the wearer gets a marker that makes the next Spell-type ability a free action. It still uses the spell slot, and spell-like abilities (domain powers) do not qualify. Using another ability takes the marker away, so cast the intended free spell first. **A spell that is still being cast when the marker comes takes it away too** (seen in the log of 2026-12-24). A standard cast every 6 seconds can lose the free spell this way in every round; wait once until the marker is there, cast the free spell, then the standard one. In the duels of 2026-12-28 it came on every sixth second, counted from the start of the fight. An ability used in the last half second before the marker takes the new one away. A weapon attack or another ability that is still running holds the free spell back until it ends, a full attack for up to 5.5 seconds.
- **The mask also makes a full-round Summon Monster free and instant** (by the code: the free action type replaces the full round). Not seen in game.
- **Quickening.** A Greater Quicken Metamagic Rod turns a spell of level 9 or lower into a swift action and uses a charge; Draven's Hat does the same once per day (and always quickens Haste and Slow). Neither works on a level-10 spell such as Absolute Death. While the swift action is on cooldown, a quickened spell is cast as a normal standard action.
- **Grandmaster's Rod:** there are two, [one with 3 charges a day and one with 6](item-availability.md#metamagic-rods), so a caster with both has 9; the spell (level 10 or lower, with the rod of 6 charges level 9 or lower) is empowered and maximized and ignores spell resistance and spell immunity. Only one rod can be switched on at a time, and switching costs nothing. A rod's metamagic neither raises the spell level nor lengthens the cast.
- **Metamagic feats and casting time:** a prepared caster and an Arcanist cast such a spell at normal speed. For a Sorcerer, an Oracle or the spellbook of the Trickster it becomes a full-round spell, unless it is the mask's free spell or a quickened one. Six seconds are long: the Rains of Halberds that Fan Ghost cast that way in a fight were broken by hits (2026-12-28).
- One cast cannot be both the mask's free spell and a quickened spell. A masked caster with a rod therefore gets three spells per round: free, swift and standard.
- **A move-type ability costs more than it looks.** Used in front of a full attack it leaves one single attack instead, because a full attack needs 3 free seconds of the move action. A Demon who used Demonic Charge every round threw 5 to 15 axes in 18 seconds instead of 33 (seen in game on 2026-12-26).
- **Greater Aeon's Bane** turns any standard ability that is not physical into a move-type one, full-round summons included: 2 seconds instead of 6 (by the code).
- **Automatic abilities.** A right-click makes a unit use one ability without variants by itself before its attacks: a personal one, such as Arcane Accuracy, every round on its swift action, or one that is aimed at an enemy (by the code; only the personal kind was tested). It runs through the game's own Artificial Intelligence, so it stops when that is switched off and no attack is ordered. An attack ordered by hand while the swift action is on cooldown runs without it ([five test fights](swarm-sword-saint-ie-character-plan.md#automatic-arcane-accuracy-2026-12-22)).

## The switch Point-Blank Shot

**It can stay off.** Asked by the owner on 2026-12-27, read from the game files:

- **The feat itself always works:** +1 to hit and +1 damage with a ranged weapon within 30 feet, switched on or not. The distance is measured from edge to edge, so the 10 m between two duelists still count.
- **The switch only makes a character walk up to 30 feet** before the attack.
- **For the axe throwers it changes nothing:** a throwing axe reaches exactly 30 feet, so they have to be that close anyway.
- **For a bow or a crossbow (50 feet) it can matter:** switch it on if the +1 is worth walking closer. Fan Bow Dragon walks up by her own rule.

## Razmir's Mask and Spell Turning

- **Slot:** glasses. It conflicts with Goggles of Pure Sight, not with a headband.
- **Scores:** +8 enhancement to INT, WIS and CHA, which does not stack with a +8 mental headband.
- **Divination protection:** aimed at information-gathering effects such as See Invisibility, Thoughtsense and True Seeing used on the wearer. Do not assume it blocks the wearer's own Divination buffs.
- **Spell Turning** (component `SpellTurning`; seen in game on 2026-12-22 against Enslave Soul, Devour and Studied Target, [log](swarm-class-comparison.md#new-evidence-from-the-combat-log)): every enemy ability whose *target is the wearer* is cancelled and cast back at its caster. It does not ask for spell resistance, spell level or a check, and it covers supernatural abilities too. A turned spell is not turned a second time, so a mask does not protect the caster from his own spell.
- **The Devil's abilities at will are turned back,** those he gets at MR9 and MR10 and aims at one enemy (seen in a duel on 2026-12-26). Decree of Hell's Fires is an area around the Devil himself and gets through. A Demon's Demonic Charge came back in the same way.
- **Smite Evil is turned back** (seen in game on 2026-12-25): a paladin who smites a wearer puts the mark on himself. By the code Aura of Justice, Quarry and Instant Enemy are aimed at the enemy as well. A ranger's Favored Enemy is not, so it works. **An automatic rule can miss this:** "nearest enemy has no Last Stand" was true for the skeleton of Fan Lich, and the smite then went to the Lich himself (seen on 2026-12-28, Fan Legend Five lost his first swift action). The rules now ask for more than 460 HP as well, which he does not have.
- **Friendly spells are turned back too** (seen in game on 2026-12-22): Freedom of Movement and Heroism, Greater from an ally ended on the ally. The wearer has to cast his own single-target buffs or use scrolls; communal spells, and areas placed on the ground, reach him. **A dead wearer cannot be raised with a scroll:** on 2026-12-27 three clones read a Scroll of Resurrection for the dead main body of [Fan Swarm Five](swarm-five-classes.md), and the spell ended on the clones. Whoever counts on being raised must not wear the mask.
- **An area spell is turned back too if it was clicked on the wearer** (seen in game on 2026-12-23). A Lich with Deadly Magic on cast Glitterdust at Arueshalae, who wore the mask. Clicked on her figure, the whole area went off around the Lich and his party, and nobody was silenced. Clicked on the ground beside her, it covered her: she was silenced for 3 rounds although she passed the Will save. The setting `convert-snap-logic` in `general_settings.json` decides what a click on a figure means: with `true`, as in this game, it takes the figure as the target; by the code, Ctrl then takes the ground.

| Turned back at the caster | Lands on the wearer |
|---|---|
| Corrupt Magic, targeted Greater Dispel Magic, Absolute Death, Disintegrate, Hellfire Ray, power words, touch spells | Areas placed **on the ground**, cones and lines, bursts around the caster (Zero State, Dictum) |
| Areas that were **clicked on the wearer** (seen in game with Glitterdust) | The same area clicked on the ground beside the wearer (seen in game) |
| Breath weapons that were **clicked on the wearer** (seen in game: the breath of a Vavakia came back at it) | A breath weapon aimed at the ground beside the wearer |
| Kinetic blasts, the Charged Ammunition of a Kinetic Sharpshooter included (by the code), and the damage of a kinetic blade when it hits | An area centred on another unit that stands next to the wearer |
| Sub-casts aimed at the wearer by a larger spell | Weapon attacks, auras such as Swarm Feast |
| **Demonic Charge** (seen in game on 2026-12-26: the Lich charged the Demon instead and hit him for 64 and 65) | Abyssal Storm, a burst around the Demon |

- **Two powers that fire by themselves take the free spell away as well:** Wrath of Aroden from the Legacy of the Last Azlanti, on a critical hit, and Thundering Blows of an Azata (MR9), on a miss. Rules that count on the free spell have to stand above everything else and wait for the next marker.
- **Every ability that is not a spell takes the free spell away for up to 6 seconds,** for example Dazzling Display or Incorporeal Bloodrager (seen on 2026-12-28). Rules with a free spell have to stand above such abilities.
- **Demonic Rage and Aeon's Bane use up the free spell when they start** (seen in game on 2026-12-26 in 6 duels). Both begin with a small hidden ability that hurts the caster himself, `MythicSelfHarmAbility`, and the mask takes it for a spell. The free spell came back after about 4 seconds. The song of an Azata, the sword of an Angel and most powers of a Devil carry the same ability in the data. If you want a free spell in the first second, cast it before.
- **Source:** a quest choice in the A Dance of Masks DLC; Razmir's Ring is the alternative reward.

## Mythic spellbooks: who can merge

Asked by the owner on 2026-12-26 and read from the game files (`BlueprintFeatureSelectMythicSpellbook` exists twice in the whole game):

| Path | Merges its spells with |
|---|---|
| **Angel** | Crusader, Cleric, Angelfire Apostle, Oracle, Shaman, Druid, Feyspeaker |
| **Lich** | Wizard, Thassilonian Specialist, Exploiter Wizard, Sorcerer, Sage, Empyreal, Crossblooded, Accursed Witch, Ley Line Guardian, Witch, Arcanist, Unlettered Arcanist, Eldritch Font, Nature Mage |
| **Every other path** (Demon, Aeon, Azata, Trickster, Gold Dragon, Devil, Swarm) | Nothing. The path brings its own spontaneous book on Charisma |

- **A separate mythic book does not need a caster class.** Its caster level is 20 at MR10 whatever the levels are (seen on Fan Demon, who has 9 levels of a half caster). So a weapon class loses no spell of the path.
- **Its DC** is 10 + CHA modifier + mythic rank + bonuses, for every spell level.
- **Slots at MR10:** Demon 6/6/6/6/5 on levels 1 to 5 (seen), Aeon 5/5/5/5/5/4/3 on levels 1 to 7 (from the table).
- [Other players say the same](https://pathfinderwrathoftherighteous.wiki.fextralife.com/Mythic+Spellbook). A [mod](https://nexusmods.com/pathfinderwrathoftherighteous/mods/209) adds more merges; it is not used here.

## Sword Saint details seen in game

- **Chosen weapon:** the list holds melee categories only. Throwing Axe, bows and crossbows are missing.
- **Canny Defense for a thrower:** the game looks for the chosen category in the main hand, the off hand **and the additional limbs**. The mythic ability Close to the Abyss adds a gore, so chosen weapon Gore keeps INT on AC while he throws axes, without armor.
- **Arcane Accuracy and the arcane weapon** work with any weapon, throws included. Perfect Strike and Critical Perfection need the chosen weapon.
- **Switch Perfect Strike and Perfect Critical off** (seen in game on 2026-12-26). They are on from the moment they are learned and take 1 point from the arcane pool for every hit and every critical hit. With chosen weapon Gore they cost a thrower the points and give nothing: 10 points were gone after 6 to 15 seconds, and none was left for Arcane Accuracy.
- **No Magus Arcana at Magus 9.** Ghost Blade comes through the feat Extra Arcana after that level.
- **Combat Expertise costs a thrower nothing:** its penalty counts for melee attacks only, the +5 AC stay.
- **35% spell failure** in plate also hits his own buffs. Put the plate on after the buffs, or press the buff buttons twice.

## Dispel checks

- **Every hit under Aeon's Bane dispels** (seen in game on 2026-12-26 on [Fan Aeon](aeon-axe-thrower-fan-aeon.md#what-the-bane-takes-away)). The greater version of MR9 takes 1 more buff per hit without a check: Fan Lich went from AC 70 to 41 in 3 seconds and lost Mirror Image, Displacement and his incorporeal form.
- **Check:** d20 + caster level + dispel bonuses against 11 + the buff's caster level. A natural 20 is not an automatic success.
- **Bonuses that help:** Dispel Focus and Greater Dispel Focus (+2 each, they stack), Spell Specialization (+2 caster level for its spell), School Mastery (+1 caster level for its school), caster level items (Sin Mage's Staff; the Robe of the Seven Sins would add 3 more but has no counted copy), the Aeon's Caster Level gaze, and the Divination school's Foretell (+2 luck on caster level checks).
- **Bonuses that do not:** spell DC bonuses from Spell Focus, the Save DC gaze or the Heartstone.
- **Targeted Greater Dispel Magic:** one roll for all effects; removes one effect per four caster levels, highest caster level first. You cannot choose which.
- **Corrupt Magic (Lich, level 9):** no caster level cap and a separate roll per effect; removes every spell effect it beats, from the highest spell level down, and gives −1 to attack, damage, saves and AC per removed effect. Spell effects only: no items, feats or class features.
- **Zero State (Aeon, level 5):** a 30-foot burst around the caster with +10 on every check, separate rolls and no caster level cap; the caster is skipped. It is not aimed at a unit, so Spell Turning does not stop it.
- **Greater Dispel Magic (Area):** not turned either, but it removes only one spell effect per unit and cast.
- **Only spell effects can be dispelled.** Performances, auras, class features, feats and items stay.
- **Trick Fate:** on the dispeller it fixes the dispel die at 20; on the target it does nothing against your dispel.

## Trick Fate

A Trickster level-7 spell: standard action, touch, 3 rounds (18 seconds). **With the feat Extend Spell it lasts 6 rounds, 36 seconds**; Completely Normal Spell brings the extended version back to level 7, so a character with 3 casts of level 7 has it for 108 seconds a day (seen in game on 2026-12-26). The Greater Extend rod has no counted copy, and the ordinary one stops at spell level 6. The target rolls a natural 20 on every d20: attacks, saves, skill checks and dispel checks.

- It affects only its owner's rolls. It does not set an enemy's dispel die, and it does not protect against effects without a roll, such as Corrupt Magic.
- It confirms every critical threat, but it does not get through critical immunity, concealment, spell resistance or fortification. Echolocation takes care of concealment.
- **A 20 on a combat maneuver always succeeds** (by the code, `RuleCombatManeuver`), whatever the defense. Not tried in game.
- It is a spell effect, so it can be dispelled.

## The Trickster's lock

Found on 2026-12-28 and used by [Fan Ghost](trickster-bloodrager-fan-ghost.md). **It is the only way in the game to stop every enemy from acting without a saving throw.**

- **Persuasion 3 (Trickster):** an enemy who is demoralized gets the buff `TricksterPersuasionDebuff` and cannot act for 6 seconds. No save, no dispel, no descriptor, and a new demoralize starts the time again. It works on undead and on a Swarm. **It has no icon and no name:** the buff is hidden, so a locked character only stands still. Shaken appears beside it, but not on somebody immune to fear, and the lock works on him all the same.
- **The check:** d20 + the bonus to intimidate against 10 + the target's level + its WIS bonus. Unfair adds 4. Characters of level 20 here have 37 to 50, the two Legends of level 40 have 61 and 63. The display as a swift action takes 20 off the check and works at once. As a move action it takes 10 off and works 3.3 to 3.9 seconds after its start, and the next attack is a single blow. As a standard action it takes 5 off.
- **No check has to fail.** Skill Focus (Mythic) for Persuasion is a switch: while it is on, a die below 10 counts as 10, so the smallest result is known before the fight. The numbers of Fan Ghost with all buffs:

  | | Bonus | Smallest result | Needed |
  |---|---:|---:|---:|
  | Swift display against Fan Swarm Caster (Magic Nullification takes Greater Heroism and Prayer away) | 59 − 20 | 49 | 44 to 48 |
  | Swift display against Fan Swarm Five, with the Gloves of the Ambassador | 65 − 20 | 55 | 46 to 50 |
  | Swift display against a Legend of level 40, with the gloves and the Amulet of Imposing Physique | 70 − 20 | 60, under Trick Fate 70 | 61 and 63 |
  | The first moment (Persuasion 1) and a hit (Cornugon Smash), with the gloves | 65 | 75, a hit under Trick Fate 85 | 37 to 56 |
  | The same with the gloves and the amulet | 70 | 80, a hit under Trick Fate 90 | 61 and 63; 76 is the highest that a character can have |

- **Two Tricksters with this lock:** the first moment locks both, both are free again in the same moment, and the first display after that wins, whatever the initiative is ([trials](trickster-bloodrager-fan-ghost.md#against-another-trickster)).
- **One display alone leaves a gap.** The lock lasts 6 seconds and the swift action is back after 6 seconds, so with one of them somebody has up to half a second in every round, enough to read a scroll. The display as a move action, started 2 to 4 seconds after the swift one, closes it.
- **Persuasion 1** demoralizes everybody who joins the fight, at any distance, before the first action. Whoever returns from death or is raised joins anew.
- **To renew it:** Dazzling Display (30 feet around him; with the mythic version as a swift action), Cornugon Smash (every melee hit with Power Attack on, no thrown weapon), or the shield Impassable Guard (the first attacker of a round, 1 copy).
- **Not possible:** to repeat the lock on the whole field from a distance. Every way read in the code needs 30 feet or a hit.
- **Nobody is immune to the lock itself.** 64 creatures, all story bosses among them, have a feature called `ImmunityToTricksterPersuasionTier3Feature`, but the code asks for it only in the two coup de grace abilities. The 6 seconds work on every boss whose number the check beats: 50 to 93 on Unfair, counted for 42 bosses ([table](fan-ghost-pve.md#bosses)). This line said until 2026-12-29 that they are immune.
- **A lock that runs out can kill.** After a full 6 seconds the target strikes a coup de grace at itself: a Fortitude save (DC 25 to 49 seen), or it dies. The bodies of Fan Swarm Caster failed 46 of 150 such saves, those of Fan Swarm Five 8 of 72. Safe are the 64 creatures of the line above, everybody immune to critical hits, and whoever holds a ranged weapon. Undead monsters are not safe: Skeletal Champions and Zombie Lords died of it.
- **The Swarm Feast of a locked Swarm goes on.** Its aura needs no action. Its first bite comes about 12 seconds after the start of a fight, and a ghost takes nothing from it.
- **It works against the text of the game.** The description says that enemies "that fail their saving throw" lose their first round. In the code the lock comes with the successful check, before that save and without it: it looks like a fault of the game, and a patch could change it. The Will save of Persuasion 2 (DC 30, paralyzed) comes afterwards; everybody here passes it.
- **Its reach:** the display holds whoever stands within 9.1 m plus his own size, measured 10.3 m for a body under Legendary Proportions and 9.6 m for one that was raised without buffs. A body that is still protected after a raise (6 seconds) is not held by a display, but Persuasion 1 has locked it as it stood up.
- **How often it worked:** 1,375 of 1,375 checks in the 34 duels of Fan Ghost, counted until the result.

**Everything else that takes actions away was looked through on 2026-12-28:** all buffs of spells, classes, mythic paths, weapons and equipment that forbid to act, attack or cast. Each needs a failed save, a critical hit, or a target without the immunities of a Swarm, whose last class feature covers stun, daze, paralysis, confusion, fear, blindness and every mind-affecting effect. Word of Chaos (level 7, caster level 25 or more) confuses for a round even after a successful save, but the confusion is mind-affecting: everybody in the ranking except Fan Demon is immune, for a headband with +8 to all mental scores is enough. The spell Time Stop lies in the game files and in no spell list.

### Other tricks used by a melee Trickster

- **Mobility 3** parries every weapon attack whose total is not higher than his Mobility check with a penalty of 10 (by the code, `TricksterParry`). With Skill Focus (Mythic) the die is always at least 10, under Trick Fate 20. Fan Ghost has 78 with the Signet of House Vespertilio (1 copy, +5 for 1 hour, one skill a day), and Knowledge (World) 1 adds half his mythic rank to every skill check, so the check is 83 to 93. **Unfair adds 4 to the DC of every skill check,** so an attack is stopped if its total is at most 79, under Trick Fate 89: an attack bonus of up to +59 (+69) never gets through, and one of +79 (+89) always does. The first version had 82 and so a check of 87 to 97: in 7 duels **1 of 2,791 attacks** of the six bodies of [Fan Swarm Five](swarm-five-classes.md) came through. With 78 it was 1 of 382 in 2 duels. Rays and touch spells are no weapon attacks and are not parried.
- **Athletics 2** gives a second chance after a failed save: an Athletics check against the DC + 20. **Athletics 3** asks for a full base attack bonus in all classes.
- **Rain of Halberds** (Trickster, level 5): the text speaks of 10 feet and an attack roll. The code has a radius of 20 feet, no attack roll, a Reflex save that changes nothing, no spell resistance, and 1d10 a caster level **without an upper limit** (the text and an earlier version of this page speak of 20d10; the code has no cap, and Bolstered Spell adds 2 a die). It lands 1 second after the cast. Under a Grandmaster's Rod it does 300 to 360 to one enemy, and **450 (slot of level 5) to 540 (level 6) to every body of a Swarm within 6 m,** since a Swarm takes half as much again from areas. Under the Greater Maximize rod a slot of level 7 does 360 to a Swarm (all seen on 2026-12-28).
- **Stealth 3** gives spell resistance: the Stealth bonus minus 10, without an upper limit, and it follows every change of the bonus. It is no roll and needs no hiding, and by the code it also counts against an area that a caster places on himself. The Grandmaster's Rod ignores it. Against [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) 61 would be needed. Read on 2026-12-28 and built once for a test; Magic Nullification and the Rain of Halberds do more.
- **Hiding in the middle of a fight does not work here:** everybody has True Seeing and Echolocation (blindsight within 50 feet), and whoever attacks or casts is seen.
- **Arcane Strike spends the swift action every round,** so it does not go together with a swift Dazzling Display.
- **A second bloodline can give rage powers** (Primalist), so a Bloodrager with 16 levels has 8 of them, stances included.
- **Incorporeal Bloodrager** (Undead bloodline, level 20 or 16 with the archetype's count) halves weapon damage without Ghost Touch and makes the Feast of a Swarm harmless. It ends together with the rage, and the rage starts only in a fight, so the form cannot be made ready before it (tried on 2026-12-28).
- **What passes the ghost form:** force, holy, unholy, divine, positive and negative energy and direct damage do full damage. Other energy and physical damage from an enhanced weapon do half, physical damage without an enhancement does none. That is why Tsunami and Swarm Feast do 0 to him and Horrid Wilting, which is unholy, does all of its damage.

## Critical immunity

- Bone Shield (Lich spell, level 6) and Fiery Body (Wizard, level 9) each give critical immunity; Fiery Body also gives stun immunity. Both must be gone before criticals count. **Everybody here has Fiery Body from a [scroll](duel-buffs.md)**, so no build can live from critical hits.
- Natural 20s, automatic confirmation (Sword Saint Weapon Mastery), Dimension Strike and critical feats do not override it. Ordinary weapon damage still lands.
- **Cloth of Heavy Fortification** (body slot, the default for every build here once the Robe of the Seven Sins is out) negates a critical hit or sneak attack 75% of the time. It is an item, so dispels do not remove it, but it is not immunity. The roll comes after the confirmation, and nothing in the game bypasses it. In the duels of [Fan Trickster](trickster-sword-saint-fan-trickster.md#what-was-seen-in-the-duels), who confirms every critical, about 24% got through.
- **Deadly Blow of the Student of War** (level 10) is the one class feature found that ignores critical immunity, and damage reduction as well. It does not touch fortification (read from the files), and it costs ten levels.
- **Taking the immunity away does not pay either.** A dispel aimed at a wearer of Razmir's Mask comes back to its caster. An Aeon's Zero State can end the buff. A weapon build therefore has to win with hit chance, number of attacks and base damage.

## Damage reduced by a percentage

Two effects a duel build can use lower every kind of damage by a percentage: **Dragon Pride** (50%, 10 hits) and the armor **[Living Fortress](duel-score-sheet.md#living-fortress)** (25%, always). By the code (`IncomingDamageAndHealingModifier`, `RuleCalculateDamage`) the percentages are added up, so both together leave 25% of the damage, not 37.5%. Ordinary damage reduction such as DR 10/— comes off afterwards and only from physical damage. Not seen in game.

## Last Stand and death effects

- **Last Stand** (mythic ability): once per day, when HP drops low, 2 rounds (12 seconds) of immunity to damage that would knock you out.
- Its standby feature already carries the health guard (`UnitHealthGuard`) before it visibly triggers. While the guard holds, HP cannot fall below 1 and a death mark does nothing; below 5% HP the guard turns into the 12-second window. No ability a player can take gets past it, Absolute Death included. A kill therefore needs the HP emptied, 12 seconds of waiting, and damage again. Read from the code. In game the guard held on two clones of a Swarm against lethal Tsunamis ([log](swarm-class-comparison.md#new-evidence-from-the-combat-log)), and the Angel stood under 21 hits before it ended and she died ([test](angel-oracle-fan-angel.md#phoenix-gift-before-last-stand)).
- **A kill effect uses Last Stand up:** the guard discards the death mark, HP goes to 1, and the 12 seconds start.
- **Your Phylactery** (Lich only): once per day, when damage takes HP below 0, it is restored to full. **Phoenix Gift** (Angel, level 10) does the same for 1 minute per caster level and can be cast again. **Only damage sets them off.** A kill effect deals none, so it goes past both (by the code).
- **The order of the lives decides whether one is wasted.** Last Stand's guard and these two answer to the same hit, in the order in which they were switched on:

| Life | When it goes off | Source |
|---|---|---|
| **Your Phylactery** | At the first hit that would kill, **before** Last Stand. The item is worn all the time, while a rest switches Last Stand on anew, behind it | Seen in the fights of the [Fan Lich](undead-sorcerer-fan-lich.md) |
| **Phoenix Gift, cast before the fight** | During Last Stand, at the next hit, and mostly wasted | Seen in 4 fights |
| The same, but **saved with all buffs up and loaded again** | Before Last Stand: two full lives. Loading sorts all effects anew | Seen on 2026-12-24 ([how](angel-oracle-fan-angel.md#phoenix-gift-before-last-stand)) |
| **Phoenix Gift, cast during Last Stand** | After its end | Seen on 2026-12-24 |

- **Kill words.** Holy Word, Dictum, Blasphemy and Word of Chaos kill a target with at least 10 hit dice less than the caster level if it fails a Will save. A merged Angel at caster level 30 or more therefore kills level-20 characters (seen in game on 2026-12-24); the separate Angel spellbook of a class that cannot merge stops at caster level 20 and does not. **A successful save does not avoid everything:** Holy Word still blinds and Dictum still staggers for 1d4 rounds, Blasphemy still weakens. The three also paralyze for 1 round whoever has at least 5 hit dice less than the caster level; Word of Chaos confuses for that long. With at least 10 less there is a little damage besides (3d6 and more). Undead are immune to the paralysis. All this is read from the game's data. The four spells carry no death descriptor, so immunity to death effects does not help; they are bursts around the caster, so a mask does not turn them.
- **Full heals.** Restore Undead (Lich, level 7) brings every allied undead within 100 feet to full HP. A Potion of Heal gives a living creature 110 HP as a move-type action (swift with the mythic feat Emergency Potion) and harms the undead.

### Silence

A creature hit by a spell under the Lich's **Deadly Magic** cannot cast for 1d3 rounds; there is no save. **The caster can silence himself:** with Deadly Magic on, a spell that also touches the Lich or his allies (Restore Undead, Negative Eruption, a buff) silences them; seen in game, about 10 seconds. Switch it off before such a cast. It works on characters with player classes as well: Arueshalae passed her save, got the effect for 3 rounds, and the game answered "Spellcasting forbidden" (2026-12-23). Silence stops spells, scrolls and spell-like abilities. It does not stop breath weapons, supernatural abilities, potions, attacks, or effects that already run. A silenced Azata cannot refill her song, and a silenced Lich cannot restore himself.

- **Every new hit rolls again, and the new roll replaces the old one, even if it is shorter** (the buff's stacking rule is Replace). Deadly Magic is a switch without a cost: turn it off after the hit and on again shortly before the silence ends.
- **It outlasts death.** The buff has the flag `StayOnDeath`, so somebody who comes back while it runs is still silenced (by the code, 2026-12-24). Against an [Angel](angel-oracle.md) a Lich does best to renew it while 12 seconds or less are left.
- **Only targets of the spell are silenced.** Feast of Blood leaves undead and constructs out, so it does not silence them. Slow, Tsunami and Explosive Runes do. Draven's Hat makes every Slow a swift action.

### Living opponents

**Horrid Wilting** (level 8, Long, necromancy) is the strongest area spell against the living: 1d6 unholy damage a caster level up to 20 dice (25 with Intensified Spell), Fortitude for half, 40 feet around a point. Evasion does not help, and no equipment gives a player resistance to unholy damage. Spell resistance counts. It does nothing to undead and constructs. **Stalwart** (Inquisitor, class level 11) takes a passed save down to 0; of the characters here only Fan Axe has it.

### Undead opponents

Two kinds of player characters count as undead: a **Lich**, and a **Bloodseeker** (a Slayer archetype of the A Dance of Masks DLC, evil only) with 10 Slayer levels while his **Carrion Form** runs, 1 round per character level for 1 point of his blood pool. The spell Blessing of Unlife gives an ally the immunities of the undead, not the type. Nothing was found that makes a player character a construct.

- **Carrion Form** is also a swarm of Tiny creatures: no spell can be aimed at it, slashing and piercing weapons do half, there are no critical hits, and areas do one and a half times the damage. He can cast in it, but not use weapons, a hand-held staff, potions or scrolls. **Worn armor does nothing in it:** the game switches the armor slot off, enchantments included, for every polymorph that does not keep the slots (read from the code on 2026-12-24; the only exception is an enchantment with the mark `PolymorphEnchantment`, which the Living Fortress does not have). The other slots are only locked: what is in them goes on working and cannot be changed. The form is not a spell effect, so ordinary dispels leave it alone.

What a caster can still do to an undead (average damage, in brackets with a Grandmaster's Rod; the first four are Wizard and Sorcerer spells):

| Spell | Damage | What reduces it |
|---|---|---|
| **Tsunami** (level 9) | 84 (216), 132 (288) with Bolster Spell | Half after a Fortitude save; nothing to an incorporeal target |
| **Explosive Runes** (level 3, needs A Dance of Masks) | 21 (54), 33 (72) with Bolster Spell, 50 with Empower and Bolster Spell, 72 with Maximize, Empower and Bolster Spell; force damage to everybody within 10 feet of a point | No save and no spell resistance, and a mask does not turn it back. The runes go off 2 seconds after the cast, so a target that keeps walking can leave the circle |
| **Sunburst** (level 8) | 87 (225); divine damage, only this much to undead | Half after a Reflex save, nothing with Evasion; spell resistance |
| **Caustic Eruption** (level 7) | 70 (180); acid | Half after a Reflex save, nothing with Evasion |
| Storm of Justice (Angel), Gold Dragon Breath with Disrupting | Extra damage to undead ([Angel](angel-oracle.md), [Gold Dragon](gold-dragon-wizard.md)) | Resistance to holy damage |

Feast of Blood does nothing. Undeath to Death only works after a failed Will save and deals 100 damage to a creature with 9 or more hit dice. Disintegrate, Consume Undead, Bone Explosion and Destruction are aimed at the target, so a mask sends them back.

### Disruption weapons and natural 1

**Disruption does nothing against a Lich who has Iron Will (Mythic). Tested on 2026-12-27:** Fan Azata with the Greatclub of Sacred Cinders lost all 6 duels against Fan Lich. 353 swings, 70 hits, 39 Will saves, **no save failed**.

- **The rule:** an undead creature that is hit rolls a Will save and is destroyed if it fails. The DC (14, or 34 with the greatclub) is far below the saves of a finished character, so only a natural 1 can fail.
- **A natural 1 always fails and a natural 20 always succeeds** (`RuleSavingThrow.IsSuccessRoll`). Seen in the logs: 45 natural 1 in 955 Fortitude saves.
- **Great Fortitude, Lightning Reflexes and Iron Will (Mythic) roll 2 dice and take the better one.** Then a failure needs two natural 1: 1 in 400 instead of 1 in 20. In the logs: 911 Reflex saves with Lightning Reflexes (Mythic), no natural 1. Every Lich here has Iron Will (Mythic).
- So Disruption is worth 5% a hit only against undead without that pick.
- Where the weapons are: [item availability](item-availability.md#weapons-with-disruption).

### When a unit dies

The game checks every unit in this order (`UnitLifeController`, read on 2026-12-22):

1. A **death mark** (kill effects, an ability score at 0, vorpal), a forced kill, negative levels equal to the character level, or petrification: dead, unless Last Stand's guard holds.
2. **Regeneration** that is not suppressed: the unit cannot die from damage, however far below 0 its HP is. It falls unconscious there, unless it has Ferocity.
3. Last Stand's guard: conscious.
4. HP below 0 by at least the CON score, for a mythic character by twice the CON score: dead.
5. Below 0 HP: conscious with Ferocity, otherwise unconscious.

**Unconscious is not dead, and not Last Stand either** (seen on 2026-12-26). In Last Stand the character stands and goes on fighting with any HP. Below 0 HP without it the character lies there, and a return from death does not start, because nobody has died.

- **Ferocity of a Half-Orc lasts 1 round:** 6 seconds more on the feet, then unconscious.
- **A dead clone of a Swarm can be raised like a companion** with a Scroll of Resurrection, at any distance and with full HP (seen on 2026-12-28). For the game's rules a clone is a pet (`UnitPartPet`), so a rule of Wrath Tactics with "is not a pet" never raises one. Until 2026-12-28 no clone was raised in the duels of the two Swarms.
- **The wearer of Razmir's Mask cannot be raised by others,** dead or alive: the mask turns the scroll back on its reader (seen on 2026-12-28 with a clone, on 2026-12-27 with a main body).
- **The game ends a running attack when the target falls unconscious.** A new order works. Attack again, or the enemy lies there and can be healed.
- **Wrath Tactics gives no such order:** it sees only enemies with more than 0 HP. In the duels here [the mod corrects that](mods/duel-test/README.md#what-is-made-equal) since version 0.7.0. Monsters die at 0 HP, so it makes no difference against them.

- **Regeneration (lawful)** from the Azata's Song of Defiance is suppressed only by damage that carries the lawful alignment, for about one round, and only if at least 1 point is left after damage reduction. A +5 weapon gets past alignment-based damage reduction but does not count as lawful. No spell in the game deals such damage: Order's Wrath, for example, deals plain holy damage. It comes from [axiomatic weapons](duel-score-sheet.md#lawful-weapons), a few class features that make weapons lawful ([list](azata-paladin.md#what-beats-it)), and lawful summons such as axiomites. The Inquisitor's Exploit Weakness switches regeneration off with a critical hit.
  - **Confirmed in the game on 2026-12-26.** With Indomitable Life on and the song running, Fan Devil went on with full attacks at −340, −994 and −2117 HP against Fan Lich, Fan Angel, Fan Bow Dragon and Fan Demon.
  - **When the song ends below 0 HP, the singer dies at once, also after the fight is won.** Twice he died 15 seconds after the enemy (one part of that was a fault of the duel mod: until 0.10.0 Second Breath did nothing for the guest). Rules that work only in combat do not refill the song then; a rule for the time after the fight has to do it.
  - **Second Breath (Azata level 5) and Heroes Never Surrender (level 7) fill the song up again,** and every other resource of the party in range (30 and 60 feet). Heroes Never Surrender also gives back spell slots up to level 8, except those of the Azata book. A singer who faces a Lich has to cast them early: under Feast of Blood with Deadly Magic he is silenced for most of the fight, and the song goes on but cannot be refilled.
  - **Weapons that turned out to be lawful:** those of an Oracle with the curse Hellbound from level 15 (Fan Legend), of a Magus with Devoted Blade (Fan Axe), and of every Devil from MR9. **Fan Bow Dragon has the same curse, and her arrows do not stop it:** an Azata went on at −69 to −637 HP under them. The curse makes physical damage lawful, and hers is not physical (an Edict of Invulnerability did not reduce it either).
  - **Whoever carries a lawful weapon has to take it in hand,** and the rules have to say so. Fan Angel and Fan Lich had a crossbow of that kind in the pack in every duel and never used it until 2026-12-27. Fan Aeon, Fan Bow Dragon and Fan Demon had none until that day ([what it changed](azata-estoc-fan-azata.md#the-song-holds-only-until-somebody-takes-a-lawful-weapon)).
  - **How to kill a singer by hand:** bring him below 0 HP, change to the weapon set with the Axiomatic Bleed Heavy Crossbow +5, shoot once. He dies on the first hit if he is further below 0 HP than his Constitution score. Do it at once: he heals 40 to 110 HP at a time.
  - **The greater Aeon's Bane takes the song's buff away** like any other buff, after 32 to 38 seconds in two duels.
- **Ferocity** staggers a unit while its HP is below 0. Immunity to stagger, which the Freedom of Movement spell includes, removes that.
- **A performance ends at once** when its singer cannot act: stunned, dazed, paralysed, prone, helpless or in a pit. Nausea alone does not end it. Without it, a singer far below 0 HP dies in the same moment. Lingering Performance does not help an Azata: the code extends bardic performances only.
- **Whoever returns from death is protected for 1 round** (`ResurrectionBuff`, read and seen on 2026-12-27): 6 seconds in which nobody can target them and they cannot act. The new fight rolls initiative at the same moment, and in real time the fighters start 1 to 6 seconds later in that order ([start of the fight](#start-of-the-fight)). So the protection uses up the whole lead of a higher initiative: Fan Swarm Five rolled 71 to 93 and Fan Angel 49, and still her quickened Storm of Justice came 0.2 seconds before the first staff. A quickened spell works at once, a weapon has to swing first. Use these seconds to heal and to stand apart.
- **Whoever is raised with a Scroll of Resurrection stands up beside the reader,** not where the body lay (2 m away, seen in 3 of 3 cases on 2026-12-27), with full HP and without spell effects.
- **Swarm Feast does not survive a death as a whole** (seen on 2026-12-27). The switch stays on and so does the damage aura (`SwarmFeastBuff`), but `SwarmFeastExtraBuff`, which gives 45 feet of reach and touch attacks, is gone. Switch it off and on again; the [rules of Fan Swarm Five](swarm-five-classes.md#how-to-play) do it within 1 second.
- **Wrath Tactics reads scrolls and potions from the pack at once,** without the casting animation, but only when the reader's standard action is free. After a full attack that takes up to 4.5 seconds, and all readers who are free read in the same moment (up to 4 scrolls for one death). **No action is charged for it,** so a body with nothing else to do read up to 13 scrolls in 6 seconds (found on 2026-12-28). A potion costs nothing in the duels either, in the game it is a move-type action: rules that drink should have a cooldown of 1 round. In the duels a scroll costs the reader's standard action since version 0.13.0 of the [duel mod](mods/duel-test/README.md#what-is-made-equal), and the affected duels were fought again.
- **A Swarm in Swarm Feast eats whom it kills** (read in `ContextActionDevourBySwarm` and seen on 2026-12-27). The body leaves the game in the same moment and the gear drops into a bag, so an enemy who would return from death does not. Fan Angel died that way 18.3 seconds into a duel. The game spares units of the player's own side and units that cannot decompose. **In the duels here nobody is eaten,** because both sides are players' characters, and the [return from death counts](angel-oracle-fan-angel.md#test-results) as the owner decided on 2026-12-24. Against monsters and bosses in the campaign the Swarm does eat.
- **Pits.** Wings keep a unit out of every player-made pit except the Aeon's Black Hole, which opens 2 seconds after the cast ends, so a unit that is not busy can walk out of the circle.

### Knock-downs

A prone unit cannot act for at least 3 seconds and loses its cast, its queued attacks and its performance. Two casts do this to a whole side without an attack roll, so every kit needs an answer to both (read on 2026-12-22, not seen in a duel):

| Cast | Check | What stops it |
|---|---|---|
| **Tsunami** (Wizard, level 9) | d20 + the target's Mobility or Athletics against the spell's DC, also after a successful Fortitude save. On a failure pushed 40 feet and prone for 6 seconds | The **Freedom of Movement** spell, also from a scroll; Boots of Freest Rein or Free Rein. Immunity to prone stops the knock-down, not the push. The Cape of Morta's freedom of movement does not count |
| **Domain of the Hungry Flesh** (Lich, level 8) | d20 + caster level + casting modifier, about d20 + 46, against the combat maneuver defense: at once and again every 6 seconds, 20-foot radius, no save | Only immunity to prone or to combat maneuvers: **Boots of Outbreak** (2 copies, also +20 feet speed). Every body of a Swarm has it |

## Size changes

**Two size changes do not add up: the last one decides the size, and the ability bonuses of both stay** (checked in game on 2026-12-27). An axe thrower who reads Legendary Proportions first and takes Reduce Person after it ends up Small, with the attack and AC of a Small creature, and keeps the +6 STR, +4 CON, +6 natural armor and DR 10/adamantine. In the other order he would be Huge and lose 3 on attack and AC.

## Bonus stacking

- **Same type, no stacking:** enhancement (mask +8 with headband +8), luck (Foretell +2 with Engraved Lucky Bracers +1), morale (Greater Heroism with Heroic Invocation), armor (Mage Armor and Archmage Armor with Bracers of Armor), shield (Shield with Bone Shield).
- **Stacking:** untyped (Sin Mage's Staff +6 INT, the Swarm's +19, Unrelenting Assault), dodge, and racial bonuses with each other (the game's default stacking list includes Racial). Different types add together: the mask's +8 enhancement, the staff's +6 untyped and Draven's Hat's +2 profane give INT +16.
- **Damage reduction** does not add: Indestructible Bones' DR 10/— with Stoneskin's DR 10 is still DR 10. The exception is the mythic feat Mythic Armor Focus (Heavy Armor) — Endurance, whose DR stacks with everything.
- Temporary HP from different buffs add up by the code (read on 2026-12-24, not seen in game; an earlier version of this page said that they do not). A new Feast of Blood still replaces the temporary HP of the last one, because it is the same buff.
- **Ring of Triumphant Advance** doubles morale bonuses only on the stats it lists (saves, attack, AC, damage, skills, ability scores, temporary HP, BAB). Initiative is not listed, so Wind Breath stays +4. Untyped bonuses are not doubled. The ring has no counted copy, so no build uses it now.
- Two "initiative roll is a natural 20" features give one 20, not 40. Extra initiative dice from different sources do add up, and the best die counts (`RuleRollDice.AddReroll`).
- Fiery Body and Frightful Aspect are alternative body changes, not a pair.

## Seeing through illusions

- **Mirror Image** absorbs hits and near misses: with *n* images a hit strikes the real body only 1 time in *n* + 1. The attacker's True Seeing (or being blind) skips the images completely; blindsight does not. The check looks only at the attacker, so by the code it also works against a wearer of Razmir's Mask.
- **True Seeing that no death, dispel or silence ends** comes from the Horns of Naraga (head) or the Glasses of Undeniable Truth, which do not go with Razmir's Mask.
- **Seamantle** gives its wearer 8 AC against every attacker without the Freedom of Movement spell or boots. By the code (`ACBonusUnlessFactMultiple`) and in game: the arrows of Fan Legend met AC 70 before his death and 78 after it, when his spell was gone.
- **Concealment** (Displacement, Blur, invisibility) is ignored inside the range of blindsight, for example from the Echolocation spell. True Seeing covers it as well.
- A masked caster can renew Mirror Image every 6 seconds as the free spell. Without True Seeing that swallows almost every hit of a six-attack round.

## Feats for several bodies

For a Swarm with clones or a party.

| Feat | What it does in the game | Tested |
|---|---|---|
| **Leading Strike** | A body with the feat marks the enemy with a melee hit. The next hit of a body **without** the feat uses the mark up for 10d6 divine damage. If all bodies have it, nobody can use the marks | 2026-12-27, Fan Swarm, 6 duels against Fan Lich and 6 against Fan Angel: only the main body with it, all six, and nobody all lost 0:2 against both. With the main body only, 10 to 12 marks were used and the first 6 seconds brought about 440 damage instead of 360. **In a normal game "only the main body" is impossible**: the clones copy the picks |
| **Outflank** | A confirmed melee critical on a flanked enemy gives each engaged ally with the feat an attack of opportunity | Read in the game files |
| **Seize the Moment** | The same for any confirmed critical of an ally, but **only on the player's side** (the character whose game it is), not for the guest of a duel | Read in the game files |

## Robes in the armor slot are not armor

- **A monk keeps the flurry in a robe.** The game asks the armor type whether it is armor; the type of robes ("cloth", `ClothType`) answers no. Seen on 2026-12-27: Fan Swarm Five has 5 attacks with a quarterstaff and a robe in the armor slot.
- Every real armor counts, a haramaki too: it switches the flurry off, until Sohei 6 allows light armor.
- Most of the strong robes (Protector's, Prankster's, True Master, Censor's) are only in random dungeon loot tables that no normal playthrough reaches. The ones a playthrough gives are in [item availability](item-availability.md#robes-for-the-armor-slot).

## Physical immunity and force damage

- **Edict of Invulnerability** (Aeon): allies within 30 feet are immune to bludgeoning, piercing and slashing damage for 1 round (6 seconds) per 5 caster levels. Force, energy and divine damage still hurt.
- **Swarm weapon protection:** stops physical damage from weapons only. An attacker with the Swarmbane Clasp ignores it, and the Swarm takes 1.5× damage from area attacks (Tsunami on clones, seen in the [log](swarm-class-comparison.md#new-evidence-from-the-combat-log)). Seen in game on 2026-12-22: a monster's natural attacks, a critical hit included, dealt 0 to the main, logged as "(Immune): Eye of the Swarm" ([combat log](swarm-sword-saint-ie-character-plan.md#feast-combat-log-2026-12-22)).
- **Whoever fights a Swarm with weapons needs the [Swarmbane Clasp](item-availability.md#weapons-tried-against-the-swarm-2026-12-28) around the neck.** Until 2026-12-28 no weapon user here wore it in the duels, and the duels they had lost to a Swarm were fought again with it. Fan Aeon went from 40 to 100 damage a hit.
- **Swarm Feast makes half of all ranged attacks miss** (`SwarmFeastBuff`, 50%, thrown weapons included). By the code it is rolled apart from concealment, so neither True Seeing nor Echolocation nor a Heartseeker weapon cancels it: 16 of 33 throws were lost that way. Melee attacks are not affected.
- **AC does little against a Swarm:** in Swarm Feast its attacks are touch attacks with 45 feet more reach.
- **Incorporeal** (the Undead Sorcerer's Incorporeal Form, the Angel's Sun Form): physical damage without an enhancement bonus does nothing. That covers Tsunami, the rocks of Meteor Swarm, Swarm Feast auras and the natural attacks of most summons. Enchanted weapons, fire, cold, acid, electricity and sonic damage do half, without critical hits. **Holy, unholy, divine, positive, negative and force damage count in full**, and so do ghost touch weapons. The CHA bonus counts as a deflection bonus to AC, and the unit cannot be tripped. Read from the code on 2026-12-22; an earlier version of these pages gave half damage for everything.
- **Bane of Spirit** (ring, one copy): swift action; you lose HP equal to half your level, and the target creature gets +2 attack and a force-damage weapon for 1 round. Older reports of a free action are outdated.
- **Bane Blade** (Magus arcana) adds +2d6 force damage to every hit.
- **Joy of Life** (Azata, level 6) turns all damage the caster deals into holy damage for 1 round per 2 caster levels. Holy damage is not physical, so the Edict, damage reduction and the Swarm's weapon protection do not reduce it (read from the code).

## Initiative comparison

In real time a total only decides the place in the [start order](#start-of-the-fight): being first by 1 or by 20 is the same. The totals are for the loadouts listed on each page. Food, other permanent rewards and temporary effects such as Reduce Person are left out; declare and add them for both sides.

| Unit | Fixed die | Class bonus | Hare | INT (Lightning Draw) | DEX | Pickpocket | Improved Initiative + Mythic | Wind Breath or ring | Inspirational Leader | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Swarm Diviner, main (measured) | 20 | +10 | +4 | — | +18 | +2 | +14 | +4 | +6 | **78** |
| Swarm Sword Saint, main | 20 | — | — | +21 | +15 | +2 | +14 | +4 | — | **76** |
| Gold Dragon, [Wizard version](gold-dragon-wizard.md#the-wizard-version) | 20 | +10 | +4 | — | +8 | +2 | +14 | +8 (both) | +6 | **72** |
| Gold Dragon, [undead version](gold-dragon-wizard.md#the-undead-gold-dragon) | d20 | +1 | +4 | +16 | +9 | +2 | +14 | +8 (both) | +6 | **d20 + 60** |
| Swarm clone with its +6 kit | 20 | — | — | +19 | +14 | +2 | +14 | — | — | **69** |
| Lich, Divination Wizard | 20 | +10 | +4 | — | +7 | +2 | +14 | +4 | +6 | **67** |
| Aeon, Perfect Form active | 20 | +10 | +4 | — | +11 | +2 | +14 | +4 | — | **65** |
| Swarm clone without items | 20 | — | — | +16 | +11 | +2 | +14 | — | — | **63** |
| Aeon, no Perfect Form | 20 | +10 | +4 | — | +8 | +2 | +14 | +4 | — | **62** |
| Trickster Sword Saint (measured; 2 Rings of Guiding Star) | 20 | — | — | +12 | +7 | +2 | +14 | +12 (Wind Breath and both rings) | — | **67** |
| [Angel Oracle](angel-oracle.md), [Gold Dragon Oracle](gold-dragon-wizard.md) | best of 3 d20 | +6 (curse 4, Eaglesoul 2) | — | — | +8 | +2 | +14 | +8 (ring and helmet) | +6 | **best of 3 d20 + 44**, 49 for the Angel with Night Flash in hand |
| Lich, Undead Sorcerer | d20 | — | — | — | +8 | +2 | +14 | — | — | **d20 + 24** |
| Azata Paladin | d20 | — | — | — | +4 | — | — | — | — | **d20 + 4** |

Measured in game on 2026-12-22 with the better kits and the Accord of Balance: Swarm Sword Saint 78, clones 73, 73, 72, 71 and 71; Swarm Diviner 78, clones 78, 78, 78, 81 and 81.

**Inspirational Leader** is a mythic ability that anybody can take: +6 initiative and concentration at MR10 for allies within 50 feet, the owner included. The guides of the Wizard Lich, the Gold Dragon and the Angel have it. The Ring of Guiding Star (+4, two copies) stacks with Wind Breath.

The Wizard's class bonus is Forewarned (half Wizard level); its fixed die comes from Forewarned at Wizard 20, the Sword Saint's from Perfect Reflexes at level 19. A Wizard adds DEX, not INT. Each Swarm unit has its own place in the order: six bodies do not all act before the opponent unless their totals say so.

## Pits

Read from the code on 2026-12-28 (`Rift of Ruin`, level 8; Hungry Pit 5; Acid Pit 4; Spiked Pit 3; Create Pit 2): whoever stands in the 10 feet of the area makes a Reflex save, without spell resistance. **Who fails falls in and can neither act nor be targeted** until he climbs out: each round d20 + the better of Athletics and Mobility against DC 35 (Rift of Ruin, Hungry Pit), 30 (Acid Pit) or 25. A pit is placed on a point, so a mask does not turn it back. Creatures with wings (21 effects, Fan Angel's among them) and creatures larger than Large do not fall. Only one pit at a time holds somebody. It hardly helps against the characters here: their Reflex saves are 38 and more.

## Abyssal Corruption

Every rest outdoors at Threshold adds 30 (once 15 was seen). Up to 80 nothing happens. **From 90 on the character has Corruption (I): 15% of all spells fail, and INT, WIS, CMB and CMD drop by 2.** Corruption (II) takes 3 from STR, DEX and CHA and forbids to charge. Corruption (III) takes 2 from STR, DEX, INT, WIS and CHA, and every spell needs a concentration check with a penalty of 6. The buff is easy to miss: look at the character sheet before a save becomes the ready save. On 2026-12-28 some trial duels were set aside because of it.

**Two normal ways take it away.** The **Commander Figurine** (1 in the game, a gift of the quartermaster in Drezen; `SacredStatuetteItem` in the files) is used once from a quick slot. Its text says that it reduces the corruption slightly, but it takes three steps at once: on Fan Demon 90 became 0, and Corruption (I) was gone (2026-12-28). And there are cleansing objects at the camp of Threshold and in other areas of the DLC (read in the files, not tried).

## Mythic paths taken at MR8

The Swarm That Walks and the Gold Dragon are higher paths (`IsHigherMythic`). At MR8 the character loses the features, tricks and spellbook of the path of MR3 to MR7 and keeps the mythic abilities and mythic feats. **One exception: what Extra Mythic Ability gave at MR4 or MR6 is lost as well** (seen on 2026-12-28; the first version of [Fan Swarm Caster](swarm-wizard-fan-swarm-caster.md) was thrown away for it), so take that feat at MR8 and MR10 only. **And so the [Trickster's lock](#the-tricksters-lock) cannot be combined with six bodies or a dragon.** In Inevitable Excess Legend is only offered to somebody who has taken no other path, so not with it either.

## Dismemberment

A body that dies of a very hard last hit (more damage than its maximum HP, or a critical hit) is torn to pieces and **leaves the game 2.5 seconds later: nobody can raise it any more.** The player's main character, story companions and creatures of size Huge or more are safe. The clones of a Swarm are not, on either side, so a clone has to be raised at once. Read from the code and seen on 2026-12-28. In the duels the main character of the guest is protected too since version 0.14.0 of the [duel mod](mods/duel-test/README.md#what-is-made-equal).

## What to know about Fan Angel and Fan Lich

Seen in the fights of 2026-12-28, useful against any Angel or Lich.

- **A Lich with the best gear has to be killed three times:** Your Phylactery (wrists, once a day, all HP back), Last Stand (12 seconds at 1 HP), and Restore Undead, 264 to 451 HP. The phylactery works on damage only.
- **Feast of Blood** heals him by the damage it does, as temporary HP, so several enemies in its 20 feet feed him. Its DC is only 35 or 36, lower than that of his other spells. He has about 24 of them, for some 50 seconds.
- **Absolute Death** (level 10) asks for a Will save, and whoever passes loses 360 HP.
- **Sword of Heaven and Speed of Light:** while an Angel holds the sword, every spell up to level 7 is quickened. Without the sword there is nothing of it.
- **Blade of the Sun** (level 4, a line of 60 feet, no save, no spell resistance, aimed at a point) does 160 to 280 damage to the body of a Swarm. It is what an Angel still has when her Storms of Justice are used up, after 45 to 65 seconds.
- **Dragon Pride** (Gold Dragon) makes spells nearly useless for its first 8 seconds: Horrid Wilting did 9 to 20 instead of 45 to 57.
- **Abundant Casting does nothing for the spellbook of a mythic path,** neither do bonus slots from a high casting score. Both count for class books and merged ones.

## Flat-footed targets: Shatter Defenses and the Feint feats

Looked through on 2026-12-28 for [Fan Ghost](trickster-bloodrager-fan-ghost.md). A flat-footed target loses its Dexterity and dodge bonuses to AC. What that is worth with the full buffs:

| Target | AC | Flat-footed |
|---|---:|---:|
| Fan Swarm Five and his clones, light suit | 78 to 84 | 52 to 58 |
| Fan Swarm Five in plate | 50 | 47 |
| Fan Demon | 57 | 31 |
| Fan Diviner | 58 | 39 |
| Fan Ghost | 62 | 44 |
| Fan Swarm Caster | 54 | 36 |
| Fan Bow Dragon | 56 | 49 |
| Fan Angel | 54 | 52 |

- **Shatter Defenses** (BAB 6, Weapon Focus, Dazzling Display): whoever is Shaken or Frightened is flat-footed for its owner. Greater Heroism and Heroic Invocation make immune to both, so at the start of a duel it does nothing. A body that was raised with a scroll has lost its buffs, and then it works: Fan Ghost killed a raised main body with 5 hits in 3.6 s.
- **Feint** (INT 13, Combat Expertise) is a move action, no save, no immunity. **In real time that costs the full attack:** whoever makes a move action has only a single attack for the next 3 seconds. **Two-Weapon Feint** makes it free with a weapon in each hand, in place of the first attack of a full attack. With **Final Feint** the target is flat-footed against everybody of the party for 1 round, with Feint alone only for the next attack.
- **Ranged Feint** (BAB 2, Feint) opens Feint and Final Feint to bows and thrown weapons, as a move action. Two-Weapon Feint counts melee attacks only. It was not tried: against [Fan Swarm Five](swarm-five-classes.md) a thrower does not fail for want of hits. Fan Aeon was below 0 HP after 4.4 seconds, before his first throw.
- The Trickster's lock and Magic Nullification do not make flat-footed.

## Untested interactions

These need an in-game combat log of a fight in real time. "By the code" means the decompiled game answers the question, but nobody has seen it happen.

1. Spell Turning works in game on single targets and on areas clicked on the wearer; areas clicked on the ground are not turned. By the code, bursts around the caster are not turned and a second mask does not turn a spell again ([table](#razmirs-mask-and-spell-turning)).
2. Last Stand held against a lethal hit in game. By the code, Absolute Death does not get past it.
3. Razmir's Mask on full-round Summon Monster casts: by the code, free and instant.
4. The Walk through Space teleport as the mask's free spell (a player report).
5. Greater Aeon's Bane on full-round casts: by the code, a move-type action with a 2-second cast.
6. Magic Nullification (tested on 2026-12-27 against Feast of Blood and Storm of Justice, the rest by the code): it stops every spell and spell-like ability aimed at or covering the Swarm, also those that allow no spell resistance. It does not stop spells under Deadly Magic or the Grandmaster's Rod, bursts around their caster, lingering areas, breath weapons and supernatural abilities ([list](swarm-sword-saint.md#magic-nullification)). **Seen again on 2026-12-28:** 9 of 9 Explosive Runes without the rod did nothing to the wearer, those with the rod hit in full. **An area spell that its caster places on himself gets through** (Horrid Wilting with Selective Spell: 87 and 174 damage), because then he is its main target. The last charge of the rod with 6 charges does not get through: the rod's buff ends before the spell lands. **It takes the wearer's own spell buffs away as long as it is on,** and with them their speed: 20 feet in Living Fortress, 40 with [Boots of Outbreak](item-availability.md). His own area spells still work. This is how [Fan Ghost](trickster-bloodrager-fan-ghost.md) beats a Swarm of casters. **Close to the Heavens** (the ray of the first ascension of an Angel, supernatural) gets through: 48 to 61 damage each.
7. ~~Regeneration together with Ferocity below 0 HP.~~ **Seen in the game on 2026-12-26:** [Fan Devil](devil-axe-thrower-fan-devil.md#the-song-of-defiance) fought on at −340, −994 and −2117 HP ([when a unit dies](#when-a-unit-dies)).
8. Joy of Life against the Edict of Invulnerability and the Swarm's weapon protection: by the code, full damage.
9. Selective lingering areas sparing your own summons.
10. True Seeing against the mirror images of a masked opponent ([illusions](#seeing-through-illusions)): by the code, it ignores them.
11. Heighten Spell for a Sorcerer's higher slots ([open questions of the Undead Sorcerer](undead-sorcerer-lich.md#limits-and-open-questions)).
12. The Angel's Potions of Heal under a silence, and her rods against Magic Nullification ([Angel page](angel-oracle.md#limits-and-open-questions)). Her kill words, Phoenix Gift and the Robe of Runes were seen working on 2026-12-24. Her return after death comes too late when she fights alone; with a pet or a companion still standing it has not been tried.
13. What stops the push and the knock-down of Tsunami ([table](#knock-downs)): read from the data; the push itself was seen in game.
14. What an incorporeal unit takes from Tsunami and from summons ([rule](#physical-immunity-and-force-damage)): by the code, nothing.
15. Carrion Form against Feast of Blood ([undead opponents](#undead-opponents)): by the data, no damage and no silence.

Settled in game with the [Fan Lich](undead-sorcerer-fan-lich.md#test-results) on 2026-12-22: Feast of Blood deals its full damage after a successful save and takes the Grandmaster's Rod and metamagic feats; a Sorcerer's metamagic feats cost no time on the free and the quickened cast; Restore Undead works as the mask's free spell; Deadly Magic silences without a save.

Settled earlier: six Swarm Feast auras each roll their own 19d6, with damage reduction subtracted from each roll ([combat log](swarm-sword-saint-ie-character-plan.md#feast-combat-log-2026-12-22)), and an ordinary rest fills a clone's arcane pool to the same cap as the main's (37 for every body at INT 45; [rest check](swarm-sword-saint-ie-character-plan.md#rest-check-2026-12-22)).

No live duel or round robin has been played, so there are no win rates.

## Sources and verification

- **Game version:** Steam build 20212986 (app 1184370). Class features, feats, mythic menus, spells, items and the arithmetic on every page were checked on 2026-12-13; the real-time rules, Spell Turning, regeneration and the start order were read on 2026-12-22.
- **Data:** `blueprints.zip` in the game folder, English text from `Wrath_Data/StreamingAssets/Localization/enGB.json`, and engine behavior from the installed `Wrath_Data/Managed/Assembly-CSharp.dll`, read alongside the public [decompiled snapshot](https://github.com/xADDBx/WrathDecompiled/tree/6ce4a6ba6d35039cc73ba16faf70c2d9952a63c2/Assembly-CSharp/Kingmaker) (older than the installed build): `ContextActionKill`, `UnitHealthGuard`, `UnitLifeController`, `GameOverController`, `RuleCheckConcentration`, `AbilityData.RequireFullRoundAction`, `SpellTurning`, `RuleDispelMagic`, `ModifyD20`, `ExpandedArsenalMagicSchools`, `ModifierDescriptorHelper`. The classes behind the real-time rules were decompiled from the installed file itself: `UnitCombatPrepareController`, `UnitCombatCooldownsController`, `UnitCombatEngagementController`, `UnitCommand`, `UnitAttack`, `UnitUseAbility`, `UnitActivatableAbilitiesController`, `FreeActionSpell`, `UnitPartFerocity`, `AddEffectRegeneration`, `ChangeOutgoingDamageType`, `SwarmDamageResistance`, `SwarmAoeVulnerability`, `AddIncorporealDamageDivisor`, `IncorporealACBonus`, `BuffCollection`, `AbilityDeliverDelay`, `ApplySpellbook`, `Spellbook`.
- **Links:** bubbleprints.dev pages show a public blueprint export that may lag behind the installed version; the installed data wins where they differ.
- **How claims are marked:** plain statements were read from blueprints; "the code suggests" means decompiled code; "untested" means it needs a combat log.

| Shared data | Link |
|---|---|
| Razmir's Mask | [item](https://wrath.bubbleprints.dev/bp/get/9338510a8d5c4b43b1284470b706128d?strings=true), [feature](https://wrath.bubbleprints.dev/bp/get/13d5818737694021b001641437a4ba29?strings=true), [free-cast marker](https://wrath.bubbleprints.dev/bp/get/40d4548a8b1f42ba92f70fcc1c50b491?strings=true) |
| Corrupt Magic | [spell](https://wrath.bubbleprints.dev/bp/get/6fd7bdd6dfa9dd943b36d65faf97ac41?strings=true) |
| Absolute Death and Last Stand | [Absolute Death](https://wrath.bubbleprints.dev/bp/get/7d721be6d74f07f4d952ee8d6f8f44a0?strings=true), [Last Stand standby](https://wrath.bubbleprints.dev/bp/get/c5455f88975e16648b4abc47a28fa120?strings=true) |
| Explosive Runes, Carrion Form | `Spells/DLC6NewSpells/ExplosiveRunes.jbp`, `Classes/Slayer/Archetypes/Bloodseeker/CarrionFormBuff.jbp` in `blueprints.zip`; `UnitBody.GeneratePolymorphEquipment` and `ItemEntity.OnWillUnequip` in the code |
| Trick Fate | [buff](https://wrath.bubbleprints.dev/bp/get/29d646e16e2539e45964f708f4c4f000?strings=true) |
| Wind Breath | [initiative enchantment](https://wrath.bubbleprints.dev/bp/get/de1d3eee66d7cff478b55384dcbd735d?strings=true) |
| Summon Monster VIII and IX | [VIII](https://wrath.bubbleprints.dev/bp/get/d3ac756a229830243a72e84f3ab050d0?strings=true), [IX](https://wrath.bubbleprints.dev/bp/get/52b5df2a97df18242aec67610616ded0?strings=true) |
