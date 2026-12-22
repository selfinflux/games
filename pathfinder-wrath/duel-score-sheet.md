# Duel score sheet

Scores for a **duel of one player against one player, in real time with pause**, under the [duel rules](duel-rules-and-mechanics.md). This is the measure that decides which build is the strongest; boss fights are only a side note on the build pages. The Swarm Sword Saint is scored with the same sheet for comparison.

A score answers one question: of the 5 duels against the other builds, how many should this build win? It is calculated from the game's rules and the guides' numbers. It is not a win rate, and no such duel has been played.

## Results

| Build | Points in 5 duels | **Score** | If every opponent carries a lawful weapon |
|---|---:|---:|---:|
| [Undying Azata](azata-paladin.md) (Paladin) | 4.0 | **8.0** | 4.5 |
| [Swarm Sword Saint](swarm-sword-saint.md), for comparison | 4.0 | **8.0** | 9.5 |
| [Gold Dragon Wizard](gold-dragon-wizard.md) (outline) | 3.25 | **6.5** | 8.0 |
| [Lich](lich-divination-wizard.md) | 2.0 | **4.0** | 4.0 |
| [Aeon](aeon-divination-wizard.md) | 1.25 | **2.5** | 2.5 |
| [Trickster Sword Saint](trickster-sword-saint.md) | 0.5 | **1.0** | 1.5 |

- **Strongest build without the Swarm path: the Undying Azata, on one condition.** She leads as long as no opponent brings a weapon that deals lawful damage. No guide kit has one today, but it costs most builds only a second weapon set. Against opponents who prepare for her the **Gold Dragon Wizard** is the strongest non-Swarm build ([prepared opponents](#prepared-opponents)).
- **Azata and Swarm are level at 8.0.** In the direct duel the Azata is ahead, because nothing in the Swarm's kit can kill her. One lawful weapon on one clone turns that around completely.
- **One unseen rule carries the Azata's lead:** regeneration plus Ferocity below 0 HP. It was read from the game code and the item data, not seen in game. If it fails, she scores about 3.5.
- **The rest of the order is steadier:** Gold Dragon before Lich before Aeon before Trickster in every check below. Only the Gold Dragon's lead over the Lich depends on who acts first.

Points that each build in the first column takes from the build at the top:

| | Azata | Swarm | Gold Dragon | Lich | Aeon | Trickster | Sum |
|---|---:|---:|---:|---:|---:|---:|---:|
| Azata | — | 0.75 | 0.75 | 1 | 0.75 | 0.75 | **4.0** |
| Swarm | 0.25 | — | 0.75 | 1 | 1 | 1 | **4.0** |
| Gold Dragon | 0.25 | 0.25 | — | 0.75 | 1 | 1 | **3.25** |
| Lich | 0 | 0 | 0.25 | — | 0.75 | 1 | **2.0** |
| Aeon | 0.25 | 0 | 0 | 0.25 | — | 0.75 | **1.25** |
| Trickster | 0.25 | 0 | 0 | 0 | 0.25 | — | **0.5** |

## How a score is made

1. For each pair the [kill clock](#kill-clock) works out how many seconds each side needs to put the other one down, with every HP and damage input varied by 30% up and down.
2. Each pair gets one check run in which its weakest assumption goes against the side that is ahead.
3. The verdict gives the points:

| Verdict | Condition | Points |
|---|---|---|
| **Clear** | Ahead in at least 95% of the runs, the other side needs at least 1.5 times as long, and both still hold in the check run | 1 and 0 |
| **Likely** | Ahead in at least 75% of the runs, but one of the other conditions fails | 0.75 and 0.25 |
| **Close** | Anything less | 0.5 each |

4. Score = points × 2, so 10 means 5 clear wins.

## Kill clock

Seconds until the other side is down: main character and all clones, each with its own Last Stand. First number: half of the runs are faster. In brackets: the fastest and the slowest 10%.

| Pair | First needs | Second needs | First is ahead | Check run | Result of the check | Verdict |
|---|---:|---:|---:|---|---|---|
| Azata – Swarm | 104 (80–140) | never | 100% | The regeneration rule fails | 0%; the Swarm needs 17 s | Likely |
| Azata – Gold Dragon | 32 (28–40) | never | 100% | The regeneration rule fails | 0%; he needs 16 s | Likely |
| Azata – Lich | 29 (24–37) | never | 100% | The regeneration rule fails | 100%, 29 against 261 s | Clear |
| Azata – Aeon | 32 (29–37) | never | 100% | The regeneration rule fails | 75%, 32 against 38 s | Likely |
| Azata – Trickster | 21 (20–25) | never | 100% | The regeneration rule fails | 24%, 21 against 20 s | Likely |
| Swarm – Gold Dragon | 18 (17–18) | 25 (23–31) | 100% | The smaller kit of the guide | 99%, 18 against 24 s | Likely |
| Swarm – Lich | 18 (18–21) | never | 100% | The smaller kit of the guide | 100%, 19 against 152 s | Clear |
| Swarm – Aeon | 18 (16–19) | 52 (36–70) | 100% | The smaller kit of the guide | 100%, 18 against 35 s | Clear |
| Swarm – Trickster | 16 (16–17) | 37 (30–44) | 100% | The smaller kit of the guide | 100%, 17 against 33 s | Clear |
| Gold Dragon – Lich | 20 (16–24) | 30 (24–40) | 96% | The Lich acts first | 74%, 24 against 28 s | Likely |
| Gold Dragon – Aeon | 17 (15–22) | 34 (29–39) | 100% | The Aeon acts first | 98%, 20 against 31 s | Clear |
| Gold Dragon – Trickster | 14 (13–16) | 31 (28–37) | 100% | No Dragon Pride | 100%, 14 against 27 s | Clear |
| Lich – Aeon | 24 (19–82) | 62 (40–104) | 100% | The Aeon spends 2 casts on Heal | 93%, 29 against 62 s | Likely |
| Lich – Trickster | 16 (14–20) | 44 (34–61) | 100% | The phylactery does not restore him | 100%, 16 against 39 s | Clear |
| Aeon – Trickster | 22 (19–25) | 40 (35–50) | 100% | Zero State does nothing | 96%, 20 against 27 s | Likely |

The percentages count runs of this calculation. They say how much the inputs may be wrong before the answer changes, nothing about how often a player wins.

The calculation is [kill-clock.js](kill-clock.js); `node kill-clock.js 1000` prints the table, and a check is added by name, for example `node kill-clock.js 1000 no-regeneration`. When a number is measured in game, change it there and run it again.

### Inputs

| Build | HP and recovery | Damage | Protection |
|---|---|---|---|
| Azata | 334; 45 a round, Lay On Hands 60 as the swift action | 6 attacks a round, +54/+54/+54/+49/+44/+39, about 90 + 3d10 force each; without smite (against the Gold Dragon) +43 and about 67 | Regeneration; area damage halved; damage reduction 5 to 15; Death Ward |
| Swarm (measured in game, plus the Bracers of Slaughter on the main) | 428 and five clones of about 415; 20 a round each | 28 weapon attacks a round, about 45 + 2d6 force each; six auras of about 66 a round | No damage from ordinary weapons; area damage ×1.5; Scroll of Death Ward on every body |
| Gold Dragon | 375 + 20 | Dragon Storm 780/390 twice, breath 375/187 a round with Dragon Might +50%, Meteor Swarm 408/204 | Dragon Pride: 10 hits halved; no critical hits |
| Lich | 252 + 72; phylactery once | Feast of Blood 126 ×5 without a save, Negative Eruption 360/180 ×3 (also heals him), 4 quickened casts, summons 20-60 a round | No critical hits, fire or negative energy; damage reduction 10 |
| Aeon | 352 + 20 (Perfect Form) | Supernova ×3 for 34 a round each, Tsunami 84/42, one Black Hole, summons 40-110 a round | Edict of Invulnerability twice for 30 s; Zero State twice; no critical hits |
| Trickster | 293 + 20 | 4 attacks a round, about 55 + 2d6 + 3d10 force, critical hits ×6 | Trick Fate 18 s, three times; no critical hits |

Every main character has Last Stand (12 s); the start delays follow the [start order](duel-rules-and-mechanics.md#start-of-the-fight). An attacker loses part of its swings to a caster who walks away: up to 35% for one unit, up to 12% for the Swarm.

Left out: terrain and exact positions, renewed mirror images, refills of the Azata's song (she has 8), the Aeon's Heal (only in the check) and the silence from the Lich's Deadly Magic.

### Other checks

| Question | Answer |
|---|---|
| What if only the main body counted, not the clones? | The Azata needs 22 s against the Swarm. Swarm – Gold Dragon becomes 18 against 19 s. Swarm – Lich: 86% with Death Ward, 19% without |
| What if the Swarm has no Scrolls of Death Ward? | It stays ahead of the Lich in 93% of the runs: only a likely win, and its score drops to 7.5 |
| Does it matter by how much a build wins initiative? | No, only the order does. Being first is worth up to 5 seconds once |

## Prepared opponents

The [duel rules](duel-rules-and-mechanics.md#duel-rules) fix each kit before the opponent is known, and no guide kit has a lawful weapon. An opponent who expects the Azata adds one: 1 point of lawful damage a round switches her regeneration off, and she dies if she is more than 44 below 0 HP.

| Build | Lawful weapon | Then the duel against the Azata is |
|---|---|---|
| Swarm | One clone with Light of Valor or another axiomatic weapon | Clear win for the Swarm: 17 against 104 s |
| Gold Dragon | Light of Valor in the second weapon set; base attack bonus 25 at MR9 | Clear win for him: 16 s to bring her down plus one hit, against 32 s |
| Trickster | An axiomatic weapon in the second set | Close: 20 against 21 s |
| Lich, Aeon | None that works: they rarely hit AC 42, and their lawful summons do not get through her damage reduction | Unchanged |

That gives the last column of the [results](#results): the Swarm 9.5, the Gold Dragon 8.0, the Azata 4.5. The full list of counters is on [her page](azata-paladin.md#what-beats-it).

**What this means for a player:** the Azata is the best surprise. Once opponents know the trick, play the Gold Dragon Wizard, or the Swarm with one lawful weapon on a clone.

## Attempts to refute the winner

Checked against the code and the data on 2026-12-22, none of it in game.

| Attempt | Result |
|---|---|
| +5 weapons count as every alignment | Only against damage reduction. Regeneration looks at the damage itself: holds |
| Lawful spells or summons | No spell deals lawful damage. The axiomites of Summon Monster VI to VIII hit for 14 at most, her damage reduction is 15: holds, apart from a rare critical hit |
| Kill spells, death effects | Turned back by the mask; otherwise Aura of Life, Last Stand and Fortitude 41 rolled twice: holds |
| Dispelling her | The song is not a spell effect. Freedom of Movement, Joy of Life and True Seeing can go and return at one spell every 6 s: holds |
| Paralysis, trips, ordinary pits, mind-affecting spells, level drain, ability damage, banishment | Freedom of Movement, Boots of Outbreak, Wings, headband, cloak; banishment only affects extraplanar creatures: holds |
| Stun, daze or nausea | The first 3 a day are removed by themselves. A fourth while she is below 0 HP kills her: **real gap**, though no guide kit brings 4 |
| Black Hole | Reflex 34 against DC 32, rolled twice, and she can walk out: **very small gap** |
| Letting the song run out | It lasts 10 rounds, with 8 refills as free spells: holds unless the player forgets |
| Lawful weapon, or the Inquisitor's Exploit Weakness | **Works**: see [prepared opponents](#prepared-opponents) |

## Azata against the Swarm Sword Saint

For information only: the question behind this sheet was the strongest build without the Swarm path.

- **For the Azata:** the Swarm's weapons, force dice and auras deal no lawful damage. Joy of Life turns her own damage holy, which the Swarm's weapon protection does not stop. She needs time, because each of the six bodies has its own Last Stand.
- **For the Swarm:** it brings her below 0 HP within seconds, and in 104 seconds she has to refill the song twice. Three stuns or a forgotten refill end her.
- **What decides it:** one lawful weapon. A clone that carries one costs the Swarm little and wins this duel. With it the Swarm is the strongest build of all.

## What moved from the first version

Until 2026-12-22 this sheet judged duels in turns, by counting tools on a checklist. Its order was the Swarm, then the Lich and the Aeon together, then the Trickster. The order of these four is still the same; what moved:

- **Swarm:** still ahead of the other three. A high initiative total is worth less now, because only the order counts. Six bodies that all attack and pulse at the same time are worth more.
- **Lich and Aeon are now apart.** Both lost their best targeted spells: Corrupt Magic, Absolute Death and Greater Dispel Magic come back from every mask. The Lich keeps strong areas without a save; the Aeon has little damage left.
- **Trickster:** Trick Fate lasts 18 seconds, and most opponents outlast it.
- **New at the top:** the Azata and the Gold Dragon were not scored before.
- Among the old four alone the points would be 10.0, 5.8, 3.3 and 0.8 out of 10.

## Inevitable Excess rules

The scores use each guide's loadout. Under the rules of the Inevitable Excess DLC itself there are two ways to start.

- **Imported character:** the DLC imports a main-campaign save from before Threshold together with its inventory, gold, companions and pets, and the mythic path cannot be changed. This is the route the item counts assume, so an imported character can carry the guides' loadouts and the scores above stand. Whether the import raises the character to level 20 and MR10 has not been checked.
- **New character:** is created at level 1, raised to level 20 and MR10 in a level-up dialog (checked in game 2026-12-21), and has only what the DLC sells or contains. That case is not scored. The Azata does not work there: Indomitable Life is a main-campaign relic.
- **Swarm Size:** at the start of the DLC a player whose path is Swarm-that-Walks, in a campaign that has not reached Chapter 6, gets a start effect worth 12,100 Swarm strength. Size 15 needs 12,000, so the Swarm begins at Size 15 with five clones in either case. The effect is applied once, when the opening dialog ends; a new character must take Swarm at MR8 in the level-up dialog before that (Size 15 confirmed in game on 2026-12-21).

### What a new character can get

| | Items |
|---|---|
| Sold in the DLC | Headbands +6 (Vast Intelligence, Mental Perfection), belts +6 (including Physical Perfection), Cloak of Resistance +6, Ring of Protection +6, Bracers of Armor +7, Amulet of Natural Armor +6, Goggles of Pure Sight, Gloves of Enduring Wizard, +5 weapons including a Heavy Pick +5, scrolls including Death Ward and Greater Dispel Magic |
| In the DLC's chests (recount 2026-12-21) | Boots of Perfect Grounding, Flawless Cloak of Resistance +7, Flawless Belt of Physical Perfection +8, Flawless Headband of Mental Perfection +8, Grandmaster's Rod, a Greater Quicken rod, Belt of Physical Perfection +8, Cloak of Resistance +7, Headband of Mental Perfection +8 |
| Not in the DLC | Razmir's Mask, Draven's Hat, Robe of the Seven Sins, Sin Mage's Staff, Wind Breath, Greater Extend and Greater Persistent rods, Ring of Triumphant Advance, Ring of Evasion, Bane of Spirit, Death's Consonant, Engraved Lucky Bracers, Bracers of Slaughter, Heartstone, Swarmbane Clasp, Indomitable Life, the Lich's phylactery |

How much gold a new character can spend has not been checked. The duel rules do not use this DLC-only view: items are capped by what one playthrough of the whole game gives ([item availability](item-availability.md)).

## Not scored

Looked at on 2026-12-22 and left out, because none can pass the Azata or the Gold Dragon:

| Candidate | Why it is behind |
|---|---|
| Divination Wizard / Demon | Its best area (Abyssal Storm) deals far less than the Dragon's storm; targeted spells come back from masks; no second life |
| Dual-Cursed Oracle / Angel | Strong areas at caster level 30, but weaker than the Dragon's; War Sight rolls three dice for initiative instead of a fixed 20; one revive (Phoenix Gift), no regeneration |
| Magic Deceiver / Azata with Aivu | Its fused targeted spells are turned back. It could use the same song, but in banded mail it risks arcane spell failure, and its saves are weak: the Paladin does the same better |
| Sword Saint / Mutation Warrior through Trickster to Legend | Legend is offered only right after Mythic Hero 2 and removes the mythic levels; very high initiative, no second life |
| Overwhelming Mage / Lich | The same Lich book without Divination's fixed 20; its extra damage is mostly in targeted spells |
| Sword Saint / Gold Dragon | The same breath, but without the Wizard's 9th-level defenses |
| Kineticists | Blasts and the damage of a kinetic blade come back from masks |
| Devil, taken at MR8 on top of Azata or Aeon | Keeps the Azata's song but loses Incredible Might and the last superpower; its own powers are targeted or mind-affecting |
| Other classes with the same Azata song | Fighter: more damage, weak Reflex and Will saves, no smite, no swift healing. Archer: the Swarm makes half its shots miss. Casters: lower saves and armor |

These verdicts come from reading path features, spell lists and item effects; none of these builds was put through the kill clock.
