// Makes a changed copy of the rules of Fan Angel for the trial in duel.json. It changes only what she does against an undead spellcaster, as her guide says it. The file in the game is only read.
// node make-better-angel-rules.js <Mods/WrathTactics/UserSettings/tactics-c5de300cb4ac42acbed715f7899fc231.json> <Mods/DuelTest/rules-angel-better.json>
const fs=require('fs');
const j=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const ARMED='c5455f88975e16648b4abc47a28fa120',ACTIVE='f419534f15255be49a4f0117bc727cad',SILENCED='f23c2a086af9ccd45b8d1903601b9a99',PHOENIX='9988e25e',HEAL='5da172c4c89f9eb4cbb614f3a67357d3';
let list=null;const find=o=>{if(Array.isArray(o)){if(o.some(x=>x&&x.Name==='Angelic Halo on'))list=list||o;else o.forEach(find);}else if(o&&typeof o==='object')Object.values(o).forEach(find);};find(j);
const by=n=>{const r=list.filter(x=>x.Name.startsWith(n));if(r.length!==1)throw n+' '+r.length;return r[0];};
const copy=o=>JSON.parse(JSON.stringify(o));
const c=(Subject,Property,Operator,Value)=>({Subject,Property,Operator,CountOperator:'GreaterOrEqual',Value,Value2:''});
const foe=(p,op,v)=>c('EnemyNearest',p,op,v),self=(p,op,v)=>c('Self',p,op,v);
const LICH=[foe('CreatureType','Equal','Undead'),foe('HasClass','Equal','group:spellcaster')],NO_LICH=[foe('CreatureType','NotEqual','Undead'),foe('HasClass','NotEqual','group:spellcaster')];
const id=n=>'d0e20000-0000-4000-8000-0000000000'+n;
const phoenix=by('Free cast: Phoenix Gift').ConditionGroups[0].Conditions.map(x=>x.Value).find(v=>v.startsWith(PHOENIX));

// 1. The free spell is worth more as a Storm than as a new Phoenix Gift or Sun Form. Razmir's Mask turns a Bolt of Justice and the ray back at her.
for(const n of ['Free cast: Phoenix Gift','Free cast: Sun Form','Swift cast: Bolt of Justice','Swift: Sun Form ray','Levels 8 and 10 used up: Bolt of Justice']){
 const r=by(n);r.ConditionGroups=r.ConditionGroups.flatMap(g=>NO_LICH.map(x=>{const k=copy(g);k.Conditions.push(copy(x));return k;}));}

// 2. Nobody dies during Last Stand: keep the Storms, the rods and the free spell for the moment it ends.
const storms=['Free cast: Storm Bolstered + ','Free cast: Storm Bolstered and Empowered when','Free cast: Storm Bolstered, last','Swift cast: Storm Bolstered'];
for(const n of [...storms,'Opening, standard cast: Storm','Standard cast: Storm','Level 8 used up: Eye'])by(n).ConditionGroups.forEach(g=>g.Conditions.push(foe('HasBuff','NotEqual',ACTIVE)));

// 3. A Lich whose Last Stand is spent: Storm first, heal second. A heal would use up the free spell.
const first=storms.map((n,i)=>{const r=copy(by(n));Object.assign(r,{Id:id('0'+(i+1)),Name:'Lich without Last Stand, before any heal: '+r.Name});
 r.ConditionGroups.forEach(g=>g.Conditions.push(...copy(LICH),foe('HasBuff','NotEqual',ARMED)));return r;});

// 4. Silenced: potions from the pack too. The rule in the game only finds the one in the quick slot then. One each round, besides that one: a potion is a move action of 3 seconds.
const old=by('Low HP and silenced'),pack=copy(old);
Object.assign(pack,{Id:id('05'),Name:'Silenced: Potion of Heal from the pack',Action:{Type:'CastSpell',AbilityId:HEAL,FallbackAbilityIds:[],Sources:'Potion',MetamagicRod:null},ConditionGroups:[
 {Conditions:[self('HasBuff','Equal',SILENCED),self('HpPercent','LessThan','50'),self('HasBuff','NotEqual',ACTIVE)]},
 {Conditions:[self('HasBuff','Equal',SILENCED),self('HpPercent','LessThan','75'),self('HasBuff','Equal',ACTIVE),self('HasBuff','NotEqual',phoenix)]}]});
list.splice(list.indexOf(old)+1,0,pack);
list.splice(1,0,...first);
fs.writeFileSync(process.argv[3],JSON.stringify(j,null,2));console.log(list.length+' rules, 5 new');
