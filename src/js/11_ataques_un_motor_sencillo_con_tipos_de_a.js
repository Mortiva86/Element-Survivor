/* =====================================================================
   12. ATAQUES (un motor sencillo con "tipos" de ataque)
   ===================================================================== */
function projSpawn(o){projs.push(Object.assign({hits:new Set(),dead:false,pierce:0,kb:0},o))}
function denseSpot(){const pool=near.slice(0,40);if(!pool.length)return{x:P.x+Math.cos(P.dir)*120,y:P.y+Math.sin(P.dir)*120};let best=pool[0],bc=-1;
 for(const a of pool){let c=0;for(const b of pool)if(dist2(a.x,a.y,b.x,b.y)<10000)c++;if(c>bc){bc=c;best=a}}return{x:best.x,y:best.y}}
function canFire(a){if(!near.length)return false;
 switch(a.k){case 'nova':return near[0].d2<sq(a.r*P.areaM+50);case 'orbit':return near[0].d2<sq(320);case 'summon':return near[0].d2<sq(380);case 'beam':return near[0].d2<sq(a.len*P.areaM);default:return true}}
const SKINN={'Árbol espinoso':'tree','Espectro aliado':'ghost','Clon de tinta':'ink','Obra maestra':'ink','Demonio menor':'imp','Invocación':'imp','Esqueleto aliado':'skeleton','Esqueleto':'skeleton','Resurrección de los caídos':'skeleton','Danza macabra':'skeleton','Legión de sombras':'wraith','Manada':'wolf','Guardián del bosque':'ent','Ira de la naturaleza':'ent','Gólem':'stone'};
const SKINF={fire:'imp',water:'drop',ice:'crystal',earth:'stone',metal:'crystal',wind:'sprite',elec:'orb',light:'angel',dark:'ghost',nature:'tree',poison:'shroom',cosmic:'star'};
function skinFor(a,el,kind){return a.skin||SKINN[a.n]||(kind==='golem'?'stone':(SKINF[famOf(el)]||'tree'))}
function castAttack(pe,idx){
 const e=EL[pe.id],a=getAtk(pe.id,idx),el=pe.id,mult=dmgMultEl(el),dmg=(a.dmg||0)*mult,ar=P.areaM,tgt=near[0];
 const ax=tgt?Math.atan2(tgt.y-P.y,tgt.x-P.x):P.dir,fm=famOf(el);
 if(a.cost){if(P.hp<=a.cost+6)return false;P.hp-=a.cost;floatTxt(P.x,P.y-20,'-'+a.cost,'#ff6a7a',14,.7)}
 sigAt(el,P.x,P.y,7,150);
 switch(a.k){
  case 'proj':{const n=(a.cnt||1)+P.extra;for(let i=0;i<n;i++){const ang=ax+(i-(n-1)/2)*(a.spread||.17);
    projSpawn({x:P.x,y:P.y,vx:Math.cos(ang)*a.sp,vy:Math.sin(ang)*a.sp,r:a.r*(a.shape==='wave'?ar:1),dmg,life:a.life,pierce:a.pierce||0,el,st:a.st,kb:a.kb||0,fx:a.shape||a.fx||'orb',c:e.c,c2:e.c2,leave:a.leave,mult,ang,fam:fm})}
   sfx('cast');break}
  case 'arc':{const range=a.range*ar,half=a.ang*Math.PI/360;
   for(const en of enemies){if(en.dead)continue;const dx=en.x-P.x,dy=en.y-P.y,d=Math.hypot(dx,dy);if(d<range+en.r&&(Math.abs(angDiff(Math.atan2(dy,dx),ax))<half||d<en.r+22))hurt(en,dmg,el,a.st,a.kb||0,dx,dy)}
   fxs.push({t:'arc',x:P.x,y:P.y,a:ax,range,half,life:.3,max:.3,c:e.c,c2:e.c2,fam:fm});sfx('cast');break}
  case 'nova':{const r=a.r*ar;hurtArea(P.x,P.y,r,dmg,el,a.st,a.kb||0);fxs.push({t:'nova',x:P.x,y:P.y,r,life:.6,max:.6,c:e.c,c2:e.c2,fam:fm,sd:Math.random()*100});burst(P.x,P.y,26,e.c,r*1.2,3);sigAt(el,P.x,P.y,18,r*1.1);shake(5);sfx('boom');break}
  case 'zone':{let x=P.x,y=P.y;if(a.at==='ahead'){x=P.x+Math.cos(ax)*(a.r*ar*.7+60);y=P.y+Math.sin(ax)*(a.r*ar*.7+60)}else if(a.at==='dense'){const d=denseSpot();x=d.x;y=d.y}
   zoneSpawn({x,y,r:a.r*ar,life:a.life,tick:a.tick||0,tdmg:(a.tdmg||0)*mult,st:a.st,slow:a.slow||0,pull:a.pull||0,push:a.push||0,solid:!!a.solid,attach:!!a.attach,chase:!!a.chase,el,fx:a.fx||'zone',c:e.c,c2:e.c2,fam:fm});
   if(a.solid&&a.dmg){hurtArea(x,y,a.r*ar,dmg,el,{stun:1.2},200);shake(4)}sfx('cast');break}
  case 'strike':{const n=a.cnt+(a.cnt>1?P.extra:0);let pool=near.slice(0,Math.max(n*3,14));if(a.pick==='rand')pool=pool.sort(()=>Math.random()-.5);else if(a.pick==='strong')pool=pool.sort((x,y)=>y.hp-x.hp);
   for(let i=0;i<Math.min(n,pool.length);i++){const t=pool[i];strikes.push({x:t.x,y:t.y,r:a.r*ar,t:a.delay,max:a.delay,dmg,el,st:a.st,kb:a.kb||0,fx:a.fx,c:e.c,c2:e.c2,follow:t,fam:fm,sd:Math.random()*100})}sfx('cast');break}
  case 'chain':{if(!tgt)return false;const hits=new Set(),jumps=a.jumps+P.extra;let cur=tgt;const pts=[{x:P.x,y:P.y},{x:cur.x,y:cur.y}];hits.add(cur);hurt(cur,dmg,el,a.st,0,0,0);
   for(let j=0;j<jumps;j++){let best=null,bd=sq(a.range*ar);for(const en of enemies){if(en.dead||hits.has(en))continue;const d=dist2(cur.x,cur.y,en.x,en.y);if(d<bd){bd=d;best=en}}
    if(!best)break;hits.add(best);pts.push({x:best.x,y:best.y});hurt(best,dmg,el,a.st,0,0,0);cur=best}
   fxs.push({t:'bolt',pts,life:.28,max:.28,c:e.c,c2:e.c2,fam:fm});sfx('cast');break}
  case 'beam':{const len=a.len*ar,w=a.w*ar,cx=Math.cos(ax),cy=Math.sin(ax);
   for(const en of enemies){if(en.dead)continue;const dx=en.x-P.x,dy=en.y-P.y,t=dx*cx+dy*cy,pp=Math.abs(-dx*cy+dy*cx);if(t>0&&t<len+en.r&&pp<w/2+en.r)hurt(en,dmg,el,a.st,0,dx,dy)}
   fxs.push({t:'beam',x:P.x,y:P.y,a:ax,len,w,life:.32,max:.32,c:e.c,c2:e.c2,fam:fm});sfx('cast');break}
  case 'orbit':{orbits=orbits.filter(o=>!(o.el===el&&o.idx===idx));orbits.push({el,idx,n:a.cnt+P.extra,rad:a.rad*ar,life:a.life,max:a.life,ang:0,dmg,tick:a.tick,kb:a.kb||0,st:a.st,hit:new Map(),c:e.c,c2:e.c2,fam:fm});sfx('cast');break}
  case 'summon':{if(a.ally==='golem'){allies=allies.filter(x=>x.k!=='golem');allies.push({k:'golem',skin:skinFor(a,el,'golem'),x:P.x+30,y:P.y,life:a.life,max:a.life,dmg,atkT:.6,el,c:e.c,c2:e.c2,r:20})}
   else{allies=allies.filter(x=>x.k!=='turret'||allies.filter(y=>y.k==='turret').length<2);allies.push({k:'turret',skin:skinFor(a,el,'turret'),x:P.x+Math.cos(ax)*40,y:P.y+Math.sin(ax)*40,life:a.life,max:a.life,dmg,atkT:.3,el,c:e.c,c2:e.c2,r:14})}
   ringFx(P.x,P.y,70,e.c,.5,e.c2);sfx('boom');break}
  case 'sweep':{projSpawn({x:P.x,y:P.y,vx:Math.cos(ax)*a.sp,vy:Math.sin(ax)*a.sp,r:a.r*ar,dmg,life:a.life,pierce:999,el,st:a.st,kb:60,fx:'phoenix',c:e.c,c2:e.c2,trail:a.trail,trailT:0,mult,ang:ax,fam:fm});break}
  case 'rain':{const n=a.cnt;for(let i=0;i<n;i++)sched.push({t:G.time+i*(a.over/n),fn:()=>{
    let x,y;const live=enemies.filter(q=>!q.dead&&dist2(q.x,q.y,P.x,P.y)<sq(Math.max(W,H)*.8));
    if(live.length&&Math.random()<.65){const q=pick(live);x=q.x;y=q.y}else{x=P.x+rnd(-W/2,W/2);y=P.y+rnd(-H/2,H/2)}
    strikes.push({x,y,r:a.r*ar,t:.35,max:.35,dmg,el,st:a.st,kb:60,fx:a.fx,c:e.c,c2:e.c2,fam:fm,sd:Math.random()*100})}});
   break}
  case 'freezeall':{const r=a.r;for(const en of enemies){if(en.dead||dist2(en.x,en.y,P.x,P.y)>r*r)continue;addStatus(en,'freeze',a.dur,el)}
   G.freezeTint=a.dur;ringFx(P.x,P.y,500,e.c,.8,e.c2);
   sched.push({t:G.time+a.dur,fn:()=>{for(const en of enemies){if(en.dead||dist2(en.x,en.y,P.x,P.y)>r*r)continue;en.st.freeze=0;hurt(en,dmg,el,null,120,en.x-P.x,en.y-P.y);burst(en.x,en.y,5,e.c2,120,2.5)}shake(8);sfx('boom')}});break}
  case 'buff':{P.tmp={m:a.mult||1,ls:a.ls||0,arm:a.arm||0,crit:a.crit||0,until:G.time+a.dur};if(a.inv)P.iframes=Math.max(P.iframes,a.inv);
   ringFx(P.x,P.y,70,e.c,.6,e.c2);burst(P.x,P.y,18,e.c2,160,3);floatTxt(P.x,P.y-30,a.n,e.c2,15,1.2);sfx('fusion');break}
  case 'heal':{const h=P.mhp*(a.pct||0);P.hp=Math.min(P.mhp,P.hp+h);if(a.dmg&&a.r)hurtArea(P.x,P.y,a.r*ar,dmg,el,a.st,a.kb||150);
   ringFx(P.x,P.y,a.r?a.r*ar:80,e.c,.6,e.c2);burst(P.x,P.y,20,e.c2,170,3);floatTxt(P.x,P.y-30,'+'+Math.round(h),'#8affb0',16,1);sfx('fusion');break}
  case 'blink':{let dx=Math.cos(P.dir),dy=Math.sin(P.dir);if(!P.moving&&tgt){dx=-Math.cos(ax);dy=-Math.sin(ax)}
   const ox=P.x,oy=P.y;if(a.dmg)hurtArea(ox,oy,a.r*ar,dmg,el,a.st,200);P.x+=dx*a.dist;P.y+=dy*a.dist;P.iframes=Math.max(P.iframes,.4);
   if(a.dmg)hurtArea(P.x,P.y,a.r*ar,dmg,el,a.st,200);ringFx(ox,oy,a.r,e.c,.4,e.c2);ringFx(P.x,P.y,a.r,e.c2,.4,e.c);burst(ox,oy,14,e.c,140,3);burst(P.x,P.y,14,e.c2,140,3);sfx('boom');break}
 }
 return true}
function zoneSpawn(o){zones.push(Object.assign({t:0,max:o.life,sd:Math.floor(Math.random()*1000)},o))}
function tryUlt(){}
function updateAttacks(dt){
 for(const pe of P.els){for(let i=0;i<4;i++){if(!pe.own[i])continue;pe.cds[i]-=dt;if(pe.cds[i]>0)continue;const a=getAtk(pe.id,i);
  if(canFire(a)){if(castAttack(pe,i)!==false){pe.cds[i]=a.cd*cdMult(pe)*(1+Math.random()*.05);if(i===3){const e=EL[pe.id];G.flash={c:e.c,a:.3};shake(9);sfx('ult');banner(`★ ¡${a.n}! ★`,'#ffd24a')}}}}}}

