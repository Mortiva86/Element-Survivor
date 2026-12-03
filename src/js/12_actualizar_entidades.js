/* =====================================================================
   13. ACTUALIZAR ENTIDADES
   ===================================================================== */
function updateProjs(dt){
 for(const p of projs){p.life-=dt;if(p.life<=0){p.dead=true;if(p.leave)zoneSpawn(Object.assign({x:p.x,y:p.y,t:0,max:p.leave.life,life:p.leave.life,el:p.el,fx:'lava',c:p.c,c2:p.c2,tdmg:p.leave.tdmg*p.mult,slow:0,pull:0,push:0},{r:p.leave.r,tick:p.leave.tick,st:p.leave.st}));continue}
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(Math.random()<dt*30*fxQ())addPart(p.x,p.y,rnd(-20,20),rnd(-20,20),.35,p.r*.5,p.c);
  if(Math.random()<dt*18*fxQ())sigAt(p.el,p.x,p.y,1,35);
  if(p.trail){p.trailT-=dt;if(p.trailT<=0){p.trailT=.12;zoneSpawn({x:p.x,y:p.y,r:p.trail.r,life:p.trail.life,tick:p.trail.tick,tdmg:p.trail.tdmg*p.mult,st:p.trail.st,slow:0,pull:0,push:0,el:p.el,fx:'ember',c:p.c,c2:p.c2})}}
  for(const e of enemies){if(e.dead||p.hits.has(e))continue;const rr=p.r+e.r;
   if(dist2(p.x,p.y,e.x,e.y)<rr*rr){p.hits.add(e);hurt(e,p.dmg,p.el,p.st,p.kb,p.vx,p.vy);burst(p.x,p.y,3,p.c,100,2);
    if(p.leave)zoneSpawn({x:p.x,y:p.y,r:p.leave.r,life:p.leave.life,tick:p.leave.tick,tdmg:p.leave.tdmg*p.mult,st:p.leave.st,slow:0,pull:0,push:0,el:p.el,fx:'lava',c:p.c,c2:p.c2});
    if(p.pierce>0)p.pierce--;else{p.dead=true;break}}}}
 projs=projs.filter(p=>!p.dead)}
function updateZones(dt){
 for(const z of zones){z.life-=dt;if(z.attach){z.x=P.x;z.y=P.y}
  if(z.el&&Math.random()<dt*6*fxQ()){const a=rnd(0,TAU),d=Math.sqrt(Math.random())*z.r*.9;sigAt(z.el,z.x+Math.cos(a)*d,z.y+Math.sin(a)*d,1,18)}
  if(z.chase&&near.length){const tg=near[0],d=Math.hypot(tg.x-z.x,tg.y-z.y)||1;z.x+=(tg.x-z.x)/d*70*dt;z.y+=(tg.y-z.y)/d*70*dt}
  const tick=z.tick>0;if(tick)z.t+=dt;const doTick=tick&&z.t>=z.tick;if(doTick)z.t-=z.tick;
  for(const e of enemies){if(e.dead)continue;const dx=e.x-z.x,dy=e.y-z.y,d2=dx*dx+dy*dy,rr=z.r+e.r;if(d2>rr*rr)continue;const d=Math.sqrt(d2)||1;
   if(z.slow)e.zs=Math.min(e.zs,1-z.slow);
   if(z.pull&&!e.boss){const f=Math.min(z.pull*dt,d);e.x-=dx/d*f;e.y-=dy/d*f}
   if(z.push&&!e.boss){e.x+=dx/d*z.push*dt;e.y+=dy/d*z.push*dt}
   if(z.solid&&d<z.r+e.r){const m=z.r+e.r;e.x=z.x+dx/d*m;e.y=z.y+dy/d*m}
   if(doTick&&(z.tdmg>0||z.st))hurt(e,z.tdmg,z.el,z.st,0,0,0)}
  if(Math.random()<dt*8*fxQ()){const a=rnd(0,TAU),r=Math.sqrt(Math.random())*z.r;addPart(z.x+Math.cos(a)*r,z.y+Math.sin(a)*r,rnd(-10,10),rnd(-30,-6),.8,2.2,z.c)}}
 zones=zones.filter(z=>z.life>0)}
function strikeBurst(s){const fam=s.fam||famOf(s.el);sigAt(s.el,s.x,s.y,9,190);
 hurtArea(s.x,s.y,s.r,s.dmg,s.el,s.st,s.kb);ringFx(s.x,s.y,s.r,s.c,.3,s.c2);burst(s.x,s.y,12,s.c,170,3);burst(s.x,s.y,5,s.c2,100,2);
 if(decor.length<140)decor.push({fam,fx:s.fx,x:s.x,y:s.y,r:s.r,t:0,life:.75,sd:s.sd||Math.random()*100,c:s.c,c2:s.c2});
 if(s.fx==='bolt'||s.fx==='lava'||s.fx==='tree'||s.fx==='geyser'||fam==='fire'||fam==='elec'){shake(3);sfx('boom')}
 if(fam==='elec'||s.fx==='bolt')fxs.push({t:'bolt',pts:[{x:s.x+rnd(-20,20),y:s.y-300},{x:s.x+rnd(-14,14),y:s.y-150},{x:s.x,y:s.y}],life:.2,max:.2,c:s.c,c2:s.c2});
 if(fam==='light')fxs.push({t:'pillar',x:s.x,y:s.y,r:s.r,life:.5,max:.5,c:s.c,c2:s.c2});
 if(fam==='fire')fxs.push({t:'nova',x:s.x,y:s.y,r:s.r*1.3,life:.4,max:.4,c:s.c,c2:s.c2,fam:'fire',sd:Math.random()*50})}
function updateStrikes(dt){
 for(const s of strikes){s.t-=dt;if(s.follow&&!s.follow.dead&&s.t>.15){s.x=s.follow.x;s.y=s.follow.y}if(s.t<=0){s.dead=true;strikeBurst(s)}}
 strikes=strikes.filter(s=>!s.dead)}
function updateOrbits(dt){
 for(const o of orbits){o.life-=dt;o.ang+=dt*4;
  for(let i=0;i<o.n;i++){const a=o.ang+i*TAU/o.n,x=P.x+Math.cos(a)*o.rad,y=P.y+Math.sin(a)*o.rad;o.pos=o.pos||[];o.pos[i]={x,y,a};
   for(const e of enemies){if(e.dead)continue;const rr=18+e.r;if(dist2(x,y,e.x,e.y)<rr*rr){const last=o.hit.get(e.id)||-9;if(G.time-last>o.tick){o.hit.set(e.id,G.time);hurt(e,o.dmg,o.el,o.st,o.kb,e.x-P.x,e.y-P.y)}}}}}
 orbits=orbits.filter(o=>o.life>0)}
function updateAllies(dt){
 for(const a of allies){a.life-=dt;a.atkT-=dt;
  if(a.k==='golem'){let tg=near[0];const gx=tg?tg.x:P.x,gy=tg?tg.y:P.y;const d=Math.hypot(gx-a.x,gy-a.y);
   if(tg&&d>50||(!tg&&d>80)){a.x+=(gx-a.x)/d*95*dt;a.y+=(gy-a.y)/d*95*dt}
   if(a.atkT<=0&&tg&&d<110){a.atkT=1.1;hurtArea(a.x,a.y,95,a.dmg,a.el,null,260);ringFx(a.x,a.y,95,a.c,.35,a.c2);burst(a.x,a.y,12,a.c,140,3);shake(4);sfx('boom')}}
  else{if(a.atkT<=0&&near.length){const t=near[0],ang=Math.atan2(t.y-a.y,t.x-a.x);a.atkT=.55;
    projSpawn({x:a.x,y:a.y,vx:Math.cos(ang)*480,vy:Math.sin(ang)*480,r:6,dmg:a.dmg,life:1.2,pierce:0,el:a.el,st:null,kb:40,fx:'lance',c:a.c,c2:a.c2,mult:1,ang})}}}
 allies=allies.filter(a=>a.life>0)}
function updateEShots(dt){for(const s of eshots){s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(dist2(s.x,s.y,P.x,P.y)<sq(s.r+P.r)){damagePlayer(s.dmg);s.life=0}}eshots=eshots.filter(s=>s.life>0);
 for(const h of hstrikes){h.t-=dt;if(h.t<=0){h.dead=true;if(dist2(P.x,P.y,h.x,h.y)<sq(h.r+P.r))damagePlayer(h.dmg);ringFx(h.x,h.y,h.r,'#ff4a5a',.4);burst(h.x,h.y,20,'#ff7a5a',200,3);shake(8);sfx('boom')}}
 hstrikes=hstrikes.filter(h=>!h.dead)}
function updateSched(){for(const s of sched){if(G.time>=s.t){s.done=true;s.fn()}}sched=sched.filter(s=>!s.done)}

/* ===== objetos del mapa: Imán, Chuleta, Potenciador ===== */
const PKTYPES={iman:{n:'Imán',col:'#ff5a6a',txt:'¡Imán! Toda la experiencia vuela hacia ti.'},chuleta:{n:'Chuleta',col:'#ff9a4a',txt:'¡Chuleta! Recuperas vida.'},poder:{n:'Potenciador',col:'#c77bff',txt:'¡Potenciador! +50% de daño durante 15 s.'}};
function spawnPickup(x,y,type){if(pickups.length>=4)return;if(!type){const r=Math.random();type=r<.4?'iman':r<.75?'chuleta':'poder'}
 pickups.push({x,y,type,t:0,life:50})}
function updatePickups(dt){if(G.duel)return;
 G.pkNext-=dt;if(G.pkNext<=0){G.pkNext=rnd(22,34);const a=rnd(0,TAU),d=rnd(170,380);spawnPickup(P.x+Math.cos(a)*d,P.y+Math.sin(a)*d)}
 for(const p of pickups){p.t+=dt;if(dist2(p.x,p.y,P.x,P.y)<sq(P.r+16)){p.dead=true;collectPickup(p)}else if(p.t>p.life)p.dead=true;else if(dist2(p.x,p.y,P.x,P.y)>sq(1400))p.dead=true}
 pickups=pickups.filter(p=>!p.dead)}
function collectPickup(p){const d=PKTYPES[p.type];sfx('level');ringFx(P.x,P.y,90,d.col,.6);burst(P.x,P.y,22,d.col,170,3);banner(d.txt,d.col);
 if(p.type==='iman'){for(const g of gems)g.mag=true;floatTxt(P.x,P.y-30,'¡Imán!',d.col,16)}
 else if(p.type==='chuleta'){const h=Math.round(P.mhp*.4);P.hp=Math.min(P.mhp,P.hp+h);floatTxt(P.x,P.y-30,'+'+h+' vida','#ff8a9a',16)}
 else{P.pw={until:G.time+15};floatTxt(P.x,P.y-30,'¡Potenciador!',d.col,16)}}
function drawPickups(){if(G.duel)return;ctx.imageSmoothingEnabled=false;
 for(const p of pickups){if(!onScreen(p.x,p.y,50))continue;const d=PKTYPES[p.type],left=p.life-p.t;if(left<8&&Math.floor(T*6)%2)continue;
  const bob=Math.sin(T*3+p.x)*3,x=p.x,y=p.y+bob,pul=.75+.25*Math.sin(T*4+p.y);
  ctx.globalCompositeOperation='lighter';gl(x,y,40,d.col,.5*pul);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(p.x,p.y+14,10,4,0,0,TAU);ctx.fill();
  ctx.save();ctx.translate(x,y);
  if(p.type==='iman'){ctx.lineWidth=6;ctx.lineCap='butt';ctx.strokeStyle='#d83a4c';ctx.beginPath();ctx.arc(0,2,9,Math.PI,0,false);ctx.stroke();
   ctx.strokeStyle='#d83a4c';ctx.beginPath();ctx.moveTo(-9,2);ctx.lineTo(-9,9);ctx.moveTo(9,2);ctx.lineTo(9,9);ctx.stroke();
   ctx.fillStyle='#e8eef5';ctx.fillRect(-12,9,6,5);ctx.fillRect(6,9,6,5);ctx.fillStyle='#8aa';ctx.fillRect(-12,13,6,1);ctx.fillRect(6,13,6,1)}
  else if(p.type==='chuleta'){ctx.fillStyle='#f3ead2';ctx.fillRect(5,-3,10,6);ctx.beginPath();ctx.arc(16,-3,3.2,0,TAU);ctx.arc(16,3,3.2,0,TAU);ctx.fill();
   ctx.fillStyle='#8a3a1c';ctx.beginPath();ctx.ellipse(-3,0,11,9,-.3,0,TAU);ctx.fill();ctx.fillStyle='#c4572a';ctx.beginPath();ctx.ellipse(-4,-1,9,7,-.3,0,TAU);ctx.fill();
   ctx.fillStyle='#e58a4e';ctx.beginPath();ctx.ellipse(-6,-3,4,2.5,-.3,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-8,-4,3,1)}
  else{ctx.rotate(Math.sin(T*2+p.x)*.15);ctx.fillStyle='#4a2a7a';ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(11,-2);ctx.lineTo(0,12);ctx.lineTo(-11,-2);ctx.closePath();ctx.fill();
   ctx.fillStyle='#c77bff';ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(8,-2);ctx.lineTo(0,9);ctx.lineTo(-8,-2);ctx.closePath();ctx.fill();
   ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(2.2,-2);ctx.lineTo(7,-2);ctx.lineTo(3,1);ctx.lineTo(4.5,6);ctx.lineTo(0,3);ctx.lineTo(-4.5,6);ctx.lineTo(-3,1);ctx.lineTo(-7,-2);ctx.lineTo(-2.2,-2);ctx.closePath();ctx.fill()}
  ctx.restore()}}
function drawPowerAura(){if(!P.pw||G.time>=P.pw.until)return;const left=P.pw.until-G.time;if(left<3&&Math.floor(T*8)%2)return;
 ctx.globalCompositeOperation='lighter';gl(P.x,P.y,46+Math.sin(T*8)*4,'#c77bff',.55);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
 ctx.strokeStyle='rgba(255,210,74,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y+4,24+Math.sin(T*6)*2,0,TAU);ctx.stroke()}
function updateGems(dt){
 for(const g of gems){const d2=dist2(g.x,g.y,P.x,P.y);if(!g.mag&&d2<sq(P.pick))g.mag=true;
  if(g.mag){g.t+=dt;const d=Math.sqrt(d2)||1,sp=Math.min(750,220+g.t*1100);g.x+=(P.x-g.x)/d*sp*dt;g.y+=(P.y-g.y)/d*sp*dt}
  if(d2<sq(P.r+9)){g.dead=true;sfx('gem');
   if(g.heal){P.hp=Math.min(P.mhp,P.hp+P.mhp*.25);floatTxt(P.x,P.y-24,'+vida','#ff8a9a',14)}
   else{P.xp+=g.v*P.xpM;while(P.xp>=P.need){P.xp-=P.need;P.lvl++;P.need=Math.floor(26+P.lvl*20+P.lvl*P.lvl);G.pendingLevels++}}}}
 gems=gems.filter(g=>!g.dead)}

/* ===== CAPA 9: efectos propios de cada elemento (partículas con forma) ===== */
let sparts=[];
const SIG={
 fuego:['ember',-70,0,3.2],magma:['blob',-20,260,3.2],plasma:['spark',0,0,3],infierno:['ember',-90,0,3.4],demonio:['rune',-30,0,3.4],ceniza:['ash',-10,60,3],
 vapor:['bubble',-50,0,3],agua:['drop',0,300,2.6],tinta:['ink',0,200,3],niebla:['smoke',-15,0,4],luna:['crescent',-20,0,3],
 hielo:['snow',10,40,3],tierra:['rock',-60,420,3],arena:['grain',0,160,2],gravedad:['ring',0,0,4],ambar:['shard',-20,200,2.6],
 metal:['shard',0,260,2.6],oxido:['flake',0,200,2.6],magnetismo:['bolt',0,0,2.6],cristal:['diamond',-30,200,2.6],gema:['diamond',-30,200,2.8],prisma:['star',-20,0,2.6],
 viento:['swirl',0,0,3],sonido:['note',0,0,3.4],rayo:['bolt',0,0,2.8],tormenta:['drop',0,360,2.6],caos:['rune',0,0,3.2],
 luz:['star',-30,0,2.6],estrella:['star',-10,60,3],sagrado:['plus',-40,0,2.6],destino:['rune',-20,0,3.2],
 oscuridad:['smoke',-20,0,3.6],eclipse:['ring',0,0,3.6],vacio:['ring',0,0,4],muerte:['bone',-30,260,2.6],sangre:['drop',-40,360,2.6],alma:['wisp',-50,0,2.8],necromancia:['bone',-30,260,2.6],sueno:['crescent',-30,0,3],
 madera:['leaf',-20,120,2.8],naturaleza:['leaf',-30,100,3],bosque:['leaf',-20,120,3],vida:['heart',-60,0,2.8],
 veneno:['bubble',-40,0,3],hongos:['spore',-30,40,3],espacio:['swirl',0,0,3.4],tiempo:['clock',0,0,3.4]};
const SIGFAM={fire:'fuego',water:'agua',ice:'hielo',earth:'tierra',metal:'metal',wind:'viento',elec:'rayo',light:'luz',dark:'oscuridad',nature:'madera',poison:'veneno',cosmic:'espacio'};
const NOROT={drop:1,ember:1,heart:1,plus:1,star:0,crescent:1,bubble:1,clock:1,note:1,ring:1,blob:1,spore:1,smoke:1,wisp:1,ink:1,diamond:1};
function addSP(x,y,vx,vy,life,s,c,c2,sh,g){if(sparts.length>240)return;sparts.push({x,y,vx,vy,life,max:life,s,c,c2,sh,g:g||0,rot:NOROT[sh]?0:rnd(0,TAU),vr:NOROT[sh]?0:rnd(-5,5)})}
function sigAt(el,x,y,n,spd){const e=EL[el];if(!e)return;const sg=SIG[el]||SIG[e.sup&&e.sup[0]]||SIG[SIGFAM[famOf(el)]];if(!sg)return;
 const pe=getEl(el),fm=1+((pe&&pe.form||1)-1)*.6;n=Math.ceil(n*fxQ()*fm);
 for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(.3,1)*spd;addSP(x+rnd(-4,4),y+rnd(-4,4),Math.cos(a)*s,Math.sin(a)*s+sg[1],rnd(.45,.95),sg[3]*(1+((pe&&pe.form||1)-1)*.2),e.c,e.c2,sg[0],sg[2])}}
function updateSParts(dt){for(const p of sparts){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.vx*=1-1.8*dt;p.vy*=1-(p.g?.4:1.8)*dt;p.rot+=p.vr*dt}sparts=sparts.filter(p=>p.life>0)}
function drawSParts(){for(const p of sparts){if(!onScreen(p.x,p.y,30))continue;const k=p.life/p.max,s=p.s;ctx.save();ctx.translate(p.x,p.y);ctx.globalAlpha=Math.min(1,k*1.6);ctx.rotate(p.rot);
 switch(p.sh){
  case 'ember':ctx.fillStyle=k>.5?p.c2:p.c;ctx.beginPath();ctx.moveTo(0,-s*1.6);ctx.lineTo(s*.8,s*.6);ctx.lineTo(-s*.8,s*.6);ctx.fill();break;
  case 'blob':ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(0,0,s,0,TAU);ctx.fill();ctx.fillStyle=p.c2;ctx.fillRect(-s*.4,-s*.4,s*.5,s*.5);break;
  case 'spark':ctx.strokeStyle=p.c2;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-s*1.5,0);ctx.lineTo(s*1.5,0);ctx.moveTo(0,-s*1.5);ctx.lineTo(0,s*1.5);ctx.stroke();break;
  case 'rune':ctx.strokeStyle=p.c2;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(0,0,s,0,TAU);ctx.moveTo(0,-s);ctx.lineTo(0,s);ctx.moveTo(-s*.7,-s*.2);ctx.lineTo(s*.7,s*.2);ctx.stroke();break;
  case 'ash':ctx.fillStyle=p.c;ctx.fillRect(-s*.7,-s*.5,s*1.4,s);break;
  case 'bubble':ctx.strokeStyle=p.c2;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,0,s*(1.2-k*.3),0,TAU);ctx.stroke();ctx.fillStyle=p.c2;ctx.fillRect(-s*.5,-s*.6,s*.4,s*.3);break;
  case 'drop':ctx.fillStyle=p.c;ctx.beginPath();ctx.moveTo(0,-s*1.6);ctx.quadraticCurveTo(s*1.1,s*.2,0,s);ctx.quadraticCurveTo(-s*1.1,s*.2,0,-s*1.6);ctx.fill();break;
  case 'ink':ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(0,0,s,0,TAU);ctx.arc(s*.9,s*.3,s*.5,0,TAU);ctx.arc(-s*.7,-s*.5,s*.4,0,TAU);ctx.fill();break;
  case 'smoke':ctx.fillStyle=p.c;ctx.globalAlpha*=.45;ctx.beginPath();ctx.arc(0,0,s*(1+(1-k)*1.6),0,TAU);ctx.fill();break;
  case 'crescent':ctx.fillStyle=p.c2;ctx.beginPath();ctx.arc(0,0,s*1.2,-1.2,1.2);ctx.arc(s*.5,0,s*.95,1,-1,true);ctx.fill();break;
  case 'snow':ctx.strokeStyle=p.c2;ctx.lineWidth=1.2;ctx.beginPath();for(let i=0;i<3;i++){const a=i*Math.PI/3;ctx.moveTo(Math.cos(a)*s*1.4,Math.sin(a)*s*1.4);ctx.lineTo(-Math.cos(a)*s*1.4,-Math.sin(a)*s*1.4)}ctx.stroke();break;
  case 'rock':ctx.fillStyle=p.c;ctx.beginPath();ctx.moveTo(-s,0);ctx.lineTo(-s*.4,-s);ctx.lineTo(s*.8,-s*.5);ctx.lineTo(s,s*.5);ctx.lineTo(-s*.3,s);ctx.fill();ctx.fillStyle=p.c2;ctx.fillRect(-s*.4,-s*.6,s*.5,s*.3);break;
  case 'grain':ctx.fillStyle=p.c;ctx.fillRect(-s*.5,-s*.5,s,s);break;
  case 'shard':ctx.fillStyle=p.c2;ctx.beginPath();ctx.moveTo(0,-s*1.8);ctx.lineTo(s*.6,0);ctx.lineTo(0,s*1.2);ctx.lineTo(-s*.6,0);ctx.fill();ctx.fillStyle=p.c;ctx.beginPath();ctx.moveTo(0,-s*1.8);ctx.lineTo(s*.6,0);ctx.lineTo(0,s*.2);ctx.fill();break;
  case 'flake':ctx.fillStyle=p.c;ctx.fillRect(-s,-s*.4,s*2,s*.8);ctx.fillStyle=p.c2;ctx.fillRect(-s*.5,-s*.4,s,s*.3);break;
  case 'bolt':ctx.strokeStyle=p.c2;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-s*.4,-s*1.8);ctx.lineTo(s*.5,-s*.4);ctx.lineTo(-s*.4,s*.2);ctx.lineTo(s*.5,s*1.8);ctx.stroke();break;
  case 'diamond':ctx.fillStyle=p.c2;ctx.beginPath();ctx.moveTo(0,-s*1.3);ctx.lineTo(s,0);ctx.lineTo(0,s*1.3);ctx.lineTo(-s,0);ctx.fill();ctx.fillStyle=p.c;ctx.fillRect(-s*.3,-s*.3,s*.6,s*.6);break;
  case 'swirl':ctx.strokeStyle=p.c2;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,0,s*1.4,0,4.2);ctx.stroke();break;
  case 'note':ctx.strokeStyle=p.c2;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,s*(.8+(1-k)*1.6),-.9,.9);ctx.stroke();break;
  case 'star':ctx.fillStyle=p.c2;ctx.beginPath();for(let i=0;i<8;i++){const r=i%2?s*.45:s*1.5,a=i*Math.PI/4;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fill();break;
  case 'plus':ctx.fillStyle=p.c2;ctx.fillRect(-s*.4,-s*1.2,s*.8,s*2.4);ctx.fillRect(-s*1.2,-s*.4,s*2.4,s*.8);break;
  case 'ring':ctx.strokeStyle=p.c;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,0,s*(.6+(1-k)*2),0,TAU);ctx.stroke();break;
  case 'bone':ctx.fillStyle=p.c2;ctx.fillRect(-s*1.4,-s*.35,s*2.8,s*.7);ctx.beginPath();ctx.arc(-s*1.4,-s*.4,s*.5,0,TAU);ctx.arc(-s*1.4,s*.4,s*.5,0,TAU);ctx.arc(s*1.4,-s*.4,s*.5,0,TAU);ctx.arc(s*1.4,s*.4,s*.5,0,TAU);ctx.fill();break;
  case 'wisp':ctx.fillStyle=p.c2;ctx.beginPath();ctx.arc(0,0,s*.8,0,TAU);ctx.fill();ctx.globalAlpha*=.5;ctx.beginPath();ctx.moveTo(-s*.8,0);ctx.quadraticCurveTo(-s*2,s*1.5,-s*3,s*2);ctx.lineTo(0,s*.5);ctx.fill();break;
  case 'leaf':ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,s*1.5,s*.7,0,0,TAU);ctx.fill();ctx.strokeStyle=p.c2;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-s*1.3,0);ctx.lineTo(s*1.3,0);ctx.stroke();break;
  case 'heart':ctx.fillStyle=p.c2;ctx.beginPath();ctx.moveTo(0,s*1.1);ctx.bezierCurveTo(-s*2,-s*.2,-s*.8,-s*1.5,0,-s*.5);ctx.bezierCurveTo(s*.8,-s*1.5,s*2,-s*.2,0,s*1.1);ctx.fill();break;
  case 'spore':ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(0,0,s,0,TAU);ctx.fill();ctx.fillStyle=p.c2;ctx.fillRect(-s*.4,-s*.4,s*.4,s*.4);ctx.fillRect(s*.1,s*.1,s*.3,s*.3);break;
  case 'clock':ctx.strokeStyle=p.c2;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(0,0,s*1.2,0,TAU);ctx.moveTo(0,0);ctx.lineTo(0,-s*.9);ctx.moveTo(0,0);ctx.lineTo(s*.6*Math.cos(T*8+p.x),s*.6*Math.sin(T*8+p.x));ctx.stroke();break;
  default:ctx.fillStyle=p.c;ctx.fillRect(-s/2,-s/2,s,s)}
 ctx.restore()}ctx.globalAlpha=1}

function updateFx(dt){updateSParts(dt);for(const d of decor)d.t+=dt;decor=decor.filter(d=>d.t<d.life);for(const f of fxs)f.life-=dt;fxs=fxs.filter(f=>f.life>0);
 for(const p of parts){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.vx*=1-1.5*dt;p.vy*=1-1.5*dt}parts=parts.filter(p=>p.life>0);
 for(const f of floats){f.t-=dt;f.y+=f.vy*dt;f.vy*=.94}floats=floats.filter(f=>f.t>0);
 for(const b of G.banners)b.t-=dt;G.banners=G.banners.filter(b=>b.t>0);
 if(G.flash){G.flash.a-=dt*.9;if(G.flash.a<=0)G.flash=null}
 if(G.freezeTint>0)G.freezeTint-=dt;cam.shake=Math.max(0,cam.shake-dt*30)}

/* ===== enemigos ===== */
const hmD=()=>2.3*(1+(G.danger-1)*.22), dmD=()=>1+(G.danger-1)*.05;
function mkEnemy(type,x,y,elite){const d=ETYPES[type];
 const e={id:++EID,type,x,y,r:d.r,hp:d.hp*hmD()*((G&&G.mode&&G.mode.hp)||1),mhp:0,sp:d.sp*(1+Math.min(.35,(G.danger-1)*.025)),dmg:d.dmg*dmD(),xp:d.xp,col:d.col,wave:!!d.wave,ghost:!!d.ghost,kx:0,ky:0,cd:0,flash:0,dead:false,zs:1,burnT:0,big:false,burnEl:'fuego',tagT:0,
  st:{burn:0,wet:0,freeze:0,slow:0,stun:0,root:0,blind:0,weak:0,poison:0},elite:!!elite,boss:false,mini:false};
 if(elite){e.hp*=11;e.r*=1.6;e.dmg*=1.5;e.xp=12;e.sp*=.9}e.mhp=e.hp;return e}
function ringPos(){const R=Math.hypot(W,H)/2+40,a=rnd(0,TAU);return{x:P.x+Math.cos(a)*R,y:P.y+Math.sin(a)*R}}
function pickType(d){const pool=[['esqueleto',10]];if(d>=2)pool.push(['murcielago',6]);if(d>=3)pool.push(['zombi',5]);if(d>=4)pool.push(['babosa',4]);if(d>=5)pool.push(['fantasma',4]);if(d>=7)pool.push(['ogro',3]);
 let tot=0;pool.forEach(p=>tot+=p[1]);let r=Math.random()*tot;for(const p of pool){r-=p[1];if(r<=0)return p[0]}return'esqueleto'}
function spawnDirector(dt){const t=G.time,d=G.danger;if(G.endAt||G.duel)return;let rate=Math.min(30,3.6+(d-1)*.85)*(G.mode.spawn||1);if(G.boss)rate*=.45;
 G.spawnAcc+=rate*dt;while(G.spawnAcc>=1){G.spawnAcc--;if(enemies.length<MAXE){const p=ringPos();enemies.push(mkEnemy(pickType(d),p.x,p.y))}}
 if(t>=G.nextWave){G.nextWave+=26;const n=Math.min(100,22+d*5),R=Math.hypot(W,H)/2+70;banner('¡Una oleada se acerca!','#c8606c');
  for(let i=0;i<n&&enemies.length<MAXE;i++){const a=i/n*TAU;enemies.push(mkEnemy(pickType(Math.min(d,4)),P.x+Math.cos(a)*R,P.y+Math.sin(a)*R))}}
 if(t>=G.nextElite&&!G.boss){G.nextElite+=38;const p=ringPos();enemies.push(mkEnemy(pickType(Math.max(d,3)),p.x,p.y,true));banner('Un élite se aproxima…','#c9a24a')}
 if(t>=G.nextMini&&!G.boss&&!G.mode.rush&&(G.mode.noBoss||t<TIEMPO_BOSS-25)){G.nextMini+=120;spawnMini()}
 if(!G.mode.noBoss){if(!G.bossSpawned){if(t>=G.bossAt)spawnBoss()}else if(G.mode.rush&&!G.boss&&!G.bossDead&&G.nextBossAt&&t>=G.nextBossAt){G.nextBossAt=0;spawnBoss()}}}
function spawnMini(){let M;do{M=pick(MINIS)}while(M.id===G.lastMini&&MINIS.length>1);G.lastMini=M.id;G.miniIdx++;const p=ringPos(),e=mkEnemy(M.type,p.x,p.y);
 Object.assign(e,{mini:true,def:M,hp:M.hp*(1+(G.danger-1)*.14),r:M.r,sp:M.sp,dmg:M.dmg*dmD(),xp:0,t1:4,t2:7,dash:0,wind:0,ddx:0,ddy:0});e.mhp=e.hp;enemies.push(e);
 banner(`¡Miniboss: ${M.n}!`,'#ff9a3d');sfx('boss');shake(6)}
function grantNewEl(){G.newEl++}
function miniDeath(e){grantNewEl();G.pendingRelics++;if(G.newEl>0&&!halfway())banner('Un elemento nuevo te espera: sube un elemento a nivel 3 para recibirlo.','#c9a24a');gems.push({x:e.x,y:e.y,v:0,heal:true,t:0,mag:false});banner('El miniboss deja una reliquia: ¡elige una!','#ffd24a');burst(e.x,e.y,40,'#ffd24a',260,3.5);ringFx(e.x,e.y,160,'#ffd24a',.6,'#fff');shake(8)}
function miniAI(e,dt){const M=e.def;e.t1-=dt;e.t2-=dt;
 if(e.t1<=0){e.t1=5.5;hstrikes.push({x:P.x,y:P.y,r:M.id==='machaca'?110:85,t:.9,max:.9,dmg:16})}
 if(e.t2<=0){e.t2=M.ai==='summon'?9:6;
  if(M.ai==='dash'){e.wind=.5;const d=Math.hypot(P.x-e.x,P.y-e.y)||1;e.ddx=(P.x-e.x)/d;e.ddy=(P.y-e.y)/d}
  else if(M.ai==='summon'){for(let i=0;i<6&&enemies.length<MAXE;i++){const a=i/6*TAU;enemies.push(mkEnemy(M.sum||'zombi',e.x+Math.cos(a)*60,e.y+Math.sin(a)*60))}}
  if(M.add)for(let i=0;i<M.add.n&&enemies.length<MAXE;i++){const a=rnd(0,TAU);enemies.push(mkEnemy(M.add.type,e.x+Math.cos(a)*50,e.y+Math.sin(a)*50))}
  if(M.ai==='stomp'){for(let i=0;i<10;i++){const a=i/10*TAU;eshots.push({x:e.x,y:e.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:7,dmg:9,life:4,c:'#ffb347'})}}}
 if(e.t2===undefined){}
 if(e.wind>0){e.wind-=dt;if(e.wind<=0)e.dash=.55}
 if(e.dash>0)e.dash-=dt}
function bossDeath(){grantNewEl();const B=G.bossDef,bx=G.boss.x,by=G.boss.y;G.bossesKilled++;const more=G.mode.rush&&G.bossesKilled<3;
 if(!more){G.bossDead=true;if(G.mode.rush)G.endAt=G.time+3.4;else{G.won=true;grantFuse('sup')}}
 for(const e of enemies)if(!e.boss&&!e.dead){e.dead=true;gems.push({x:e.x,y:e.y,v:e.xp,t:0,mag:true});burst(e.x,e.y,4,e.col,100,2)}
 eshots=[];hstrikes=[];burst(bx,by,70,B.c2,320,4);ringFx(bx,by,260,B.c2,1,'#fff');shake(14);G.flash={c:'#ffffff',a:.5};
 save.stats.bossKills[B.id]=(save.stats.bossKills[B.id]||0)+1;
 if(!save.unlocked.includes(B.drop)){save.unlocked.push(B.drop);G.unlockedNow.push(B.drop)}
 if(!save.seen.includes(B.drop))save.seen.push(B.drop);
 banner(`¡${B.n} ha caído! Suelta el elemento ${EL[B.drop].n}.`,EL[B.drop].c);saveSave();sfx('ult');
 if(more){G.nextBossAt=G.time+8;banner('Prepárate… llega otro jefe.','#ff6a7a')}else if(!G.mode.rush)banner('¡VICTORIA! Sigue jugando o termina desde Pausa.','#ffd24a');G.boss=null}
function spawnBoss(){G.rift=null;if(G.mode.rush){const pool=BOSSES.filter(b=>!G.fought.includes(b.id));G.bossDef=pick(pool.length?pool:BOSSES)}
 if(!G.mode.rush)G.bossDef=FINALB;const B=G.bossDef,a=rnd(0,TAU);G.fought.push(B.id);const e=mkEnemy('ogro',P.x+Math.cos(a)*520,P.y+Math.sin(a)*520);
 Object.assign(e,{boss:true,def:B,hp:B.hp*Math.max(.8,1+(G.danger-10)*.04)*(G.mode.rush?.55:1.5),r:B.r,sp:48,dmg:22,xp:0,col:B.c,elite:false,t1:5,t2:8,t3:14,enrage:false});e.mhp=e.hp;if(B.immortal){e.immortal=true;e.hp=e.mhp=1e9;e.sp=62;e.dmg=38;e.enrage=true;e.t1=4;e.t2=5;e.t3=11;G.finalEnd=G.time+FINAL_T;G.finalDmg=0}enemies.push(e);G.boss=e;G.bossSpawned=true;
 banner(B.immortal?`¡${B.n}! Es inmortal: hazle todo el daño que puedas en ${FINAL_T} s`:`¡${B.n} despierta!`,B.c2);sfx('boss');shake(12);G.flash={c:B.c2,a:.4}}
function bossAI(e,dt){e.t1-=dt;e.t2-=dt;e.t3-=dt;e.t4=(e.t4===undefined?3.5:e.t4)-dt;e.t5=(e.t5===undefined?9:e.t5)-dt;
 if(!e.enrage&&e.hp<e.mhp*.6){e.enrage=true;e.sp*=1.35;banner('¡El jefe se enfurece!','#ff6a7a');shake(8)}
 const k=e.enrage?.62:.85,s=e.duel?1.35:1+Math.min(1.6,G.time/900);
 if(e.t1<=0){e.t1=5*k;const n=e.enrage?3:2;for(let i=0;i<n;i++){const o=i?rnd(0,TAU):0,rr=i?rnd(60,170):0;hstrikes.push({x:P.x+Math.cos(o)*rr,y:P.y+Math.sin(o)*rr,r:120,t:1.0,max:1.0,dmg:Math.round(30*s)})}}
 if(e.t2<=0){e.t2=7*k;const n=e.enrage?26:18;for(let i=0;i<n;i++){const a=i/n*TAU+T;eshots.push({x:e.x,y:e.y,vx:Math.cos(a)*185,vy:Math.sin(a)*185,r:7,dmg:Math.round(12*s),life:5,c:e.def.c2})}sfx('cast')}
 if(e.t4<=0){e.t4=3.2*k;const a0=Math.atan2(P.y-e.y,P.x-e.x),n=e.enrage?5:3;for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*.16;eshots.push({x:e.x,y:e.y,vx:Math.cos(a)*260,vy:Math.sin(a)*260,r:8,dmg:Math.round(14*s),life:4,c:e.def.c2})}}
 if(e.t5<=0){e.t5=11*k;e.dash=.6;e.ddx=(P.x-e.x)/(Math.hypot(P.x-e.x,P.y-e.y)||1);e.ddy=(P.y-e.y)/(Math.hypot(P.x-e.x,P.y-e.y)||1);e.bdash=.6}
 if(e.bdash>0){e.bdash-=dt;e.x+=e.ddx*420*dt;e.y+=e.ddy*420*dt}
 if(e.t3<=0){e.t3=12*k;if(!e.duel)for(let i=0;i<10&&enemies.length<MAXE;i++){const a=i/10*TAU;enemies.push(mkEnemy(pickType(Math.min(G.danger,6)),e.x+Math.cos(a)*70,e.y+Math.sin(a)*70))}}}
function separate(){const cell=30,grid=new Map();
 for(const e of enemies){if(e.dead)continue;const k=Math.floor(e.x/cell)*100003+Math.floor(e.y/cell);let a=grid.get(k);if(!a){a=[];grid.set(k,a)}a.push(e)}
 for(const e of enemies){if(e.dead||e.boss||e.mini)continue;const cx=Math.floor(e.x/cell),cy=Math.floor(e.y/cell);
  for(let ox=-1;ox<=1;ox++)for(let oy=-1;oy<=1;oy++){const a=grid.get((cx+ox)*100003+cy+oy);if(!a)continue;
   for(const o of a){if(o.id<=e.id)continue;const dx=o.x-e.x,dy=o.y-e.y,d2=dx*dx+dy*dy,m=(e.r+o.r)*.75;if(d2<m*m&&d2>.01){const d=Math.sqrt(d2),push=(m-d)*.35;const px=dx/d*push,py=dy/d*push;e.x-=px;e.y-=py;if(!o.boss&&!o.mini){o.x+=px;o.y+=py}}}}}}
function updateEnemies(dt){
 for(const e of enemies){if(e.dead)continue;const S=e.st;
  e.flash=Math.max(0,e.flash-dt);e.tagT=Math.max(0,e.tagT-dt);
  for(const k of ['burn','wet','freeze','slow','stun','root','blind','weak','poison'])if(S[k]>0)S[k]-=dt;
  if(S.poison>0){e.poiT=(e.poiT||0)+dt;if(e.poiT>=.5){e.poiT-=.5;const pe_=e.poiEl||'veneno';dot(e,6*dmgMultEl(pe_),pe_);if(e.dead)continue}}
  if(S.burn>0){e.burnT+=dt;if(Math.random()<dt*10*fxQ())addPart(e.x+rnd(-5,5),e.y,rnd(-8,8),-45,.5,2.4,e.big?'#ffb347':'#ff7a33');
   if(e.burnT>=.5){e.burnT-=.5;const base=(e.big?11:5.5)*dmgMultEl(e.burnEl);dot(e,base,e.burnEl);
    if(e.big){for(const o of enemies){if(o===e||o.dead||o.st.burn>0)continue;if(dist2(e.x,e.y,o.x,o.y)<sq(58+o.r)){o.st.burn=2.5;o.burnEl=e.burnEl}}}}}
  else e.big=false;
  if(e.dead)continue;
  let spd=e.sp;if(S.freeze>0||S.stun>0||S.root>0)spd=0;else{if(S.slow>0)spd*=.5;if(S.blind>0)spd*=.7;spd*=e.zs}e.zs=1;
  let dx=P.x-e.x,dy=P.y-e.y;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
  if(e.mini){miniAI(e,dt);if(e.wind>0)spd=0;if(e.dash>0&&spd>0){dx=e.ddx;dy=e.ddy;spd=e.sp*4.5}}
  if(S.blind>0){const a=Math.sin(T*3+e.id)*1.1,c=Math.cos(a),s=Math.sin(a);const nx=dx*c-dy*s,ny=dx*s+dy*c;dx=nx;dy=ny}
  if(e.wave){const w=Math.sin(T*4+e.id)*.6;const nx=dx-dy*w,ny=dy+dx*w;dx=nx;dy=ny}
  e.x+=dx*spd*dt+e.kx*dt;e.y+=dy*spd*dt+e.ky*dt;const f=Math.max(0,1-7*dt);e.kx*=f;e.ky*=f;
  if(e.boss)bossAI(e,dt);
  if(d>1150&&!e.boss&&!e.mini){const p=ringPos();e.x=p.x;e.y=p.y}
  e.cd-=dt;if(d<e.r+P.r&&e.cd<=0&&P.iframes<=0){damagePlayer(e.dmg*(S.blind>0?.5:1));e.cd=.5}}
 separate();
 enemies=enemies.filter(e=>!e.dead)}


/* ===== CLASIFICACIÓN ===== */
function addRank(){const m=G.mode.id||'normal';let sc;
 if(m==='normal')sc=G.finalDmg>0?10000+Math.round(G.finalDmg):Math.floor(G.time);
 else if(m==='infinito')sc=Math.floor(G.time);else if(m==='horda')sc=G.kills;else sc=G.bossesKilled*1000+Math.max(0,Math.round(900-G.time));
 if(sc<=0)return 0;
 if(G.finalDmg>save.stats.bestFinal)save.stats.bestFinal=Math.round(G.finalDmg);
 const e={m,sc,t:Math.floor(G.time),k:G.kills,l:P.lvl,e:P.els.map(p=>(EL[p.id]||{n:p.id}).n),d:Date.now()};
 save.rank.push(e);save.rank=rankTrim(save.rank);const l=save.rank.filter(x=>x.m===m).sort((p,q)=>q.sc-p.sc);const i=l.indexOf(save.rank.find(x=>x.d===e.d&&x.m===m));return i<0?0:i+1}
let rkMode='normal';
const rkScore=x=>x.m==='normal'?(x.sc>=10000?(x.sc-10000).toLocaleString('es-ES')+' de daño al jefe':'Sin llegar al jefe · '+fmtTime(x.sc)):x.m==='infinito'?fmtTime(x.sc):x.m==='horda'?x.sc+' bajas':x.sc>=3000?'3 jefes · '+fmtTime(900-(x.sc-3000)):x.sc+' pts';
function buildRank(){const names={normal:'Clásico',infinito:'Infinito',horda:'Horda',duelo:'Duelo'};
 $('rkTabs').innerHTML=Object.keys(names).map(k=>`<button class="tog${k===rkMode?' on':''}" data-m="${k}">${names[k]}</button>`).join(' ');
 const l=save.rank.filter(x=>x.m===rkMode).sort((p,q)=>q.sc-p.sc);
 $('rkList').innerHTML=l.length?l.map((x,i)=>`<div class="rw"><b>${i+1}º</b><span>${rkScore(x)}<small>${x.e.join(' · ')} · nivel ${x.l} · ${x.k} bajas · ${fmtTime(x.t)}</small></span><small>${new Date(x.d).toLocaleDateString()}</small></div>`).join(''):'<p class="msg">Aún no hay partidas en este modo.</p>';
 $('rkNote').textContent=rkMode==='normal'?'Clásico: gana quien más daño haga al Devorador Eterno (minuto 30).':'Se guardan tus 10 mejores partidas de cada modo.'}
const HELP=`<h3>Objetivo</h3><p>Sobrevive, mata enemigos, sube de nivel y elige mejoras. En el modo Clásico, al llegar al minuto 30 aparece el Devorador Eterno: es inmortal y tienes 90 s para hacerle todo el daño posible. Tu daño total queda en la Clasificación.</p>
<h3>Cómo moverte</h3><p>WASD o flechas (en móvil, el joystick). Tus elementos atacan solos al enemigo más cercano. P = pausa, F = fusionar, Q = Dash (los ataques de teletransporte ya no son automáticos: los activas tú; en móvil, el botón azul).</p>
<h3>Elementos nuevos</h3><ul><li>Empiezas con uno. Cada minijefe o jefe que mates te deja elegir un elemento nuevo (con algún elemento en nivel 3 o más).</li><li>Llevas como mucho 4 elementos a la vez.</li></ul>
<h3>Evolución</h3><p>Un elemento básico al máximo nivel puede evolucionar (Fuego → Fuego azul → Fuego negro…). Al evolucionar se reinician sus ataques y te quedas con 1.</p>
<h3>Fusiones</h3><ul><li>Entra en las grietas (portal morado) y vence al jefe del duelo: te da un Fragmento de fusión.</li><li>Pulsa F con un Fragmento para fusionar dos de tus elementos. Toda fusión es de exactamente 2 ingredientes y da un elemento nuevo, con nombre y ataques propios (las recetas están en el Grimorio).</li><li>Una fusión nace con 1 ataque: el resto lo desbloqueas al subir de nivel o con la opción «Desbloquear ataque». Sus ataques son distintos (bumeranes, minas, olas, agujeros negros…) y más potentes. +1 nivel, +60% de daño, recarga un 15% más rápida y libera un slot.</li><li>Con los 4 slots llenos y 5 Fragmentos, F te da un 5º slot.</li><li>El Corazón supremo (minuto 15 y al vencer al jefe final) fusiona dos fusiones en un elemento legendario. Es el último nivel: no se puede fusionar más.</li></ul>
<h3>Enemigos</h3><ul><li><b>Arqueros</b> y <b>hechiceros</b>: se quedan a distancia y disparan; acércate o esquiva.</li><li><b>Embestidores</b>: avisan con un «!» y se lanzan en línea recta; muévete de lado.</li><li><b>Tanques</b>: muy resistentes y no los empuja nada.</li></ul>
<h3>Estados (efectos sobre enemigos)</h3><ul><li><b>Quemadura</b> (fuego): daño poco a poco. Si está mojado, se convierte en vapor.</li><li><b>Mojado</b> (agua): el rayo le hace +60% de daño.</li><li><b>Congelado</b> (hielo): no se mueve; si le pegas con tierra se rompe y recibe doble.</li><li><b>Aturdido</b> (rayo, golpes fuertes): se queda quieto unos instantes.</li><li><b>Ralentizado</b> (barro, polen, tiempo): se mueve a la mitad.</li><li><b>Enraizado</b> (tierra, raíces): no puede avanzar.</li><li><b>Ciego</b> (luz): camina sin rumbo y falla.</li><li><b>Debilitado</b> (sangre, muerte): recibe +25% de daño.</li><li><b>Veneno</b> (naturaleza): daño continuo.</li></ul>
<h3>Objetos del mapa</h3><ul><li><b>Imán</b>: atrae toda la experiencia.</li><li><b>Chuleta</b>: cura vida.</li><li><b>Potenciador</b>: +50% de daño unos segundos.</li></ul>
<h3>Minimapa y flechas</h3><p>El círculo de arriba a la derecha muestra jefes (rojo), minijefes (naranja), grietas (morado) y objetos (verde). Las flechas en el borde de la pantalla te indican hacia dónde ir.</p>`;

/* ===== bucle principal del juego ===== */
function updateGame(dt){
 G.time+=dt;
 const nd=1+Math.floor(G.time/50);if(nd>G.danger){G.danger=nd;banner(`¡La dificultad aumenta! Nivel ${nd}`,DANGER_COLS[Math.min(Math.floor((nd-1)/3),7)]);shake(3)}
 let ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),iy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 if(joy.active){ix=joy.x;iy=joy.y}
 const m=Math.hypot(ix,iy);P.moving=m>.05;if(m>1){ix/=m;iy/=m}
 if(P.moving){P.x+=ix*P.sp*dt;P.y+=iy*P.sp*dt;if(Math.abs(ix)>.1)P.sgn=ix>0?1:-1;P.dir=Math.atan2(iy,ix)}
 if(P.tmp&&G.time>=P.tmp.until)P.tmp=null;P.iframes=Math.max(0,P.iframes-dt);P.hurtT=Math.max(0,P.hurtT-dt);if(P.regen&&P.hp<P.mhp)P.hp=Math.min(P.mhp,P.hp+P.regen*dt);
 near.length=0;for(const e of enemies){if(e.dead)continue;e.d2=dist2(e.x,e.y,P.x,P.y);if(e.d2<sq(520))near.push(e)}near.sort((a,b)=>a.d2-b.d2);{const tg=near[0],ta=tg?Math.atan2(tg.y-P.y,tg.x-P.x):P.dir;P.aimT=tg||null;P.aimA=P.aimA===undefined?ta:P.aimA+angDiff(ta,P.aimA)*Math.min(1,dt*14)}
 spawnDirector(dt);updateAttacks(dt);
 updateEnemies(dt);updateProjs(dt);updateZones(dt);updateStrikes(dt);updateOrbits(dt);updateAllies(dt);updateEShots(dt);updateSched();updateGems(dt);updatePickups(dt);updateFx(dt);ambient(dt);riftTick(dt);clampDuel();
 cam.x=P.x-W/2;cam.y=P.y-H/2;
 if(P.hp<=0&&G.duel&&G.duelRes!==true){G.duelRes=false;P.hp=Math.max(1,P.mhp*.35)}
 if(P.hp<=0){if(P.revive>0){P.revive--;P.hp=P.mhp*.5;P.iframes=2.5;banner('¡La Pluma de Fénix te revive!','#ffd24a');ringFx(P.x,P.y,300,'#ffd24a',.8,'#fff');burst(P.x,P.y,40,'#ffd24a',240,3);shake(8);sfx('ult')}else{P.hp=0;endRun(false);return}}
 if(G.finalEnd&&!G.endAt&&G.time>=G.finalEnd){G.won=true;G.endAt=G.time+3;banner(`¡Tiempo! Daño al jefe: ${Math.round(G.finalDmg).toLocaleString('es-ES')}`,'#ffd24a');ringFx(P.x,P.y,300,'#ffd24a',.8,'#fff')}
 if(!G.supGiven&&G.time>=900&&!G.mode.rush&&!G.duel){G.supGiven=true;grantFuse('sup')}
 if(G.endAt&&G.time>=G.endAt){endRun(true);return}
 if(G.duelRes!==null)finishDuel();
 if(scene==='play'&&G.newEl>0&&P.els.length>=MAXSLOTS)G.newEl=0;
 if(scene==='play'&&(G.pendingPicks.length||newElReady()||G.pendingRelics>0||G.pendingLevels>0||G.autoFuse))nextPending()}

