// One table row per duel of Fan Dragon against Fan Lich: node summarize-dragon.js <duels.log> [first line]
const fs=require('fs');
const lines=fs.readFileSync(process.argv[2],'utf8').split(/\r?\n/).slice(+process.argv[3]||0);
let f=null,n=0;const all=[];
for(const l of lines){let m;
 if(m=l.match(/=== trial "([^"]*)/)){console.log('\n'+m[1]+'\n\n| # | Host | Winner | Length | Her first breath | He is in Last Stand from | He dies at | Damage he deals | Her lowest HP | Potions |\n|---:|---|---|---:|---|---:|---:|---:|---:|---:|');n=0;}
 if(m=l.match(/--- fight \d+\/\d+: (Fan \w+) \(host\)/))f={host:m[1],br:[],n:0,dl:0,feasts:0,min:null,pot:0,burn:[],storm:[],stormDmg:0,brSave:[],ini:{}};
 if(!f)continue;const t=(l.match(/ t=([\d.]+)/)||[])[1];
 if(m=l.match(/initiative (Fan \w+): (\d+)/))f.ini[m[1]]=+m[2];
 if(/Fan Dragon CASTS GoldenDragonBreath/.test(l))f.n++;
 if(m=l.match(/Fan Dragon -> Fan Lich: (\d+) damage \((\w+)\)/)){if(m[2]==='GoldenDragonBreathAbility'){if(f.n===1)f.br.push(m[1]);}else if(/Burning/.test(m[2]))f.burn.push(+m[1]);else if(/Ultimate/.test(m[2]))f.stormDmg+=+m[1];}
 if(m=l.match(/Fan Lich save Reflex (\d+) v DC (\d+): (\w+) \((\w+)\)/))(/Ultimate/.test(m[4])?f.storm:f.brSave).push(m[3]);
 if(m=l.match(/Fan Lich -> Fan Dragon: (\d+) damage .*HP left (-?\d+)/)){f.dl+=+m[1];f.feasts++;f.min=f.min===null?+m[2]:Math.min(f.min,+m[2]);}
 if(/Fan Lich \+buff LastStandBuffEffect/.test(l))f.ls=t;
 if(/Fan Dragon \+buff LastStandBuffEffect/.test(l))f.dls=t;
 if(m=l.match(/(Fan \w+) LIFE \w+ -> Dead/))(f.dead??={})[m[1]]=t;
 if(/Fan Dragon CASTS Heal /.test(l))f.pot++;
 if(/Fan Dragon \+buff DeadlyMagicEffect/.test(l))f.sil??=t;
 if(m=l.match(/RESULT.*winner (Fan \w+) after ([\d.]+) s/)){n++;f.win=m[1];f.len=+m[2];all.push(f);
  console.log(`| ${n} | ${f.host} | ${f.win} | ${f.len.toFixed(1)} s | ${f.br.join(' + ')||'—'} | ${f.ls?f.ls+' s':'—'} | ${f.dead?.['Fan Lich']?f.dead['Fan Lich']+' s':'—'} | ${f.dl} | ${f.min??'—'} | ${f.pot} |`);f=null;}
}
const r=(g)=>{const v=all.map(g).filter(x=>x!=null&&!isNaN(x));return v.length?Math.min(...v)+' to '+Math.max(...v):'-'};
const fl=a=>all.flatMap(a);
console.log(`\nduels ${all.length}; won by Fan Dragon ${all.filter(x=>x.win==='Fan Dragon').length}; length ${r(x=>x.len)}; breaths ${r(x=>x.n)}; his damage ${r(x=>x.dl)} in ${r(x=>x.feasts)} hits; her lowest HP ${r(x=>x.min)}; burning ${Math.min(...fl(x=>x.burn))} to ${Math.max(...fl(x=>x.burn))} (${fl(x=>x.burn).length} ticks); storm saves ${fl(x=>x.storm).join(' ')} damage ${r(x=>x.stormDmg)}; breath and burning saves failed ${fl(x=>x.brSave).filter(x=>x==='FAILED').length} of ${fl(x=>x.brSave).length}; silenced from ${r(x=>+x.sil)}; her Last Stand ${all.filter(x=>x.dls).length}; initiative her ${r(x=>x.ini['Fan Dragon'])}, him ${r(x=>x.ini['Fan Lich'])}`);
