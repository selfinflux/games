// node add-raise-clones.js <rules in> <class of the bodies, e.g. Magus> <rules out>
// Adds "A clone is dead: Scroll of Resurrection" to every body of a Swarm, right after the rule for the main body.
// The clones are pets for the game (UnitPartPet), so a rule for allies who are not pets never finds them. But they are in the party as companions, and that is all the scroll asks for
// (AbilityTargetIsDeadCompanion, read on 2026-12-28). The class keeps the animal companion out.
const fs=require('fs'),crypto=require('crypto');const [,,from,cls,to]=process.argv;const RAISE='80a1a388ee938aa4e90d427ce9a7a3e9',NAME='A clone is dead: Scroll of Resurrection';
const cfg=JSON.parse(fs.readFileSync(from,'utf8').replace(/^\ufeff/,'')),all=Object.entries(cfg.CharacterRules);
const c=(Property,Operator,Value)=>({Subject:1,Property,Operator,CountOperator:4,Value,Value2:''}),is=r=>/^Main body dead: Scroll of Resurrection/.test(r.Name);
const model=all.flatMap(([,r])=>r).find(is);if(!model)throw new Error('no rule for the main body to copy from');
let n=0;for(const [id,rules] of all){if(rules.some(r=>r.Name===NAME))continue;const at=rules.findIndex(is);if(at<0&&rules.length&&!all.some(([o,r])=>o!==id&&r.some(is)))continue;
 const h=crypto.createHash('md5').update(id+NAME).digest('hex').replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5');
 rules.splice(at+1,0,{...JSON.parse(JSON.stringify(model)),Id:h,Name:NAME,ConditionGroups:[{Conditions:[c(0,5,'0'),c(26,2,'true'),c(17,2,'class:'+cls),c(37,3,RAISE)]}]});n++}
fs.writeFileSync(to,JSON.stringify(cfg,null,2));console.log(n+' bodies');
