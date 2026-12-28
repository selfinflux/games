// node make-caster-rules.js <rules-swarm5.json> <bodies.json> <out.json>
// One rule set for a Swarm of six casters against every opponent.
// bodies.json: [{"id":"<unit id>","main":true,"mask":true,"rods":"gq","heal":true}, ...]; rods: g = Grandmaster's Rod, q = Greater Quicken Metamagic Rod; heal: a living body that drinks Potions of Heal; reach: his Explosive Runes are Reach spells (see below); ray: he took Close to the Heavens at mythic rank 1; mass, below, walk: see below
//   Horrid Wilting (unholy, Fortitude for half, no Evasion, radius 40 feet) is the main spell, Explosive Runes (force, no save, no spell resistance, radius 10 feet) the second one. Slots: see W, R and Q below.
//   Undead and constructs feel no Horrid Wilting, and an Inquisitor of level 11 (Stalwart) takes no damage from it when he saves: Explosive Runes first against them.
//   Everybody aims at the main character: the main body of a Swarm first, then its clones, never an animal. The clones are pets for the game and for Wrath Tactics (UnitPartPet), so "not a pet" leaves them out.
//   A dead clone is a companion in the party too: whoever has a standard action left reads a Scroll of Resurrection for him, after the main body. He is back with full HP.
//   The wearer of Razmir's Mask is the exception: the mask turns the scroll back, so nobody reads one for him (seen on 2026-12-28: five bodies wasted 50 seconds on it).
//   Whoever is raised stands up 2 m beside the reader, and the next Storm of Justice hits both. A rule cannot walk them apart: "away from him" led the main body straight to the Angel (tried on 2026-12-28).
//   In a fight by hand one click to the side does it.
//   Explosive Runes reach only 30 feet: from the circle of 14.5 m everybody would first walk closer, and closer to his neighbors too. The Reach versions (one level higher, 40 feet) keep the circle.
//   In his Last Stand an enemy stays at 1 HP whatever hits him. So nobody spends spells on him then, except from a level that has plenty left; when he heals himself, everything without a rod goes on.
//   A singer (Song of Defiance) does not die below 0 HP before a lawful weapon hits him: everybody drinks a Potion of Align Weapon (Lawful), a move action that no spell needs, and strikes him with the staff.
//   Rift of Ruin (no spell resistance): whoever fails the Reflex save falls in and can neither act nor heal himself until he climbs out. Cast on an enemy in his Last Stand at 1 HP it ends the fight.
//   Wings save from it, and only one pit at a time counts. So the two bodies with the best DC (field "pit" in bodies.json) keep 2 for the main character of the enemy, if his Reflex save is weak.
//   Close to the Heavens (12 rays a day at mythic rank 10, 24d6 holy, a ranged touch attack, no spell) comes before the weak runes, against a Swarm after them: half of all ranged attacks miss a Swarm.
//   Magic Nullification does not stop the rays. Without them everybody stood idle for the last 20 seconds against Fan Swarm Five (seen on 2026-12-28), because the runes in the level 9 slots were counted as spells left.
//   Scroll of Heal, Mass (field "mass": from how many hurt bodies within 10 m on, the reader included): 170 HP for everybody within 30 feet. Late in a fight against another Swarm that is worth more than one more spell.
//   The main body stays where he is, except against Magic Nullification (field "walk"): from the end of the half circle his Horrid Wilting around himself would reach one enemy.
//   Sunburst (field "sun", from the slots of Horrid Wilting; Reflex for half, radius 50 feet, 1d6 a caster level on undead) against a Lich: every body casts it around himself. So it gets through Magic Nullification too,
//   and it hurts an incorporeal one in full, whom Swarm Feast does not touch.
//   When all this is gone, the weapon in the hand is what is left.
//   Wrath Tactics casts without a rod, as a standard action, when the rod of a rule is empty. So the standard casts with the Grandmaster's Rod stand before the swift ones with the Greater Quicken Rod.
//   Magic Nullification stops every spell, Explosive Runes too, unless it is cast with the Grandmaster's Rod (seen on 2026-12-28: 9 of 9 runes without the rod did nothing).
//   It does not count against a spell whose main target is its own caster (UnitPartSpellResistance.IsImmune): against its wearer everybody casts Horrid Wilting around himself within 10 m, and no runes.
const fs=require('fs'),crypto=require('crypto');const [,,five,bodies,out]=process.argv;
const cfg=JSON.parse(fs.readFileSync(five,'utf8').replace(/^\ufeff/,'')),B=JSON.parse(fs.readFileSync(bodies,'utf8').replace(/^\ufeff/,'')),old=Object.values(cfg.CharacterRules);
const like=n=>{for(const r of old)for(const x of r)if(x.Name===n)return x;throw new Error('no rule '+n)};
const id=(a,b)=>crypto.createHash('md5').update(a+b).digest('hex').replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5');
const LS='f419534f15255be49a4f0117bc727cad',MASK='40d4548a8b1f42ba92f70fcc1c50b491',NULLIFIED='0106ce9e9e79dd447b638d1c0afdb62b',HEAL='5da172c4c89f9eb4cbb614f3a67357d3',MASS='867524328b54f25488d371214eea0d90',GM=3,GQ=4,RAY='f86857af1c584e248b9284654f31d39c';
const SONG='12cd0990f0895a946916a2ea5067e92e',LAW='859b9e68620893545a235eceb439b7be',LAWFUL='57e74017b222b274790c5fa162855035',MAIN='ffc8281f41784aff93465d796a95a99e',FEAST='9ceda15737ea8654e853f8d1c52f1043',EXISTS=['','d34bc72ecb984628ba8df9fb994eeef4','126b4d07fefe496d9df612cd9f4fd75c','960b4715556643fea8d42093cce52136','7924b236f64b4d8eb317fb99a5cd71fc'] /* "Swarm Clone n exists": clone n carries those of all clones before him */,RAISE='80a1a388ee938aa4e90d427ce9a7a3e9'; // MAIN: "Swarm Clone 5 exists", a buff that only the main body has
// [spell, slot level, metamagic]: 1 Empower, 2 Maximize, 4 Quicken, 64 Completely Normal, 256 Selective, 512 Bolstered, 2048 Intensified
const wilt='08323922485f7e246acb3d2276515526',rune='ff652882623d43f184eb6abef741e20e',pit='dd3dacafcf40a0145a5824c838e2698d',sun='e96424f70ff884947b06f41a765b7658';
const W9=[wilt,9,2881],W8=[wilt,8,833],W7=[wilt,7,832],R5=[rune,5,835],R4=[rune,4,769],R3=[rune,3,833],Q8=[rune,8,839],Q6=[rune,6,837],P9=[pit,9,192];                // 128 Persistent
const c=(Subject,Property,Operator,Value,Value2='')=>({Subject,Property,Operator,CountOperator:4,Value,Value2});
const act=(AbilityId,MetamagicRod=null,x={})=>({Type:0,AbilityId,FallbackAbilityIds:[],HealMode:0,HealSources:7,HealEnergy:0,Sources:1,SplashMode:0,ToggleMode:0,MetamagicRod,Reservoir:0,WeaponSetIndex:0,MoveWithin:0,...x});
const POINT=21,SELF=0,FOUND=17,E=21,has=(l,n=1)=>c(0,4,4,String(l),String(n)),gone=l=>c(0,4,0,String(l),'1'),mask=c(0,2,2,MASK),noMask=c(0,2,3,MASK),within=r=>c(E,18,5,r),beyond=r=>c(E,18,1,r),person=c(E,26,2,'false'),clone=c(E,2,2,FEAST),each=groups=>[...groups.map(g=>[...g,person]),...groups.map(g=>[...g,clone])];
// kinds of enemies, each a list of groups
// A rule sees a class but not its level: whoever took 2 Inquisitor levels for the initiative is a Fighter too in every build here, and he has no Stalwart.
const alive=[c(E,7,3,'Undead'),c(E,7,3,'Construct')],open=c(E,2,3,NULLIFIED),shut=c(E,2,2,NULLIFIED),is=n=>c(E,17,2,'class:'+n),no=n=>c(E,17,3,'class:'+n);
const FLESH=[[...alive,open,no('Inquisitor')],[...alive,open,is('Inquisitor'),is('Fighter')]],STALWART=[[...alive,open,is('Inquisitor'),no('Fighter')]],UNDEAD=[[c(E,7,2,'Undead')],[c(E,7,2,'Construct')]],HARD=[...STALWART,...UNDEAD.map(u=>[...u,open])],ALL=[[open]];
const up=[c(E,2,3,LS)],healed=[c(E,2,2,LS),c(E,0,1,'2')],empty=[c(E,2,2,LS),c(E,0,5,'2')];       // on his feet; in Last Stand but healed again; in Last Stand with 1 HP
const aim=groups=>[...groups.map(g=>[...g,c(E,2,2,MAIN)]),...each(groups)];         // the groups are tried in this order
const rules={},on={};
const masked=B.findIndex(b=>b.mask);if(masked===0||masked>4)throw new Error('the mask belongs on clone 1 to 4');   // B[0] is the main body, B[n] clone n
const raisable=masked<0?[[]]:[[c(1,2,2,EXISTS[masked])],...(masked>1?[[c(1,2,3,EXISTS[masked-1])]]:[])];          // the clones after the wearer of the mask, and those before him
for(const b of B){const K=b.reach?{flesh:[W9,W8,[rune,6,867]],wilt:[W9,W8],strong:[[rune,6,867]],low:[[rune,5,866],[rune,4,865],[rune,3,864]],rod:[[rune,4,865],[rune,3,864]],quick:[[rune,9,871],[rune,7,869]]}   // 32 Reach
  :{flesh:[W9,R5,W8,W7],wilt:[W9,W8,W7],strong:[R5],low:[R4,R3],rod:[R4,R3],quick:[Q8,Q6]};
 const r=[],g=b.rods.includes('g'),q=b.rods.includes('q'),nameOf={[wilt]:'Horrid Wilting',[rune]:'Explosive Runes',[sun]:'Sunburst'};
 const rule=(Name,groups,Action,Type)=>{if(r.some(x=>x.Name===Name))throw new Error('twice: '+Name);r.push({Id:id(b.id,Name),Name,Enabled:true,CooldownRounds:0,OncePerCombat:false,ConditionGroups:groups.map(Conditions=>({Conditions})),Action,Target:{Type,Filter:''},PresetId:null,PackId:null,Uninterruptible:false})};
 const copy=n=>r.push({...JSON.parse(JSON.stringify(like(n))),Id:id(b.id,n)});
 if(!b.main)copy('Main body dead: Scroll of Resurrection');
 rule('A clone is dead: Scroll of Resurrection',raisable.map(x=>[c(1,0,5,'0'),c(1,26,2,'true'),c(1,17,2,'class:'+(b.class||'Wizard')),...x,c(1,37,3,RAISE)]),act(RAISE,null,{Sources:2}),25);
 copy('Swarm Feast on');
 rule('The singer is below 0 HP: strike him with a lawful weapon',[[c(0,2,2,LAWFUL),person,c(E,2,2,SONG),...up,c(E,33,0,'20')]],act('',null,{Type:4,Sources:7}),FOUND);
 rule('Against a singer: Potion of Align Weapon (Lawful)',[[c(5,14,2,'true'),c(0,2,3,LAWFUL),person,c(E,2,2,SONG),c(E,0,0,'60')]],act(LAW,null,{Sources:4}),SELF);
 if(b.heal)rule('Potion of Heal below '+(b.main?60:40)+'%',[[c(5,14,2,'true'),c(0,0,0,b.main?'60':'40'),c(0,2,3,LS)]],act(HEAL,null,{Sources:4}),SELF);
 if(b.mass){const near=(p,o,v)=>c(2,p,o,v,String(b.mass));rule(b.mass+' friends within 10 m are below '+(b.below||65)+'%: Scroll of Heal, Mass',[[c(5,14,2,'true'),near(0,0,String(b.below||65)),near(9,2,'false'),near(18,5,'Short')]],act(MASS,null,{Sources:2}),SELF)}
 const rodName=rod=>rod===GM?" + Grandmaster's Rod":rod===GQ?' + Greater Quicken Rod':'';
 // a list of spells, best first, against one kind of enemy
 const cast=(name,own,list,kind,rod=null,spare=0,note='')=>{for(const [s,l,m] of list){const reach=within(s===wilt?'Far':'Medium'),base=kind.map(k=>[own,has(l),reach,...k]);
   rule(name+nameOf[s]+' '+l+rodName(rod)+note,aim([...base.map(x=>[...x,...up]),...(rod?[]:base.map(x=>[...x,...healed])),...(spare?kind.map(k=>[own,has(l,spare),reach,...k,...empty]):[])]),act(s+'@L'+l+'#'+m,rod),POINT)}};
 const around=(name,own,rod)=>{for(const [s,l,m] of K.wilt){const x=[own,has(l),within('Short'),shut,...alive];
   rule(name+nameOf[s]+' '+l+rodName(rod)+' around himself, against Magic Nullification',each(rod?[[...x,...up]]:[[...x,...up],[...x,...healed]]),act(s+'@L'+l+'#'+m,rod),SELF)}};
 const burn=(name,own,rod)=>{if(b.sun)for(const [s,l,m] of [[sun,9,2881],[sun,8,833]]){const x=UNDEAD.map(u=>[own,has(l),within('Medium'),...u]);
   rule(name+nameOf[s]+' '+l+rodName(rod)+' around himself, against undead',each([...x.map(y=>[...y,...up]),...(rod?[]:x.map(y=>[...y,...healed]))]),act(s+'@L'+l+'#'+m,rod),SELF)}};
 const far=(name,own)=>{for(const [s,l,m] of K.wilt)rule(name+nameOf[s]+' '+l+rodName(GM)+', against Magic Nullification from afar',aim([[own,has(l),within('Far'),beyond('Short'),...alive,shut,...up]]),act(s+'@L'+l+'#'+m,GM),POINT)};
 // Razmir's Mask turns every ray back on its caster (about 85 damage). Its buff shows while the free spell of the round is unused, so on a spellcaster hardly ever: therefore no ray at a spellcaster who is no Swarm
 const bare=[c(E,2,3,MASK),c(E,17,3,'group:spellcaster')];
 const ray=(name,own,groups)=>{if(b.ray)rule(name+'Close to the Heavens',aim(groups.flatMap(x=>[up,healed].flatMap(s=>[[own,...bare,...x,...s],...(x.some(k=>k.Value===FEAST)?[]:[[own,c(E,2,3,MASK),c(E,2,2,FEAST),...x,...s]])]))),act(RAY,null,{Type:1,Sources:7}),FOUND)};
 const plain=(name,own,spare)=>{cast(name,own,K.flesh,FLESH);burn(name,own,null);around(name,own,null);cast(name,own,K.strong,HARD,null,spare,', no save');cast(name,own,K.low,ALL,null,spare);if(own===noMask)ray(name,own,[[c(E,2,3,FEAST),within('Medium')]]);cast(name,own,K.wilt,STALWART,null,0,', nothing else is left')};
 const strong=(name,own)=>{cast(name,own,K.wilt,FLESH,GM);burn(name,own,GM);around(name,own,GM);far(name,own);cast(name,own,K.rod,[...STALWART,...UNDEAD],GM)};
 if(b.pit){const sink=[has(9),within('Long'),person,c(E,2,2,LS),c(E,0,5,'2'),c(E,11,0,'45'),c(E,40,2,'false')],spell=P9[0]+'@L'+P9[1]+'#'+P9[2];
  if(b.mask)rule('Free: Rift of Ruin under an enemy in his Last Stand',[[mask,...sink]],act(spell),POINT);
  rule('Standard: Rift of Ruin under an enemy in his Last Stand',[[noMask,...sink]],act(spell),POINT);
  if(q)rule('Swift: Rift of Ruin + Greater Quicken Rod under an enemy in his Last Stand',[[noMask,...sink]],act(spell,GQ),POINT)}
 if(b.mask){if(g)strong('Free: ',mask);plain('Free: ',mask,0)}
 if(g)strong('Standard: ',noMask);
 if(q){cast('Swift: ',noMask,K.flesh,FLESH,GQ);burn('Swift: ',noMask,GQ);around('Swift: ',noMask,GQ);cast('Swift: ',noMask,[...K.strong,...K.low],HARD,GQ,0,', no save')}
 cast('Swift: ',noMask,K.quick,ALL);
 plain('Standard: ',noMask,4);
 if(!b.main||b.walk)rule('Magic Nullification: up to 10 m, for a Horrid Wilting around himself',each(K.wilt.map(([,l])=>[beyond('Short'),shut,has(l),...alive])),act('',null,{Type:9,MoveWithin:2}),FOUND);
 rule('Out of reach of the runes: up to 20 m',each([...[...STALWART,...UNDEAD].map(u=>[beyond('Medium'),...u]),[beyond('Medium'),gone(9),gone(8),gone(7)]]),act('',null,{Type:9,MoveWithin:3}),FOUND);
 ray('No spells left: ',noMask,[[within('Far')]]);
 rule('No spells left: attack with the weapon',aim([...[up,healed].map(s=>[c(0,5,0,'2','1'),within('Far'),...s]),...UNDEAD.flatMap(u=>[up,healed].map(s=>[gone(5),gone(4),gone(3),within('Far'),...u,...s])),...[up,healed].map(s=>[...K.wilt.map(([,l])=>gone(l)),shut,within('Far'),...s]),...UNDEAD.flatMap(u=>[up,healed].map(s=>[...(b.sun?K.wilt.map(([,l])=>gone(l)):[]),shut,within('Far'),c(5,8,4,'8'),...u,...s]))]),act('',null,{Type:4,Sources:7}),FOUND);
 rules[b.id]=r;on[b.id]=true}
fs.writeFileSync(out,JSON.stringify({...cfg,GlobalRules:[],CharacterRules:rules,TacticsEnabled:on,RecentBuffGuids:[]},null,2));console.log(Object.values(rules).map(r=>r.length).join(' '));
