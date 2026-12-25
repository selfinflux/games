// The table of a series of Fan Trickster for the README: node summarize-trickster.js <duels.log> "<trial name>"
const fs=require("fs");const [,,file,trial]=process.argv;const L=fs.readFileSync(file,"utf8").split(/\r?\n/);
let from=-1;L.forEach((l,i)=>{if(l.includes(`=== trial "${trial}"`))from=i});if(from<0)throw new Error("no such trial");
const ME="Fan Trickster";let f=null;const out=[];
for(const [i,l] of L.slice(from).entries()){let m;if(i&&l.includes("=== trial \""))break;
 if(m=l.match(/--- fight (\d+)\//)){f={n:+m[1],host:l.match(/: (.+?) \(host\)/)[1],hits:0,dmg:0,crit:0,took:0,foe:[],me:[],pot:0};f.foeName=l.includes("(host) v ")?[l.match(/: (.+?) \(host\) v (.+)$/)[1],l.match(/\(host\) v (.+)$/)[1]].find(x=>x!==ME):"";out.push(f);continue}
 if(!f||f.win)continue;const t=(l.match(/t=([\d.]+)/)||[])[1];
 if(m=l.match(/Fan Trickster -> (.+?): (\d+) damage/)){f.hits++;f.dmg+=+m[2];if(+m[2]>300)f.crit++}
 else if(m=l.match(/-> Fan Trickster: (\d+) damage/))f.took+=+m[1];
 else if(m=l.match(/ (Fan \w+) LIFE \w+ -> (Dead|Unconscious)/)){const a=m[1]===ME?f.me:f.foe;if(m[2]==="Unconscious")a.push(t+" s (unconscious)");else{if(a.length&&/unconscious/.test(a[a.length-1])&&t-parseFloat(a[a.length-1])<18)a.pop();a.push(t+" s")}}
 else if(/Fan Trickster \+buff .*LastStand/i.test(l)&&!f.ls)f.ls=t;
 else if(m=l.match(/RESULT fight \d+: winner (.+?) after ([\d.]+) s/)){f.win=m[1];f.t=+m[2]}}
const done=out.filter(x=>x.win);
console.log("| # | Host | Winner | Length | She dies at | His Last Stand | He dies at | His blows | Of them above 300 | Damage to him |\n|---:|---|---|---:|---|---:|---|---:|---:|---:|");
for(const x of done)console.log(`| ${x.n} | ${x.host} | ${x.win===ME?"**"+ME+"**":x.win} | ${x.t.toFixed(1)} s | ${x.foe.join(", ")||"—"} | ${x.ls?x.ls+" s":"—"} | ${x.me.join(", ")||"—"} | ${x.dmg} in ${x.hits} hits | ${x.crit} | ${x.took} |`);
const w=done.filter(x=>x.win===ME),q=done.filter(x=>x.win==="draw"),med=a=>{a=[...a].sort((x,y)=>x-y);return a.length?a.length%2?a[a.length>>1]:(a[a.length/2-1]+a[a.length/2])/2:0};
console.log(`\n${ME} ${w.length}, draws ${q.length}, opponent ${done.length-w.length-q.length} of ${done.length}; median ${med(done.map(x=>x.t)).toFixed(1)} s (his wins ${med(w.map(x=>x.t)).toFixed(1)}, his losses ${med(done.filter(x=>!w.includes(x)&&!q.includes(x)).map(x=>x.t)).toFixed(1)}); above 300: ${done.reduce((a,x)=>a+x.crit,0)} of ${done.reduce((a,x)=>a+x.hits,0)} hits; as host ${w.filter(x=>x.host===ME).length}, as guest ${w.filter(x=>x.host!==ME).length}; first life taken in ${done.filter(x=>x.foe.length).length}`);
