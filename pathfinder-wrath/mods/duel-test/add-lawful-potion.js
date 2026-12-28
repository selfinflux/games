// node add-lawful-potion.js <rules file ...>: a Potion of Align Weapon (Lawful) makes every weapon in hand lawful for 3 minutes, so nobody has to change to a crossbow against a Song of Defiance.
// Adds the potion as a free cast against a singer and keeps the crossbow (add-lawful-shot.js) for the case that the potion does not run, if the file has those rules. Safe to run twice.
const fs=require("fs"),crypto=require("crypto");
const {G,c,buff,spell}=require("./make-dragon-rules.js");
const LAW="859b9e68620893545a235eceb439b7be",LAWB="57e74017b222b274790c5fa162855035",SONG="12cd0990f0895a946916a2ea5067e92e",NAME="Free cast: Potion of Align Weapon (Lawful) against a singer";
for(const file of process.argv.slice(2)){
 const text=fs.readFileSync(file,"utf8"),cfg=JSON.parse(text.replace(/^\uFEFF/,""));let n=0;
 for(const [id,rules] of Object.entries(cfg.CharacterRules)){if(rules.some(r=>r.Name===NAME))continue;const mine=rules.filter(r=>/^The singer is below 0 HP/.test(r.Name));
  for(const r of mine)for(const g of r.ConditionGroups)g.Conditions.push(buff(LAWB,false));
  rules.unshift({...rules[0],CooldownRounds:0,OncePerCombat:false,Uninterruptible:false,Id:crypto.createHash("md5").update("LAWPOTION"+id).digest("hex").replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Name:NAME,
   ConditionGroups:[{Conditions:[c("Combat","IsInCombat","Equal","true"),buff(G.MASK,true),buff(LAWB,false),c("EnemyNearest","HasBuff","Equal",SONG)]}],...spell(LAW,null,"Self","Potion")});n++}
 let out=JSON.stringify(cfg,null,2);if(text.includes("\r\n"))out=out.replace(/\n/g,"\r\n");if(/\n$/.test(text))out+=text.includes("\r\n")?"\r\n":"\n";fs.writeFileSync(file,out);console.log(file.split(/[\\/]/).pop(),n?"added":"already done");
}
