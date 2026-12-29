// Rules of Wrath Tactics for Fan Ghost against monsters: node make-ghost-monster-rules.js <output file> [unit id] [options, comma separated]
// The idea: the shout of the first moment locks everybody for 6 seconds, and whoever holds a melee weapon then strikes himself down. Nothing may start his 6 seconds again.
// Whoever is left after that (archers, bodies without a weak spot, bosses who cannot be locked) dies under Trick Fate, where every die of Fan Ghost is a 20.
// A full attack takes 6 seconds, and nothing else can be cast while it runs. So he starts none during the first lock, and every later one right after a Dazzling Display.
// Big ones (more than 900 HP, all story bosses among them) are immune to the coup de grace, but not to the lock itself: the opening shout holds 38 of 42 of them. So no waiting there:
// Trick Fate at once, Power Attack on, and every hit starts the 6 seconds again (Cornugon Smash, no penalty on the check, a 20 on the die).
// options: norain, nofate; noboss = no Rain of Halberds on a boss; wizard = Summon Perpetually Annoyed Wizard in the first round; tick=<seconds>
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const {G,c,near,buff,his,hp,hisHp,slots,spell,abil,toggle,walk,nothing}=require("./make-dragon-rules.js");
const GHOST=process.argv[3]||"00000000-0000-0000-0000-000000000000",O=new Set((process.argv[4]||"").split(",").filter(Boolean)),E="EnemyNearest",tick=+([...O].find(x=>/^tick=/.test(x))||"tick=0.2").slice(5);
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("GHOSTHUNT"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const inC=c("Combat","IsInCombat","Equal","true"),free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false),round=(op,n)=>c("Combat","CombatRounds",op,n),from=n=>round("GreaterOrEqual",n),until=n=>round("LessThan",n),empty=l=>c("Self","SpellSlotsAtLevel","LessThan",l,1);
const RAGE="e3a0056eedac7754ca9a50603ba05177",RAGEB="5eac31e457999334b98f98b60fc73b2f",FORM="c297a272bf05f4f4193866320e8fc32e",FORMB="dc560a0b24aff0c458d4b476484c2de8";
const FATE="6e109d21da9e1c44fb772a9eca2cafdd",FATEB="29d646e16e2539e45964f708f4c4f000",RAIN="a759d339d98572a42a0c6e1dcc33453d",LOCK="59d5b088ca25459d9a19a94b3d5fdc68",SWIFT="3de922e9946e9804a95500ad97ba2cb2",WIZARD="dd679ef3aa4a71a4da192aeb0040d84b";
const TEN={"Take 10 on Persuasion":["073cb12cc07871a47860b3c75e536382","139c49a357e16654bb31f5f63ed32d10"],"Take 10 on Mobility":["915ec70c04d0f4944b4d783a6644dbd3","b2ca40c7d67aeb441a20555d19890718"]};
const PA=["a7b339e4f6ff93a4697df5d7a87ff619","5898bcf75a0942449a5dc16adc97b279"],ON={"Powerful Stance":["60618a55300b11d4284f32f12336ab04","539e480bcfe6d6f48bdd90418240b50f"],"Close to the Abyss":["0b57876f5dbbc784186b8b1f7d678602","1a5bf4d647f4ab742b2faf9cace526e9"]};
// Conditions about "Enemy" in one group mean one and the same enemy. Those about "EnemyCount" count the enemies who fulfil all of them, and the conditions about "Enemy" of that group too:
// so whatever stands beside a count asks for the nearest enemy (E) or the one with the most levels (TOP). "EnemyHighestHp" goes by the share of HP that is left, not by the number.
const any=(p,op,v)=>c("Enemy",p,op,v),count=(n,how,...L)=>L.map(([p,op,v])=>c("EnemyCount",p,op,v,n,how)),none=(...L)=>count(1,"LessThan",...L),some=(n,...L)=>count(n,"GreaterOrEqual",...L);
const by=r=>["WithinRange","LessOrEqual",r],locked=["HasBuff","Equal",LOCK],loose=["HasBuff","NotEqual",LOCK];
const canAct=[any(...by("Short")),any(...loose)];   // somebody within 10 m can act
const attack=(t=E)=>({Action:{Type:"AttackTarget"},Target:{Type:t,Filter:""}}),heal=Sources=>({Action:{Type:"CastSpell",AbilityId:G.HEAL,FallbackAbilityIds:[],Sources,MetamagicRod:null},Target:{Type:"Self",Filter:""}});
const DEAD=["Undead","Construct"],dead=DEAD.map(t=>[c(E,"CreatureType","Equal",t)]),alive=DEAD.map(t=>c(E,"CreatureType","NotEqual",t)),noLiving=none(...DEAD.map(t=>["CreatureType","NotEqual",t]),by("Medium"));
const set=n=>({Action:{Type:"SwitchWeaponSet",AbilityId:"",FallbackAbilityIds:[],MetamagicRod:null,WeaponSetIndex:n},Target:{Type:"Self",Filter:""}});
const GM=3,noFate=buff(FATEB,false),fate=buff(FATEB,true),bow=["WieldsRangedWeapon","Equal","true"],much=hisHp("GreaterThan",250),FIRST=1;       // the first lock ends after 1 round
const BIGHP=900,big=["HpFlat","GreaterThan",BIGHP],noBig=none(big,by("Medium"));
// A boss stays a boss when he is hurt. The rules see only the HP he has and the share he has left: 900 at full health is the same as 675 below 75%, 450 below 50%, and so on.
// The most wounded first: the first band that fits gives the target, and of two big ones he has to finish the one he began with.
const bands=H=>[...[10,25,50,75].map(p=>[["HpFlat","GreaterThan",H*p/100],["HpPercent","LessThan",p]]),[["HpFlat","GreaterThan",H]]];
const boss=(f,H=BIGHP)=>bands(H).flatMap(b=>f(b.map(x=>any(...x))));
// For the choice of whom to hit the bands lie close together and leave no gap: with those above, somebody of 1638 HP was no big one between 164 and 225 HP, and he turned to the other one.
const begun=f=>[...[[5,10],[10,20],[20,30],[30,40],[40,50],[50,60],[60,70],[70,80],[80,90],[90,100]].map(([q,p])=>[["HpFlat","GreaterThan",BIGHP*q/100],["HpPercent","LessThan",p]]),[["HpFlat","GreaterThan",BIGHP]]].flatMap(b=>f(b.map(x=>any(...x))));
const strong=["HpFlat","GreaterThan",250],TOP="EnemyHighestHD",plain=[by("Medium"),strong,["HpFlat","LessOrEqual",BIGHP],["WieldsRangedWeapon","NotEqual","true"]];   // plain: strong, not a big one, no archer; at the end of the first lock he strikes a coup de grace at himself
const LAST=0.85,END=1.02;   // rounds after contact. Under Trick Fate the second lock begins before the first one ends (LAST), if nobody here strikes himself down; else just after it (END), because a new lock puts off the coup de grace by 6 seconds
const hard=[...boss(b=>[[...b,any(...by("Medium"))]]),                                                                  // a big one: at once
 [...some(2,bow,["HpFlat","GreaterThan",720],by("Medium"))],                                   // two archers whom two Rains of Halberds (360 each) do not kill: at once, his parry is 10 higher under Trick Fate
 [any(...bow),any(...strong),any(...by("Medium")),from(FIRST)],                                 // an archer after the first lock, also one who is out of reach of the display
 [near("Short"),his(LOCK,false),from(0.1),until(0.9)],                                          // cannot be locked at all
 [near("Short"),c(E,...bow),much,from(FIRST)],[near("Short"),c(E,"HpPercent","GreaterThan",90),much,from(FIRST)],  // does not strike himself down: an archer, or no weak spot
 [near("Short"),much,from(2.1)],[near("Short"),from(FIRST),hp(45)]];                                       // still there after two locks; or he is badly hurt himself
const rain=(l,m,rod)=>spell(RAIN+"@L"+l+"#"+m,rod,"EnemyMostEnemyNeighbors");
const rules=[
 ...Object.entries(TEN).map(([n,[a,b]])=>R(n+" on",[inC,buff(b,false)],toggle(a,"On"),{CooldownRounds:3})),
 R("Bloodrage on",[inC,buff(RAGEB,false)],toggle(RAGE,"On"),{CooldownRounds:1}),
 ...Object.entries(ON).map(([n,[a,b]])=>R(n+" on",[inC,buff(b,false)],toggle(a,"On"),{CooldownRounds:3})),
 R("Power Attack on: under Trick Fate every hit lands",[inC,fate,buff(PA[1],false)],toggle(PA[0],"On"),{CooldownRounds:1}),
 R("Power Attack off: hit chance first, and a hit must not start a lock again",[inC,noFate,buff(PA[1],true)],toggle(PA[0],"Off"),{CooldownRounds:1}),
 R("Weapon set 2: a big undead or construct",boss(b=>DEAD.map(t=>[inC,...b,any(...by("Medium")),any("CreatureType","Equal",t)])),set(1),{CooldownRounds:1}),
 R("Weapon set 1: a big living one",boss(b=>[[inC,...b,any(...by("Medium")),...DEAD.map(t=>any("CreatureType","NotEqual",t))]]),set(0),{CooldownRounds:1}),
 R("Weapon set 1: the living, a brilliant energy weapon",[inC,...noBig,...alive,near("Medium")],set(0),{CooldownRounds:1}),
 R("Weapon set 2: only undead and constructs are left",dead.map(d=>[inC,...d,near("Medium"),...noLiving]),set(1),{CooldownRounds:1}),
 // A free cast can wait up to 4 seconds for his initiative, and no new order is taken meanwhile. A walk that has begun goes on. So he walks first and casts then, and his first blow falls before the first lock is over.
 R("First lock: walk up to a big one",[inC,until(0.4),any(...big),any("WithinRange","GreaterThan","Cone"),any(...by("Medium"))],walk("Cone"),{OncePerCombat:true}),
 R("First lock: walk into the middle of two or more archers",[inC,until(0.4),...some(2,bow,by("Medium"))],{...walk("Cone"),Target:{Type:"EnemyMostEnemyNeighbors",Filter:""}},{OncePerCombat:true}),
 R("Free cast: Scroll of Heal, below 45%",[inC,free,hp(45)],heal("Scroll")),
 // It lasts 36 seconds, and the free cast comes back every 6. Against a big one it is cast anew after 24 to 30, so that there is no gap in which he misses and the lock ends.
 // Was it cast before contact, it stays: cast again at once, it cost him the third one, and the Nahyndrian Darkness killed him after 110 seconds with 190 HP left.
 ...(O.has("nofate")?[]:[R("Free cast: Trick Fate 7, a big one, again after 4 rounds",boss(b=>[noFate,from(3.7)].map(x=>[inC,free,voice,slots(7,1),x,...b,any(...by("Medium"))])),spell(FATE+"@L7#72",null,"Self"),{CooldownRounds:4})]),
 // Three casts of level 7 reach to second 85 or 95. Those of level 6 last only 18 seconds, so from second 78 on they follow each other after 12 to 18.
 ...(O.has("nofate")?[]:[R("Free cast: Trick Fate 6, a big one, a long fight, again after 2 rounds",boss(b=>[[inC,free,voice,slots(6,1),empty(7),from(13),...b,any(...by("Medium"))]]),spell(FATE+"@L6#64",null,"Self"),{CooldownRounds:2})]),
 ...(O.has("nofate")?[]:[[7,72],[6,64]].map(([l,m])=>R("Free cast: Trick Fate "+l+", somebody will not fall by himself",hard.map(h=>[inC,free,voice,slots(l,1),noFate,...h]),spell(FATE+"@L"+l+"#"+m,null,"Self")))),
 ...(O.has("norain")?[]:[[6,832],[5,320]].map(([l,m])=>R("Free cast: Rain of Halberds "+l+" + Grandmaster's Rod, two archers or a crowd",[[inC,free,voice,slots(l,1),...some(2,bow,by("Medium"))],[inC,free,voice,slots(l,1),...some(5,by("Medium"))]],rain(l,m,GM)))),
 // The other free casts against a big one: 360 damage each (150 to 180 on the Nahyndrian Darkness), no attack roll, no spell resistance, a passed save changes nothing, and no shadow swallows it.
 // All five of level 5 and two of level 6: the last two of level 6 are the reserve for Trick Fate.
 // Only on somebody with more than 1500 HP at full health, or if somebody else with more than 250 HP stands near the big one: it hits everybody within 6 m, and his blows lock only the one he hits.
 // A single one with less HP dies under Trick Fate within 20 seconds, and the slots and charges are wanted for archers.
 ...(O.has("norain")||O.has("noboss")?[]:[[5,320,1],[6,832,3]].map(([l,m,n])=>R("Free cast: Rain of Halberds "+l+" + Grandmaster's Rod, a big one, under Trick Fate",[...boss(b=>[[inC,free,voice,fate,slots(l,n),...b,any(...by("Short"))]],1500),...bands(BIGHP).map(b=>[inC,free,voice,fate,slots(l,n),...b.map(x=>c(TOP,...x)),c(TOP,...by("Short")),...some(2,by("Short"),strong)])],spell(RAIN+"@L"+l+"#"+m,GM,TOP)))),
 // A full attack takes 6.2 seconds and lets no rule through. So the display goes out right before every one, whether somebody is free or not.
 R("Dazzling Display (Swift) under Trick Fate: at once, nobody here will strike himself down",[inC,fate,until(1.5),near("Short"),...none(...plain)],abil(SWIFT,"Self")),
 R("Dazzling Display (Swift) under Trick Fate: before every full attack, two or more are near",[[inC,fate,from(LAST),...none(...plain),...some(2,by("Short"),strong)],[inC,fate,from(END),...some(2,by("Short"),strong)]],abil(SWIFT,"Self")),
 R("Dazzling Display (Swift): the first lock is over and somebody within 10 m can act",[inC,...canAct,from(FIRST-0.02)],abil(SWIFT,"Self")),
 // The mask gives its free cast back within 6 seconds. Until then he only walks up: an attack or a standard action ordered now waits for his turn, and no rule is read before it is over.
 ...(O.has("nofate")?[]:[R("First lock: walk up to a big one, the free cast is not back yet",[7,6].map(l=>[inC,until(0.9),spent,voice,slots(l,1),noFate,any(...big),any("WithinRange","GreaterThan","Cone"),any(...by("Medium"))]),walk("Cone"),{CooldownRounds:1}),
  R("First lock: wait for the free cast, against a big one",[7,6].map(l=>[inC,until(0.9),spent,voice,slots(l,1),noFate,any(...big),any(...by("Medium"))]),nothing)]),
 ...(O.has("nofate")?[]:[[7,72],[6,64]].map(([l,m])=>R("Trick Fate "+l+" as a standard action, against a big one, the mask is used up",boss(b=>[[inC,spent,voice,from(0.9),slots(l,1),noFate,...b,any(...by("Short"))]]),spell(FATE+"@L"+l+"#"+m,null,"Self")))),
 ...(O.has("wizard")?[R("Summon Perpetually Annoyed Wizard",[inC,spent,voice,until(0.6),near("Medium"),slots(6,1)],spell(WIZARD+"@L6",null,"PointAtSelf"),{OncePerCombat:true})]:[]),
 R("Incorporeal Bloodrager: an archer is out of reach of the display; or below 60%",[[inC,buff(RAGEB,true),buff(FORMB,false),from(LAST),any(...bow),any(...strong),any("WithinRange","GreaterThan","Short"),any(...by("Far"))],[inC,buff(RAGEB,true),buff(FORMB,false),hp(60)]],abil(FORM,"Self"),{OncePerCombat:true}),
 R("First lock: walk up to the strongest, the others will strike themselves down",[inC,fate,until(END),...some(1,...plain),c(TOP,"WithinRange","GreaterThan","Cone"),c(TOP,...by("Medium"))],{...walk("Cone"),Target:{Type:TOP,Filter:""}},{CooldownRounds:1}),
 R("First lock: wait for its end, the others will strike themselves down",[inC,fate,until(END),...some(1,...plain)],nothing),
 R("First lock: walk up to an archer",[inC,until(0.9),...noBig,any(...bow),any("WithinRange","GreaterThan","Cone"),any(...by("Far")),any(...locked)],walk("Cone"),{CooldownRounds:1}),
 R("First lock: walk closer",[inC,until(0.9),noFate,...noBig,his(LOCK,true),c(E,"WithinRange","GreaterThan","Cone")],walk("Cone"),{CooldownRounds:1}),
 R("First lock: wait, a full attack would run into its end",[inC,until(FIRST+0.05),noFate,any(...locked),any(...by("Medium")),any("HpFlat","LessOrEqual",BIGHP)],nothing),
 R("Potion of Heal, below a third",[inC,spent,hp(33)],heal("Potion"),{CooldownRounds:1}),
 R("Full attack: somebody with 90 HP or less, one or two blows",[inC,any("HpFlat","LessOrEqual",90),any(...by("Short"))],attack("ConditionTarget")),
 R("Full attack: a big archer first",begun(b=>[[inC,...b,any(...bow),any(...by("Medium"))]]),attack("ConditionTarget")),
 R("Full attack: a big one first",begun(b=>[[inC,...b,any(...by("Medium"))]]),attack("ConditionTarget")),
 R("Full attack: a living archer first, the lock does not kill him",[inC,any(...bow),any(...by("Short")),...DEAD.map(t=>any("CreatureType","NotEqual",t))],attack("ConditionTarget")),
 R("Full attack: the nearest of the living",[inC,...alive,near("Medium")],attack("ConditionTarget")),
 R("Full attack: an undead archer",[inC,any(...bow),any(...by("Short"))],attack("ConditionTarget")),
 R("Full attack: the nearest",[inC],attack(E)),
];
module.exports={GHOST,rules};
if(require.main===module){fs.writeFileSync(process.argv[2],JSON.stringify({GlobalRules:[],CharacterRules:{[GHOST]:rules},TacticsEnabled:{[GHOST]:true},ShowPortraitToggles:true,TickIntervalSeconds:tick,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]},null,2));console.log(process.argv[2],rules.length,"rules",[...O].join(" "))}
