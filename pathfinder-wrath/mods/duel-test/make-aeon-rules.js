// Rules of Wrath Tactics for Fan Aeon (Fighter Mutation Warrior 5 / Paladin 2 / Magus Sword Saint 9 / Monk Scaled Fist 2 / Inquisitor Sacred Huntsmaster 2, Aeon, throws two axes): node make-aeon-rules.js <output file> [zero] [jump]
const fs=require("fs"),crypto=require("crypto");
const {G,c,near,far,buff,his,hp,hisHp,spell,abil,walk,toggle}=require("./make-dragon-rules.js");
const AEON="fd0308b1-0484-4bd8-bce8-eb7adf93d6b8",flag=process.argv.slice(3);
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("AEON"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const QUICKEN=4,free=buff(G.MASK,true),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true);
const slots=(l,n)=>c("Self","SpellSlotsAtLevel","GreaterOrEqual",l,n),none=l=>c("Self","SpellSlotsAtLevel","LessThan",l,1);
const inC=c("Combat","IsInCombat","Equal","true"),margin=(op,n)=>c("EnemyNearest","ABMinusAC",op,n);
const BANE="67fb31f553f2bb14bbfae0b1040169f1",BANEB="345160619fc2ddc44b8ad98c94dde448",ZERO="c6195ff24255d3f46a26323de9f1187a",EDICT="6d21deddd7712fd409c94d248b75643d",EDICTB="dcd66cb6783e94e4385fc221d75e1f22",SMITE="7bb9eb2042e67bf489ccd1374423cdec";
const AIM="ccde5ab6edb84f346a74c17ea3e3a70c",AIMB="6aaf11aa06ae0e7499a71b79725828df",ACC="1b7fb8120390ca24c9da98ce87780b7f",ACCB="dd2d0de63be31854794c006dc1077294",RAPID="0f310c1e709e15e4fa693db15a4baeb4",POWER="5898bcf75a0942449a5dc16adc97b279",STRIKE="06e0c9887eb1724409977dac7168bfd7";
const ATTACK=["79d287eefba48424b9073a5cabba2a63","0774440bb07534f43a8ce052a41d7ebe"],DAMAGE=["0de63f0b4b2a44a7babdd385f770a550","03437794fe934ef18af9c55ea9584dcd"],SPACE=["116a7837b2ac46d59a02ad24d8c7a568","788b8b377a2e444f80eee4df81325431"],JUMP=["ef12f84ec3434ebaa9a15f6a160572b9","344fcc4653a645129aa794f8db3be67e"];
const on=(n,[a,b],when=[])=>R(n+" on",[inC,buff(b,false),...when],toggle(a,"On"));
const potion={Action:{Type:"CastSpell",AbilityId:G.HEAL,FallbackAbilityIds:[],Sources:"Potion",MetamagicRod:null},Target:{Type:"Self",Filter:""}};
const attack={Action:{Type:"AttackTarget"},Target:{Type:"EnemyNearest",Filter:""}};
// Somebody who fights with a weapon shows it: Rapid Shot, Deadly Aim, Power Attack or Spellstrike is on.
const armed=[[his(RAPID,true)],[his(AIMB,true)],[his(POWER,true)],[his(STRIKE,true)]];
const aeon=[
 // Free actions that last until the end of the fight, 3 gazes at a time: +6 to hit, +6 damage, and half of all attacks against him miss.
 // One after the other, half a second apart: each is an order of its own, and a new one replaces one that has not started yet.
 on("Enforcing Gaze: Attack",ATTACK),on("Enforcing Gaze: Damage",DAMAGE,[buff(ATTACK[1],true)]),on(...(flag.includes("jump")?["Enforcing Gaze: Temporal Jump",JUMP]:["Enforcing Gaze: Relativity of Space",SPACE]),[buff(DAMAGE[1],true)]),
 // No physical damage for 4 rounds. Only against somebody who fights with a weapon. First of all, because the free spell of Razmir's Mask pays for it, and Aeon's Bane uses that free spell up when it starts.
 R("Edict of Invulnerability",armed.map(a=>[inC,voice,slots(7,1),near("Medium"),buff(EDICTB,false),...a]),spell(EDICT+"@L7",null,"Self"),{CooldownRounds:1}),
 // The first swift action. +4 to hit, about 30 more damage, and every hit dispels.
 on("Aeon's Bane",[BANE,BANEB],[near("Medium")]),
 // The free spell of Razmir's Mask costs no action, so the axes never stop.
 R("Free cast: Potion of Heal, no voice or no Heal left",[[inC,free,mute,hp(65)],[inC,free,none(6),hp(65)]],potion),
 R("Free cast: Heal",[inC,free,voice,slots(6,1),hp(60)],spell(G.HEAL+"@L6",null,"Self")),
 ...(!flag.includes("zero")?[]:[R("Free cast: Zero State",[inC,free,voice,slots(5,1),near("Short"),hp(101)],spell(ZERO+"@L5",null,"Self"),{OncePerCombat:true})]),
 R("Low HP: Heal + Greater Quicken Rod",[inC,voice,slots(6,1),hp(38)],spell(G.HEAL+"@L6",QUICKEN,"Self"),{CooldownRounds:1}),
 // Razmir's Mask sends a smite back, and everybody he duels wears one: so only against enemies without Last Stand, which is every monster.
 R("Smite Evil",[inC,near("Medium"),c("EnemyNearest","Alignment","Equal","Evil"),his(G.STANDREADY,false),his(G.STAND,false),hisHp("GreaterThan",460)],abil(SMITE,"EnemyNearest"),{OncePerCombat:true}),
 R("Arcane Accuracy every round",[inC,near("Medium"),buff(ACCB,false),buff(BANEB,true),margin("LessThan",18)],abil(ACC,"Self"),{CooldownRounds:1}),
 // Deadly Aim costs 5 to hit for 10 damage. The margin is his attack bonus minus the armor class of the target; every attack is rolled twice.
 R("Deadly Aim off: too many throws would miss",[[buff(AIMB,true),buff(ACCB,false),margin("LessThan",-2)],[buff(AIMB,true),buff(ACCB,true),margin("LessThan",7)]],toggle(AIM,"Off")),
 R("Deadly Aim on: nearly every throw hits",[[buff(AIMB,false),buff(ACCB,false),margin("GreaterThan",6)],[buff(AIMB,false),buff(ACCB,true),margin("GreaterThan",15)]],toggle(AIM,"On")),
 R("Walk closer",[far("Medium")],walk("Short")),
 R("Full attack with both axes",[near("Medium")],attack),
];
module.exports={R,AEON,aeon};
if(require.main===module){
 const cfg={GlobalRules:[],CharacterRules:{[AEON]:aeon},TacticsEnabled:{[AEON]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],aeon.length,"rules");
}
