/* =====================================================================
   18. PANTALLAS (menús) Y EVENTOS
   ===================================================================== */
const PANELS=['pMenu','pShop','pSelect','pGrim','pRank','pHelp','pOpt','pLevel','pPause','pResult'];
function showPanel(name){PANELS.forEach(id=>{const el=$(id),was=el.hidden,vis=id===name;el.hidden=!vis;if(vis&&was){el.classList.add('in');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('in'),1000)}})}
let fading=false;function fadeThen(fn){if(fading)return;fading=true;const f=$('fade');f.style.pointerEvents='auto';f.style.opacity=1;setTimeout(()=>{fn();f.style.opacity=0;setTimeout(()=>{f.style.pointerEvents='none';fading=false},320)},320)}
function goMenu(){resetForms();scene='menu';G=null;showPanel('pMenu');$('hud').hidden=true;$('btnUlt').hidden=true;refreshMenuFoot()}
function refreshMenuFoot(){const s=save.stats;$('menuFoot').textContent=`Partidas ${s.runs}  ·  Victorias ${s.wins}  ·  Bajas totales ${s.kills}  ·  Mejor tiempo ${fmtTime(s.bestTime)}  ·  Esencia ${save.coins}`}
function atkList(id){const E=EL[id];let ev='';if(E.forms)E.forms.forEach((f,i)=>{ev+=`<h4 style="color:${f.c2};margin:10px 0 4px">Evolución ${i+1}: ${f.n}</h4><ul>`+f.atk.slice(0,3).map(a=>`<li><i>NORMAL</i><b>${a.n}</b> — ${a.d}</li>`).join('')+`<li><i style="color:#ffd24a">LEGENDARIO</i><b>${f.atk[3].n}</b> — ${f.atk[3].d}</li></ul>`});return atkList0(id)+ev}
function atkList0(id){const E=EL[id];return '<ul>'+E.atk.slice(0,3).map(a=>`<li><i>NORMAL</i><b>${a.n}</b> — ${a.d}</li>`).join('')+`<li><i style="color:#ffd24a">LEGENDARIO · poco frecuente</i><b>${E.atk[3].n}</b> — ${E.atk[3].d}</li></ul>`}
const isUn=id=>save.dev||save.unlocked.includes(id);
let selEl='fuego',selVar=0;
function buildSelect(){const g=$('selGrid');g.innerHTML='';buildChips();
 elIds().forEach(id=>{const e=EL[id],un=isUn(id),b=document.createElement('button');b.className='ecard'+(un?'':' lock')+(id===selEl?' sel':'');b.style.setProperty('--c',un?e.c:'#4a3d5c');b.dataset.id=id;
  b.innerHTML=`<img alt="" src="${iconURL(id,52,!un)}"><span class="nm">${un?e.n:'???'}</span><span class="tg">${un?(e.base?'Básico':'Fusión'):'Bloqueado'}</span>`;g.appendChild(b)});
 const e=EL[selEl],un=isUn(selEl),info=$('selInfo');
 info.innerHTML=un?`<h4 style="color:${e.c}">${e.n}</h4><p>${e.txt}</p><h3 style="margin:8px 0 6px">Ataque con el que empiezas</h3><div class="row" style="justify-content:flex-start;margin:0">${[0,1,2].map(v=>`<button class="tog${selVar===v?' on':''}" data-v="${v}">${getAtk(selEl,v).n}</button>`).join('')}</div><p class="kbdhint" style="text-align:left">${getAtk(selEl,selVar).d}</p>${atkList(selEl,true)}`:`<h4 style="color:var(--mute)">Elemento sellado</h4><p class="hint">Cómo desbloquearlo: ${e.hint||'—'}</p><p>Mientras tanto, puede aparecerte como mejora durante una partida.</p>`;
 $('btnStart').disabled=!un}
let grSel='fuego';
function buildGrim(){const g=$('grGrid');g.innerHTML='';
 const known=id=>true;
 elIds().forEach(id=>{const e=EL[id],k=known(id),b=document.createElement('button');b.className='ecard'+(k?'':' lock')+(id===grSel?' sel':'');b.style.setProperty('--c',k?e.c:'#4a3d5c');b.dataset.id=id;
  b.innerHTML=`<img alt="" src="${iconURL(id,52,!k)}"><span class="nm">${k?e.n:'???'}</span><span class="tg">${isUn(id)?'Desbloqueado':k?'Bloqueado':'Sellado'}</span>`;g.appendChild(b)});
 const e=EL[grSel],k=known(grSel),info=$('grInfo');
 if(!k)info.innerHTML=`<h4 style="color:var(--mute)">???</h4><p class="hint">${e.hint||'Aún no lo has encontrado.'}</p>`;
 else{const r=REC.find(x=>recRes(x)===grSel);let rec='';if(r){rec=`<p><b>Receta:</b> ${recOf(r).map(i=>EL[i].n).join(' + ')}. Se fusiona con un Fragmento de fusión (lo suelta el jefe de una grieta).</p>`}const uses=REC.filter(x=>recOf(x).includes(grSel)).map(x=>EL[recRes(x)].n);if(uses.length)rec+=`<p><b>Sirve para fusionar:</b> ${uses.join(', ')}.</p>`;
  info.innerHTML=`<h4 style="color:${e.c}">${e.n}</h4><p>${e.txt}</p>${rec}${save.unlocked.includes(grSel)?'':`<p class="hint">Bloqueado para empezar: ${e.hint}</p>`}${atkList(grSel,true)}`}
 $('grStats').textContent=`Elementos: ${elIds().length} (${baseIds().length} básicos, ${REC.length} fusiones)  ·  Fusión suprema: dos fusiones entre sí  ·  Desbloqueados ${elIds().filter(isUn).length}`;buildRelicList()}
function buildOpt(){$('optVol').value=Math.round(save.opt.vol*100);$('optFx').textContent=save.opt.fx?'Calidad alta':'Calidad baja';$('optLang').textContent=LANG==='en'?'English':'Español';$('optFx').classList.toggle('on',save.opt.fx);
 $('optNums').textContent=save.opt.nums?'Sí':'No';$('optNums').classList.toggle('on',save.opt.nums);$('optDev').textContent=save.dev?'Sí':'No';$('optDev').classList.toggle('on',save.dev);cloudMsg()}
let resetArmed=false;
function pauseGame(){if(scene!=='play')return;scene='paused';showPanel('pPause');$('btnQuit').textContent=G.won?'Terminar partida (cobrar victoria)':'Abandonar partida';$('hud').hidden=true;$('btnUlt').hidden=true}

/* ===== selección de personaje, mapa y modo ===== */
function resolvePref(key,items){const it=items.find(i=>i.id===save.pref[key]&&isOpen(i));return it||items[0]}
function chipSet(boxId,descId,items,key){const box=$(boxId);box.innerHTML='';const cur=resolvePref(key,items);
 items.forEach(it=>{const ok=isOpen(it),b=document.createElement('button');b.className='chip'+(cur.id===it.id?' sel':'')+(ok?'':' lock');b.dataset.id=it.id;b.textContent=it.n+(ok?'':' (bloqueado)');box.appendChild(b)});
 $(descId).textContent=cur.desc}
function buildChips(){chipSet('chChar','dChar',CHARS,'char');chipSet('chMap','dMap',MAPS,'map');chipSet('chMode','dMode',MODES,'mode')}
function chipClick(boxId,descId,items,key){$(boxId).onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const it=items.find(i=>i.id===b.dataset.id);sfx('click');
 if(!isOpen(it)){$(descId).textContent='Cómo desbloquearlo: '+it.hint;return}save.pref[key]=it.id;saveSave();buildChips()}}
chipClick('chChar','dChar',CHARS,'char');chipClick('chMap','dMap',MAPS,'map');chipClick('chMode','dMode',MODES,'mode');
/* ===== altar de esencia (tienda de mejoras permanentes) ===== */
const shopCost=(it,l)=>Math.round(it.base*(l+1)*(1+l*.35));
function buildShop(){$('shCoins').textContent=`Esencia disponible: ${save.coins}`;const box=$('shList');box.innerHTML='';
 SHOP.forEach(it=>{const l=save.shop[it.id]||0,maxed=l>=it.max,cost=shopCost(it,l),row=document.createElement('div');row.className='shrow';
  row.innerHTML=`<div><b>${it.n}</b><p style="margin:2px 0;font-size:13px;color:#c5b9d2">${it.d}</p><div class="pips">${Array.from({length:it.max},(_,i)=>`<span class="${i<l?'on':''}"></span>`).join('')}</div></div>
  <button class="btn sm" data-id="${it.id}" ${maxed||save.coins<cost?'disabled':''}>${maxed?'Máximo':'Comprar · '+cost}</button>`;box.appendChild(row)})}
$('shList').onclick=e=>{const b=e.target.closest('button[data-id]');if(!b)return;const it=SHOP.find(x=>x.id===b.dataset.id),l=save.shop[it.id]||0,cost=shopCost(it,l);
 if(l>=it.max||save.coins<cost)return;save.coins-=cost;save.shop[it.id]=l+1;saveSave();sfx('fusion');buildShop();$('shMsg').textContent=`${it.n} sube a nivel ${l+1}.`};

function buildRelicList(){$('grRel').innerHTML=RELICS.map(r=>{const k=save.relics.includes(r.id);return `<p style="margin:3px 0;font-size:13px;color:${k?'#e9ddc2':'#6b5d7a'}"><b>${k?r.n:'???'}</b> — ${k?r.d:'Aún no la has encontrado (las sueltan los minibosses).'}</p>`}).join('')}
$('btnShop').onclick=()=>{audioInit();sfx('click');scene='shop';$('shMsg').textContent='';buildShop();showPanel('pShop')};
$('btnShopBack').onclick=goMenu;
$('optDev').onclick=()=>{save.dev=!save.dev;saveSave();buildOpt()};
$('btnPlay').onclick=()=>{audioInit();sfx('click');scene='select';buildSelect();showPanel('pSelect')};
$('btnEl').onclick=()=>{audioInit();sfx('click');scene='grim';buildGrim();showPanel('pGrim')};
$('btnOpt').onclick=()=>{audioInit();sfx('click');scene='opt';buildOpt();$('optMsg').textContent='';showPanel('pOpt')};
$('btnRank').onclick=()=>{audioInit();sfx('click');scene='opt';buildRank();showPanel('pRank')};$('btnRkBack').onclick=goMenu;$('rkTabs').onclick=e=>{const b=e.target.closest('.tog');if(!b)return;rkMode=b.dataset.m;sfx('click');buildRank()};
$('btnHelp').onclick=()=>{audioInit();sfx('click');scene='opt';$('helpBody').innerHTML=LANG==='en'?HELP_EN:HELP;showPanel('pHelp')};$('btnHelpBack').onclick=goMenu;
$('btnSelBack').onclick=goMenu;$('btnGrBack').onclick=goMenu;
$('btnOptBack').onclick=()=>{saveSave();goMenu()};
$('selGrid').onclick=e=>{const b=e.target.closest('.ecard');if(!b)return;selEl=b.dataset.id;selVar=0;sfx('click');buildSelect()};
$('selInfo').onclick=e=>{const b=e.target.closest('.tog');if(!b)return;selVar=+b.dataset.v;sfx('click');buildSelect()};
$('grGrid').onclick=e=>{const b=e.target.closest('.ecard');if(!b)return;grSel=b.dataset.id;sfx('click');buildGrim()};
$('btnStart').onclick=()=>{if(isUn(selEl)){sfx('click');fadeThen(()=>startRun(selEl,selVar))}};
$('optVol').oninput=e=>{setVolume(e.target.value/100);saveSave();sfx('click')};
$('optLang').onclick=()=>{save.opt.lang=LANG==='en'?'es':'en';saveSave();setLang(save.opt.lang);buildOpt();refreshMenuFoot()};
$('optFx').onclick=()=>{save.opt.fx=!save.opt.fx;saveSave();buildOpt()};
$('optNums').onclick=()=>{save.opt.nums=!save.opt.nums;saveSave();buildOpt()};
$('btnExport').onclick=()=>{const m=$('optMsg'),c=exportCode();$('saveCode').value=c;$('saveCode').select();let ok=false;try{navigator.clipboard.writeText(c).then(()=>{m.className='msg good';m.textContent='Código copiado. Guárdalo en un sitio seguro.'},()=>{});ok=true}catch(e){}m.className='msg good';m.textContent=ok?'Código creado y copiado. Guárdalo en un sitio seguro.':'Código creado: selecciónalo y cópialo.'};
$('btnImport').onclick=()=>{const m=$('optMsg');try{const o=importCode($('saveCode').value);save=mergeSave(save,Object.assign(normSave(o),{updatedAt:Date.now()}));saveSave();buildOpt();m.className='msg good';m.textContent='Progreso cargado. Se ha unido con el que ya tenías.'}catch(e){m.className='msg bad';m.textContent='Ese código no es válido.'}};
$('btnReset').onclick=()=>{const m=$('optMsg');if(!resetArmed){resetArmed=true;m.className='msg bad';m.textContent='Pulsa «Borrar» otra vez para confirmar. Se perderá todo tu progreso.';return}
 resetArmed=false;const vol=save.opt.vol,g0=(save.gen||0)+1;save=defaultSave();save.opt.vol=vol;save.gen=g0;saveSave();cloudDirty(true);m.className='msg good';m.textContent='Progreso borrado.'};
$('lvCards').onclick=e=>{const b=e.target.closest('.lcard');if(b)chooseOption(+b.dataset.i)};
$('btnReroll').onclick=()=>{if(scene!=='levelup')return;if(lvOpts[0]&&lvOpts[0].type==='fuse'){sfx('click');resumeGame();return}if(P.rerolls<=0)return;P.rerolls--;sfx('click');lvOpts=genOptions();renderLevel()};
$('btnFusion').onclick=()=>useFuse();$('btnPause').onclick=pauseGame;
$('btnResume').onclick=()=>{if(scene==='paused')resumeGame()};
$('btnQuit').onclick=()=>{if(scene==='paused')endRun(false)};
$('btnAgain').onclick=()=>{scene='select';buildSelect();showPanel('pSelect')};
$('btnToMenu').onclick=goMenu;
$('btnUlt').addEventListener('touchstart',e=>{e.preventDefault();tryUlt()},{passive:false});
$('btnUlt').onclick=tryUlt;

window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)&&scene!=='menu')e.preventDefault();
 keys[k]=true;
 if(scene==='play'){if(k===' ')tryUlt();else if(k==='p'||k==='escape')pauseGame();else if(k==='f')useFuse();else if(k==='q')doDash()}
 else if(scene==='paused'&&(k==='p'||k==='escape'))resumeGame();
 else if(scene==='levelup'&&['1','2','3'].includes(k))chooseOption(+k-1)});
window.addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;pauseGame()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){liveSave();try{localStorage.setItem(SAVE_KEY,saveStr())}catch(e){}cloudDirty(true);pauseGame()}});
window.addEventListener('pagehide',()=>{liveSave();try{localStorage.setItem(SAVE_KEY,saveStr())}catch(e){}cloudDirty(true)});
cv.addEventListener('touchstart',e=>{if(scene!=='play')return;e.preventDefault();const t=e.changedTouches[0];if(joy.active)return;joy.active=true;joy.id=t.identifier;joy.ox=t.clientX;joy.oy=t.clientY;joy.x=joy.y=0},{passive:false});
cv.addEventListener('touchmove',e=>{if(!joy.active)return;e.preventDefault();for(const t of e.changedTouches)if(t.identifier===joy.id){const dx=t.clientX-joy.ox,dy=t.clientY-joy.oy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/50);joy.x=dx/d*k;joy.y=dy/d*k}},{passive:false});
const joyEnd=e=>{for(const t of e.changedTouches)if(t.identifier===joy.id){joy.active=false;joy.x=joy.y=0}};
cv.addEventListener('touchend',joyEnd);cv.addEventListener('touchcancel',joyEnd);

