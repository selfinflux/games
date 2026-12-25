// node summarize-turns.js <duels.log> [first line] [last line]: one line per finished duel in turn-based mode
const fs = require('fs');
const [log, first = 1, last] = process.argv.slice(2);
const lines = fs.readFileSync(log, 'utf8').split('\n').slice(first - 1, last && +last);
const all = []; let f = null, m;
for (const line of lines) {
  const l = line.slice(9);                                             // without the time of day
  if (m = l.match(/^--- fight (\d+)\/\d+: (.+) \(host\) v (.+)$/)) {
    f = { n: +m[1], host: m[2], dead: { 'Fan Angel': [], 'Fan Lich': [] }, voice: 0, rolls: 0, feasts: 0, storms: 0, potions: 0, trouble: [] }; continue;
  }
  if (!f) continue;
  if (/\b[Ee]rror|xception|REFUSED|still busy|cannot be aimed|does not start/.test(l)) f.trouble.push(l.trim());
  if (m = l.match(/^t=([\d.]+) (Fan \w+) LIFE (\w+) -> (\w+)/)) { if (m[4] === 'Dead') f.dead[m[2]].push(+m[1]); else if (m[3] === 'Dead') f.back = {}; }
  if (m = l.match(/^-- round \d+, turn of (Fan \w+)/)) { f.turn = m[1]; f.state = true; continue; }
  if (f.state && /^   Fan /.test(l)) {                                 // the first line of a turn: how both stand
    f.state = false; const own = l.trim().split('; ')[0], silenced = /silenced/.test(own);
    if (f.turn === 'Fan Angel') { if (!silenced) f.voice++; if (f.back && f.back.silenced === undefined && !/back from death/.test(own)) f.back.silenced = silenced; }
  }
  if (m = l.match(/^   Deadly Magic (\d) rounds/)) if (f.back && f.back.rounds === undefined) f.back.rounds = +m[1];
  if (/^   (Free|Swift|Standard)/.test(l)) { if (/silencing/.test(l)) f.rolls++; if (/FeastOfBlood/.test(l)) f.feasts++; if (/AngelStorm/.test(l)) f.storms++; }
  if (/^   (Free|Move): PotionOfHeal/.test(l)) f.potions++;
  if (m = l.match(/^--- RESULT fight \d+: (.*?) after ([\d.]+) s/)) { f.result = m[1]; f.length = +m[2]; all.push(f); f = null; }
}
const count = {};
for (const x of all) {
  const key = `${x.host} hosts: ${x.result}`; count[key] = (count[key] || 0) + 1;
  console.log(`#${x.n} host ${x.host} | ${x.result} ${x.length} s | Angel dead at ${x.dead['Fan Angel'].join(', ') || '-'} | Lich dead at ${x.dead['Fan Lich'].join(', ') || '-'}`
    + ` | after her return ${x.back ? (x.back.silenced === undefined ? 'no turn' : x.back.silenced ? 'silenced' : 'she can cast') + `, he has ${x.back.rounds} rounds of Deadly Magic` : '-'}`
    + ` | her turns with a voice ${x.voice} | silences ${x.rolls}, Feasts ${x.feasts}, Storms ${x.storms}, potions ${x.potions}${x.trouble.length ? ' | TROUBLE ' + x.trouble.slice(0, 3).join(' / ') : ''}`);
}
console.log(count);
