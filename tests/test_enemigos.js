const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:600}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(800);
const r=await p.evaluate(()=>{ES.start('fuego',1,{});ES.P.hp=1e9;ES.P.mhp=1e9;ES.G.time=420;ES.G.danger=9;
 const seen={};let maxShots=0,dashSeen=0;
 for(let t=0;t<1400;t++){ES.step(.05);if(ES.scene!=='play'){ES.G.pendingPicks=[];ES.G.pendingLevels=0;ES.G.newEl=0;ES.nextPending&&ES.nextPending()}
  for(const e of ES.enemies){seen[e.type]=(seen[e.type]||0)+1;if(e.ph===2)dashSeen++}}
 return{seen,dashSeen,kills:ES.G.kills}});
console.log(JSON.stringify(r),errs.slice(0,3));
await p.evaluate(()=>{ES.start('fuego',1,{});ES.P.hp=1e9;ES.P.mhp=1e9;ES.G.time=420;ES.G.danger=9;for(let t=0;t<200;t++)ES.step(.05)});
await p.screenshot({path:'enemies.png'});await b.close()})()
