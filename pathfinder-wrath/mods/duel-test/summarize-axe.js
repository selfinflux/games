// One table row per duel of Fan Axe: node summarize-axe.js <duels.log> [first line] [opponent]
const fs=require("fs");
const lines=fs.readFileSync(process.argv[2],"utf8").split(/\r?\n/).slice(+process.argv[3]||0);
const A="Fan Axe",B=process.argv[4]||"Fan Lich";let f=null,trial="";const all=[];
for(const l of lines){let m;
 if(m=l.match(/=== trial "([^"]+)"/))trial=m[1];
 if(m=l.match(/--- fight \d+\/\d+: (Fan \w+) \(host\)/))f={trial,host:m[1],dmg:{[A]:0,[B]:0},hits:0,first:0,stand:{},revive:{[A]:[],[B]:[]},dead:{},mute:{[A]:[],[B]:[]},heal:{[A]:0,[B]:0},acc:0};
 if(!f)continue;const t=+(l.match(/ t=([\d.]+)/)||[])[1];
 if(m=l.match(/(Fan \w+) -> (Fan \w+): (\d+) damage/)){if(m[1]!==m[2]){f.dmg[m[1]]=(f.dmg[m[1]]||0)+ +m[3];if(m[1]===A){f.hits++;if(t<7)f.first++}}}
 if(m=l.match(/(Fan \w+) healed (\d+) \(-\)/))if(+m[2]>200)f.revive[m[1]].push(t);
 if(m=l.match(/(Fan \w+) healed (\d+) \((Heal|RestoreUndead|NegativeEruption|TsunamiDamage)/))f.heal[m[1]]++;
 if(m=l.match(/(Fan \w+) \+buff LastStandBuffEffect/))f.stand[m[1]]??=t;
 if(m=l.match(/(Fan \w+) \+buff (ThrowingAxeOfSilenceBuff|DeadlyMagicEffectBuff)/))f.mute[m[1]].push(t);
 if(m=l.match(/(Fan \w+) LIFE \w+ -> Dead/))f.dead[m[1]]=t;
 if(m=l.match(/RESULT.*winner (.+?) after ([\d.]+) s/)){f.win=m[1];f.len=+m[2];all.push(f);f=null}}
const s=x=>x===undefined?"—":x+" s",list=a=>a.length?a.join(", ")+" s":"—";
console.log(`| # | Trial | Host | Winner | Length | His hits, first 7 s / all | ${B} silenced at | ${B} back from 0 HP | ${B} Last Stand | His Last Stand | Heals his / other |\n|---:|---|---|---|---:|---:|---|---|---:|---:|---:|`);
all.forEach((x,i)=>console.log(`| ${i+1} | ${x.trial} | ${x.host} | ${x.win} | ${x.len.toFixed(1)} s | ${x.first} / ${x.hits} | ${list(x.mute[B])} | ${list(x.revive[B])} | ${s(x.stand[B])} | ${s(x.stand[A])} | ${x.heal[A]} / ${x.heal[B]} |`));
for(const t of [...new Set(all.map(x=>x.trial))]){const v=all.filter(x=>x.trial===t);console.log(`${t}: ${v.length} duels, ${A} ${v.filter(x=>x.win===A).length}, ${B} ${v.filter(x=>x.win===B).length}`)}
