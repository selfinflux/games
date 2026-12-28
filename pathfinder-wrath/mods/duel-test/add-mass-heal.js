// Lets the clones of a Swarm keep their main body alive: node add-mass-heal.js <rules in> <rules out> [HP of the main body in percent, default 75] [HP of a clone in percent, default 0 = never]
// Scroll of Heal, Mass: 170 HP for every friend within 9 m of the target, a standard action. In a duel of two Swarms the weapons do about 4 damage a hit, so the action is free for it.
const fs=require('fs'),crypto=require('crypto');const [,,from,to,main='75',clone='0']=process.argv,HEAL='867524328b54f25488d371214eea0d90',RISE='Main body dead: Scroll of Resurrection';
const cfg=JSON.parse(fs.readFileSync(from,'utf8').replace(/^\ufeff/,''));let n=0;
const c=(Subject,Property,Operator,Value)=>({Subject,Property,Operator,CountOperator:4,Value,Value2:''});
for(const u in cfg.CharacterRules){const r=cfg.CharacterRules[u],i=r.findIndex(x=>x.Name===RISE);if(i<0)continue;
 const make=(Name,conds)=>{const x=JSON.parse(JSON.stringify(r[i]));return {...x,Id:crypto.createHash('md5').update('HEAL'+u+Name).digest('hex').replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5'),Name,ConditionGroups:[{Conditions:[...conds,c(5,14,2,'true')]}],Action:{...x.Action,AbilityId:HEAL}}};
 const more=[make('Main body below '+main+'% HP: Scroll of Heal, Mass',[c(1,0,5,main),c(1,26,2,'false')])];if(+clone)more.push(make('A clone below '+clone+'% HP: Scroll of Heal, Mass',[c(1,0,5,clone),c(1,26,2,'true')]));
 r.splice(i+1,0,...more);n++}
fs.writeFileSync(to,JSON.stringify(cfg,null,2));console.log(to,n,'clones read the scroll');
