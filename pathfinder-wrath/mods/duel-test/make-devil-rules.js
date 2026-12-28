// Rules of Wrath Tactics for Fan Devil (Fighter Mutation Warrior 5 / Paladin 2 / Magus Sword Saint 9 / Monk Scaled Fist 2 / Inquisitor Sacred Huntsmaster 2, Azata to MR7, then Devil, throws two axes): node make-devil-rules.js <output file> [song]
// song: he wears Indomitable Life, and the Song of Defiance must never stop
const fs=require("fs"),crypto=require("crypto");
const {G,c,near,far,buff,his,hp,hisHp,spell,abil,walk,toggle}=require("./make-dragon-rules.js");
const DEVIL="ac19dc6d-f148-4893-afe3-cfe4a06af3d3",flag=process.argv.slice(3);
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("DEVIL"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const undead=c("EnemyNearest","CreatureType","Equal","Undead"),alive=c("EnemyNearest","CreatureType","NotEqual","Undead");
const free=buff(G.MASK,true),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true);
const slots=(l,n)=>c("Self","SpellSlotsAtLevel","GreaterOrEqual",l,n);
const inC=c("Combat","IsInCombat","Equal","true"),notC=c("Combat","IsInCombat","Equal","false"),margin=(op,n)=>c("EnemyNearest","ABMinusAC",op,n);
const RAGE="260daa5144194a8ab5117ff568b680f5",RAGEB="36ca5ecd8e755a34f8da6b42ad4c965f",SMITE="7bb9eb2042e67bf489ccd1374423cdec",DECREE="ab481632cca3c8d47bee619b5b6b0b6f";
const SONG="661ad9ab9c8af2e4c86a7cfa4c2be3f2",SONGB="12cd0990f0895a946916a2ea5067e92e",ROUNDS="83f8a1c45ed205a4a989b7826f5c0687",DECREES="e15c47c2dfe46b344978f9a8677e14a5",BREATH="d7e6f8a0369530341b50987d3ebdfe57";
const has=(id,op,n)=>c("Self","Resource",op,id,n),above=n=>c("Self","HpPercent","GreaterOrEqual",n),song=flag.includes("song");
const AIM="ccde5ab6edb84f346a74c17ea3e3a70c",AIMB="6aaf11aa06ae0e7499a71b79725828df",ACC="1b7fb8120390ca24c9da98ce87780b7f",ACCB="dd2d0de63be31854794c006dc1077294";
const ON={ // ability that switches it on, buff that shows it is on
 "Close to the Abyss":["0b57876f5dbbc784186b8b1f7d678602","1a5bf4d647f4ab742b2faf9cace526e9"],...(song?{}:{"Combat Expertise":["a75f33b4ff41fc846acbac75d1a88442","e81cd772a7311554090e413ea28ceea1"]})};
const potion={Action:{Type:"CastSpell",AbilityId:G.HEAL,FallbackAbilityIds:[],Sources:"Potion",MetamagicRod:null},Target:{Type:"Self",Filter:""}};
const attack={Action:{Type:"AttackTarget"},Target:{Type:"EnemyNearest",Filter:""}};
const devil=[
 // Free action, lasts the whole fight. He has it for 10 minutes after Hell's Authority, used before the fight.
 R("Demonic Rage",[inC,buff(RAGEB,false)],abil(RAGE,"Self"),{CooldownRounds:1}),
 ...Object.entries(ON).map(([n,[a,b]])=>R(n+" on",[inC,buff(b,false)],toggle(a,"On"),{CooldownRounds:3})),
 // Regeneration that only lawful damage stops, and an armor that keeps him on his feet below 0 HP: he fights on as long as the song runs. 7 rounds; Second Breath fills them up again.
 ...(song?[R("Song of Defiance on",[inC,buff(SONGB,false)],toggle(SONG,"On"),{CooldownRounds:1}),
  // While the song keeps him alive the AC is worth nothing, and Combat Expertise costs hits.
  R("Combat Expertise off",[buff("e81cd772a7311554090e413ea28ceea1",true)],toggle("a75f33b4ff41fc846acbac75d1a88442","Off"),{CooldownRounds:1}),
  // Early: a Lich silences him for most of the fight.
  R("Free cast: Second Breath before the song ends",[inC,free,voice,slots(5,1),has(ROUNDS,"LessThan",5)],spell(BREATH+"@L5",null,"Self"),{CooldownRounds:1}),
  R("Second Breath instead of an attack: the song is nearly over",[inC,voice,slots(5,1),has(ROUNDS,"LessThan",3)],spell(BREATH+"@L5",null,"Self"),{CooldownRounds:1}),
  // After the fight the song would run out, and below 0 HP he would die beside the body.
  R("After the fight: Second Breath keeps the song",[notC,buff(SONGB,true),slots(5,1),has(ROUNDS,"LessThan",3),hp(10)],spell(BREATH+"@L5",null,"Self"),{CooldownRounds:1}),
  R("After the fight: Potion of Heal",[notC,buff(SONGB,true),hp(10)],potion),
  R("The enemy is in Last Stand: Potion of Heal",[inC,his(G.STAND,true),hp(80)],potion,{CooldownRounds:3})]:[]),
 // Two or more enemies close by, a Swarm-that-Walks above all: a swarm takes half as much again from an area, about 270 for each body. Two and not more, because the plugin does not count bodies below 0 HP that still fight in Last Stand. Before the potion and before Arcane Accuracy.
 R("Decree of Hell's Fires: two or more enemies",[inC,c("EnemyCount","WithinRange","LessOrEqual","Medium",2),has(DECREES,"GreaterOrEqual",1)],abil(DECREE,"Self"),{CooldownRounds:1}),
 // The free spell of Razmir's Mask costs no action, so the axes never stop. Any other ability takes the marker away, the decree too, so this stands above the swift actions.
 R("Free cast: Potion of Heal",[[inC,free,hp(60)],[inC,free,mute,hp(75)],[inC,free,undead,hp(75)]],potion),
 R("Free cast: Second Breath when the decrees are spent",[inC,free,voice,slots(5,song?2:1),above(75),has(DECREES,"LessThan",1)],spell(BREATH+"@L5",null,"Self"),{CooldownRounds:2}),
 // Razmir's Mask sends a smite back, and everybody he duels wears one: so only against enemies without Last Stand, which is every monster.
 R("Smite Evil",[inC,near("Medium"),c("EnemyNearest","Alignment","Equal","Evil"),his(G.STANDREADY,false),his(G.STAND,false),hisHp("GreaterThan",460)],abil(SMITE,"EnemyNearest"),{OncePerCombat:true}),
 // One swift action a round. Arcane Accuracy (+10 to hit) while the throws miss, else 20d10 around him without a save.
 R("Arcane Accuracy: the throws would miss",[inC,near("Medium"),buff(ACCB,false),margin("LessThan",3)],abil(ACC,"Self"),{CooldownRounds:1}),
 R("Decree of Hell's Fires",[[inC,near("Medium"),has(DECREES,"GreaterOrEqual",1),free,above(75)],[inC,near("Medium"),has(DECREES,"GreaterOrEqual",1),buff(G.MASK,false)]],abil(DECREE,"Self"),{CooldownRounds:1}),
 // Deadly Aim costs 5 to hit for 10 damage. The margin is his attack bonus minus the armor class of the target; Arcane Accuracy adds 10 while it lasts.
 R("Deadly Aim off: too many throws would miss",[[buff(AIMB,true),buff(ACCB,false),margin("LessThan",-2)],[buff(AIMB,true),buff(ACCB,true),margin("LessThan",7)]],toggle(AIM,"Off")),
 R("Deadly Aim on: nearly every throw hits",[[buff(AIMB,false),buff(ACCB,false),margin("GreaterThan",6)],[buff(AIMB,false),buff(ACCB,true),margin("GreaterThan",15)]],toggle(AIM,"On")),
 R("Walk closer",[far("Medium")],walk("Short")),
 R("Full attack with both axes",[near("Medium")],attack),
];
module.exports={R,DEVIL,devil};
if(require.main===module){
 const cfg={GlobalRules:[],CharacterRules:{[DEVIL]:devil},TacticsEnabled:{[DEVIL]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],devil.length,"rules");
}
