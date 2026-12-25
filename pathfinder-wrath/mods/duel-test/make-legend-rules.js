// Rules of Wrath Tactics for Fan Legend (Paladin 20 / Oracle 20, Legend, archer): node make-legend-rules.js <output file>
const fs=require("fs"),crypto=require("crypto");
const {G,c,near,far,buff,his,hp,hisHp,spell,abil,item,nothing,walk,toggle}=require("./make-dragon-rules.js");
const LEGEND="7e005bee-4122-4094-9488-7857fe94eea1",QUICKEN=4;
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("LEGEND"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true);
const slots=(l,n)=>c("Self","SpellSlotsAtLevel","GreaterOrEqual",l,n);
const undead=c("EnemyNearest","CreatureType","Equal","Undead"),inC=c("Combat","IsInCombat","Equal","true"),open=his(G.STAND,false);
const MASS="867524328b54f25488d371214eea0d90",SIGHT="4cf3d0fae3239ec478f51e86f49161cb",SIGHTB="09b4b69169304474296484c74aa12027",SMITE="7bb9eb2042e67bf489ccd1374423cdec",POINT="PointAtConditionTarget";
const AIM="ccde5ab6edb84f346a74c17ea3e3a70c",AIMB="6aaf11aa06ae0e7499a71b79725828df",margin=(op,n)=>c("EnemyNearest","ABMinusAC",op,n);
const attack={Action:{Type:"AttackTarget"},Target:{Type:"EnemyNearest",Filter:""}};
const legend=[
 // Deadly Aim costs him 9 to hit for 27 damage. Below a margin of 6 (attack bonus minus AC) the arrows that miss cost more than that.
 R("Deadly Aim off: too many arrows would miss",[buff(AIMB,true),margin("LessThan",-3)],toggle(AIM,"Off")),
 R("Deadly Aim on: nearly every arrow hits",[buff(AIMB,false),margin("GreaterThan",5)],toggle(AIM,"On")),
 // His return from death takes all buffs away. Without True Seeing the images and the Displacement of a caster stop most arrows.
 R("Free cast: True Seeing when it is gone",[inC,free,voice,buff(SIGHTB,false),slots(5,1)],spell(SIGHT+"@L5",null,"Self")),
 // Heals him and burns every undead within 9 m of the point. Aimed at the ground, because Razmir's Mask sends back what is aimed at its wearer.
 R("Free cast near an undead: Heal, Mass",[[free,voice,slots(9,1),undead,near("Short"),hp(85)],[free,voice,slots(9,1),undead,near("Short"),open]],spell(MASS+"@L9",null,POINT)),
 // Heal gives back 150. The first one of a round costs no action (Razmir's Mask), the second goes with the rod as the swift action, so the bow never stops.
 R("Free cast: Heal",[free,voice,slots(6,1),hp(82)],spell(G.HEAL+"@L6",null,"Self")),
 R("Low HP: Heal + Greater Quicken Rod",[spent,voice,slots(6,1),hp(60)],spell(G.HEAL+"@L6",QUICKEN,"Self"),{CooldownRounds:1}),
 // Not against a Lich: Feast of Blood takes 500 and more a round, a potion gives back 150 and costs a round of arrows.
 R("Low HP and silenced: Potion of Heal",[mute,hp(40),c("EnemyNearest","CreatureType","NotEqual","Undead")],item(G.HEAL),{CooldownRounds:1}),
 // The scroll of Echolocation sees through Winds of Vengeance only within 15 m.
 R("Walk closer",[far("Medium")],walk("Short")),
 R("Full attack with the bow",[near("Medium")],attack),
];
module.exports={R,LEGEND,legend};
if(require.main===module){
 // "smite": a test whether Razmir's Mask sends Smite Evil back.
 if(process.argv[3]==="smite")legend.unshift(R("Test: Smite Evil",[[inC,undead,near("Medium")]],abil(SMITE,"EnemyNearest"),{OncePerCombat:true}));
 const chars={[LEGEND]:legend};
 const cfg={GlobalRules:[],CharacterRules:chars,TacticsEnabled:{[LEGEND]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],legend.length,"rules");
}
