// node add-lich-fallback.js <rules-lich-group.json> <rules in> <rules out>
// Fan Lich in a long fight: when levels 7 and 8 are used up he goes on with Explosive Runes (levels 4 and 3), and when nothing is left he attacks with his weapon, instead of standing still.
// The rules come from the set against several bodies (make-lich-group-rules.js) and go to the end of his list, so they change nothing before that.
const fs=require('fs'),crypto=require('crypto');const [,,group,from,to]=process.argv;const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\ufeff/,''));
const src=read(group),cfg=read(from);const lich=Object.entries(src.CharacterRules).find(([,r])=>r.some(x=>/^Feasts used up/.test(x.Name)));if(!lich)throw new Error('no Lich in '+group);
const [id,rules]=lich,own=cfg.CharacterRules[id];if(!own)throw new Error('no Lich in '+from);
// Some files write the names of the enums and others their numbers; Wrath Tactics reads both, also mixed.
const add=rules.filter(r=>/Explosive Runes|up to 20 m for the runes|^No spells left/.test(r.Name)).map(r=>{const x=JSON.parse(JSON.stringify(r));x.Name=x.Name.replace('Feasts used up','Levels 7 and 8 used up');x.Id=crypto.createHash('md5').update(id+x.Name+'fallback').digest('hex').replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5');return x}).filter(x=>!own.some(r=>r.Name===x.Name));
const at=own.findIndex(r=>/^After combat/.test(r.Name));own.splice(at<0?own.length:at,0,...add);fs.writeFileSync(to,JSON.stringify(cfg,null,2));console.log(add.length+' rules added: '+add.map(r=>r.Name).join('; '));
