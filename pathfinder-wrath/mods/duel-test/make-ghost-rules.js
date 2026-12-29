// Rules of Wrath Tactics for Fan Ghost (Fighter Mutation Warrior 4 / Bloodrager Bloodrider 16, Trickster with Persuasion 3 and Mobility 3, one estoc in both hands): node make-ghost-rules.js <output file> [unit id]
// One file for every opponent. After it run add-lawful-shot.js and add-lawful-potion.js.
// The lock: with Persuasion 3 every enemy he demoralizes cannot act for 6 seconds, without a save. The start of a fight does it to everybody (Persuasion 1), Cornugon Smash does it again with every melee hit,
// and Dazzling Display does it to everybody within about 10 m (30 feet and the size of the target): as a swift action with a penalty of 20, as a move action with a penalty of 10. With Skill Focus (Mythic) a die below 10 counts as 10, so neither of them fails.
// The rain: Rain of Halberds has no attack roll, no spell resistance, no save that matters and no upper limit for its dice. Under a Grandmaster's Rod it does 450 to 540 to every body of a Swarm within 6 m, and 300 to 360 to anybody else.
//   The nine charges of the two rods meet his nine slots of levels 5 and 6. Only as the free cast of Razmir's Mask: for a spontaneous caster a spell with metamagic takes a full round otherwise, and every hit on the way breaks it.
// The free cast comes back on every sixth second of the fight, and every ability that is not a spell takes it away until then. So against a Swarm of casters he keeps time (clock below):
//   first the Rain, right after the tick; then the display as a swift action, which works at once; then the one as a move action, which works 3.5 seconds after its start and holds him for 4.5, so it is over before the next tick.
//   Each of them locks for 6 seconds, so there is no gap between two rounds. Without the clock both fell into step, the display took every free cast, and he did no more damage (seen on 2026-12-28).
//   In the third round the clones arrive one after the other: the swift display waits for the first two, and the other one starts right behind it.
// Magic Nullification: against a Swarm of casters only. It stops every spell but those under a Grandmaster's Rod (9 charges in the whole game) and those a caster places on himself, and it takes his own spell buffs away.
const fs=require("fs"),crypto=require("crypto");
const {G,c,near,far,buff,his,hp,hisHp,slots,spell,abil,walk,toggle}=require("./make-dragon-rules.js");
const GHOST=process.argv[3]||"00000000-0000-0000-0000-000000000000",E="EnemyNearest",P="PointAtConditionTarget";
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("GHOST2"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const inC=c("Combat","IsInCombat","Equal","true"),free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false),round=(op,n)=>c("Combat","CombatRounds",op,n);
const RAGE="e3a0056eedac7754ca9a50603ba05177",RAGEB="5eac31e457999334b98f98b60fc73b2f",FORM="c297a272bf05f4f4193866320e8fc32e",FORMB="dc560a0b24aff0c458d4b476484c2de8";
const FATE="6e109d21da9e1c44fb772a9eca2cafdd",FATEB="29d646e16e2539e45964f708f4c4f000",RAIN="a759d339d98572a42a0c6e1dcc33453d",LOCK="59d5b088ca25459d9a19a94b3d5fdc68";
const NULL="6c3758e6249f2214a90a0fdf0b704146",NULLB="0106ce9e9e79dd447b638d1c0afdb62b",SWIFT="3de922e9946e9804a95500ad97ba2cb2",MOVE="08c10a3914fa5bf459054a34a7541704";
const FEAST="9ceda15737ea8654e853f8d1c52f1043",MAIN="ffc8281f41784aff93465d796a95a99e"; // Swarm Feast, on every body of a Swarm; "Swarm Clone 5 exists", on the main body only
const GM=3,MAX=2;                                                                          // Empower and Maximize together: the Grandmaster's Rod
const TEN={"Take 10 on Persuasion":["073cb12cc07871a47860b3c75e536382","139c49a357e16654bb31f5f63ed32d10"],"Take 10 on Mobility":["915ec70c04d0f4944b4d783a6644dbd3","b2ca40c7d67aeb441a20555d19890718"]};
const ON={"Power Attack":["a7b339e4f6ff93a4697df5d7a87ff619","5898bcf75a0942449a5dc16adc97b279"],"Powerful Stance":["60618a55300b11d4284f32f12336ab04","539e480bcfe6d6f48bdd90418240b50f"],"Close to the Abyss":["0b57876f5dbbc784186b8b1f7d678602","1a5bf4d647f4ab742b2faf9cace526e9"]};
const heal=Sources=>({Action:{Type:"CastSpell",AbilityId:G.HEAL,FallbackAbilityIds:[],Sources,MetamagicRod:null},Target:{Type:"Self",Filter:""}}),hit={Action:{Type:"AttackTarget"},Target:{Type:"ConditionTarget",Filter:""}},attack={Action:{Type:"AttackTarget"},Target:{Type:E,Filter:""}};
const fate=buff(FATEB,true),noFate=buff(FATEB,false),loose=his(LOCK,false),held=his(LOCK,true),mortal=his(G.STAND,false),open=his(G.RISING,false),nul=buff(NULLB,true),plain=buff(NULLB,false);
// For the plugin a clone of a Swarm is a pet like a wolf, and it has no Swarm class. Swarm Feast tells every body of a Swarm apart, and the class Wizard tells the Swarm of casters from the one with weapons.
const BODY="f174edb878814aa19480904ccbbf4847",swarm=his(BODY,true),body=his(FEAST,true),main=his(MAIN,true),wizard=c(E,"HasClass","Equal","class:Wizard"),fighter=c(E,"HasClass","NotEqual","class:Wizard"),single=[c(E,"IsPet","Equal","false"),his(FEAST,false)];
// How many bodies: a rule on "the enemy" sees one of them only, a count sees all.
const cnt=(p,op,v,how="GreaterOrEqual")=>c("EnemyCount",p,op,v,1,how),around=[cnt("HasBuff","Equal",BODY),cnt("WithinRange","LessOrEqual","Short")],loose9=[...around,cnt("HasBuff","NotEqual",LOCK)],alone=[cnt("HasBuff","Equal",BODY,"LessThan"),cnt("WithinRange","LessOrEqual","Short","LessThan")];
// clock(from, a, b, ...): between a and b of every round after the tick, from this round on for 40 rounds. Rounds count from 0.
const ROUNDS=40,clock=(from,a,b,...C)=>Array.from({length:ROUNDS-from},(_,k)=>[round("GreaterOrEqual",+(k+from+a).toFixed(2)),round("LessOrEqual",+(k+from+b).toFixed(2)),...C]);
// clone(n, ...more): one statement about clone n of a Swarm of casters. "Swarm Clone n exists" is on the main body and on every clone made after clone n, so clone n lacks its own mark and has all marks below it.
const MARK=["d34bc72ecb984628ba8df9fb994eeef4","126b4d07fefe496d9df612cd9f4fd75c","960b4715556643fea8d42093cce52136","7924b236f64b4d8eb317fb99a5cd71fc",MAIN];
const clone=(n,...more)=>[...(n>1?[cnt("HasBuff","Equal",MARK[n-2])]:[]),cnt("HasBuff","NotEqual",MARK[n-1]),cnt("HasClass","Equal","class:Wizard"),...more],within=r=>cnt("WithinRange","LessOrEqual",r),beyond=r=>cnt("WithinRange","GreaterThan",r),unlocked=cnt("HasBuff","NotEqual",LOCK);
const from=n=>round("GreaterOrEqual",n),to=n=>round("LessThan",n);
const several=n=>[c("EnemyCount","HasBuff","Equal",BODY,n),c("EnemyCount","WithinRange","LessOrEqual","Short",n)],loose2=[...several(2),c("EnemyCount","HasBuff","NotEqual",LOCK,2)],held2=[...several(2),c("EnemyCount","HasBuff","Equal",LOCK,2)],held4=[...several(4),c("EnemyCount","HasBuff","Equal",LOCK,4)];
const no=l=>c("Self","SpellSlotsAtLevel","LessThan",l,1),dry=[no(5),no(6)];
// Outside of Magic Nullification every other rule waits for Trick Fate, as long as it can be cast at once: a switch or an attack in the same moment interrupts the spell, and a running attack keeps it back for 6 seconds. Not against a Swarm of casters.
const first=(...C)=>[[...C,nul],[...C,swarm,wizard],[...C,fate],[...C,spent],[...C,no(7)],[...C,buff(G.SILENCE,true)],[...C,far("Medium")]];
const strike=(...C)=>[[...C,plain,fighter,fate],[...C,plain,fighter,spent],[...C,plain,fighter,no(7)],[...C,plain,fighter,buff(G.SILENCE,true)],[...C,plain,fighter,far("Medium")]];
// Two kinds of fight against a Swarm of casters. In the first the clones walk up to him: from the third round on four or five of them stand within 10 m, and the clock below keeps them all locked until the main body is dead.
// In the second they keep their distance, and whoever is free raises the main body beside himself with a scroll. Then the charges have to last: a raised body has about 507 HP and no buffs, so one Rain of level 6 (540) kills it,
// and what is left of a body takes one of level 5 (450) or 7 (360, with the Greater Maximize rod). A scroll takes the standard action, so it costs nothing as long as he only displays and rains.
const LATE=3.4,few=[c("EnemyCount","HasBuff","Equal",BODY,4,"LessThan"),c("EnemyCount","WithinRange","LessOrEqual","Short",4,"LessThan")],mainLives=c("EnemyCount","HasBuff","Equal",MAIN,1),late=round("GreaterOrEqual",LATE),other=his(MAIN,false);
const oneFree=[c("EnemyCount","HasBuff","Equal",BODY,2,"LessThan"),c("EnemyCount","WithinRange","LessOrEqual","Short",2,"LessThan"),c("EnemyCount","HasBuff","NotEqual",LOCK,2,"LessThan")];
const pair=[c("EnemyCount","HasBuff","Equal",BODY,2),c("EnemyCount","WithinRange","LessOrEqual","Cone",2)],soon=round("GreaterOrEqual",2.42);
// The lock lasts 6 seconds, and so does the pause of a swift action: two swift displays in a row leave a gap of up to half a second, in which every caster acts once. So the two displays take turns, the swift one in the
// first half of a round, right after the free cast, the other one ordered in the first 2.3 seconds, so that it works 3.5 seconds later. A potion or a scroll spends the move action, so nobody drinks while two or more are locked.
const mainDead=c("EnemyCount","HasBuff","Equal",MAIN,1,"LessThan"),empty=[no(5),no(6),no(7)],COUNTS=3.4;
const two=several(2);
const RAINS=[[6,832],[5,320]],rain=(l,m,rod,at=P)=>spell(RAIN+"@L"+l+"#"+m,rod,at),HERE="PointAtSelf";
// Another Trickster who demoralizes: Take 10 on Persuasion is on. The first moment locks both of them for 6 seconds, and both are free again in the same moment, whatever their initiative is: whoever displays first then keeps the other one locked.
// So nothing may come before the display that needs the same action: Trick Fate takes the free cast, the ghost form the swift action, a full attack the next 6 seconds (and every blow is parried). In one moment he can do one thing of each kind:
// the Rain as the free cast, the display as the swift action, and a step towards the enemy or a scroll. The move action version of the display would take the next free cast away.
const RIVALB=TEN["Take 10 on Persuasion"][1],rival=his(RIVALB,true),nobody=his(RIVALB,false),also=(x,...groups)=>(Array.isArray(groups[0][0])?groups[0]:groups).map(C=>[...C,x]);
const against=[
 ...[[6,832,GM],[5,320,GM],[7,768,MAX]].map(([l,m,rod])=>R("Another Trickster: Rain of Halberds "+l+" as the free cast",[inC,rival,free,voice,mortal,near("Medium"),slots(l,1)],spell(RAIN+"@L"+l+"#"+m,rod,P))),
 R("Another Trickster: Dazzling Display (Swift) at once",[inC,rival,near("Short")],abil(SWIFT,"Self")),
 R("Another Trickster: walk up to him",[inC,rival,far("Short")],walk("Melee")),
 R("Another Trickster: Scroll of Heal in the moment both are free",[inC,rival,loose,hp(65)],heal("Scroll")),
];
const ghost=[
 ...against,
 ...Object.entries(TEN).map(([n,[a,b]])=>R(n+" on",[inC,buff(b,false)],toggle(a,"On"),{CooldownRounds:3})),
 // The first free cast falls at 5.3 seconds, the second right after the tick at 6.0. The first Horrid Wilting lands at 8.2.
 R("Magic Nullification on: a Swarm of casters",[[inC,plain,swarm,wizard,spent,from(1.05)],[inC,plain,swarm,wizard,from(1.25)],[inC,plain,swarm,wizard,hp(85)]],toggle(NULL,"On")),
 // The lock of the first moment holds everybody for 6 seconds, and he acts late: he uses the time to walk up to the main body of a Swarm.
 R("Walk up to the main body while nobody can act",[[inC,to(0.8),main,fighter,far("Melee")],[inC,to(0.04),main,wizard,far("Melee")]],walk("Melee")),
 // A Swarm of casters: the main body and clone 1 stand 11.7 m apart, and a Rain reaches 6.6 m. So he walks in between them, and one Rain covers both.
 R("Swarm of casters: walk towards clone 1",[inC,from(0.04),to(0.29),...clone(1,beyond("Melee"))],walk("Melee")),
 R("Swarm of casters: stop 5 m from the main body",[inC,from(0.29),to(0.8),main,wizard,far("Cone")],walk("Cone")),
 R("Free cast: Scroll of Heal, below a third",[inC,free,nul,hp(33)],heal("Scroll")),
 // Against a Swarm of casters the main body first, with the smallest Rain that is enough for what it has left, then whoever is nearest. Level 6 is kept for the main body.
 R("Free cast: Rain of Halberds 6 + Grandmaster's Rod, on the main body and clone 1 at once",[inC,free,voice,main,wizard,mortal,open,near("Short"),far("Cone"),from(0.38),to(0.47),slots(6,1)],rain(6,832,GM,HERE)),
 R("Free cast: Rain of Halberds 5 + Grandmaster's Rod, on the main body and clone 1 at once",[inC,free,voice,main,wizard,mortal,open,near("Cone"),from(0.9),to(1.4),slots(5,1)],rain(5,320,GM,HERE)),
 R("Free cast: Rain of Halberds 7 + Greater Maximize Metamagic Rod, on the main body and clone 1 at once",[inC,free,voice,nul,main,mortal,open,near("Cone"),hisHp("LessThan",250),from(2),to(3.6),slots(7,1)],rain(7,768,MAX,HERE)),
 R("Free cast: Rain of Halberds 5 + Grandmaster's Rod, on the main body and clone 1 at once, after the Last Stand",[inC,free,voice,nul,main,mortal,open,near("Cone"),from(2),to(3.6),slots(5,1)],rain(5,320,GM,HERE)),
 R("Free cast: Rain of Halberds 7 + Greater Maximize Metamagic Rod, the main body has little left",[[inC,free,voice,nul,main,mortal,open,from(2),to(COUNTS),hisHp("LessThan",250),near("Medium"),slots(7,1)],[inC,free,voice,nul,main,mortal,open,from(COUNTS),hisHp("LessThan",250),near("Medium"),slots(7,1)]],rain(7,768,MAX)),
 R("Free cast: Rain of Halberds 5 + Grandmaster's Rod, the main body has less than 430 HP",[[inC,free,voice,nul,main,mortal,open,hisHp("LessThan",430),near("Medium"),to(COUNTS),slots(5,1)],[inC,free,voice,nul,main,mortal,open,hisHp("LessThan",430),near("Medium"),from(COUNTS),slots(5,1)],[inC,free,voice,main,wizard,mortal,open,hisHp("LessThan",430),near("Medium"),from(0.47),slots(5,1)]],rain(5,320,GM)),
 ...RAINS.map(([l,m])=>R("Free cast: Rain of Halberds "+l+" + Grandmaster's Rod, the main body of a Swarm of casters",[[inC,free,voice,nul,main,mortal,open,near("Medium"),to(COUNTS),slots(l,1)],[inC,free,voice,nul,main,mortal,open,near("Medium"),from(COUNTS),slots(l,1)],[inC,free,voice,main,wizard,mortal,open,near("Medium"),from(0.47),slots(l,1)]],rain(l,m,GM))),
 R("Free cast: Rain of Halberds 7 + Greater Maximize Metamagic Rod, the main body",[[inC,free,voice,nul,main,mortal,open,near("Medium"),to(COUNTS),slots(7,1)],[inC,free,voice,nul,main,mortal,open,near("Medium"),from(COUNTS),slots(7,1)]],rain(7,768,MAX)),
 ...RAINS.map(([l,m])=>R("Free cast: Rain of Halberds "+l+" + Grandmaster's Rod, another caster",[...(l===5?[[inC,free,voice,nul,swarm,other,mortal,open,hisHp("GreaterThan",130),near("Short"),to(3.3),slots(5,1)]]:[]),[inC,free,voice,nul,swarm,other,mortal,open,near("Medium"),from(COUNTS),slots(l,1)]],rain(l,m,GM))),
 R("Free cast: Rain of Halberds 7 + Greater Maximize Metamagic Rod, another caster",[inC,free,voice,nul,swarm,other,mortal,open,near("Medium"),from(COUNTS),slots(7,1),no(5),no(6)],rain(7,768,MAX)),
 // Trick Fate, extended and completely normal: 6 rounds in which every d20 of his is a 20. Against everybody else it comes first of all, and again after 5 rounds, so that no round is left without it.
 R("Free cast: Trick Fate",[inC,free,voice,plain,fighter,slots(7,1),near("Medium"),nobody],spell(FATE+"@L7#72",null,"Self"),{CooldownRounds:5}),
 R("Free cast: Trick Fate, when it was taken away",[inC,free,voice,plain,fighter,slots(7,1),noFate,near("Medium"),nobody],spell(FATE+"@L7#72",null,"Self")),
 // The rage costs nothing (Limitless Rage), and the ghost form ends with it. The form can be taken once a day and only while he rages, and the rage starts in a fight only.
 R("Free cast: Scroll of Heal, nobody is there for a Rain",[[inC,free,nul,hp(75),from(2),to(2.13)],[inC,free,nul,hp(75),from(COUNTS)]],heal("Scroll")),
 // Nobody is left who could raise the main body, as long as all of them stay locked for 12 seconds: both displays as often as he can, and nothing else.
 R("Dazzling Display (Swift): the main body is dead",[inC,nul,from(3),mainDead],abil(SWIFT,"Self")),
 R("Dazzling Display (Move): the main body is dead",[inC,nul,from(3),mainDead],abil(MOVE,"Self")),
 R("Dazzling Display (Swift): a Swarm of casters, before the lock of the first moment runs out",[inC,main,wizard,spent,from(0.8),to(1.2),near("Short")],abil(SWIFT,"Self")),
 R("Bloodrage on",first(inC,buff(RAGEB,false)),toggle(RAGE,"On"),{CooldownRounds:1}),
 R("Incorporeal Bloodrager",also(nobody,[[inC,buff(RAGEB,true),buff(FORMB,false),swarm,wizard,from(1.8)],...[nul,fate,spent,no(7),buff(G.SILENCE,true),far("Medium")].flatMap(x=>[[inC,buff(RAGEB,true),buff(FORMB,false),main,fighter,x],[inC,buff(RAGEB,true),buff(FORMB,false),other,x]])]),abil(FORM,"Self"),{OncePerCombat:true}),
 ...Object.entries(ON).map(([n,[a,b]])=>R(n+" on",first(inC,buff(b,false)),toggle(a,"On"),{CooldownRounds:3})),
 // Whoever is not locked acts. The display takes the free cast of the mask away, so it stands below the free casts that count.
 // Nobody else can be aimed at (in his Last Stand with HP left, or raised a moment ago): better so than not at all.
 // Until the clones have arrived the swift display waits for two who are free: used for one alone, it was missing when three others came (seen in two counted duels of 2026-12-29).
 R("Dazzling Display (Swift): a caster within 10 m is free",[[inC,nul,to(3),...loose2],[inC,nul,from(2.33),to(3),...loose9],[inC,nul,from(3),...loose2],[inC,nul,spent,from(3),...loose9],...clock(3,0.2,0.99,inC,nul,...loose9)],abil(SWIFT,"Self")),
 // The clock of the plugin runs 0.3 seconds ahead of the rounds. A display ordered at the first moment of its round came just before the mask gave the free cast back and took it away, round after round (seen on 2026-12-29).
 R("Dazzling Display (Swift): before the lock runs out",[...clock(3,0.1,0.34,inC,nul,spent,...several(3)),...clock(3,0.34,0.5,inC,nul,...several(3)),...clock(3,0.42,0.5,inC,nul,...two),...clock(3,0.8,0.99,inC,nul,...two),[inC,nul,from(3),...empty,...around]],abil(SWIFT,"Self")),
 R("Potion of Heal, once a round",[[inC,nul,spent,hp(75),to(1.8)],[inC,nul,spent,hp(70),from(2.45),to(2.8),...held2],[inC,nul,spent,hp(30),from(2)],[inC,nul,spent,hp(75),from(2),...alone],[inC,nul,hp(50),...empty]],heal("Potion"),{CooldownRounds:1}),
 R("Scroll of Heal, once a round",[[inC,nul,spent,hp(65),from(2),...alone],[inC,nul,hp(50),...empty]],heal("Scroll")),
 // A running attack keeps every other action back for up to 5.5 seconds. So it comes only when all Rains are used up, not more than once in 6 seconds.
 R("Full attack: the main body, raised again",[inC,nul,late,main,mortal,open,near("Medium"),...empty],hit,{CooldownRounds:1}),
 R("Full attack: another caster, while nobody can aim at the main body",[inC,nul,late,swarm,other,mortal,open,held,near("Short"),...empty],hit,{CooldownRounds:1}),
 R("Dazzling Display (Move): over before the next tick",[
  [inC,nul,spent,from(1.02),to(1.36),...around],[inC,nul,from(1.8),to(1.97),...around],[inC,nul,spent,from(2.02),to(2.2),...around],
  [inC,nul,spent,from(3.1),to(3.38),...several(3)],...clock(4,0.1,0.38,inC,nul,spent,...two),...clock(4,0.17,0.38,inC,nul,...two)],abil(MOVE,"Self")),
 R("Dazzling Display (Swift): a body is free",first(inC,plain,fighter,body,near("Short"),loose),abil(SWIFT,"Self")),
 R("Dazzling Display (Swift): the enemy is free",also(nobody,first(inC,...single,near("Short"),loose)),abil(SWIFT,"Self")),
 R("Free cast: Scroll of Heal",[inC,free,plain,hp(70)],heal("Scroll")),
 R("Free cast: Potion of Heal",[inC,free,plain,hp(65)],heal("Potion")),
 // Against everybody else the free casts between two Trick Fates do damage: a Swarm loses more by it, so its main body comes first.
 ...RAINS.map(([l,m])=>R("Free cast: Rain of Halberds "+l+" + Grandmaster's Rod, the main body",[[inC,free,voice,plain,fighter,fate,main,mortal,open,near("Medium"),slots(l,1)],[inC,free,voice,plain,fighter,no(7),main,mortal,open,near("Medium"),slots(l,1)]],rain(l,m,GM))),
 ...RAINS.map(([l,m])=>R("Free cast: Rain of Halberds "+l+" + Grandmaster's Rod, another body",[[inC,free,voice,plain,fighter,fate,body,mortal,open,near("Medium"),slots(l,1)],[inC,free,voice,plain,fighter,no(7),body,mortal,open,near("Medium"),slots(l,1)]],rain(l,m,GM))),
 ...RAINS.map(([l,m])=>R("Free cast: Rain of Halberds "+l+" + Grandmaster's Rod, one enemy",[[inC,free,voice,plain,fate,...single,mortal,near("Medium"),slots(l,1)],[inC,free,voice,plain,no(7),...single,mortal,near("Medium"),slots(l,1)]],rain(l,m,GM))),
 R("Dazzling Display (Swift) after the free cast",[inC,plain,near("Short"),spent,nobody],abil(SWIFT,"Self")),
 R("Potion of Heal instead of an attack",[inC,plain,hp(25),buff(G.STAND,false),held],heal("Potion"),{CooldownRounds:1}),
 // Whoever is in his Last Stand cannot die for 12 seconds, so another body or character comes first, if there is one. A Swarm has lost when its main body stays down.
 R("Full attack: the main body",strike(inC,main,mortal),hit),
 R("Full attack: another body",strike(inC,body,mortal),hit),
 R("Full attack: the nearest character",also(nobody,strike(inC,...single,mortal)),hit),
 R("Full attack: in his Last Stand, but nobody else is there",also(nobody,[...strike(inC,body),...strike(inC,...single)]),hit),
 R("Full attack: only animals are left",also(nobody,strike(inC)),attack),
];
module.exports={GHOST,ghost};
if(require.main===module){
 const cfg={GlobalRules:[],CharacterRules:{[GHOST]:ghost},TacticsEnabled:{[GHOST]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],ghost.length,"rules for",GHOST);
}
