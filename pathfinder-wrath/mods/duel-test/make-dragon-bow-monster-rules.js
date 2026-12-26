// Rules of Wrath Tactics for Fan Bow Dragon against monsters: node make-dragon-bow-monster-rules.js <rules of Fan Dragon against monsters> <output file>
// The rules of Fan Dragon, with the bow for a single enemy. Two or more enemies within reach get the breath.
const fs=require("fs"),{R,c,near,far,buff,toggle,walk,DRAGON}=require("./make-dragon-rules.js");
const BOW="35e4766a-8f3b-48d4-a345-bf9b79ab5db1",E="EnemyNearest",AIM="ccde5ab6edb84f346a74c17ea3e3a70c",AIMB="6aaf11aa06ae0e7499a71b79725828df",AIME="37d75d4ac7604f1e9fd584843dd3908b",EXPERT="a75f33b4ff41fc846acbac75d1a88442",EXPERTB="e81cd772a7311554090e413ea28ceea1",GUARD="09d742e8b50b0214fb71acfc99cc00b3",GUARDB="6ffd93355fb3bcf4592a5d976b1d32a9";
const inC=c("Combat","IsInCombat","Equal","true"),margin=(op,n)=>c(E,"ABMinusAC",op,n),group=c("EnemyCount","WithinRange","LessOrEqual","Short",2);
const cfg=JSON.parse(fs.readFileSync(process.argv[2],"utf8").replace(/^\uFEFF/,""));
let rules=cfg.CharacterRules[DRAGON].filter(r=>!/Fire Storm|^Just back|^Walk/.test(r.Name));            // Bolstered Fire Storm is not written into her book, and she has no curse of the first round
rules=rules.map(r=>/^(Swift cast: Dragon Might|Breath)/.test(r.Name)?{...r,Name:r.Name+", 2 or more in reach",ConditionGroups:r.ConditionGroups.map(g=>({Conditions:[...g.Conditions,group]}))}:r);
rules.splice(1,0,
 R("Combat Expertise on",[inC,buff(EXPERTB,false)],toggle(EXPERT,"On")),
 R("Fighting Defensively off: too many arrows would miss",[inC,buff(GUARDB,true),margin("LessThan",-14)],toggle(GUARD,"Off")),
 R("Fighting Defensively on",[inC,buff(GUARDB,false),margin("GreaterThan",-9)],toggle(GUARD,"On")),
 // The limits of the duel rules: the 7 of Deadly Aim are in ABMinusAC only while she shoots with it.
 R("Deadly Aim off: too many arrows would miss",[inC,buff(AIMB,true),buff(AIME,true),margin("LessThan",-9)],toggle(AIM,"Off")),
 R("Deadly Aim on: nearly every arrow hits",[[inC,buff(AIMB,false),buff(AIME,false),buff(GUARDB,true),margin("GreaterThan",-1)],[inC,buff(AIMB,false),buff(AIME,false),buff(GUARDB,false),margin("GreaterThan",3)]],toggle(AIM,"On")));
const {spell,G}=require("./make-dragon-rules.js");
rules.push(
 R("Swift cast: Dragon Might for the arrows",[buff(G.MASK,false),buff(G.SILENCE,false),near("Medium"),buff(G.MIGHTB,false),c("Self","SpellSlotsAtLevel","GreaterOrEqual",8,1),c(E,"HpFlat","GreaterThan",400)],spell(G.MIGHT+"@L8",null,"Self"),{CooldownRounds:1}),
 R("Walk closer",[far("Medium")],walk("Short")),
 R("Full attack with the bow",[near("Medium")],{Action:{Type:"AttackTarget"},Target:{Type:E,Filter:""}}));
fs.writeFileSync(process.argv[3],JSON.stringify({...cfg,CharacterRules:{[BOW]:rules},TacticsEnabled:{[BOW]:true}},null,2));console.log(process.argv[3],rules.length,"rules");
