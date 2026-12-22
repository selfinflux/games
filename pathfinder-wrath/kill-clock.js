// Kill clock for duel-score-sheet.md: how many seconds each build needs to put the other one down.
// Real time with pause, steps of 0.1 s. A calculation with the inputs below, not a simulation of the game and not a win rate.
// Both clocks run to the end: a side that is already down keeps attacking, so that its own time is measured too.
//
// Usage: node kill-clock.js [runs] [check ...]      e.g. node kill-clock.js 1000 no-regeneration
// Checks: no-regeneration  the Azata's song does not keep her alive
//         lawful-weapons   1 Swarm clone and the Trickster carry a lawful weapon
//         small-kit        the Swarm with the equipment table of its guide instead of the measured kit
//         no-death-ward    the Swarm without Scrolls of Death Ward
//         dragon-second    the Lich and the Aeon act before the Gold Dragon
//         no-pride         the Gold Dragon without Dragon Pride
//         aeon-heal        the Aeon spends 2 free spells on Heal
//         no-phylactery    the Lich is not restored
//         no-zero-state    the Aeon casts no Zero State
//         main-only        the duel ends when the main character is down, clones or not
'use strict';
const RUNS = +(process.argv[2] || 1000);
const CHECK = new Set(process.argv.slice(3));
const SPREAD = 0.3; // HP and damage of each side vary by 30% up and down

const rnd = Math.random;
const between = (a, b) => a + (b - a) * rnd();
const d20 = () => 1 + Math.floor(rnd() * 20);
const spread = () => between(1 - SPREAD, 1 + SPREAD);

// ---------- inputs ----------
// sv: Fortitude, Reflex, Will. drW and drO: damage reduction against the +5 weapons of a player and against summons and auras.
const MAIN = {
  Azata: () => ({ init: 12 + d20(), hp: 334, heal: 45, regeneration: !CHECK.has('no-regeneration'), noNegative: true, drW: 5, drO: 15, areaTaken: 0.5, fortification: 0.75, sv: { F: 41, R: 34, W: 36 }, rollTwice: true, ac: 42, trueSeeing: true, walk: 2.2, layOnHands: 21 }),
  Swarm: () => ({ init: 78, hp: CHECK.has('small-kit') ? 388 : 428, heal: 20, swarm: true, areaTaken: 1.5, fortification: 0.75, evasion: true, noNegative: !CHECK.has('no-death-ward'), sv: { F: 38, R: 41, W: 43 }, ac: 54, trueSeeing: true, images: 4, attacks: 4, damage: 41 }),
  Dragon: () => ({ init: CHECK.has('dragon-second') ? 60 : 66, hp: 375, temp: 20, noNegative: true, noFire: true, noCritical: true, pride: CHECK.has('no-pride') ? 0 : 10, images: 8, sv: { F: 30, R: 30, W: 30 }, ac: 47, storms: 2, meteors: 4, caustics: 4 }),
  Lich: () => ({ init: 62, hp: 252, temp: 72, phylactery: !CHECK.has('no-phylactery'), undead: true, noNegative: true, noFire: true, noCritical: true, drW: 10, drO: 10, images: 8, sv: { F: 20, R: 24, W: 25 }, evasion: true, ac: 45, feasts: 5, eruptions: 3, rods: 4, trueSeeing: true }),
  Aeon: () => ({ init: 65, hp: 352, temp: 20, noNegative: true, noFire: true, noCritical: true, images: 8, sv: { F: 21, R: 28, W: 26 }, evasion: true, ac: 49, novas: 3, zeroStates: CHECK.has('no-zero-state') ? 0 : 2, edicts: 2, holes: 1, tsunamis: 3, rods: 3, heals: CHECK.has('aeon-heal') ? 2 : 0, trueSeeing: true }),
  Trickster: () => ({ init: 57, hp: 293, temp: 20, noNegative: true, noFire: true, noCritical: true, images: 8, sv: { F: 27, R: 23, W: 24 }, ac: 55, trickFate: between(10, 16), trickFates: 2, walk: 0.5, trueSeeing: true }),
};
// Swarm clones: initiative, attacks per 6 s, damage per hit, Fortitude, Reflex, Will, Evasion, AC, fire immunity
const CLONES = CHECK.has('small-kit')
  ? Array(5).fill([69, 4, 43, 30, 30, 28, false, 64, false])
  : [[73, 4, 45, 37, 37, 35, true, 74, false], [73, 5, 45, 33, 36, 31, false, 76, false], [72, 4, 43, 36, 36, 31, false, 73, false], [71, 5, 47, 33, 37, 29, false, 70, true], [71, 4, 43, 30, 30, 28, false, 72, false]];
// Summons and pets that stand next to their owner in the start order
const SUMMONS = { Azata: 1, Swarm: 0, Dragon: 4, Lich: 4, Aeon: 4, Trickster: 4 };

// ---------- life, damage and saves ----------
const guarded = (u, t) => u.lastStand === 'active' && u.guardEnds > t;

function save(u, kind, dc, t) {
  if (u.trickFate > t) return true;
  const bonus = u.sv[kind] + (u.stormBlessing > t ? 10 : 0);
  const once = () => { const r = d20(); return r === 20 || (r !== 1 && r + bonus >= dc); };
  return u.rollTwice && kind !== 'W' ? once() || once() : once();
}

function settle(u, t) {
  if (u.dead) return;
  if (u.lastStand === 'ready' && u.hp < 0.05 * u.max) { u.lastStand = 'active'; u.guardEnds = t + 12; u.hp = Math.max(u.hp, 1); return; }
  if (u.lastStand === 'active') { if (t < u.guardEnds) { u.hp = Math.max(u.hp, 1); return; } u.lastStand = 'used'; }
  if (u.regeneration && !(u.suppressed > t)) return;
  if (u.hp <= 0 && u.phylactery) { u.phylactery = false; u.hp = u.max; return; }
  if (u.hp <= (u.regeneration ? -44 : 0)) u.dead = true;
}

function hurt(u, amount, how, t) {
  if (u.dead || amount <= 0 || u.inPit > t) return 0;
  if (how.type === 'physical') {
    if (u.edict > t || (how.weapon && u.swarm)) return 0;
    amount -= how.ignoresDR ? 0 : how.weapon ? u.drW || 0 : u.drO || 0;
  }
  if ((how.type === 'negative' && u.noNegative) || (how.type === 'fire' && u.noFire)) return 0;
  if (how.area) amount *= u.areaTaken || 1;
  if (u.pride > 0) { amount *= 0.5; u.pride--; }
  if (amount < 1) return 0;
  if (how.lawful && u.regeneration) u.suppressed = t + 9;
  const dealt = amount;
  if (u.temp > 0) { const absorbed = Math.min(u.temp, amount); u.temp -= absorbed; amount -= absorbed; }
  u.hp -= amount;
  settle(u, t);
  return dealt;
}

// ---------- one duel ----------
function side(build) {
  const main = { build, main: true, ...MAIN[build]() };
  const bodies = [main];
  if (build === 'Swarm') {
    for (const [init, attacks, damage, F, R, W, evasion, ac, noFire] of CLONES) bodies.push({ build, init, hp: CHECK.has('small-kit') ? 368 : 415, heal: 20, swarm: true, areaTaken: 1.5, noNegative: main.noNegative, sv: { F, R, W }, evasion, attacks, damage, ac, noFire, trueSeeing: true });
  }
  for (const b of bodies) {
    b.hp *= spread(); b.max = b.hp; b.ac += Math.round(between(-3, 3));
    Object.assign(b, { lastStand: 'ready', queue: [], round: 0, tick: 0, inPit: 0, edict: 0, trickFate: b.trickFate || 0, suppressed: 0 });
  }
  for (const s in main.sv) main.sv[s] += Math.round(between(-3, 3));
  return { build, main, bodies, power: spread(), kiting: rnd() };
}

const down = s => (CHECK.has('main-only') ? s.main.dead : s.bodies.every(b => b.dead));

function duel(first, second) {
  const X = side(first), Y = side(second), order = [];
  for (const [me, foe] of [[X, Y], [Y, X]]) {
    me.foe = foe;
    for (const b of me.bodies) { b.side = me; order.push([b.init + rnd() * 0.5, b]); }
    for (let i = 0; i < SUMMONS[me.build]; i++) order.push([me.main.init + between(-0.5, 0.5), null]);
  }
  // Start delay by place in the order: 1 + 5k / (N - 1) seconds
  order.sort((p, q) => q[0] - p[0]).forEach(([, b], k) => { if (b) { const s = 1 + 5 * k / (order.length - 1); Object.assign(b, { start: s, standard: s, swift: s, free: s, move: s }); } });
  const units = [...X.bodies, ...Y.bodies], supernovas = [];
  let t = 0;

  // Target: the main character if it can be hurt, otherwise the weakest open body, otherwise the one whose Last Stand ends first
  const focus = foe => {
    const alive = foe.bodies.filter(b => !b.dead);
    if (!alive.length) return foe.main;
    const open = alive.filter(b => !guarded(b, t));
    if (open.length) return open.sort((p, q) => (q.main ? 1 : 0) - (p.main ? 1 : 0) || p.hp - q.hp)[0];
    return alive.sort((p, q) => p.guardEnds - q.guardEnds)[0];
  };
  const allGuarded = (foe, seconds) => foe.bodies.every(b => b.dead || (guarded(b, t) && b.guardEnds - t > seconds));

  // share: the chance that each body other than the target stands in the area
  function area(me, full, half, kind, dc, type, share, { boost = 1, breath = false } = {}) {
    let most = 0;
    const target = focus(me.foe);
    for (const b of me.foe.bodies) {
      if (b.dead || (b !== target && rnd() > share)) continue;
      const saved = kind && save(b, kind, dc, t);
      let damage = saved ? (b.evasion && kind === 'R' ? 0 : half) : full;
      if (breath && !saved && !b.noFire) b.burning = t + 6; // Scorching Breath
      if (breath && b.undead && damage > 0) damage *= save(b, 'F', dc, t) ? 1.5 : 2; // Disrupting Breath
      most = Math.max(most, hurt(b, damage * me.power * between(0.95, 1.05) * boost, { type, area: true }, t));
    }
    return most;
  }

  function strike(b, number) {
    const me = b.side, foe = me.foe, target = focus(foe);
    if (target.inPit > t || target.dead) return;
    if (['Dragon', 'Lich', 'Aeon'].includes(foe.build) && rnd() < (me.build === 'Swarm' ? 0.12 : 0.35) * foe.kiting) return; // swings lost to a caster that walks away
    if (target.images > 0 && !b.trueSeeing && rnd() < target.images / (target.images + 1)) { target.images--; return; }
    const bracers = me.build === 'Azata' || me.build === 'Trickster' || (me.build === 'Swarm' && b.main); // Bracers of Slaughter
    const ramp = Math.min(10, 2 * b.round); // Unrelenting Assault
    let hit, damage, force = 0, type = 'physical', lawful = false, critChance, critTimes;
    if (me.build === 'Azata') {
      const smite = foe.build !== 'Dragon', bonus = (smite ? [54, 54, 54, 49, 44, 39] : [43, 43, 43, 38, 33, 28])[number - 1];
      const r = d20(), ac = foe.build === 'Swarm' && !target.main ? target.ac - 8 : target.ac; // Brilliant Energy against clones
      hit = r === 20 || (r !== 1 && r + bonus >= ac);
      damage = (smite ? 90 : 67) + ramp; type = b.joyOfLife > t ? 'holy' : 'physical'; critChance = 0.2; critTimes = 2;
    } else if (me.build === 'Trickster') {
      const fate = b.trickFate > t;
      hit = fate || rnd() < (target.build === 'Swarm' && !target.main ? 0.35 : 0.8);
      damage = 55 + ramp; force = 7; critChance = fate ? 1 : 0.3; critTimes = 6; lawful = CHECK.has('lawful-weapons');
    } else {
      hit = rnd() < 0.95;
      damage = b.damage + ramp; force = 7; critChance = 0.13; critTimes = 7; lawful = CHECK.has('lawful-weapons') && b === me.bodies[1];
    }
    if (b.baneOfSpirit > t) type = 'force';
    if (!hit) return;
    damage *= me.power * between(0.9, 1.1);
    if (!target.noCritical && rnd() < critChance * (1 - (target.fortification || 0))) damage *= critTimes;
    if (bracers) force += between(10, 23);
    hurt(target, damage, { type, weapon: true, lawful, ignoresDR: bracers }, t);
    if (force) hurt(target, force, { type: 'force', weapon: true }, t);
  }
  const fullAttack = (b, attacks) => { b.standard = t + 6; for (let i = 1; i <= attacks; i++) b.queue.push([t + i * 6 / attacks, i]); b.round++; };

  // ---------- what each build orders ----------
  const act = {
    Azata(b) {
      const target = focus(b.side.foe);
      if (b.joyOfLife === undefined) b.joyOfLife = between(40, 56);
      if (t >= b.free && b.joyOfLife <= t + 0.5) { b.joyOfLife = t + 60; b.free = t + 6; }
      if (t >= b.swift) {
        if (b.smite !== target && b.side.foe.build !== 'Dragon') { b.smite = target; b.swift = t + 6; }
        else if (b.hp < b.max - 60 && b.layOnHands > 0) { b.hp = Math.min(b.max, b.hp + 60); b.layOnHands--; b.swift = t + 6; }
      }
      if (t >= b.standard && t >= b.walk) fullAttack(b, 6);
    },
    Trickster(b) {
      const target = focus(b.side.foe);
      if (t >= b.free && b.trickFate <= t + 0.6 && b.trickFates > 0) { b.trickFates--; b.trickFate = t + 18; b.free = t + 6; }
      if (t >= b.swift && (target.swarm || target.edict > t)) { b.baneOfSpirit = t + 6; b.hp -= 10; b.swift = t + 6; settle(b, t); }
      if (t >= b.standard && t >= b.start + b.walk) fullAttack(b, 4);
    },
    Swarm(b) {
      const target = b.side.foe.main;
      if (b.main && t >= b.swift && target.edict > t) { b.baneOfSpirit = t + 6; b.swift = t + 6; }
      if (t >= b.standard) fullAttack(b, b.attacks);
      if (b.feast === undefined) b.feast = 6;
      if (t >= b.feast) { b.feast += 6; hurt(target, 66 * between(0.85, 1.15), { type: 'physical' }, t); }
    },
    Dragon(b) {
      const me = b.side, boost = b.might > t ? 1.5 : 1;
      if (b.cast && t >= b.cast) { b.cast = 0; area(me, 375, 187, 'R', 59, 'holy', 0.4, { boost, breath: true }); }
      if (allGuarded(me.foe, 0)) return;
      if (t >= b.free) {
        b.free = t + 6;
        if (b.storms > 0) { b.storms--; b.stormBlessing = t + 60; area(me, 780, 390, 'R', 33, 'holy', 0.6); }
        else if (b.meteors > 0) { b.meteors--; area(me, 408, 204, 'R', 39, 'holy', 0.5); }
        else if (b.caustics > 0) { b.caustics--; area(me, 255, 127, 'R', 37, 'holy', 0.5); }
      }
      if (t >= b.swift) { b.swift = t + 6; b.might = t + 6; }
      if (t >= b.standard && !b.cast && !allGuarded(me.foe, 2)) { b.standard = t + 6; b.cast = t + 2; }
    },
    Lich(b) {
      const me = b.side, foe = me.foe;
      const cast = () => {
        if (b.eruptions > 0 && (!focus(foe).noNegative || b.hp < 0.4 * b.max)) { b.eruptions--; area(me, 360, 180, 'W', 39, 'negative', 0.45); b.hp = Math.max(b.hp, Math.min(b.max, b.hp + 360)); b.temp = 72; }
        else if (b.feasts > 0) { b.feasts--; b.temp = Math.max(b.temp || 0, area(me, 126, 126, null, 0, 'unholy', 0.3)); }
        else area(me, 60, 30, 'R', 36, 'divine', 0.4);
      };
      if (b.cast && t >= b.cast) { b.cast = 0; cast(); }
      if (t >= b.free) { b.free = t + 6; cast(); }
      if (t >= b.swift && b.rods > 0) { b.rods--; b.swift = t + 6; cast(); }
      if (t >= b.standard && !b.cast) { b.standard = t + 6; b.cast = t + 2; }
      if (b.summons === undefined) b.summons = b.start + 6;
      if (t >= b.summons) { b.summons += 6; hurt(focus(foe), between(20, 60), { type: 'physical', weapon: true }, t); }
    },
    Aeon(b) {
      const me = b.side, foe = me.foe, target = focus(foe), melee = ['Azata', 'Trickster', 'Swarm'].includes(foe.build);
      const supernova = () => { b.novas--; supernovas.push({ me, next: t, stays: x => (melee ? x === focus(foe) || rnd() < 0.3 : rnd() < 0.4) }); };
      const tsunami = () => { if (b.tsunamis > 0) { b.tsunamis--; area(me, 84, 42, 'R', 43, 'physical', 0.5); } else area(me, 50, 25, 'R', 40, 'divine', 0.4); };
      const zeroState = () => {
        b.zeroStates--;
        for (const x of foe.bodies) {
          if (x.dead) continue;
          x.trickFate = 0; x.images = 0;
          if (x.build !== 'Lich') x.trueSeeing = false;
          if (x.build === 'Azata') x.joyOfLife = 0;
          if (x.build === 'Trickster' || (x.build === 'Lich' && rnd() < 0.7)) x.noCritical = false;
          if (x.build === 'Swarm') x.noNegative = false;
        }
      };
      if (b.cast && t >= b.cast) {
        const hole = b.hole; b.cast = 0; b.hole = false;
        if (!hole) tsunami();
        else if (!save(target, 'R', 32, t)) { hurt(target, 80, { type: 'divine', area: true }, t); target.inPit = t + 60; target.queue.length = 0; }
      }
      if (target.inPit > t) { b.hp = Math.min(b.max, b.hp + 0.3); return; }
      if (b.heals > 0 && t >= b.free && b.hp < 0.55 * b.max) { b.heals--; b.free = t + 6; b.hp = Math.min(b.max, b.hp + 150); }
      if (t >= b.free) { b.free = t + 6; if (b.novas > 0) supernova(); else tsunami(); }
      if (t >= b.move) { b.move = t + 6; if (b.zeroStates > 0 && ['Azata', 'Trickster', 'Lich'].includes(foe.build) && (b.zeroStates > 1 || target.trickFate > t)) zeroState(); else if (b.novas > 0) supernova(); else tsunami(); }
      if (t >= b.swift) {
        if (melee && b.edicts > 0 && b.edict <= t) { b.edicts--; b.edict = t + 30; b.swift = t + 6; }
        else if (b.rods > 0) { b.rods--; b.swift = t + 6; tsunami(); }
      }
      if (t >= b.standard && !b.cast) { b.standard = t + 6; b.hole = b.holes > 0 && target.sv.R < 31 && !(target.trickFate > t); if (b.hole) b.holes--; b.cast = t + (b.hole ? 4 : 2); }
      if (b.summons === undefined) b.summons = b.start + 5;
      if (t >= b.summons) { b.summons += 6; hurt(target, between(40, 110), { type: 'physical', weapon: true }, t); }
    },
  };

  const downAt = new Map();
  while (t < 600 && downAt.size < 2) {
    t += 0.1;
    for (const b of units) {
      if (b.dead && !(b.main && down(b.side))) continue;
      if (t >= b.tick + 6) { b.tick = t; if (b.heal && !b.dead) b.hp = Math.min(b.max, b.hp + b.heal); }
      settle(b, t);
      if (b.burning && t >= b.burning && !b.dead) { hurt(b, 225 * b.side.foe.power, { type: 'fire' }, t); b.burning = save(b, 'R', 59, t) ? 0 : t + 6; }
      if (t < b.start || b.inPit > t) { b.queue.length = 0; continue; }
      if (b.queue.length && b.queue[0][0] <= t) strike(b, b.queue.shift()[1]);
      act[b.build](b);
    }
    for (const n of supernovas) if (t >= n.next) { n.next += 6; for (const x of n.me.foe.bodies) if (!x.dead && n.stays(x)) hurt(x, 34 * n.me.power, { type: 'divine', area: true }, t); }
    for (const s of [X, Y]) if (!downAt.has(s) && down(s)) downAt.set(s, t);
  }
  return [downAt.get(X) || 999, downAt.get(Y) || 999];
}

// ---------- table ----------
const spreadOf = list => { list.sort((p, q) => p - q); return [0.1, 0.5, 0.9].map(q => list[Math.floor(list.length * q)]).map(x => (x >= 999 ? 'never' : x.toFixed(0))).join('/'); };
const builds = Object.keys(MAIN);
console.log(`checks: ${[...CHECK].join(', ') || 'none'}; ${RUNS} runs a pair; seconds needed in the fastest 10%, half and 90% of the runs`);
console.log('pair'.padEnd(20), 'first needs'.padEnd(18), 'second needs'.padEnd(18), 'first is ahead');
for (let i = 0; i < builds.length; i++) for (let j = i + 1; j < builds.length; j++) {
  const firstNeeds = [], secondNeeds = [];
  let ahead = 0;
  for (let n = 0; n < RUNS; n++) {
    const swap = n % 2, result = swap ? duel(builds[j], builds[i]) : duel(builds[i], builds[j]);
    const firstDown = result[swap], secondDown = result[1 - swap];
    firstNeeds.push(secondDown); secondNeeds.push(firstDown);
    ahead += secondDown < firstDown ? 1 : secondDown === firstDown ? 0.5 : 0;
  }
  console.log(`${builds[i]} - ${builds[j]}`.padEnd(20), spreadOf(firstNeeds).padEnd(18), spreadOf(secondNeeds).padEnd(18), `${(100 * ahead / RUNS).toFixed(0)}%`);
}
