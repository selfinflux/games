// Rules of Wrath Tactics for Fan Bow Dragon (Oracle 20 / Gold Dragon MR10 with a longbow): node make-dragon-bow-rules.js <output file> [bow]
// bow: she shoots at everybody. Without it the breath is for undead, whom a saving throw does not stop, and for an AC the arrows miss; the bow is for the rest.
const fs=require("fs");
const {R,G,c,near,far,buff,his,slots,hp,spell,abil,item,toggle,nothing,walk,dragon}=require("./make-dragon-rules.js");
const BOW="35e4766a-8f3b-48d4-a345-bf9b79ab5db1",QUICKEN=4,P="PointAtConditionTarget",E="EnemyNearest",always=process.argv[3]==="bow";
const AIM="ccde5ab6edb84f346a74c17ea3e3a70c",AIMB="6aaf11aa06ae0e7499a71b79725828df",AIME="37d75d4ac7604f1e9fd584843dd3908b",EXPERT="a75f33b4ff41fc846acbac75d1a88442",EXPERTB="e81cd772a7311554090e413ea28ceea1";
const GUARD="09d742e8b50b0214fb71acfc99cc00b3",GUARDB="6ffd93355fb3bcf4592a5d976b1d32a9",ECHO="20b548bf09bb3ea4bafea78dcb4f3db6",ECHOB="cbfd2f5279f5946439fe82570fd61df2",WINDS="796a2fe600e5ead41b29cd9963cf2de9",BLESS="c38f568a16a44508b0ce3066ddf55cab";
const inC=c("Combat","IsInCombat","Equal","true"),margin=(op,n)=>c(E,"ABMinusAC",op,n);
const free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true),open=his(G.STAND,false),mine=buff(G.STAND,true);
const attack={Action:{Type:"AttackTarget"},Target:{Type:E,Filter:""}};
const undead=c(E,"CreatureType","Equal","Undead");
// ABMinusAC takes the attack bonus as it is at that moment. The penalties of Deadly Aim (7) and Fighting Defensively (4) are in it only while she
// shoots, so every limit below names the state it belongs to. Without that the rules switched to and fro against Fan Angel (AC 54).
const aimed=buff(AIME,true),plain=buff(AIME,false),guarded=buff(GUARDB,true),bare=buff(GUARDB,false);
// Somebody alive with more than 60 AC: even with the blessing of Dragon Storm most arrows miss, and the breath deals more.
const hard=[buff(BLESS,true),plain,margin("LessThan",-4)];
const breathes=always?[]:dragon.filter(r=>/^(Swift cast: Dragon Might|Breath,|Free cast against undead)/.test(r.Name)).map(r=>({...r,ConditionGroups:r.ConditionGroups.flatMap(g=>[[undead],hard].map(x=>({Conditions:[...g.Conditions,...x]})))}));
const rules=[
 R("Perfect Mind on: all damage is holy",[[inC,buff(G.HOLYB,false)],[c("Combat","IsInCombat","Equal","false"),buff(G.HOLYB,false)]],toggle(G.HOLY,"On")),
 // 7 points of dodge for nothing: Combat Expertise lowers every attack but the ranged ones.
 R("Combat Expertise on",[inC,buff(EXPERTB,false)],toggle(EXPERT,"On")),
 // 5 points of dodge with Cautious Fighter for 4 to hit.
 R("Fighting Defensively off: too many arrows would miss",[inC,buff(GUARDB,true),margin("LessThan",-14)],toggle(GUARD,"Off")),
 R("Fighting Defensively on",[inC,buff(GUARDB,false),margin("GreaterThan",-9)],toggle(GUARD,"On")),
 // Break even is an AC of 54 under Dragon Storm: 7 to hit for 21 damage an arrow.
 R("Deadly Aim off: too many arrows would miss",[inC,buff(AIMB,true),aimed,margin("LessThan",-9)],toggle(AIM,"Off")),
 R("Deadly Aim on: nearly every arrow hits",[[inC,buff(AIMB,false),plain,guarded,margin("GreaterThan",-1)],[inC,buff(AIMB,false),plain,bare,margin("GreaterThan",3)]],toggle(AIM,"On")),
 // Dragon Storm and the breath reach neither from 10 m. Without this step she shot at a Lich from there and never breathed.
 R("Walk into reach of Dragon Storm and the breath",[far("Short")],walk("Cone")),
 // The free spell of Razmir's Mask costs no action, so the arrows never stop.
 R("Free cast: Dragon Storm, its blessing gives 10 to hit",[free,voice,buff(BLESS,false),near("Short"),slots(10,1)],spell(G.STORM+"@L10",null,"Self")),
 R("Free cast: Dragon Pride again",[free,voice,buff(G.PRIDEB,false),buff(G.PRIDECD,false),slots(9,1)],spell(G.PRIDE+"@L9",null,"Self")),
 // Her death ends the scroll of Echolocation. Without it half of the arrows miss somebody under Winds of Vengeance.
 R("Free cast: Scroll of Echolocation against Winds of Vengeance",[free,voice,buff(ECHOB,false),his(WINDS,true)],spell(ECHO,null,"Self","Scroll")),
 R("Free cast: Heal",[free,voice,slots(6,1),hp(80),buff(G.STAND,false)],spell(G.HEAL+"@L6",null,"Self")),
 R("Low HP: Heal + Greater Quicken Rod",[spent,voice,slots(6,1),hp(55),buff(G.STAND,false)],spell(G.HEAL+"@L6",QUICKEN,"Self"),{CooldownRounds:1}),
 // The mask takes a potion for its free spell too, and a silence does not stop a potion.
 R("Free cast, silenced: Potion of Heal from the pack",[inC,free,mute,hp(70),buff(G.STAND,false)],spell(G.HEAL,null,"Self","Potion")),
 R("Low HP and silenced: Potion of Heal",[mute,hp(40),buff(G.STAND,false)],item(G.HEAL),{CooldownRounds:1}),
 R("Low HP and silenced: Potion of Heal from the pack",[inC,mute,hp(40),buff(G.STAND,false)],spell(G.HEAL,null,"Self","Potion"),{CooldownRounds:1}),
 ...breathes,
 // After her return the free spell comes back about 3 seconds late. Until then Foresight and Dragon Pride are both gone, and Dragon Might would use it up.
 // Dragon Might: half as much damage again for 1 round, on every arrow.
 R("Swift cast: Dragon Might for the arrows",[[spent,voice,open,near("Medium"),buff(G.MIGHTB,false),slots(8,1),buff(G.FORESIGHT,true)],[spent,voice,open,near("Medium"),buff(G.MIGHTB,false),slots(8,1),buff(G.PRIDEB,true)]],spell(G.MIGHT+"@L8",null,"Self"),{CooldownRounds:1}),

 R("Full attack with the bow",[near("Medium")],attack),
];
const cfg={GlobalRules:[],CharacterRules:{[BOW]:rules},TacticsEnabled:{[BOW]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],rules.length,"rules");
