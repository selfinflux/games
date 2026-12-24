// node summarize-log.js <duels.log> [first line]: one line per finished fight
const fs=require('fs');const L=fs.readFileSync(process.argv[2],'utf8').split('\n').slice(+(process.argv[3]||1)-1);
let f=null;const all=[];
for(const l0 of L){const l=l0.slice(9);let m;
 if(m=l.match(/^--- fight (\d+)\/\d+: (.+) \(host\) v (.+)$/)){f={n:+m[1],host:m[2],guest:m[3],ev:[],dmg:{},n1:{},sil:0,first:{},init:{}};continue;}
 if(!f)continue;
 if(m=l.match(/^t=([\d.]+) (.*)$/)){const t=+m[1],e=m[2];
  let q;if(q=e.match(/^(.+) -> (.+): (\d+) damage \((.+?)\)/)){f.dmg[q[1]]=(f.dmg[q[1]]||0)+ +q[3];f.first[q[1]]??=t;}
  if(q=e.match(/^(Fan \w+) CASTS (\S+)/)){const k=q[1]+':'+q[2].replace('AngelStormOfJusticeAbility','Storm');if(!/HealCast/.test(k))f.n1[k]=(f.n1[k]||0)+1;}
  if(/Fan Angel -buff AngelPhoenixGiftBuff/.test(e))f.ev.push(t+' Phoenix');
  if(/PlayersPhylacteryBuff/.test(e)&&/\+/.test(e))f.ev.push(t+' Phylactery');
  if(q=e.match(/^Fan (\w+) \+buff LastStandBuffEffect/))f.ev.push(t+' LastStand '+q[1]);
  if(/Fan Angel \+buff DeadlyMagicEffectBuff/.test(e)&&!f.sil){f.sil=1;f.ev.push(t+' Angel silenced');}
  if(/Fan Lich \+buff DeadlyMagicEffectBuff/.test(e))f.ev.push(t+' Lich silenced');
  if(q=e.match(/^Fan (\w+) LIFE (\w+) -> (\w+)/))f.ev.push(t+' '+q[1]+' '+q[3]);
  if(q=e.match(/^Fan (\w+) healed (\d+) \(RestoreUndead\)/))f.ev.push(t+' Restore '+q[2]);
  if(q=e.match(/^Fan (\w+) save (\w+) (\d+) v DC (\d+): FAILED \((.+)\)/))f.ev.push(t+' '+q[1]+' fails '+q[2]+' '+q[5]);}
 if(m=l.match(/^--- RESULT fight \d+: winner (.+) after ([\d.]+) s/)){f.win=m[1];f.len=+m[2];all.push(f);f=null;}}
const c={};for(const x of all){c[x.host+' hosts: '+x.win+' wins']=(c[x.host+' hosts: '+x.win+' wins']||0)+1;
 console.log(`#${x.n} host ${x.host} | WIN ${x.win} ${x.len}s | ${x.ev.join(', ')} | ${JSON.stringify(x.n1)} | dmg ${JSON.stringify(x.dmg)}`);}
console.log(c);
