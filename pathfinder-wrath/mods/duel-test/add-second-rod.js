// node add-second-rod.js <rules file ...>: the two copies of the Grandmaster's Rod have different switches and buffs (3 charges and 6 charges).
// Rules that name the 3-charge rod get a twin for the 6-charge rod, and "no rod is on" then asks for both. Safe to run twice.
const fs = require('fs');
const OLD = { sw: 'afb2e1f96933c22469168222f7dab8fb', buff: 'a46a503886c2a4543ba37efdab408247' };
const NEW = { sw: '32deec61b85a4a39921c94e94cc2554d', buff: 'da75d512f62d4152ade6f3641da21f67' };
const HAS_NOT = 3; // Operator of a condition "does not have this buff"
for (const file of process.argv.slice(2)) {
  const text = fs.readFileSync(file, 'utf8');
  if (text.includes(NEW.sw)) { console.log(file, 'already done'); continue; }
  const j = JSON.parse(text.replace(/^\uFEFF/, '')); let twins = 0, asks = 0;
  const work = rules => { for (let i = 0; i < rules.length; i++) { const r = rules[i]; if (!r || !r.ConditionGroups) continue;
    const body = JSON.stringify(r); let twin = body.includes(OLD.sw);
    for (const g of r.ConditionGroups) for (const c of [...g.Conditions]) if (c.Value === OLD.buff) {
      if (c.Operator === HAS_NOT) { g.Conditions.splice(g.Conditions.indexOf(c) + 1, 0, { ...c, Value: NEW.buff }); asks++; } else twin = true; }
    if (twin) { const t = JSON.parse(JSON.stringify(r).split(OLD.sw).join(NEW.sw).split(OLD.buff).join('@').split(NEW.buff).join(OLD.buff).split('@').join(NEW.buff));
      t.Id = 'e' + t.Id.slice(1); t.Name += ' (6 charges)'; rules.splice(i + 1, 0, t); i++; twins++; } } };
  const walk = o => { if (Array.isArray(o)) { if (o.some(x => x && x.ConditionGroups)) work(o); else o.forEach(walk); } else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
  walk(j);
  const crlf = text.includes('\r\n'); let out = JSON.stringify(j, null, /\n {2}/.test(text) ? 2 : 0); if (crlf) out = out.replace(/\r?\n/g, '\r\n'); if (text.endsWith('\n')) out += crlf ? '\r\n' : '\n';
  fs.writeFileSync(file, out); console.log(file.split(/[\\/]/).pop(), 'twins', twins, 'extra conditions', asks);
}
