// node make-lich-group-rules.js <rules file of Fan Lich, for its general settings> <rules-lich-group.json>
// Fan Lich against several bodies: no Deadly Magic (weapon bodies have no spells to silence), every free, swift and standard action a Feast of Blood
// at the nearest body that is not in Last Stand, Restore Undead below half HP. When the Feasts are gone, everything else that does damage, best first, and last of all his weapon:
// Absolute Death at a main body without Razmir's Mask (300 damage when the Will save succeeds), Tsunami, Explosive Runes (force, no save) and Chain Lightning. It used to end with Negative Eruption, which does nothing to a Dhampir,
// and then he stood still for two minutes.
// The main body of the enemy Swarm comes first, as long as it is not in its Last Stand.
const fs=require('fs'),crypto=require('crypto');const [,,like,out]=process.argv;
const cfg=JSON.parse(fs.readFileSync(like,'utf8').replace(/^\ufeff/,''));const U='cb3a486d-9a35-400a-ab64-9fa6705d22c9';
const id=n=>crypto.createHash('md5').update('group'+n).digest('hex').replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5');
const LS='f419534f15255be49a4f0117bc727cad',MASK='40d4548a8b1f42ba92f70fcc1c50b491',FEASTBUFF='9617ec05fda0a9c4287aa8c7acdc9352';
const c=(Subject,Property,Operator,Value,Value2='',CountOperator=4)=>({Subject,Property,Operator,CountOperator,Value,Value2});
const mask=c(0,2,2,MASK),noMask=c(0,2,3,MASK),low=p=>c(0,0,0,String(p)),noLS=c(0,2,3,LS),slots=(l,n)=>c(0,4,4,String(l),String(n)),fewer=(l,n)=>c(0,4,0,String(l),String(n));
const near=[c(21,18,5,'Far'),c(21,2,3,LS)],medium=[c(21,18,5,'Medium'),c(21,2,3,LS)],bare=c(21,2,3,MASK),nearLS=[c(21,18,5,'Far'),c(21,2,2,LS)],allDown=c(4,2,3,LS,'1',0);
const act=(AbilityId,MetamagicRod)=>({Type:0,AbilityId,FallbackAbilityIds:[],HealMode:0,HealSources:7,HealEnergy:0,Sources:1,SplashMode:0,ToggleMode:0,MetamagicRod,Reservoir:0,WeaponSetIndex:0,MoveWithin:0});
const MAIN='ffc8281f41784aff93465d796a95a99e',AD='7d721be6d74f07f4d952ee8d6f8f44a0@L10',T='d8144161e352ca846a73cf90e85bf9ac@L9#512',ER='ff652882623d43f184eb6abef741e20e',CL='645558d63604747428d55f0dd3a4cb58@L6',RU='a9dbff7a630003d4eafa6c9dd203cb7e@L7',F='edf6e91ca5a468849b8326bcc9c569b2',NE='5c377ad96e3fc4f4d9b74eba9d38f4f8@L9',GM=3,GQ=4,NONE=null;
const rule=(Name,groups,Action,target,cd=0)=>({Id:id(Name),Name,Enabled:true,CooldownRounds:cd,OncePerCombat:false,ConditionGroups:groups.map(Conditions=>({Conditions})),Action,Target:{Type:target,Filter:''},PresetId:null,PackId:null,Uninterruptible:false});
const main=c(21,2,2,MAIN),aim=(own,who)=>[[...own,...who,main],[...own,...who]],spent=[fewer(7,2),fewer(8,1)]; // spent: no Feast of Blood left
const rules=[
 rule('Low HP: Restore Undead, free',[[mask,low(50),noLS,slots(7,1)]],act(RU,NONE),0),
 rule('Low HP: Restore Undead + Greater Quicken Rod',[[noMask,low(50),noLS,slots(7,1)]],act(RU,GQ),0),
 rule('Low HP, level 7 used up: Negative Eruption',[[low(50),noLS,slots(9,1),fewer(7,1)]],act(NE,GQ),0),
 rule('Free: Feast 3 + Grandmaster\'s Rod',aim([mask,slots(7,3)],near),act(F+'@L7#512',GM),21),
 rule('Free: Feast 2 + Grandmaster\'s Rod',aim([mask,slots(8,1)],near),act(F+'@L8#513',GM),21),
 rule('Swift: Feast 2 + Greater Quicken Rod',aim([noMask,slots(8,1)],near),act(F+'@L8#513',GQ),21,1),
 rule('Standard: Feast 1 + Grandmaster\'s Rod',aim([noMask,slots(7,2)],near),act(F+'@L7',GM),21),
 rule('Standard: Feast 2, level 7 used up',aim([noMask,slots(8,1)],near),act(F+'@L8#513',GM),21),
 // two level 9 slots stay for the heal
 rule('Feasts used up, free: Absolute Death at the main body',[[mask,slots(10,1),...spent,main,bare,...near]],act(AD,NONE),17),
 rule('Feasts used up, standard: Absolute Death at the main body',[[noMask,slots(10,1),...spent,main,bare,...near]],act(AD,NONE),17),
 rule('Feasts used up, free: Tsunami',aim([mask,slots(9,3),...spent],near),act(T,GM),21),
 rule('Feasts used up, swift or standard: Tsunami',aim([noMask,slots(9,3),...spent],near),act(T,GQ),21),
 rule('Feasts used up, free: Explosive Runes 4',aim([mask,slots(4,1),...spent],medium),act(ER+'@L4#513',GM),21),
 rule('Feasts used up, free: Explosive Runes 3',aim([mask,slots(3,1),...spent],medium),act(ER+'@L3#512',GM),21),
 rule('Feasts used up, swift or standard: Explosive Runes 4',aim([noMask,slots(4,1),...spent],medium),act(ER+'@L4#513',GQ),21),
 rule('Feasts used up, swift or standard: Explosive Runes 3',aim([noMask,slots(3,1),...spent],medium),act(ER+'@L3#512',GQ),21),
 rule('Feasts used up: up to 20 m for the runes',[[c(21,18,1,'Medium'),c(21,2,3,LS),...spent,fewer(9,3)]],{...act('',NONE),Type:9,MoveWithin:3},17),
 rule('Runes used up: Chain Lightning at a main body without a mask',[[slots(6,1),fewer(4,1),fewer(3,1),...spent,main,bare,...near]],act(CL,GM),17),
 rule('No spells left: attack with the weapon',aim([fewer(4,1),fewer(3,1),fewer(9,3),...spent],near),{...act('',NONE),Type:4,Sources:7},17),
 rule('All in Last Stand: heal',[[low(90),noLS,slots(7,2),allDown]],act(RU,NONE),0,1),
 rule('All in Last Stand: Feast for the temporary HP',[[c(0,2,3,FEASTBUFF),slots(7,3),allDown,...nearLS]],act(F+'@L7',NONE),21),
];
const pets=Object.entries(cfg.CharacterRules).filter(([u,r])=>r.some(x=>/^Pet: attack/.test(x.Name)));
fs.writeFileSync(out,JSON.stringify({...cfg,GlobalRules:[],CharacterRules:{...Object.fromEntries(pets),[U]:rules},TacticsEnabled:{...Object.fromEntries(pets.map(([u])=>[u,true])),[U]:true},RecentBuffGuids:[]},null,2));console.log(rules.length+' rules');
