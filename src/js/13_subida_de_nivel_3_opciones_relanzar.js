/* =====================================================================
   14. SUBIDA DE NIVEL (3 opciones + relanzar)
   ===================================================================== */
let lvOpts=[];
const TIERN=['básico','medio','grande','ulti'];
const attacksLeft=pe=>[0,1,2,3].some(i=>!pe.own[i]);
function recipeBoost(id){const own=P.els.map(p=>p.id).concat(id);return REC.some(r=>recOf(r).includes(id)&&recOf(r).every(x=>own.includes(x)))}
function genOptions(){const pool=[];
 P.els.forEach(pe=>{if(pe.lvl<MAXLVL)pool.push({type:'up',id:pe.id,w:3});else if(canEvo(pe))pool.push({type:'evo',id:pe.id,w:3.5})});
 P.els.forEach(pe=>{const E=EL[pe.id];if(!E.base&&[0,1,2,3].some(i=>!pe.own[i]&&E.atk[i]&&(i<3||pe.lvl>=MAXLVL))&&!G.pendingPicks.some(k=>k.id===pe.id))pool.push({type:'unl',id:pe.id,w:5})});
 PASIVAS.forEach(p=>{if((P.pas[p.id]||0)<p.max)pool.push({type:'pas',id:p.id,w:2})});
 pool.push({type:'heal',id:'heal',w:.7});
 const out=[];while(out.length<3&&pool.length){const tot=pool.reduce((s,o)=>s+o.w,0);let r=Math.random()*tot,i=0;for(;i<pool.length;i++){r-=pool[i].w;if(r<=0)break}
  out.push(pool.splice(Math.min(i,pool.length-1),1)[0])}
 return out}
function pickOffers(pe){const un=[0,1,2].filter(i=>!pe.own[i]).sort(()=>Math.random()-.5),legOk=!pe.own[3],lc=pe.lvl>=MAXLVL?.2:.12,out=[];
 if(un.length){out.push(un[0]);if(un.length>1)out.push(legOk&&Math.random()<lc?3:un[1]);else if(legOk&&Math.random()<lc)out.push(3)}
 else if(legOk&&Math.random()<.5)out.push(3);
 if(!out.length)return[{type:'pick',id:pe.id,idx:-1}];
 return out.map(idx=>({type:'pick',id:pe.id,idx}))}
function fusHint(id){const own=P.els.map(p=>p.id),r=[];for(const x of REC){const ing=recOf(x);if(ing.includes(id)&&ing.filter(i=>i!==id).every(i=>own.includes(i)))r.push(EL[recRes(x)].n)}return r.length?` ¡Fusión posible con lo que ya llevas: ${r.join(', ')}!`:' (Sin receta directa con tus elementos; aun así podrás fusionarlo y crear un elemento nuevo.)'}
function optInfo(o){
 if(o.type==='evo'){const e=EL[o.id],pe=getEl(o.id),nf=e.forms[(pe.form||1)-1];return{tag:'¡EVOLUCIÓN!',title:`${e.n} → ${nf.n}`,txt:`${nf.txt} Tus ataques se reinician: conservas 1 ataque nuevo y debes conseguir el resto.`,img:iconURL(o.id,56),col:nf.c2}}
 if(o.type==='unl'){const e=EL[o.id];return{tag:'Fusión · ataque nuevo',title:`Desbloquear ataque de ${e.n}`,txt:'Aprendes un ataque más de esta fusión (eliges entre varios). Los ataques de fusión son distintos y más potentes que los normales.',img:iconURL(o.id,56),col:e.c}}
 if(o.type==='up'){const e=EL[o.id],pe=getEl(o.id),nl=pe.lvl+1;return{tag:`${e.n} · nivel ${nl}`,title:`Despertar de ${e.n}`,txt:`Sube a nivel ${nl}: +12% de daño y ${attacksLeft(pe)?'aprendes un ataque nuevo (eliges entre varios)':'ganas maestría'}.`,img:iconURL(o.id,56),col:e.c}}
 if(o.type==='pick'){const e=EL[o.id];if(o.idx<0)return{tag:`${e.n} · maestría`,title:`Maestría de ${e.n}`,txt:'Ya conoces sus ataques normales. +15% de daño a este elemento.',img:iconURL(o.id,56),col:e.c};
  const a=getAtk(o.id,o.idx),leg=o.idx===3;return{tag:leg?'★ LEGENDARIO ★':`${e.n} · ataque normal`,title:a.n,txt:leg?`${a.d} Es muy fuerte, pero tarda mucho en recargarse.`:a.d,img:iconURL(o.id,56),col:leg?'#ffd24a':e.c}}
 if(o.type==='new'){const e=EL[o.id],lock=!save.unlocked.includes(o.id),a=getAtk(o.id,o.idx);return{tag:'Nuevo elemento',title:`${e.n}: ${a.n}`,txt:`${e.txt} Empiezas con: ${a.d}${lock?' Solo para esta partida.':''}${fusHint(o.id)}`,img:iconURL(o.id,56),col:e.c}}
 if(o.type==='fuse'&&o.kind==='slot')return{tag:'5 fragmentos',title:'Slot de elemento extra',txt:'Gasta 5 fragmentos para llevar un 5º elemento a la vez.',img:runeURL(77,'#ffd24a'),col:'#ffd24a'};
 if(o.type==='fuse'&&o.kind==='asc'){const e=EL[o.id];return{tag:'Ascensión',title:'Ascender: '+e.n,txt:'No tienes la pareja de fusiones adecuada: el Corazón sube este elemento 2 niveles y le da su ataque legendario.',img:iconURL(o.id,56),col:e.c}}
 if(o.type==='fuse'){const e=EL[o.rid];return{tag:o.kind==='sup'?'Fusión suprema':'Fusión',title:e.n,txt:`${o.ing.map(i=>EL[i].n).join(' + ')}. ${o.kind==='sup'?'Un elemento legendario totalmente nuevo, con 4 ataques propios.':e.txt} La fusión nace con 1 ataque y +1 nivel; el resto de sus ataques (distintos y más potentes que los normales) los desbloqueas al subir de nivel o con «Desbloquear ataque». +60% de daño, recarga un 15% más rápida y libera un slot.`,img:iconURL(o.rid,56),col:e.c}}
 if(o.type==='relic'){const r=RELICS.find(x=>x.id===o.id);return{tag:'Reliquia',title:r.n,txt:r.d,img:runeURL(r.seed,'#ffd24a'),col:'#ffd24a'}}
 if(o.type==='pas'){const p=PASIVAS.find(x=>x.id===o.id);return{tag:'Mejora pasiva',title:`${p.n} (${(P.pas[p.id]||0)+1}/${p.max})`,txt:p.d,img:runeURL(p.seed,'#c9a24a'),col:'#c9a24a'}}
 return{tag:'Ofrenda',title:'Cáliz de sangre',txt:'Recuperas la mitad de tu vida.',img:runeURL(99,'#ff6a7a'),col:'#ff6a7a'}}
function applyOption(o){
 if(o.type==='unl'){G.pendingPicks.push({id:o.id})}
 else if(o.type==='up'){elLevelUp(getEl(o.id),true)}
 else if(o.type==='evo'){evolve(getEl(o.id))}
 else if(o.type==='pick'){const pe=getEl(o.id);if(pe){if(o.idx>=0){pe.own[o.idx]=true;pe.cds[o.idx]=.3;banner(`${EL[o.id].n}: ${getAtk(o.id,o.idx).n}`,o.idx===3?'#ffd24a':EL[o.id].c)}else pe.mast=(pe.mast||0)+1}}
 else if(o.type==='new'){setForm(o.id,1);const pe=newPEl(o.id,1);pe.own[o.idx]=true;P.els.push(pe);if(!save.seen.includes(o.id)){save.seen.push(o.id);saveSave()}banner(`Nuevo elemento: ${EL[o.id].n}`,EL[o.id].c)}
 else if(o.type==='fuse')applyFuse(o);
 else if(o.type==='pas'){P.pas[o.id]=(P.pas[o.id]||0)+1;
  switch(o.id){case 'vida':P.mhp+=20;P.hp=Math.min(P.mhp,P.hp+20);break;case 'vel':P.sp*=1.08;break;case 'iman':P.pick*=1.25;break;case 'poder':P.dmgM+=.1;break;case 'conc':P.cdM*=.93;break;
   case 'area':P.areaM+=.1;break;case 'regen':P.regen+=.6;break;case 'armor':P.armor+=1;break;case 'sabio':P.xpM+=.12;break;case 'eco':P.extra+=1;break}}
 else if(o.type==='relic')gainRelic(o.id);
 else{P.hp=Math.min(P.mhp,P.hp+P.mhp*.5)}}
function renderLevel(){const box=$('lvCards');box.innerHTML='';const t0=lvOpts[0]&&lvOpts[0].type,isPick=t0==='pick',isRel=t0==='relic',isFuse=t0==='fuse',isNew=t0==='new';
 lvOpts.forEach((o,i)=>{const f=optInfo(o);const b=document.createElement('button');b.className='lcard';b.style.setProperty('--c',f.col);b.dataset.i=i;
  b.innerHTML=`<kbd>${i+1}</kbd><img alt="" src="${f.img}"><span class="tag">${f.tag}</span><b>${f.title}</b><p>${f.txt}</p>`;box.appendChild(b)});
 $('lvTitle').textContent=isNew?'Un nuevo elemento despierta: elige uno':isRel?'Elige una reliquia':isFuse?((lvOpts[0].kind==='sup'||lvOpts[0].kind==='asc')?'Corazón supremo: elige la fusión suprema':'Fragmento de fusión: elige una fusión'):isPick?(lvOpts[0].idx<0?`Maestría de ${EL[lvOpts[0].id].n}`:`Tu ${EL[lvOpts[0].id].n} despierta: elige un ataque`):`¡Subes al nivel ${P.lvl-G.pendingLevels+1}!`;
 $('btnReroll').hidden=isPick||isRel||isNew;$('btnReroll').textContent=isFuse?'Guardar para después':`Relanzar (${P.rerolls})`;$('btnReroll').disabled=isFuse?false:P.rerolls<=0}
function openLevelUp(){scene='levelup';lvOpts=genOptions();renderLevel();showPanel('pLevel');sfx('level');$('hud').hidden=true;$('btnUlt').hidden=true}
function openPick(){const pk=G.pendingPicks[0],pe=getEl(pk.id);if(!pe){G.pendingPicks.shift();return}scene='levelup';lvOpts=pickOffers(pe);renderLevel();showPanel('pLevel');sfx('level');$('hud').hidden=true;$('btnUlt').hidden=true}
/* ===== CARGA INICIAL (personaje, mapa, modo y tienda) ===== */
function applyLoadout(CH,MAP,MODE){
 P.char=CH.id;P.elBonus={};P.crit=0;P.killHeal=0;P.revive=0;P.relics=[];P.coinM=1;P.fuseBonus=0;
 const sh=save.shop;P.mhp+=10*(sh.vida||0);P.dmgM+=.04*(sh.fuerza||0);P.sp*=1+.03*(sh.vel||0);P.pick*=1+.1*(sh.iman||0);P.xpM+=.05*(sh.sabio||0);
 P.regen+=.15*(sh.regen||0);P.rerolls+=(sh.relanz||0);P.armor+=(sh.armor||0);P.coinM+=.1*(sh.suerte||0);
 CH.apply();MAP.bonus.forEach(e=>P.elBonus[e]=(P.elBonus[e]||0)+.2);if(MODE.xp)P.xpM*=MODE.xp;P.hp=P.mhp;
 banner(`${MAP.n}${MAP.bonus.length?': +20% de daño de '+MAP.bonus.map(e=>EL[e].n).join(' y '):''}`,'#c9a24a')}
function ambient(dt){if(Math.random()>dt*30*(save.opt.fx?1:.4))return;const a=G.map.amb,x=cam.x+rnd(0,W),y=cam.y+rnd(0,H);
 switch(a){
  case 'brasas':addPart(x,cam.y+H+10,rnd(-15,15),rnd(-160,-80),2.4,2.2,'#ff7a33');break;
  case 'nieve':addPart(x,cam.y-10,rnd(-30,30),rnd(80,150),2.4,2,'#dff4ff');break;
  case 'hojas':addPart(x,cam.y-10,rnd(40,100),rnd(60,120),2.4,2.4,'#7bd150');break;
  case 'arena':addPart(cam.x-10,y,rnd(300,420),rnd(-20,20),2,1.8,'#e2c47c');break;
  case 'lluvia':addPart(x,cam.y-10,rnd(-40,-10),rnd(500,700),1,1.5,'#6ad0ff');break;
  case 'luciernagas':if(Math.random()<.5)addPart(x,y,rnd(-14,14),rnd(-14,14),3.4,2.4,Math.random()<.7?'#d8ff7a':'#7affd0');break;
  default:addPart(x,y,rnd(-12,12),rnd(-40,-10),2.2,2,'#a064ff')}}
const relImg={};
function relicImg(r){let im=relImg[r.id];if(!im){im=new Image();im.src=runeURL(r.seed,'#ffd24a');relImg[r.id]=im}return im}
function relicPool(){return RELICS.filter(r=>!P.relics.includes(r.id))}
function gainRelic(id){const r=RELICS.find(x=>x.id===id);P.relics.push(id);if(!save.relics.includes(id)){save.relics.push(id);saveSave()}
 switch(id){case 'ojo':P.crit+=.12;break;case 'fenix':P.revive++;break;case 'reloj':P.cdM*=.88;break;case 'cuenco':P.killHeal+=.5;break;case 'hierro':P.armor+=2;break;
  case 'grimorio':P.rerolls++;P.xpM+=.15;break;case 'gema':P.dmgM+=.15;break;case 'botas':P.sp*=1.15;break;case 'piedra':P.pick*=1.6;break;case 'vela':P.areaM+=.2;break;
  case 'dado':P.extra+=1;break;case 'moneda':P.coinM+=.4;break}
 banner(`Reliquia: ${r.n}`,'#ffd24a')}
function openRelic(){scene='levelup';lvOpts=relicPool().sort(()=>Math.random()-.5).slice(0,3).map(r=>({type:'relic',id:r.id}));renderLevel();showPanel('pLevel');sfx('level');$('hud').hidden=true;$('btnUlt').hidden=true}
const halfway=()=>P.els.some(pe=>pe.lvl>=3||(pe.form||1)>=2);
const newElCands=()=>{const own=P.els.map(p=>p.id);return baseIds().filter(id=>!own.includes(id))};
const newElReady=()=>!!(G.newEl>0&&!G.duel&&P.els.length<MAXSLOTS&&halfway()&&newElCands().length);
function openNewEl(){const c=newElCands().sort(()=>Math.random()-.5).slice(0,3);lvOpts=c.map(id=>({type:'new',id,idx:Math.floor(Math.random()*3)}));scene='levelup';renderLevel();showPanel('pLevel');sfx('level');$('hud').hidden=true;$('btnUlt').hidden=true}
function nextPending(){if(G.pendingPicks.length)openPick();else if(newElReady())openNewEl();else if(G.pendingRelics>0){if(relicPool().length)openRelic();else{G.pendingRelics--;G.pendingLevels++;nextPending()}}else if(G.pendingLevels>0)openLevelUp();else if(G.autoFuse){G.autoFuse=false;useFuse(true)}else resumeGame()}
function chooseOption(i){if(scene!=='levelup'||!lvOpts[i])return;sfx('click');const o=lvOpts[i];applyOption(o);
 if(o.type==='pick')G.pendingPicks.shift();else if(o.type==='new')G.newEl--;else if(o.type==='relic')G.pendingRelics--;else if(o.type==='fuse'){}else G.pendingLevels--;nextPending()}
const snapUnl=()=>[...MAPS.filter(isOpen).map(x=>'Mapa: '+x.n),...MODES.filter(isOpen).map(x=>'Modo: '+x.n),...CHARS.filter(isOpen).map(x=>'Personaje: '+x.n)];

function resumeGame(){scene='play';showPanel(null);$('hud').hidden=false;updateUltBtn();last=performance.now()}

