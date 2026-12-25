// Rules of Fan Lich for the duel with Fan Dragon: all his damage at once, silence from the first second. node make-lich-dragon-rules.js <his rules of the game> <output file> [heal]
// With "heal" he also casts Restore Undead in the last seconds of his own Last Stand, so that he is not dead when it ends.
const fs=require("fs");const {hisHp,c,near,far,buff,his,slots,hp,walk,nothing,R}=require("./make-dragon-rules.js");
const LICH="cb3a486d-9a35-400a-ab64-9fa6705d22c9",j=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
const N={MASK:"40d4548a8b1f42ba92f70fcc1c50b491",STAND:"f419534f15255be49a4f0117bc727cad",READY:"c5455f88975e16648b4abc47a28fa120",DEADLY:"27ebfae71cce46045814eb3ba4fefa6b",LEFT:"a3441d150c5fec54bbbc04efdefaf6aa",RISING:"12f2f2cf326dfd743b2cce5b14e99b3c"};
const old=j.CharacterRules[LICH],as=(from,groups,name,extra={})=>{const r=old.find(x=>x.Name===from);if(!r)throw new Error(from);return R(name||from,groups,{Action:r.Action,Target:r.Target},extra)};
const free=buff(N.MASK,true),spent=buff(N.MASK,false),reach=[near("Medium"),his(N.RISING,false)];
// In her Last Stand only a heal of hers is worth hitting: at its end she dies if she stands at 0 HP or below.
const hit=(...x)=>[[...x,...reach,his(N.STAND,false)],[...x,...reach,hisHp("GreaterThan",0)]];
const left=c("Self","Resource","GreaterOrEqual",N.LEFT,1);
const heal=process.argv[4]==="heal";
const rules=[
 ...(heal?[as("Low HP: Restore Undead",[[buff(N.STAND,true),hp(50),c("Combat","CombatRounds","GreaterOrEqual",2),slots(7,1)]],"End of his own Last Stand: quickened Restore Undead, so that he is not dead when it ends")]:[]),
 as("Deadly Magic on",[[near("Medium"),buff(N.DEADLY,false),left]],"Deadly Magic on, from the first second",{CooldownRounds:0}),
 // A heal while his own Last Stand runs would be gone with the next hit.
 as("Low HP: Restore Undead",[[hp(50),...(heal?[]:[spent]),buff(N.READY,false),buff(N.STAND,false),slots(7,1)]],"Low HP, no Last Stand left: Restore Undead"),
 as("Free cast: Feast 3 + Grandmaster's Rod",hit(free,slots(7,1))),
 as("Free cast: Feast 2 when level 7 is low",hit(free,slots(8,1))),
 as("Swift cast: Feast 2 + Greater Quicken Rod",hit(spent,slots(8,1))),
 as("Standard cast: Feast 1 + Grandmaster's Rod",hit(spent,slots(7,1))),
 R("Walk closer",[far("Short")],walk("Short")),
];
j.CharacterRules={[LICH]:rules};j.GlobalRules=[];j.TacticsEnabled={[LICH]:true};fs.writeFileSync(process.argv[3],JSON.stringify(j,null,2));console.log(rules.length,"rules");
