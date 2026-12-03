/* =====================================================================
   15. FUSIÓN
   ===================================================================== */
/* ===== FRAGMENTOS DE FUSIÓN (los dan las grietas y el jefe final) ===== */
function grantFuse(kind){if(kind==='sup'){G.supItems++;banner('¡Obtienes el Corazón supremo! Úsalo (F) para unir dos fusiones.','#ffd24a')}
 else{G.fuseItems++;banner('¡Obtienes un Fragmento de fusión!','#ffd24a')}
 G.autoFuse=true;sfx('fusion')}
function fuseOptions(kind){const own=P.els.map(p=>p.id),T2=window.__T2||new Set(),out=[];
 if(kind==='sup'){for(const r of REC){const rid=recRes(r),ing=recOf(r);if(T2.has(rid)&&ing.every(i=>own.includes(i))&&!own.includes(rid))out.push({type:'fuse',kind:'sup',ing,rid})}
  out.sort(()=>Math.random()-.5);
  if(!out.length)for(const pe of P.els)if(!EL[pe.id].base&&!T2.has(pe.id)&&(pe.lvl<MAXLVL||!pe.own[3]))out.push({type:'fuse',kind:'asc',id:pe.id});
  return out.slice(0,3)}
 for(const r of REC){const ing=recOf(r),rid=recRes(r);if(!T2.has(rid)&&ing.length===2&&ing.every(i=>own.includes(i))&&!own.includes(rid))out.push({type:'fuse',kind:'rift',ing,rid})}
 return out.sort(()=>Math.random()-.5).slice(0,3)}
const slotOK=()=>G.fuseItems>=5&&P.els.length>=MAXSLOTS&&MAXSLOTS<5;
function useFuse(auto){if(!P||!G)return;auto=auto===true;if(!auto&&scene!=='play')return;
 if(G.duel){if(!auto)banner('No puedes fusionar dentro de una grieta.','#ff6a7a');return}
 let kind=null,opts=[];
 if(G.fuseItems>0){opts=fuseOptions('rift');if(slotOK())opts.unshift({type:'fuse',kind:'slot'});if(opts.length)kind='rift'}
 if(!kind&&G.supItems>0){opts=fuseOptions('sup');if(opts.length)kind='sup'}
 if(!kind){if(G.fuseItems+G.supItems>0)banner(auto?'Guarda el objeto: úsalo (F) cuando tengas los elementos de una receta.':'Con tus elementos actuales no hay ninguna fusión posible.','#c9a24a');if(scene!=='play')resumeGame();return}
 scene='levelup';lvOpts=opts;renderLevel();showPanel('pLevel');sfx('level');$('hud').hidden=true}
function applyFuse(o){if(o.kind==='asc'){const pe=getEl(o.id);if(!pe)return;pe.lvl=Math.min(MAXLVL,pe.lvl+2);pe.xp=pe.lvl>1?NEXT_XP[pe.lvl-2]:0;pe.own[3]=true;pe.cds[3]=.5;G.supItems--;sfx('fusion');banner('Ascensión: '+EL[o.id].n,EL[o.id].c);ringFx(P.x,P.y,140,EL[o.id].c,.7,EL[o.id].c2);burst(P.x,P.y,30,EL[o.id].c,200,3);return}if(o.kind==='slot'){G.fuseItems-=5;MAXSLOTS=5;banner('¡Slot de elemento extra! Ahora llevas hasta 5','#ffd24a');ringFx(P.x,P.y,200,'#ffd24a',.7,'#fff');sfx('fusion');return}const rid=o.rid,olds=o.ing.map(id=>getEl(id)).filter(Boolean);if(olds.length!==o.ing.length)return;
 const lvl=Math.min(MAXLVL,Math.max(...olds.map(p=>p.lvl+((p.form||1)-1)*2))+1+(P.fuseBonus||0));
 P.els=P.els.filter(x=>!o.ing.includes(x.id));o.ing.forEach(i=>setForm(i,1));orbits=orbits.filter(q=>!o.ing.includes(q.el));
 const ne=newPEl(rid,lvl);ne.xp=lvl>1?NEXT_XP[lvl-2]:0;ne.own[0]=true;ne.mast=olds.reduce((a,p)=>a+(p.mast||0),0);for(let i=0;i<4;i++)ne.cds[i]=.5;P.els.push(ne);G.pendingPicks.push({id:rid});if(lvl>=3)G.pendingPicks.push({id:rid});
 if(o.kind==='sup')G.supItems--;else{G.fuseItems--;if(!EL[rid].dyn){if(!save.fused.includes(rid)){save.fused.push(rid);G.newFusions.push(rid)}if(!save.recipes.includes(rid))save.recipes.push(rid);if(!save.seen.includes(rid))save.seen.push(rid);saveSave()}}
 sfx('fusion');banner(`${o.kind==='sup'?'Fusión suprema':'Fusión'}: ${EL[rid].n}`,EL[rid].c);ringFx(P.x,P.y,120,EL[rid].c,.7,EL[rid].c2);burst(P.x,P.y,30,EL[rid].c,200,3)}

/* ===== GRIETAS Y DUELOS CONTRA JEFES ===== */
function riftTick(dt){if(G.duel||G.endAt)return;
 if(!G.rift&&!G.mode.rush&&G.time>=G.nextRift&&(G.mode.noBoss||G.time<TIEMPO_BOSS-45)&&!G.boss){G.riftN++;G.nextRift=G.riftN===1?G.rift2:G.time+rnd(100,160);spawnRift()}
 if(G.rift){G.rift.life-=dt;G.rift.age+=dt;
  if(G.rift.life<=0){G.rift=null;banner('La grieta se ha cerrado…','#9a8fa8');return}
  if(dist2(P.x,P.y,G.rift.x,G.rift.y)<sq(P.r+34))startDuel()}}
function spawnRift(){const a=rnd(0,TAU);G.rift={x:P.x+Math.cos(a)*360,y:P.y+Math.sin(a)*360,life:70,age:0};banner('¡Se ha abierto una grieta! Entra para luchar contra un jefe (70 s)','#c77bff');sfx('boss');shake(5)}
function startDuel(){const pool=BOSSES.filter(b=>b.id!==G.lastDuel),B=pick(pool);G.lastDuel=B.id;G.duelN++;
 const ax=40000+G.duelN*3000,ay=40000,R=520;
 const stash={enemies,gems,px:P.x,py:P.y};
 decor=[];enemies=[];gems=[];projs=[];zones=[];strikes=[];orbits=[];allies=[];eshots=[];hstrikes=[];sched=[];near=[];
 P.x=ax;P.y=ay+R*.55;P.hp=Math.min(P.mhp,P.hp+P.mhp*.25);P.iframes=1.5;
 const e=mkEnemy('ogro',ax,ay-R*.45);
 Object.assign(e,{boss:true,duel:true,def:B,hp:B.hp*1.0*Math.max(.9,1+(G.danger-10)*.04)*Math.min(1,.4+G.time/300),r:B.r,sp:52,dmg:28,xp:0,col:B.c,elite:false,t1:3,t2:6,t3:99,enrage:false});e.mhp=e.hp;enemies.push(e);
 G.duel={boss:e,def:B,ax,ay,R,stash};G.rift=null;banner(`¡Duelo contra ${B.n}!`,B.c2);sfx('boss');shake(10);G.flash={c:B.c2,a:.4};cam.x=P.x-W/2;cam.y=P.y-H/2}
function finishDuel(){const D=G.duel,win=G.duelRes;G.duelRes=null;if(!D)return;
 decor=[];enemies=D.stash.enemies;gems=D.stash.gems;projs=[];zones=[];strikes=[];orbits=[];allies=[];eshots=[];hstrikes=[];sched=[];
 P.x=D.stash.px;P.y=D.stash.py;P.iframes=2.5;G.duel=null;G.nextWave=Math.max(G.nextWave,G.time+12);G.nextElite=Math.max(G.nextElite,G.time+15);
 cam.x=P.x-W/2;cam.y=P.y-H/2;ringFx(P.x,P.y,200,'#c77bff',.8,'#fff');shake(8);
 if(win){const B=D.def;save.stats.bossKills[B.id]=(save.stats.bossKills[B.id]||0)+1;
  if(!save.unlocked.includes(B.drop)){save.unlocked.push(B.drop);G.unlockedNow.push(B.drop)}if(!save.seen.includes(B.drop))save.seen.push(B.drop);saveSave();
  burst(P.x,P.y,50,B.c2,300,4);G.flash={c:'#ffffff',a:.4};banner(`¡${B.n} derrotado en la grieta!`,B.c2);grantFuse('rift')}
 else{P.hp=Math.max(P.hp,P.mhp*.35);banner('La grieta te expulsa… sin recompensa.','#ff6a7a')}}
function clampDuel(){const D=G.duel;if(!D)return;for(const o of [P,D.boss]){if(!o)continue;const dx=o.x-D.ax,dy=o.y-D.ay,d=Math.hypot(dx,dy),m=D.R-o.r;if(d>m){o.x=D.ax+dx/d*m;o.y=D.ay+dy/d*m}}}
function drawRift(){const r=G.rift;if(!r||!onScreen(r.x,r.y,120))return;const k=Math.min(1,r.age/1.2);
 gl(r.x,r.y,90*k,'#a064ff',.55);gl(r.x,r.y,50*k,'#ffffff',.35);
 ctx.save();ctx.translate(r.x,r.y);ctx.lineCap='round';
 for(let i=0;i<4;i++){const s=T*(i%2?-2:2)+i;ctx.strokeStyle=i%2?'#c77bff':'#6ad0ff';ctx.globalAlpha=.8;ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,(14+i*9)*k,s,s+3.6);ctx.stroke()}
 ctx.restore();ctx.globalAlpha=1}
function drawArena(){const d=G.duel;ctx.save();ctx.beginPath();ctx.rect(cam.x-60,cam.y-60,W+120,H+120);ctx.moveTo(d.ax+d.R,d.ay);ctx.arc(d.ax,d.ay,d.R,0,TAU,true);ctx.fillStyle='rgba(3,1,6,.88)';ctx.fill('evenodd');
 ctx.strokeStyle=d.def.c2;ctx.globalAlpha=.7;ctx.lineWidth=4;ctx.beginPath();ctx.arc(d.ax,d.ay,d.R,0,TAU);ctx.stroke();ctx.globalAlpha=.25;ctx.lineWidth=2;ctx.beginPath();ctx.arc(d.ax,d.ay,d.R-26,0,TAU);ctx.stroke();ctx.restore()}

