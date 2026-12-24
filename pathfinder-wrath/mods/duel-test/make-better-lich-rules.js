// Makes a changed copy of the rules of Fan Lich for the trial in duel.json. It changes only what he does alone against a living spellcaster. The file in the game is only read.
// node make-better-lich-rules.js <Mods/WrathTactics/UserSettings/tactics-5630ca76f8d642d0ae185d55b0ff4207.json> <Mods/DuelTest/rules-lich-better.json>
const fs=require('fs');
const j=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const ARMED='c5455f88975e16648b4abc47a28fa120',ACTIVE='f419534f15255be49a4f0117bc727cad',DEADLY='27ebfae71cce46045814eb3ba4fefa6b',SILENCED='f23c2a086af9ccd45b8d1903601b9a99',MASK='40d4548a8b1f42ba92f70fcc1c50b491',ROUNDS_LEFT='a3441d150c5fec54bbbc04efdefaf6aa',RETURNING='12f2f2cf326dfd743b2cce5b14e99b3c';
const SELF=0,ALLIES=2,ENEMIES=4,COMBAT=5,NEAREST=21, HP=0,BUFF=2,SLOTS=4,RESOURCE=6,TYPE=7,ROUNDS=8,CLASS=17,RANGE=18,PET=26,ENGAGED=35, LT=0,GT=1,EQ=2,NE=3,GE=4,LE=5;
let list=null;const find=o=>{if(Array.isArray(o)){if(o.some(x=>x&&x.Name==='Deadly Magic on'))list=o;else o.forEach(find);}else if(o&&typeof o==='object')Object.values(o).forEach(find);};find(j);
const by=n=>{const r=list.filter(x=>x.Name===n);if(r.length!==1)throw n+' '+r.length;return r[0];};
const copy=o=>JSON.parse(JSON.stringify(o));
const c=(s,p,op,v,v2='',count=GE)=>({Subject:s,Property:p,Operator:op,CountOperator:count,Value:v,Value2:v2});
const is=(x,s,p,op,v)=>x.Subject===s&&x.Property===p&&x.Operator===op&&(v===undefined||x.Value===v);
const CASTER=c(NEAREST,CLASS,EQ,'group:spellcaster'),NO_CASTER=c(NEAREST,CLASS,NE,'group:spellcaster'),log=[];
// Wrath Tactics counts only the enemies who pass every other condition of the same group, so "one enemy in all" cannot be asked together with what he is. "Alone" and "with a party" can; the count of allies is merged with other counts of allies in the group in the same way, so "alone" must be the only one there.
const MANY=c(ENEMIES,RANGE,LE,'Far','2'),ALONE=c(ALLIES,PET,EQ,'false','2',LT),PARTY=c(1,PET,EQ,'false');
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
  for(const t of ['Undead','Construct'])add(c(NEAREST,TYPE,EQ,t));                    // Feast of Blood cannot touch him
  add(PARTY);add(MANY);                                                              // all this is for a duel: with a party, or against more enemies, he heals as always
  add(CASTER,c(NEAREST,BUFF,NE,ARMED),c(NEAREST,BUFF,NE,ACTIVE));                    // and against a caster without Last Stand too
  add(...spent,c(SELF,SLOTS,LT,'7','2'),c(SELF,SLOTS,LT,'8','1'));                   // no slots left to silence first: then the heal
  add(...spent,c(NEAREST,RANGE,GT,'Medium'));}                                       // the enemy is out of reach
 log.push(name+': '+r.ConditionGroups.length+' -> '+out.length);r.ConditionGroups=out;}

// 2. Deadly Magic on only when he is about to cast: from second 5.4 on with the free spell ready, or at once if he has acted and the enemy can cast again.
// It has 5 rounds a day, and every 6 seconds of it cost one, used or not. An Angel comes back from death: whoever has no round left then dies to her first spell.
// The count of allies who need a heal includes himself, so it is left out where he is low on HP.
// While she comes back from death nobody can hit her, so Deadly Magic goes on in the moment she stands: the spell in the same tick has it already. Half a second earlier it ran out just before his third free spell of her second life.
const on=by('Deadly Magic on'),groups=[];
for(const g of on.ConditionGroups){
 const living=g.Conditions.some(x=>is(x,NEAREST,TYPE,NE,'Undead')),hp=g.Conditions.findIndex(x=>is(x,SELF,HP,GE,'50'));
 if(!living){groups.push(g);continue;}
 for(const x of [NO_CASTER,PARTY,MANY]){const other=copy(g);other.Conditions.push(x);groups.push(copy(other));}
 const free=[c(SELF,BUFF,EQ,MASK),c(COMBAT,ROUNDS,GE,'0.9')],acted=[c(SELF,BUFF,NE,MASK),c(COMBAT,ROUNDS,GE,'0.15')],speaks=c(NEAREST,BUFF,NE,SILENCED);
 for(const [alive,when] of [[g.Conditions[hp],free],[c(SELF,BUFF,EQ,ARMED),free],[c(SELF,BUFF,EQ,ACTIVE),free],[speaks,free],[speaks,acted]]){
   const k=copy(g);k.Conditions[hp]=alive;k.Conditions=k.Conditions.filter(x=>!is(x,COMBAT,ROUNDS,LT)&&x.Subject!==ALLIES);k.Conditions.push(CASTER,ALONE,...when);
   if(alive===g.Conditions[hp]){groups.push(copy(k));
    const back=copy(k);back.Conditions.find(x=>is(x,NEAREST,RANGE,LE,'Medium')).Value='Far';back.Conditions.push(c(NEAREST,BUFF,NE,RETURNING),c(SELF,RESOURCE,LT,ROUNDS_LEFT,'3'));groups.push(back);continue;}   // her second life begins: he has waited farther away while she came back
   for(const x of [c(NEAREST,BUFF,EQ,ARMED),c(NEAREST,BUFF,EQ,ACTIVE),...(alive===speaks?[c(SELF,HP,GE,'50')]:[])]){const d=copy(k);d.Conditions.push(copy(x));groups.push(d);}}}   // below half HP only against somebody with Last Stand: everybody else gets the heal first, and the two rules must not switch it on and off in turn
log.push('Deadly Magic on: '+on.ConditionGroups.length+' -> '+groups.length);on.ConditionGroups=groups;
groups.forEach(g=>{if(!g.Conditions.some(x=>x.Property===BUFF&&x.Value===RETURNING))g.Conditions.push(c(NEAREST,BUFF,NE,RETURNING));});
{const r=by("After a heal: Feast 1 + Grandmaster's Rod");r.ConditionGroups=r.ConditionGroups.flatMap(g=>[NO_CASTER,PARTY].map(x=>{const k=copy(g);k.Conditions.push(copy(x));return k;}));}

// 3. Deadly Magic off as soon as nobody is left to silence: the rounds are for the return of an Angel.
const off=copy(by('Before a heal or Negative Eruption: Deadly Magic off'));
Object.assign(off,{Id:id('01'),Name:'Nobody left to silence: Deadly Magic off',ConditionGroups:[{Conditions:[c(SELF,BUFF,EQ,DEADLY),c(ENEMIES,RANGE,LE,'Far','1',LT)]}]});
list.splice(list.indexOf(by('Before a heal or Negative Eruption: Deadly Magic off')),0,off);

// 4. A caster in Last Stand cannot die: renew the silence with Slow (level 3) and keep the Feasts. Her Last Stand lasts 12 seconds, two free spells: the first is a Slow, then comes a quickened one,
// and the second free spell waits for the Feast at the moment it ends. Below half HP only the free one, because the heal needs the swift or the standard action.
const undead=by('Undead spellcaster: silence with Slow'),at=list.indexOf(undead);
const slow=(n,name,mask,...more)=>Object.assign(copy(undead),{Id:id(n),Name:name,CooldownRounds:0,OncePerCombat:n==='02',ConditionGroups:[{Conditions:[c(SELF,BUFF,EQ,DEADLY),c(SELF,BUFF,mask,MASK),c(SELF,SLOTS,GE,'3','1'),
 c(NEAREST,RANGE,LE,'Medium'),c(NEAREST,TYPE,NE,'Undead'),c(NEAREST,TYPE,NE,'Construct'),copy(CASTER),c(NEAREST,BUFF,EQ,ACTIVE),...more]}]});
list.splice(at+1,0,slow('02','Living caster in Last Stand: silence with Slow, free',EQ),slow('11','Living caster in Last Stand: silence with Slow + Greater Quicken Rod',NE,c(SELF,HP,GE,'50'),c(COMBAT,ROUNDS,GE,'0.15')),slow('03','Living caster in Last Stand: silence with Slow, swift or standard',NE,c(SELF,HP,GE,'50')));
{const r=list.find(x=>x.Id===id('11'));r.CooldownRounds=1;r.Action.MetamagicRod=by('Swift cast: Feast 2 + Greater Quicken Rod').Action.MetamagicRod;}
let n=0;for(const r of list){if(!/Feast [123]|free cast first/.test(r.Name)||/After a heal/.test(r.Name))continue;n++;
 r.ConditionGroups=r.ConditionGroups.flatMap(g=>[[c(NEAREST,BUFF,NE,ACTIVE)],[NO_CASTER],[c(SELF,SLOTS,LT,'3','1')],[c(SELF,BUFF,NE,DEADLY),c(SELF,RESOURCE,LT,ROUNDS_LEFT,'1')]].map(x=>{const k=copy(g);k.Conditions.push(...x.map(copy));return k;}));}
log.push('Feasts not during Last Stand: '+n+' rules');
// An Angel back from death cannot be touched for 6 seconds. A cast that waits for his turn meanwhile goes off a moment too early and is lost, free and quickened one alike: nothing at her before she can be hit.
for(const r of list)if(/^(Free cast|Swift cast|Standard cast|Opening, standard cast|Living caster in Last Stand|Second round.*)/.test(r.Name)&&/Feast [123]|free cast first|silence with Slow/.test(r.Name))for(const g of r.ConditionGroups)g.Conditions.push(c(NEAREST,BUFF,NE,RETURNING));

// 5. Alone he must walk, or an enemy who walks away wins. Free and swift spells go on while he walks; a standard cast would stop him for 2 seconds and lose a runner.
{const walkRule=list.find(r=>/walk closer/.test(r.Name));
 const walk=(n,name,within,...groups)=>{const r=copy(walkRule);Object.assign(r,{Id:id(n),Name:name,CooldownRounds:0,ConditionGroups:groups.map(g=>({Conditions:[ALONE,...g].map(copy)}))});r.Action.MoveWithin=within;return r;};
 const CONE=1,SHORT=2,MEDIUM=3,LIVING=[c(NEAREST,TYPE,NE,'Undead'),c(NEAREST,TYPE,NE,'Construct')],far=x=>c(NEAREST,RANGE,GT,x);
 const close=(...more)=>[c(SELF,ENGAGED,LT,'1'),...LIVING,CASTER,far('Cone'),...more],isBuff=b=>c(NEAREST,BUFF,EQ,b);
 // First round: a spell that waits for his turn keeps him from walking (Wrath Tactics starts no walk while an own spell waits), and whoever has won the initiative has 5 seconds to walk out of reach. So: walk now, cast from second 5.4 on.
 // If nobody has hit him by second 1.5, it is his turn already.
 const waitRule=copy(by('Living enemy near: stop here'));Object.assign(waitRule,{Id:id('09'),Name:'Duel, first round: walk first, no spell before his turn',ConditionGroups:[ARMED,ACTIVE].flatMap(b=>[[c(COMBAT,ROUNDS,LT,'0.25')],[c(COMBAT,ROUNDS,LT,'0.9'),c(SELF,HP,LT,'100')]].map(t=>({Conditions:[ALONE,...LIVING,CASTER,isBuff(b),...t].map(copy)})))});
 list.splice(list.indexOf(by("Free cast: Feast 3 + Grandmaster's Rod")),0,walk('08','Duel, first round: go after the enemy',CONE,...[ARMED,ACTIVE].map(b=>close(isBuff(b),c(COMBAT,ROUNDS,LT,'0.9')))),waitRule);
 // Beyond 10 m a Feast (reach 13.7 m) may never go off behind a runner. Sunburst (level 8) reaches 16.7 m and leaves its caster out: under Deadly Magic it silences too.
 const burst=copy(by("Free cast: Feast 3 + Grandmaster's Rod"));Object.assign(burst,{Id:id('12'),Name:'Duel, enemy beyond 10 m who can cast: silence with Sunburst, free',ConditionGroups:[{Conditions:[ALONE,...LIVING,CASTER,far('Short'),c(NEAREST,RANGE,LE,'Far'),c(NEAREST,BUFF,NE,SILENCED),c(NEAREST,BUFF,NE,RETURNING),c(SELF,BUFF,EQ,DEADLY),c(SELF,BUFF,EQ,MASK),c(SELF,SLOTS,GE,'8','1')].map(copy)}]});
 burst.Action.AbilityId='e96424f70ff884947b06f41a765b7658@L8';burst.Action.MetamagicRod=null;   // it only has to silence her: no charge of a rod for it
 list.splice(list.indexOf(by('Living caster in Last Stand: silence with Slow, free')),0,burst);
 // As long as she is silenced she has nothing to do but walk, and a standard cast (2 seconds on the spot) would give her 16 m: quick spells only, until her Last Stand is spent.
 const quickOnly=copy(by('Living enemy near: stop here'));Object.assign(quickOnly,{Id:id('10'),Name:'Duel, the enemy is silenced: quick spells only',ConditionGroups:[ARMED,ACTIVE].map(b=>({Conditions:[ALONE,...LIVING,CASTER,isBuff(SILENCED),isBuff(b)].map(copy)}))});
 // Whoever comes back from death stands still for 6 seconds, and her first Storm would kill him: he waits out of its reach (16.7 m) and comes back when she can be hit. Sunburst reaches as far as the Storm, and he walks twice as fast as she does then.
 const away=walk('13','Duel, the enemy comes back from death: wait out of reach',MEDIUM,[...LIVING,CASTER,isBuff(RETURNING),c(NEAREST,RANGE,LE,'Medium')]);away.Action.Type=10;
 // Wrath Tactics takes only as many metres as are missing. With the edge of the map behind him that is a short step to the side, which gains nothing, and he stands still 16 m from her. Towards 30 m the steps are 12 m long, and he gets around. Only if the short steps lead nowhere: from 27 m he came back 0.7 seconds later than from 20 m.
 const around=walk('26','Duel, the enemy comes back from death: cornered, go on along the edge',5,[...LIVING,CASTER,isBuff(RETURNING),c(NEAREST,RANGE,LE,'Medium')]);around.Action.Type=10;   // 5 = Far, 30 m
 // It also takes the direction that gains most with the next step, up to 12 m, and that led him straight into a hollow of the terrain 16.6 m from her, with no way out. So 10 m first, and then the direction is chosen again.
 const first=walk('29','Duel, the enemy comes back from death: 10 m first, then look again',SHORT,[...LIVING,CASTER,isBuff(RETURNING),c(NEAREST,RANGE,LE,'Short')]);first.Action.Type=10;
 // Later: below the quick spells. A spell made quick by a rod counts as a standard one until the rod is on, and a walk above it would hold it back.
 const slowRule=list.find(r=>r.Id===id('03'));list.splice(list.indexOf(slowRule),1);
 list.splice(list.indexOf(by('Swift cast: Feast 2 + Greater Quicken Rod'))+1,0,first,away,around,walk('04','Duel with a living spellcaster: stay close',CONE,...[ARMED,ACTIVE].map(b=>close(isBuff(b),c(NEAREST,BUFF,NE,RETURNING)))),
  walk('17','Duel, her second life, silenced: stay within 10 m',SHORT,close(far('Short'),isBuff(SILENCED),c(NEAREST,BUFF,NE,ARMED),c(NEAREST,BUFF,NE,ACTIVE),c(NEAREST,BUFF,NE,RETURNING))),quickOnly,slowRule);   // she walks at half his speed then: no need to follow at her heels, and a standard cast has to wait for every walk
 list.splice(list.indexOf(by('Living enemy near: stop here'))+1,0,
  walk('05','Alone, enemy out of reach: walk closer',MEDIUM,[far('Medium'),c(NEAREST,BUFF,NE,RETURNING)]),
  walk('06','Alone, only Negative Eruption left: walk closer',SHORT,[...LIVING,far('Short'),c(SELF,SLOTS,LT,'7','2'),c(SELF,SLOTS,LT,'8','1'),c(SELF,SLOTS,GE,'9','1')]));
 list.splice(list.indexOf(by('After combat: Deadly Magic off')),0,
  walk('07','Alone, undead or construct: walk closer',SHORT,...['Undead','Construct'].flatMap(t=>['8','9'].map(l=>[c(NEAREST,TYPE,EQ,t),far('Short'),c(SELF,SLOTS,GE,l,'1')]))));
 log.push('walking: 7 rules, waiting: 2');}

// 6. A silence lasts 1 to 3 rounds and the last roll counts, so it may end just when his next free spell comes back, 6 seconds after the last one. In the same moment the higher initiative goes first, and that is hers.
// So the quickened spell of a round comes half a second after the free one, not with it. In round 2 it also comes before the heal, or nothing silences her until second 18.
// It comes at 13.4 to 14.1 seconds: the swift action is back then, and Deadly Magic goes off for the heal only at 14.4 (switching it off works at once, a spell ordered in the same moment goes off a little later, without it).
const QUICKENED='fd8e8226a30e418409e77d397cb65be9',GRAND='a46a503886c2a4543ba37efdab408247',PHOENIX='9988e25ec217c0249a28213e7dc0017c';                                                     // the buffs of the two rods while they are on, and of the Phoenix Gift
const QUICKENING='fca35196b3b23c346a7d1b1ce20c6f1c',GRANDSWITCH='afb2e1f96933c22469168222f7dab8fb',SWITCH='9fd2dd27d838f0049ab56e9da3508b25',SWITCHING='180e06c04a9bee249b9325bbbcf1ebfb'; // the switches of the rods, and "accept Inspired Rage"
const DUEL=[ALONE,c(NEAREST,TYPE,NE,'Undead'),c(NEAREST,TYPE,NE,'Construct'),CASTER],between=(a,b)=>[c(COMBAT,ROUNDS,GE,a),c(COMBAT,ROUNDS,LT,b)],her=(op,b)=>c(NEAREST,BUFF,op,b),his=(op,b)=>c(SELF,BUFF,op,b),herHP=x=>c(NEAREST,33,LE,x);
const group=(...x)=>({Conditions:x.map(copy)}),near=c(NEAREST,RANGE,LE,'Medium'),gone=[her(NE,ARMED),her(NE,ACTIVE),her(NE,RETURNING)],healthy=c(SELF,HP,GE,'50'),slots=(level,n='1')=>c(SELF,SLOTS,GE,level,n);
const EARLY=his(NE,SWITCH),LATE=his(EQ,SWITCH);   // see 10
const times=(r,alternatives)=>{r.ConditionGroups=r.ConditionGroups.flatMap(g=>alternatives.map(x=>{const k=copy(g);k.Conditions.push(...x.map(copy));return k;}));};
const above=(r,...rules)=>list.splice(list.indexOf(r),0,...rules),below=(r,...rules)=>list.splice(list.indexOf(r)+1,0,...rules);
const toggle=(n,name,ability,mode,...groups)=>{const r=Object.assign(copy(off),{Id:id(n),Name:name,ConditionGroups:groups.map(g=>group(...g))});r.Action.AbilityId=ability;r.Action.ToggleMode=mode;return r;};
const variant=(source,n,name,rod,more,...groups)=>{const r=Object.assign(copy(source),{Id:id(n),Name:name,...more,ConditionGroups:groups.map(g=>group(...g))});r.Action.MetamagicRod=rod;return r;};
const swift=by('Swift cast: Feast 2 + Greater Quicken Rod'),quick=list.find(r=>r.Id===id('11')),QUICKEN=swift.Action.MetamagicRod;
const round2=[...DUEL,his(EQ,DEADLY),his(NE,MASK),c(SELF,HP,LT,'50'),near,her(EQ,SILENCED),...between('2.24','2.36')],ONCE={CooldownRounds:0,OncePerCombat:true};
above(off,variant(quick,'14','Duel, before the heal: silence again with Slow, swift',null,ONCE,[...round2,his(NE,QUICKENED),her(EQ,ACTIVE),slots('3')]),
 variant(swift,'38','Duel, before the heal: silence again with Feast 2, quick by the rod that is on',null,ONCE,[...round2,his(EQ,QUICKENED),her(EQ,ARMED),slots('8')]),
 variant(swift,'15','Duel, before the heal: silence again with Feast 2 + Greater Quicken Rod',QUICKEN,ONCE,[...round2,his(NE,QUICKENED),her(EQ,ARMED),slots('8')]));
// A quick spell does nothing for him while the swift action is not back (6 seconds after the last quick spell went off, not after it was ordered), and Wrath Tactics then casts it as a standard one: a Feast with metamagic takes a whole round then.
// No condition shows the swift action, so the quick spells have fixed times with a margin. Her second life begins a new combat, so the rounds count from her return.
const firstLife=[ARMED,ACTIVE].flatMap(b=>[[her(EQ,b),her(NE,SILENCED)],[her(EQ,b),c(COMBAT,ROUNDS,GE,'3.42')]]);

// 7. Deadly Magic has 5 rounds a day. Two are gone after the heal. In her Last Stand one is enough: a free Slow at its start and a quick one near its end, whose silence outlasts it, and Deadly Magic is off before the next round is charged.
// The Feast that ends it needs no silence. That leaves two rounds for her second life, not one. Every window ends before Deadly Magic goes off.
// Draven's Hat makes every Slow a swift action, without a charge: no charge of the Greater Quicken Rod for it.
quick.ConditionGroups.forEach(g=>g.Conditions=g.Conditions.filter(x=>!is(x,COMBAT,ROUNDS,GE)));
const alone=copy(quick);Object.assign(alone,{Id:id('37'),Name:'Duel, living caster in Last Stand: silence with Slow, swift'});alone.Action.MetamagicRod=null;above(quick,alone);
times(alone,[between('3.7','3.85'),between('4.82','4.95'),between('5.93','6.05'),[her(NE,SILENCED),c(COMBAT,ROUNDS,GE,'0.15')]].map(t=>[ALONE,...t]));
times(quick,[[PARTY,c(COMBAT,ROUNDS,GE,'0.15')]]);
below(off,variant(off,'16','Duel, she stays silenced: Deadly Magic off before the next round is charged',off.Action.MetamagicRod,{},...[['3.9','4'],['4.97','5.15'],['6.07','6.25']].map(t=>[...DUEL,his(EQ,DEADLY),her(EQ,SILENCED),her(EQ,ACTIVE),...between(...t)])));
{const r=by('Before a heal or Negative Eruption: Deadly Magic off');r.ConditionGroups=r.ConditionGroups.flatMap(g=>g.Conditions.some(x=>is(x,NEAREST,BUFF,EQ,SILENCED))?[c(COMBAT,ROUNDS,LT,'2'),c(COMBAT,ROUNDS,GE,'2.39')].map(x=>{const k=copy(g);k.Conditions.push(x);return k;}):[g]);}
on.ConditionGroups=on.ConditionGroups.flatMap(g=>g.Conditions.some(x=>is(x,ALLIES,PET,EQ)&&x.CountOperator===LT)?[[c(COMBAT,ROUNDS,LT,'3.9')],[c(COMBAT,ROUNDS,GE,'4.45')],[her(NE,SILENCED)],[her(EQ,ARMED)],[her(EQ,PHOENIX)]].map(x=>{const k=copy(g);k.Conditions.push(...x.map(copy));return k;}):[g]);
log.push('Deadly Magic on, with the times: '+on.ConditionGroups.length+' groups');

// 8. Her second life costs him every spell he has left, so nothing may be wasted. The Grandmaster's Rod has 6 charges a day (two rods), each worth 100 to 180 damage in her second life: none for a small rest of HP.
// She has 72 or 61 HP left after a Feast with it, and 1 HP when her Last Stand ends: a Feast without a rod is enough. The rod stays on after a spell, so it has to be switched off first.
const free=by("Free cast: Feast 3 + Grandmaster's Rod"),FREE={CooldownRounds:0,OncePerCombat:false},l8=by('Free cast: Feast 2 when level 7 is low').Action.AbilityId;
const finish=[...DUEL,his(EQ,MASK),near,her(EQ,SILENCED),her(NE,ARMED),her(NE,ACTIVE),her(NE,PHOENIX),her(NE,RETURNING),herHP('110')],from8=variant(free,'23','Duel, she is nearly dead: Feast 2, free, no rod',null,FREE,[...finish,slots('8','4')]);from8.Action.AbilityId=l8;   // from level 8 if there is one to spare
above(free,toggle('34',"Duel, a small rest of HP: Grandmaster's Rod off",GRANDSWITCH,1,[...DUEL,her(EQ,ARMED),herHP('130'),his(EQ,MASK),his(EQ,GRAND)],[...DUEL,...gone,her(NE,PHOENIX),herHP('110'),his(EQ,MASK),his(EQ,GRAND)]),
 variant(free,'35','Duel, her first life, a small rest of HP: Feast 3, free, no rod',null,FREE,[...DUEL,her(EQ,ARMED),herHP('130'),his(EQ,MASK),his(NE,GRAND),slots('7'),near]),
 from8,variant(free,'18','Duel, she is nearly dead: Feast 3, free, no rod',null,FREE,[...finish,slots('7')]));
// The rule in the game keeps two slots of level 7 for his heal. In her second life her first Storm kills him, healed or not: the Feasts get them all.
free.ConditionGroups.push(group(...DUEL,his(EQ,MASK),slots('7'),near,...gone));

// 9. A standard cast takes 1.5 seconds, and in her second life she walks on while she is silenced: three of four standard Feasts (radius 6 m) came too late, each with a slot of level 7 and a charge of the Grandmaster's Rod.
// Negative Eruption reaches 9 m and takes the slots of level 9, which nobody uses otherwise. Around himself, as in the game's rule, it ended 10 cm in front of her: here it is aimed at the point 1.5 m in front of her. Aimed at herself it would hit her wherever she walks, but Razmir's Mask turns back every spell aimed at its wearer: two standard casts were lost that way in a test.
// It silences everybody in it under Deadly Magic, himself too. So not under Deadly Magic if she is near.
const standard=by("Opening, standard cast: Feast 1 + Grandmaster's Rod"),old9=by("Feast slots used up: Negative Eruption + Grandmaster's Rod"),AT={Target:copy(free.Target),OncePerCombat:false},when=(...w)=>w.map(([a,b])=>between(a,b||'99'));
for(const r of [standard,by("Standard cast: Feast 1 + Grandmaster's Rod")])times(r,[[her(EQ,ARMED)],[her(EQ,ACTIVE)],[her(NE,SILENCED)],[PARTY],[NO_CASTER],...when(['0','1.35'],['2.05','2.35'],['3.34','3.4'],['4.05','4.35'],['4.9']).map(t=>[his(NE,DEADLY),c(SELF,SLOTS,LT,'9','1'),...t])]);
times(old9,[[her(EQ,ARMED)],[her(EQ,ACTIVE)],[her(NE,SILENCED)],[PARTY],[NO_CASTER]]);
const cast=(source,n,name,rod,cooldown,...groups)=>variant(source,n,name,rod,{...AT,CooldownRounds:cooldown},...groups.map(g=>[...DUEL,near,...gone,...g]));
const NINE=slots('9'),SEVEN=slots('7'),EIGHT=slots('8'),NO7=c(SELF,SLOTS,LT,'7','1'),NO8=c(SELF,SLOTS,LT,'8','1'),QUIET=his(NE,DEADLY),LOUD=his(EQ,DEADLY),CLOSE=c(NEAREST,RANGE,LE,'Short'),BEYOND=c(NEAREST,RANGE,GT,'Short');
below(by('Free cast: Feast 2 when level 7 is low'),cast(old9,'19','Duel, Feast slots used up: Negative Eruption at her, free',free.Action.MetamagicRod,0,[QUIET,NINE,his(EQ,MASK),NO7,NO8]));

// 10. The first spell cast after the free one is back is the free one, whatever it is: a standard cast begun too late uses it up, and a Feast with the Grandmaster's Rod (322 damage) is lost for one of 95.
// The free spell comes back with the round of the fight, not of her second life: about 5.5, 11.5 and 17.5 seconds after her return as a rule, 4, 10 and 16 seconds if she lived one spell longer in her first life ("early"). No condition shows which it is, so a rule leaves a mark: it switches off "accept Inspired Rage", which does nothing without a Skald in the party.
below(on,toggle('31','Duel, her second life: the free spell is back early (mark: Inspired Rage off)',SWITCHING,1,[...DUEL,LATE,his(EQ,MASK),...gone,...between('1.35','1.78')]),
 toggle('32','The mark goes away: Inspired Rage on',SWITCHING,0,[ALONE,EARLY,c(ENEMIES,RANGE,LE,'Far','1',LT)],[ALONE,EARLY,c(COMBAT,ROUNDS,LT,'1')]));

// 11. The quick spells. A rule that names the Greater Quicken Rod takes Draven's Hat first (once a day), and it has to switch rods, which waits for the standard action. The hat works together with the Grandmaster's Rod (322 damage instead of 214): it is kept for the first quick Feast of her second life.
// So the quick spells before and after that one come from a Greater Quicken Rod that a rule of its own has switched on: the standard action stays free for a standard cast right after them. The switch finds only the first of his three rods, which has 3 charges.
const mine=[...DUEL,his(NE,MASK),EIGHT],opening=between('1.1','1.22'),FIRST=[...mine,her(EQ,ARMED)],SECOND=[...mine,...gone,near],ready=c(SELF,RESOURCE,GE,ROUNDS_LEFT,'3');
list.unshift(toggle('36','Duel: Greater Quicken Rod on for the next quick spell',QUICKENING,0,[...FIRST,his(NE,QUICKENED),...opening,ready],[...round2,his(NE,QUICKENED),her(EQ,ARMED),EIGHT],[...SECOND,EARLY,his(NE,QUICKENED),...between('2.14','2.4')],[...SECOND,LATE,his(NE,QUICKENED),...between('2.2','2.4')]));
list[0].CooldownRounds=1;   // or it would go on again as soon as the Grandmaster's Rod is switched on for the standard cast
// It stays on after a spell, and Slow would use up its last charge.
list.unshift(toggle('43','Duel, her Last Stand runs: Greater Quicken Rod off, Slow is quick without it',QUICKENING,1,...[healthy,c(COMBAT,ROUNDS,LT,'2.24')].map(x=>[...DUEL,her(EQ,ACTIVE),his(EQ,QUICKENED),x])));
above(swift,toggle('40',"Duel, her second life: Grandmaster's Rod on for the first quick spell, together with Draven's Hat",GRANDSWITCH,0,[...SECOND,his(NE,GRAND),...between('0.9','1.3')]),
 variant(swift,'39','Duel: Feast 2, quick by the rod that is on',null,{},[...FIRST,his(EQ,QUICKENED),near,...opening],[...SECOND,EARLY,his(EQ,QUICKENED),...between('2.14','2.9')],[...SECOND,LATE,his(EQ,QUICKENED),...between('2.2','2.9')]),
// Her first life: if only one free Feast went off at second 6, the quick one takes her last 72 HP and the Phoenix Gift brings her back to 383, more than the free Feast of second 12 takes. A standard Feast in between makes up for it, so her Last Stand begins at second 12 and not at 13.4: one quick spell more for her second life.
 variant(standard,'44','Duel, her first life, after the quick spell: Feast 1, standard, no rod',null,{...AT,CooldownRounds:1},[...DUEL,near,her(EQ,ARMED),her(NE,PHOENIX),his(NE,MASK),his(NE,GRAND),his(EQ,DEADLY),SEVEN,...between('1.18','1.4')]));
times(swift,[[c(COMBAT,ROUNDS,LT,'0.9')],[...opening,ready,his(NE,QUICKENED)],...firstLife,...[between('0','1.6'),[...between('3.24','4.1'),EARLY],[...between('3.34','4.1'),LATE],between('4.57','99')].map(t=>[her(NE,ARMED),her(NE,ACTIVE),...t]),[PARTY]]);
below(swift,cast(old9,'20','Duel, Feast slots used up: Negative Eruption at her, swift',QUICKEN,1,[QUIET,NINE,his(NE,MASK),NO8,...between('4.4','99')]));

// 12. The standard casts of her second life. Six of 20 duels ended in a draw, because his standard action was idle for its first 12 seconds. Now two standard casts go off under Deadly Magic and renew her silence, one after each quick spell, but only if the free spell is not back before they go off.
// Beyond 10 m a Negative Eruption, because he stands outside of it; within 10 m a Feast, which leaves its caster alone. For the second one he stops following her for a moment: if she walks, she is beyond 10 m then, and a Feast would come too late; if she stands with her back to the edge, it hits.
// They stand above the walk to 10 m: a standard cast waits for every walk above it, and that walk lasted until it was too late.
const quiet=[his(NE,MASK),her(EQ,SILENCED)],first=between('0','1.38'),second=[[EARLY,...between('2.14','2.26')],[LATE,...between('2.2','2.5')]],follow=by('Duel, her second life, silenced: stay within 10 m');
above(follow,cast(old9,'27','Duel, her second life, silenced and beyond 10 m: Negative Eruption at her, standard',null,0,...[first,...second].map(t=>[LOUD,NINE,...quiet,BEYOND,...t])),
 cast(standard,'22','Duel, her second life, silenced and within 10 m: Feast 1, standard, no rod',null,0,[LOUD,SEVEN,...quiet,CLOSE,...first]),
 cast(standard,'25',"Duel, her second life, silenced and within 10 m: Feast 1 + Grandmaster's Rod, standard",standard.Action.MetamagicRod,0,...second.map(t=>[LOUD,SEVEN,...quiet,CLOSE,...t])),
// After Deadly Magic only the damage counts. These times leave the free and the quick spells alone.
 cast(old9,'21','Duel, her second life, silenced: Negative Eruption at her, standard',null,0,...when(['1','1.38'],['3.38','3.58'],['3.91','4.31'],['4.9']).map(t=>[LATE,...t]).concat(when(['1','1.38'],['4.1','4.3'],['5.1','5.3']).map(t=>[EARLY,...t])).map(t=>[QUIET,NINE,...quiet,...t])));
times(follow,[[c(COMBAT,ROUNDS,LT,'2.1')],[EARLY,c(COMBAT,ROUNDS,GE,'2.3')],[LATE,c(COMBAT,ROUNDS,GE,'2.52')]]);
fs.writeFileSync(process.argv[3],JSON.stringify(j,null,2));console.log(log.join('\n'));
