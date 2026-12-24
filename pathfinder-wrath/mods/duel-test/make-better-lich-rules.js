// Makes a changed copy of the rules of Fan Lich for the trial in duel.json. It changes only what he does against a living spellcaster. The file in the game is only read.
// node make-better-lich-rules.js <Mods/WrathTactics/UserSettings/tactics-5630ca76f8d642d0ae185d55b0ff4207.json> <Mods/DuelTest/rules-lich-better.json>
const fs=require('fs');
const j=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const ARMED='c5455f88975e16648b4abc47a28fa120',ACTIVE='f419534f15255be49a4f0117bc727cad',DEADLY='27ebfae71cce46045814eb3ba4fefa6b',SILENCED='f23c2a086af9ccd45b8d1903601b9a99',MASK='40d4548a8b1f42ba92f70fcc1c50b491',ROUNDS_LEFT='a3441d150c5fec54bbbc04efdefaf6aa';
const SELF=0,ALLIES=2,ENEMIES=4,COMBAT=5,NEAREST=21, HP=0,BUFF=2,SLOTS=4,RESOURCE=6,TYPE=7,ROUNDS=8,CLASS=17,RANGE=18, LT=0,EQ=2,NE=3,GE=4,LE=5;
let list=null;const find=o=>{if(Array.isArray(o)){if(o.some(x=>x&&x.Name==='Deadly Magic on'))list=o;else o.forEach(find);}else if(o&&typeof o==='object')Object.values(o).forEach(find);};find(j);
const by=n=>{const r=list.filter(x=>x.Name===n);if(r.length!==1)throw n+' '+r.length;return r[0];};
const copy=o=>JSON.parse(JSON.stringify(o));
const c=(s,p,op,v,v2='',count=GE)=>({Subject:s,Property:p,Operator:op,CountOperator:count,Value:v,Value2:v2});
const is=(x,s,p,op,v)=>x.Subject===s&&x.Property===p&&x.Operator===op&&(v===undefined||x.Value===v);
const CASTER=c(NEAREST,CLASS,EQ,'group:spellcaster'),NO_CASTER=c(NEAREST,CLASS,NE,'group:spellcaster'),log=[];
const id=n=>'d0e10000-0000-4000-8000-0000000000'+n;

// 1. Heal after Last Stand, not during it: until then he cannot die, and the heal would be gone with the next hit. After it, silence first and heal second, as long as Deadly Magic is left.
for(const name of ['Before a heal or Negative Eruption: Deadly Magic off','Low HP: Restore Undead','Low HP, level 7 used up: Negative Eruption']){
 const r=by(name),out=[];
 for(const g of r.ConditionGroups){if(!g.Conditions.some(x=>is(x,SELF,HP,LT,'50'))){out.push(g);continue;}
  const add=(...x)=>{const k=copy(g);k.Conditions.push(...x);out.push(k);};
  const spent=[c(SELF,BUFF,NE,ARMED),c(SELF,BUFF,NE,ACTIVE)];
  add(...spent,c(NEAREST,BUFF,EQ,SILENCED));
  if(!/^Before/.test(name))add(...spent,c(SELF,RESOURCE,LT,ROUNDS_LEFT,'1'),c(SELF,BUFF,NE,DEADLY));
  add(c(ENEMIES,RANGE,LE,'Far','1',LT));                                             // nobody there
  add(NO_CASTER);
  for(const t of ['Undead','Construct'])add(c(NEAREST,TYPE,EQ,t));}                   // Feast of Blood cannot touch him
 log.push(name+': '+r.ConditionGroups.length+' -> '+out.length);r.ConditionGroups=out;}

// 2. Deadly Magic on only when he is about to cast: from second 5.4 on with the free spell ready, or at once if he has acted and the enemy can cast again,
// or right after his heal while the enemy is in Last Stand, so that a Slow bridges the gap until the next free spell.
// The count of allies who need a heal includes himself, so it is left out where he is low on HP.
const on=by('Deadly Magic on'),groups=[];
for(const g of on.ConditionGroups){
 const living=g.Conditions.some(x=>is(x,NEAREST,TYPE,NE,'Undead')),hp=g.Conditions.findIndex(x=>is(x,SELF,HP,GE,'50'));
 if(!living){groups.push(g);continue;}
 const other=copy(g);other.Conditions.push(NO_CASTER);groups.push(other);
 const free=[c(SELF,BUFF,EQ,MASK),c(COMBAT,ROUNDS,GE,'0.9')],acted=[c(SELF,BUFF,NE,MASK),c(COMBAT,ROUNDS,GE,'0.15')],speaks=c(NEAREST,BUFF,NE,SILENCED);
 for(const [alive,when] of [[g.Conditions[hp],free],[c(SELF,BUFF,EQ,ARMED),free],[c(SELF,BUFF,EQ,ACTIVE),free],[speaks,free],[speaks,acted],[g.Conditions[hp],[...acted,c(NEAREST,BUFF,EQ,ACTIVE)]]]){
   const k=copy(g);k.Conditions[hp]=alive;k.Conditions=k.Conditions.filter(x=>!is(x,COMBAT,ROUNDS,LT)&&(alive===g.Conditions[hp]||x.Subject!==ALLIES));k.Conditions.push(CASTER,...when);groups.push(copy(k));}}
log.push('Deadly Magic on: '+on.ConditionGroups.length+' -> '+groups.length);on.ConditionGroups=groups;
by("After a heal: Feast 1 + Grandmaster's Rod").ConditionGroups.forEach(g=>g.Conditions.push(NO_CASTER));

// 3. Deadly Magic off as soon as nobody is left to silence: the rounds are for the return of an Angel.
const off=copy(by('Before a heal or Negative Eruption: Deadly Magic off'));
Object.assign(off,{Id:id('01'),Name:'Nobody left to silence: Deadly Magic off',ConditionGroups:[{Conditions:[c(SELF,BUFF,EQ,DEADLY),c(ENEMIES,RANGE,LE,'Far','1',LT)]}]});
list.splice(list.indexOf(by('Before a heal or Negative Eruption: Deadly Magic off')),0,off);

// 4. A caster in Last Stand cannot die: renew the silence with Slow (level 3) and keep Feasts and rods. Below half HP only with the free spell, because the heal needs the standard action.
const undead=by('Undead spellcaster: silence with Slow'),at=list.indexOf(undead);
const slow=(n,name,mask,...more)=>Object.assign(copy(undead),{Id:id(n),Name:name,CooldownRounds:0,ConditionGroups:[{Conditions:[c(SELF,BUFF,EQ,DEADLY),c(SELF,BUFF,mask,MASK),c(SELF,SLOTS,GE,'3','1'),
 c(NEAREST,RANGE,LE,'Medium'),c(NEAREST,TYPE,NE,'Undead'),c(NEAREST,TYPE,NE,'Construct'),copy(CASTER),c(NEAREST,BUFF,EQ,ACTIVE),...more]}]});
list.splice(at+1,0,slow('02','Living caster in Last Stand: silence with Slow, free',EQ),slow('03','Living caster in Last Stand: silence with Slow, swift or standard',NE,c(SELF,HP,GE,'50')));
let n=0;for(const r of list){if(!/Feast [123]|free cast first/.test(r.Name)||/After a heal/.test(r.Name))continue;n++;
 r.ConditionGroups=r.ConditionGroups.flatMap(g=>[c(NEAREST,BUFF,NE,ACTIVE),NO_CASTER,c(SELF,SLOTS,LT,'3','1'),c(SELF,BUFF,NE,DEADLY)].map(x=>{const k=copy(g);k.Conditions.push(copy(x));return k;}));}
log.push('Feasts not during Last Stand: '+n+' rules');
fs.writeFileSync(process.argv[3],JSON.stringify(j,null,2));console.log(log.join('\n'));
