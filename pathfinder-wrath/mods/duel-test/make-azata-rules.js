// Rules of Wrath Tactics for Fan Azata (Fighter Mutation Warrior 5 / Paladin 2 / Magus Sword Saint 9 / Monk Scaled Fist 2 / Inquisitor Sacred Huntsmaster 2, Azata, one estoc in both hands): node make-azata-rules.js <output file> [living] [holy] [robe]
// living: with Destroyer of Planes, whose Brilliant Energy passes through armor and shield. The margin the plugin knows is too low by both, so it is not asked.
// holy: against the Swarm (immune to weapons, not to holy damage) and against the Aeon's edict: Joy of Life turns all her damage into holy damage
// robe: against lawful weapons the song does not hold, so she keeps Combat Expertise and her AC
const fs=require("fs"),crypto=require("crypto");
const {G,c,near,far,buff,his,hp,hisHp,spell,abil,toggle}=require("./make-dragon-rules.js");
const AZATA="6e0ac3f5-e426-4e51-a937-94556133aa31",flag=process.argv.slice(3),living=flag.includes("living"),holy=flag.includes("holy"),robe=flag.includes("robe");
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("AZATA"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const free=buff(G.MASK,true),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true),inC=c("Combat","IsInCombat","Equal","true"),notC=c("Combat","IsInCombat","Equal","false"),margin=(op,n)=>c("EnemyNearest","ABMinusAC",op,n);
const slots=(l,n)=>c("Self","SpellSlotsAtLevel","GreaterOrEqual",l,n),has=(id,op,n)=>c("Self","Resource",op,id,n);
const SONG="661ad9ab9c8af2e4c86a7cfa4c2be3f2",SONGB="12cd0990f0895a946916a2ea5067e92e",ROUNDS="83f8a1c45ed205a4a989b7826f5c0687",BREATH="d7e6f8a0369530341b50987d3ebdfe57",NEVER="a6a86db75c6af6d41aa480f05adae693";
const NATURE="76a031aeeb69f51409c6f9dbaa7cb989",NATUREB="4652211718a2d9f4f860af19ad689663",STEEL="f7b476555f96afe4b9ba6e7d56d3272a",STEELB="6867deda1eda183499ae61813c2f5ebb",JOY="50497d3b8d0b40e4682fd643f5080f45",JOYB="c3adfe620be4a0749904d8942aaabf38";
const POWER="a7b339e4f6ff93a4697df5d7a87ff619",POWERB="5898bcf75a0942449a5dc16adc97b279",STRIKE="006c6015761e75e498026cd3cd88de7e",STRIKEB="98ac795afd1b2014eb9fdf2b9820808f",ACC="1b7fb8120390ca24c9da98ce87780b7f",ACCB="dd2d0de63be31854794c006dc1077294",SMITE="7bb9eb2042e67bf489ccd1374423cdec";
const CE="a75f33b4ff41fc846acbac75d1a88442",CEB="e81cd772a7311554090e413ea28ceea1";
const ON={ // ability that switches it on, buff that shows it is on
 "Close to the Abyss":["0b57876f5dbbc784186b8b1f7d678602","1a5bf4d647f4ab742b2faf9cace526e9"],...(robe?{"Combat Expertise":[CE,CEB]}:{}),...(living?{"Power Attack":[POWER,POWERB]}:{})};
const potion={Action:{Type:"CastSpell",AbilityId:G.HEAL,FallbackAbilityIds:[],Sources:"Potion",MetamagicRod:null},Target:{Type:"Self",Filter:""}},attack={Action:{Type:"AttackTarget"},Target:{Type:"EnemyNearest",Filter:""}};
const self=(id,l)=>spell(id+"@L"+l,null,"Self");
const azata=[
 // Regeneration that only lawful damage stops. In Indomitable Life she fights on below 0 HP as long as it runs: 10 rounds, and two spells fill them up again.
 R("Song of Defiance on",[inC,buff(SONGB,false)],toggle(SONG,"On"),{CooldownRounds:1}),
 ...Object.entries(ON).map(([n,[a,b]])=>R(n+" on",[inC,buff(b,false)],toggle(a,"On"),{CooldownRounds:3})),
 // While the song keeps her alive the AC is worth nothing, and Combat Expertise costs hits.
 ...(robe?[]:[R("Combat Expertise off",[buff(CEB,true)],toggle(CE,"Off"),{CooldownRounds:1})]),
 // The free spell of Razmir's Mask costs no action, so the blade never stops. The song is filled up early: a Lich silences her for most of the fight.
 R("Free cast: Heroes Never Surrender before the song ends",[inC,free,voice,slots(7,1),has(ROUNDS,"LessThan",7)],self(NEVER,7),{CooldownRounds:1}),
 R("Free cast: Second Breath before the song ends",[inC,free,voice,slots(5,1),has(ROUNDS,"LessThan",7)],self(BREATH,5),{CooldownRounds:1}),
 ...(holy?[R("Free cast: Joy of Life",[inC,free,voice,slots(6,1),buff(JOYB,false)],self(JOY,6),{CooldownRounds:1})]:[]),
 // Thundering Blows fires by itself at the first miss of a round and takes the free spell away, so against a high AC there may never be one. Then the song costs one full attack.
 R("Heroes Never Surrender instead of an attack: the song is nearly over",[inC,voice,slots(7,1),has(ROUNDS,"LessThan",4)],self(NEVER,7),{CooldownRounds:1}),
 R("Second Breath instead of an attack: the song is nearly over",[inC,voice,slots(5,1),has(ROUNDS,"LessThan",4)],self(BREATH,5),{CooldownRounds:1}),
 // Without the song the potion comes first, with it the 50% miss chance does.
 R("Free cast: Potion of Heal, the song is broken",[inC,free,buff(SONGB,false),hp(75)],potion),
 R("Free cast: Protection of Nature",[inC,free,voice,slots(6,1),buff(NATUREB,false)],self(NATURE,6),{CooldownRounds:1}),
 R("Free cast: Potion of Heal",[inC,free,hp(60)],potion),
 R("Free cast: Songs of Steel",[inC,free,voice,slots(6,1),buff(STEELB,false)],self(STEEL,6),{CooldownRounds:1}),
 // Nothing can kill him in his Last Stand, so the first blows there are worth less than a potion. One only: he heals himself up if she stops for longer.
 R("The enemy is in Last Stand: Potion of Heal",[inC,his(G.STAND,true),hp(80)],potion,{CooldownRounds:3}),
 // After the fight the song would run out, and below 0 HP she would die beside the body.
 R("After the fight: Second Breath keeps the song",[notC,buff(SONGB,true),slots(5,1),has(ROUNDS,"LessThan",3),hp(10)],self(BREATH,5),{CooldownRounds:1}),
 R("After the fight: Heroes Never Surrender keeps the song",[notC,buff(SONGB,true),slots(7,1),has(ROUNDS,"LessThan",3),hp(10)],self(NEVER,7),{CooldownRounds:1}),
 R("After the fight: Potion of Heal",[notC,buff(SONGB,true),hp(10)],potion),
 // The mask sends a smite back, and everybody she duels wears one: so only against enemies without Last Stand, which is every monster.
 R("Smite Evil",[inC,near("Medium"),c("EnemyNearest","Alignment","Equal","Evil"),his(G.STANDREADY,false),his(G.STAND,false),hisHp("GreaterThan",460)],abil(SMITE,"EnemyNearest"),{OncePerCombat:true}),
 // One swift action a round, and Arcane Strike takes it in every round while it is on. Undead and constructs keep their armor against Night Flash, so there the +5 to hit are worth more; Destroyer of Planes hits anyway.
 // Without a condition on the enemy: the plugin does not see one with 0 HP or less, and in Last Stand that is every enemy.
 ...(living?[R("Arcane Strike on",[inC,buff(STRIKEB,false)],toggle(STRIKE,"On"),{CooldownRounds:1})]:[R("Arcane Strike off",[buff(STRIKEB,true)],toggle(STRIKE,"Off"),{CooldownRounds:1}),R("Arcane Accuracy every round",[inC,buff(ACCB,false)],abil(ACC,"Self"),{CooldownRounds:1})]),
 ...(living?[]:[R("Power Attack off: too many blows would miss",[buff(POWERB,true),margin("LessThan",-4)],toggle(POWER,"Off")),R("Power Attack on: nearly every blow hits",[buff(POWERB,false),margin("GreaterThan",3)],toggle(POWER,"On"))]),
 R("Full attack",[inC],attack),
];
module.exports={R,AZATA,azata};
if(require.main===module){
 const cfg={GlobalRules:[],CharacterRules:{[AZATA]:azata},TacticsEnabled:{[AZATA]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
 fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],azata.length,"rules");
}
