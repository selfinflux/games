// Rules of Wrath Tactics for Fan Dragon against a living opponent whom no saving throw stops (Fan Legend: Reflex 75 to 85, Evasion): node make-dragon-archer-rules.js <output file>
// The breath itself does nothing to him unless he rolls a 1. Its burning does: 270 to 350 every 6 seconds, then his save puts it out. A new breath before that tick throws the tick away.
// Dragon Wrath is no way out: Razmir's Mask sends its rays back at her.
const fs=require("fs");
const {returned,R,G,c,near,far,buff,his,slots,hp,spell,abil,item,toggle,walk,DRAGON}=require("./make-dragon-rules.js");
const QUICKEN=4,P="PointAtConditionTarget",BURN="9c431c6bf3a54bdf86dadb6e983d55ca";
const inC=c("Combat","IsInCombat","Equal","true"),out=c("Combat","IsInCombat","Equal","false");
const free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true),open=his(G.STAND,false),burns=his(BURN,true),cold=his(BURN,false);
const rules=[
 R("Perfect Mind on: all damage is holy",[[inC,buff(G.HOLYB,false)],[out,buff(G.HOLYB,false)]],toggle(G.HOLY,"On")),
 returned,
 R("Free cast: Dragon Pride again",[[free,voice,buff(G.PRIDEB,false),buff(G.PRIDECD,false)]],spell(G.PRIDE+"@L9",null,"Self")),
 // Two Heals a round, 300 each, are about what his bow does in a round. During her own Last Stand they are kept for the moment after it.
 R("Free cast: Heal",[[free,voice,slots(6,1),hp(85),buff(G.STAND,false)]],spell(G.HEAL+"@L6",null,"Self")),
 R("Low HP: Heal + Greater Quicken Rod",[[spent,voice,slots(6,1),hp(60),buff(G.STAND,false),buff(G.MIGHTB,false)]],spell(G.HEAL+"@L6",QUICKEN,"Self"),{CooldownRounds:1}),
 R("Low HP and silenced: Potion of Heal",[[mute,hp(50)]],item(G.HEAL),{CooldownRounds:1}),
 // Every area spell is one more chance for his roll of 1.
 R("Free cast: Dragon Storm",[[free,voice,open,near("Short"),c("Self","HpPercent","GreaterThan",84)],[free,voice,open,near("Short"),buff(G.STAND,true)]],spell(G.STORM+"@L10",null,"Self")),
 R("Free cast: Fire Storm from the Dragon book",[[free,voice,open,near("Medium"),c("Self","HpPercent","GreaterThan",84)],[free,voice,open,near("Medium"),buff(G.STAND,true)]],spell(G.FIRE+"@L7#512",null,P)),
 // Dragon Might lasts 6 seconds and counts when the burning ticks, so it comes after the breath, not before it. It adds about 80 to a tick, a Heal gives back 300:
 // once she is hurt the swift action belongs to the Heal, except during her Last Stand.
 R("Swift cast: Dragon Might while he burns",[[spent,voice,open,burns,buff(G.MIGHTB,false),c("Self","HpPercent","GreaterThan",95)],[spent,voice,open,burns,buff(G.MIGHTB,false),buff(G.STAND,true)]],spell(G.MIGHT+"@L8",null,"Self"),{CooldownRounds:1}),
 R("Breath as soon as the burning has ticked, at the ground beside him",[open,near("Short"),cold],abil(G.BREATH,P)),
 // Not right up to him: from 1 m the breath, aimed at the ground, goes past him. Aimed at himself, it would come back from Razmir's Mask.
 R("Walk closer",[far("Cone")],walk("Cone")),
];
const cfg={GlobalRules:[],CharacterRules:{[DRAGON]:rules},TacticsEnabled:{[DRAGON]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],rules.length,"rules");
