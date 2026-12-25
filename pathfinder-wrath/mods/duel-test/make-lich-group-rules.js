// node make-lich-group-rules.js <rules file of Fan Lich, for its general settings> <rules-lich-group.json>
// Fan Lich against several bodies: no Deadly Magic (weapon bodies have no spells to silence), every free, swift and standard action a Feast of Blood
// at the nearest body that is not in Last Stand, Restore Undead below half HP.
const fs=require('fs'),crypto=require('crypto');const [,,like,out]=process.argv;
const cfg=JSON.parse(fs.readFileSync(like,'utf8').replace(/^\ufeff/,''));const U='cb3a486d-9a35-400a-ab64-9fa6705d22c9';
const id=n=>crypto.createHash('md5').update('group'+n).digest('hex').replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5');
const LS='f419534f15255be49a4f0117bc727cad',MASK='40d4548a8b1f42ba92f70fcc1c50b491',FEASTBUFF='9617ec05fda0a9c4287aa8c7acdc9352';
const c=(Subject,Property,Operator,Value,Value2='',CountOperator=4)=>({Subject,Property,Operator,CountOperator,Value,Value2});
const mask=c(0,2,2,MASK),noMask=c(0,2,3,MASK),low=p=>c(0,0,0,String(p)),noLS=c(0,2,3,LS),slots=(l,n)=>c(0,4,4,String(l),String(n)),fewer=(l,n)=>c(0,4,0,String(l),String(n));
const near=[c(21,18,5,'Far'),c(21,2,3,LS)],nearLS=[c(21,18,5,'Far'),c(21,2,2,LS)],allDown=c(4,2,3,LS,'1',0);
const act=(AbilityId,MetamagicRod)=>({Type:0,AbilityId,FallbackAbilityIds:[],HealMode:0,HealSources:7,HealEnergy:0,Sources:1,SplashMode:0,ToggleMode:0,MetamagicRod,Reservoir:0,WeaponSetIndex:0,MoveWithin:0});
const RU='a9dbff7a630003d4eafa6c9dd203cb7e@L7',F='edf6e91ca5a468849b8326bcc9c569b2',NE='5c377ad96e3fc4f4d9b74eba9d38f4f8@L9',GM=3,GQ=4,NONE=null;
const rule=(Name,groups,Action,target,cd=0)=>({Id:id(Name),Name,Enabled:true,CooldownRounds:cd,OncePerCombat:false,ConditionGroups:groups.map(Conditions=>({Conditions})),Action,Target:{Type:target,Filter:''},PresetId:null,PackId:null,Uninterruptible:false});
const rules=[
 rule('Low HP: Restore Undead, free',[[mask,low(50),noLS,slots(7,1)]],act(RU,NONE),0),
 rule('Low HP: Restore Undead + Greater Quicken Rod',[[noMask,low(50),noLS,slots(7,1)]],act(RU,GQ),0),
 rule('Low HP, level 7 used up: Negative Eruption',[[low(50),noLS,slots(9,1),fewer(7,1)]],act(NE,GQ),0),
 rule('Free: Feast 3 + Grandmaster\'s Rod',[[mask,slots(7,3),...near]],act(F+'@L7#512',GM),21),
 rule('Free: Feast 2 + Grandmaster\'s Rod',[[mask,slots(8,1),...near]],act(F+'@L8#513',GM),21),
 rule('Swift: Feast 2 + Greater Quicken Rod',[[noMask,slots(8,1),...near]],act(F+'@L8#513',GQ),21,1),
 rule('Standard: Feast 1 + Grandmaster\'s Rod',[[noMask,slots(7,2),...near]],act(F+'@L7',GM),21),
 rule('Standard: Feast 2, level 7 used up',[[noMask,slots(8,1),...near]],act(F+'@L8#513',GM),21),
 rule('Feast slots used up: Negative Eruption',[[slots(9,1),fewer(7,2),fewer(8,1),...near]],act(NE,GM),0),
 rule('All in Last Stand: heal',[[low(90),noLS,slots(7,2),allDown]],act(RU,NONE),0,1),
 rule('All in Last Stand: Feast for the temporary HP',[[c(0,2,3,FEASTBUFF),slots(7,3),allDown,...nearLS]],act(F+'@L7',NONE),21),
];
fs.writeFileSync(out,JSON.stringify({...cfg,GlobalRules:[],CharacterRules:{[U]:rules},TacticsEnabled:{[U]:true},RecentBuffGuids:[]},null,2));console.log(rules.length+' rules');
