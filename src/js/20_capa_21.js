/* =====================================================================
   CAPA 21 · ataques de fusión DISTINTOS: 10 mecánicas nuevas (nada de "cae del cielo" u "orbes alrededor").
   boom=bumerán · salvo=misiles teledirigidos · mines=minas · spiral=espiral de balas · tide=muro de ola
   quake=fila de erupciones · hole=agujero negro viajero · bounce=bolas rebotantes · bombs=bombas al caminar · tether=lazos
   ===================================================================== */
(function(){
const YE=[];window.__YE=YE;
const GLF={fire:'flame',water:'drop',ice:'shard',earth:'shard',metal:'shard',wind:'spiral',elec:'bolt',light:'sun',dark:'eye',nature:'leaf',poison:'fang',cosmic:'star'};
const Y=(v,n,d,st,o)=>A(n,d,'y',Object.assign({v},o||{},st?{st}:{}));
const _cy=castAttack;
castAttack=function(pe,idx){const a=EL[pe.id].atk[idx];if(!a||a.k!=='y')return _cy(pe,idx);
 if(a.cost){if(P.hp<=a.cost+6)return false;P.hp-=a.cost;floatTxt(P.x,P.y-20,'-'+a.cost,'#ff6a7a',14,.7)}
 const e=EL[pe.id],el=pe.id,mult=dmgMultEl(el),dmg=(a.dmg||0)*mult,ar=P.areaM,tgt=near[0],ax=tgt?Math.atan2(tgt.y-P.y,tgt.x-P.x):P.dir,fam=famOf(el),g=a.g||GLF[fam]||'star';
 const B={el,dmg,st:a.st,c:e.c,c2:e.c2,g,mult,fam};
 switch(a.v){
  case 'boom':{const n=(a.cnt||1)+(P.extra>1?1:0);for(let i=0;i<n;i++)YE.push(Object.assign({k:'boom',x:P.x,y:P.y,ang:ax+(i-(n-1)/2)*.6,sp:a.sp||520,r:(a.r||24)*ar,dist:a.dist||320,trav:0,back:false,hit:new Map(),rot:0,life:8,kb:a.kb||90},B));break}
  case 'salvo':{const n=(a.cnt||5)+P.extra*2,pool=near.slice(0,16);for(let i=0;i<n;i++)YE.push(Object.assign({k:'msl',x:P.x,y:P.y,ang:ax+rnd(-1.6,1.6),sp:a.sp||360,turn:a.turn||5,tg:pool.length?pool[i%pool.length]:null,r:(a.r||55)*ar,life:2.4,t:-i*.07,kb:a.kb||160},B));break}
  case 'mines':{const n=(a.cnt||3)+P.extra;for(let i=0;i<n;i++){const an=rnd(0,TAU),d=rnd(50,150);YE.push(Object.assign({k:'mine',x:P.x+Math.cos(an)*d,y:P.y+Math.sin(an)*d,t:0,arm:a.arm||.6,life:a.life||9,r:(a.r||80)*ar,kb:a.kb||200},B))}break}
  case 'spiral':YE.push(Object.assign({k:'spi',life:a.life||3,acc:0,rate:a.rate||.09,arms:a.arms||2,ang:rnd(0,TAU),spin:a.spin||2.4,sp:a.sp||320,r:a.r||7,pierce:a.pierce||0},B));break;
  case 'tide':YE.push(Object.assign({k:'tide',x:P.x+Math.cos(ax)*30,y:P.y+Math.sin(ax)*30,ang:ax,sp:a.sp||340,life:a.life||1.7,max:a.life||1.7,w:(a.w||260)*ar,th:a.th||30,hit:new Set(),kb:a.kb||420},B));break;
  case 'quake':{const n=(a.cnt||6)+P.extra,gap=a.gap||.1,step=a.step||62;for(let i=0;i<n;i++){const d=40+i*step,dl=.35+i*gap;strikes.push({x:P.x+Math.cos(ax)*d,y:P.y+Math.sin(ax)*d,r:(a.r||46)*ar,t:dl,max:dl,dmg,el,st:a.st,kb:a.kb||120,fx:a.fx||'spike',c:e.c,c2:e.c2,fam,sd:Math.random()*100})}break}
  case 'hole':YE.push(Object.assign({k:'hole',x:P.x+Math.cos(ax)*120,y:P.y+Math.sin(ax)*120,life:a.life||3.5,max:a.life||3.5,r:(a.r||140)*ar,pull:a.pull||280,sp:a.sp||110,t:0,bm:a.bm||4,kb:a.kb||260},B));break;
  case 'bounce':{const n=(a.cnt||2)+P.extra;for(let i=0;i<n;i++){const an=ax+i*TAU/n+rnd(-.3,.3),sp=a.sp||420;YE.push(Object.assign({k:'bnc',x:P.x,y:P.y,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,R:(a.R||260)*ar,r:a.r||16,life:a.life||6,hit:new Map(),kb:a.kb||100},B))}break}
  case 'bombs':YE.push(Object.assign({k:'bmb',life:a.life||6,acc:0,gap:a.gap||.5,delay:a.delay||.9,r:(a.r||62)*ar,kb:a.kb||160,fx:a.fx||'lava'},B));break;
  case 'tether':YE.push(Object.assign({k:'tth',life:a.life||4,max:a.life||4,n:(a.cnt||4)+P.extra,len:(a.len||280)*ar,tick:a.tick||.3,t:0,tg:[]},B));break;
 }
 ringFx(P.x,P.y,50,e.c,.35,e.c2);sfx('cast');return true};
/* actualización */
const _upy=updateProjs;updateProjs=function(dt){_upy(dt);if(G&&G.time<.3)YE.length=0;
 for(const q of YE){
  if(q.k==='boom'){q.life-=dt;q.rot+=dt*14;
   if(!q.back){q.x+=Math.cos(q.ang)*q.sp*dt;q.y+=Math.sin(q.ang)*q.sp*dt;q.trav+=q.sp*dt;if(q.trav>=q.dist)q.back=true}
   else{const dx=P.x-q.x,dy=P.y-q.y,d=Math.hypot(dx,dy)||1;q.ang=Math.atan2(dy,dx);q.x+=dx/d*q.sp*1.15*dt;q.y+=dy/d*q.sp*1.15*dt;if(d<28)q.dead=1}
   if(Math.random()<dt*40*fxQ())addPart(q.x,q.y,rnd(-30,30),rnd(-30,30),.3,3,q.c);
   for(const e of enemies){if(e.dead||(q.hit.get(e)||0)>G.time)continue;if(dist2(q.x,q.y,e.x,e.y)<sq(q.r+e.r)){q.hit.set(e,G.time+.4);hurt(e,q.dmg,q.el,q.st,q.kb,Math.cos(q.ang),Math.sin(q.ang));burst(q.x,q.y,3,q.c,110,2)}}
   if(q.life<=0)q.dead=1}
  else if(q.k==='msl'){q.t+=dt;if(q.t<0)continue;q.life-=dt;
   if(!q.tg||q.tg.dead){let b=null,bd=1e12;for(const e of enemies){if(e.dead)continue;const d=dist2(q.x,q.y,e.x,e.y);if(d<bd){bd=d;b=e}}q.tg=b}
   if(q.tg)q.ang+=clamp(angDiff(Math.atan2(q.tg.y-q.y,q.tg.x-q.x),q.ang),-q.turn*dt,q.turn*dt);
   q.x+=Math.cos(q.ang)*q.sp*dt;q.y+=Math.sin(q.ang)*q.sp*dt;if(Math.random()<dt*50*fxQ())addPart(q.x,q.y,0,0,.4,2.5,q.c2);
   let go=q.life<=0;if(!go&&q.tg&&dist2(q.x,q.y,q.tg.x,q.tg.y)<sq(q.tg.r+10))go=true;
   if(go){hurtArea(q.x,q.y,q.r,q.dmg,q.el,q.st,q.kb);ringFx(q.x,q.y,q.r,q.c,.3,q.c2);burst(q.x,q.y,8,q.c,150,2.5);q.dead=1}}
  else if(q.k==='mine'){q.t+=dt;let go=q.t>=q.life;if(!go&&q.t>q.arm){const rr=q.r*.7;for(const e of enemies){if(!e.dead&&dist2(q.x,q.y,e.x,e.y)<sq(rr+e.r)){go=true;break}}}
   if(go){hurtArea(q.x,q.y,q.r,q.dmg,q.el,q.st,q.kb);ringFx(q.x,q.y,q.r,q.c,.4,q.c2);burst(q.x,q.y,14,q.c,190,3);shake(3);sfx('boom');q.dead=1}}
  else if(q.k==='spi'){q.life-=dt;q.ang+=q.spin*dt;q.acc+=dt;
   while(q.acc>=q.rate){q.acc-=q.rate;for(let i=0;i<q.arms;i++){const an=q.ang+i*TAU/q.arms;projSpawn({x:P.x,y:P.y,vx:Math.cos(an)*q.sp,vy:Math.sin(an)*q.sp,r:q.r,dmg:q.dmg,life:1.2,pierce:q.pierce,el:q.el,st:q.st,kb:40,fx:'orb',c:q.c,c2:q.c2,mult:q.mult,ang:an,fam:q.fam})}}
   if(q.life<=0)q.dead=1}
  else if(q.k==='tide'){q.life-=dt;q.x+=Math.cos(q.ang)*q.sp*dt;q.y+=Math.sin(q.ang)*q.sp*dt;const fx_=Math.cos(q.ang),fy=Math.sin(q.ang);
   for(const e of enemies){if(e.dead||q.hit.has(e))continue;const dx=e.x-q.x,dy=e.y-q.y,fw=dx*fx_+dy*fy,lt=-dx*fy+dy*fx_;if(Math.abs(fw)<q.th+e.r&&Math.abs(lt)<q.w/2+e.r){q.hit.add(e);hurt(e,q.dmg,q.el,q.st,q.kb,fx_,fy)}}
   if(Math.random()<dt*60*fxQ()){const l=rnd(-q.w/2,q.w/2);addPart(q.x-fy*l,q.y+fx_*l,rnd(-20,20),rnd(-20,20),.4,3,q.c)}
   if(q.life<=0)q.dead=1}
  else if(q.k==='hole'){q.life-=dt;q.t+=dt;const tg=near[0];if(tg){const dx=tg.x-q.x,dy=tg.y-q.y,d=Math.hypot(dx,dy)||1;q.x+=dx/d*q.sp*dt;q.y+=dy/d*q.sp*dt}
   const tk=q.t>=.25;if(tk)q.t-=.25;
   for(const e of enemies){if(e.dead)continue;const dx=e.x-q.x,dy=e.y-q.y,d2=dx*dx+dy*dy;if(d2>sq(q.r+e.r))continue;const d=Math.sqrt(d2)||1;if(!e.boss){const f=Math.min(q.pull*dt,d);e.x-=dx/d*f;e.y-=dy/d*f}if(tk)hurt(e,q.dmg,q.el,q.st,0,0,0)}
   if(q.life<=0){hurtArea(q.x,q.y,q.r*1.15,q.dmg*q.bm,q.el,q.st,q.kb);ringFx(q.x,q.y,q.r*1.3,q.c,.5,q.c2);burst(q.x,q.y,26,q.c,260,3);shake(7);sfx('boom');q.dead=1}}
  else if(q.k==='bnc'){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;const dx=q.x-P.x,dy=q.y-P.y,d=Math.hypot(dx,dy)||1;
   if(d>q.R){const nx=dx/d,ny=dy/d,dot=q.vx*nx+q.vy*ny;if(dot>0){q.vx-=2*dot*nx;q.vy-=2*dot*ny}q.x=P.x+nx*q.R;q.y=P.y+ny*q.R;burst(q.x,q.y,4,q.c2,90,2)}
   for(const e of enemies){if(e.dead||(q.hit.get(e)||0)>G.time)continue;if(dist2(q.x,q.y,e.x,e.y)<sq(q.r+e.r)){q.hit.set(e,G.time+.35);hurt(e,q.dmg,q.el,q.st,q.kb,q.vx,q.vy);burst(q.x,q.y,3,q.c,100,2)}}
   if(q.life<=0)q.dead=1}
  else if(q.k==='bmb'){q.life-=dt;q.acc+=dt;if(q.acc>=q.gap){q.acc=0;strikes.push({x:P.x,y:P.y,r:q.r,t:q.delay,max:q.delay,dmg:q.dmg,el:q.el,st:q.st,kb:q.kb,fx:q.fx,c:q.c,c2:q.c2,fam:q.fam,sd:Math.random()*100})}if(q.life<=0)q.dead=1}
  else if(q.k==='tth'){q.life-=dt;q.t+=dt;if(q.t>=q.tick){q.t-=q.tick;q.tg=near.filter(e=>!e.dead&&e.d2<sq(q.len)).slice(0,q.n);for(const e of q.tg)hurt(e,q.dmg,q.el,q.st,0,0,0)}
   q.tg=q.tg.filter(e=>!e.dead&&dist2(P.x,P.y,e.x,e.y)<sq(q.len+60));if(q.life<=0)q.dead=1}}
 for(let i=YE.length;i--;)if(YE[i].dead)YE.splice(i,1)};
/* dibujo */
const _dg2=drawGlowLayer;drawGlowLayer=function(){_dg2();const g=ctx;g.save();
 for(const q of YE){
  if(q.k==='boom'){gl(q.x,q.y,q.r*3,q.c,.3);g.globalAlpha=1;glyph(g,q.g,q.x,q.y,q.r*1.2,q.c,q.c2,q.rot)}
  else if(q.k==='msl'){if(q.t<0)continue;gl(q.x,q.y,18,q.c,.35);g.globalAlpha=1;glyph(g,q.g,q.x,q.y,7,q.c,q.c2,q.ang)}
  else if(q.k==='mine'){const arm=q.t>q.arm,p=Math.sin(T*(arm?9:3))*.5+.5;gl(q.x,q.y,q.r*.5,q.c,.1+.18*p);g.globalAlpha=arm?.5+.4*p:.35;g.strokeStyle=q.c2;g.lineWidth=2;g.setLineDash([5,5]);g.beginPath();g.arc(q.x,q.y,q.r*.7,0,TAU);g.stroke();g.setLineDash([]);g.globalAlpha=1;glyph(g,q.g,q.x,q.y,9,q.c,q.c2,T)}
  else if(q.k==='tide'){const f=Math.min(1,q.life*2),fx_=Math.cos(q.ang),fy=Math.sin(q.ang),x1=q.x+fy*q.w/2,y1=q.y-fx_*q.w/2,x2=q.x-fy*q.w/2,y2=q.y+fx_*q.w/2;
   g.lineCap='round';g.globalAlpha=.35*f;g.strokeStyle=q.c;g.lineWidth=q.th*1.6;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.globalAlpha=.9*f;g.strokeStyle=q.c2;g.lineWidth=5;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
   for(let i=0;i<=6;i++){const l=-q.w/2+q.w*i/6;g.globalAlpha=f;glyph(g,q.g,q.x-fy*l,q.y+fx_*l,11,q.c,q.c2,T*3+i)}gl(q.x,q.y,q.w*.6,q.c,.1*f)}
  else if(q.k==='hole'){const f=Math.min(1,q.life*2,(q.max-q.life)*3+.2);g.globalAlpha=.55*f;const gr=g.createRadialGradient(q.x,q.y,2,q.x,q.y,q.r);gr.addColorStop(0,'#000');gr.addColorStop(.55,rgba(q.c,.5));gr.addColorStop(1,rgba(q.c,0));g.fillStyle=gr;g.beginPath();g.arc(q.x,q.y,q.r,0,TAU);g.fill();
   g.strokeStyle=q.c2;g.lineWidth=2;for(let i=0;i<3;i++){g.globalAlpha=.6*f;g.beginPath();g.arc(q.x,q.y,q.r*(.3+.2*i),T*4+i*2,T*4+i*2+3.2);g.stroke()}g.globalAlpha=1;glyph(g,q.g,q.x,q.y,12,q.c,q.c2,T*6)}
  else if(q.k==='bnc'){gl(q.x,q.y,q.r*3,q.c,.3);g.globalAlpha=1;glyph(g,q.g,q.x,q.y,q.r*1.2,q.c,q.c2,T*5)}
  else if(q.k==='tth'){const f=Math.min(1,q.life*2);g.strokeStyle=q.c2;g.lineWidth=2.5;g.shadowColor=q.c;g.shadowBlur=10;for(const e of q.tg){g.globalAlpha=.55*f+.3*Math.random();g.beginPath();g.moveTo(P.x,P.y);g.quadraticCurveTo((P.x+e.x)/2+rnd(-8,8),(P.y+e.y)/2+rnd(-8,8),e.x,e.y);g.stroke();g.globalAlpha=1;glyph(g,q.g,e.x,e.y,6,q.c,q.c2,T*4)}g.shadowBlur=0}
  else if(q.k==='spi'){gl(P.x,P.y,30,q.c,.2);g.globalAlpha=1;for(let i=0;i<q.arms;i++){const an=q.ang+i*TAU/q.arms;glyph(g,q.g,P.x+Math.cos(an)*26,P.y+Math.sin(an)*26,6,q.c,q.c2,an)}}}
 g.restore();g.globalAlpha=1};

/* ---------- sustituciones: cada fusión recibe ataques de mecánica distinta ---------- */
const R={
 /* --- fusiones nuevas, nivel 1 --- */
 combustion:{0:Y('salvo','Enjambre de cohetes','Cinco cohetes teledirigidos salen en abanico y explotan al llegar.',{burn:3},{cd:4.2,cnt:5,dmg:18,r:55}),
  2:Y('bombs','Rastro explosivo','Mientras te mueves vas soltando bombas que estallan un instante después.',{burn:3},{cd:9,life:6,gap:.45,dmg:30,r:62}),
  3:Y('hole','Ojo del pirociclón','Un ciclón de fuego avanza hacia los enemigos, los arrastra y estalla al final.',{burn:6},{cd:15,life:4,dmg:16,r:190,pull:330,bm:7,sp:130})},
 berserker:{2:Y('boom','Hacha arrojadiza','Lanzas un hacha ardiente que gira, llega lejos y vuelve a tu mano golpeando dos veces.',{burn:3},{cd:3.6,dmg:26,r:26,dist:300})},
 hoguera:{2:Y('mines','Brasas ocultas','Dejas brasas en el suelo que estallan cuando un enemigo se acerca.',{burn:3},{cd:7,cnt:3,dmg:34,r:80})},
 helios:{1:Y('spiral','Rosa solar','Una espiral de rayos de sol gira a tu alrededor durante unos segundos.',{blind:1},{cd:9,life:3,rate:.08,dmg:6,arms:3,sp:330}),
  2:Y('quake','Camino de sol','Una fila de columnas de fuego avanza hacia el enemigo.',{burn:3},{cd:5,cnt:7,dmg:26,r:50,step:60,fx:'sunfire'})},
 meteoro:{0:Y('quake','Impactos en cadena','Una hilera de rocas incandescentes cae en línea recta hacia el enemigo.',{burn:3},{cd:4.6,cnt:6,dmg:30,r:52,step:64,fx:'lava'}),
  2:Y('boom','Roca rodante','Una roca ardiente rueda hacia el enemigo y vuelve rodando.',{burn:3},{cd:4.2,dmg:24,r:28,dist:340,sp:460})},
 manantial:{2:Y('tide','Marea creciente','Una ola ancha avanza empujando y mojando a todo lo que encuentra.',{wet:4},{cd:6,dmg:30,w:300,sp:330,kb:380})},
 cienaga:{2:Y('mines','Burbujas de gas','Burbujas de gas pantanoso flotan por el suelo y revientan al acercarse alguien.',{poison:4,slow:2},{cd:7,cnt:3,dmg:30,r:85})},
 estigia:{1:Y('tether','Almas encadenadas','Cadenas de almas atan a los enemigos más cercanos y les drenan vida mientras dure.',{weak:2},{cd:8,life:4,cnt:4,dmg:10,len:290}),
  3:Y('tide','Río de los muertos','Una gran crecida de aguas oscuras barre todo en línea recta.',{weak:5,slow:3},{cd:15,dmg:120,w:560,sp:380,life:2.2,kb:500})},
 gaia:{2:Y('quake','Cordillera','Una cadena de montañas brota del suelo hacia el enemigo y aturde.',{stun:.6},{cd:5,cnt:6,dmg:30,r:56,step:66,fx:'rock'})},
 banshee:{2:Y('spiral','Coro de lamentos','Los lamentos giran en espiral a tu alrededor debilitando a los enemigos.',{weak:2},{cd:9,life:3.2,rate:.09,dmg:6,arms:2,sp:300})},
 galvanismo:{1:Y('tether','Cables vivos','Cables eléctricos saltan a los enemigos cercanos y los electrocutan sin parar.',{stun:.15},{cd:8,life:4,cnt:4,dmg:10,len:280})},
 vampiro:{0:Y('salvo','Bandada de murciélagos','Seis murciélagos teledirigidos muerden a distintos enemigos.',{weak:1.5},{cd:4,cnt:6,dmg:15,r:48})},
 crepusculo:{1:Y('boom','Guadaña del ocaso','Una guadaña de sombra va y vuelve cortando todo a su paso.',{weak:2},{cd:3.8,dmg:24,r:30,dist:320})},
 obsidiana:{1:Y('quake','Colmillos en fila','Una fila de colmillos de vidrio negro brota hacia el enemigo.',{weak:3},{cd:4.6,cnt:6,dmg:32,r:46,step:62,fx:'spike'})},
 corrupcion:{1:Y('mines','Setas explosivas','Setas corruptas que revientan en nubes de esporas al acercarse alguien.',{poison:5,weak:2},{cd:7,cnt:3,dmg:30,r:85})},
 purgatorio:{2:Y('bounce','Almas del limbo','Dos almas rebotan dentro de tu círculo debilitando a todo lo que tocan.',{weak:3},{cd:8,cnt:2,dmg:14,R:260,life:6}),
  3:Y('hole','Pozo de condenación','Un pozo de luz fría avanza, atrapa a los enemigos y los juzga al estallar.',{weak:5,blind:2},{cd:15,life:4,dmg:16,r:200,pull:320,bm:8})},
 estaciones:{2:Y('spiral','Hojas de otoño','Una espiral de hojas cortantes gira a tu alrededor.',{weak:2},{cd:8,life:3,rate:.08,dmg:6,arms:2,sp:310})},
 coral:{0:Y('mines','Erizos de coral','Erizos de coral que clavan sus púas al acercarse un enemigo.',{stun:.4},{cd:6.5,cnt:3,dmg:30,r:80}),
  1:Y('bounce','Pelotas de coral','Bolas de coral rebotan a tu alrededor golpeando una y otra vez.',{poison:2},{cd:8,cnt:2,dmg:13,R:250,life:6}),
  3:Y('tide','Marea de coral','Una muralla de coral afilado avanza arrasando todo.',{stun:1},{cd:15,dmg:110,w:540,sp:340,life:2.2,kb:420})},
 rosa:{0:Y('tether','Zarzas encadenadas','Zarzas atan a los enemigos cercanos y los desangran lentamente.',{weak:2,root:.3},{cd:7,life:4,cnt:4,dmg:10,len:270})},
 cronocristal:{1:Y('bounce','Esquirlas temporales','Esquirlas rebotan frenando todo lo que tocan.',{slow:2},{cd:8,cnt:3,dmg:11,R:260,life:6})},
 inframundo:{3:Y('hole','Boca del abismo','Se abre una boca al inframundo que avanza devorando enemigos.',{weak:5},{cd:15,life:4,dmg:18,r:210,pull:350,bm:8})},
 /* --- legendarias, nivel 2 --- */
 dragon:{2:Y('salvo','Escamas explosivas','Siete escamas teledirigidas estallan en llamas sobre los enemigos.',{burn:4},{cd:4.4,cnt:7,dmg:22,r:60})},
 leviatan:{1:Y('quake','Tentáculos en fila','Tentáculos emergen en línea hacia el enemigo.',{wet:3,stun:.5},{cd:4.4,cnt:7,dmg:40,r:54,step:64,fx:'geyser'}),
  3:Y('tide','Tsunami','Una ola gigante recorre el mapa aplastando todo.',{wet:6,stun:1.2},{cd:15,dmg:190,w:760,sp:420,life:2.6,kb:600})},
 titan:{1:Y('quake','Pisotón del titán','Cada paso del titán abre una grieta: una fila de impactos aturdidores.',{stun:1},{cd:5,cnt:6,dmg:60,r:70,step:74,fx:'rock'})},
 trueno:{1:Y('bounce','Esferas de trueno','Esferas eléctricas rebotan sin parar aturdiendo.',{stun:.4},{cd:8,cnt:3,dmg:20,R:280,life:6}),
  2:Y('tether','Hilos de relámpago','Hilos eléctricos atan a seis enemigos y los fulminan sin parar.',{stun:.2},{cd:8,life:4.5,cnt:6,dmg:18,len:320})},
 cosmos:{0:Y('bounce','Planetas','Cuatro planetas rebotan en tu zona golpeando con fuerza.',{slow:1},{cd:9,cnt:4,dmg:18,R:300,life:7,r:22}),
  1:Y('hole','Agujero estelar','Un agujero negro viaja hacia los enemigos, los traga y explota.',{slow:3},{cd:8,life:3.5,dmg:20,r:170,pull:340,bm:5})},
 lich:{1:Y('boom','Filacteria','Una filacteria maldita va y viene debilitando.',{weak:2,slow:1},{cd:3.8,dmg:28,r:28,dist:340})},
 hidra:{3:Y('spiral','Siete cabezas','Siete cabezas escupen veneno en espiral sin descanso.',{poison:6,weak:3},{cd:15,life:5,rate:.07,dmg:9,arms:7,sp:340,spin:1.8})},
 arbolmundo:{1:Y('quake','Raíces ancestrales','Raíces gigantes brotan en línea y agarran a los enemigos.',{root:2},{cd:4.6,cnt:7,dmg:36,r:52,step:60,fx:'root'})},
 primigenio:{1:Y('tether','Tentáculos astrales','Tentáculos de otro mundo atan y drenan a los enemigos.',{weak:3,stun:.2},{cd:8,life:4.5,cnt:5,dmg:16,len:300})},
 /* --- fusiones de tu diseño original --- */
 vapor:{2:Y('tether','Tuberías de vapor','Chorros de vapor a presión atan y escaldan a los enemigos cercanos.',{burn:2,blind:1},{cd:8,life:4,cnt:4,dmg:10,len:270})},
 hielo:{1:Y('quake','Línea de carámbanos','Una hilera de carámbanos brota hacia el enemigo y lo ralentiza.',{slow:3},{cd:4.4,cnt:6,dmg:24,r:46,step:62,fx:'icicle'})},
 magma:{1:Y('bombs','Rastro de lava','Dejas charcos de lava que estallan tras de ti mientras corres.',{burn:3},{cd:9,life:6,gap:.45,dmg:28,r:64,fx:'lava'}),
  2:Y('quake','Fisura volcánica','Una grieta de lava se abre en línea y escupe fuego.',{burn:3},{cd:5,cnt:6,dmg:34,r:54,step:64,fx:'crack'}),
  3:Y('hole','Corazón del volcán','Un núcleo de lava avanza absorbiendo enemigos y revienta como un volcán.',{burn:6},{cd:15,life:4,dmg:18,r:200,pull:330,bm:8})},
 madera:{1:Y('mines','Semillas trampa','Semillas enterradas que brotan en raíces al acercarse un enemigo.',{root:2},{cd:7,cnt:4,dmg:26,r:75})},
 arena:{1:Y('tide','Muro de arena','Una pared de arena avanza empujando y cegando.',{blind:3},{cd:6,dmg:24,w:300,sp:320,kb:380}),
  2:Y('hole','Remolino de arena','Un remolino vagabundo atrae a los enemigos hacia su centro.',{blind:2},{cd:9,life:4,dmg:10,r:150,pull:300,bm:3})},
 tormenta:{1:Y('bounce','Bolas de rayo','Esferas de rayo rebotan a tu alrededor electrocutando.',{stun:.3,wet:2},{cd:8,cnt:3,dmg:15,R:270,life:6})},
 plasma:{2:Y('salvo','Misiles de plasma','Misiles de plasma teledirigidos que estallan al impactar.',{burn:3,stun:.5},{cd:4.6,cnt:5,dmg:24,r:62})},
 sonido:{2:Y('tide','Muro de sonido','Una pared de sonido empuja y aturde.',{stun:1},{cd:6,dmg:28,w:320,sp:380,kb:520}),
  3:Y('spiral','Sinfonía final','Una espiral de notas llena el aire sin parar.',{stun:.3},{cd:15,life:5,rate:.06,dmg:8,arms:5,sp:360,spin:2.2})},
 veneno:{1:Y('mines','Esporas trampa','Esporas escondidas que revientan en gas venenoso.',{poison:5},{cd:7,cnt:3,dmg:26,r:85}),
  2:Y('bombs','Rastro tóxico','Dejas bombas de toxina mientras caminas.',{poison:5,weak:2},{cd:9,life:6,gap:.5,dmg:22,r:66,fx:'cloud'})},
 metal:{0:Y('boom','Chakram de metal','Un disco de metal que va, vuelve y corta dos veces.',null,{cd:3.4,dmg:26,r:28,dist:330}),
  3:Y('salvo','Misiles de acero','Una andanada de catorce misiles de acero busca a los enemigos.',{stun:.4},{cd:15,cnt:14,dmg:34,r:66})},
 gravedad:{1:Y('hole','Pozo de gravedad','Un pozo de gravedad viaja hacia los enemigos y los aplasta al final.',{slow:2},{cd:8,life:3.5,dmg:12,r:160,pull:360,bm:5})},
 alma:{3:Y('spiral','Torbellino de almas','Una espiral de almas sale de ti sin parar.',{weak:3},{cd:15,life:5,rate:.07,dmg:9,arms:6,sp:330})},
 sueno:{1:Y('tether','Hilos oníricos','Hilos de sueño atan a los enemigos cercanos y los adormecen.',{slow:3,weak:2},{cd:8,life:4,cnt:4,dmg:10,len:270})},
 caos:{0:Y('bounce','Chispa caótica','Chispas que rebotan al azar golpeando todo lo que tocan.',{stun:.2},{cd:7,cnt:3,dmg:12,R:240,life:5}),
  3:Y('spiral','Caos total','Una espiral enloquecida de chispas por todas partes.',{stun:.3,weak:2},{cd:15,life:5,rate:.06,dmg:8,arms:5,sp:350,spin:3})},
 hongos:{1:Y('mines','Seta explosiva','Setas que revientan en esporas cuando un enemigo se acerca.',{poison:4},{cd:6.5,cnt:4,dmg:28,r:80})},
 estrella:{0:Y('boom','Estrella fugaz','Una estrella que va, vuelve y deja un rastro luminoso.',null,{cd:3.4,dmg:24,r:26,dist:340}),
  2:Y('salvo','Meteoritos teledirigidos','Meteoritos que persiguen a los enemigos.',{burn:2},{cd:4.8,cnt:6,dmg:22,r:60})},
 eclipse:{2:Y('spiral','Corona solar','Una corona de rayos negros y dorados gira alrededor de ti.',{blind:1.5,weak:2},{cd:9,life:3,rate:.08,dmg:7,arms:3,sp:320})},
 prisma:{1:Y('bounce','Espejos rebotantes','Espejos que rebotan reflejando la luz.',{blind:1},{cd:8,cnt:3,dmg:14,R:270,life:6}),
  3:Y('tether','Prisma supremo','Ocho haces de luz atan a los enemigos más cercanos.',{blind:2},{cd:15,life:6,cnt:8,dmg:26,len:340})},
 vacio:{1:Y('hole','Silencio','Una zona de silencio absoluto que arrastra y devora.',{weak:3},{cd:9,life:4,dmg:10,r:160,pull:320,bm:4})},
 infierno:{2:Y('quake','Cadenas ardientes','Una hilera de cadenas de fuego estalla hacia el enemigo.',{burn:4},{cd:5,cnt:6,dmg:32,r:52,step:62,fx:'ember'}),
  3:Y('hole','Portal del Infierno','Un portal al infierno avanza absorbiendo enemigos y estalla.',{burn:6},{cd:15,life:4,dmg:18,r:210,pull:340,bm:8})},
 bosque:{2:Y('quake','Raíces en fila','Raíces del bosque brotan en hilera y agarran a los enemigos.',{root:2},{cd:4.8,cnt:6,dmg:30,r:50,step:62,fx:'root'})},
 ceniza:{2:Y('bombs','Estatuas de ceniza','Vas dejando figuras de ceniza que estallan.',{blind:2},{cd:9,life:6,gap:.5,dmg:24,r:62,fx:'cloud'}),
  3:Y('tide','Ola de ceniza','Una gran oleada de ceniza ardiente cruza el mapa.',{blind:3,burn:3},{cd:15,dmg:110,w:560,sp:360,life:2.4,kb:480})},
 oxido:{2:Y('bounce','Estrella oxidada','Estrellas oxidadas rebotan corroyendo todo.',{weak:3,poison:2},{cd:8,cnt:2,dmg:14,R:260,life:6})},
 magnetismo:{2:Y('hole','Campo magnético','Un campo magnético viaja hacia los enemigos y los junta antes de estallar.',{stun:.4},{cd:9,life:3.5,dmg:11,r:170,pull:380,bm:5})},
 niebla:{2:Y('tether','Zarcillos de niebla','Zarcillos de niebla atan y envenenan a los enemigos cercanos.',{poison:3,weak:2},{cd:8,life:4,cnt:4,dmg:9,len:260}),
  3:Y('hole','Niebla espesa','Una niebla viva que avanza tragando a todos los enemigos.',{blind:3,poison:3},{cd:15,life:5,dmg:14,r:220,pull:300,bm:5})},
 luna:{1:Y('tide','Marea lunar','Una ola plateada recorre el mapa empujando a todos.',{slow:2},{cd:6,dmg:26,w:300,sp:330,kb:400})},
 necromancia:{0:Y('boom','Cráneo giratorio','Un cráneo gira, llega lejos y vuelve debilitando.',{weak:3},{cd:3.6,dmg:24,r:26,dist:320})},
 ambar:{2:Y('mines','Capullos de ámbar','Capullos de resina que atrapan a los enemigos al estallar.',{slow:3,root:.8},{cd:7,cnt:3,dmg:28,r:80}),
  3:Y('hole','Ámbar eterno','Una masa de resina viaja atrapando a los enemigos y los aplasta.',{slow:4,root:1.5},{cd:15,life:4,dmg:16,r:200,pull:260,bm:7})},
 gema:{1:Y('quake','Veta de gemas','Una veta de gemas brota en línea y corta.',null,{cd:4.4,cnt:6,dmg:28,r:48,step:62,fx:'icicle'}),
  3:Y('salvo','Gemas teledirigidas','Dieciséis gemas buscan a los enemigos y estallan.',{stun:.5},{cd:15,cnt:16,dmg:32,r:64})},
 demonio:{2:Y('mines','Sellos demoníacos','Sellos que invocan llamas al acercarse un enemigo.',{burn:3,weak:2},{cd:7,cnt:3,dmg:34,r:85})},
 aurora:{3:Y('tide','Cortina de aurora','Una cortina de luz recorre el mapa quemando todo.',{blind:3},{cd:15,dmg:115,w:600,sp:400,life:2.2,kb:420})},
 sepulcro:{0:Y('quake','Hilera de lápidas','Una hilera de lápidas surge del suelo hacia el enemigo.',{weak:2},{cd:4.6,cnt:6,dmg:30,r:50,step:62,fx:'rock'})},
 invierno:{2:Y('tide','Alud de nieve','Un alud de nieve avanza congelando a quien toca.',{freeze:1,slow:3},{cd:6.5,dmg:28,w:320,sp:320,kb:380})},
 paradoja:{1:Y('bounce','Relojes rebotantes','Relojes que rebotan frenando el tiempo de quien tocan.',{slow:2},{cd:8,cnt:3,dmg:14,R:260,life:6})}
};
for(const id in R){if(!EL[id]){console.warn('sin elemento',id);continue}for(const s in R[id]){const a=R[id][s];if(+s===3)a.cd=Math.max(a.cd||15,15);EL[id].atk[+s]=a}}
window.__R=R;
})();

