// One table row per duel of Fan Bow Dragon: node summarize-dragon-bow.js <duels.log> [first line] [opponent]
const fs=require("fs");
const lines=fs.readFileSync(process.argv[2],"utf8").split(/\r?\n/).slice(+process.argv[3]||0);
const A="Fan Bow Dragon",B=process.argv[4]||"Fan Legend",N="(Fan Bow Dragon|Fan \\w+)",re=s=>new RegExp(s.replace(/@/g,N));
const HOST=re("--- fight \\d+/\\d+: @ \\(host\\)"),DMG=re("@ -> @: (\\d+) damage"),BACK=re("@ healed (\\d+) \\(-\\)"),HEAL=re("@ healed (\\d+) \\((Heal|RestoreUndead|NegativeEruption|TsunamiDamage)"),STAND=re("@ \\+buff LastStandBuffEffect"),MUTE=re("@ \\+buff (ThrowingAxeOfSilenceBuff|DeadlyMagicEffectBuff)"),DEAD=re("@ LIFE \\w+ -> Dead"),WON=/RESULT.*winner (.+?) after ([\d.]+) s/;
let f=null,trial="";const all=[];
for(const l of lines){let m;
 if(m=l.match(/=== trial "([^"]+)"/))trial=m[1];
 if(m=l.match(HOST))f={trial,host:m[1],dmg:{[A]:0,[B]:0},hits:{[A]:0,[B]:0},first:{[A]:0,[B]:0},stand:{},revive:{[A]:[],[B]:[]},dead:{},mute:{[A]:[],[B]:[]},heal:{[A]:0,[B]:0}};
 if(!f)continue;const t=+(l.match(/ t=([\d.]+)/)||[])[1];
 if(m=l.match(DMG)){if(m[1]!==m[2]){f.dmg[m[1]]=(f.dmg[m[1]]||0)+ +m[3];f.hits[m[1]]++;if(t<6.5)f.first[m[1]]+= +m[3]}}
 if(m=l.match(BACK))if(+m[2]>200)f.revive[m[1]].push(t);
 if(m=l.match(HEAL))f.heal[m[1]]++;
 if(m=l.match(STAND))f.stand[m[1]]??=t;
 if(m=l.match(MUTE))f.mute[m[1]].push(t);
 if(m=l.match(DEAD))f.dead[m[1]]=t;
 if(m=l.match(WON)){f.win=m[1];f.len=+m[2];all.push(f);f=null}}
const s=x=>x===undefined?"—":x+" s",list=a=>a.length?a.join(", ")+" s":"—";
console.log(`| # | Trial | Host | Winner | Length | Damage she / other | In the first 6.5 s | Her Last Stand / back from 0 HP | ${B}: Last Stand / back | Heals she / other |\n|---:|---|---|---|---:|---:|---:|---|---|---:|`);
all.forEach((x,i)=>console.log(`| ${i+1} | ${x.trial} | ${x.host} | ${x.win} | ${x.len.toFixed(1)} s | ${x.dmg[A]} / ${x.dmg[B]} | ${x.first[A]} / ${x.first[B]} | ${s(x.stand[A])} / ${list(x.revive[A])} | ${s(x.stand[B])} / ${list(x.revive[B])} | ${x.heal[A]} / ${x.heal[B]} |`));
for(const t of [...new Set(all.map(x=>x.trial))]){const v=all.filter(x=>x.trial===t);console.log(`${t}: ${v.length} duels, ${A} ${v.filter(x=>x.win===A).length}, ${B} ${v.filter(x=>x.win===B).length}`)}
