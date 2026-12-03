// Une los archivos de src/js en un único HTML jugable: dist/elements-survivor.html
// Uso: node build.js        (no necesita instalar nada)
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'src');
const w=JSON.parse(fs.readFileSync(path.join(dir,'wrapper.json'),'utf8'));
const files=fs.readdirSync(path.join(dir,'js')).filter(f=>f.endsWith('.js')).sort();
const body=files.map(f=>fs.readFileSync(path.join(dir,'js',f),'utf8')).join('');
const tpl=fs.readFileSync(path.join(dir,'index.template.html'),'utf8');
const out=tpl.replace('<!--JUEGO-->',()=>w.pre+body+w.suf);
fs.mkdirSync(path.join(__dirname,'dist'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'dist','elements-survivor.html'),out);
fs.mkdirSync(path.join(__dirname,'docs'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'docs','index.html'),out); // para GitHub Pages
console.log('OK: dist/elements-survivor.html y docs/index.html ('+Math.round(out.length/1024)+' KB, '+files.length+' archivos)');
