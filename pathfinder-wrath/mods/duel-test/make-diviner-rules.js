// node make-diviner-rules.js <rules-swarm5.json> <rules-swarm-diviner.json> [lich|sonic|wilting|necro]
// lich: against an incorporeal Lich, whom Tsunami cannot hurt, Meteor Swarm comes first and no Tsunami is cast
// sonic: against Fan Angel, Fan Bow Dragon and Fan Demon, whose damage reduction eats a Tsunami they saved against (0 to 14 damage), the level 8 spells come first: Horrid Wilting with the Grandmaster's Rod
// (unholy, the rod passes the spell resistance) and Shout, Greater (sonic, no spell resistance, half on a save)
// necro: a Swarm built around one spell: Horrid Wilting that is Selective, Bolstered and completely normal in slots of level 7, Empowered too on level 8 and Intensified too on level 9. Whoever is in his Last Stand is kept at 1 HP with the plain casts, the rods wait
// One rule set for every opponent: against the undead, whom Horrid Wilting does not touch, Sunburst in slots of level 8 takes its place, then Meteor Swarm and Dispel Magic, Greater
//   Wrath Tactics casts without a rod, as a standard action, when the rod of a rule is empty. So the standard casts with the Grandmaster's Rod stand before the swift ones with the Greater Quicken Rod.
//   Magic Nullification does not count against a spell whose main target is its own caster (UnitPartSpellResistance.IsImmune). So everybody casts Horrid Wilting (radius 40 feet)
//   on himself within 10 m of him, and the clones walk up to him for that. Farther away only a spell with the Grandmaster's Rod touches him
// wilting: Horrid Wilting in every level 8 slot, on all six bodies. A Fortitude save only halves it, Evasion does not know it, and it is no physical damage: the one spell of his that hurts Fan Ghost
// Fan Diviner, all six bodies: every free, swift and standard action a Selective Tsunami at the enemy main body, then Dispel Magic, Greater and Selective Meteor Swarm. A clone raises the main body with a scroll.
const fs=require('fs'),crypto=require('crypto');const [,,five,out,mode]=process.argv;
const cfg=JSON.parse(fs.readFileSync(five,'utf8').replace(/^\ufeff/,''));const old=Object.values(cfg.CharacterRules);
const like=n=>{for(const r of old)for(const x of r)if(x.Name===n)return x;throw n};
const id=(a,b)=>crypto.createHash('md5').update(a+b).digest('hex').replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5');
const LS='f419534f15255be49a4f0117bc727cad',MASK='40d4548a8b1f42ba92f70fcc1c50b491',T='d8144161e352ca846a73cf90e85bf9ac@L9#256',M='5e36df08c71748f7936bce310181fb71@L9#256',D='f0f761b808dc4b149b08eaf44b99f633@L6>V6d490c80598f1d34bb277735b52d52c1',GM=3,GQ=4,W='08323922485f7e246acb3d2276515526@L8#256',S='fd0d3840c48cafb44bb29e8eb74df204@L8#256';
const c=(Subject,Property,Operator,Value,Value2='',CountOperator=4)=>({Subject,Property,Operator,CountOperator,Value,Value2});
const near=[c(21,18,5,'Far'),c(21,2,3,LS)],mask=c(0,2,2,MASK),noMask=c(0,2,3,MASK),nine=c(0,4,4,'9','1'),eight=c(0,4,4,'8','1');
const act=(AbilityId,MetamagicRod)=>({Type:0,AbilityId,FallbackAbilityIds:[],HealMode:0,HealSources:7,HealEnergy:0,Sources:1,SplashMode:0,ToggleMode:0,MetamagicRod,Reservoir:0,WeaponSetIndex:0,MoveWithin:0});
// the bodies: the rods in their quick slots (g: Grandmaster's Rod, q: Greater Quicken Metamagic Rod). The mask is on clone 1
const B={'2a3c2767-4e18-4f96-a321-456983e13f98':'g','59bc169f-e24b-4120-a07e-93a16df196e7':'gq','7bd99e91-d353-4c9f-b741-11446528fdda':'q','af699aa5-d13c-4ee0-be70-1a926a08f61e':'q','34b3d732-2bd5-44a4-93aa-cd8510e57b40':'q','1fd13281-83ba-4fd3-8a3f-13a192963c76':''};
// necro: the main body is locked or down for most of a fight, so its rod belongs to the clone that stands farthest from it
if(mode==='necro'){B['2a3c2767-4e18-4f96-a321-456983e13f98']='';B['1fd13281-83ba-4fd3-8a3f-13a192963c76']='g'}
const rules={},on={};let first=true;for(const u in B){const rod=B[u],rule=(Name,conds,Action,Type)=>({Id:id(u,Name),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,ConditionGroups:[{Conditions:conds}],Action,Target:{Type,Filter:''},PresetId:null,PackId:null,Uninterruptible:false});
 const copy=n=>({...JSON.parse(JSON.stringify(like(n))),Id:id(u,n)}),r=[];
 if(!first)r.push(copy('Main body dead: Scroll of Resurrection'));first=false;r.push(copy('Swarm Feast on'));
 const P='PointAtConditionTarget',std=rod.includes('g')?GM:null;
 r.push(rule('Free spell of the mask: Tsunami',[mask,nine,...near],act(T,std),P),rule('Free spell of the mask: Meteor Swarm',[mask,nine,...near],act(M,std),P));
 if(rod.includes('q'))r.push(rule('Swift: Tsunami + Greater Quicken Rod',[noMask,nine,...near],act(T,GQ),P),rule('Swift: Meteor Swarm + Greater Quicken Rod',[noMask,nine,...near],act(M,GQ),P));
 r.push(rule('Standard: Tsunami',[noMask,nine,...near],act(T,std),P),...(std?[rule('Standard: Tsunami, rod empty',[noMask,nine,...near],act(T,null),P)]:[]),rule('Tsunami used up: Dispel Magic, Greater',[noMask,c(0,4,4,'6','1'),...near],act(D,null),21),rule('Standard: Meteor Swarm',[noMask,nine,...near],act(M,std),P));
 if(mode==='sonic'){const add=(before,...x)=>r.splice(r.findIndex(y=>y.Name===before),0,...x);
  add('Free spell of the mask: Tsunami',...(std?[rule('Free spell of the mask: Horrid Wilting + Grandmaster\'s Rod',[mask,eight,...near],act(W,std),P)]:[]),rule('Free spell of the mask: Shout, Greater',[mask,eight,...near],act(S,std),P));
  if(rod.includes('q'))add('Swift: Tsunami + Greater Quicken Rod',rule('Swift: Shout, Greater + Greater Quicken Rod',[noMask,eight,...near],act(S,GQ),P));
  add('Standard: Tsunami',...(std?[rule('Standard: Horrid Wilting + Grandmaster\'s Rod',[noMask,eight,...near],act(W,std),P),rule('Standard: Shout, Greater + Grandmaster\'s Rod',[noMask,eight,...near],act(S,std),P)]:[]),rule('Standard: Shout, Greater',[noMask,eight,...near],act(S,null),P));}
 if(mode==='wilting'){const add=(before,...x)=>r.splice(r.findIndex(y=>y.Name===before),0,...x),n='Horrid Wilting';
  add('Free spell of the mask: Tsunami',...(std?[rule('Free spell of the mask: '+n+' + Grandmaster\'s Rod',[mask,eight,...near],act(W,std),P)]:[]),rule('Free spell of the mask: '+n,[mask,eight,...near],act(W,null),P));
  if(rod.includes('q'))add('Swift: Tsunami + Greater Quicken Rod',rule('Swift: '+n+' + Greater Quicken Rod',[noMask,eight,...near],act(W,GQ),P));
  add('Standard: Tsunami',...(std?[rule('Standard: '+n+' + Grandmaster\'s Rod',[noMask,eight,...near],act(W,std),P)]:[]),rule('Standard: '+n,[noMask,eight,...near],act(W,null),P));}
 if(mode==='necro'){const n='Horrid Wilting',far=[near[0]],L=[[9,2881,nine],[8,833,eight],[7,832,c(0,4,4,'7','1')]].map(([l,x,has])=>[l,'08323922485f7e246acb3d2276515526@L'+l+'#'+x,has]);const alive=[c(21,7,3,'Undead'),c(21,7,3,'Construct')],undead=[c(21,7,2,'Undead')],SB='e96424f70ff884947b06f41a765b7658@L8#833',rest=r.splice(0,r.length);r.push(...rest.filter(x=>/Resurrection|Swarm Feast/.test(x.Name)));
  const open=c(21,2,3,'0106ce9e9e79dd447b638d1c0afdb62b'),each=(name,start,where,rod)=>{for(const [l,N,has] of L)r.push(rule(name+' '+n+' '+l+(rod===GQ?' + Greater Quicken Rod':rod?' + Grandmaster\'s Rod':''),[start,has,...where,...alive,...(rod===GM?[]:[open])],act(N,rod),P));if(rod===GM)for(const x of r.slice(-L.length)){const k=x.ConditionGroups[0].Conditions;x.ConditionGroups=[{Conditions:[...k,open]},{Conditions:[...k,c(21,18,1,'Short')]}]}},sun=(name,start,where,rod)=>r.push(rule(name+' Sunburst'+(rod===GQ?' + Greater Quicken Rod':rod?' + Grandmaster\'s Rod':''),[start,eight,...where,...undead],act(SB,rod),P));
  const main=u==='2a3c2767-4e18-4f96-a321-456983e13f98',shut=c(21,2,2,'0106ce9e9e79dd447b638d1c0afdb62b'),own=(name,start,where,rod)=>{for(const [l,N,has] of L)r.push(rule(name+' '+n+' '+l+' around himself, against Magic Nullification'+(rod===GQ?' + Greater Quicken Rod':rod?' + Grandmaster\'s Rod':''),[start,has,c(21,18,5,'Short'),shut,...where,...alive],act(N,rod),'Self'))};
  if(std)each('Free spell of the mask:',mask,near,std);each('Free spell of the mask:',mask,far,null);if(std)each('Standard:',noMask,near,std);if(rod.includes('q'))each('Swift:',noMask,near,GQ);each('Standard:',noMask,far,null);
  const up=[c(21,2,3,LS)];if(!main)r.push(rule('Magic Nullification: up to 10 m, for a '+n+' around himself',[c(21,18,1,'Short'),shut,c(0,4,4,'7','1'),...alive],{...act('',null),Type:'MoveToTarget',MoveWithin:'Short'},'ConditionTarget'));
  if(std)own('Free spell of the mask:',mask,up,std);own('Free spell of the mask:',mask,[],null);if(std)own('Standard:',noMask,up,std);if(rod.includes('q'))own('Swift:',noMask,up,GQ);own('Standard:',noMask,[],null);
  if(std)sun('Free spell of the mask:',mask,near,std);sun('Free spell of the mask:',mask,near,null);if(std)sun('Standard:',noMask,near,std);if(rod.includes('q'))sun('Swift:',noMask,near,GQ);sun('Standard:',noMask,near,null);
  for(const x of rest)if(/Meteor Swarm|Dispel/.test(x.Name)){const y=JSON.parse(JSON.stringify(x));y.Name=y.Name.replace('Tsunami used up: ','Undead: ');y.ConditionGroups[0].Conditions.push(...undead);r.push(y)}}
 rules[u]=mode==='lich'?r.filter(x=>!/Tsunami(?! used up)/.test(x.Name)):r;on[u]=true}
if(mode==='lich')for(const u in rules){const r=rules[u],i=r.findIndex(x=>/^Tsunami used up/.test(x.Name)),[d]=r.splice(i,1);d.Name='Level 9 used up: Dispel Magic, Greater';r.push(d)}
fs.writeFileSync(out,JSON.stringify({...cfg,GlobalRules:[],CharacterRules:rules,TacticsEnabled:on,RecentBuffGuids:[]},null,2));console.log(Object.values(rules).map(r=>r.length).join(' '));
