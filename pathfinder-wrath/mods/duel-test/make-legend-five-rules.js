// Rules of Wrath Tactics for Fan Legend Five (Fighter Mutation Warrior 15 / Magus Sword Saint 19 / Inquisitor Sacred Huntsmaster 2 / Paladin 2 / Monk Scaled Fist 2, Legend, throws two axes): node make-legend-five-rules.js <output file>
const fs=require("fs"),crypto=require("crypto");
const {G,c,near,far,buff,his,hisHp,slots,hp,spell,abil,walk,toggle}=require("./make-dragon-rules.js");
const FIVE="cf9d0855-5293-425f-af77-3f2955f80d04",E="EnemyNearest";
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("LEGENDFIVE"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const inC=c("Combat","IsInCombat","Equal","true"),margin=(op,n)=>c(E,"ABMinusAC",op,n);
const free=buff(G.MASK,true),voice=buff(G.SILENCE,false);
const AIM="ccde5ab6edb84f346a74c17ea3e3a70c",AIMB="6aaf11aa06ae0e7499a71b79725828df",AIME="37d75d4ac7604f1e9fd584843dd3908b",ACC="1b7fb8120390ca24c9da98ce87780b7f",ACCB="dd2d0de63be31854794c006dc1077294",SMITE="7bb9eb2042e67bf489ccd1374423cdec";
const ECHO="20b548bf09bb3ea4bafea78dcb4f3db6",ECHOB="cbfd2f5279f5946439fe82570fd61df2",WINDS="796a2fe600e5ead41b29cd9963cf2de9";
const ON={ // ability that switches it on, buff that shows it is on
 "Close to the Abyss":["0b57876f5dbbc784186b8b1f7d678602","1a5bf4d647f4ab742b2faf9cace526e9"],"Combat Expertise":["a75f33b4ff41fc846acbac75d1a88442","e81cd772a7311554090e413ea28ceea1"]};
const aimed=buff(AIME,true),plain=buff(AIME,false),sure=buff(ACCB,true),unsure=buff(ACCB,false);
const five=[
 ...Object.entries(ON).map(([n,[a,b]])=>R(n+" on",[inC,buff(b,false)],toggle(a,"On"),{CooldownRounds:3})),
 // The free spell of Razmir's Mask costs no action, so the axes never stop. Any other ability takes the marker away, so this stands above the swift action.
 R("Free cast: Scroll of Echolocation against Winds of Vengeance",[inC,free,voice,buff(ECHOB,false),his(WINDS,true)],spell(ECHO,null,"Self","Scroll")),
 R("Free cast: Potion of Heal",[inC,free,hp(75)],spell(G.HEAL,null,"Self","Potion")),
 // Razmir's Mask sends a smite back. More than 460 HP and not only "no Last Stand": the plugin looks for one enemy that meets all conditions, found the skeleton of Fan Lich (341 HP),
 // and the smite then went to the Lich himself (452 HP), so the first swift action was lost.
 R("Smite Evil",[inC,near("Medium"),c(E,"Alignment","Equal","Evil"),his(G.STANDREADY,false),his(G.STAND,false),hisHp("GreaterThan",460)],abil(SMITE,E),{OncePerCombat:true}),
 // Only when a throw can miss: the last throw of a full attack has 15 less, and every swift action ends Arcane Strike (4 damage a throw).
 R("Arcane Accuracy every round, if a throw can miss",[[inC,near("Medium"),unsure,aimed,margin("LessThan",14)],[inC,near("Medium"),unsure,plain,margin("LessThan",23)]],abil(ACC,"Self")),
 // Deadly Aim costs 9 to hit for 18 damage. ABMinusAC takes the attack bonus of that moment: the 9 are in it only while he throws, Arcane Accuracy while it lasts.
 R("Deadly Aim off: too many throws would miss",[[inC,buff(AIMB,true),aimed,sure,margin("LessThan",-4)],[inC,buff(AIMB,true),aimed,unsure,margin("LessThan",-14)]],toggle(AIM,"Off")),
 R("Deadly Aim on: nearly every throw hits",[[inC,buff(AIMB,false),plain,sure,margin("GreaterThan",6)],[inC,buff(AIMB,false),plain,unsure,margin("GreaterThan",-3)]],toggle(AIM,"On")),
 R("Walk closer",[far("Medium")],walk("Short")),
 R("Full attack with both axes",[near("Medium")],{Action:{Type:"AttackTarget"},Target:{Type:E,Filter:""}}),
];
module.exports={FIVE,five};
if(require.main===module){
 const cfg={GlobalRules:[],CharacterRules:{[FIVE]:five},TacticsEnabled:{[FIVE]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],five.length,"rules");
}
