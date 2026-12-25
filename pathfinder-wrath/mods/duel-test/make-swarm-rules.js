// node make-swarm-rules.js <party.json of a save of the Swarm> <any rules file of Wrath Tactics, for its general settings> <rules-swarm.json>
// Rules for the six bodies of Fan Swarm: Arcane Accuracy whenever the swift action is free, and full attacks on the nearest enemy.
const fs=require('fs'),crypto=require('crypto');const [,,party,like,out]=process.argv;
const p=JSON.parse(fs.readFileSync(party,'utf8').replace(/^\ufeff/,''));const cfg=JSON.parse(fs.readFileSync(like,'utf8').replace(/^\ufeff/,''));
const id=(a,b)=>{const h=crypto.createHash('md5').update(a+b).digest('hex');return h.replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5');};
const cond=(Subject,Property,Operator,Value,Value2='',CountOperator=4)=>({Subject,Property,Operator,CountOperator,Value,Value2});
const act=(Type,AbilityId='',Sources=7)=>({Type,AbilityId,FallbackAbilityIds:[],HealMode:0,HealSources:7,HealEnergy:0,Sources,SplashMode:0,ToggleMode:0,MetamagicRod:null,Reservoir:0,WeaponSetIndex:0,MoveWithin:0});
const rule=(u,Name,conds,Action,Target)=>({Id:id(u,Name),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,ConditionGroups:conds.map(Conditions=>({Conditions})),Action,Target:{Type:Target,Filter:''},PresetId:null,PackId:null,Uninterruptible:false});
const units=p.m_EntityData.filter(e=>/UnitEntityData/.test(e.$type));
const rules={},on={};
for(const u of units){const k=u.UniqueId;on[k]=true;rules[k]=[
 rule(k,'Swift action free: Arcane Accuracy',[[cond(21,18,5,'Medium')]],act(1,'1b7fb8120390ca24c9da98ce87780b7f',1),0),
 rule(k,'Full attack on the nearest enemy',[[cond(21,1,4,'0'),cond(21,18,5,'Far')]],act(4),17)];}
fs.writeFileSync(out,JSON.stringify({...cfg,GlobalRules:[],CharacterRules:rules,TacticsEnabled:on,RecentBuffGuids:[]},null,2));
console.log(units.map(u=>u.UniqueId+' '+u.Descriptor.CustomName+' '+rules[u.UniqueId].length).join('\n'));
