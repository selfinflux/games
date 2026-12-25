// Rules of Wrath Tactics for Fan Trickster (Sword Saint 20 / Trickster MR10, heavy pick): node make-trickster-rules.js <output file>
const fs=require("fs"),crypto=require("crypto"),path=require("path");
const {G,c,near,far,buff,his,hp,hisHp,spell,abil,item,nothing,walk,toggle}=require("./make-dragon-rules.js");
const TRICKSTER="ae8e5faa-8d53-4cbc-8594-13b7ce8f7a95",P="PointAtConditionTarget";
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("TRICKSTER"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const free=buff(G.MASK,true),voice=buff(G.SILENCE,false),inC=c("Combat","IsInCombat","Equal","true");
const slots=(l,n)=>c("Self","SpellSlotsAtLevel","GreaterOrEqual",l,n);
const FATE="6e109d21da9e1c44fb772a9eca2cafdd",FATEB="29d646e16e2539e45964f708f4c4f000",HOP="867e6fd88d089c442be7cdd49f05a88e",STRIKE="cf7c4eaa2b47d7242b2c734df567cefb",STRIKEB="c25e4bf29c7baa24aa1d6f630a6c1fc3",
 AURA="8e78df631fccb0f42850d24d117d088c",AURAB="532eea2709f3fd8498102726dfca6ec7",IMAGE="3e4ab69ada402d145a5e0ad3ad4b8564",IMAGEB="98dc7e7cc6ef59f4abe20c65708ac623",HASTE="486eaff58293f6441a5c2759c4872f98",HASTEB="03464790f40c3c24aa684b57155f3280";
const GRASP="ab395d2335d3f384e99dddee8562978f",COMBAT="8898a573e8a8a184b8186dbc3a26da74",COMBATB="91e4b45ab5f29574aa1fb41da4bbdcf2";
const HEAL=G.HEAL,STAND=G.STAND,STANDREADY=G.STANDREADY,out=c("Combat","IsInCombat","Equal","false");
// A Potion of Heal from the pack: 110 HP or more, a move action.
const potion={Action:{Type:"CastSpell",AbilityId:HEAL,FallbackAbilityIds:[],Sources:"Potion",MetamagicRod:null},Target:{Type:"Self",Filter:""}};
const attack={Action:{Type:"AttackTarget"},Target:{Type:"EnemyNearest",Filter:""}};
const trickster=[
 // Trick Fate, extended and completely normal: 6 rounds in which every d20 of his is a 20. Free with Razmir's Mask, three a day.
 R("Free cast: Trick Fate",[inC,free,voice,buff(FATEB,false),near("Medium")],spell(FATE+"@L7#72",null,"Self")),
 // The free spell of the mask takes a potion too: 110 HP a round that do not stop the attacks.
 R("Free cast: Potion of Heal",[inC,free,hp(72)],potion),
 R("Free cast: Haste when it is gone",[inC,free,voice,buff(FATEB,true),buff(HASTEB,false)],spell(HASTE+"@L3",null,"Self")),
 R("Free cast: Mirror Image when it is gone",[inC,free,voice,buff(FATEB,true),buff(IMAGEB,false)],spell(IMAGE+"@L2",null,"Self")),
 // Spellstrike: a touch spell comes with one more attack of the pick. Free with the mask, or as the spell of Spell Combat.
 R("Free cast: Shocking Grasp through the pick",[inC,free,voice,buff(FATEB,true),near("Short")],spell(GRASP,null,"EnemyNearest")),
 ...(process.env.COMBAT?[R("Spell Combat on",[inC,voice,buff(COMBATB,false)],toggle(COMBAT,"On")),
 R("Spell Combat: Shocking Grasp",[inC,voice,buff(G.MASK,false),buff(FATEB,true),near("Short")],spell(GRASP,null,"EnemyNearest"))]:[]),
 // No rule for the Dimensional Hop: with it the first hit came after 2.8 to 4.7 seconds, on foot after 2.4 to 2.5 (10 m, Haste).
 // Enemy down, his own Last Stand spent: she may come back from death.
 R("Enemy down, Last Stand spent: Potion of Heal",[out,hp(75),buff(STANDREADY,false),buff(STAND,false)],potion),
 // Without Trick Fate (silenced, or all three used): attacks against his touch AC for one round.
 R("Swift: Dimension Strike without Trick Fate",[inC,buff(FATEB,false),buff(STRIKEB,false),near("Short")],abil(STRIKE,"Self")),
 R("Full attack with the pick",[inC,near("Medium")],attack),
];
module.exports={R,TRICKSTER,trickster};
if(require.main===module){
 const cfg={GlobalRules:[],CharacterRules:{[TRICKSTER]:trickster},TacticsEnabled:{[TRICKSTER]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],trickster.length,"rules");
}
