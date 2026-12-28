// Rules of Wrath Tactics for Fan Dragon Saint (Fighter Mutation Warrior 7 / Paladin 2 / Magus Sword Saint 9 / Monk Scaled Fist 2, Gold Dragon, throws two axes): node make-dragon-saint-rules.js <output file> [throw]
// throw: the axes for everybody. Without it the breath is for undead, whom a saving throw does not stop, and the axes are for the rest.
const fs=require("fs"),crypto=require("crypto");
const {G,c,near,far,buff,his,slots,hp,hisHp,spell,abil,walk,toggle,dragon}=require("./make-dragon-rules.js");
const SAINT="34289a75-2b71-4a37-ac73-b593aecbbfba",E="EnemyNearest",always=process.argv.includes("throw");
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("SAINT"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const inC=c("Combat","IsInCombat","Equal","true"),margin=(op,n)=>c(E,"ABMinusAC",op,n),undead=c(E,"CreatureType","Equal","Undead");
const free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true),open=his(G.STAND,false);
const AIM="ccde5ab6edb84f346a74c17ea3e3a70c",AIMB="6aaf11aa06ae0e7499a71b79725828df",AIME="37d75d4ac7604f1e9fd584843dd3908b",ACC="1b7fb8120390ca24c9da98ce87780b7f",ACCB="dd2d0de63be31854794c006dc1077294",SMITE="7bb9eb2042e67bf489ccd1374423cdec";
const ECHO="20b548bf09bb3ea4bafea78dcb4f3db6",ECHOB="cbfd2f5279f5946439fe82570fd61df2",WINDS="796a2fe600e5ead41b29cd9963cf2de9",BLESS="c38f568a16a44508b0ce3066ddf55cab";
const ON={ // ability that switches it on, buff that shows it is on
 "Close to the Abyss":["0b57876f5dbbc784186b8b1f7d678602","1a5bf4d647f4ab742b2faf9cace526e9"],"Combat Expertise":["a75f33b4ff41fc846acbac75d1a88442","e81cd772a7311554090e413ea28ceea1"]};
const attack={Action:{Type:"AttackTarget"},Target:{Type:E,Filter:""}};
const aimed=buff(AIME,true),plain=buff(AIME,false),sure=buff(ACCB,true),unsure=buff(ACCB,false);
const breathes=always?[]:dragon.filter(r=>/^(Swift cast: Dragon Might|Breath,)/.test(r.Name)).map(r=>({...r,Id:R(r.Name,[inC],{}).Id,ConditionGroups:r.ConditionGroups.map(g=>({Conditions:[...g.Conditions,undead]}))}));
const saint=[
 R("Perfect Mind on: all damage is holy",[[inC,buff(G.HOLYB,false)],[c("Combat","IsInCombat","Equal","false"),buff(G.HOLYB,false)]],toggle(G.HOLY,"On")),
 ...Object.entries(ON).map(([n,[a,b]])=>R(n+" on",[inC,buff(b,false)],toggle(a,"On"),{CooldownRounds:3})),
 // The free spell of Razmir's Mask costs no action, so the axes never stop. Any other ability takes the marker away, so this stands above the swift actions.
 R("Free cast: Dragon Storm, its blessing gives 10 to hit, damage and saves",[inC,free,voice,buff(BLESS,false),near("Medium"),slots(10,1)],spell(G.STORM+"@L10",null,"Self")),
 R("Free cast: Dragon Pride again",[inC,free,voice,buff(G.PRIDEB,false),buff(G.PRIDECD,false),slots(9,1)],spell(G.PRIDE+"@L9",null,"Self")),
 R("Free cast: Scroll of Echolocation against Winds of Vengeance",[inC,free,voice,buff(ECHOB,false),his(WINDS,true)],spell(ECHO,null,"Self","Scroll")),
 R("Free cast: Potion of Heal",[inC,free,hp(75)],spell(G.HEAL,null,"Self","Potion")),
 // Razmir's Mask sends a smite back, and everybody he duels wears one: so only against enemies without Last Stand, which is every monster.
 R("Smite Evil",[inC,near("Medium"),c(E,"Alignment","Equal","Evil"),his(G.STANDREADY,false),his(G.STAND,false),hisHp("GreaterThan",460)],abil(SMITE,E),{OncePerCombat:true}),
 // One swift action a round. Where the throws hit anyway, half as much damage again for 1 round is worth more than 10 to hit.
 ...breathes,
 R("Swift cast: Dragon Might for the axes",[[inC,spent,voice,open,near("Medium"),buff(G.MIGHTB,false),unsure,slots(8,1),aimed,margin("GreaterThan",2)],[inC,spent,voice,open,near("Medium"),buff(G.MIGHTB,false),unsure,slots(8,1),plain,margin("GreaterThan",9)]],spell(G.MIGHT+"@L8",null,"Self"),{CooldownRounds:1}),
 R("Arcane Accuracy where throws would miss",[inC,near("Medium"),unsure,buff(G.MIGHTB,false)],abil(ACC,"Self"),{CooldownRounds:1}),
 // Deadly Aim costs 7 to hit for 14 damage. ABMinusAC takes the attack bonus of that moment: the 7 are in it only while he throws, Arcane Accuracy (10) while it lasts.
 R("Deadly Aim off: too many throws would miss",[[inC,buff(AIMB,true),aimed,sure,margin("LessThan",-4)],[inC,buff(AIMB,true),aimed,unsure,margin("LessThan",-14)]],toggle(AIM,"Off")),
 R("Deadly Aim on: nearly every throw hits",[[inC,buff(AIMB,false),plain,sure,margin("GreaterThan",4)],[inC,buff(AIMB,false),plain,unsure,margin("GreaterThan",-5)]],toggle(AIM,"On")),
 ...(always?[]:[R("Undead: walk into reach of the breath",[inC,far("Short"),near("Medium"),undead,open,buff(G.BREATHCD,false)],walk("Cone"))]),
 R("Walk closer",[far("Medium")],walk("Short")),
 R("Full attack with both axes",[near("Medium")],attack),
];
module.exports={SAINT,saint};
if(require.main===module){
 const cfg={GlobalRules:[],CharacterRules:{[SAINT]:saint},TacticsEnabled:{[SAINT]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],saint.length,"rules");
}
