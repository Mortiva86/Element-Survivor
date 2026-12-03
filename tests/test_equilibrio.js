const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:600}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(800);
const ids=['fuego','agua','tierra','viento','rayo','sangre','oscuridad','luz','espacio','tiempo','cristal','naturaleza','vida','muerte'];
const out=[];
for(const id of ids){const r=await p.evaluate((id)=>{ES.start(id,1,{});ES.P.hp=1e9;ES.P.mhp=1e9;const pe=ES.getEl(id);pe.own=[true,true,true,false];pe.cds=[0,0,0,0];ES.P.els.filter(x=>x.id!==id).forEach(x=>{x.own=[false,false,false,false]});
 for(let t=0;t<1200;t++){ES.step(.05);if(ES.scene!=='play'){ES.G.pendingPicks=[];ES.G.pendingLevels=0;ES.G.pendingRelics=0;ES.G.newEl=0;ES.nextPending()}}
 return ES.G.kills},id);out.push(id+':'+r)}
console.log(out.join(' '));console.log(errs.slice(0,3));await b.close()})()
