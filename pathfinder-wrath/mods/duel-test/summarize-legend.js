// One table row per duel of Fan Legend against Fan Dragon: node summarize-legend.js <duels.log> [first line]
const fs=require("fs");
const lines=fs.readFileSync(process.argv[2],"utf8").split(/\r?\n/).slice(+process.argv[3]||0);
const L="Fan Legend",D="Fan Dragon";let f=null;const all=[];
for(const l of lines){let m;
 if(m=l.match(/--- fight \d+\/\d+: (Fan \w+) \(host\)/))f={host:m[1],hits:0,crits:0,bow:0,arod:0,burn:[],direct:0,min:{},heal:{[L]:0,[D]:0},dead:{[L]:[],[D]:[]},stand:{},swings:{},ones:0};
 if(!f)continue;const t=+(l.match(/ t=([\d.]+)/)||[])[1];
 if(m=l.match(/(Fan \w+) -> (Fan \w+): (\d+) damage \(([^)]*)\), HP left (-?\d+)/)){const [,a,b,x,why,left]=m;if(a===b)continue;f.min[b]=Math.min(f.min[b]??9999,+left);
  if(a===L){if(/Aroden/.test(why))f.arod+=+x;else{f.bow+=+x;f.hits++}}else if(/Burning/.test(why)){if(+x)f.burn.push(+x)}else f.direct+=+x}
 if(m=l.match(/(Fan \w+) healed (\d+) \(Heal\)/))f.heal[m[1]]++;
 if(/Fan Legend save Reflex \d+ v DC \d+: FAILED/.test(l))f.ones++;
 if(m=l.match(/(Fan \w+) \+buff LastStandBuffEffect/))f.stand[m[1]]??=t;
 if(m=l.match(/(Fan \w+) LIFE \w+ -> Dead/))f.dead[m[1]].push(t);
 if(m=l.match(/\[swings\] (Fan \w+): (\d+) \((.*)\)/))f.swings[m[1]]=m[2]+": "+m[3];
 if(m=l.match(/RESULT.*winner (.+?) after ([\d.]+) s/)){f.win=m[1];f.len=+m[2];all.push(f);f=null}}
console.log("| # | Host | Winner | Length | Her Last Stand | She dies at | His Last Stand | He dies at | His lowest HP | His bow | Burning on him | Other damage to him | Heals his / hers | Failed saves |\n|---:|---|---|---:|---:|---|---:|---|---:|---:|---|---:|---|---:|");
const s=x=>x===undefined?"—":x+" s",list=a=>a.length?a.join(" and ")+" s":"—";
all.forEach((x,i)=>console.log(`| ${i+1} | ${x.host} | ${x.win} | ${x.len.toFixed(1)} s | ${s(x.stand[D])} | ${list(x.dead[D])} | ${s(x.stand[L])} | ${list(x.dead[L])} | ${x.min[L]} | ${x.bow} in ${x.hits} hits | ${x.burn.join(" + ")||"—"} | ${x.direct} | ${x.heal[L]} / ${x.heal[D]} | ${x.ones} |`));
const r=g=>{const v=all.map(g).filter(Number.isFinite);return v.length?Math.min(...v)+" to "+Math.max(...v):"-"},med=g=>{const v=all.map(g).filter(Number.isFinite).sort((a,b)=>a-b);const h=v.length>>1;return v.length%2?v[h]:+((v[h-1]+v[h])/2).toFixed(1)};
console.log(`\nduels ${all.length}: ${L} ${all.filter(x=>x.win===L).length}, ${D} ${all.filter(x=>x.win===D).length}; as host ${L} ${all.filter(x=>x.win===L&&x.host===L).length}, ${D} ${all.filter(x=>x.win===D&&x.host===D).length}; length ${r(x=>x.len)}, median ${med(x=>x.len)}; first death of hers ${r(x=>x.dead[D][0])}; his Last Stand in ${all.filter(x=>x.stand[L]).length}, his death in ${all.filter(x=>x.dead[L].length).length}`);
for(const n of [L,D])console.log(n,all.map(x=>x.swings[n]).filter(Boolean).slice(0,3).join(" | "));
