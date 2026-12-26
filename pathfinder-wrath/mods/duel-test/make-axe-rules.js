// Rules of Wrath Tactics for Fan Axe (Magus Sword Saint 20 / Inquisitor Sacred Huntsmaster 20, Legend, throws two axes): node make-axe-rules.js <output file>
const fs=require("fs"),crypto=require("crypto");
const {G,c,near,far,buff,hp,spell,abil,walk,toggle}=require("./make-dragon-rules.js");
const AXE="af7f2dfc-d61a-48d9-bd83-f53a6d66f02a",QUICKEN=4;
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("AXE"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true);
const slots=(l,n)=>c("Self","SpellSlotsAtLevel","GreaterOrEqual",l,n);
const inC=c("Combat","IsInCombat","Equal","true"),margin=(op,n)=>c("EnemyNearest","ABMinusAC",op,n);
const AIM="ccde5ab6edb84f346a74c17ea3e3a70c",AIMB="6aaf11aa06ae0e7499a71b79725828df";
const ACC="1b7fb8120390ca24c9da98ce87780b7f",ACCB="dd2d0de63be31854794c006dc1077294";
const POOL="effc3e386331f864e9e06d19dc218b37"; // arcane pool
const BANE="de3cadee4492d68439c23e5d4004ba89",BANEB="60dffde0dd392a84b8c26dc37c471cd1";
const AURA="8e78df631fccb0f42850d24d117d088c",AURAB="532eea2709f3fd8498102726dfca6ec7";
const potion={Action:{Type:"CastSpell",AbilityId:G.HEAL,FallbackAbilityIds:[],Sources:"Potion",MetamagicRod:null},Target:{Type:"Self",Filter:""}};
const attack={Action:{Type:"AttackTarget"},Target:{Type:"EnemyNearest",Filter:""}};
const axe=[
 // Runs on rounds per day, 20 of them. Outside a fight it stays off.
 R("Destructive Aura on",[inC,buff(AURAB,false)],toggle(AURA,"On")),
 // Greater Bane takes the swift action of its first round, and so does Arcane Accuracy. Against AC 70 he hit with 4 to 5 of 11 throws in that round without
 // Arcane Accuracy and with 9 of 11 with it. So the bane is only for enemies he hits anyway, or when the arcane pool is empty.
 R("Greater Bane on: hits without Arcane Accuracy",[[inC,buff(BANEB,false),buff(ACCB,false),margin("GreaterThan",7)],[inC,buff(BANEB,false),c("Self","Resource","LessThan",POOL,1)]],toggle(BANE,"On")),
 // Deadly Aim costs 8 to hit for 16 damage. The margin is his attack bonus minus the armor class of the target; Arcane Accuracy adds 9 to it while it lasts.
 R("Deadly Aim off: too many throws would miss",[[buff(AIMB,true),buff(ACCB,false),margin("LessThan",-4)],[buff(AIMB,true),buff(ACCB,true),margin("LessThan",5)]],toggle(AIM,"Off")),
 R("Deadly Aim on: nearly every throw hits",[[buff(AIMB,false),buff(ACCB,false),margin("GreaterThan",7)],[buff(AIMB,false),buff(ACCB,true),margin("GreaterThan",16)]],toggle(AIM,"On")),
 // The free spell of Razmir's Mask costs no action, so the axes never stop.
 R("Free cast: Heal",[free,voice,slots(6,1),hp(75)],spell(G.HEAL+"@L6",null,"Self")),
 R("Low HP: Heal + Greater Quicken Rod",[spent,voice,slots(6,1),hp(45)],spell(G.HEAL+"@L6",QUICKEN,"Self"),{CooldownRounds:1}),
 // The mask takes a potion for its free spell too, and a silence does not stop a potion.
 R("Free cast, silenced or out of spells: Potion of Heal",[[inC,free,mute,hp(75)],[inC,free,c("Self","SpellSlotsAtLevel","LessThan",6,1),hp(75)]],potion),
 // Swift action, 1 point of the arcane pool, 1 round: the intelligence modifier on every attack. It is what brings the last throws of a round home.
 R("Arcane Accuracy every round",[inC,near("Medium"),buff(ACCB,false)],abil(ACC,"Self"),{CooldownRounds:1}),
 R("Walk closer",[far("Medium")],walk("Short")),
 R("Full attack with both axes",[near("Medium")],attack),
];
module.exports={R,AXE,axe};
if(require.main===module){
 const cfg={GlobalRules:[],CharacterRules:{[AXE]:axe},TacticsEnabled:{[AXE]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],axe.length,"rules");
}
