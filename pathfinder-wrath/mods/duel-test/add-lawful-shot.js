// Puts the answer to a Song of Defiance on top of any rules file: node add-lawful-shot.js <rules in> <id of the character> <weapon set with the lawful weapon, 0 to 3> <rules out> [weapon set to go back to]
// While the singer is below 0 HP and not in Last Stand, one lawful hit stops the regeneration, and he dies. In a duel the mod shows Wrath Tactics such an enemy with 1 HP; without the mod the plugin does not see him, and the player has to do it by hand.
const fs=require("fs"),crypto=require("crypto");
const {G,c}=require("./make-dragon-rules.js");
const [,,from,id,set,to,home="0"]=process.argv,SONG="12cd0990f0895a946916a2ea5067e92e",E="EnemyNearest";
const inC=c("Combat","IsInCombat","Equal","true"),his=(b,yes)=>c(E,"HasBuff",yes?"Equal":"NotEqual",b),hp=(op,n)=>c(E,"HpFlat",op,n);
const R=(Name,groups,act,extra={})=>({Id:crypto.createHash("md5").update("LAWFUL"+id+Name).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,ConditionGroups:groups.map(Conditions=>({Conditions})),...act,PresetId:null,PackId:null,Uninterruptible:false,...extra});
const hand=n=>({Action:{Type:"SwitchWeaponSet",AbilityId:"",FallbackAbilityIds:[],MetamagicRod:null,WeaponSetIndex:+n},Target:{Type:"Self",Filter:""}}),shoot={Action:{Type:"AttackTarget"},Target:{Type:E,Filter:""}};
const now=[inC,his(SONG,true),his(G.STAND,false),hp("LessThan",20)];
const cfg=JSON.parse(fs.readFileSync(from,"utf8")),mine=cfg.CharacterRules[id];if(!mine)throw new Error("no rules for "+id+" in "+from);
mine.unshift(R("The singer is below 0 HP: lawful weapon in hand",[now],hand(set)),R("The singer is below 0 HP: shoot",[now],shoot),
 R("Back to the first weapon",[[inC,his(SONG,true),hp("GreaterOrEqual",20)],[inC,his(SONG,true),his(G.STAND,true)]],hand(home)));
fs.writeFileSync(to,JSON.stringify(cfg,null,2));console.log(to,mine.length,"rules");
