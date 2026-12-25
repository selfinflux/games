// Rules of Wrath Tactics for Fan Dragon (Oracle 20 / Gold Dragon MR10): node make-dragon-rules.js <output file> [guard]
// guard: a test of her second life. She does not attack until she has died once; a death takes all buffs away, Foresight too.
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const DRAGON="8e5d4ccd-b265-4abe-9915-076a7375c8f6";
const G={BREATH:"22862fcda5a1d8a4f91e6154d0d8d721",BREATHCD:"4e9ddf0456c4d65498ad90fe6e621c3b",STORM:"cff9e3bf5ccf40c489023bf368c2c802",MIGHT:"bfc6aa5be6bc41f68ca78aef37913e9f",MIGHTB:"e11a27522e06405094e5f1d054b6f75b",
 PRIDE:"f7bc6e97e7d44ed8ba5c4d9f76a5a3d3",PRIDEB:"806482cc4e3b43079635ebf3db65b867",PRIDECD:"4e8c98c8876c42d4a270c780b59935f9",SUNBURST:"e96424f70ff884947b06f41a765b7658",FIRE:"e3d0dfe1c8527934294f241e0ae96a8d",ICE:"5ef85d426783a5347b420546f91a677b",
 HEAL:"5da172c4c89f9eb4cbb614f3a67357d3",HOLY:"47a75b1761704940a69fc3bdc1c56699",HOLYB:"42de2949ffb64eedb975a5207b0a8532",HASTE:"486eaff58293f6441a5c2759c4872f98",HASTEB:"03464790f40c3c24aa684b57155f3280",
 MASK:"40d4548a8b1f42ba92f70fcc1c50b491",SILENCE:"f23c2a086af9ccd45b8d1903601b9a99",STAND:"f419534f15255be49a4f0117bc727cad",STANDREADY:"c5455f88975e16648b4abc47a28fa120",RISING:"12f2f2cf326dfd743b2cce5b14e99b3c",FORESIGHT:"8c385a7610aa409468f3a6c0f904ac92",FIRSTROUND:"ab287c8933fec3048b96e3744dad399b"};
const QUICKEN=4,P="PointAtConditionTarget",E="EnemyNearest";
const c=(Subject,Property,Operator,Value,Value2="",CountOperator="GreaterOrEqual")=>({Subject,Property,Operator,CountOperator,Value:String(Value),Value2:String(Value2)});
const near=r=>c(E,"WithinRange","LessOrEqual",r),far=r=>c(E,"WithinRange","GreaterThan",r);
const buff=(b,yes)=>c("Self","HasBuff",yes?"Equal":"NotEqual",b),his=(b,yes)=>c(E,"HasBuff",yes?"Equal":"NotEqual",b);
const slots=(l,n)=>c("Self","SpellSlotsAtLevel","GreaterOrEqual",l,n);
const hp=n=>c("Self","HpPercent","LessThan",n),hisHp=(op,n)=>c(E,"HpFlat",op,n);
const inC=c("Combat","IsInCombat","Equal","true"),out=c("Combat","IsInCombat","Equal","false");
const undead=c(E,"CreatureType","Equal","Undead"),caster=c(E,"HasClass","Equal","group:spellcaster"),alone=c("AllyCount","IsPet","Equal","false",2,"LessThan");
const DUEL=[alone,undead,caster];                                       // another Lich, one on one
const spell=(AbilityId,rod,Target,Sources="Spell")=>({Action:{Type:"CastSpell",AbilityId,FallbackAbilityIds:[],Sources,MetamagicRod:rod},Target:{Type:Target,Filter:""}});
const abil=(AbilityId,Target)=>({Action:{Type:"CastAbility",AbilityId,FallbackAbilityIds:[],Sources:"Spell"},Target:{Type:Target,Filter:""}});
const item=AbilityId=>({Action:{Type:"UseItem",AbilityId,FallbackAbilityIds:[]},Target:{Type:"Self",Filter:""}});
const toggle=(AbilityId,ToggleMode)=>({Action:{Type:"ToggleActivatable",AbilityId,ToggleMode},Target:{Type:"Self",Filter:""}});
const nothing={Action:{Type:"DoNothing"},Target:{Type:"Self",Filter:""}};
const walk=(MoveWithin)=>({Action:{Type:"MoveToTarget",AbilityId:"",FallbackAbilityIds:[],MetamagicRod:null,MoveWithin},Target:{Type:"ConditionTarget",Filter:""}});
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("DRAGON"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true),open=his(G.STAND,false),breathReady=buff(G.BREATHCD,false);
// After her return the free spell of the mask is not there for about 3 seconds, and the rules would take it for spent: Dragon Might was ordered then, waited 6 seconds
// for her turn and used up the free spell. She has no Foresight in her second life, and her curse marks the first 6 seconds of a fight.
const returned=R("Just back from death: wait for the free cast",[inC,buff(G.FORESIGHT,false),buff(G.FIRSTROUND,true),spent,buff(G.PRIDEB,false),buff(G.PRIDECD,false)],nothing);
const strong=hisHp("GreaterThan",300);
const dragon=[
 R("Perfect Mind on: all damage is holy",[[inC,buff(G.HOLYB,false)],[out,buff(G.HOLYB,false)]],toggle(G.HOLY,"On")),
 returned,
 // An order given before her turn waits, and the breath then goes where he stood when it was given.
 R("Duel with a Lich, first second: nothing before her turn",[...DUEL,his(G.STANDREADY,true),c("Combat","CombatRounds","LessThan",0.15)],nothing),
 // Life insurance. Dragon Pride cannot be cast while a charge is left, nor for 1 minute after the last one. A death ends both.
 R("Free cast: Dragon Pride again",[[free,voice,buff(G.PRIDEB,false),buff(G.PRIDECD,false),near("Medium"),hisHp("GreaterThan",200)]],spell(G.PRIDE+"@L9",null,"Self")),
 // A heal during her own Last Stand is worth less than one after it, but the swift action has nothing better to do then unless Dragon Might goes with a breath.
 R("Low HP: Heal + Greater Quicken Rod",[[voice,spent,slots(6,1),hp(45)],[voice,slots(6,1),hp(70),his(G.STAND,true)]],spell(G.HEAL+"@L6",QUICKEN,"Self"),{CooldownRounds:1}),
 R("Low HP and silenced: Potion of Heal",[[mute,hp(50)]],item(G.HEAL),{CooldownRounds:1}),
 R("Low HP and silenced: Potion of Heal from the pack",[[mute,hp(50)]],spell(G.HEAL,null,"Self","Potion"),{CooldownRounds:1}),
 // The free spell of Razmir's Mask comes first in every round, then Dragon Might, then the breath.
 R("Free cast: Dragon Storm",[[free,voice,open,near("Short"),hisHp("GreaterThan",350)],[free,voice,open,near("Short"),...DUEL],[free,voice,open,near("Short"),c("EnemyCount","WithinRange","LessOrEqual","Short",4)]],spell(G.STORM+"@L10",null,"Self")),
 R("Free cast against undead: Sunburst, Bolstered",[free,voice,open,near("Medium"),undead],spell(G.SUNBURST+"@L6#512",null,P)),
 R("Free cast: Fire Storm from the Dragon book",[free,voice,open,near("Medium")],spell(G.FIRE+"@L7#512",null,P)),
 R("Free cast: Fire Storm from the Oracle book",[free,voice,open,near("Medium"),strong],spell(G.FIRE+"@L8#512",null,P)),
 R("Swift cast: Dragon Might just before the breath",[spent,voice,open,near("Short"),breathReady,buff(G.MIGHTB,false),strong],spell(G.MIGHT+"@L8",null,"Self"),{CooldownRounds:1}),
 // Not a spell: it does not use up the free cast, no rod works on it, and a silence does not stop it.
 R("Breath, at the ground beside him",[open,near("Short")],abil(G.BREATH,P)),
 // The breath reaches 15 m, Dragon Storm 12 m. Up close nobody walks out of them during a cast.
 R("Walk closer",[far("Cone")],walk("Cone")),
];
module.exports={returned,R,G,c,near,far,buff,his,slots,hp,hisHp,spell,abil,item,toggle,nothing,walk,DRAGON,dragon,DUEL};
if(require.main===module){
 if(process.argv[3]==="guard")dragon.splice(7,0,R("Test: no attack in her first life",[inC,buff(G.FORESIGHT,true)],nothing));
 const chars={[DRAGON]:dragon};
 const cfg={GlobalRules:[],CharacterRules:chars,TacticsEnabled:Object.fromEntries(Object.keys(chars).map(k=>[k,true])),ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],dragon.length,"rules");
}
