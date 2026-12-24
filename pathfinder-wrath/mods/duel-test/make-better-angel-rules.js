// Makes a changed copy of the rules of Fan Angel for the trial in duel.json. It changes only what she does against an undead spellcaster, as her guide says it. The file in the game is only read.
// node make-better-angel-rules.js <Mods/WrathTactics/UserSettings/tactics-c5de300cb4ac42acbed715f7899fc231.json> <Mods/DuelTest/rules-angel-better.json>
const fs=require('fs');
const j=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const ARMED='c5455f88975e16648b4abc47a28fa120',ACTIVE='f419534f15255be49a4f0117bc727cad',SILENCED='f23c2a086af9ccd45b8d1903601b9a99',PHOENIX='9988e25e',HEAL='5da172c4c89f9eb4cbb614f3a67357d3',RETURNING='12f2f2cf326dfd743b2cce5b14e99b3c';
let list=null;const find=o=>{if(Array.isArray(o)){if(o.some(x=>x&&x.Name==='Angelic Halo on'))list=list||o;else o.forEach(find);}else if(o&&typeof o==='object')Object.values(o).forEach(find);};find(j);
const by=n=>{const r=list.filter(x=>x.Name.startsWith(n));if(r.length!==1)throw n+' '+r.length;return r[0];};
const copy=o=>JSON.parse(JSON.stringify(o));
const c=(Subject,Property,Operator,Value)=>({Subject,Property,Operator,CountOperator:'GreaterOrEqual',Value,Value2:''});
const foe=(p,op,v)=>c('EnemyNearest',p,op,v),self=(p,op,v)=>c('Self',p,op,v);
const LICH=[foe('CreatureType','Equal','Undead'),foe('HasClass','Equal','group:spellcaster')],NO_LICH=[foe('CreatureType','NotEqual','Undead'),foe('HasClass','NotEqual','group:spellcaster'),c('Ally','IsPet','Equal','false')];   // or with a party: then as always
const count=(subject,p,v,op,n)=>({Subject:subject,Property:p,Operator:'Equal',CountOperator:op,Value:v,Value2:n});
const ALONE=count('AllyCount','IsPet','false','LessThan','2');   // nobody else in the party: with a party she heals first, as always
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
 r.ConditionGroups.forEach(g=>g.Conditions.push(...copy(LICH),copy(ALONE),foe('HpFlat','LessOrEqual',/Swift/.test(n)?'550':'900'),foe('HasBuff','NotEqual',ARMED)));return r;});

// 4. Silenced: potions from the pack too. The rule in the game only finds the one in the quick slot then. One each round, besides that one: a potion is a move action of 3 seconds.
const old=by('Low HP and silenced'),pack=copy(old);
Object.assign(pack,{Id:id('05'),Name:'Silenced: Potion of Heal from the pack',Action:{Type:'CastSpell',AbilityId:HEAL,FallbackAbilityIds:[],Sources:'Potion',MetamagicRod:null},ConditionGroups:[
 {Conditions:[self('HasBuff','Equal',SILENCED),self('HpPercent','LessThan','50'),self('HasBuff','NotEqual',ACTIVE)]},
 {Conditions:[self('HasBuff','Equal',SILENCED),self('HpPercent','LessThan','75'),self('HasBuff','Equal',ACTIVE),self('HasBuff','NotEqual',phoenix)]}]});
list.splice(list.indexOf(old)+1,0,pack);
// Alone against a Lich she keeps all six potions for her second life. In the first one they change nothing: she dies when her Last Stand ends, with 1 HP or with 250.
// Then she drinks as often as she can (a potion is a move action, the first of a round is free with Razmir's Mask), from 322 HP down. A potion heals 121, so a part of it may be lost at full HP, but one that is saved for later is still in the pack when she dies. Against the first rules of the Lich every limit from 230 to 262 did best in a model of the duels; against the ones he has now, which cast faster, every limit from 310 to 355 does.
// The second life begins when the one use of her Final Revelation is spent. Without this, one potion went into the last moment of the first life.
const back={Subject:'Self',Property:'Resource',Operator:'Equal',CountOperator:'GreaterOrEqual',Value:'d19c2e7ec505b734a973ce8d0986f4d6',Value2:'0'};
const spent=[self('HasBuff','NotEqual',ARMED),self('HasBuff','NotEqual',ACTIVE),back];
for(const r of [old,pack])r.ConditionGroups=r.ConditionGroups.flatMap(g=>[spent,...NO_LICH.map(x=>[x])].map(x=>{const k=copy(g);k.Conditions.push(...x.map(copy));return k;}));
const drink=(n,name,source)=>Object.assign(copy(source),{Id:id(n),Name:name,CooldownRounds:0,ConditionGroups:[{Conditions:[ALONE,...LICH,...spent,self('HasBuff','Equal',SILENCED),self('HpFlat','LessOrEqual','322')].map(copy)}]});
list.splice(list.indexOf(old),0,drink('13','Second life, silenced by a Lich: Potion of Heal',old),drink('14','Second life, silenced by a Lich: Potion of Heal from the pack',pack));
// Right after the quick Storm the swift action is spent, and a Heal would take her standard action without the rod: a standard Storm ends the duel instead.
const finish=copy(by('Standard cast: Storm'));Object.assign(finish,{Id:id('15'),Name:'Lich without Last Stand, before any heal: '+finish.Name});
finish.ConditionGroups.forEach(g=>g.Conditions.push(...copy(LICH),copy(ALONE),foe('HpFlat','LessOrEqual','900'),foe('HasBuff','NotEqual',ARMED)));first.push(finish);
list.splice(1,0,...first);

// 5. For 6 seconds after her return she cannot act. A swift or standard Storm queued then uses up the free spell and leaves the Grandmaster's Rod aside: only the free one may wait for that moment.
for(const r of list)if(/^(Lich without Last Stand, before any heal: )?(Swift cast: Storm|Opening, standard cast: Storm|Standard cast: Storm)/.test(r.Name))r.ConditionGroups.forEach(g=>g.Conditions.push(self('HasBuff','NotEqual',RETURNING)));

// She decides at the last moment, not at the first: a Storm goes where he stood when it was ordered. If he is out of its reach then, a new Phoenix Gift is the better use of the free spell.
const early2={Subject:'Combat',Property:'CombatRounds',Operator:'LessThan',CountOperator:'GreaterOrEqual',Value:'0.9',Value2:''};
const hold={Id:id('11'),Name:'Back from death, a Lich waits: no spell before the last moment',Enabled:true,CooldownRounds:0,OncePerCombat:false,ConditionGroups:[{Conditions:[ALONE,...LICH,self('HasBuff','Equal',RETURNING),early2].map(copy)}],
 Action:{Type:'DoNothing',AbilityId:'',FallbackAbilityIds:[],MetamagicRod:null,MoveWithin:'Melee'},Target:{Type:'Self',Filter:''},PresetId:null,PackId:null,Uninterruptible:false};
const renew=copy(by('Free cast: Phoenix Gift'));Object.assign(renew,{Id:id('12'),Name:'A Lich out of reach: Phoenix Gift again, free'});
renew.ConditionGroups=[{Conditions:[...renew.ConditionGroups[0].Conditions.filter(x=>x.Subject==='Self'),ALONE,...LICH,foe('WithinRange','GreaterThan','Medium')].map(copy)}];
list.splice(1,0,hold,renew);

// 6. A Lich in Last Stand: the free spell renews a used Phoenix Gift, because a Storm would be wasted.
{const r=by('Free cast: Phoenix Gift'),g=copy(r.ConditionGroups[0]);g.Conditions=g.Conditions.filter(x=>!(x.Subject==='EnemyNearest'&&x.Property!=='WithinRange'));g.Conditions.push(...copy(LICH),foe('HasBuff','Equal',ACTIVE));r.ConditionGroups.push(g);
 const early=copy(g);early.Conditions=early.Conditions.filter(x=>x.Value!==ARMED);early.Conditions.push(copy(ALONE));r.ConditionGroups.push(early);}   // alone even before her own Last Stand: a new Phoenix Gift is 383 HP, a Heal 150

// 7. Alone against a Lich she walks away in her second life while she is silenced: a spell that he needs 1.5 seconds for can miss her then. In the first life she stays where she is. He follows as fast as she walks and casts quick spells on the way, and it only took her to the edge of the map, where she could not walk any more in her second life.
// Storm of Justice reaches 80 feet. Below 30 metres she can cast again.
{const walk=(n,name,type,within,...groups)=>({Id:id(n),Name:name,Enabled:true,CooldownRounds:0,OncePerCombat:false,ConditionGroups:groups.map(g=>({Conditions:[ALONE,...g].map(copy)})),
  Action:{Type:type,AbilityId:'',FallbackAbilityIds:[],MetamagicRod:null,MoveWithin:within},Target:{Type:'ConditionTarget',Filter:''},PresetId:null,PackId:null,Uninterruptible:false});
 const slots=(level,op,n)=>({Subject:'Self',Property:'SpellSlotsAtLevel',Operator:op,CountOperator:'GreaterOrEqual',Value:level,Value2:n});
 const near=foe('WithinRange','LessOrEqual','Medium'),far=foe('WithinRange','GreaterThan','Far');
 list.splice(list.indexOf(by('Low HP and silenced')),0,walk('06','Second life, silenced by a Lich: walk away','MoveAwayFromTarget','Medium',[...LICH,near,self('HasBuff','Equal',SILENCED),back]));
 // The Storm is queued only when it can go off: her turn comes at second 1.
 const early={Subject:'Combat',Property:'CombatRounds',Operator:'LessThan',CountOperator:'GreaterOrEqual',Value:'0.15',Value2:''},armed=foe('HasBuff','Equal',ARMED);
 const wait=walk('10','Duel with a Lich, first second: no spell before her turn','DoNothing','Melee',[...LICH,armed,early]);
 list.splice(1,0,wait);
 list.push(walk('07','Alone, enemy out of reach: walk closer','MoveToTarget','Far',[far,self('HasBuff','NotEqual',SILENCED),foe('HasBuff','NotEqual',ACTIVE)]),
  walk('08','Alone, levels 8 and 9 used up: walk closer','MoveToTarget','Medium',[foe('WithinRange','GreaterThan','Medium'),slots('8','LessThan','1'),slots('9','LessThan','1'),self('HasBuff','NotEqual',SILENCED),foe('HasBuff','NotEqual',ACTIVE)]));}
fs.writeFileSync(process.argv[3],JSON.stringify(j,null,2));console.log(list.length+' rules, '+list.filter(r=>/^d0e2/.test(r.Id)).length+' new');
