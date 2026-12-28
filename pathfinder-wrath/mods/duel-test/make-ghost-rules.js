// Rules of Wrath Tactics for Fan Ghost (Fighter Mutation Warrior 4 / Bloodrager Bloodrider 16, Trickster, one estoc in both hands): node make-ghost-rules.js <output file> [swarm|fate|null]
// The lock: with Persuasion 3 of the Trickster every enemy he demoralizes cannot act for 6 seconds, without a save. The start of a fight does it to everybody (Persuasion 1),
// Cornugon Smash does it again with every melee hit, and Dazzling Display (Swift) does it to everybody within 9 m once a round.
// swarm: against many bodies the display is worth more than a free cast, because it holds the bodies he does not hit
// fate: Trick Fate was cast before the fight (the demoralize of the first moment is then a 20 as well), so it is renewed after 3 rounds and the first free cast does damage
// six: the slots of level 6 go to Trick Fate as well, Completely Normal (3 rounds), as soon as the three long ones are used up: up to 72 seconds more in which every d20 of his is a 20. It is worth more than a Bolstered Rain of Halberds in a long fight
//   Fan Swarm Five hardly ever hits him (Mobility 3: his check is 87 to 97, their attacks seldom total more; 1 of 2,791 got through in 7 fights), so the question is how fast the Swarm uses up its 20 Scrolls of Resurrection. The set with this option needed 127 and 176 seconds for that.
//   Tried and given up on 2026-12-28: to stop attacking while the main body is down and to hold everybody with Dazzling Display (Move) as well (penalty 10 instead of 20, but it takes 3 seconds, and after it the next attack is a single blow): 183 to 342 seconds
// aim: once Trick Fate is used up he hits a body of the Swarm of fists (armor class 64 to 87) with 1 blow in 12, so Power Attack goes off and Lethal Stance takes the place of Powerful Stance: together +11 to hit
// feint: an estoc in each hand and Two-Weapon Feint: the first blow of every full attack becomes a feint, and with Final Feint the target loses its Dexterity to armor class for the whole round
// voice: he has Skill Focus (Mythic) for Persuasion, a switch
// shatter: he has Shatter Defenses, so whoever is Shaken loses the Dexterity to armor class against him. Without Trick Fate he goes for the bodies that were raised and have lost their protection from fear: he hits them nearly always, the others hardly ever
// null: Magic Nullification against a Swarm of casters. It stops every spell but those under a Grandmaster's Rod (9 charges in the whole game) and takes his own spell buffs away,
//   so it goes on when the first lock runs out: when he has lost 60 HP, or as soon as an enemy who is not locked casts
// wall: against the Swarm of six casters. Magic Nullification goes on with his first action, before the lock of the first moment ends. What still reaches him: 8 casts under a Grandmaster's Rod, and a Horrid Wilting
//   that a caster places on himself within 40 feet. Whoever comes that close is in the reach of the display. Scrolls of Heal are the free casts of the mask. The first clone wears Razmir's Mask, and the mask turns a Scroll of Resurrection back: he dies first, then the main body.
// scrolls: he carries Scrolls of Heal and reads one as the free cast of the mask below 75% HP. main: the main body of a Swarm comes before the clones, wherever it stands
const fs=require("fs"),crypto=require("crypto");
const {G,c,near,far,buff,his,hp,hisHp,slots,spell,abil,walk,toggle}=require("./make-dragon-rules.js");
const has=x=>process.argv.slice(3).includes(x);
const GHOST="257461d9-f5e5-4203-9705-308bc4b1a176",E="EnemyNearest",P="PointAtConditionTarget",swarm=has("swarm"),precast=has("fate"),nullify=has("null")||has("wall"),aim=has("aim"),feint=has("feint"),wall=has("wall"),voiced=has("voice"),scrolls=wall||has("scrolls"),main=wall||has("main"),shatter=has("shatter"),six=has("six");
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("GHOST"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const inC=c("Combat","IsInCombat","Equal","true"),free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false);
const RAGE="e3a0056eedac7754ca9a50603ba05177",RAGEB="5eac31e457999334b98f98b60fc73b2f",FORM="c297a272bf05f4f4193866320e8fc32e",FORMB="dc560a0b24aff0c458d4b476484c2de8";
const FATE="6e109d21da9e1c44fb772a9eca2cafdd",FATEB="29d646e16e2539e45964f708f4c4f000",RAIN="a759d339d98572a42a0c6e1dcc33453d",LOCK="59d5b088ca25459d9a19a94b3d5fdc68";
const NULL="6c3758e6249f2214a90a0fdf0b704146",NULLB="0106ce9e9e79dd447b638d1c0afdb62b";
const SWIFT="3de922e9946e9804a95500ad97ba2cb2";
const ON={ // ability that switches it on, buff that shows it is on
 "Power Attack":["a7b339e4f6ff93a4697df5d7a87ff619","5898bcf75a0942449a5dc16adc97b279"],"Powerful Stance":["60618a55300b11d4284f32f12336ab04","539e480bcfe6d6f48bdd90418240b50f"],
 "Close to the Abyss":["0b57876f5dbbc784186b8b1f7d678602","1a5bf4d647f4ab742b2faf9cace526e9"],...(feint?{"Two-Weapon Feint":["07bac532c0b34010945848bd06ce534d","621523572cfe4dc48ee1bdddba2f4725"]}:{})};
const FEAST="9ceda15737ea8654e853f8d1c52f1043",CLONE1="d34bc72ecb984628ba8df9fb994eeef4",MAIN="ffc8281f41784aff93465d796a95a99e"; // Swarm Feast; "Swarm Clone 1 exists", on every body but the first clone; "Swarm Clone 5 exists", on the main body only
const LETHAL=["43696e91d2a67e34981925f0c62bff40","16649b2e80602eb48bbeaad77f9f365f"];
const potion={Action:{Type:"CastSpell",AbilityId:G.HEAL,FallbackAbilityIds:[],Sources:"Potion",MetamagicRod:null},Target:{Type:"Self",Filter:""}},scroll={Action:{Type:"CastSpell",AbilityId:G.HEAL,FallbackAbilityIds:[],Sources:"Scroll",MetamagicRod:null},Target:{Type:"Self",Filter:""}},attack={Action:{Type:"AttackTarget"},Target:{Type:E,Filter:""}},hit={Action:{Type:"AttackTarget"},Target:{Type:"ConditionTarget",Filter:""}};
const fate=buff(FATEB,true),loose=his(LOCK,false),held=his(LOCK,true);
// The nearest enemy that is no pet: an animal companion that stands in front does not hold him up. Whoever is in his Last Stand cannot die for 12 seconds, so another character comes first, if there is one.
const ab=(op,n)=>c(E,"ABMinusAC",op,n);
// For the plugin a clone of a Swarm is a pet like a wolf. Against a Swarm the class tells them apart, so that he does not go on hitting a main body in its Last Stand while clones stand beside him.
const person=swarm?c(E,"HasClass","Equal","class:SwarmThatWalks"):c(E,"IsPet","Equal","false"),mortal=his(G.STAND,false);
// Every other rule waits for Trick Fate, as long as it can be cast at once: a switch or an attack in the same moment interrupts the spell (a duel was lost that way), and a running attack keeps it back for 6 seconds.
const no7=c("Self","SpellSlotsAtLevel","LessThan",7,1),no6=c("Self","SpellSlotsAtLevel","LessThan",6,1);
const first=(...C)=>nullify?[C]:[[...C,fate],[...C,spent],[...C,no7,...(six?[no6]:[])],[...C,buff(G.SILENCE,true)],[...C,far("Medium")]];
const ghost=[
 ...(nullify?[R("Magic Nullification on",[...(wall?[[inC,buff(NULLB,false)]]:[[inC,buff(NULLB,false),hp(99)],[inC,buff(NULLB,false),c("Combat","CombatRounds","GreaterOrEqual",0.9)]])],toggle(NULL,"On"))]:[]),
 // Skill Focus (Mythic) for Persuasion: a die below 10 counts as 10, so the display never fails
 ...(voiced?[R("Take 10 on Persuasion on",[inC,buff("139c49a357e16654bb31f5f63ed32d10",false)],toggle("073cb12cc07871a47860b3c75e536382","On"),{CooldownRounds:3})]:[]),
 // Trick Fate, extended and completely normal: 6 rounds in which every d20 of his is a 20. Free with Razmir's Mask, three a day. First of all: using any other ability takes the free cast of the mask away for up to 6 seconds.
 // Again after 5 rounds, so that no round is left without it.
 R("Free cast: Trick Fate",[inC,free,voice,slots(7,1),near("Medium"),...(precast?[c("Combat","CombatRounds","GreaterOrEqual",3)]:[])],spell(FATE+"@L7#72",null,"Self"),{CooldownRounds:5}),
 R("Free cast: Trick Fate, when it was taken away",[inC,free,voice,slots(7,1),buff(FATEB,false),near("Medium")],spell(FATE+"@L7#72",null,"Self")),
 ...(six?[R("Free cast: Trick Fate, the short one",[inC,free,voice,no7,slots(6,1),buff(FATEB,false),near("Medium")],spell(FATE+"@L6#64",null,"Self"))]:[]),
 // The rage costs nothing (Limitless Rage), and the ghost form ends with it. The form can be taken once a day and only while he rages, and the rage starts in a fight only.
 R("Bloodrage on",first(inC,buff(RAGEB,false)),toggle(RAGE,"On"),{CooldownRounds:1}),
 R("Incorporeal Bloodrager",first(inC,buff(RAGEB,true),buff(FORMB,false)),abil(FORM,"Self"),{OncePerCombat:true}),
 ...Object.entries(ON).map(([n,[a,b]])=>R(n+" on",aim&&/^Power/.test(n)?[...first(inC,buff(b,false),ab("GreaterOrEqual",6)),[inC,buff(b,false),fate]]:first(inC,buff(b,false)),toggle(a,"On"),{CooldownRounds:3})),
 // Without Trick Fate the attack bonus decides. The margin is the attack bonus with what is switched on now, minus the armor class of the nearest enemy: 11 points lie between both ways to strike, so the two pairs of rules never fight each other.
 ...(aim?[["Power Attack",ON["Power Attack"],"Off"],["Powerful Stance",ON["Powerful Stance"],"Off"],["Lethal Stance",LETHAL,"On"]].map(([n,[a,b],w])=>R(n+" "+w.toLowerCase()+": Trick Fate is used up and he misses",[inC,buff(b,w==="Off"),buff(FATEB,false),c("Self","SpellSlotsAtLevel","LessThan",7,1),ab("LessThan",w==="Off"?-5:3)],toggle(a,w),{CooldownRounds:3})):[]),
 // Without the lock the enemy acts: the display comes before everything else. It takes the free cast of the mask away.
 R("Dazzling Display (Swift): the enemy is free",first(inC,person,near("Short"),loose),abil(SWIFT,"Self")),
 ...(scrolls?[R("Free cast: Scroll of Heal",[inC,free,hp(75)],scroll)]:[]),
 R("Free cast: Potion of Heal",[inC,free,hp(70)],potion),
 // No attack roll, no half for a save, and the weapon immunity of a Swarm does not know it. Selective spares him and his horse.
 ...(six?[]:[R("Free cast: Rain of Halberds, Bolstered",[inC,free,voice,person,near("Medium"),slots(6,1)],spell(RAIN+"@L6#832",null,P))]),
 R("Free cast: Rain of Halberds",[inC,free,voice,person,near("Medium"),slots(5,1)],spell(RAIN+"@L5#320",null,P)),
 R("Dazzling Display (Swift) after the free cast",[inC,near("Short"),...(swarm?[]:[spent])],abil(SWIFT,"Self")),
 R("Potion of Heal instead of an attack",[inC,hp(25),buff(G.STAND,false),held],potion,{CooldownRounds:1}),
 ...(wall?[R("Full attack: the first clone, whom no scroll can raise",[inC,his(FEAST,true),his(CLONE1,false),mortal],hit)]:[]),
 ...(main?[R("Full attack: the main body",first(inC,his(MAIN,true),mortal),hit),R("Full attack: another clone",first(inC,his(FEAST,true),mortal),hit)]:[]),
 // Greater Heroism and Heroic Invocation protect from fear. Whoever was raised a moment ago cannot be targeted for 6 seconds
 ...(shatter?[R("Full attack: a body that Shatter Defenses leaves flat-footed",(C=>six?[[...C,spent],[...C,no7,no6]]:[C])([inC,buff(FATEB,false),person,mortal,near("Medium"),his("b8da3ec045ec04845a126948e1f4fc1a",false),his("fd8fb2c1d622556468a04bea949eb7da",false),his("12f2f2cf326dfd743b2cce5b14e99b3c",false)]),hit)]:[]),
 R("Full attack: the nearest character",first(inC,person,mortal),hit),
 R("Full attack: in his Last Stand, but nobody else is there",first(inC,person),hit),
 R("Full attack: only animals are left",first(inC),attack),
];
// Under Magic Nullification a spell of his own lasts until the next round only, so Trick Fate is not worth the free cast.
if(nullify)for(let i=ghost.length-1;i>=0;i--)if(/^Free cast: Trick Fate/.test(ghost[i].Name))ghost.splice(i,1);
module.exports={GHOST,ghost};
if(require.main===module){
 const cfg={GlobalRules:[],CharacterRules:{[GHOST]:ghost},TacticsEnabled:{[GHOST]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],ghost.length,"rules");
}
