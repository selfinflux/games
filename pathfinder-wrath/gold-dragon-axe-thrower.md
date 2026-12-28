# Gold Dragon with throwing axes — the 20-level counter to the Dragon's bow

**Built in the game on 2026-12-27: [Fan Dragon Saint](gold-dragon-axe-thrower-fan-dragon-saint.md).** That page has the save, the rules, the measured numbers and the duels. This one is the calculation he was planned with.

Asked by the owner on 2026-12-26: can another mythic path do what the [five-class Legend](legend-axe-thrower-five-classes.md) does, or does it need his 40 levels? **It does not need them.** Everything here is calculated, **and since 2026-12-27 it is known that the calculation names the wrong winner in 34% of the pairs** ([comparison](duel-score-sheet.md#ranking-of-all-builds)).

**The answer: Magus (Sword Saint) 9 / Fighter (Mutation Warrior) 7 / Paladin 2 / Monk (Scaled Fist) 2, Gold Dragon from MR8,** with the Throwing Axe of Silence. The mix is not sensitive: Sword Saint 9 to 13 with Mutation Warrior 3 to 8 stays within a few points, and a bow does as well as the axes.

| Opponent | He is ahead | Without the Living Fortress | He needs, the other needs (median) | Points |
|---|---:|---:|---|---:|
| **[Fan Bow Dragon](gold-dragon-oracle-fan-bow-dragon.md)** | **100%** | he wears none | 49 s, never | 1 |
| Sorcerer Lich | 97% | 83% | 16 s, 46 s | 0.75 |
| Wizard Lich | 95% | 67% | 19 s, 38 s | 0.75 |
| Angel | 100% | 76% | 43 s, 73 s | 0.75 |
| Swarm | 0% | – | 50 s, 19 s | 0 |
| Azata, Aeon, Trickster | 100% each | – | | 3 |

400 runs a pair, `node kill-clock.js 400 only=DragonSaint-Lich`, for the bow Dragon with `dragon=oracle-bow`, and with `dragon-shoots` as well: she loses with the breath and with the bow. **Score 7.8,** place 3 in the [ranking](duel-score-sheet.md#ranking-of-all-builds).

**With 3 less to hit, 10 less damage, 10 less AC and 5 less on saves** he keeps 78% against her, 88% and 84% against the Liches and 94% against the Angel (50 runs).

## Why it works

- **The path does not ask for a class.** Base attack bonus 25, saves of at least 15 and every ability score at least 18 hold for any class, and its own spellbook has caster level 20 with 3 casts of level 9 (Dragon Pride) and 2 of level 10 (Dragon Storm: +10 to hit, damage and saves for 1 minute).
- **The bonus of 8 goes to the highest score, here DEX,** and so does the DC of the breath: about 62 without any CON or CHA build. Against a Swarm or an Edict of Invulnerability he breathes.
- **DEX, INT and CHA add up on AC without armor** (72), through Canny Defense and Scaled Fist. Canny Defense needs the chosen weapon Gore and the mythic ability Close to the Abyss, because a Throwing Axe cannot be chosen ([seen in game](duel-rules-and-mechanics.md#sword-saint-details-seen-in-game)). She hits seldom and falls back to the breath, and that meets Reflex 60, 70 under Dragon Storm, with a second roll from Lightning Reflexes (Mythic) and with Evasion.
- **What he lacks is a second life.** The Swarm kills him in 19 seconds, and against the Liches and the Angel the Living Fortress and Dragon Pride carry the result: without Dragon Pride he falls to about 50%.

| Number, worked out | |
|---|---|
| Initiative | d20 + 41 |
| HP | 419 |
| Saves F, R, W | 52, 60, 49 |
| AC without armor, in the Living Fortress | 72, 48 |
| To hit, before Deadly Aim | +69 |
| Throws in 6 seconds | 10, 7 of them with the silence axe |
| Damage | 91, the other axe 49 |
| Breath DC | 62 |

## Melee instead of the axes

The owner asked on 2026-12-27 whether these builds really need the axe, because the Swarm wins with quarterstaffs and plain force. Calculated with the [full buff set](duel-buffs.md), 200 runs a pair. Melee here means two weapons with about 90 damage a hit, Dimension Strike for touch attacks, 1.5 seconds to reach the enemy, and blows lost to a caster who walks away. The numbers are how often he is ahead.

| Path | Weapon | Sorcerer Lich | Wizard Lich | Angel |
|---|---|---:|---:|---:|
| **Gold Dragon** | **Two melee weapons** | **94%** | **90%** | **96%** |
| | Axes | 100% | 98% | 97% |
| | One weapon in both hands, 130 a hit | 43% | 23% | 40% |
| Aeon | Two melee weapons | 27% | 51% | 20% |
| | Axes | 85% | 92% | 75% |
| Devil | Two melee weapons | 45% | 37% | 1% |
| | Axes | 91% | 79% | 21% |
| Demon | Two melee weapons | 4% | 1% | 0% |
| | Axes | 66% | 72% | 52% |

- **Force alone is enough on the Gold Dragon path, and only there.** Every class counts with base attack 25, and Dragon Might makes the damage one and a half times as much.
- **The other three need the silence of the axe.** One body does not kill a caster before his next spells. The Swarm does, because six bodies strike at once, from 50 feet, against touch AC.
- Two weapons, not one: a single two-handed weapon has too few attacks, whatever it hits for.
- Not built, so not seen in a duel.

## Every path compared

138 mixes: 16 class splits of 20 levels on 9 variants of the paths (a Lich cannot take the splits with a Paladin), 30 runs a pair, the best ones again with 60. She takes whichever of breath and bow is better for her, he the better of his two suits. The inputs of each path are at the upper end. The screening used a version of the kill clock with free inputs that is not in this folder.

| Path | Best split | Against Fan Bow Dragon | Sorcerer Lich, Wizard Lich, Angel | What decides |
|---|---|---:|---|---|
| **Gold Dragon** | Sword Saint 9 / Mutation Warrior 7 / Paladin 2 / Scaled Fist 2 | **100%** | 97%, 95%, 100% | See above |
| **Trickster** | Sword Saint 13 / Mutation Warrior 3 / Paladin 2 / Scaled Fist 2 | **100%** | 50%, 20%, 55% | Trick Fate makes every save a natural 20; with the Ring of Evasion the breath does nothing for 108 seconds |
| Demon | Sword Saint 9 / Mutation Warrior 7 / Paladin 2 / Scaled Fist 2 | 93% | 28%, 25%, 22% | Demonic Rage and Nabasu on Reflex, Areshkagal's miss chance |
| Aeon | the same | 68% | 8%, 30%, 18% | Perfect Form lifts INT, WIS, CHA and CON to DEX; 2 Edicts |
| Devil after Aeon | the same | 67% | – | As the Aeon |
| Azata | the same | 50% | – | Incredible Might, second rolls, not enough HP |
| Angel, own spellbook | the same | 3% | – | The strong Angel spells need a merged caster |
| Lich | Sword Saint 19 / Scaled Fist 1 | 0% | – | No Paladin, so weak saves |
| Legend, 40 levels | [the five classes](legend-axe-thrower-five-classes.md) | 97% | 71%, 85%, 80% | Reflex 59, AC 78, 728 HP |

The Swarm is not in the table: its Sword Saint loses to her in 80% of the runs.

**A cheap test for later:** [Fan Trickster](trickster-sword-saint-fan-trickster.md) wears two Rings of Guiding Star and lost 19 of 20 duels to Fan Dragon. With the Ring of Evasion instead of one of them, the calculation turns that pair around.

## Not checked yet

- No route level by level, and the feats have not been counted against the levels.
- **Answered on 2026-12-26** with [Fan Demon](demon-axe-thrower-fan-demon.md): Arcane Accuracy works on throws. Canny Defense adds up with Scaled Fist only while a weapon of the chosen category is there; the Throwing Axe is not on the list, the gore of Close to the Abyss is.
- The score uses the numbers above, not a character sheet.
