// Rules of Wrath Tactics for Fan Demon (Fighter Mutation Warrior 7 / Paladin 2 / Magus Sword Saint 9 / Monk Scaled Fist 2, Demon, throws two axes): node make-demon-rules.js <output file> [charge]
const fs=require("fs"),crypto=require("crypto");
const {G,c,near,far,buff,his,hp,hisHp,spell,abil,walk,toggle}=require("./make-dragon-rules.js");
const DEMON="4140b979-df43-4cab-941a-9e6018d3342c",flag=process.argv.slice(3);
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("DEMON"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const undead=c("EnemyNearest","CreatureType","Equal","Undead"),alive=c("EnemyNearest","CreatureType","NotEqual","Undead");
const free=buff(G.MASK,true),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true);
const slots=(l,n)=>c("Self","SpellSlotsAtLevel","GreaterOrEqual",l,n);
const inC=c("Combat","IsInCombat","Equal","true"),margin=(op,n)=>c("EnemyNearest","ABMinusAC",op,n);
const RAGE="260daa5144194a8ab5117ff568b680f5",RAGEB="36ca5ecd8e755a34f8da6b42ad4c965f",CHARGE="1b677ed598d47a048a0f6b4b671b8f84",STORM="58e9e2883bca1574e9c932e72fd361f9",SMITE="7bb9eb2042e67bf489ccd1374423cdec";
const AIM="ccde5ab6edb84f346a74c17ea3e3a70c",AIMB="6aaf11aa06ae0e7499a71b79725828df",ACC="1b7fb8120390ca24c9da98ce87780b7f",ACCB="dd2d0de63be31854794c006dc1077294";
const ON={ // ability that switches it on, buff that shows it is on
 "Vrock Aspect":["600cf1ff1d381d8488faed4e7fbda865","eb801356df59eb247b75cb553f46024a"],"Incubus Aspect":["55c6e91192b92b8479fa66d6aee33074","2c57529707d26ce45b948ff75f37dd99"],
 "Nabasu Aspect":["868c4957c5671114eaaf8e0b6b55ad3f","55ccd7492b5410c40a46e33df3373afc"],"Shadow Demon Aspect":["0d817aa4f8bc00541a43ea2f822d124b","d5336d599d004e74d9af6b8967c3f217"],
 "Close to the Abyss":["0b57876f5dbbc784186b8b1f7d678602","1a5bf4d647f4ab742b2faf9cace526e9"],"Combat Expertise":["a75f33b4ff41fc846acbac75d1a88442","e81cd772a7311554090e413ea28ceea1"]};
const potion={Action:{Type:"CastSpell",AbilityId:G.HEAL,FallbackAbilityIds:[],Sources:"Potion",MetamagicRod:null},Target:{Type:"Self",Filter:""}};
const attack={Action:{Type:"AttackTarget"},Target:{Type:"EnemyNearest",Filter:""}};
const demon=[
 // Free action, lasts the whole fight. The aspects and the two lords only work while it runs.
 R("Demonic Rage",[inC,buff(RAGEB,false)],abil(RAGE,"Self"),{CooldownRounds:1}),
 ...Object.entries(ON).map(([n,[a,b]])=>R(n+" on",[inC,buff(b,false)],toggle(a,"On"),{CooldownRounds:3})),
 // The free spell of Razmir's Mask costs no action, so the axes never stop. Any other ability takes the marker away, so this stands above the swift actions.
 // An undead took nothing from the storm. Reflex halves the storm and Evasion stops it, his own Evasion too: he stands in the middle of it.
 R("Free cast: Potion of Heal",[[inC,free,hp(60)],[inC,free,mute,hp(75)],[inC,free,undead,hp(75)],[inC,free,c("Self","SpellSlotsAtLevel","LessThan",5,1),hp(75)]],potion),
 R("Free cast: Abyssal Storm",[inC,free,voice,slots(5,1),near("Short"),alive],spell(STORM+"@L5",null,"Self")),
 // Razmir's Mask sends a smite back, and everybody he duels wears one: so only against enemies without Last Stand, which is every monster.
 R("Smite Evil",[inC,near("Medium"),c("EnemyNearest","Alignment","Equal","Evil"),his(G.STANDREADY,false),his(G.STAND,false),hisHp("GreaterThan",300)],abil(SMITE,"EnemyNearest"),{OncePerCombat:true}),
 R("Arcane Accuracy every round",[inC,near("Medium"),buff(ACCB,false)],abil(ACC,"Self"),{CooldownRounds:1}),
 // Deadly Aim costs 5 to hit for 10 damage. The margin is his attack bonus minus the armor class of the target; Arcane Accuracy adds 9 while it lasts.
 R("Deadly Aim off: too many throws would miss",[[buff(AIMB,true),buff(ACCB,false),margin("LessThan",-2)],[buff(AIMB,true),buff(ACCB,true),margin("LessThan",7)]],toggle(AIM,"Off")),
 R("Deadly Aim on: nearly every throw hits",[[buff(AIMB,false),buff(ACCB,false),margin("GreaterThan",6)],[buff(AIMB,false),buff(ACCB,true),margin("GreaterThan",15)]],toggle(AIM,"On")),
 // Never in throwing range: the move action it takes turns the next full attack into a single throw, and Razmir's Mask sends it back (both seen on 2026-12-26).
 ...(flag.includes("charge")?[R("Demonic Charge every round",[inC,near("Medium"),buff(ACCB,true)],abil(CHARGE,"EnemyNearest"),{CooldownRounds:1})]:[]),
 R("Far away: Demonic Charge",[inC,far("Medium")],abil(CHARGE,"EnemyNearest"),{CooldownRounds:1}),
 R("Walk closer",[far("Medium")],walk("Short")),
 R("Full attack with both axes",[near("Medium")],attack),
];
module.exports={R,DEMON,demon};
if(require.main===module){
 const cfg={GlobalRules:[],CharacterRules:{[DEMON]:demon},TacticsEnabled:{[DEMON]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],demon.length,"rules");
}
