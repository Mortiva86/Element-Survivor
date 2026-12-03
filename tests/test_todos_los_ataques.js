const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:600}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(800);
const ids=['fuego','agua','tierra','viento','rayo','sangre','oscuridad','luz','espacio','tiempo','cristal','naturaleza','vida','muerte'];
const res=[];
for(const id of ids){for(const f of [1,2,3]){
 const r=await p.evaluate(([id,f])=>{const out={id,f,bad:[]};try{ES.start('fuego',1,{});ES.P.hp=1e9;ES.P.mhp=1e9;ES.give(id);ES.setForm(id,f);const pe=ES.getEl(id);pe.form=f;
  const E=ES.EL[id];out.n=E.n;out.len=E.atk.length;
  pe.own=E.atk.map(()=>true);pe.lvl=4;
  for(let i=0;i<E.atk.length;i++)pe.cds[i]=0;
  for(let t=0;t<120;t++){ES.step(.05);if(ES.scene!=='play'){ES.G.pendingPicks=[];ES.G.pendingLevels=0;ES.nextPending()}}
  for(let i=0;i<E.atk.length;i++){const a=E.atk[i];if(!a||!a.n||!a.d||!(a.cd>0))out.bad.push(i+':'+(a&&a.n));}
 }catch(e){out.bad.push('EXC '+e.message)}return out},[id,f]);res.push(r)}}
console.log(res.filter(r=>r.bad.length).map(r=>JSON.stringify(r)).join('\n')||'ALL OK');
console.log(res.slice(0,4).map(r=>r.id+r.f+':'+r.n+'/'+r.len).join(' '));
console.log('errs',errs.slice(0,5));await b.close()})()
