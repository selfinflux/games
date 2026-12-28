// node make-angel-group-rules.js <rules-angel-lawful.json> <out.json>
// Fan Angel in a long fight, against several bodies above all: what she does when her Storms of Justice are used up.
// Seen on 2026-12-28: after 50 seconds she only healed herself and shot now and then, with about 20 slots of levels 4 to 7 left.
//   Blade of the Sun (level 4: 1d8 holy per 2 caster levels in a line of 60 feet, no save, no spell resistance, aimed at a point, so Razmir's Mask does not turn it back) takes those of
//     level 5 (Empowered and Bolstered) and level 4 (Bolstered). Level 7 stays empty: Persistent is not allowed for it, and no spell of that level hurts the bodies of a Swarm.
//   While she holds the Sword of Heaven, Speed of Light quickens every spell up to level 7: one free cast by Razmir's Mask and one swift cast each round. Level 6 stays for Heal.
//   On a Swarm's body it does 150 to 280 damage, the ray of the Sun Form 54 and the Bolt of Justice 110: so it comes before both.
//   When no spell is left she attacks with the weapon in her hand.
// The two metamagic versions have to be in her book ("Versions" of a duel, or "Study" of a gear list): cc8be337fff61284caabe3340fc48294#513@5, #512@4
const fs=require('fs'),crypto=require('crypto');const [,,from,out]=process.argv;
const cfg=JSON.parse(fs.readFileSync(from,'utf8').replace(/^\ufeff/,''));const [id,rules]=Object.entries(cfg.CharacterRules).find(([,r])=>r.some(x=>/^Free cast: Storm Bolstered/.test(x.Name)));
const model=rules.find(r=>/^Free cast: Storm Bolstered, last slots/.test(r.Name)),SWORD='f5f500d6a2a39fc4181af32ad79af488',MASK='40d4548a8b1f42ba92f70fcc1c50b491',LS='f419534f15255be49a4f0117bc727cad',SILENT='f23c2a086af9ccd45b8d1903601b9a99',BACK='12f2f2cf326dfd743b2cce5b14e99b3c',BLADE='cc8be337fff61284caabe3340fc48294';
const words=typeof model.ConditionGroups[0].Conditions[0].Subject==='string';                       // the files of the mod write the names of the enums, others their numbers
const N={Subject:{Self:0,EnemyNearest:21},Property:{HasBuff:2,SpellSlotsAtLevel:4,WithinRange:18},Operator:{LessThan:0,Equal:2,NotEqual:3,GreaterOrEqual:4,LessOrEqual:5}},n=(k,v)=>words?v:N[k][v];
const c=(s,p,o,Value,Value2='')=>({...model.ConditionGroups[0].Conditions[0],Subject:n('Subject',s),Property:n('Property',p),Operator:n('Operator',o),Value,Value2});
const make=(Name,conds,action,target)=>({...JSON.parse(JSON.stringify(model)),Id:crypto.createHash('md5').update(id+Name).digest('hex').replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5'),Name,ConditionGroups:[{Conditions:conds}],Action:{...model.Action,...action},...(target===undefined?{}:{Target:{...model.Target,Type:target}})});
const gone=l=>c('Self','SpellSlotsAtLevel','LessThan',String(l),'1'),has=l=>c('Self','SpellSlotsAtLevel','GreaterOrEqual',String(l),'1');
const base=[c('Self','HasBuff','NotEqual',SILENT),gone(8),c('EnemyNearest','WithinRange','LessOrEqual','Medium'),c('EnemyNearest','HasBuff','NotEqual',LS)];
const when={'free':[c('Self','HasBuff','Equal',MASK)],'swift':[c('Self','HasBuff','NotEqual',MASK),c('Self','HasBuff','Equal',SWORD)],'standard':[c('Self','HasBuff','NotEqual',MASK),c('Self','HasBuff','NotEqual',SWORD)]};
const add=[];for(const [how,own] of Object.entries(when))for(const [l,m] of [[5,513],[4,512]])add.push(make(`Storms used up, ${how}: Blade of the Sun ${l}`,[...own,has(l),...base],{AbilityId:`${BLADE}@L${l}#${m}`,MetamagicRod:null}));
// "The singer is below 0 HP: shoot" is an attack with the weapon in her hand. A file without the lawful crossbow has no such rule
const swing=rules.find(r=>/shoot$/.test(r.Name))||{Action:{...model.Action,Type:words?"AttackTarget":4,AbilityId:"",MetamagicRod:null},Target:{...model.Target,Type:words?"EnemyNearest":4}};
const last=make('No spells left: attack with the weapon',[gone(8),gone(5),gone(4),c('EnemyNearest','WithinRange','LessOrEqual','Far'),c('EnemyNearest','HasBuff','NotEqual',LS)],swing.Action);last.Action=JSON.parse(JSON.stringify(swing.Action));last.Target=JSON.parse(JSON.stringify(swing.Target));
const at=rules.findIndex(r=>/^Swift cast: Bolt of Justice/.test(r.Name));if(at<0)throw new Error('no place for the new rules');rules.splice(at,0,...add);rules.push(last);
fs.writeFileSync(out,JSON.stringify(cfg,null,2));console.log(rules.length+' rules, '+(add.length+1)+' new');
