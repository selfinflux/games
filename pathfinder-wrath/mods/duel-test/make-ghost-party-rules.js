// Rules of Wrath Tactics for Fan Ghost's party against monsters: node make-ghost-party-rules.js <output file> <unit id of Fan Ghost> [ids of the companions as name=id,...] [options, + separated]
// Fan Ghost follows his own rules for monsters: he locks everybody. The companions deal the damage: a big enemy first, then archers, whom the lock does not kill, then the nearest.
// options: old = the companions as the game gives them (only their switches and the choice of the target)
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const {c,buff,abil,toggle,nothing}=require("./make-dragon-rules.js");
const ghostFile="./make-ghost-monster-rules.js";
const ID=Object.fromEntries((process.argv[4]||"wenduag=38EB,arueshalae=3BDF,lann=35CE,seelah=3B1C,ember=346B,daeran=33D9").split(",").map(x=>x.split("="))),O=new Set((process.argv[5]||"").split("+").filter(Boolean)),old=O.has("old");
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("GHOSTPARTY"+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,
 ConditionGroups:(Array.isArray(groups[0])?groups:[groups]).map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const inC=c("Combat","IsInCombat","Equal","true"),any=(p,op,v)=>c("Enemy",p,op,v),by=r=>["WithinRange","LessOrEqual",r],big=["HpFlat","GreaterThan",900],evil=["Alignment","Equal","Evil"],LOCK="59d5b088ca25459d9a19a94b3d5fdc68";
// a boss stays a boss when he is hurt: 900 HP at full health is the same as 675 below 75%, 450 below 50%, and so on. The most wounded first, so that all of them finish the one they began with
const boss=f=>[[["HpFlat","GreaterThan",90],["HpPercent","LessThan",10]],[["HpFlat","GreaterThan",225],["HpPercent","LessThan",25]],[["HpFlat","GreaterThan",450],["HpPercent","LessThan",50]],[["HpFlat","GreaterThan",675],["HpPercent","LessThan",75]],[big]].flatMap(b=>f(b.map(x=>any(...x))));
// for the choice of whom to shoot at the bands lie close together and leave no gap
const begun=f=>[...[[5,10],[10,20],[20,30],[30,40],[40,50],[50,60],[60,70],[70,80],[80,90],[90,100]].map(([q,p])=>[["HpFlat","GreaterThan",9*q],["HpPercent","LessThan",p]]),[big]].flatMap(b=>f(b.map(x=>any(...x))));
const none=(...L)=>L.map(([p,op,v])=>c("EnemyCount",p,op,v,1,"LessThan"));
const at=(id,t,Sources="Spell")=>({Action:{Type:"CastAbility",AbilityId:id,FallbackAbilityIds:[],Sources},Target:{Type:t,Filter:""}}),cast=(id,t)=>({Action:{Type:"CastSpell",AbilityId:id,FallbackAbilityIds:[],Sources:"Spell",MetamagicRod:null},Target:{Type:t,Filter:""}});
const attack=t=>({Action:{Type:"AttackTarget"},Target:{Type:t,Filter:""}}),set=n=>({Action:{Type:"SwitchWeaponSet",AbilityId:"",FallbackAbilityIds:[],MetamagicRod:null,WeaponSetIndex:n},Target:{Type:"Self",Filter:""}});
const sw=(n,[a,b])=>R(n+" on",[inC,buff(b,false)],toggle(a,"On"),{CooldownRounds:2});
const S={deadly:["ccde5ab6edb84f346a74c17ea3e3a70c","6aaf11aa06ae0e7499a71b79725828df"],rapid:["90a77bfe25ec2e14caf8bd5cde9febf2","0f310c1e709e15e4fa693db15a4baeb4"],courage:["5250fe10c377fdb49be449dfe050ba70","b4027a834204042409248889cc8abf67"],
 destruction:["4ebaf39efb8ffb64baf92784808dc49c","a8e7e315b5a241b47ad526771eee19b7"],justice:["ddffa896d4605a44f95baa6d0d350828","fc246eb29c8f95c449fd156759f421e9"]};
const MARK=["7a4f0c48829952e47bb1fd1e4e9da83a","ac3c66782859eb84692a8782320ffd2c"],AURA="faa50b5d67eb4745b7b1157629d5c304",SENTENCE="1529b4405c944019bff177477a906286",SMITE="7bb9eb2042e67bf489ccd1374423cdec",BOND=["7ff088ab58c69854b82ea95c2b0e35b4","bf570774501886f47b395a4bfe75eeb2"],INSTANT=["42c78009dd5cb8e429b27c13d92152b7","82574f7d14a28e64fab8867fbaa17715"];
const DEAD=["Undead","Construct"],HEAL="5da172c4c89f9eb4cbb614f3a67357d3";
const shoot=[
 R("Shoot: a big one first",begun(b=>[[inC,...b,any(...by("Far"))]]),attack("ConditionTarget")),
 R("Shoot: an archer, the lock does not kill him",[inC,any("WieldsRangedWeapon","Equal","true"),any(...by("Far"))],attack("ConditionTarget")),
 R("Shoot: the nearest",[inC],attack("EnemyNearest"))];
const archer=[sw("Deadly Aim",S.deadly),sw("Rapid Shot",S.rapid)];
// Ranger's Bond: everybody within 9 m gets half of her favored enemy bonus for 60 seconds (10 rounds, her CHA bonus), against Demons of Magic and against the target of her Instant Enemy. No daily limit, but a move action.
// Before a fight it is free, so she repeats it every 12 seconds from the Normal button on (Sense Vitals is hers alone and comes only from there) until the fight begins: it then still has 45 to 60 seconds to run.
// In a fight it costs her most of one full attack and pays for itself after 4 to 7 seconds: only for an enemy with more than 2000 HP at full health who still has 1000, and when three of us within 10 m are without it (she herself never has it)
const TIE=["cd80ea8a7a07a9d4cb1a54e67a9390a5","2f93cad6b132aac4e80728d7fa03a8aa"],VITALS="dea0dba1f7bff064987e03f1307bfa84",lack=[["HasBuff","NotEqual",TIE[1]],["WithinRange","LessOrEqual","Short"],["IsPet","Equal","false"]].map(x=>c("AllyCount",...x,3));
const huge=[[["HpFlat","GreaterThan",1000],["HpPercent","LessThan",50]],[["HpFlat","GreaterThan",1500],["HpPercent","LessThan",75]],[["HpFlat","GreaterThan",2000]]];
const tie=[R("Ranger's Bond before a fight, every 12 seconds from the Normal button on",[c("Combat","IsInCombat","Equal","false"),buff(VITALS,true)],abil(TIE[0],"Self"),{CooldownRounds:2}),
 R("Ranger's Bond in the fight: a boss, and three of us are without it",huge.map(h=>[inC,...h.map(x=>any(...x)),any(...by("Far")),...lack]),abil(TIE[0],"Self"),{CooldownRounds:3})];
const P={
 wenduag:[...archer,...(old?[]:[R("Weapon set 2: a big undead or construct",boss(b=>DEAD.map(t=>[inC,...b,any(...by("Far")),any("CreatureType","Equal",t)])),set(1),{CooldownRounds:1}),
   R("Weapon set 1: the living",[inC,...DEAD.map(t=>c("EnemyNearest","CreatureType","NotEqual",t))],set(0),{CooldownRounds:1}),
   R("Weapon set 2: undead and constructs",DEAD.map(t=>[inC,c("EnemyNearest","CreatureType","Equal",t),...none(...DEAD.map(x=>["CreatureType","NotEqual",x]),by("Far"))]),set(1),{CooldownRounds:1})]),...shoot],
 arueshalae:[...archer,...(old?[]:tie),R("Instant Enemy: a big one",boss(b=>[[inC,...b,any(...by("Far")),any("HasBuff","NotEqual",INSTANT[1])]]),cast(INSTANT[0],"ConditionTarget"),{CooldownRounds:1}),...shoot],
 lann:[...(old?[sw("Deadly Aim",S.deadly)]:[sw("Judgment of Destruction",S.destruction),sw("Judgment of Justice",S.justice),sw("Deadly Aim",S.deadly),
   R("Judgment Aura: a big one",[inC,any(...big),any(...by("Far"))],abil(AURA,"Self"),{OncePerCombat:true}),R("Sentence: a big one",[inC,any(...big),any(...by("Far"))],at(SENTENCE,"ConditionTarget"),{OncePerCombat:true})]),...shoot],
 seelah:[R("Mark of Justice: a big evil one",boss(b=>[[inC,...b,any(...by("Medium")),any(...evil),any("HasBuff","NotEqual",MARK[1])]]),at(MARK[0],"ConditionTarget"),{CooldownRounds:1}),...(old?[]:[...archer]),
   ...(old?[R("Attack: a big one first",boss(b=>[[inC,...b,any(...by("Far"))]]),attack("ConditionTarget")),R("Attack: an archer",[inC,any("WieldsRangedWeapon","Equal","true"),any(...by("Medium"))],attack("ConditionTarget")),R("Attack: the nearest",[inC],attack("EnemyNearest"))]:shoot)],
 ember:[...(old?[]:[sw("Inspire Courage",S.courage)]),...shoot],
 daeran:[R("Heal, Mass: two of us below 40%",[inC,c("AllyCount","HpPercent","LessThan","40",2)],cast("867524328b54f25488d371214eea0d90","AllyLowestHp")),R("Heal: somebody below 50%",[inC,c("Ally","HpPercent","LessThan","50")],cast(HEAL,"ConditionTarget")),...shoot],
};
module.exports={P,ID};
if(require.main===module){const out=process.argv[2],ghost=process.argv[3];process.argv[4]="";const own=require(ghostFile).rules;const CharacterRules={[ghost]:own},TacticsEnabled={[ghost]:true};for(const n in P)if(ID[n]){CharacterRules[ID[n]]=P[n];TacticsEnabled[ID[n]]=true}
 fs.writeFileSync(out,JSON.stringify({GlobalRules:[],CharacterRules,TacticsEnabled,ShowPortraitToggles:true,TickIntervalSeconds:0.2,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]},null,2));console.log(out,Object.keys(P).map(n=>n+" "+P[n].length).join(", "),"Fan Ghost",own.length)}
