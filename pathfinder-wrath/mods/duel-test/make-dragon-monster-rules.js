// Rules of Wrath Tactics for Fan Dragon in normal play, against monsters: node make-dragon-monster-rules.js <output file> [guard]
// guard: a test of her second life. She does not attack until she has died once; a death takes all buffs away, Foresight too.
// The rules for a duel are in make-dragon-rules.js. The differences: she keeps 10 m away, aims the breath by the distance and spends the rare spells only on strong groups.
const fs=require("fs");
const {returned,R,G,c,near,far,buff,slots,hp,spell,abil,item,toggle,nothing,walk,DRAGON}=require("./make-dragon-rules.js");
const QUICKEN=4,P="PointAtConditionTarget";
const inC=c("Combat","IsInCombat","Equal","true"),out=c("Combat","IsInCombat","Equal","false");
const free=buff(G.MASK,true),spent=buff(G.MASK,false),voice=buff(G.SILENCE,false),mute=buff(G.SILENCE,true),breathReady=buff(G.BREATHCD,false);
const undead=c("EnemyNearest","CreatureType","Equal","Undead");
const biggest=n=>c("EnemyHighestHp","HpFlat","GreaterThan",n),nearest=n=>c("EnemyNearest","HpFlat","GreaterThan",n),group=n=>c("EnemyCount","WithinRange","LessOrEqual","Short",n),strong=(hp,n)=>c("EnemyCount","HpFlat","GreaterThan",hp,n),slow=n=>c("EnemyCount","SaveReflex","LessThan",40,n);
const pierces=c("EnemyNearest","SpellResistMargin","GreaterOrEqual",-13);   // at least a chance of 40% against the spell resistance of the nearest enemy
const WRATH="59d08b909d684b91a137766ab22f4b1a";
const bigNear=c("EnemyHighestHp","WithinRange","LessOrEqual","Short"),need=hp(60);
const defence=[
 R("Perfect Mind on: all damage is holy",[[inC,buff(G.HOLYB,false)],[out,buff(G.HOLYB,false)]],toggle(G.HOLY,"On")),
 returned,
 R("Between fights: Heal",[out,voice,slots(6,1),hp(75)],spell(G.HEAL+"@L6",null,"Self"),{CooldownRounds:1}),
 // No heals during her own Last Stand: she cannot die for those 12 seconds, and a heal is shot away again. Both come as soon as it ends.
 // Not in the 6 seconds after Dragon Might: the swift action is gone, Wrath Tactics then casts the Heal without the rod, and that costs her the breath.
 R("Low HP: Heal + Greater Quicken Rod",[[inC,voice,spent,slots(6,1),hp(55),buff(G.STAND,false),buff(G.MIGHTB,false)]],spell(G.HEAL+"@L6",QUICKEN,"Self"),{CooldownRounds:1}),
 // Only after her Last Stand of the day is used up. As long as it stands behind her, a Dragon Wrath is worth more.
 R("Very low HP: Heal as the free cast",[[inC,voice,free,slots(6,1),hp(35),buff(G.STAND,false),buff(G.STANDREADY,false)]],spell(G.HEAL+"@L6",null,"Self"),{CooldownRounds:1}),
 R("Low HP and silenced: Potion of Heal",[[inC,mute,hp(55)]],item(G.HEAL),{CooldownRounds:1}),
 R("Low HP and silenced: Potion of Heal from the pack",[[inC,mute,hp(55)]],spell(G.HEAL,null,"Self","Potion"),{CooldownRounds:1}),
 R("Free cast: Dragon Pride again",[[free,voice,buff(G.PRIDEB,false),buff(G.PRIDECD,false),strong(300,2),near("Medium")],[free,voice,buff(G.PRIDEB,false),buff(G.PRIDECD,false),biggest(700),near("Medium")]],spell(G.PRIDE+"@L9",null,"Self")),
];
const attack=[
 // Summon Dragon III as the first cast was tried and is worse: archers shoot at her all the same, the dragon does no damage, and Dragon Wrath comes too late.
 R("Free cast: Dragon Storm on a strong group",[[free,voice,strong(250,3),group(3)],[free,voice,strong(500,2),group(2),slow(2)]],spell(G.STORM+"@L10",null,"Self")),
 // 3 rays at every enemy within 9 m, each about 310, with Dragon Might 470; no save, no spell resistance, but a ranged touch attack for each ray.
 // Dragon Storm does nothing to an enemy with Evasion who passes the save, so against one or two bosses this is the spell.
 R("Free cast: Dragon Wrath",[[free,voice,biggest(600),bigNear],[free,voice,strong(500,2),group(2)],[free,voice,strong(250,3),group(3)],[free,voice,need,nearest(150),near("Short")]],spell(WRATH+"@L9",null,"Self")),
 R("Free cast against undead: Sunburst, Bolstered",[free,voice,biggest(150),pierces,near("Medium"),undead],spell(G.SUNBURST+"@L6#512",null,P)),
 R("Free cast: Fire Storm from the Oracle book",[free,voice,biggest(150),pierces,near("Medium")],spell(G.FIRE+"@L8#512",null,P)),
 R("Free cast: Fire Storm from the Dragon book",[free,voice,biggest(150),pierces,near("Medium")],spell(G.FIRE+"@L7#512",null,P)),
 // In need nothing is saved for later, and against a high spell resistance a small chance is better than none.
 R("Free cast: Dragon Storm in need",[free,voice,need,nearest(150),near("Short")],spell(G.STORM+"@L10",null,"Self")),
 R("Free cast: Fire Storm in need",[free,voice,need,nearest(150),near("Medium")],spell(G.FIRE+"@L7#512",null,P)),
 R("Swift cast: Dragon Might just before the breath",[[spent,voice,breathReady,buff(G.MIGHTB,false),strong(350,2),near("Short")],[spent,voice,breathReady,buff(G.MIGHTB,false),nearest(700),near("Short")]],spell(G.MIGHT+"@L8",null,"Self"),{CooldownRounds:1}),
 // Aimed at the ground 1.5 m in front of the enemy she need not see him: with an enemy in a cloud as the target she first walks up to him.
 // That point would lie behind her back when he stands beside her. There she breathes at the enemy himself.
 R("Breath, at the ground in front of the nearest enemy",[far("Melee"),near("Short")],abil(G.BREATH,P)),
 R("Breath at an enemy beside her",[near("Melee")],abil(G.BREATH,"ConditionTarget")),
 // Breath 15 m, Dragon Storm 12 m: from 10 m everything reaches them. The monsters may do the rest of the way.
 R("Walk up to 10 m",[far("Short")],walk("Short")),
];
const rules=process.argv[3]==="guard"?[...defence,R("Test: no attack in her first life",[inC,buff(G.FORESIGHT,true)],nothing),...attack]:[...defence,...attack];
const cfg={GlobalRules:[],CharacterRules:{[DRAGON]:rules},TacticsEnabled:{[DRAGON]:true},ShowPortraitToggles:true,TickIntervalSeconds:0.5,OutOfCombatTickIntervalSeconds:2,DebugLogging:false,RecentBuffGuids:[]};
fs.writeFileSync(process.argv[2],JSON.stringify(cfg,null,2));console.log(process.argv[2],rules.length,"rules");
