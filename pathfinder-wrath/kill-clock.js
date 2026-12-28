// Kill clock for duel-score-sheet.md: how many seconds each build needs to put the other one down.
// Real time with pause, steps of 0.1 s. A calculation with the inputs below, not a simulation of the game and not a win rate.
// The random numbers are seeded, so the same command always prints the same numbers.
// Both clocks run to the end: a side that is already down keeps attacking, so that its own time is measured too.
//
// Usage: node kill-clock.js [runs] [only=Build] [check ...]      e.g. node kill-clock.js 1000 no-regeneration
//        only=Sorcerer-Angel runs a single pair with the same rolls as in the whole table, so pairs can run side by side.
//        armor=Angel,Dragon,Carrion is the default: who wears the Living Fortress (one copy a playthrough, so only the main character).
//        In Carrion Form it does nothing: the game switches the armor slot off.
//        swarm=half is the default: how the six bodies of a Swarm stand. They reach 50 feet, so they fight from a half circle about 48 feet away
//        from the target, some 30 feet apart. swarm=full is a whole circle (48 feet apart), swarm=together all bodies next to each other.
//        five puts Fan Swarm Five (swarm-five-classes.md) into the seat of the Swarm instead of the Sword Saint; design=... gives other numbers for it.
//        guests prints the guests against the whole field instead of the table: three Demons (DemonOracle, DemonWizard, DemonArcher), the same Oracle on two more paths (AeonOracle, AzataOracle), a Gold Dragon with an axe (DragonSaint), a Demon and an Aeon with two axes (DemonAxe, AeonAxe), eighteen Legends (LegendOracleSharpshooter, LegendOraclePaladin, LegendOracleRanger, LegendOracleFighter, LegendFlamewardenFighter, LegendHuntsmasterFighter, LegendHuntsmasterSaint, LegendAxeSaint, LegendAxeSohei, LegendAxeFive, LegendRangerFighter, LegendOracleSaint, 
//        Weapon users on other paths, built and measured in the game: DemonAxe, AeonAxe, DevilAxe (two throwing axes), AzataSongHand (one estoc in both hands with the Song of Defiance). Not built: AzataAxe,
//        AzataSongAxe, AzataSongVorpal, DevilAeonAxe, TrickAxeInt, TrickAxeDex. Example: only=DevilAxe, or only=DevilAxe vs=LegendAxeSaint against another guest.
//        azata-robe, azata-plate: AzataSongHand in another suit. dimension-strike: her blows are touch attacks. no-lawful-weapons: nobody can stop her song.
//        LegendMelee, LegendArcher, LegendSharpshooter, LegendPriest,
//        LegendSorcerer, LegendCleric) and the Kinetic Sharpshooter on the Aeon path. only=Sharpshooter-Sorcerer runs one of these pairs.
//        angels prints the other ways to build an Angel (angel-oracle.md) against the whole field. only=AngelUndead-Sorcerer runs one of these pairs.
//        dragon=oracle is the default: which class walks the Gold Dragon path. Also oracle-cha, wizard, wizard-dc, sorcerer, paladin, cleric, flamewarden, kineticist, any,
//        deceiver-time, deceiver-mask, shadowcaster (classes-and-archetypes.md), and with a bow against archers oracle-bow, flamewarden-bow, fighter-bow, zen-bow, paladin-bow (gold-dragon-wizard.md). The Wizard was the field's Gold Dragon until 2026-12-25.
//        armor=none is the table without it. The Azata cannot wear it: her song needs Indomitable Life in the same slot.
// Every side brings the cheap answers to the whole field, because the kit is fixed before the opponent is known: a lawful weapon
// (second weapon set, a clone or the skeleton) against the Azata's song, Scrolls of Death Ward against a Lich.
// Checks, about the Azata     no-regeneration   her song does not keep her alive
//                             no-lawful-weapons nobody brought a lawful weapon
//                             pet-first         melee builds go for the pet before the main character
//         about the Swarm     small-kit         the equipment table of its guide instead of the measured kit
//                             late-clones       the five clones of the Sword Saint Swarm need 3 seconds to take their places and attack that much later
//                             no-death-ward     no Scrolls of Death Ward
//                             nullification     Magic Nullification against every caster, not only against the Angel
//                             no-nullification  never used
//                             rods-blocked      Magic Nullification also stops spells under the Grandmaster's Rod
//                             clones-count      a side has lost only when everybody is down, as this clock counted until 2026-12-27. Now the main character decides, as in the game itself
//                             no-raise          no clone reads a Scroll of Resurrection when the main body is dead
//                             late-raise        the scroll works 4 seconds later
//                             one-spell         the Diviner Swarm casts 1 plain spell a body a round: no rods, no free spell
//                             sunburst          every body of the Diviner Swarm has 5 Sunbursts prepared, for the undead
//         about the Liches    no-restore        Restore Undead does not work
//                             no-silence        Deadly Magic does not stop spells
//                             no-phylactery     the phylactery does not work
//                             late-phylactery   the phylactery waits until Last Stand is used up and also stops a kill effect, as this clock counted until 2026-12-24.
//                                               In the game it goes off first, at the first hit that would kill (seen in 4 fights), and only damage sets it off
//                             no-temp           Feast of Blood gives no temporary HP
//                             no-incorporeal    the Sorcerer has no Incorporeal Form
//                             plain-feasts      no Bolster Spell and no Empower Spell: every Feast of Blood is a plain level-7 spell
//                             one-restore       only 1 Restore Undead prepared (the Wizard)
//                             no-pet            the Skeletal Champion does nothing and does not count
//                             no-heighten       the Sorcerer without Heighten Spell: his slots of levels 9 and 10 cannot hold Feasts and Restore Undead
//                             no-apotheosis     damage can stop the Sorcerer's standard casts
//                             silence=N         a Lich renews his silence while N seconds or less of the old one are left: 12 against an Angel (his best timing), 1 against everybody else
//                             silence-ends      the silence ends with a death, as this clock counted until 2026-12-24. In the game it stays and runs on
//                             lichfirst=N       the Sorcerer rolls d20 + N for initiative instead of d20 + 24
//                             intelligence-lich the Wizard Lich as his guide had him before: INT first, 252 HP
//                             shadow-lich       the Wizard Lich as a Shadowcaster in Shadowform; deceiver-lich: a Magic Deceiver with a Lich book of its own
//                             runes-hit         Explosive Runes always hit (otherwise 1 in 2, because they go off 2 seconds after the cast)
//                             runes-miss        Explosive Runes never hit
//         about the others    no-pride          the Gold Dragon without Dragon Pride
//                             late-dragon       the Gold Dragon without Inspirational Leader: 6 less on initiative
//                             no-heals          the Gold Dragon casts no Heal in combat; plain-heals: the path does not empower and maximize it (150 instead of 225)
//                             no-fires          the Gold Dragon casts no Fire Storm and no Sunburst from the Dragon book
//                             silent-forever    the first silence on a Gold Dragon never ends
//                             bait              against a Magic Deceiver with Most Trusted Follower: the opponent lets it counter his weakest cast of the round instead of the first
//                             timeline-unlimited  Split Timeline without its limit of once per combat (by the code its cooldown is never set)
//                             no-form           the undead Gold Dragon and the undead Angels stay out of Carrion Form
//                             no-kill-words     the Angel's Word spells do not kill
//                             no-phoenix        the Angel's Phoenix Gift does not work
//                             no-rebirth        the Angel, the Gold Dragon and a Legend with Oracle 20 do not come back 1 round after the death. The duel rules count the return (decided by the owner on 2026-12-24).
//                                               In the game a player who fights alone in real time has lost 3 seconds after the last unit falls (seen twice), before the return
//                             no-reload         her Phoenix Gift goes off during her own Last Stand and is mostly wasted. That happens when it is cast before the fight and the game is not loaded again:
//                                               buffs up, save, load that save puts the Phoenix Gift first, so that both lives count (seen in game on 2026-12-24)
//                             no-war-sight      the Angel and the Gold Dragon roll one die for initiative instead of the best of three
//                             no-guard          a Gold Dragon with a bow without Combat Expertise and Fighting Defensively; no-mythic-armor, no-shield-scroll: without Heavy Armor (Mythic), without the scroll
//                             dragon-shoots     she shoots at everybody instead of only at archers and axe throwers; dragon-breathes: she never shoots
//                             no-robe           an Angel without the Robe of Runes (+2 DC for 2 rounds and 1 slot back, twice)
//                             no-night-flash    the Angel holds the Word weapons from the start against the Wizard Lich too
//                             wind-breath       the Angel wears Wind Breath instead of the Heartstone of the Night Hag Queen: 4 more initiative, 3 less on spell DCs, 7 less AC
//                             no-zero-state     the Aeon casts no Zero State
//                             devil             the Azata and the Aeon take 3 levels of Devil at MR8 and keep everything else they have here (an upper bound)
//                             smite-works       Razmir's Mask does not send Smite Evil back, as this clock counted until 2026-12-25. In the game it does (seen on 2026-12-25)
//         about the guests    no-masks          nobody wears Razmir's Mask: the Kinetic Sharpshooter shoots his blasts straight at everybody
//                             last-stand        also prints how often the Last Stand of each side begins within 5 and 8 seconds (all pairs together: use only=)
//                             keeps-buffs       a Legend with Oracle 20 loses no buffs and no damage when he comes back: the upper bound (the upper bound of the second life)
//                             strong-guests     30% more HP and 25% more damage for every guest
//         about all casters   one-rod           1 Grandmaster's Rod and 1 Greater Quicken rod instead of 2 and 2
//         about everybody     favored-class     the 20 HP of the favored class for every build whose HP were added up by hand (the Swarms were read in game and have them)
//                             no-boots          only the Azata and the Swarms can stop a knock-down (nobody else has Boots of Outbreak or Freedom of Movement):
//                                               Tsunami knocks down, and a Lich opens with Domain of the Hungry Flesh
//                             half-summons      summoned creatures deal half the damage
//                             weapon=Swarm:3    every weapon hit of one build, a guest too, deals 3 times its damage (any build, any factor)
//         about the armor     armor-multiplies  its 25% multiplies with Dragon Pride (37.5% of the damage is left) instead of adding up (25%)
'use strict';
const args = process.argv.slice(2);
const RUNS = +(args.find(a => /^\d+$/.test(a)) || 1000);
const ONLY = (args.find(a => a.startsWith('only=')) || '').slice(5);
const CHECK = new Set(args.filter(a => !/^\d+$/.test(a) && !/^(only|armor|swarm|dragon|design)=/.test(a)));
const option = (name, otherwise) => +((args.find(a => a.startsWith(name + '=')) || '=' + otherwise).split('=')[1]);
const WALK = option('walk', 1.2); // seconds an Oracle or a Demon needs to bring the next body of a Swarm into her bursts
const ARMOR = new Set((args.find(a => a.startsWith('armor=')) || 'armor=Angel,Dragon,Carrion').slice(6).split(','));
const DISRUPT = Object.fromEntries((process.argv.find(a => a.startsWith('disrupt=')) || 'disrupt=').slice(8).split(',').filter(Boolean).map(x => x.split(':')).map(([k, v]) => [k, +v]));
const FIVE = '7,7,92,88,70,68,1,455,0,18,1,1'; // Fan Swarm Five as measured: attacks (main body, clone), damage a hit (the same), initiative (main, clone), share of ghost touch, HP, stun chance, points on all saves, evasion, Lawful Good
const DESIGN = (args.includes('five') ? FIVE : (args.find(a => a.startsWith('design=')) || '').slice(7)).split(',').map(Number);const NEW = DESIGN.length > 3;
const STANCE = (args.find(a => a.startsWith('swarm=')) || 'swarm=half').slice(6);
const [HEAVY, TIMES] = (args.find(a => a.startsWith('weapon=')) || 'weapon=:1').slice(7).split(':');
const SPREAD = 0.3; // HP and damage of each side vary by 30% up and down

// Seeded random numbers: the same command prints the same table, and every check of a pair starts from the same rolls
let state = 0;
const seed = text => { state = 0; for (const c of text) state = (Math.imul(state, 31) + c.charCodeAt(0)) | 0; };
const rnd = () => { state = (state + 0x6D2B79F5) | 0; let x = Math.imul(state ^ (state >>> 15), 1 | state); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const between = (a, b) => a + (b - a) * rnd();
const d20 = () => 1 + Math.floor(rnd() * 20);
const best = rolls => { let r = 0; while (rolls-- > 0) r = Math.max(r, d20()); return r; };
const d3 = () => 1 + Math.floor(rnd() * 3);
const spread = () => between(1 - SPREAD, 1 + SPREAD);

// ---------- inputs ----------
// sv: Fortitude, Reflex, Will. drW and drO: damage reduction against the +5 weapons of a player and against summons and auras.
// gm: spells a day through Grandmaster's Rods (maximized, empowered, ignore immunity to spells). rods: quickened spells.
// concentration: bonus and spell level of the standard cast; damage during its 2 seconds can stop it.
const GM = CHECK.has('one-rod') ? 3 : 9 /* the rod of Finnean's lab has 3 charges, the one of Threshold 6 */, QUICK = CHECK.has('one-rod') ? 3 : 6, SUMMON = CHECK.has('half-summons') ? 0.5 : 1;
const RUNES = CHECK.has('runes-hit') ? 1 : CHECK.has('runes-miss') ? 0 : 0.5;
const HEIGHTEN = !CHECK.has('no-heighten');
const ONE = CHECK.has('one-spell'), PLAIN = CHECK.has('plain-feasts'), LAWFUL = !CHECK.has('no-lawful-weapons');
// Slots of a Lich: s7 bolstered Feasts of Blood or Restore Undead, s8 and s9 bolstered and empowered Feasts, s10 the same but too high for a quicken rod.
// A slot of a Sorcerer holds only spells of exactly its level. Heighten Spell raises a spell to any level up to 10, but like every metamagic feat it only fits a free or quickened cast. Against the undead:
// waves (prepared Tsunamis; the Sorcerer uses his slots of level 9, and those of level 10 for heightened free ones), runes (Explosive Runes in slots of level 3 to 6) and slows (quickened by Draven's Hat, only to carry the silence)
// formEnds: Incorporeal Form lasts 20 rounds, once a day, and is cast about 8 seconds before the start. The Angel's Sun Form lasts 33 rounds and can be cast again.
const LICH = { undead: true, evil: true, lich: true, noNegative: true, noFire: true, noCritical: true, evasion: true, trueSeeing: true, drW: 10, drO: 10, images: 8, phylactery: !CHECK.has('no-phylactery'), gm: GM, rods: QUICK + 1, deadly: CHECK.has('no-silence') ? 0 : 5 };
// An Angel. dice: Storm of Justice, plus 2 maximized dice from the Sword of Heaven and, against undead, half of the whole hit again (Abolish Undeath).
// s8: slots for Bolstered Storms, s9: for Bolstered and Empowered Storms or Persistent Words, words: Word spells in slots of level 7.
// wordDC: Will DC 42 plus the 4 points that Piercing Rays and the aura of the halo take off the enemy's save. kills: caster level 30 or more.
// HP, initiative, saves, DC, healing and concentration were read in game on 2026-12-24, less the Accord of Balance (and the favored class). The halo adds 6 on AC and saves against evil, see duel().
// As an Aasimar (Musetouched). Initiative 44 + the best of three d20 (War Sight); nightFlash: against the Wizard Lich she opens with the estoc Night Flash (+5) and changes to the Word weapons, a move action of 2 seconds.
const HOLY = { noNegative: true, incorporeal: true, displaced: true, evasion: true, drW: 5, drO: 5, resist: { holy: 10, unholy: 10, divine: 10, force: 10, fire: 50, sonic: 30 }, fortification: 0.75, trueSeeing: true, gm: GM, rods: QUICK, healing: 151 };
const angel = changes => ({ ...HOLY, init: 44 + best(CHECK.has('no-war-sight') ? 1 : 3), nightFlash: !CHECK.has('no-night-flash'), hp: 343, temp: 11, sv: { F: 50, R: 51, W: 53 }, ac: 56, spontaneous: true, dice: 33, s8: 7, s9: 6, words: 7, wordDC: 46, robe: 2, kills: true, heals: 6, potions: 6, phoenix: true, renewals: 2, rebirth: !CHECK.has('no-rebirth'), concentration: [47, 8], ...changes });
// The same path from a class whose spellbook does not merge: a book of its own, caster level 20, 4 slots of each level and 2 of level 10, no Word that kills
const ownBook = changes => angel({ ac: 57, nightFlash: false, spontaneous: false, dice: 23, s8: 4, s9: 3, words: 4, wordDC: 34, kills: false, heals: 4, renewals: 1, rebirth: false, concentration: [28, 8], ...changes });
const DRAGON = (args.find(a => a.startsWith('dragon=')) || 'dragon=oracle').slice(7);
// What every Gold Dragon has. The path sets every ability to at least 18 and every base save to at least 15 and adds up to 8 to the ability with the highest base value.
// Dragon Pride halves 10 hits. It cannot be cast again while a charge is left, and used up it is gone for 1 minute (corrected on 2026-12-25; before that the clock renewed it).
// stormDC: 10 + 10 spell level + 10 MR + 4 Spell Focus + 10 from items (the Angel's). No ability score raises it. breathDC: 10 + 10 + 10 + 10 Overwhelming + the highest ability bonus.
// fires and suns: Fire Storm and, against undead, Sunburst, both from the Dragon book. hp: 535 with CON as the main ability, 395 otherwise. buffSaves: what a death takes away.
// The Oracle was built and measured in game on 2026-12-25 (gold-dragon-oracle-fan-dragon.md): her HP, saves, breath DC, breath damage and burning are read, less the Accord of Balance and
// the favored class. The sums had come out 41 HP and 4 to 7 points of saves too low. The other classes are still sums of the same kind, so they look a little worse than they are.
// Dragon Storm takes no metamagic feat at all, so it cannot be Bolstered (2d12 a level, 780 at the most); Fire Storm and Sunburst are Bolstered.
const PATH = () => ({ init: 38 + d20(), hp: 395, temp: 11, noNegative: true, noFire: true, noAcid: true, evasion: true, fortification: 0.75, pride: CHECK.has('no-pride') ? 0 : 10, prides: 2, images: 0, sv: { F: 37, R: 38, W: 37 }, ac: 50, storms: 2, fires: CHECK.has('no-fires') ? 0 : 4, suns: CHECK.has('no-fires') ? 0 : 4, meteors: 0, caustics: 0, potions: 6, gm: GM, rods: QUICK, stormDC: 44, breathDC: 55 });
const TOUGH = () => ({ hp: 535, sv: { F: 44, R: 38, W: 37 } }); // CON as the main ability
const ARCANE = { images: 8, noCritical: true, arcane: true };
const ORACLE = () => ({ init: 44 + best(CHECK.has('no-war-sight') ? 1 : 3), divine: true, rebirth: !CHECK.has('no-rebirth'), heals: CHECK.has('no-heals') ? 0 : 6, healing: CHECK.has('plain-heals') ? 150 : 225 });
// A Gold Dragon with a bow: the path sets the base attack bonus of every class to 25. Two ways to fight, never both in one round: the breath, or 9 arrows (guest archers and axe throwers with less than 58 AC, above that the arrows miss; checks dragon-shoots: everybody, dragon-breathes: nobody).
// arrows: haste, Rapid Shot, Manyshot, Hasting Expanse, then the iterative attacks. bonus and damage: Divine Power, Greater Heroism, Righteous Might and Killing Pace with 20 ranks in Mobility, before Deadly Aim (7 to hit, 21 damage).
// ac: before Living Fortress takes 7 off; in it are a scroll of Mage Shield, Heavy Armor (Mythic) with half the STR bonus and 10 from Combat Expertise and Fighting Defensively. Only the second costs her something, 4 to hit: Combat Expertise lowers every attack but the ranged ones (`CombatExpertiseBuff`, seen in game on 2026-12-26). lost: what a death takes from the attack.
const NINE = [0, 0, 0, 0, 0, -5, -10, -15, -20];
const shooter = (bonus, damage, changes, arrows = NINE) => ({ ...PATH(), divine: true, sees: true, echo: true, mights: 4, stormDC: 38, breathDC: 59, bow: { bonus: bonus - (CHECK.has('no-guard') ? 0 : 4), damage, arrows }, ...changes, ac: (changes.ac || 74) - (CHECK.has('no-guard') ? 10 : 0) - (CHECK.has('no-mythic-armor') ? 6 : 0) - (CHECK.has('no-shield-scroll') ? 4 : 0) });
const DRAGONS = {
  'oracle-bow': () => shooter(46, 46, { ...ORACLE(), init: 40 + best(3), hp: 576, temp: 32, sv: { F: 66, R: 59, W: 57 }, ac: 75, buffSaves: 12, stormDC: 40, breathDC: 61 }), // built and read in game on 2026-12-26 (gold-dragon-oracle-fan-bow-dragon.md), less the Accord of Balance and the favored class; Cautious Fighter instead of Dodge
  'flamewarden-bow': () => shooter(62, 62, { hp: 535, sv: { F: 44, R: 38, W: 37 }, rebirth: !CHECK.has('no-rebirth'), half: true, buffSaves: 4 }), // Favored Enemy + 10 in it, Outsiders count for Aasimar
  'fighter-bow': () => shooter(65, 58, { hp: 450, ac: 76, init: 48 + d20() }), // Mutation Warrior, DEX as the main ability
  'zen-bow': () => shooter(58, 50, { hp: 400, ac: 79, bare: true, init: 40 + d20() }, [0, 0, 0, 0, 0, 0, -5, -10, -15, -20]), // Zen Archer: WIS to hit and to AC, no armor, so nothing of the Living Fortress
  'paladin-bow': () => shooter(46, 50, { hp: 535, layOnHands: 18, sv: { F: 60, R: 53, W: 53 } }), // Divine Hunter
  oracle: () => ({ ...PATH(), ...ORACLE(), hp: 576, temp: 32, sv: { F: 66, R: 61, W: 57 }, buffSaves: 12, breathDC: 61 }), // Enlightened Philosopher, Battle mystery, CON as the main ability
  'oracle-cha': () => ({ ...PATH(), ...ORACLE(), heals: CHECK.has('no-heals') ? 0 : 7, sv: { F: 67, R: 68, W: 67 }, buffSaves: 19 }),
  wizard: () => ({ ...PATH(), ...ARCANE, init: 72, stormDC: 34, breathDC: 58, meteors: 4, meteorDC: 39 }), // Divination school
  'wizard-dc': () => ({ ...PATH(), ...ARCANE, init: 68, meteors: 4, meteorDC: 48 }), // the same with the Angel's items for spell DCs
  sorcerer: () => ({ ...PATH(), ...ARCANE, ...TOUGH(), init: 42 + d20(), meteors: 5, meteorDC: 41 }),
  paladin: () => ({ ...PATH(), divine: true, layOnHands: 18, hp: 535, sv: { F: 60, R: 53, W: 53 } }),
  cleric: () => ({ ...PATH(), ...TOUGH(), divine: true, heals: 7, healing: 225 }),
  flamewarden: () => ({ ...PATH(), ...TOUGH(), divine: true, rebirth: !CHECK.has('no-rebirth'), half: true, buffSaves: 4 }), // Phoenix Rising: comes back with half the HP
  kineticist: () => ({ ...PATH(), ...TOUGH(), divine: true, blast: true }),
  any: () => ({ ...PATH(), ...TOUGH(), divine: true }), // a class that adds nothing
  // Magic Deceiver. fused: two spells in one cast. timeline: Split Timeline, all spells back once per combat (20 HP on Unfair). counter: Most Trusted Follower, 1 enemy spell every 6 seconds
  'deceiver-time': () => ({ ...PATH(), images: 8, arcane: true, hp: 535, sv: { F: 37, R: 50, W: 37 }, fused: 10, timeline: 1 }),
  'deceiver-mask': () => ({ ...PATH(), images: 8, arcane: true, hp: 535, sv: { F: 37, R: 38, W: 37 }, fused: 10, counter: true }),
  shadowcaster: () => ({ ...PATH(), ...ARCANE, init: 66, meteors: 4, meteorDC: 42, hp: 335, shadow: true, sv: { F: 32, R: 38, W: 38 } }), // Shadowform: incorporeal, but not of the undead type; the armor does nothing in it
};
const MAIN = {
  // AC, saves and temporary HP were read in game on 2026-12-22, less the Accord of Balance
  Sorcerer: () => ({ ...LICH, init: option('lichfirst', 24) + d20(), hp: 412, temp: 79, spontaneous: true, incorporeal: !CHECK.has('no-incorporeal'), formEnds: 112, ac: CHECK.has('no-incorporeal') ? 57 : 70, sv: { F: 33, R: 33, W: 33 }, rollReflexTwice: true, rollWillTwice: true, s7: 8, s8: 7, s9: 5, s10: 3, runes: 11, slows: 4, waveDC: 39, cl: 38, concentration: CHECK.has('no-apotheosis') ? [51, 7] : null }),
  Lich: () => CHECK.has('shadow-lich') ? { ...LICH, init: 63, hp: 412, temp: 76, ac: 48, sv: { F: 28, R: 25, W: 26 }, rollReflexTwice: true, rollWillTwice: true, restores: 2, s7: 4, s8: 4, s9: 3, s10: 3, waves: 1, runes: 10, slows: 2, waveDC: 33, cl: 38, concentration: [47, 8], incorporeal: true, formEnds: 9999 } : CHECK.has('deceiver-lich') ? { ...LICH, init: 38 + d20(), hp: 412, temp: 76, ac: 48, sv: { F: 30, R: 27, W: 28 }, rollReflexTwice: true, rollWillTwice: true, restores: 2, s7: 2, s8: 4, s9: 4, s10: 2, waves: 1, runes: 10, slows: 2, waveDC: 33, cl: 20, concentration: [47, 8], counter: true } : (CHECK.has('intelligence-lich')
    ? { ...LICH, init: 61, hp: 252, temp: 72, ac: 47, sv: { F: 24, R: 25, W: 26 }, restores: 2, s7: 5, s8: 6, s9: 4, s10: 4, waves: 1, runes: 10, slows: 2, waveDC: 36, cl: 36, concentration: [50, 8] }
    : { ...LICH, init: 67, hp: 412, temp: 76, ac: 48, sv: { F: 30, R: 27, W: 28 }, rollReflexTwice: true, rollWillTwice: true, restores: CHECK.has('one-restore') ? 1 : 2, s7: 4, s8: 4, s9: 3, s10: 3, waves: 1, runes: 10, slows: 2, waveDC: 33, cl: 38, concentration: [47, 8] }),
  Angel: () => angel({}),
  Azata: () => ({ init: 4 + d20(), hp: 314, heal: 45, regeneration: !CHECK.has('no-regeneration'), songEnds: between(45, 58), refills: 8, noNegative: true, drW: 5, drO: 15, areaTaken: 0.5, fortification: 0.75, sv: { F: 41, R: 34, W: 38 }, rollTwice: true, ac: 42, trueSeeing: true, walk: 2.2, layOnHands: 19 }),
  Swarm: () => ({ init: 78, hp: CHECK.has('small-kit') ? 388 : 428, heal: 20, swarm: true, evil: true, areaTaken: 1.5, fortification: 0.75, evasion: true, noNegative: !CHECK.has('no-death-ward'), sv: { F: 38, R: 41, W: 43 }, ac: 54, trueSeeing: true, images: 4, attacks: 4, damage: 41 }),
  Dragon: () => { const b = DRAGONS[DRAGON](); if (CHECK.has('late-dragon')) b.init -= 6; return b; },
  Aeon: () => ({ init: 65, hp: 352, temp: 20, noNegative: true, noFire: true, noCritical: true, images: 8, sv: { F: 21, R: 28, W: 26 }, evasion: true, ac: 49, novas: 3, zeroStates: CHECK.has('no-zero-state') ? 0 : 2, sevens: 2, tsunamis: 3, potions: 6, rods: QUICK + 1, gm: GM, trueSeeing: true, concentration: [40, 9] }),
  // Slayer (Bloodseeker) 10 / Sword Saint 7 / Wizard 3: against a Lich he fights in Carrion Form, undead and a swarm, without the effect of his armor
  Carrion: () => ({ init: 60 + d20(), hp: 395, temp: 20, evil: true, noNegative: true, noFire: true, noAcid: true, fortification: 0.75, pride: CHECK.has('no-pride') ? 0 : 10, prides: 2, images: 5, stormDC: 33, breathDC: 58, fires: CHECK.has('no-fires') ? 0 : 4, suns: CHECK.has('no-fires') ? 0 : 4, sv: { F: 37, R: 38, W: 37 }, evasion: true, ac: 47, storms: 2, meteors: 0, caustics: 0, potions: 6, gm: GM }),
  Diviner: () => diviner(DIVINERS[0]),
  // Measured in game on 2026-12-26 (Fan Trickster), less the Accord of Balance: 5 swings a round of about 115 before armor, ghost touch, Trick Fate extended to 36 seconds and cast in the fight
  Trickster: () => ({ init: 65, hp: 353, temp: 64, noNegative: true, noFire: true, noCritical: true, images: 8, sv: { F: 39, R: 33, W: 33 }, ac: 54, trickFate: 0, trickFates: 3, potions: 6, walk: 0.1, trueSeeing: true }),
};
// The other ways to build an Angel, compared in angel-oracle.md. Rough inputs, at the upper end of what the rules allow (AC 57: as a Small character)
const OTHER_ANGELS = {
  AngelHalfling: () => angel({ init: 46 + best(3), sv: { F: 50, R: 51, W: 53 }, ac: 57 }), // the same Oracle as a Halfling (Hasty): 2 initiative and 1 point on AC and every save more
  AngelIdyllkin: () => angel({ init: 43 + best(3), hp: 363, sv: { F: 50, R: 49, W: 52 } }), // the same Oracle as an Aasimar (Idyllkin): CON instead of DEX, so 20 HP more and 1 initiative less
  AngelNature: () => angel({ init: 9 + d20(), nightFlash: false, hp: 353, sv: { F: 52, R: 49, W: 54 }, ac: 57, s9: 5, wordDC: 44, robe: 0, concentration: [44, 8], noEmpower: true }), // the former build of the page: Nature mystery, Sin Mage's Staff, no initiative gear
  AngelPlain: () => angel({ sv: { F: 38, R: 39, W: 41 }, rebirth: false }), // another Oracle archetype: no return from death, Charisma only once on saves
  AngelPriest: () => angel({ init: 51 + d20(), sv: { F: 39, R: 32, W: 43 }, ac: 57, spontaneous: false, dice: 29, s8: 5, s9: 4, words: 6, heals: 5, rebirth: false, concentration: [39, 8] }), // Cleric 18 / Inquisitor 2: Wisdom to initiative, prepared, caster level 28, 30 with Spell Specialization for the Word
  AngelDruid: () => angel({ init: 40 + d20(), sv: { F: 35, R: 29, W: 39 }, ac: 57, spontaneous: false, s8: 5, s9: 4, words: 0, heals: 5, rebirth: false, concentration: [41, 8] }), // Druid or Shaman 20: no Word spells on the list
  AngelUndeadOracle: () => angel({ init: 41 + best(2), nightFlash: false, hp: 354, evil: true, carrion: true, sv: { F: 32, R: 33, W: 29 }, ac: 57, dice: 23, kills: false, phoenix: false, renewals: 0, rebirth: false, concentration: [31, 8], forms: 1 }), // Slayer (Bloodseeker) 10 / Oracle 10, merged: caster level 20, no slots of level 10
  AngelUndead: () => ownBook({ init: 60 + d20(), hp: 351, evil: true, carrion: true, sv: { F: 34, R: 32, W: 29 } }), // Slayer (Bloodseeker) 10 / Sword Saint 7 / Wizard 3
  AngelWizard: () => ownBook({ init: 72, hp: 322, images: 8, sv: { F: 27, R: 28, W: 30 }, ac: 49, dice: 26, arcane: 12 }), // Divination Wizard 20
  AngelPaladin: () => ownBook({ init: 37 + d20(), hp: 384, sv: { F: 45, R: 38, W: 42 }, weapon: 'melee', walk: 2.2, layOnHands: 19 }), // Paladin 20 with a two-handed weapon
  AngelArcher: () => ownBook({ init: 43 + d20(), hp: 344, sv: { F: 43, R: 43, W: 40 }, weapon: 'bow', layOnHands: 19 }), // Paladin (Divine Hunter) 20 with a bow
};
const ANGELS = ['Angel', ...Object.keys(OTHER_ANGELS)];
const smitable = target => !target.main || CHECK.has('smite-works'); // Smite Evil is aimed at its target: Razmir's Mask sends it back (seen in game on 2026-12-25)
const lawfulGood = foe => foe.build === 'Dragon' || (ANGELS.includes(foe.build) && !foe.main.evil); // no smite against them
// Guests: candidates without a seat in the field, with estimated inputs at the upper end of what the rules allow. One that loses here loses with an exact build too.
// A Legend has 40 character levels, but 1 mythic ability (Last Stand) and 1 mythic feat: no mythic spells and no
// second life. The Final Revelation of an Enlightened Philosopher (Oracle 20), a class feature, brings him back 1 round after the death with full HP and without buffs.
const MORE_HP = CHECK.has('strong-guests') ? 1.3 : 1, MORE = CHECK.has('strong-guests') ? 1.25 : 1;
const LEGEND = { temp: 20, noNegative: true, noFire: true, noCritical: true, images: 8, evasion: true, trueSeeing: true, drW: 5, drO: 5, potions: 6 };
// The Enlightened Philosopher as a plain caster on a path that does not raise her book: caster level 20, the Angel's initiative, saves and spell DC items.
// bolt: Stormbolts plain and under the Grandmaster's Rod, half on a save; boltDC and healDC (Heal, Mass against the undead) without any help from the path
const PHILOSOPHER = () => ({ init: 44 + best(CHECK.has('no-war-sight') ? 1 : 3), hp: 363, temp: 11, noNegative: true, evasion: true, trueSeeing: true, drW: 5, drO: 5, fortification: 0.75, sv: { F: 50, R: 51, W: 53 }, ac: 56, rebirth: !CHECK.has('no-rebirth'), heals9: 8, bolts: 8, bolt: [90, 180], boltDC: 47, healDC: 45, storms: 0, heals: 6, healing: 150, potions: 6, gm: GM, rods: QUICK, concentration: [47, 8] });
const GUESTS = {
  // Demon. Demonic Rage and the aspects are free and last the whole fight. fog: Aspect of Areshkagal, half of all attacks miss and True Seeing does not help. cursed: Aspect of Socothbenoth, saves are rolled
  // twice and the worse roll counts. Saves with the Nabasu (+4). DC: the Angel's Oracle, plus 4 for the rage and 3 for the Incubus. The Brimorak adds 4 to every die of a spell with an energy descriptor (Stormbolts); Abyssal Storm
  // has none, so it gets nothing. Coloxus: one spell a round as a move action.
  DemonOracle: () => ({ ...PHILOSOPHER(), quick: true, resist: { electricity: 20 }, sv: { F: 54, R: 55, W: 57 }, fog: 0.5, cursed: true, bolt: [170, 360], boltDC: 54, healDC: 52, storms: 7 }), // Enlightened Philosopher 20
  // The same Oracle on the paths of the last three places. Aeon: one more spell a round as a move action once Greater Aeon's Bane is on, Supernova, Zero State, Edict of Invulnerability.
  // Azata: her song (no death from damage) and Favorable Magic, saves against her spells are rolled twice
  AeonOracle: () => ({ ...PHILOSOPHER(), novas: 3, zeroStates: CHECK.has('no-zero-state') ? 0 : 2, sevens: 2 }),
  AzataOracle: () => ({ ...PHILOSOPHER(), cursed: true, regeneration: !CHECK.has('no-regeneration'), songEnds: between(45, 58), refills: 8, heal: 45 }),
  DemonWizard: () => ({ init: 72, hp: 342, temp: 11, images: 8, noNegative: true, noFire: true, noCritical: true, evasion: true, trueSeeing: true, resist: { electricity: 20 }, sv: { F: 31, R: 32, W: 34 }, ac: 49, quick: true, fog: 0.5, cursed: true, heals9: 0, bolts: 10, bolt: [170, 360], boltDC: 54, storms: 5, potions: 6, gm: GM, rods: QUICK, concentration: [50, 8] }), // Divination Wizard 20
  DemonArcher: () => ({ init: 37 + d20(), hp: 420, temp: 11, noNegative: true, evasion: true, trueSeeing: true, noCritical: true, drW: 5, drO: 5, sv: { F: 49, R: 42, W: 46 }, ac: 60, fog: 0.5, incorporeal: true, layOnHands: 19, potions: 6 }), // Paladin 20 with a bow, Shadow Demon
  LegendMelee: () => ({ ...LEGEND, init: 70, hp: 700, sv: { F: 50, R: 46, W: 46 }, ac: 62 }), // Sword Saint 20 / Paladin 20
  LegendArcher: () => ({ ...LEGEND, init: 26 + d20(), hp: 700, sv: { F: 50, R: 50, W: 44 }, ac: 60 }), // Ranger 20 / Paladin 20
  LegendSharpshooter: () => ({ ...LEGEND, init: 26 + d20(), hp: 700, sv: { F: 50, R: 50, W: 44 }, ac: 60 }), // Kinetic Sharpshooter 20 / Paladin 20
  LegendOracleSharpshooter: () => ({ ...LEGEND, init: 26 + d20(), hp: 700, sv: { F: 50, R: 50, W: 44 }, ac: 60, rebirth: !CHECK.has('no-rebirth'), oracle: true, masses: 6, quickHeals: QUICK }), // Kinetic Sharpshooter 20 / Oracle 20: no smite
  LegendOraclePaladin: () => ({ ...LEGEND, init: 16 + best(CHECK.has('no-war-sight') ? 1 : 3), hp: 800, sv: { F: 81, R: 70, W: 79 }, ac: 37, rebirth: !CHECK.has('no-rebirth'), oracle: true, masses: 6, quickHeals: QUICK, smites: true }), // Oracle 20 / Paladin 20, archer ("Fan Legend"): read in game on 2026-12-25
  // Two archers made to hit, not built yet. All points in DEX (18 + 2 race + 10 levels + 4 Legend + 8 belt + 2 = 44), Ranger 20 with undead as the favored enemy: +10 to hit and on damage, which is not aimed at the target, so a mask does not matter.
  // Everything else follows from the measured archer. sees: Horns of Naraga, True Seeing that a death does not take away
  LegendOracleRanger: () => ({ ...LEGEND, init: 24 + best(CHECK.has('no-war-sight') ? 1 : 3), hp: 800, sv: { F: 56, R: 54, W: 54 }, ac: 37, rebirth: !CHECK.has('no-rebirth'), oracle: true, masses: 6, quickHeals: QUICK, sees: true }), // Ranger 20 / Oracle 20
  LegendOracleFighter: () => ({ ...LEGEND, init: 34 + best(CHECK.has('no-war-sight') ? 1 : 3), hp: 880, sv: { F: 57, R: 49, W: 52 }, ac: 43, rebirth: !CHECK.has('no-rebirth'), oracle: true, masses: 6, quickHeals: QUICK, sees: true }), // Fighter (Mutation Warrior) 20 / Oracle 20
  // The three archers without an Oracle that force the Last Stand fastest. Initiative with a Ring of Guiding Star (4) and Inspirational Leader (6); a Sword Saint always rolls 20 and adds Intelligence, an Inquisitor adds Wisdom
  LegendFlamewardenFighter: () => ({ ...LEGEND, init: 34 + d20(), hp: 820, sv: { F: 50, R: 40, W: 38 }, ac: 40, rebirth: !CHECK.has('no-rebirth'), half: true, oracle: true }), // Ranger (Flamewarden) 20 / Fighter (Mutation Warrior) 20
  LegendHuntsmasterFighter: () => ({ ...LEGEND, init: 42 + d20(), hp: 800, sv: { F: 50, R: 40, W: 38 }, ac: 40 }), // Inquisitor (Sacred Huntsmaster) 20 / Fighter (Mutation Warrior) 20
  LegendHuntsmasterSaint: () => ({ ...LEGEND, init: 65, hp: 720, sv: { F: 50, R: 40, W: 38 }, ac: 40 }), // Inquisitor (Sacred Huntsmaster) 20 / Magus (Sword Saint) 20
  // Throwers of the Throwing Axe of Silence. The first is Fan Axe with the numbers read in the game on 2026-12-26; the second is worked out from him and not built
  LegendAxeSaint: () => ({ ...LEGEND, init: 68, hp: 669, sv: { F: 51, R: 47, W: 51 }, ac: 30 }), // Magus (Sword Saint) 20 / Inquisitor (Sacred Huntsmaster) 20
  // Inquisitor (Sacred Huntsmaster) 20 / Monk (Sohei) 20. Without the Living Fortress: Flurry of Blows works in no armor or light armor only (`CheckEligibility` of MonkNoArmorAndMonkWeaponFeatureUnlock). AC with Wisdom 10, monk levels 5, Combat Expertise 9
  LegendAxeSohei: () => ({ ...LEGEND, init: 69, hp: 689, sv: { F: 51, R: 53, W: 46 }, ac: 69 }),
  // Magus (Sword Saint) 19 / Fighter (Mutation Warrior) 15 / Inquisitor (Sacred Huntsmaster) 2 / Paladin 2 / Monk (Scaled Fist) 2, worked out from Fan Axe, not built. ac: in the Living Fortress; robe: without armor, against weapons
  LegendAxeFive: () => ({ ...LEGEND, init: 68, hp: 728, sv: { F: 64, R: 59, W: 55 }, ac: 52, robe: 78 }),
  // Gold Dragon, 20 levels: Sword Saint 9 / Mutation Warrior 7 / Paladin 2 / Scaled Fist 2 with the axe. Calculated on 2026-12-26, not built. The breath takes the highest score, here DEX
  // Fighter (Mutation Warrior) 7 / Paladin 2 / Magus (Sword Saint) 9 / Monk (Scaled Fist) 2, the character Fan Demon: read in the game on 2026-12-26
  DemonAxe: () => ({ ...LEGEND, init: 48 + d20(), hp: 434, temp: 11, sv: { F: 49, R: 51, W: 38 }, ac: 45, robe: 67, rollReflexTwice: true, incorporeal: true }),
  // Fighter (Mutation Warrior) 5 / Paladin 2 / Magus (Sword Saint) 9 / Monk (Scaled Fist) 2 / Inquisitor (Sacred Huntsmaster) 2, the character Fan Aeon: read in the game on 2026-12-26. fog: the gaze Relativity of Space
  AzataAxe: () => ({ ...LEGEND, init: 50 + Math.max(d20(), d20()), hp: 332, temp: 25, sv: { F: 42, R: 39, W: 32 }, ac: 38, robe: 60, areaTaken: 0.5, fog: 0.2, noFire: true }),
  AzataSongAxe: () => ({ ...LEGEND, init: 50 + Math.max(d20(), d20()), hp: 332, temp: 25, sv: { F: 42, R: 39, W: 44 }, rollTwice: true, ac: 36, robe: 60, areaTaken: 0.5, fog: 0.2, noFire: true , regeneration: !CHECK.has('no-regeneration'), songEnds: between(45, 58), refills: 5, songHeal: 5, drW: 5 }),
  AzataSongHand: () => ({ ...LEGEND, init: 50 + Math.max(d20(), d20()), hp: 330, temp: 25, sv: { F: 44, R: 30, W: 42 }, rollTwice: true, ac: 36, robe: 40, areaTaken: 0.5, fog: 0.5, noFire: true, regeneration: !CHECK.has("no-regeneration"), songEnds: between(45, 58), refills: 8, songHeal: 5, heal: 40, drW: 5 }),
  AzataSongVorpal: () => ({ ...LEGEND, init: 50 + Math.max(d20(), d20()), hp: 332, temp: 25, sv: { F: 42, R: 39, W: 44 }, rollTwice: true, ac: 36, robe: 60, areaTaken: 0.5, fog: 0.2, noFire: true , regeneration: !CHECK.has('no-regeneration'), songEnds: between(45, 58), refills: 5, songHeal: 5, drW: 5 }),
  TrickAxeInt: () => ({ ...LEGEND, init: 61, hp: 360, temp: 64, sv: { F: 36, R: 33, W: 32 }, ac: 41, robe: 58, areaTaken: 1, trickFate: 0, trickFates: 3, images: 0, noFire: true }),
  TrickAxeDex: () => ({ ...LEGEND, init: 47 + d20(), hp: 332, temp: 25, sv: { F: 42, R: 39, W: 32 }, ac: 36, robe: 60, areaTaken: 1, trickFate: 0, trickFates: 3, images: 0, noFire: true }),
  DevilAxe: () => ({ ...LEGEND, init: 50 + Math.max(d20(), d20()), hp: 332, temp: 25, sv: { F: 42, R: 39, W: 32 }, ac: 38, robe: 60, areaTaken: 0.5, fog: 0.2, noFire: true }),
  DevilAeonAxe: () => ({ ...LEGEND, init: 57 + Math.max(d20(), d20()), hp: 372, temp: 31, sv: { F: 51, R: 45, W: 44 }, ac: 44, robe: 65, noFire: true }),
  AeonAxe: () => ({ ...LEGEND, init: 77, hp: 372, temp: 31, sv: { F: 51, R: 45, W: 44 }, ac: 44, robe: 65, rollReflexTwice: true, rollWillTwice: true, rollTwice: true, fog: 0.5, healN: 4, quickN: 9, healing: 200, edicts: 2 }),
  DragonSaint: () => ({ ...LEGEND, init: 41 + d20(), hp: 419, sv: { F: 52, R: 60, W: 49 }, ac: 48, plate: 48, robe: 72, rollReflexTwice: true, noAcid: true, breathDC: 62, pride: CHECK.has('no-pride') ? 0 : 10, prides: 2, storms: CHECK.has('no-storms') ? 0 : 2, stormDC: 36, mights: 3 }),
  LegendRangerFighter: () => ({ ...LEGEND, init: 24 + d20(), hp: 740, sv: { F: 49, R: 50, W: 27 }, ac: 36 }), // Ranger 20 / Fighter 20: one life
  LegendOracleSaint: () => ({ ...LEGEND, init: 70, hp: 700, sv: { F: 50, R: 50, W: 44 }, ac: 60, rebirth: !CHECK.has('no-rebirth'), oracle: true, masses: 6, quickHeals: QUICK }), // Sword Saint 20 / Oracle 20: no smite
  // Slayer (Bloodseeker) 10 and more / Cleric 20: undead against a Lich, through Carrion Form
  LegendPriest: () => ({ ...LEGEND, init: 40 + d20(), hp: 640, images: 5, evil: true, drW: 0, drO: 0, sv: { F: 46, R: 40, W: 48 }, ac: 58, gm: GM, rods: QUICK, heals9: 8, concentration: [50, 9] }),
  // Undead-bloodline Sorcerer 20 / Slayer (Bloodseeker) 10 and more: undead through Carrion Form as well, with Incorporeal Form, but no Feast of Blood, no Restore Undead and no Deadly Magic
  LegendSorcerer: () => ({ ...LEGEND, init: 45 + d20(), hp: 605, temp: 40, evil: true, potions: 0, sv: { F: 44, R: 40, W: 40 }, ac: 60, incorporeal: true, formEnds: 112, spontaneous: true, restores: 0, deadly: 0, gm: GM, rods: QUICK, s7: 0, s8: 0, s9: 6, s10: 0, runes: 14, slows: 0, waveDC: 40, cl: 20 }),
  // Cleric 20 / 20 levels that raise the same book: caster level 40, so Destruction deals 400 and the kill words slay
  LegendCleric: () => ({ ...LEGEND, init: 45 + d20(), hp: 600, images: 5, drW: 0, drO: 0, sv: { F: 46, R: 40, W: 50 }, ac: 58, gm: GM, rods: QUICK, heals9: 8, destructions: 8, words: 10, concentration: [50, 9] }),
  // Kinetic Sharpshooter 20 / Aeon: 3 blasts a round with Greater Aeon's Bane. A blast is no spell: silence, spell failure and concentration do not matter
  Sharpshooter: () => ({ init: 35 + d20(), hp: 400, temp: 20, noNegative: true, noFire: true, noCritical: true, images: 8, sv: { F: 42, R: 34, W: 28 }, evasion: true, ac: 50, trueSeeing: true, novas: 3, zeroStates: CHECK.has('no-zero-state') ? 0 : 2, sevens: 2 }),
};
// Swarm clones: initiative, attacks per 6 s, damage per hit, Fortitude, Reflex, Will, Evasion, AC, fire immunity
const CLONES = CHECK.has('small-kit')
  ? Array(5).fill([69, 4, 43, 30, 30, 28, false, 64, false])
  : [[73, 4, 45, 37, 37, 35, true, 74, false], [73, 5, 45, 33, 36, 31, false, 76, false], [72, 4, 43, 36, 36, 31, false, 73, false], [71, 5, 47, 33, 37, 29, false, 70, true], [71, 4, 43, 30, 30, 28, false, 72, false]];
// The Swarm with a Divination Wizard ("Fan Diviner"), measured in game with all 24-hour buffs. First row: the main character, who casts a free spell through the mask as well.
// Initiative, HP, Fortitude, Reflex, Will, Evasion, AC, spell DC, prepared Tsunamis and Meteor Swarms, charges of its Grandmaster's Rod and of its Greater Quicken rod
const DIVINERS = [
  [78, 487, 29, 39, 38, true, 54, 49, 6, 2, 3, 0], [78, 487, 29, 39, 38, true, 76, 51, 5, 2, 0, 3], [78, 487, 28, 38, 37, false, 79, 48, 6, 2, 0, 3],
  [78, 467, 25, 36, 35, false, 76, 48, 5, 2, 0, 3], [81, 467, 27, 39, 39, false, 73, 43, 4, 2, 0, 3], [81, 467, 22, 32, 28, false, 83, 43, 4, 2, 3, 0]];
const diviner = ([init, hp, F, R, W, evasion, ac, dc, tsunamis, meteors, gm, rods]) => ({ init, hp, heal: 20, swarm: true, evil: true, areaTaken: 1.5, noNegative: true, noFire: true, noCritical: true, trueSeeing: true, drW: 20, drO: 20, sv: { F, R, W }, evasion, ac, dc, tsunamis, meteors, gm: ONE ? 0 : gm, rods: ONE ? 0 : rods, concentration: [ac === 54 ? 54 : 50, 9] });
// Pets count as part of their side: the Lich's Skeletal Marksman with Deadeye (a lawful bow) and True Seeing, and Aivu. hits: attack bonuses in 6 s.
const PETS = {
  skeleton: () => ({ init: 14 + d20(), hp: 260, ac: 42, sv: { F: 22, R: 26, W: 22 }, undead: true, evil: true, noNegative: true, drW: 5, drO: 5, trueSeeing: true, hits: [39, 39, 39, 39, 34, 29, 24], damage: 15, lawful: LAWFUL, reach: 0.5 }),
  Aivu: () => ({ init: 4 + d20(), hp: 300, ac: 42, sv: { F: 25, R: 20, W: 22 }, drW: 5, drO: 15, hits: [36, 36, 36, 31, 31], damage: 35, reach: 2 }),
};
const PET = { Sorcerer: 'skeleton', Lich: 'skeleton', Azata: 'Aivu' };
// Summons that stand next to their owner in the start order
const SUMMONS = { ...Object.fromEntries(ANGELS.map(n => [n, 4])), Sorcerer: 2, Lich: 3, Azata: 0, Swarm: 0, Diviner: 0, Dragon: 4, Carrion: 3, Aeon: 4, Trickster: 4, DemonOracle: 4, AeonOracle: 4, AzataOracle: 0, DemonWizard: 4, DemonArcher: 4, LegendOracleSharpshooter: 3, LegendOraclePaladin: 3, LegendOracleRanger: 3, LegendOracleFighter: 3, LegendFlamewardenFighter: 3, LegendHuntsmasterFighter: 3, LegendHuntsmasterSaint: 3, LegendAxeSaint: 3, LegendAxeSohei: 3, LegendAxeFive: 3, DragonSaint: 0, DemonAxe: 0, AeonAxe: 0, AzataAxe: 0, AzataSongAxe: 0, AzataSongHand: 0, AzataSongVorpal: 0, TrickAxeInt: 0, TrickAxeDex: 0, DevilAxe: 0, DevilAeonAxe: 0, LegendRangerFighter: 3, LegendOracleSaint: 3, LegendMelee: 3, LegendArcher: 3, LegendSharpshooter: 3, LegendPriest: 3, LegendSorcerer: 3, LegendCleric: 3, Sharpshooter: 4 };
const CASTERS = ['Sorcerer', 'Lich', ...ANGELS.filter(n => n !== 'AngelPaladin'), 'Dragon', 'Carrion', 'Aeon', 'Diviner', 'DemonOracle', 'AeonOracle', 'AzataOracle', 'DemonWizard', 'LegendPriest', 'LegendSorcerer', 'LegendCleric', 'Sharpshooter'];
const ORACLES = ['DemonOracle', 'AeonOracle', 'AzataOracle', 'DemonWizard', 'LegendOracleSharpshooter', 'LegendOraclePaladin', 'LegendOracleRanger', 'LegendOracleFighter', 'LegendOracleSaint'];
const ARCHERS = ['DragonSaint', 'DemonAxe', 'AeonAxe', 'AzataAxe', 'AzataSongAxe', 'AzataSongHand', 'AzataSongVorpal', 'TrickAxeInt', 'TrickAxeDex', 'DevilAxe', 'DevilAeonAxe', 'DemonArcher', 'LegendArcher', 'LegendSharpshooter', 'LegendOracleSharpshooter', 'LegendOraclePaladin', 'LegendOracleRanger', 'LegendOracleFighter', 'LegendFlamewardenFighter', 'LegendHuntsmasterFighter', 'LegendHuntsmasterSaint', 'LegendAxeSaint', 'LegendAxeSohei', 'LegendAxeFive', 'LegendRangerFighter'];
const MELEE = ['DragonSaint', 'DemonAxe', 'AeonAxe', 'AzataAxe', 'AzataSongAxe', 'AzataSongHand', 'AzataSongVorpal', 'TrickAxeInt', 'TrickAxeDex', 'DevilAxe', 'DevilAeonAxe', 'Azata', 'Trickster', 'Swarm', 'DemonArcher', 'LegendOracleSharpshooter', 'LegendOraclePaladin', 'LegendOracleRanger', 'LegendOracleFighter', 'LegendFlamewardenFighter', 'LegendHuntsmasterFighter', 'LegendHuntsmasterSaint', 'LegendAxeSaint', 'LegendAxeSohei', 'LegendAxeFive', 'LegendRangerFighter', 'LegendOracleSaint', 'LegendMelee', 'LegendArcher', 'LegendSharpshooter']; // weapon attackers, against whom an Aeon casts his Edicts
const SWARMS = ['Swarm', 'Diviner'];
const LICHES = ['Sorcerer', 'Lich'];
// The chance that another Swarm body stands in an area as well, by radius in feet; 0 is a cone, 50 the aura of Swarm Feast (only counted between two Swarms).
// lost: swings lost to a caster who walks away. Bodies that keep their distance have to follow him, so they lose more of them.
const NEAR = {
  together: { 0: 0.5, 10: 0.5, 20: 0.8, 30: 0.9, 40: 0.95, 50: 1, lost: 0.12 },
  half: { 0: 0.1, 10: 0, 20: 0.2, 30: 0.4, 40: 0.5, 50: 0.7, lost: 0.25 },
  full: { 0: 0, 10: 0, 20: 0, 30: 0.2, 40: 0.4, 50: 0.4, lost: 0.35 },
}[STANCE];

// The chance that Domain of the Hungry Flesh trips (d20 + 46 against the target's combat maneuver defense, estimated)
const TRIPPED = { ...Object.fromEntries(ANGELS.map(n => [n, 0.6])), Dragon: 0.95, Aeon: 0.8, Trickster: 0.4 };

// Living Fortress, +5 full plate: 25% less damage of every kind, DR 10/— on top of other DR, heavy fortification. What it costs each wearer:
// ac: Dexterity counts for 1 point at most, no Canny Defense, full plate instead of Bracers of Armor or Archmage Armor. saves: the Haramaki of Divine Guidance goes.
// fails: 35% of the spells from an arcane class book are lost, slot and action included. Divine spells and those of a separate mythic book (Dragon, Aeon, Trickster) do not fail; neither does a breath.
const WEARING = { ...Object.fromEntries(ANGELS.filter(n => n !== 'AngelWizard').map(n => [n, { ac: -4 }])), Dragon: { ac: -7, fails: ['wizard', 'wizard-dc', 'sorcerer', 'deceiver-time', 'deceiver-mask', 'shadowcaster'].includes(DRAGON) }, Carrion: { ac: -14 }, Swarm: { ac: -16, saves: -4 }, Diviner: { saves: -4, fails: true }, Aeon: { ac: -7, fails: true }, Trickster: { ac: -14 }, Sorcerer: { ac: -7, fails: true }, Lich: { ac: -7, fails: true } };
// Killing Pace: 11 arrows in a full attack (Manyshot shoots 2 with the first roll). bonus: before Deadly Aim, which costs `aim` to hit and gives 3 times as much damage
const BOWS = {
  LegendOraclePaladin: { bonus: 56, arrows: [0, 0, 0, 0, 0, -5, -10, -15, -20, -25, -30], damage: 90, aim: 9 },
  // calculated from the measured one: DEX 44 instead of 29 is + 8; favored: against undead
  LegendOracleRanger: { bonus: 64, arrows: [0, 0, 0, 0, 0, -5, -10, -15, -20, -25, -30], damage: 90, aim: 9, favored: 10 },
  // base attack 40 instead of 35, DEX + 9 and size + 1 without Righteous Might, weapon training 4 + 2 (Gloves of Dueling), a scroll of Divine Power (+ 2) instead of the spell (+ 6); one arrow more
  // the Ranger's numbers without Favored Enemy; weapon training 4 + 2, Greater Weapon Focus, Grand Mutagen (DEX + 8, STR + 6, CON + 4); it ends with his first life (lost)
  LegendOracleFighter: { bonus: 75, arrows: [0, 0, 0, 0, 0, -5, -10, -15, -20, -25, -30], damage: 103, aim: 9, lost: 12 },
  // favored: undead; outsiders: the feature for Outsiders also counts for an Aasimar, which the Angel is. bane: Greater Bane, a swift action once; ghost: Ghost Blade, full damage to an incorporeal body without the ring
  LegendFlamewardenFighter: { bonus: 77, arrows: [0, 0, 0, 0, 0, -5, -10, -15, -20, -25, -30, -35], damage: 97, aim: 9, favored: 10, outsiders: 2, lost: 12, ring: true },
  LegendHuntsmasterFighter: { bonus: 75, arrows: [0, 0, 0, 0, 0, -5, -10, -15, -20, -25, -30], damage: 103, aim: 9, favored: 8, outsiders: 2, bane: true, ring: true },
  LegendHuntsmasterSaint: { bonus: 77, arrows: [0, 0, 0, 0, 0, -5, -10, -15, -20, -25, -30], damage: 99, aim: 9, favored: 8, outsiders: 2, ghost: true },
  // Axes: the last 3 throws are the second axe, with offDamage and no silence. One Legend uses Arcane Accuracy (in bonus) and takes Greater Bane only if he would hit without it, the other keeps Greater Bane on. Deadly Aim costs 8 and brings 16.
  LegendAxeSaint: { bonus: 71, arrows: [0, 0, 0, -5, -10, -15, -20, -25, 0, -5, -10], damage: 78, offDamage: 37, aim: 8, aimDamage: 16, aimAbove: 16, favored: 8, outsiders: 2, bane: 'spare', ghost: true, silence: 0.05 },
  LegendAxeSohei: { bonus: 67, arrows: [0, 0, 0, 0, 0, -5, -10, -15, -20, -25, -30, 0, -5, -10], damage: 62, offDamage: 40, aim: 8, aimDamage: 16, aimAbove: 16, favored: 8, outsiders: 2, bane: 'on', silence: 0.05 },
  // base attack 34, DEX 51, Weapon Training 3 + 2, Greater Weapon Focus, Arcane Accuracy 8; no favored enemy, no Greater Bane, so the swift action stays free for Arcane Accuracy
  DemonAxe: { bonus: 62, aa: 9, pool: 13, arrows: [0, 0, 0, 0, -5, -10, -15, 0, -5, -10], damage: 68, offDamage: 53, aim: 5, aimDamage: 10, aimAbove: 10, ghost: true, silence: 0.0975 },
  // twice: every attack roll is made twice (Aeon's Immunities, MR8). aa: Arcane Accuracy, a swift action every round. strip: AC a target loses when the first hit has dispelled its spells
  AzataAxe: { bonus: 64, aa: 6, pool: 10, arrows: [0, 0, 0, -5, -10, -15, 0, -5, -10], damage: 71, offDamage: 56, aim: 5, aimDamage: 10, aimAbove: 10, ghost: true, silence: 0.05 },
  AzataSongAxe: { bonus: 64, aa: 6, pool: 10, arrows: [0, 0, 0, -5, -10, -15, 0, -5, -10], damage: 65, offDamage: 50, aim: 5, aimDamage: 10, aimAbove: 10, ghost: true, silence: 0.05 },
  AzataSongHand: { bonus: 58, aa: 5, pool: 10, arrows: [0, 0, 0, -5, -10, -15], damage: 84, offDamage: 0, aim: 5, aimDamage: 0, aimAbove: 99, ghost: true, melee: true },
  AzataSongVorpal: { bonus: 64, aa: 6, pool: 10, arrows: [0, 0, 0, -5, -10, -15, 0, -5, -10, 0], damage: 70, offDamage: 60, aim: 5, aimDamage: 0, aimAbove: 99, ghost: true, melee: true },
  TrickAxeInt: { bonus: 52, aa: 12, pool: 14, arrows: [0, 0, 0, -5, -10, 0, -5, -10], damage: 62, offDamage: 45, undead: 1, aim: 5, aimDamage: 10, aimAbove: 10, ghost: true, silence: 0.05 },
  TrickAxeDex: { bonus: 58, aa: 6, pool: 10, arrows: [0, 0, 0, -5, -10, -15, 0, -5, -10], damage: 72, offDamage: 57, undead: 1, aim: 5, aimDamage: 10, aimAbove: 10, ghost: true, silence: 0.05 },
  DevilAxe: { bonus: 72, aa: 6, pool: 10, arrows: [0, 0, 0, -5, -10, -15, 0, -5, -10], damage: 82, offDamage: 67, undead: 1.45, aim: 5, aimDamage: 10, aimAbove: 10, ghost: true, silence: 0.05 },
  DevilAeonAxe: { bonus: 64, aa: 10, pool: 10, arrows: [0, 0, 0, -5, -10, -15, 0, -5, -10], damage: 85, offDamage: 60, baneHit: 3, baneDamage: 23, baneOff: 16, undead: 1.45, aim: 5, aimDamage: 10, aimAbove: 10, ghost: true, silence: 0.05 },
  AeonAxe: { bonus: 60, aa: 10, pool: 10, arrows: [0, 0, 0, -5, -10, -15, 0, -5, -10], damage: 100, offDamage: 65, baneHit: 4, baneDamage: 30, baneOff: 23, twice: true, strip: 25, aim: 5, aimDamage: 10, aimAbove: 10, ghost: true, silence: 0.05 },
  DragonSaint: { bonus: 69, arrows: [0, 0, 0, -5, -10, -15, -20, 0, -5, -10], damage: 91, offDamage: 49, aim: 7, aimDamage: 14, aimAbove: 14, ghost: true, silence: 0.05 },
  LegendAxeFive: { bonus: 82, arrows: [0, 0, 0, -5, -10, -15, -20, -25, -30, 0, -5, -10], damage: 87, offDamage: 39, aim: 8, aimDamage: 16, aimAbove: 16, ghost: true, silence: 0.05 },
  LegendRangerFighter: { bonus: 73, arrows: [0, 0, 0, 0, 0, -5, -10, -15, -20, -25, -30, -35], damage: 93, aim: 11, favored: 10 },
  DemonArcher: { bonus: 54, arrows: [0, 0, 0, 0, 0, 0, -5, -10, -15], damage: 105, aim: 6 }, // 20 levels, so fewer arrows; Demonic Rage, the Vrock, the Incubus and Pazuzu are in
};
const ARMORED_GUESTS = ['DragonSaint', 'DemonAxe', 'AeonAxe', 'AzataAxe', 'AzataSongAxe', 'AzataSongHand', 'AzataSongVorpal', 'TrickAxeInt', 'TrickAxeDex', 'DevilAxe', 'DevilAeonAxe', 'DemonOracle', 'AeonOracle', 'DemonArcher', 'LegendOracleSharpshooter', 'LegendOraclePaladin', 'LegendOracleRanger', 'LegendOracleFighter', 'LegendFlamewardenFighter', 'LegendHuntsmasterFighter', 'LegendHuntsmasterSaint', 'LegendAxeSaint', 'LegendAxeFive', 'LegendRangerFighter', 'LegendOracleSaint', 'LegendMelee', 'LegendArcher', 'LegendSharpshooter', 'LegendPriest', 'LegendCleric', 'Sharpshooter']; // their AC already counts it
let NOW = 0;
// Most Trusted Follower of a Magic Deceiver: 1 spell every 6 seconds from an enemy within 30 feet is lost
const countered = b => { const m = b.side && b.side.foe && b.side.foe.main; if (!m || !m.counter || m.dead || m.away || NOW < m.start || (m.counterAt || 0) > NOW) return false;
  if (CHECK.has('bait') && b.mode !== 'swift' && !(b.mode === 'standard' && !(b.rods > 0))) return false;
  m.counterAt = NOW + 6; return true; };
const fizzles = b => (b.fails && rnd() < 0.35) || countered(b);

// ---------- life, damage and saves ----------
const guarded = (u, t) => (u.lastStand === 'active' || u.away) && u.guardEnds > t;

function save(u, kind, dc, t) {
  if (u.trickFate > t) return true;
  const bonus = u.sv[kind] + (u.stormBlessing > t ? 10 : 0);
  const once = () => { const r = d20(); return r === 20 || (r !== 1 && r + bonus >= dc); };
  return u.rollTwice || (kind === 'R' && u.rollReflexTwice) || (kind === 'W' && u.rollWillTwice) ? once() || once() : once();
}

// Death. The Enlightened Philosopher comes back once with all HP and without her spell effects: 1 round dead, 1 more round untargetable and unable to act
function die(u, t) {
  // A clone raises the dead main body: its standard action, at once with the rules of Wrath Tactics (0 to 0.5 seconds in the game), as soon as somebody has it. It has to be over 3 seconds after the enemy's end, or the game ends the combat first.
  if (u.main && SWARMS.includes(u.build) && !u.rebirth && !CHECK.has('no-raise') && !CHECK.has('clones-count') && (u.scrolls ??= 20) > 0) {
    const reader = u.side.bodies.filter(b => b !== u && !b.dead && !b.pet && !(b.inPit > t)).sort((p, q) => (p.standard || 0) - (q.standard || 0))[0];
    if (reader) {
      const at = Math.max(t + 0.3, reader.standard || 0) + 0.5 + (CHECK.has('late-raise') ? 4 : 0);
      if (at - t <= 12) {
        reader.standard = at + 4; if (reader.queue) reader.queue.length = 0; u.scrolls--; u.raise = { at, reader, from: t };
        Object.assign(u, { away: true, guardEnds: at + 6, hp: 1, temp: 0, cast: 0, noNegative: false, displaced: false, images: 0 }); if (u.queue) u.queue.length = 0;
        return;
      }
    }
  }
  if (!u.rebirth) { u.dead = true; return; }
  // Oracle or Flamewarden: every buff is gone, so is the cooldown of Dragon Pride, because no buff can be put on a dead character
  if (u.build === 'Dragon') { Object.assign(u, { rebirth: false, away: true, guardEnds: t + 12, hp: 1, temp: 0, cast: 0, pride: 0, prideAt: 0, stormBlessing: 0, might: 0, images: 0, burning: 0, ac: u.ac - (u.bow ? 13 : 9), echo: false, second: true }); for (const k in u.sv) u.sv[k] -= u.buffSaves || 0; return; }
  Object.assign(u, { rebirth: false, away: true, guardEnds: t + 12, hp: 1, temp: 0, cast: 0, phoenix: false, incorporeal: false, displaced: false });
  for (const s in u.sv) u.sv[s] -= 11; // Bestow Grace of the Champion
  // A Legend loses his spell and potion effects as well; a quarter of the damage is an estimate
  if (u.oracle && !CHECK.has('keeps-buffs')) { Object.assign(u, { images: 0, trueSeeing: !!u.sees, noNegative: false, evasion: false, ac: u.ac - 14 }); u.side.power *= 0.75; }
}

// Last Stand, Phoenix Gift and the phylactery react to the same damage in the order in which they were switched on (seen in game).
// The phylactery and a Phoenix Gift that was up when the save was loaded come before Last Stand: they restore a full life at the first hit that would kill.
// If Last Stand has begun before that, because less than 5% of the HP were left, they go off during it. A Phoenix Gift that is cast during Last Stand waits for its end.
const STANDS = {}; // when each side's Last Stand begins, for the check last-stand
function lastStand(u, t) { (STANDS[u.build] ||= []).push(t); Object.assign(u, { lastStand: 'active', guardEnds: t + 12, early: u.phoenix }); }
const FIRST_PHOENIX = !CHECK.has('no-reload'), FIRST_PHYLACTERY = !CHECK.has('late-phylactery');
function refill(u, t, phoenixCounts) {
  if (u.phylactery && FIRST_PHYLACTERY) { u.phylactery = false; u.hp = u.max; return true; }
  if (u.phoenix && phoenixCounts) { phoenix(u, t); return true; }
  return false;
}

// Full HP, and 1d6 fire damage per caster level (holy with the Sword of Heaven) to every enemy within 20 feet: melee attackers and pets, not a caster at a distance
function phoenix(u, t) {
  u.phoenix = u.early = false; u.hp = u.max;
  for (const x of u.side.foe.bodies) {
    if (x.dead || (x.main && (CASTERS.includes(x.build) || ARCHERS.includes(x.build))) || (SWARMS.includes(x.build) && rnd() > NEAR[20])) continue;
    hurt(x, 3.5 * (u.kills ? 30 : 20) * (x.undead ? 1.5 : 1), { type: 'holy', area: true }, t);
  }
}

function settle(u, t) {
  if (u.dead) return;
  if (u.away) { if (t < u.guardEnds) return; u.away = false; u.hp = u.half ? u.max / 2 : u.max; if (CHECK.has('silence-ends')) u.silenced = 0; return; } // the silence is a buff that stays on the dead and runs on
  if (u.lastStand === 'ready' && u.hp <= 0 && refill(u, t, FIRST_PHOENIX)) return;
  if (u.lastStand === 'ready' && u.hp < 0.05 * u.max) { lastStand(u, t); u.hp = Math.max(u.hp, 1); return; }
  if (u.lastStand === 'active') {
    if (t < u.guardEnds) { if (u.hp <= 0 && !refill(u, t, u.early)) u.hp = 1; return; }
    u.lastStand = 'used';
  }
  if (u.hp <= 0 && u.phoenix) { phoenix(u, t); return; }
  const sings = u.regeneration && u.songEnds > t;
  if (sings && !(u.suppressed > t)) return;
  if (u.hp <= 0 && u.phylactery) { u.phylactery = false; u.hp = u.max; return; }
  if (u.hp <= (u.regeneration ? -44 : 0)) die(u, t);
}

// A kill effect: uses up Last Stand first (1 HP and its 12 s), then kills through regeneration, Phoenix Gift and the phylactery, because no damage is dealt
function kill(u, t) {
  settle(u, t);
  if (u.dead || guarded(u, t)) return;
  if (u.lastStand === 'ready') { lastStand(u, t); u.hp = 1; return; }
  if (u.phylactery && !FIRST_PHYLACTERY) { u.phylactery = false; u.hp = u.max; return; }
  die(u, t);
}

const ORDINARY = new Set(['fire', 'ascendant', 'acid', 'cold', 'electricity', 'sonic']); // ascendant: fire that burns through immunity and resistance

function hurt(u, amount, how, t) {
  if (u.dead || u.away || amount <= 0 || u.inPit > t) return 0;
  if (how.living && u.undead) return 0;
  if (how.type === 'physical') {
    if (u.edict > t || (how.weapon && u.swarm && !how.clasp)) return 0;
    if (u.incorporeal) { if (!how.weapon || how.summon) return 0; amount /= 2; }
    if (how.weapon && u.halfWeapon) amount /= 2;
    amount -= how.ignoresDR ? 0 : how.weapon ? u.drW || 0 : u.drO || 0;
  }
  if (how.type === 'acid' && u.noAcid) return 0;
  if (how.type === 'electricity' && u.noElectricity) return 0;
  if ((how.type === 'negative' && u.noNegative) || (how.type === 'fire' && u.noFire)) return 0;
  if (u.incorporeal && ORDINARY.has(how.type)) amount /= 2; // holy, unholy, divine and force damage count in full
  if (u.resist) amount -= u.resist[how.type] || 0;
  if (how.area) amount *= u.areaTaken || 1;
  const armored = u.fortress ? 0.25 : 0; // the game adds the percentages up, then takes damage reduction off
  if (u.pride > 0) { amount *= CHECK.has('armor-multiplies') ? 0.5 * (1 - armored) : 0.5 - armored; if (!--u.pride) u.prideAt = t + 60; } else amount *= 1 - armored;
  if (u.fortress && how.type === 'physical' && !how.ignoresDR) amount -= 10;
  if (amount < 1) return 0;
  if (how.lawful && u.regeneration) u.suppressed = t + 9;
  const dealt = amount;
  if (u.cast && u.concentration && d20() + u.concentration[0] < 10 + u.concentration[1] + Math.floor(dealt / 2)) { u.cast = 0; u.lost = true; } // concentration check
  if (u.temp > 0) { const absorbed = Math.min(u.temp, amount); u.temp -= absorbed; amount -= absorbed; }
  u.hp -= amount;
  settle(u, t);
  return dealt;
}

// The full buff set of 2026-12-27 on top of the numbers above, as measured in the game (duel-buffs.md): HP, temporary HP, AC, saves, damage of a hit, hit bonus. no-full-buffs leaves it out
const FULL = !CHECK.has('no-full-buffs'), GAIN = {
  Angel: { hp: 40, temp: 11, ac: 6, F: 2, R: 2, W: 0 }, Dragon: { hp: 0, temp: 29, ac: 5, F: 0, R: 0, W: 0, damage: 5 }, DevilAxe: { hp: 20, temp: 8, ac: 8, F: 3, R: 3, W: 1, damage: 8, bonus: 1 },
  Legend: { hp: 80, temp: 20, ac: 11, F: 2, R: 3, W: 0, damage: 7, bonus: 1 }, any: { hp: 40, temp: 15, ac: 9, F: 2, R: 3, W: 0, damage: 7, bonus: 1 }, Swarm: { hp: 0, temp: 0, ac: 4, F: 0, R: 0, W: 0 },
};
const gain = build => FULL ? GAIN[build === 'Diviner' ? 'Swarm' : ANGELS.includes(build) ? 'Angel' : build] || GAIN[/^Legend/.test(build) ? 'Legend' : 'any'] : { damage: 0, bonus: 0 };
function buffed(u) { // undead cannot use Legendary Proportions, and the Lich always had Fiery Body
  if (!FULL || u.undead) return;
  const g = gain(u.build), fiveBuilt = u.build === 'Swarm' && NEW;
  u.hp += g.hp; u.temp = (u.temp || 0) + g.temp; u.ac += g.ac; for (const k of 'FRW') u.sv[k] += g[k];
  Object.assign(u, { noCritical: true, noFire: true, noElectricity: true, noStun: true });
  if (g.hp || fiveBuilt) u.drO = Math.max(u.drO || 0, 10); // DR 10/adamantine: a +5 weapon goes through it
}

// ---------- one duel ----------
function side(build) {
  const main = { build, main: true, ...(MAIN[build] || OTHER_ANGELS[build] || GUESTS[build])() };
  if (ANGELS.includes(build)) { if (CHECK.has('no-phoenix')) Object.assign(main, { phoenix: false, renewals: 0 }); if (CHECK.has('no-robe')) main.robe = 0; }
  if (build === 'Angel' && CHECK.has('wind-breath')) Object.assign(main, { init: main.init + 4, wordDC: main.wordDC - 3, ac: main.ac - 7 });
  if (GUESTS[build]) { main.hp *= MORE_HP; main.fortress = ARMORED_GUESTS.includes(build) && !ARMOR.has('none') && !(build === 'AzataSongHand' && !CHECK.has('azata-plate')); if (/^AzataSong/.test(build) && CHECK.has('azata-robe')) { main.regeneration = false; main.fortress = false; main.ac = 62; main.fog = 0.5; main.rollTwice = true; main.init = 45 + d20(); main.hp = 400; main.max = main.hp; } if (build === 'AzataSongHand' && CHECK.has('azata-plate')) main.regeneration = false; }
  if (CHECK.has('favored-class') && !['Swarm', 'Diviner'].includes(build)) main.hp += 20;
  if (ARMOR.has(OTHER_ANGELS[build] ? 'Angel' : build) && WEARING[build]) {
    const { ac = 0, saves = 0, fails = false } = WEARING[build];
    if (!main.bare) Object.assign(main, { fortress: true, fails, ac: main.ac + ac });
    for (const s in main.sv) main.sv[s] += saves;
  }
  const bodies = [main];
  if (build === 'Swarm' && NEW) { Object.assign(main, { init: DESIGN[4] + d20(), attacks: DESIGN[0], damage: DESIGN[2], ghost: DESIGN[6], hp: DESIGN[7] + 15 }); if (DESIGN[11]) main.evil = false; if (DESIGN[9]) for (const k of 'FRW') main.sv[k] += DESIGN[9]; if (DESIGN[10]) { main.evasion = true; main.improved = DESIGN[10] > 1; } for (let i = 0; i < 5; i++) bodies.push({ build, init: DESIGN[5] + d20(), hp: DESIGN[7], heal: 20, swarm: true, evil: !DESIGN[11], areaTaken: 1.5, noNegative: main.noNegative, sv: { F: 38 + (DESIGN[9] || 0), R: 36 + (DESIGN[9] || 0), W: 30 + (DESIGN[9] || 0) }, evasion: DESIGN[10] ? true : i === 0, improved: DESIGN[10] > 1, attacks: DESIGN[1], damage: DESIGN[3], ghost: DESIGN[6], stuns: i < (DESIGN[12] || 2) ? DESIGN[8] : 0, ac: 52, trueSeeing: true }); }
  else if (build === 'Swarm') {
    for (const [init, attacks, damage, F, R, W, evasion, ac, noFire] of CLONES) bodies.push({ build, init, hp: CHECK.has('small-kit') ? 368 : 415, heal: 20, swarm: true, evil: true, areaTaken: 1.5, noNegative: main.noNegative, sv: { F, R, W }, evasion, attacks, damage, ac, noFire, trueSeeing: true });
  }
  if (build === 'Diviner') for (const row of DIVINERS.slice(1)) bodies.push({ build, ...diviner(row) });
  if (PET[build] && !CHECK.has('no-pet')) bodies.push({ build, pet: true, ...PETS[PET[build]]() });
  bodies.filter(b => !b.pet).forEach(buffed);
  for (const b of bodies) {
    b.hp0 = b.hp; b.hp *= spread(); b.max = b.hp; b.ac += Math.round(between(-3, 3));
    Object.assign(b, { lastStand: b.pet ? 'none' : 'ready', queue: [], round: 0, tick: 0, inPit: 0, edict: 0, trickFate: b.trickFate || 0, suppressed: 0, silenced: 0 });
  }
  for (const s in main.sv) main.sv[s] += Math.round(between(-3, 3));
  return { build, main, bodies, power: spread() * (GUESTS[build] ? MORE : 1), kiting: rnd() * (main.fortress ? 2 / 3 : 1) }; // heavy armor: speed 20 instead of 30
}

const down = s => {
  if (CHECK.has('clones-count')) return s.bodies.every(b => b.dead);
  const m = s.main;
  if (m.raise) { if (NOW >= m.raise.at) m.raise = null; else if (m.raise.reader.dead) { m.raise = null; m.away = false; m.dead = true; } } // whoever read the scroll has died; no second attempt is counted
  return m.dead;
};

function duel(first, second) {
  const X = side(first), Y = side(second), order = [];
  for (const [me, foe] of [[X, Y], [Y, X]]) {
    me.foe = foe;
    for (const b of me.bodies) { b.side = me; order.push([b.init + rnd() * 0.5, b]); }
    for (let i = 0; i < SUMMONS[me.build]; i++) order.push([me.main.init + between(-0.5, 0.5), null, me]);
    // Magic Nullification: immune to spells, but its own spell buffs (True Seeing, Death Ward) are gone
    if (me.build === 'Swarm' && !CHECK.has('no-nullification') && (ANGELS.includes(foe.build) || (CHECK.has('nullification') && CASTERS.includes(foe.build)))) for (const b of me.bodies) Object.assign(b, { nullified: true, trueSeeing: false, images: 0, noNegative: false });
  }
  for (const me of [X, Y]) if (GUESTS[me.build] && me.main.robe && !CHECK.has('no-robe-suit') && (me.foe.main.bow || ['Swarm', 'Azata', 'Trickster'].includes(me.foe.build))) { me.main.ac += me.main.robe - (me.main.plate || 52); me.main.fortress = false; } // he changes his clothes before the fight
  for (const me of [X, Y]) if (me.main.shadow && !ANGELS.includes(me.foe.build) && !CHECK.has('no-form')) { const m = me.main, more = 535 / m.hp0; m.hp *= more; m.max = m.hp; Object.assign(m, { noCritical: true, incorporeal: true, formEnds: 9999, fortress: false, fails: false, ac: m.ac + 7, potions: 0 }); }
  for (const me of [X, Y]) if (['Carrion', 'LegendPriest', 'LegendSorcerer'].includes(me.build) && LICHES.includes(me.foe.build) && !CHECK.has('no-form')) Object.assign(me.main, { undead: true, noCritical: true, areaTaken: 1.5, halfWeapon: true, fortress: false, potions: 0 });
  for (const me of [X, Y]) {
    const m = me.main;
    // The inputs count the armor class of an Angel without the Sacred +2 of Eaglesoul and the Dodge +3 of her Wings (an evil one goes without Eaglesoul). Against evil the halo adds 6 on AC and saves
    if (ANGELS.includes(me.build)) { const evil = me.foe.main.evil ? 6 : 0; m.ac += (m.evil ? 1 : 3) + evil; for (const s in m.sv) m.sv[s] += evil; }
    // Carrion Form of an undead Angel: undead and a swarm. Armor, weapon and staff do nothing in it; Sun Form goes on. HP from Charisma instead of Constitution
    if (m.carrion && LICHES.includes(me.foe.build) && !CHECK.has('no-form')) { const more = (m.build === 'AngelUndeadOracle' ? 434 : 310) / m.hp0; m.hp *= more; m.max = m.hp; Object.assign(m, { undead: true, noCritical: true, areaTaken: 1.5, halfWeapon: true, fortress: false, potions: 0, carrionEnds: 112, formEnds: 130 }); }
    if (m.nightFlash && me.foe.build === 'Lich') { m.init += 5; m.changes = true; for (const o of order) if (o[1] === m || (!o[1] && o[2] === me)) o[0] += 5; }
  }
  // Start delay by place in the order: 1 + 5k / (N - 1) seconds
  order.sort((p, q) => q[0] - p[0]).forEach(([, b], k) => { if (b) { const s = 1 + 5 * k / (order.length - 1); Object.assign(b, { start: s, standard: s, swift: s, free: s, move: s }); } });
  const units = [...X.bodies, ...Y.bodies], supernovas = [], domains = [];
  let t = 0;

  // Target: the main character if it can be hurt, otherwise the weakest open body, otherwise the one whose Last Stand ends first
  const focus = foe => {
    const alive = foe.bodies.filter(b => !b.dead);
    if (!alive.length) return foe.main;
    // The Azata has to silence the lawful bow first; the others may
    const pet = alive.find(b => b.pet), hunter = foe.foe.build;
    if (pet && ((hunter === 'Azata' && pet.lawful) || (CHECK.has('pet-first') && ['Azata', 'Trickster', 'Swarm'].includes(hunter)))) return pet;
    const open = alive.filter(b => !guarded(b, t));
    if (open.length) return open.sort((p, q) => (q.main ? 1 : 0) - (p.main ? 1 : 0) || p.hp - q.hp)[0];
    return alive.sort((p, q) => p.guardEnds - q.guardEnds)[0];
  };
  const isOpen = u => !u.dead && !guarded(u, t);
  const allGuarded = (foe, seconds) => foe.bodies.every(b => b.dead || (guarded(b, t) && b.guardEnds - t > seconds));
  // An ordinary full attack of a pet at the enemy main character
  const petAct = b => {
    const foe = b.side.foe, x = foe.main.dead ? focus(foe) : foe.main;
    if (b.shots === undefined) b.shots = [];
    if (t >= b.standard && t >= b.start + b.reach) { b.standard = t + 6; b.hits.forEach((bonus, i) => b.shots.push([t + i * 6 / b.hits.length, bonus])); }
    while (b.shots.length && b.shots[0][0] <= t) {
      const bonus = b.shots.shift()[1], r = d20();
      if (x.dead || x.inPit > t) continue;
      if (x.images > 0 && !b.trueSeeing && rnd() < x.images / (x.images + 1)) { x.images--; continue; }
      if (x.displaced && !b.trueSeeing && rnd() < 0.5) continue;
      if (x.fog && rnd() < x.fog) continue;
      if (r === 20 || (r !== 1 && r + bonus >= x.ac)) hurt(x, b.damage * b.side.power * between(0.8, 1.2), { type: 'physical', weapon: true, lawful: b.lawful }, t);
    }
  };
  // Against the Azata's song a caster finishes with True Strike (free) and 1 shot from a lawful crossbow in the second weapon set
  const finishing = x => LAWFUL && x.regeneration && !x.dead && x.hp <= -44 && !guarded(x, t);
  const finish = (b, x) => {
    if (b.shot && t >= b.shot) { b.shot = 0; if (rnd() < 0.9) hurt(x, 15, { type: 'physical', weapon: true, lawful: true }, t); }
    if (finishing(x) && t >= b.standard && t >= b.free && !b.cast && !(b.silenced > t)) { b.standard = t + 6; b.free = t + 6; b.shot = t + 1.5; }
  };
  const drink = b => { if (b.potions > 0 && t >= b.move && b.hp < b.max - 100) { b.potions--; b.move = t + 3; b.hp = Math.min(b.max, b.hp + 110); } }; // Potion of Heal, a move action

  const trippable = u => CHECK.has('no-boots') && !u.swarm && u.build !== 'Azata';
  const knockDown = (u, seconds) => { if (trippable(u) && !u.dead && !u.away) { u.prone = Math.max(u.prone || 0, t + seconds); u.cast = 0; u.queue.length = 0; } };

  // Returns the damage dealt to the last target
  function area(me, full, half, kind, dc, type, radius, { boost = 1, breath = false, gm = false, living = false, wave = false } = {}) {
    let last = 0;
    const target = focus(me.foe), alive = me.foe.bodies.filter(b => !b.dead);
    // Deadly Magic is a toggle and a new roll replaces the running silence: on for this cast if at least half of the enemies have less than 2 rounds of it left
    const deadly = me.main.deadlyUntil > t && (alive.some(b => b.nullified) || 2 * alive.filter(b => b.silenced < t + 12).length >= alive.length);
    for (const b of me.foe.bodies) {
      if (b.dead || (b !== target && rnd() > (b.pet || target.pet ? 0.3 : NEAR[radius]))) continue;
      if (deadly && !b.away) b.silenced = CHECK.has('silent-forever') && b.build === 'Dragon' ? 9999 : t + 6 * d3();
      if (b.nullified && !breath && !(gm && !CHECK.has('rods-blocked')) && !deadly) continue;
      const saved = kind && save(b, kind, dc, t) && (!me.main.cursed || save(b, kind, dc, t));
      let damage = saved ? (b.evasion && kind === 'R' ? 0 : half) : b.improved && kind === 'R' ? half : full;
      if (wave) knockDown(b, 6);
      if (breath && !saved) b.burning = t + 6; // Scorching Breath. Holy like everything else under Perfect Mind, so an immunity to fire does not stop it
      if (breath && b.undead && damage > 0) damage *= save(b, 'F', dc, t) ? 1.5 : 2; // Disrupting Breath
      last = hurt(b, damage * me.power * between(0.95, 1.05) * boost, { type, area: true, living }, t) || last;
    }
    return last;
  }

  function strike(b, number) {
    const me = b.side, foe = me.foe, target = focus(foe);
    if (target.inPit > t || target.dead) return;
    if (!ARCHERS.includes(me.build) && !b.bow && CASTERS.includes(foe.build) && rnd() < (me.build === 'Swarm' ? NEAR.lost : 0.35) * foe.kiting) return; // swings lost to a caster that walks away
    if (target.images > 0 && !b.trueSeeing && rnd() < target.images / (target.images + 1)) { target.images--; return; }
    if (target.displaced && !b.trueSeeing && rnd() < 0.5) return;
    if (target.fog && rnd() < target.fog) return;
    const bracers = me.build === 'Azata' || me.build === 'Trickster' || (me.build === 'Swarm' && b.main); // Bracers of Slaughter
    const ramp = Math.min(10, 2 * b.round); // Unrelenting Assault
    let hit, silences = false, damage, force = 0, type = 'physical', lawful = false, critChance, critTimes;
    if (me.build === 'Azata') {
      const smite = !lawfulGood(foe) && smitable(target), bonus = (smite ? [54, 54, 54, 49, 44, 39] : [43, 43, 43, 38, 33, 28])[number - 1];
      const r = d20(), ac = SWARMS.includes(foe.build) && !target.main ? target.ac - 8 : target.ac; // Brilliant Energy against clones
      hit = r === 20 || (r !== 1 && r + bonus >= ac);
      damage = (smite ? 90 : 67) + ramp; type = b.joyOfLife > t ? 'holy' : 'physical'; critChance = 0.2; critTimes = 2;
    } else if (b.weapon) {
      const smite = !lawfulGood(foe) && foe.main.evil && smitable(target), bow = b.weapon === 'bow', off = [0, 0, 0, 0, ...(bow ? [0] : []), 5, 10, 15][number - 1];
      const r = d20(), marked = target.ac - 6; // the aura of the halo and Guide the Faithful
      hit = r === 20 || (r !== 1 && r + (bow ? (smite ? 52 : 46) : smite ? 54 : 43) - off >= marked);
      damage = ((bow ? (smite ? 41 : 24) : smite ? 90 : 67) + ramp) * (target.undead ? 1.5 : 1); type = 'holy'; critChance = 0.2; critTimes = 2; lawful = LAWFUL;
    } else if (b.bow) {
      // the Gold Dragon with a bow. echo: a scroll of Echolocation, without it Winds of Vengeance stops half of the arrows
      if (!b.echo && rnd() < 0.5) return;
      const storm = b.stormBlessing > t ? 10 : 0, margin = b.bow.bonus + storm - (b.second ? 11 : 0) - target.ac, aim = margin > 5, r = d20();
      hit = r === 20 || (r !== 1 && r + margin + b.bow.arrows[number - 1] - (aim ? 7 : 0) >= 0);
      if (hit && target.swarm && !target.main && rnd() < 0.5) hit = false;
      damage = (b.bow.damage + (gain(me.build).damage || 0) + storm - (b.second ? 6 : 0) + (aim ? 21 : 0)) * (b.might > t ? 1.5 : 1) * (target.incorporeal ? 0.68 : 1); type = 'holy'; critChance = 0.1; critTimes = 3; lawful = LAWFUL;
    } else if (BOWS[me.build]) {
      // Attack bonus and damage read in game. Deadly Aim is off while too many arrows would miss (a rule of Wrath Tactics does the same). Against an incorporeal target 2 thirds of the damage are left.
      const more = gain(me.build), bow = { ...BOWS[me.build], bonus: BOWS[me.build].bonus + (more.bonus || 0), damage: BOWS[me.build].damage + (more.damage || 0), offDamage: (BOWS[me.build].offDamage || 0) + (more.damage || 0) }, favored = target.undead ? bow.favored || 0 : /^Angel/.test((target.side || {}).build || '') ? bow.outsiders || 0 : 0, margin = bow.bonus + (bow.aa && b.aaUntil > t ? bow.aa : 0) + favored - (me.main.oracle && !me.main.rebirth ? bow.lost || 8 : 0) + (b.baneOfSpirit > t ? 2 : 0) + (b.baneOn ? (bow.baneHit || 2) - (bow.baneOff && number > bow.arrows.length - 3 ? 2 : 0) : 0) + (target.stripped || 0) + (b.build === 'DragonSaint' && b.stormBlessing > t ? 10 : 0) - (b.dimension ? Math.min(target.ac, target.ac > 60 ? 45 : 35) : target.ac), aim = margin > (bow.aimAbove || 5), off = bow.offDamage && number > bow.arrows.length - 3, r = bow.twice ? Math.max(d20(), d20()) : d20();
      hit = r === 20 || (r !== 1 && r + margin + bow.arrows[number - 1] - (aim ? bow.aim : 0) >= 0);
      if (b.trickFate > t) hit = true;
      if (hit && target.swarm && !target.main && rnd() < 0.5) hit = false;
      damage = (bow.undead && target.undead ? bow.undead : 1) * (off ? bow.offDamage + (b.baneOn ? bow.baneOff || 0 : 0) : bow.damage + (b.baneOn ? bow.baneDamage || 16 : 0)) + favored + (aim ? bow.aimDamage || 3 * bow.aim : 0); critChance = b.trickFate > t ? 1 : 0.1; critTimes = me.build === 'TrickAxeInt' ? 3 : bow.silence ? 2 : 3; lawful = LAWFUL;
      if (b.joyOfLife > t) type = 'holy';
      if (b.build === 'DragonSaint') { if (b.stormBlessing > t) damage += 10; if (b.might > t) damage *= 1.5; }
      silences = !!bow.silence && !off && rnd() < bow.silence * (target.rollTwice ? 0.06 : 1);
      if (hit && bow.strip && b.baneOn && !target.stripped && rnd() < 0.8) target.stripped = bow.strip;
      if (target.incorporeal) { if (!(b.baneOfSpirit > t || bow.ghost)) damage *= 0.68; type = 'holy'; }
    } else if (GUESTS[me.build]) {
      const smite = !lawfulGood(foe) && (!me.main.oracle || me.main.smites) && smitable(target);
      hit = rnd() < (target.swarm && ARCHERS.includes(me.build) ? 0.47 : 0.93); // Swarm That Walks: half of the shots miss
      damage = (me.build === 'LegendPriest' ? 75 : smite ? 100 : 78) + ramp; critChance = 0.3; critTimes = 2.5; lawful = LAWFUL;
      if (target.incorporeal) type = 'holy'; // ghost touch: full damage
    } else if (me.build === 'Trickster') {
      const fate = b.trickFate > t;
      hit = fate || rnd() < (SWARMS.includes(target.build) && !target.main ? 0.35 : 0.8);
      damage = 90; force = 7; critChance = fate ? 1 : 0.25; critTimes = 8; lawful = LAWFUL;
      if (target.incorporeal) type = 'holy'; // ghost touch: full damage
    } else {
      hit = rnd() < 0.95;
      damage = b.damage + ramp; force = NEW ? (b.main ? 0 : 0) : 7; critChance = NEW ? 0.3 : 0.13; critTimes = NEW ? 3 : 7; if (b.ghost && target.incorporeal && rnd() < b.ghost) type = 'holy'; if (b.stuns && !target.noStun && ANGELS.includes(foe.build) && rnd() < b.stuns) { target.stunned = t + 6; } lawful = LAWFUL && b === me.bodies[1];
    }
    if (b.baneOfSpirit > t) type = 'force';
    if (!hit) return;
    if (target.undead && DISRUPT[me.build] > me.bodies.indexOf(b) && rnd() < 0.05 * (target.rollTwice ? 0.06 : 1)) { target.disrupted = t; die(target, t); return; }
    if (silences) { const x = target.side.main || target; x.silenced = Math.max(x.silenced || 0, t + 6 * (1 + Math.floor(rnd() * 4))); } // a natural 1 against Fortitude DC 14: no casting for 1d4 rounds
    damage *= me.power * between(0.9, 1.1);
    const noCritical = target.noCritical || (target.incorporeal && type === 'physical');
    if (!noCritical && rnd() < critChance * (1 - (target.fortification || 0))) damage *= critTimes;
    if (bracers) force += between(10, 23);
    if (me.build === HEAVY) { damage *= +TIMES; force *= +TIMES; }
    hurt(target, damage, { type, weapon: true, lawful, ignoresDR: bracers, clasp: CHECK.has('clasp') && me.build === 'Swarm' }, t);
    if (force) hurt(target, force, { type: 'force', weapon: true }, t);
  }
  const fullAttack = (b, attacks) => { b.standard = t + 6; for (let i = 1; i <= attacks; i++) b.queue.push([t + i * 6 / attacks, i]); b.round++; };

  // ---------- what each build orders ----------
  const renew = foe => option('silence', ANGELS.includes(foe.build) ? 12 : 1); // an early renewal closes the gaps in which an Angel could cast
  function lich(b) {
    const me = b.side, foe = me.foe, x = focus(foe), left = guarded(b, t) ? b.guardEnds - t : 0, canRestore = !CHECK.has('no-restore');
    const dice = b.cl * 3.5, most = b.cl * 6, bolster = 2 * b.cl;
    // Deadly Magic: 1 round at a time, renewed when the silence runs out
    const silence = () => {
      const wanted = ['Dragon', 'Carrion'].includes(foe.build) ? true : [...ANGELS, 'Aeon', 'Trickster', ...ORACLES, 'LegendPriest', 'LegendSorcerer', 'LegendCleric', 'Sharpshooter', ...LICHES].includes(foe.build) ? foe.main.silenced <= t + renew(foe) : foe.build === 'Azata' ? t > 30 && x.silenced <= t + 1 : foe.build === 'Diviner' ? foe.bodies.some(u => !u.dead && !(u.silenced > t + 1)) : x.nullified;
      if (b.deadly > 0 && !(b.deadlyUntil > t) && wanted) { b.deadly--; b.deadlyUntil = t + 6; }
    };
    // Feast of Blood: the strongest version this action allows. A spontaneous caster gets metamagic only into free and quickened casts.
    const strip = x.pride > 0 && !x.dead && !isOpen(x); // Dragon Pride: use up its charges while his Last Stand runs
    // Against the undead: Tsunami or Explosive Runes, whichever should deal more to this target. Metamagic as for the Feasts; the rod maximizes and empowers
    const wave = mode => {
      const metamagic = mode !== 'standard' || !b.spontaneous, gm = mode !== 'swift' && b.gm > 0, taken = x.areaTaken || 1;
      const tsunami = gm ? (metamagic ? 288 : 216) : metamagic ? 132 : 84, rune = gm ? (metamagic ? 72 : 54) : metamagic ? 49 : 21;
      const slot = b.spontaneous ? (mode === 'free' && HEIGHTEN ? ['s10', 's9'] : ['s9']).find(k => b[k] > 0) : b.waves > 0 && 'waves', fails = Math.min(0.95, Math.max(0.05, (b.waveDC - 1 - x.sv.F) / 20));
      const water = slot && !x.incorporeal ? Math.max(0, tsunami * (0.5 + fails / 2) - (x.drO || 0)) : 0;
      if (!water && b.runes <= 0) return false;
      if (gm) b.gm--;
      if (fizzles(b)) { if (water) b[slot]--; else b.runes--; return true; }
      silence();
      if (water && (water >= rune * RUNES || b.runes <= 0)) { b[slot]--; area(me, tsunami, tsunami / 2, 'F', b.waveDC, 'physical', 30, { gm, wave: true }); }
      else { b.runes--; if (rnd() < RUNES) area(me, rune, rune, null, 0, 'force', 10, { gm }); }
      return true;
    };
    const feast = mode => {
      b.mode = mode;
      if (foe.main.undead || b.build === 'LegendSorcerer') return wave(mode);
      const metamagic = !PLAIN && (mode !== 'standard' || !b.spontaneous);
      const gm = mode !== 'swift' && b.gm > 0 && !strip && (x.nullified || x.hp + (x.temp || 0) > bolster);
      const spend = levels => { const s = levels.find(k => b[k] > 0); if (s) b[s]--; return s; };
      let damage;
      if (gm && spend(b.spontaneous && mode === 'standard' ? ['s7'] : ['s7', 's8'])) damage = 1.5 * (metamagic ? most + bolster : most);
      else if (!strip && metamagic && spend(b.spontaneous && !HEIGHTEN ? ['s8'] : mode === 'swift' ? ['s9', 's8'] : ['s10', 's9', 's8'])) damage = 1.5 * (dice + bolster);
      else if (spend(b.spontaneous ? ['s7'] : ['s7', 's8', 's9'])) damage = metamagic ? dice + bolster : dice;
      else return false;
      if (gm) b.gm--;
      if (fizzles(b)) return true;
      silence();
      const dealt = area(me, damage, damage, null, 0, 'unholy', 20, { gm, living: true });
      if (dealt > 0 && !CHECK.has('no-temp')) b.temp = dealt;
      return true;
    };
    const restore = () => { if (!canRestore) return false; if (b.restores !== undefined) { if (b.restores <= 0) return false; b.restores--; } else if (b.s7 > 0) b.s7--; else { const s = HEIGHTEN && ['s8', 's9', 's10'].find(k => b[k] > 0); if (!s) return false; b[s]--; } // prepared copies, or a slot of the Sorcerer: level 7, or a higher one with Heighten Spell
      if (fizzles(b)) return true;
      for (const u of me.bodies) if (!u.dead) u.hp = u.max; return true; };
    // Deadly Magic has to be off for it: the silence would land on himself (seen in game)
    const eruption = () => { if (!b.spontaneous || b.s9 <= 0) return false; b.s9--; if (fizzles(b)) return true; area(me, 10 * b.cl, 5 * b.cl, 'W', 36, 'negative', 30, {}); b.hp = Math.min(b.max, b.hp + 10 * b.cl); b.temp = Math.max(b.temp, 2 * b.cl); return true; };
    const worthIt = isOpen(x) || (b.temp < 0.2 * b.max && b.hp < 0.8 * b.max); // against a guarded target only for the temporary HP

    if (b.summons === undefined) b.summons = b.start + 6;
    if (t >= b.summons) { b.summons += 6; hurt(x, SUMMON * between(20, 60), { type: 'physical', weapon: true, summon: true }, t); }
    if (b.silenced > t) { b.cast = 0; return; } // only another Lich can do this
    if (b.cast && t >= b.cast) { b.cast = 0; if (!(b.hp < 0.6 * b.max && !(canRestore || x.noNegative) && eruption())) if (!feast('standard')) area(me, 60, 30, 'R', 36, foe.main.noAcid ? 'acid' : 'divine', 20); }
    if (b.lost) { b.lost = false; if (b.s7 > 0) b.s7--; }
    finish(b, x);
    if (t >= b.free && !(finishing(x) && b.hp > 0.45 * b.max)) {
      const saveFree = b.phylactery && ['Dragon', 'Carrion', ...SWARMS].includes(foe.build); // it restores his HP by itself, so against the ones who kill fast the free cast is worth more as damage
      if (b.build !== 'LegendSorcerer' && (left ? left < 0.4 : b.hp < 0.45 * b.max) && !saveFree) { if (restore()) b.free = t + 6; }
      else if (trippable(foe.main) && isOpen(x) && !b.opened && b.s8 > 0) { b.opened = true; b.s8--; b.free = t + 6; domains.push({ me, next: t, first: true }); }
      else if ((!left || left > 6.5) && (worthIt || (strip && x.guardEnds - t > 5.8)) && feast('free')) b.free = t + 6;
    }
    if (([...LICHES, ...ORACLES, 'LegendPriest', 'LegendSorcerer', 'LegendCleric'].includes(foe.build) || (ANGELS.includes(foe.build) && foe.main.undead)) && t >= b.swift && b.slows > 0 && b.deadly > 0 && foe.main.silenced <= t + renew(foe)) { b.slows--; b.swift = t + 6; if (!fizzles(b)) { silence(); area(me, 0, 0, null, 0, 'none', 30); } }
    if (t >= b.swift && b.rods > 0 && (isOpen(x) || (strip && b.rods > 3 && x.guardEnds - t > 5.8)) && !finishing(x) && feast('swift')) { b.rods--; b.swift = t + 6; }
    const beforeVolley = foe.build === 'Diviner' && left && left <= 2.4 && b.temp < 0.6 * b.max; // temporary HP for the moment his own Last Stand ends
    if (t >= b.standard && !b.cast && (worthIt || strip || beforeVolley || (!x.dead && x.guardEnds - t <= 2))) { b.standard = t + 6; b.cast = t + 2; }
  }

  const inAura = () => NEAR[50] === 1 || rnd() < NEAR[50];

  // Zero State: a 30-foot dispel around the Aeon
  const zeroState = b => {
    b.zeroStates--;
    for (const x of b.side.foe.bodies) {
      if (x.dead) continue;
      x.trickFate = 0; x.images = 0;
      if (!x.lich) x.trueSeeing = false;
      if (x.build === 'Azata') x.joyOfLife = 0;
      if (x.build === 'Trickster' || (x.lich && rnd() < 0.7)) x.noCritical = false;
      if (x.build === 'Sorcerer' && rnd() < 0.7) x.incorporeal = false;
      if (x.build === 'Swarm') x.noNegative = false;
      if (ANGELS.includes(x.build)) { if (x.incorporeal) for (const s in x.sv) x.sv[s] -= 12; Object.assign(x, { phoenix: false, incorporeal: false, displaced: false }); }
    }
  };
  // Heal, Mass against the undead: 250, a Will save halves it; the rod maximizes and empowers
  const healMass = (b, rod) => {
    const gm = rod && b.gm > 0;
    if (b.heals9 <= 0) { area(b.side, 60, 30, 'W', 40, 'holy', 30); return; }
    b.heals9--; if (gm) b.gm--;
    area(b.side, gm ? 375 : 250, gm ? 187 : 125, 'W', 42, 'holy', 30, { gm });
  };
  // Kinetic blasts, empowered and maximized. Cloud (Thunderstorm or Blizzard): 20 feet around a point on the ground, no save, no spell resistance; half of it
  // is physical, but it is counted as energy, which favors the shooter. Elemental Barrage only works with spells.
  const cloud = me => area(me, 129, 129, null, 0, 'electricity', 20);
  // Charged Ammunition: Blue Flame on the bolt, with Pure-Flame and Ascendant Element. It is an ability cast at its target, so Razmir's Mask sends it back.
  const chargedShot = (me, x) => {
    if (x.dead || rnd() < 0.05) return;
    let damage = 245 * between(0.95, 1.05) * me.power;
    if (!x.noCritical && rnd() < 0.4 * (1 - (x.fortification || 0))) damage *= 3;
    hurt(x, damage, { type: 'ascendant' }, t);
  };

  function angelAct(b) {
    const me = b.side, foe = me.foe, killWords = b.kills && !CHECK.has('no-kill-words'), changing = b.changes && t < b.start + 2;
    const metamagic = mode => mode !== 'standard' || !b.spontaneous; // a standard cast with a metamagic feat takes a spontaneous caster 6 seconds
    const runes = () => b.robe > 0 || b.runic > t ? 2 : 0, wordDC = () => b.wordDC + runes() - (changing ? 4 : 0); // Robe of Runes: +2 for 2 rounds after a recall, a free action that also gives back a slot
    const inside = SWARMS.includes(foe.build) ? NEAR[40] : CASTERS.includes(foe.build) ? 1 - 0.5 * foe.kiting : 1; // the chance that a target stands within 40 feet of her
    // Storm of Justice: the die depends on the target
    const stormDamage = (x, mode, gm, level) => {
      const die = x.undead ? 10 : x.evil ? 8 : 6, roll = gm ? b.dice * die : b.dice * (die + 1) / 2, flat = 2 * die + (metamagic(mode) ? 2 * b.dice : 0);
      return (roll + flat) * (gm || (metamagic(mode) && level > 8 && !b.noEmpower) ? 1.5 : 1) * (x.undead ? 1.5 : 1);
    };
    const storm = mode => {
      const x = focus(foe), gm = b.gm > 0 && mode !== 'swift' && (x.nullified || x.hp + (x.temp || 0) > 0.7 * stormDamage(x, 'standard', false, 8) * (x.areaTaken || 1) * (x.pride > 0 ? 0.5 : 1));
      const level = (!gm && mode === 'swift' ? ['s9', 's8'] : ['s8', 's9']).find(k => b[k] > 0);
      if (!level) return false;
      b[level]--; if (gm) b.gm--;
      const damage = stormDamage(x, mode, gm, +level.slice(1));
      area(me, damage, damage, null, 0, 'holy', 30, { gm });
      return true;
    };
    // Holy Word or Dictum: a burst around her, so Magic Nullification does not stop it. Persistent Spell from a slot of level 9
    const persists = mode => b.s9 > 0 && mode !== 'swift' && metamagic(mode);
    const word = mode => {
      const twice = persists(mode);
      if (!twice && !(b.words > 0)) return false;
      if (b.robe > 0 && !(b.runic > t)) { b.robe--; b.runic = t + 12; b.s9++; }
      if (twice) b.s9--; else b.words--;
      for (const x of foe.bodies) {
        if (x.dead || rnd() > inside) continue;
        const dc = wordDC(), saved = save(x, 'W', dc, t) && (!twice || save(x, 'W', dc, t));
        if (saved || !killWords) hurt(x, 43 * me.power, { type: 'sonic', area: true }, t); else kill(x, t);
      }
      return true;
    };
    // A Word if it is expected to take more HP than a Storm. Dragon Pride and the armor lower damage but do not stop a kill
    const wordIsBetter = (x, mode) => {
      if (x.nullified) return false;
      if (!LAWFUL && x.regeneration && x.lastStand !== 'ready') return true;
      const fails = Math.min(0.95, Math.max(0.05, (wordDC() - 1 - x.sv.W - (x.stormBlessing > t ? 10 : 0)) / 20)) ** (x.rollTwice || x.rollWillTwice ? 2 : 1) * (x.trickFate > t ? 0 : 1);
      const life = Math.max(1, x.hp + (x.temp || 0) + (x.regeneration ? 44 : 0)), taken = (x.areaTaken || 1) * (x.pride > 0 ? 0.5 - (x.fortress ? 0.25 : 0) : x.fortress ? 0.75 : 1);
      return (persists(mode) ? 1 - (1 - fails) ** 2 : fails) * inside * life > Math.min(life, stormDamage(x, mode, b.gm > 0 && mode !== 'swift', 8) * me.power * taken);
    };
    const arcane = () => { if (!(b.arcane > 0)) return false; b.arcane--; area(me, 110, 55, 'R', 42, 'ascendant', 20); return true; }; // the Wizard's own spells
    const attack = mode => {
      b.mode = mode; if (countered(b)) { if (b.s8 > 0) b.s8--; else if (b.words > 0) b.words--; else if (b.s9 > 0) b.s9--; return true; }
      const x = focus(foe);
      if (x.nullified && (b.gm <= 0 || mode === 'swift' || CHECK.has('rods-blocked'))) return word(mode);
      return killWords && wordIsBetter(x, mode) ? word(mode) || storm(mode) : storm(mode) || arcane() || word(mode);
    };
    const fight = () => { if (b.weapon === 'bow') { b.standard = t + 6; for (let i = 1; i <= 8; i++) b.queue.push([t + i * 0.25, i]); b.round++; } else fullAttack(b, 7); };
    const lay = () => { if (b.layOnHands > 0 && t >= b.swift && b.hp < b.max - 60) { b.layOnHands--; b.swift = t + 6; b.hp += 60; } }; // supernatural, so a silence does not stop it
    if (b.changes && !b.changed) { b.changed = true; b.standard = b.start + 2; b.move = b.start + 3; }
    if (b.cast && t >= b.cast) { const form = b.casting; b.cast = 0; b.casting = false; if (!(b.silenced > t)) { if (form) Object.assign(b, { undead: true, noCritical: true, areaTaken: 1.5, halfWeapon: true, carrionEnds: t + 120 }); else attack('standard'); } }
    if (b.lost) { b.lost = false; if (b.s8 > 0) b.s8--; }
    if (b.weapon && t >= b.standard && t >= b.start + (b.walk || 0) && !focus(foe).dead) fight();
    if (b.silenced > t) { lay(); drink(b); return; }
    const target = focus(foe), left = guarded(b, t) ? b.guardEnds - t : 0, heal = () => { b.heals--; b.swift = t + 6; b.hp = Math.min(b.max, b.hp + b.healing); };
    if (!b.weapon) finish(b, target);
    if (finishing(target)) { if (t >= b.swift && b.heals > 0 && b.hp < 0.45 * b.max) heal(); return; }
    if (b.carrion && LICHES.includes(foe.build) && !CHECK.has('no-form') && b.carrionEnds < t + 14 && t >= b.standard && !b.cast) { b.standard = t + 6; b.cast = t + 2; b.casting = true; }
    if (t >= b.free) {
      if (b.formEnds && b.formEnds < t + 8 && (b.s9 > 0 || b.forms > 0)) { if (b.forms > 0) b.forms--; else b.s9--; b.free = t + 6; if (!b.incorporeal) b.ac += 6; b.incorporeal = true; b.formEnds = t + 130; } // Sun Form again
      else if (!b.phoenix && b.renewals > 0 && left < 6 && !(LICHES.includes(foe.build) && (isOpen(target) || !CHECK.has('no-silence')))) { b.renewals--; b.phoenix = true; b.free = t + 6; } // against a Lich who can silence her the free cast is worth more as a Storm
      else if (isOpen(target) && attack('free')) b.free = t + 6;
    }
    if (t >= b.swift) {
      if (b.heals > 0 && (left ? left < 0.5 : b.hp < 0.45 * b.max)) heal();
      else if (isOpen(target) && !(left && left < 5 && b.heals > 0)) {
        const byRod = b.rods > 0 && b.s8 + b.s9 > 0 && !target.nullified && !(killWords && wordIsBetter(target, 'swift'));
        if (byRod ? storm('swift') && b.rods-- : word('swift')) b.swift = t + 6;
      }
    }
    if (!b.weapon && t >= b.standard && !b.cast && (isOpen(target) || (!target.dead && target.guardEnds - t <= 2))) { b.standard = t + 6; b.cast = t + 2; }
  }

  const decree = b => {
    if ((!CHECK.has('devil') && !b.build.startsWith('Devil')) || t < b.swift || !isOpen(focus(b.side.foe))) return;
    if (b.decrees === undefined) b.decrees = 10;
    if (b.decrees <= 0) return;
    b.decrees--; b.swift = t + 6;
    for (const x of b.side.foe.bodies) {
      if (x.dead || (!x.main && rnd() > (x.pet ? 1 : NEAR[50]))) continue;
      const damage = 55 * b.side.power * between(0.9, 1.1);
      hurt(x, damage, { type: 'fire', area: true }, t); hurt(x, damage, { type: 'unholy', area: true }, t);
      if (!x.dead && x.hp < 100 && !guarded(x, t) && !save(x, 'F', 44, t)) kill(x, t);
    }
  };
  const act = {
    Sorcerer: lich,
    Lich: lich,
    ...Object.fromEntries(ANGELS.map(n => [n, angelAct])),
    Azata(b) {
      const foe = b.side.foe, target = focus(foe), smite = !lawfulGood(foe) && smitable(target);
      if (b.joyOfLife === undefined) b.joyOfLife = between(40, 56);
      if (t >= b.free && !(b.silenced > t)) {
        if (b.refills > 0 && b.songEnds <= t + (LICHES.includes(foe.build) ? 45 : 6)) { b.refills--; b.songEnds = t + 60; b.free = t + 6; } // Second Breath or Heroes Never Surrender; early against a Lich, who can silence her
        else if (b.joyOfLife <= t + 0.5) { b.joyOfLife = t + 60; b.free = t + 6; }
      }
      decree(b);
      if (t >= b.swift) {
        if (b.smite !== target && smite) { b.smite = target; b.swift = t + 6; }
        else if (b.hp < b.max - 60 && b.layOnHands > 0) { b.hp = Math.min(b.max, b.hp + 60); b.layOnHands--; b.swift = t + 6; }
      }
      if (t >= b.standard && t >= b.walk) {
        if (b.prey && b.prey !== target && b.prey.pet) { b.prey = target; b.standard = t + 1.5; return; } // the way from the skeleton to the Lich
        b.prey = target;
        fullAttack(b, 6);
      }
    },
    LegendMelee(b) {
      const target = focus(b.side.foe); drink(b);
      if (t >= b.swift && (target.swarm || target.edict > t)) { b.baneOfSpirit = t + 6; b.hp -= 10; b.swift = t + 6; settle(b, t); }
      if (t >= b.standard && t >= b.start + 0.5) fullAttack(b, 7);
    },
    // 8 shots within 2 seconds of a round
    LegendArcher(b) {
      drink(b);
      if (t >= b.standard) { b.standard = t + 6; for (let i = 1; i <= (BOWS[b.build] ? BOWS[b.build].arrows.length : 8); i++) b.queue.push([t + i * 0.25, i]); b.round++; }
    },
    // Oracle 20 beside the weapon: Heal, Mass at caster level 20 as the free spell, which also burns an undead; with `rod` a quickened Heal
    oracle(b, rod) {
      if (b.silenced > t) return;
      const foe = b.side.foe;
      if (t >= b.free && b.masses > 0 && (b.hp < b.max - 150 || foe.main.undead)) {
        b.masses--; b.free = t + 6; b.hp = Math.min(b.max, b.hp + 200);
        if (foe.main.undead) area(b.side, 200, 100, 'W', 40, 'holy', 30);
      }
      if (rod && t >= b.swift && b.quickHeals > 0 && b.hp < b.max - 200) { b.quickHeals--; b.swift = t + 6; b.hp = Math.min(b.max, b.hp + 150); }
    },
    LegendOracleSharpshooter(b) { act.oracle(b, false); act.LegendSharpshooter(b); },
    LegendOraclePaladin(b) { act.oracle(b, true); act.LegendArcher(b); },
    // The ring Bane of Spirit, a swift action at the start of a full attack: 2 more to hit, force damage that an incorporeal body does not weaken, 20 HP. Not against an Angel: there a quickened Heal is worth more
    spirit(b) {
      const x = focus(b.side.foe);
      if (!CHECK.has('no-spirit') && t >= b.swift && t + 0.01 >= b.standard && ((x.incorporeal && x.undead) || x.swarm)) { b.baneOfSpirit = t + 6; b.hp -= 20; b.swift = t + 6; settle(b, t); }
    },
    LegendOracleRanger(b) { act.spirit(b); act.oracle(b, true); act.LegendArcher(b); },
    LegendOracleFighter(b) { act.spirit(b); act.oracle(b, true); act.LegendArcher(b); },
    burstArcher(b) {
      const bow = BOWS[b.build], x = focus(b.side.foe);
      const favored = x.undead ? bow.favored || 0 : /^Angel/.test(b.side.foe.build || '') ? bow.outsiders || 0 : 0;
      if (bow.bane && !b.baneOn && t >= b.swift && (bow.bane === 'spare' ? bow.bonus + favored - 10 - x.ac > 7 : bow.bane === 'on' || !(x.incorporeal && x.undead))) { b.baneOn = true; b.swift = t + 6; }
      if (bow.ring) act.spirit(b);
      act.LegendArcher(b);
    },
    LegendFlamewardenFighter(b) { act.burstArcher(b); },
    LegendHuntsmasterFighter(b) { act.burstArcher(b); },
    LegendHuntsmasterSaint(b) { act.burstArcher(b); },
    LegendAxeSaint(b) { act.burstArcher(b); },
    LegendAxeSohei(b) { act.burstArcher(b); },
    LegendAxeFive(b) { act.burstArcher(b); },
    // Axes, with the free spell of the mask for Dragon Pride and Dragon Storm and Dragon Might as the swift action. The breath only against swarms and while an Edict stops weapons
    DemonAxe(b) { act.accuracy(b); act.LegendArcher(b); },
    // Aeon's Bane first, then a quickened Heal when low, an Edict of Invulnerability against weapons, else Arcane Accuracy. The mask's free spell is a Heal. Against a Swarm the ring Bane of Spirit
    AzataAxe(b) { const x = focus(b.side.foe); if (b.aaMode === undefined) b.aaMode = (x.ac || 0) - BOWS[b.build].bonus; if (b.aaMode > 0) act.accuracy(b); act.LegendArcher(b); },
    AzataSongAxe(b) { act.sing(b); act.AzataAxe(b); },
    AzataSongHand(b) { act.sing(b); const f = focus(b.side.foe); if (CHECK.has('dimension-strike')) { b.dimension = true; } else { act.accuracy(b); } act.LegendArcher(b); },
    AzataSongVorpal(b) { act.sing(b); act.AzataAxe(b); },
    sing(b) { if (b.joyOfLife === undefined) b.joyOfLife = b.side.foe.build === 'Swarm' || b.side.foe.build === 'Diviner' ? 57 : 0; if (t < b.free || b.silenced > t) return; if (b.refills > 0 && b.songEnds <= t + (LICHES.includes(b.side.foe.build) ? 45 : 6)) { b.refills--; b.songEnds = t + 60; b.free = t + 6; } else if (SWARMS.includes(b.side.foe.build) && b.joyOfLife <= t + 0.5) { b.joyOfLife = t + 60; b.free = t + 6; } },
    fate(b) { if (t >= b.free && (b.trickFate || 0) <= t + 0.6 && b.trickFates > 0 && !(b.silenced > t)) { b.trickFates--; b.trickFate = t + 36; b.free = t + 6; } const x = focus(b.side.foe); if (x.swarm) act.spirit(b); else if (!(b.trickFate > t)) act.accuracy(b); act.LegendArcher(b); },
    TrickAxeInt(b) { act.fate(b); },
    TrickAxeDex(b) { act.fate(b); },
    DevilAxe(b) { const x = focus(b.side.foe); if (x.swarm || t < 0) decree(b); if (b.aaMode === undefined) b.aaMode = (x.ac || 0) - BOWS[b.build].bonus; if (b.aaMode > 6) act.accuracy(b); decree(b); act.LegendArcher(b); },
    DevilAeonAxe(b) { if (!b.baneOn && t >= b.swift) { b.baneOn = true; b.swift = t + 6; } act.DevilAxe(b); },
    AeonAxe(b) {
      const x = focus(b.side.foe);
      if (!b.baneOn && t >= b.swift) { b.baneOn = true; b.swift = t + 6; }
      if (!(b.silenced > t)) {
        if (b.healN > 0 && t >= b.free && b.hp < b.max - 200) { b.healN--; b.free = t + 6; b.hp = Math.min(b.max, b.hp + b.healing); }
        if (b.healN > 0 && b.quickN > 0 && t >= b.swift && b.hp < 0.45 * b.max) { b.healN--; b.quickN--; b.swift = t + 6; b.hp = Math.min(b.max, b.hp + b.healing); }
        if (b.edicts > 0 && t >= b.swift && b.edict <= t && (MELEE.includes(b.side.foe.build) || b.side.foe.main.bow)) { b.edicts--; b.edict = t + 24; b.swift = t + 6; }
      }
      if (x.swarm) act.spirit(b); else act.accuracy(b);
      act.LegendArcher(b);
    },
    accuracy(b) { const bow = BOWS[b.build]; if (b.pool === undefined) b.pool = bow.pool; if (b.pool > 0 && t >= b.swift) { b.pool--; b.swift = t + 6; b.aaUntil = t + 6; } },
    DragonSaint(b) {
      const me = b.side, x = focus(me.foe), silent = b.silenced > t;
      if (t >= b.free && !silent) {
        if (b.pride <= 0 && b.prides > 0 && t >= (b.prideAt || 0) && !CHECK.has('no-pride')) { b.free = t + 6; b.prides--; b.pride = 10; }
        else if (!(b.stormBlessing > t) && b.storms > 0) { b.free = t + 6; b.storms--; b.stormBlessing = t + 60; area(me, 780, 390, 'R', b.stormDC, 'holy', 40); }
      }
      if (t >= b.swift && b.mights > 0 && !silent && t + 0.01 >= b.standard) { b.mights--; b.swift = t + 6; b.might = t + 6; }
      if (!b.cast && t >= b.standard && (SWARMS.includes(me.foe.build) || x.edict > t)) { b.standard = t + 6; b.cast = t + 2; }
      if (b.cast && t >= b.cast) { b.cast = 0; area(me, 342, 171, 'R', b.breathDC, 'holy', 0, { boost: 1, breath: true }); }
      act.burstArcher(b);
    },
    LegendRangerFighter(b) { act.spirit(b); act.LegendArcher(b); },
    LegendOracleSaint(b) { act.oracle(b, false); act.LegendMelee(b); },
    LegendSharpshooter(b) {
      act.LegendArcher(b);
      if (t >= b.swift && isOpen(focus(b.side.foe))) { b.swift = t + 6; cloud(b.side); }
    },
    DemonArcher(b) { if (b.layOnHands > 0 && t >= b.swift && b.hp < b.max - 60) { b.layOnHands--; b.swift = t + 6; b.hp += 60; } act.LegendArcher(b); },
    // 4 spells a round: free (Razmir's Mask), standard, swift (Greater Quicken rod), move (Coloxus). Heal, Mass burns the undead and heals her; the others get Stormbolts (Fortitude, so Evasion does not help), then Abyssal Storm
    DemonOracle(b) {
      const me = b.side, foe = me.foe, x = focus(foe);
      decree(b);
      // Stormbolts and Abyssal Storm are bursts of 30 and 40 feet around her, and the bodies of the Swarm stand 48 feet away: she has to walk to each new target first
      if (WALK && SWARMS.includes(foe.build)) { if (b.lastX !== x) { b.lastX = x; b.walkEnds = t + WALK; b.cast = 0; } if (t < b.walkEnds) return; }
      if (b.silenced > t) { b.cast = 0; drink(b); return; }
      const strongest = rod => {
        const gm = rod && b.gm > 0;
        if (gm) b.gm--;
        if (foe.main.undead && b.heals9 > 0) { b.heals9--; area(me, gm ? 375 : 250, gm ? 187 : 125, 'W', b.healDC, 'holy', 30, { gm }); b.hp = Math.min(b.max, b.hp + 200); }
        else if (b.bolts > 0 || b.heals9 > 0) { if (b.bolts > 0) b.bolts--; else b.heals9--; area(me, b.bolt[+gm], b.bolt[+gm] / 2, 'F', b.boltDC, 'electricity', 30, { gm }); }
        else if (b.storms > 0) { b.storms--; area(me, gm ? 360 : 140, gm ? 180 : 70, 'R', 46, 'unholy', 40, { gm }); }
        else area(me, 60, 30, 'R', 50, 'holy', 20);
      };
      finish(b, x);
      if (finishing(x)) return;
      if (b.cast && t >= b.cast) { b.cast = 0; strongest(true); }
      if (b.lost) { b.lost = false; if (b.bolts > 0) b.bolts--; }
      const prey = [...ANGELS, 'Azata', 'Trickster', ...LICHES].includes(foe.build), physical = MELEE.includes(foe.build) || foe.build === 'Diviner'; // for the Aeon
      if (t >= b.free) {
        if (b.refills > 0 && b.songEnds <= t + (LICHES.includes(foe.build) ? 45 : 6)) { b.refills--; b.songEnds = t + 60; b.free = t + 6; } // the Azata's song
        else if (b.zeroStates > 0 && prey && !foe.main.away) { b.free = t + 6; zeroState(b); }
        else if (b.novas > 0) { b.novas--; b.free = t + 6; supernovas.push({ me, damage: 34, next: t, stays: u => rnd() < (SWARMS.includes(foe.build) ? NEAR[20] / 2 : 0.4) }); }
        else if (isOpen(x)) { b.free = t + 6; strongest(true); }
      }
      if ((b.quick || b.bane) && t >= b.move && isOpen(x)) { b.move = t + 6; strongest(true); }
      if (t >= b.swift) {
        if (b.sevens > 0 && physical && b.edict <= t) { b.sevens--; b.edict = t + 30; b.swift = t + 6; }
        else if (b.build === 'AeonOracle' && !b.bane) { b.bane = true; b.swift = t + 6; }
        else if (b.heals > 0 && b.hp < 0.45 * b.max) { b.heals--; b.swift = t + 6; b.hp = Math.min(b.max, b.hp + b.healing); }
        else if (b.rods > 0 && isOpen(x)) { b.rods--; b.swift = t + 6; strongest(false); }
      }
      if (t >= b.standard && !b.cast && (isOpen(x) || (!x.dead && x.guardEnds - t <= 2))) { b.standard = t + 6; b.cast = t + 2; }
    },
    DemonWizard(b) { act.DemonOracle(b); },
    AeonOracle(b) { act.DemonOracle(b); },
    AzataOracle(b) { act.DemonOracle(b); },
    LegendPriest(b) {
      const me = b.side, x = focus(me.foe);
      if (!me.foe.main.undead) { drink(b); if (t >= b.standard && t >= b.start + 1) fullAttack(b, 5); return; }
      if (b.silenced > t) { b.cast = 0; return; }
      if (b.cast && t >= b.cast) { b.cast = 0; healMass(b, true); }
      if (b.lost) { b.lost = false; if (b.heals9 > 0) b.heals9--; }
      if (t >= b.free && isOpen(x)) { b.free = t + 6; healMass(b, true); }
      if (t >= b.swift && b.rods > 0 && isOpen(x)) { b.rods--; b.swift = t + 6; healMass(b, false); }
      if (t >= b.standard && !b.cast && (isOpen(x) || x.guardEnds - t <= 2)) { b.standard = t + 6; b.cast = t + 2; }
    },
    LegendSorcerer: lich,
    LegendCleric(b) {
      const me = b.side, foe = me.foe, x = focus(foe), noDeath = foe.main.undead || ['Azata', 'Aeon', ...SWARMS].includes(foe.build); // immune to death effects
      const word = () => {
        if (b.words <= 0) return false;
        b.words--;
        for (const u of foe.bodies) {
          if (u.dead || u.nullified || rnd() > (SWARMS.includes(foe.build) ? NEAR[40] : 1)) continue;
          if (save(u, 'W', 41, t)) hurt(u, 43 * me.power, { type: 'sonic', area: true }, t); else kill(u, t);
        }
        return true;
      };
      const strongest = rod => {
        const gm = rod && b.gm > 0;
        if (foe.main.undead && b.heals9 > 0) healMass(b, rod);
        else if (!noDeath && b.destructions > 0) { b.destructions--; if (gm) b.gm--; area(me, gm ? 600 : 400, gm ? 90 : 35, 'F', 42, 'divine', 0, { gm }); }
        else if (!word()) area(me, 60, 30, 'R', 40, 'holy', 20);
      };
      if (b.silenced > t) { b.cast = 0; drink(b); return; }
      if (b.cast && t >= b.cast) { b.cast = 0; strongest(true); }
      if (b.lost) { b.lost = false; b.words = Math.max(0, b.words - 1); }
      drink(b);
      if (t >= b.free && isOpen(x)) { b.free = t + 6; strongest(true); }
      if (t >= b.swift && b.rods > 0 && isOpen(x)) { b.rods--; b.swift = t + 6; if (!word()) strongest(false); }
      if (t >= b.standard && !b.cast && (isOpen(x) || x.guardEnds - t <= 2)) { b.standard = t + 6; b.cast = t + 2; }
    },
    Sharpshooter(b) {
      const me = b.side, foe = me.foe, x = focus(foe), silent = b.silenced > t;
      const blast = () => { if (CHECK.has('no-masks') || (SWARMS.includes(foe.build) && !x.main)) chargedShot(me, x); else cloud(me); }; // the clones of a Swarm wear no mask
      if (b.cast && t >= b.cast) { b.cast = 0; blast(); }
      finish(b, x);
      if (finishing(x)) return;
      if (t >= b.free && !silent) {
        if (b.zeroStates > 0 && ([...ANGELS, 'Azata', 'Trickster'].includes(foe.build) || LICHES.includes(foe.build))) { b.free = t + 6; zeroState(b); }
        else if (b.novas > 0) { b.novas--; b.free = t + 6; supernovas.push({ me, damage: 34, next: t, stays: u => rnd() < (SWARMS.includes(foe.build) ? NEAR[20] / 2 : 0.4) }); }
      }
      if (t >= b.swift) {
        if (!silent && (MELEE.includes(foe.build) || foe.build === 'Diviner') && b.sevens > 0 && b.edict <= t) { b.sevens--; b.edict = t + 30; b.swift = t + 6; }
        else if (!b.bane) { b.bane = true; b.swift = t + 6; }
        else if (isOpen(x)) { b.swift = t + 6; blast(); }
      }
      if (b.bane && t >= b.move && isOpen(x)) { b.move = t + 6; blast(); }
      if (t >= b.standard && !b.cast && (isOpen(x) || (!x.dead && x.guardEnds - t <= 2))) { b.standard = t + 6; b.cast = t + 2; }
    },
    Trickster(b) {
      const target = focus(b.side.foe);
      if (t >= b.free && b.trickFate <= t + 0.6 && b.trickFates > 0 && !(b.silenced > t)) { b.trickFates--; b.trickFate = t + 36; b.free = t + 6; }
      if (t >= b.free && b.potions > 0 && b.hp < 0.72 * b.max) { b.potions--; b.hp = Math.min(b.max, Math.max(b.hp, 1) + 110); b.free = t + 6; } // the mask makes a potion free too
      if (t >= b.swift && (target.swarm || target.edict > t)) { b.baneOfSpirit = t + 6; b.hp -= 10; b.swift = t + 6; settle(b, t); }
      if (t >= b.standard && t >= b.start + b.walk) fullAttack(b, 5);
    },
    Swarm(b) {
      const me = b.side, target = me.foe.main;
      if (b.main && t >= b.swift && (target.incorporeal || target.swarm || target.edict > t)) { b.baneOfSpirit = t + 6; b.swift = t + 6; }
      if (CHECK.has('late-clones') && !b.main && !b.placed) { b.placed = true; b.standard = Math.max(b.standard, b.start + 3); }
      if (t >= b.standard) fullAttack(b, b.attacks);
      if (b.feast === undefined) b.feast = 6;
      if (t >= b.feast) { b.feast += 6; for (const u of me.foe.build === 'Diviner' ? me.foe.bodies : [target]) if (u === target || inAura()) hurt(u, 66 * between(0.85, 1.15), { type: 'physical' }, t); }
    },
    // Six casters with Swarm Feast on. They act first, cast only at a target that can be hurt, and start the next standard cast 2 seconds before a Last Stand ends
    Diviner(b) {
      const me = b.side, foe = me.foe, x = focus(foe), open = isOpen(x);
      if (b.feast === undefined) { b.feast = 6; b.sunbursts = CHECK.has('sunburst') ? 5 : 0; }
      if (t >= b.feast) { b.feast += 6; for (const u of foe.build === 'Swarm' ? foe.bodies : [x]) if (u === x || inAura()) hurt(u, 66 * between(0.85, 1.15), { type: 'physical' }, t); }
      // Tsunami or Meteor Swarm, whichever should deal more to this target; lower spells when both are used up
      const spell = rod => {
        const gm = rod && b.gm > 0, twice = kind => x.rollTwice || (kind === 'R' && x.rollReflexTwice);
        const fails = kind => { const p = Math.min(0.95, Math.max(0.05, (b.dc - 1 - x.sv[kind]) / 20)); return x.trickFate > t ? 0 : twice(kind) ? p * p : p; };
        const rock = damage => (x.edict > t || x.incorporeal ? 0 : Math.max(0, damage - (x.drO || 0)));
        const wave = gm ? 216 : 84, fire = gm ? 216 : 84, meteor = share => fire * share + rock((gm ? 72 : 28) * share);
        const best = fails('F') * rock(wave) + (1 - fails('F')) * rock(wave / 2) >= fails('R') * meteor(1) + (x.evasion ? 0 : (1 - fails('R')) * meteor(0.5));
        if (gm) b.gm--;
        if (fizzles(b)) { if (b.tsunamis > 0 && !x.incorporeal && (best || b.meteors <= 0)) b.tsunamis--; else if (b.meteors > 0) b.meteors--; return; }
        // Sunburst: 25d6 divine damage to the undead, half after a Reflex save
        if (b.sunbursts > 0 && x.undead) { b.sunbursts--; area(me, gm ? 225 : 87.5, gm ? 112.5 : 43.75, 'R', b.dc - 1, 'divine', 40, { gm }); }
        else if (b.tsunamis > 0 && !x.incorporeal && (best || b.meteors <= 0)) { b.tsunamis--; area(me, wave, wave / 2, 'F', b.dc, 'physical', 30, { gm, wave: true }); }
        else if (b.meteors > 0) { b.meteors--; area(me, meteor(1), meteor(0.5), 'R', b.dc, 'ascendant', 40, { gm }); }
        else area(me, 50, 25, 'R', b.dc - 2, 'divine', 20);
      };
      if (b.silenced > t) { b.cast = 0; return; }
      if (b.cast && t >= b.cast) { b.cast = 0; spell(true); }
      if (b.lost) { b.lost = false; if (b.tsunamis > 0) b.tsunamis--; }
      if (b.main) finish(b, x);
      if (finishing(x)) return;
      if (b.main && !ONE && t >= b.free && open) { b.free = t + 6; spell(true); }
      if (b.rods > 0 && t >= b.swift && open) { b.rods--; b.swift = t + 6; spell(false); }
      if (t >= b.standard && !b.cast && (open || (!x.dead && x.guardEnds - t <= 2))) { b.standard = t + 6; b.cast = t + 2; }
    },
    Carrion(b) { act.Dragon(b); },
    Dragon(b) {
      const me = b.side, boost = b.might > t ? 1.5 : 1, x = focus(me.foe);
      if (b.bow && !CHECK.has('dragon-breathes') && (CHECK.has('dragon-shoots') || (BOWS[me.foe.build] && x.ac < 58))) { act.bowDragon(b, boost, x); return; }
      if (b.cast && t >= b.cast) { b.cast = 0; area(me, 342, 171, 'R', b.breathDC || 58, 'holy', 0, { boost, breath: true }); }
      drink(b);
      finish(b, x);
      if (b.timeAt && t >= b.timeAt) { b.timeAt = 0; if (!(b.silenced > t)) { if (!CHECK.has('timeline-unlimited')) b.timeline--; Object.assign(b, { storms: 2, fires: 4, suns: 4, fused: 10, hp: Math.min(b.max, b.hp + 20), stormBlessing: 0 }); b.guardEnds = t + 12; } }
      if (b.timeline > 0 && !b.timeAt && t >= b.standard && !(b.silenced > t) && b.lastStand === 'active' && b.guardEnds > t && b.guardEnds - t < 5) { b.cast = 0; b.standard = t + 6; b.timeAt = t + 2; }
      if (allGuarded(me.foe, 0) || finishing(x)) return;
      if (t >= b.free && !(b.silenced > t)) {
        const renew = b.pride <= 0 && b.prides > 0 && t >= (b.prideAt || 0) && !CHECK.has('no-pride'), sun = b.suns > 0 && x.undead, gm = !renew && x.nullified && b.gm > 0;
        if (gm) b.gm--;
        b.free = t + 6;
        if (renew) { b.prides--; b.pride = 10; } // Dragon Pride again, once it is used up and its cooldown is over
        else if (b.heals > 0 && b.hp < 0.4 * b.max && b.rods <= 0) { b.heals--; b.hp = Math.min(b.max, b.hp + b.healing); }
        else if (b.storms > 0) { b.storms--; b.stormBlessing = t + 60; area(me, 780 * boost, 390 * boost, 'R', b.stormDC, 'holy', 40, { gm }); }
        else if (b.meteors > 0) { b.meteors--; if (!fizzles(b)) area(me, 480 * boost, 240 * boost, 'R', b.meteorDC || 39, 'holy', 40, { gm }); }
        else if (b.fused > 0) { b.fused--; const f = (b.fused >= 5 ? 600 : 450) * boost; if (!fizzles(b)) area(me, f, f / 2, 'R', 42, 'electricity', 30, { gm }); }
        else if (sun) { b.suns--; area(me, 390 * boost, 195 * boost, 'R', b.stormDC - 4, 'divine', 50, { gm }); }
        else if (b.fires > 0) { b.fires--; area(me, 390 * boost, 195 * boost, 'R', b.stormDC - 3, 'holy', 40, { gm }); }
        else if (b.caustics > 0) { b.caustics--; if (!fizzles(b)) area(me, 255, 127, 'R', 37, 'holy', 20, { gm }); }
      }
      if (b.layOnHands > 0 && t >= b.swift && b.hp < 0.6 * b.max) { b.layOnHands--; b.swift = t + 6; b.hp = Math.min(b.max, b.hp + 90); }
      if (b.heals > 0 && b.rods > 0 && t >= b.swift && !(b.silenced > t) && b.hp < 0.45 * b.max) { b.heals--; b.rods--; b.swift = t + 6; b.hp = Math.min(b.max, b.hp + b.healing); }
      if (b.blast && t >= b.swift && b.storms <= 0) { b.swift = t + 6; area(me, 240, 120, 'R', 40, 'holy', 20, { breath: false }); } // a quickened blast on the ground, supernatural
      if (t >= b.swift && !(b.silenced > t)) { b.swift = t + 6; b.might = t + 6; } // Dragon Might is a spell
      if (t >= b.standard && !b.cast && !allGuarded(me.foe, 2)) { b.standard = t + 6; b.cast = t + 2; }
    },
    // The free spell of the mask: Dragon Storm for its blessing (+ 10 to hit, on damage and saves), Dragon Pride, Heal, Fire Storm. The swift action: Dragon Might for the arrows, otherwise a quickened Heal
    bowDragon(b, boost, x) {
      const me = b.side;
      drink(b);
      finish(b, x);
      if (t >= b.free && !(b.silenced > t)) {
        b.free = t + 6;
        if (!(b.stormBlessing > t) && b.storms > 0) { b.storms--; b.stormBlessing = t + 60; area(me, 780 * boost, 390 * boost, 'R', b.stormDC, 'holy', 40); }
        else if (b.pride <= 0 && b.prides > 0 && t >= (b.prideAt || 0) && !CHECK.has('no-pride')) { b.prides--; b.pride = 10; }
        else if (b.heals > 0 && b.hp < 0.6 * b.max) { b.heals--; b.hp = Math.min(b.max, b.hp + b.healing); }
        else if (b.fires > 0) { b.fires--; area(me, 390 * boost, 195 * boost, 'R', b.stormDC - 3, 'holy', 40); }
        else b.free = t;
      }
      if (t >= b.standard) {
        b.standard = t + 6;
        if (!b.echo) b.echo = true; // back from death: the scroll again
        else {
          if (t >= b.swift && b.mights > 0 && !(b.silenced > t) && !allGuarded(me.foe, 3)) { b.mights--; b.swift = t + 6; b.might = t + 6; }
          for (let i = 1; i <= b.bow.arrows.length - (b.second ? 1 : 0); i++) b.queue.push([t + i * 0.25, i]);
          b.round++;
        }
      }
      if (b.layOnHands > 0 && t >= b.swift && b.hp < 0.6 * b.max) { b.layOnHands--; b.swift = t + 6; b.hp = Math.min(b.max, b.hp + 90); }
      if (b.heals > 0 && b.rods > 0 && t >= b.swift && !(b.silenced > t) && b.hp < 0.45 * b.max) { b.heals--; b.rods--; b.swift = t + 6; b.hp = Math.min(b.max, b.hp + b.healing); }
    },
    Aeon(b) {
      const me = b.side, foe = me.foe, target = focus(foe), melee = MELEE.includes(foe.build), physical = melee || foe.build === 'Diviner';
      if (b.summons === undefined) b.summons = b.start + 5;
      if (t >= b.summons) { b.summons += 6; hurt(target, SUMMON * between(40, 110), { type: 'physical', weapon: true, summon: true }, t); }
      decree(b);
      if (b.silenced > t) { b.cast = 0; drink(b); return; }
      // 3 level-7 Aeon casts a day: Perfect Form before contact, the other 2 (sevens) are Edicts of Invulnerability or Black Holes
      const holeWorks = target.sv.R < 31, rod = quickened => { const gm = !quickened && b.gm > 0; if (gm) b.gm--; return gm; };
      const supernova = () => { b.novas--; const damage = rod(false) ? 57 : 34; supernovas.push({ me, damage, next: t, stays: x => (melee ? x === focus(foe) || rnd() < (SWARMS.includes(foe.build) ? NEAR[20] / 2 : 0.4) : rnd() < 0.4) }); };
      const tsunami = quickened => { if (b.tsunamis > 0 && !target.incorporeal) { b.tsunamis--; const gm = rod(quickened); if (!fizzles(b)) area(me, gm ? 216 : 84, gm ? 108 : 42, 'F', 43, 'physical', 30, { gm, wave: true }); } else area(me, 50, 25, 'R', 40, 'divine', 20); };
      if (b.cast && t >= b.cast) {
        const hole = b.hole; b.cast = 0; b.hole = false;
        if (!hole) tsunami(false);
        else if (!save(target, 'R', 32, t)) { hurt(target, 80, { type: 'divine', area: true }, t); target.inPit = t + 60; target.queue.length = 0; }
      }
      if (b.lost) { b.lost = false; if (!b.hole && b.tsunamis > 0) b.tsunamis--; b.hole = false; }
      if (target.inPit > t) { b.hp = Math.min(b.max, b.hp + 0.3); return; }
      finish(b, target);
      if (finishing(target)) return;
      if (t >= b.free) { if (b.novas > 0) { b.free = t + 6; supernova(); } else if (isOpen(target)) { b.free = t + 6; tsunami(false); } }
      if (b.bane && t >= b.move) {
        if (b.zeroStates > 0 && ([...ANGELS, 'Azata', 'Trickster'].includes(foe.build) || LICHES.includes(foe.build)) && (b.zeroStates > 1 || target.trickFate > t || target.phoenix)) { b.move = t + 6; zeroState(b); }
        else if (b.novas > 0) { b.move = t + 6; supernova(); }
        else if (isOpen(target)) { b.move = t + 6; tsunami(false); }
      }
      if (t >= b.swift) {
        if (physical && b.sevens > (holeWorks ? 1 : 0) && b.edict <= t) { b.sevens--; b.edict = t + 30; b.swift = t + 6; }
        else if (!b.bane) { b.bane = true; b.swift = t + 6; } // Aeon's Bane, which makes the move-type casts possible, can only be switched on in combat
        else if (b.rods > 0 && b.tsunamis > 0 && isOpen(target)) { b.rods--; b.swift = t + 6; tsunami(true); }
      }
      if (t >= b.standard && !b.cast) { b.standard = t + 6; b.hole = b.sevens > 0 && holeWorks && !(target.trickFate > t); if (b.hole) b.sevens--; b.cast = t + (b.hole ? 4 : 2); }
    },
  };

  const downAt = new Map();
  while (t < 600 && downAt.size < 2) {
    t += 0.1; NOW = t;
    for (const b of units) {
      if (b.dead && !(b.main && down(b.side))) continue;
      if (t >= b.tick + 6) { b.tick = t; if (b.heal && !b.dead) b.hp = Math.min(b.max, b.hp + b.heal); }
      settle(b, t);
      if (b.incorporeal && t >= b.formEnds) { b.incorporeal = false; b.ac -= 6; }
      if (b.undead && b.carrion && t >= b.carrionEnds) Object.assign(b, { undead: false, areaTaken: 1, halfWeapon: false, noCritical: false });
      if (b.burning && t >= b.burning && !b.dead) { hurt(b, 268 * b.side.foe.power, { type: 'holy' }, t); b.burning = save(b, 'R', b.side.foe.main.breathDC || 58, t) ? 0 : t + 6; }
      if (t < b.start || b.inPit > t || b.away || b.prone > t) { b.queue.length = 0; continue; }
      if (b.queue.length && b.queue[0][0] <= t) strike(b, b.queue.shift()[1]);
      if (!(b.stunned > t)) (b.pet ? petAct : act[b.build])(b);
    }
    for (const n of supernovas) if (t >= n.next) { n.next += 6; for (const x of n.me.foe.bodies) if (!x.dead && n.stays(x)) hurt(x, n.damage * n.me.power, { type: 'divine', area: true }, t); }
    for (const d of domains) if (t >= d.next) { d.next += 6; for (const x of d.me.foe.bodies) if (!x.dead && (d.first || x.build === 'Trickster' || rnd() < 0.4)) { if (rnd() < (TRIPPED[x.build] || 0.9)) knockDown(x, 4); hurt(x, 27 * d.me.power, { type: 'physical', area: true }, t); } d.first = false; }
    for (const s of [X, Y]) if (!downAt.has(s) && down(s)) downAt.set(s, t);
    for (const [s, foe] of [[X, Y], [Y, X]]) if (!downAt.has(s) && downAt.has(foe) && s.main.raise && s.main.raise.from < downAt.get(foe) && s.main.raise.at > downAt.get(foe) + 3) downAt.set(s, downAt.get(foe) - 0.1); // too late
  }
  return [downAt.get(X) || 999, downAt.get(Y) || 999];
}

// ---------- table ----------
const spreadOf = list => { list.sort((p, q) => p - q); return [0.1, 0.5, 0.9].map(q => list[Math.floor(list.length * q)]).map(x => (x >= 999 ? 'never' : x.toFixed(0))).join('/'); };
const builds = Object.keys(MAIN), pairs = []; const VS = (args.find(a => a.startsWith('vs=')) || '').slice(3).split(',').filter(Boolean); if (VS.length) for (const v of VS) pairs.push([ONLY, v]); else
if (CHECK.has('angels') || OTHER_ANGELS[ONLY.split('-')[0]]) for (const a of Object.keys(OTHER_ANGELS)) for (const b of builds.filter(n => n !== 'Angel')) pairs.push([a, b]);
else if (CHECK.has('guests') || Object.keys(GUESTS).some(g => ONLY.split('-')[0] === g)) for (const g of Object.keys(GUESTS)) for (const b of builds) pairs.push([g, b]);
else for (let i = 0; i < builds.length; i++) for (let j = i + 1; j < builds.length; j++) pairs.push([builds[i], builds[j]]);
console.log(`checks: ${[...CHECK].join(', ') || 'none'}; Living Fortress on: ${[...ARMOR].join(', ')}; Swarm bodies: ${STANCE}; ${RUNS} runs a pair; seconds needed in the fastest 10%, half and 90% of the runs`);
console.log('pair'.padEnd(CHECK.has('guests') || CHECK.has('angels') ? 32 : 22), 'first needs'.padEnd(18), 'second needs'.padEnd(18), 'first is ahead');
for (const [one, two] of pairs) {
  if (ONLY && one !== ONLY && two !== ONLY && `${one}-${two}` !== ONLY) continue;
  const firstNeeds = [], secondNeeds = [];
  let ahead = 0;
  seed(one + two);
  for (let n = 0; n < RUNS; n++) {
    const swap = n % 2, result = swap ? duel(two, one) : duel(one, two);
    const firstDown = result[swap], secondDown = result[1 - swap];
    firstNeeds.push(secondDown); secondNeeds.push(firstDown);
    ahead += secondDown < firstDown ? 1 : secondDown === firstDown ? 0.5 : 0;
  }
  console.log(`${one} - ${two}`.padEnd(CHECK.has('guests') || CHECK.has('angels') ? 32 : 22), spreadOf(firstNeeds).padEnd(18), spreadOf(secondNeeds).padEnd(18), `${(100 * ahead / RUNS).toFixed(0)}%`);
}
if (CHECK.has('last-stand')) for (const [name, times] of Object.entries(STANDS)) console.log(`Last Stand of ${name}: within 5 s ${Math.round(100 * times.filter(x => x <= 5).length / times.length)}%, within 8 s ${Math.round(100 * times.filter(x => x <= 8).length / times.length)}%`);
