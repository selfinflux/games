// node summarize-swarm.js <duels.log> [first line]: one line per fight of Fan Swarm against Fan Lich
const fs=require('fs');const L=fs.readFileSync(process.argv[2],'utf8').split(/\r?\n/).slice(+(process.argv[3]||1)-1);
let r=null;const all=[];
for(const l of L){let m;
 if(m=l.match(/--- fight (\d+)\/\d+: (.+) \(host\) v (.+)$/)){r={n:+m[1],host:m[2],guest:m[3],least:Infinity,at:'-',hits:0,sum:0,early:0,feasts:0,heals:0,down:[]};if(/Fan Swarm/.test(l))all.push(r);continue;}
 if(!r)continue;
 if(m=l.match(/t=([\d.]+) Fan(?: Clone \d)? -> Fan Lich: (\d+) damage \(-\), HP left (-?\d+)/)){r.hits++;r.sum+=+m[2];if(+m[1]<=6)r.early+=+m[2];if(+m[3]<r.least){r.least=+m[3];r.at=m[1];}}
 if(/Fan Lich CASTS FeastOfBlood/.test(l))r.feasts++;
 if(/Fan Lich CASTS RestoreUndead/.test(l))r.heals++;
 if(m=l.match(/t=([\d.]+) Fan Lich \+buff LastStandBuffEffect/))r.lichDown=m[1];
 if(m=l.match(/t=([\d.]+) Fan(?: Clone \d)? \+buff LastStandBuffEffect/))r.down.push(m[1]);
 if(m=l.match(/--- RESULT fight \d+: winner (.+) after ([\d.]+) s \((.*)\)/)){r.winner=m[1];r.length=m[2];r.end=m[3];}
}
for(const r of all)console.log(r.winner?`fight ${r.n}: ${r.winner} after ${r.length} s (${r.end}); `
 +`weapon hits ${r.hits}, ${(r.sum/Math.max(1,r.hits)).toFixed(1)} each, ${r.early} in the first 6 s; HP of the Lich at least ${r.least} at ${r.at} s, Last Stand ${r.lichDown||'no'}; `
 +`Feasts ${r.feasts}, heals ${r.heals}; bodies in Last Stand at ${r.down.join(', ')}`:`fight ${r.n}: no result`);
