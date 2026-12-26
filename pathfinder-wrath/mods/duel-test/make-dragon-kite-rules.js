// Rules of Wrath Tactics for Fan Dragon against an archer, hit and run: node make-dragon-kite-rules.js <output file>
// A longbow reaches 15 m, and whoever has just walked shoots 1 arrow instead of a full attack. She runs 14.2 m a second, he 11.2.
// So: breathe, run out of his reach while he burns, come back when the fire has ticked and the breath is ready again.
const fs=require("fs");
const {returned,R,G,c,near,far,buff,his,slots,hp,spell,abil,item,toggle,walk,DRAGON}=require(process.env.DRAGON_RULES||"./make-dragon-rules.js");
const QUICKEN=4,P="PointAtConditionTarget",BURN="9c431c6bf3a54bdf86dadb6e983d55ca",V=process.env.KITE||"A";
const inC=c("Combat","IsInCombat","Equal","true"),out=c("Combat","IsInCombat","Equal","false");
const free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true),open=his(G.STAND,false),burns=his(BURN,true),cold=his(BURN,false),ready=buff(G.BREATHCD,false),wait=buff(G.BREATHCD,true);
const first=buff(G.FORESIGHT,true),second=buff(G.FORESIGHT,false),up=buff(G.STAND,false),down=buff(G.STAND,true);
const early=c("Combat","CombatRounds","LessThan",1),above=n=>c("Self","HpPercent","GreaterThan",n);
const away=w=>({Action:{Type:"MoveAwayFromTarget",AbilityId:"",FallbackAbilityIds:[],MetamagicRod:null,MoveWithin:w},Target:{Type:"ConditionTarget",Filter:""}});
const rules=[
 R("Perfect Mind on: all damage is holy",[[inC,buff(G.HOLYB,false)],[out,buff(G.HOLYB,false)]],toggle(G.HOLY,"On")),
 returned,
 R("Free cast: Dragon Pride again",[[free,voice,buff(G.PRIDEB,false),buff(G.PRIDECD,false)]],spell(G.PRIDE+"@L9",null,"Self")),
 // The first 6 seconds are hers alone: he acts later.
 R("Opening: Dragon Storm",[[free,voice,open,near("Short"),early]],spell(G.STORM+"@L10",null,"Self")),
 // Out of his reach a Heal costs nothing. Close to him only in need.
 R("Free cast: Heal out of his reach",[[free,voice,slots(6,1),hp(85),buff(G.STAND,false),far("Short")],[free,voice,slots(6,1),hp(45),up],[second,free,voice,slots(6,1),hp(85),up]],spell(G.HEAL+"@L6",null,"Self")),
 R("Swift: Heal + Greater Quicken Rod",[[spent,voice,slots(6,1),hp(75),up,far("Short")],[spent,voice,slots(6,1),hp(35),up],[second,spent,voice,slots(6,1),hp(60),up,buff(G.MIGHTB,false)]],spell(G.HEAL+"@L6",QUICKEN,"Self"),{CooldownRounds:1}),
 R("Low HP and silenced: Potion of Heal",[[mute,hp(50)]],item(G.HEAL),{CooldownRounds:1}),
 R("He burns: run out of his reach",[[first,up,open,burns,near("Far")],[first,up,his(G.STAND,true),near("Far")]],away("Far")),
 R("Swift cast: Dragon Might while he burns",[[spent,voice,open,burns,buff(G.MIGHTB,false),above(60)],[spent,voice,open,burns,buff(G.MIGHTB,false),down]],spell(G.MIGHT+"@L8",null,"Self"),{CooldownRounds:1}),
 R("The breath is not ready: stay out of his reach",[[first,up,inC,wait,near("Far")]],away("Far")),
 // She cannot die during her own Last Stand: every free spell is one more chance for his roll of 1.
 R("Her Last Stand: Dragon Storm",[[free,voice,open,near("Short"),down]],spell(G.STORM+"@L10",null,"Self")),
 R("Her Last Stand: Fire Storm",[[free,voice,open,near("Medium"),down]],spell(G.FIRE+"@L7#512",null,P)),
 R("Breath, at the ground beside him",[[first,open,near("Short"),cold,ready,above(45)],[first,open,near("Short"),cold,ready,down],[second,open,near("Short"),cold,ready]],abil(G.BREATH,P)),
 // The breath reaches 15 m. Right beside him it goes past him, so she stops 10 m away. Hurt, she stays out and heals first: he has fewer Heals than she has.
 R("Hurt: stay out of his reach and heal",[[first,up,inC,voice,slots(6,1),hp(70),near("Far")]],away("Far")),
 R("Come back for the next breath",[[first,open,far("Short"),cold,ready,above(69)],[first,open,far("Short"),cold,ready,down],[first,open,far("Short"),cold,ready,c("Self","SpellSlotsAtLevel","LessThan",6,1)],[second,open,far("Short"),cold,ready]],walk("Cone")),
];
const cfg={GlobalRules:[],CharacterRules:{[DRAGON]:rules},TacticsEnabled:{[DRAGON]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],rules.length,"rules");
