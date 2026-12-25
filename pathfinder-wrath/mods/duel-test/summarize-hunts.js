// One table row per group of monsters from duels.log: node summarize-hunts.js <duels.log> [first line]
const fs=require("fs");const lines=fs.readFileSync(process.argv[2],"utf8").split(/\r?\n/).slice(+(process.argv[3]||1)-1);
const NAMES={GoldenDragonBreathAbility:"Breath",DragonUltimateApsu:"Dragon Storm",DragonWrath:"Dragon Wrath",DragonMight:"Dragon Might",DragonPride:"Dragon Pride",FireStorm:"Fire Storm",Sunburst:"Sunburst",Heal:"Heal",PotionOfHeal:"Potion of Heal"};
let mobs=[];console.log("| Group | Enemies | Won after | Her lowest HP | Damage she took | Damage she dealt | She cast |\n|---|---|---:|---:|---:|---:|---|");
for(const l of lines){let m;
 if(/=== hunt "/.test(l)||/ wave /.test(l))mobs=[];
 if(m=l.match(/ enemy (\S+) CR (-?\d+): HP (\d+)/))mobs.push(`CR ${m[2]}, ${m[3]} HP`);
 if(m=l.match(/--- HUNT (.+?) (\d+)\/(\d+): (.+?);.*?lowest (-?\d+), deaths (\d+), dealt (\d+), taken (\d+).*?casts (.*?); slots/)){
  const n={};mobs.forEach(x=>n[x]=(n[x]||0)+1);
  const casts=m[9].split(", ").map(x=>x.match(/(\S+) (\d+)/)).filter(x=>x&&NAMES[x[1]]).map(x=>`${NAMES[x[1]]} ${x[2]}`).join(", ");
  console.log(`| ${m[1]}${m[3]>1?`, group ${m[2]}`:""} | ${Object.entries(n).map(([k,v])=>`${v} × ${k}`).join("; ")} | ${m[4].replace("won after ","")} | ${m[5]} | ${m[8]} | ${m[7]} | ${casts} |`);mobs=[];}
}
