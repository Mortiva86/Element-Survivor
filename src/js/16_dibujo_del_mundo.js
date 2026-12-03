/* =====================================================================
   17. DIBUJO DEL MUNDO
   ===================================================================== */
function drawRune(x,y,s,seed,col,lw){ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x,y+s);const n=2+Math.floor(hash(seed,1)*2);
 for(let i=0;i<n;i++){const yy=y-s+hash(seed,i+3)*1.6*s,dir=hash(seed,i+9)>.5?1:-1,len=s*(.5+hash(seed,i+17)*.6);ctx.moveTo(x,yy);ctx.lineTo(x+dir*len,yy+(hash(seed,i+21)>.5?1:-1)*len*.7)}ctx.stroke()}
function drawFloor(){const S=120,x0=Math.floor(cam.x/S)-1,y0=Math.floor(cam.y/S)-1,x1=Math.floor((cam.x+W)/S)+1,y1=Math.floor((cam.y+H)/S)+1;
 const M=(G&&G.map)||MAPS[0],FM=M.f;ctx.fillStyle=M.bg;ctx.fillRect(cam.x-20,cam.y-20,W+40,H+40);if(M.grass){drawGrass(x0,y0,x1,y1,S);return}
 for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){const h=hash(gx,gy),sx=gx*S,sy=gy*S,v=17+Math.floor(h*9);
  ctx.fillStyle=`rgb(${v*FM[0]|0},${v*FM[1]|0},${v*FM[2]|0})`;ctx.fillRect(sx+2,sy+2,S-4,S-4);
  if(h>.92){drawRune(sx+S/2,sy+S/2,26,gx*7+gy*13,`rgba(${M.rune},.45)`,2);ctx.strokeStyle=`rgba(${M.rune},.25)`;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(sx+S/2,sy+S/2,40,0,TAU);ctx.stroke()}
  else if(h<.1){ctx.strokeStyle='rgba(0,0,0,.55)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(sx+20,sy+30);ctx.lineTo(sx+58,sy+52);ctx.lineTo(sx+70,sy+92);ctx.stroke()}
  else if(h>.55&&h<.6){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(sx+30+h*40,sy+40,6,0,TAU);ctx.fill()}}}
function onScreen(x,y,m){return x>cam.x-m&&x<cam.x+W+m&&y>cam.y-m&&y<cam.y+H+m}
/* ===== EFECTOS VISUALES: cada familia de elemento tiene su propio estilo ===== */
const FAMS={fire:['fuego','magma','plasma','infierno','demonio','ceniza'],water:['agua','vapor','tinta','niebla','luna'],ice:['hielo'],earth:['tierra','arena','gravedad','ambar'],
 metal:['metal','oxido','magnetismo','cristal','gema','prisma'],wind:['viento','sonido'],elec:['rayo','tormenta','caos'],light:['luz','estrella','sagrado','destino'],
 dark:['oscuridad','eclipse','vacio','muerte','sangre','alma','necromancia','sueno'],nature:['madera','naturaleza','bosque','vida'],poison:['veneno','hongos'],cosmic:['espacio','tiempo']};
const FAM={};for(const f in FAMS)FAMS[f].forEach(id=>FAM[id]=f);
const famOf=id=>{const e=EL[id];return FAM[id]||(e&&e.sup?FAM[e.sup[0]]:null)||'light'};
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${(n>>8)&255},${n&255},${a})`};
const eob=t=>{t=clamp(t,0,1);return 1+2.70158*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2)};
const eout=t=>1-Math.pow(1-clamp(t,0,1),3);
/* --- objetos sólidos que brotan del suelo --- */
function objTree(x,y,r,g,sd,al){const s=Math.max(0,eob(g));if(s<=.02)return;const h=r*1.55*s,w=Math.max(3,r*.2)*s,sw=Math.sin(T*2.4+sd)*r*.06*s;
 ctx.globalAlpha=al*.35;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(x,y+2,r*.55*s,r*.16*s,0,0,TAU);ctx.fill();ctx.globalAlpha=al;
 ctx.fillStyle='#4a3622';ctx.beginPath();ctx.moveTo(x-w*.9,y);ctx.lineTo(x-w*.4+sw*.3,y-h*.7);ctx.lineTo(x+w*.4+sw*.3,y-h*.7);ctx.lineTo(x+w*.9,y);ctx.fill();
 const cx=x+sw,cy=y-h*.78,R=r*.62*s;ctx.fillStyle='#24581f';ctx.beginPath();ctx.arc(cx-R*.55,cy+R*.2,R*.7,0,TAU);ctx.arc(cx+R*.55,cy+R*.2,R*.7,0,TAU);ctx.arc(cx,cy-R*.35,R*.85,0,TAU);ctx.fill();
 ctx.fillStyle='#3f9a35';ctx.beginPath();ctx.arc(cx-R*.15,cy-R*.5,R*.58,0,TAU);ctx.arc(cx+R*.4,cy-R*.05,R*.42,0,TAU);ctx.fill();
 ctx.fillStyle='#8fdc55';ctx.beginPath();ctx.arc(cx-R*.35,cy-R*.72,R*.22,0,TAU);ctx.fill()}
function objVine(x,y,r,g,sd,al){const s=eout(g);ctx.lineCap='round';for(let i=0;i<4;i++){const a=hash(i,sd|0),ox=(i-1.5)*r*.28,h=r*(.9+a*.5)*s,sw=Math.sin(T*3+i*1.3+sd)*r*.25;
  ctx.globalAlpha=al;ctx.strokeStyle='#2c6e2a';ctx.lineWidth=Math.max(2,r*.1);ctx.beginPath();ctx.moveTo(x+ox,y);ctx.bezierCurveTo(x+ox+sw,y-h*.35,x+ox-sw,y-h*.7,x+ox+sw*.5,y-h);ctx.stroke();
  ctx.strokeStyle='#8fdc55';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#c8f58a';ctx.beginPath();ctx.arc(x+ox+sw*.5,y-h,3,0,TAU);ctx.fill()}}
function objSpike(x,y,r,g,sd,al,c1,c2){const s=eout(g);if(s<=.02)return;ctx.globalAlpha=al;for(let i=0;i<5;i++){const a=hash(i,sd|0),ox=(i-2)*r*.26+(a-.5)*r*.1,h=r*(.7+a*.8)*s*(i%2?.8:1),w=r*.14;
  ctx.fillStyle=c1;ctx.beginPath();ctx.moveTo(x+ox-w,y);ctx.lineTo(x+ox+(a-.5)*10,y-h);ctx.lineTo(x+ox+w,y);ctx.fill();ctx.fillStyle=c2;ctx.beginPath();ctx.moveTo(x+ox,y);ctx.lineTo(x+ox+(a-.5)*10,y-h);ctx.lineTo(x+ox+w,y);ctx.fill()}}
function objFlame(x,y,r,g,sd,al,c1,c2){const s=eout(g);if(s<=.02)return;for(let i=0;i<5;i++){const a=hash(i,sd|0),ox=(a-.5)*r*.9,h=r*(.7+a*.8)*s*(.8+.2*Math.sin(T*10+i*2)),w=r*.2;
  ctx.globalAlpha=al*.9;ctx.fillStyle=i%2?c1:c2;ctx.beginPath();ctx.moveTo(x+ox-w,y);ctx.quadraticCurveTo(x+ox-w*.6,y-h*.5,x+ox+Math.sin(T*8+i)*4,y-h);ctx.quadraticCurveTo(x+ox+w*.6,y-h*.5,x+ox+w,y);ctx.fill()}}
function objColumn(x,y,r,g,sd,al,c1,c2){const s=eout(g);if(s<=.02)return;const h=r*2.2*s,w=r*.42;ctx.globalAlpha=al*.85;const gr=ctx.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,c2);gr.addColorStop(1,c1);ctx.fillStyle=gr;
 ctx.beginPath();ctx.moveTo(x-w,y);ctx.lineTo(x-w*.7,y-h);ctx.arc(x,y-h,w*.7,Math.PI,0);ctx.lineTo(x+w,y);ctx.fill();
 for(let i=0;i<6;i++){const a=hash(i,sd|0),t=(T*1.5+a)%1;ctx.globalAlpha=al*(1-t);ctx.fillStyle=c2;ctx.beginPath();ctx.arc(x+(a-.5)*w*4*t,y-h-t*22+t*t*55,2.6,0,TAU);ctx.fill()}}
function objTentacle(x,y,r,g,sd,al,c1,c2){const s=eout(g);if(s<=.02)return;ctx.lineCap='round';for(let i=0;i<4;i++){const a=hash(i,sd|0),ox=(i-1.5)*r*.3,h=r*(1+a*.6)*s,sw=Math.sin(T*3+i*1.7+sd)*r*.35;
  ctx.globalAlpha=al*.9;ctx.strokeStyle=c1;ctx.lineWidth=Math.max(2,r*.15);ctx.beginPath();ctx.moveTo(x+ox,y);ctx.bezierCurveTo(x+ox+sw,y-h*.35,x+ox-sw,y-h*.7,x+ox+sw*.6,y-h);ctx.stroke();
  ctx.strokeStyle=c2;ctx.lineWidth=Math.max(1,r*.05);ctx.globalAlpha=al*.6;ctx.stroke()}}
function objWind(x,y,r,g,sd,al,c1,c2){const s=eout(g);if(s<=.02)return;ctx.lineWidth=3;ctx.lineCap='round';for(let i=0;i<4;i++){const k=i/4,yy=y-k*r*1.5*s,rw=r*(.25+k*.35)*s;ctx.globalAlpha=al*.8;ctx.strokeStyle=i%2?c1:c2;ctx.beginPath();ctx.ellipse(x,yy,rw,rw*.3,0,T*6+i,T*6+i+4);ctx.stroke()}}
function objCrack(x,y,r,g,sd,al,c1,c2){const s=eout(g);if(s<=.02)return;ctx.lineCap='round';ctx.globalAlpha=al*.55;ctx.fillStyle=c1;ctx.beginPath();ctx.ellipse(x,y,r*.4*s,r*.22*s,0,0,TAU);ctx.fill();
 ctx.globalAlpha=al*.9;ctx.strokeStyle=c2;ctx.lineWidth=2.5;for(let i=0;i<5;i++){const a=i/5*TAU+sd,L=r*.9*s;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*L*.5+(hash(i,3)-.5)*8,y+Math.sin(a)*L*.3);ctx.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L*.6);ctx.stroke()}}
function objBubble(x,y,r,g,sd,al,c1,c2){const s=eout(g);if(s<=.02)return;for(let i=0;i<7;i++){const a=hash(i,sd|0),t=(T*.7+a)%1,bx=x+(a-.5)*r*1.4,by=y-t*r*1.2*s,br=(3+a*6)*s;ctx.globalAlpha=al*(1-t)*.85;ctx.fillStyle=c1;ctx.beginPath();ctx.arc(bx,by,br,0,TAU);ctx.fill();ctx.strokeStyle=c2;ctx.lineWidth=1.5;ctx.stroke()}}
function drawStrikeObj(fam,x,y,r,g,sd,al,c,c2,fx){r=Math.min(r,64);switch(fam){
 case'nature':if(fx==='root')objVine(x,y,r,g,sd,al);else objTree(x,y,r,g,sd,al);break;
 case'earth':objSpike(x,y,r,g,sd,al,'#6b5a48','#9a8466');break;
 case'ice':objSpike(x,y,r,g,sd,al,'#8fd0ff','#e8f8ff');break;
 case'metal':objSpike(x,y,r,g,sd,al,c,c2);break;
 case'fire':objFlame(x,y,r,g,sd,al,c,c2);break;
 case'water':objColumn(x,y,r,g,sd,al,c,c2);break;
 case'dark':objTentacle(x,y,r,g,sd,al,'#1a0a2a',c);break;
 case'wind':objWind(x,y,r,g,sd,al,c,c2);break;
 case'cosmic':objCrack(x,y,r,g,sd,al,c,c2);break;
 case'poison':objBubble(x,y,r,g,sd,al,c,c2);break}}
function drawVfxSolid(){
 for(const s of strikes){if(!onScreen(s.x,s.y,s.r+80))continue;const pr=1-s.t/s.max;drawStrikeObj(s.fam||famOf(s.el),s.x,s.y,s.r,pr*.6,s.sd||0,.55+.4*pr,s.c,s.c2,s.fx)}
 for(const d of decor){if(!onScreen(d.x,d.y,d.r+90))continue;const k=d.t/d.life;drawStrikeObj(d.fam,d.x,d.y,d.r,.6+Math.min(.5,d.t*2.2),d.sd,Math.min(1,(1-k)*3.5),d.c,d.c2,d.fx)}
 ctx.globalAlpha=1}
function drawStrikesGlow(){for(const s of strikes){if(!onScreen(s.x,s.y,s.r+320))continue;const pr=1-s.t/s.max,fam=s.fam||famOf(s.el);
 ctx.globalAlpha=.25+.35*pr;ctx.strokeStyle=s.c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);ctx.stroke();
 ctx.setLineDash([6,8]);ctx.lineDashOffset=-T*40;ctx.globalAlpha=.4;ctx.beginPath();ctx.arc(s.x,s.y,s.r*(1-pr*.7),0,TAU);ctx.stroke();ctx.setLineDash([]);
 ctx.globalAlpha=.08+.16*pr;ctx.fillStyle=s.c;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);ctx.fill();
 if(fam==='fire'){const mx=s.x+(1-pr)*240,my=s.y-(1-pr)*Math.min(H,620),dx=mx-s.x,dy=my-s.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
  for(let i=5;i>=1;i--)gl(mx+ux*i*16,my+uy*i*16,s.r*(.55-.07*i)+4,i<3?s.c2:s.c,.75-.1*i);gl(mx,my,s.r*.4+6,s.c,.9);gl(mx,my,s.r*.2+3,'#fff3cf',.95)}
 else if(fam==='light'){ctx.globalAlpha=.06+.22*pr;ctx.fillStyle=s.c2;ctx.fillRect(s.x-s.r*.3*pr,s.y-700,s.r*.6*pr,700);ctx.globalAlpha=.3*pr;ctx.fillStyle='#fff';ctx.fillRect(s.x-s.r*.08*pr,s.y-700,s.r*.16*pr,700);gl(s.x,s.y,s.r*.8,s.c2,.25*pr)}
 else if(fam==='elec'){if(pr>.55&&Math.floor(T*20)%2===0)gl(s.x,s.y,s.r*.9,s.c2,.5*pr)}
 else if(fam==='cosmic'){ctx.globalAlpha=.5;ctx.strokeStyle=s.c2;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(s.x,s.y,s.r*.8,s.r*.35,T*2,0,TAU);ctx.stroke();ctx.beginPath();ctx.ellipse(s.x,s.y,s.r*.5,s.r*.8,-T*2,0,TAU);ctx.stroke()}
 else if(fam==='dark'||fam==='poison'){gl(s.x,s.y,s.r*(.5+pr*.5),fam==='dark'?s.c:s.c2,.25+.25*pr)}}
 ctx.globalAlpha=1}
/* --- zonas persistentes --- */
function zoneItems(z){if(z.items)return z.items;const n=clamp(Math.round(z.r/26),4,11);z.items=[];for(let i=0;i<n;i++)z.items.push({an:hash(i,z.sd|0)*TAU,dd:Math.sqrt(.12+.88*hash(i+50,z.sd|0)),dl:hash(i+90,z.sd|0)*.7,sd:hash(i+7,z.sd|0)*100});return z.items}
function drawZoneBase(){for(const z of zones){if(!onScreen(z.x,z.y,z.r+40))continue;if(z.fx==='sandstorm'||z.fx==='rain'||z.r>450)continue;
 const a=Math.min(1,z.life/.5,(z.max-z.life)/.25+.15),fam=z.fam||famOf(z.el),age=z.max-z.life;
 const gr=ctx.createRadialGradient(z.x,z.y,z.r*.1,z.x,z.y,z.r);gr.addColorStop(0,rgba(z.c,.34));gr.addColorStop(.75,rgba(z.c,.16));gr.addColorStop(1,rgba(z.c,.04));
 ctx.globalAlpha=a;ctx.fillStyle=gr;ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,TAU);ctx.fill();
 ctx.globalAlpha=.65*a;ctx.strokeStyle=z.c2;ctx.lineWidth=z.solid?5:2;ctx.setLineDash(z.solid?[14,8]:[8,10]);ctx.lineDashOffset=-T*30;ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,TAU);ctx.stroke();ctx.setLineDash([]);
 for(let i=0;i<6;i++){const an=T*.4+i*TAU/6;drawRune(z.x+Math.cos(an)*z.r*.88,z.y+Math.sin(an)*z.r*.88,5,i+z.sd,rgba(z.c2,.5*a),1.5)}
 if(z.fx==='wall'){ctx.globalAlpha=.9*a;ctx.fillStyle='#6b4d33';for(let i=0;i<9;i++){const an=i/9*TAU;ctx.beginPath();ctx.arc(z.x+Math.cos(an)*z.r*.9,z.y+Math.sin(an)*z.r*.9,12,0,TAU);ctx.fill()}continue}
 if(fam==='water'){for(let i=0;i<3;i++){const t=((T*.6+i/3)%1);ctx.globalAlpha=a*(1-t)*.6;ctx.strokeStyle=z.c2;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r*t,z.r*t*.8,0,0,TAU);ctx.stroke()}}
 const it=zoneItems(z),isz=clamp(z.r*.3,20,40),pos=it.map(q=>({q,x:z.x+Math.cos(q.an)*z.r*q.dd*.85,y:z.y+Math.sin(q.an)*z.r*q.dd*.7})).sort((p,q)=>p.y-q.y);
 for(const p of pos){const g=Math.min(eob((age-p.q.dl)/.5),1.1)*Math.min(1,z.life/.5);if(g<=0)continue;
  if(!(fam==='water'||fam==='light'||fam==='elec'||fam==='cosmic'))drawStrikeObj(fam,p.x,p.y,isz,g,p.q.sd,a,z.c,z.c2,z.fx)}
 ctx.globalAlpha=1}}
function drawZoneGlow(){for(const z of zones){if(!onScreen(z.x,z.y,Math.min(z.r,800)+40))continue;const a=Math.min(1,z.life/.5),fam=z.fam||famOf(z.el);
 if(z.fx==='rain'||z.fx==='sandstorm'||z.r>450){ctx.globalAlpha=.07*a;ctx.fillStyle=z.c;ctx.fillRect(cam.x,cam.y,W,H);
  if(fam==='dark'){ctx.globalAlpha=.22*a;ctx.fillStyle='#05000f';ctx.fillRect(cam.x,cam.y,W,H)}continue}
 gl(z.x,z.y,z.r*1.05,z.c,.16*a);
 if(z.fx==='cyclone'||z.fx==='sandspin'||z.fx==='eye'||fam==='wind'){ctx.globalAlpha=.6*a;ctx.strokeStyle=z.c2;ctx.lineWidth=3;ctx.lineCap='round';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(z.x,z.y,z.r*(.25+i*.2),T*3.2+i*1.3,T*3.2+i*1.3+2.2);ctx.stroke()}}
 const it=zoneItems(z),age=z.max-z.life;
 switch(fam){
  case'fire':for(const q of it){const x=z.x+Math.cos(q.an)*z.r*q.dd*.85,y=z.y+Math.sin(q.an)*z.r*q.dd*.7;gl(x,y-6,16+6*Math.sin(T*9+q.sd),z.c,.55*a)}break;
  case'elec':if(Math.floor(T*9+z.sd)%3===0){const an=hash(Math.floor(T*9),z.sd|0)*TAU,rr=z.r*.8*hash(Math.floor(T*9)+3,z.sd|0);const bx=z.x+Math.cos(an)*rr,by=z.y+Math.sin(an)*rr*.7;ctx.globalAlpha=.9*a;ctx.strokeStyle=z.c2;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(bx+(hash(1,z.sd|0)-.5)*30,by-80);ctx.lineTo(bx+8,by-40);ctx.lineTo(bx-6,by-20);ctx.lineTo(bx,by);ctx.stroke();gl(bx,by,26,z.c2,.7*a)}break;
  case'light':ctx.globalAlpha=.16*a;ctx.fillStyle=z.c2;for(let i=0;i<8;i++){const an=T*.5+i*TAU/8;ctx.beginPath();ctx.moveTo(z.x,z.y);ctx.arc(z.x,z.y,z.r,an,an+.14);ctx.closePath();ctx.fill()}
   for(const q of it)gl(z.x+Math.cos(q.an+T*.4)*z.r*q.dd*.8,z.y+Math.sin(q.an+T*.4)*z.r*q.dd*.7,6+3*Math.sin(T*6+q.sd),'#ffffff',.6*a);break;
  case'dark':ctx.globalAlpha=.5*a;ctx.strokeStyle=z.c2;ctx.lineWidth=2;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(z.x,z.y,z.r*(.3+i*.22),-T*2.4+i*2,-T*2.4+i*2+3);ctx.stroke()}gl(z.x,z.y,z.r*.5,'#8a3cff',.18*a);break;
  case'cosmic':ctx.globalAlpha=.6*a;ctx.strokeStyle=z.c2;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r*.8,z.r*.35,T*.8,0,TAU);ctx.stroke();ctx.beginPath();ctx.ellipse(z.x,z.y,z.r*.5,z.r*.8,-T*.8,0,TAU);ctx.stroke();
   for(let i=0;i<5;i++){const an=T*1.4+i*TAU/5;gl(z.x+Math.cos(an)*z.r*.75,z.y+Math.sin(an)*z.r*.5,7,'#ffffff',.8*a)}break;
  case'nature':for(const q of it){const t=(T*.5+q.sd)%1;gl(z.x+Math.cos(q.an+T*.3)*z.r*q.dd*.9,z.y+Math.sin(q.an+T*.3)*z.r*q.dd*.8-t*10,4,'#d8ff7a',.7*a)}break;
  case'ice':case'metal':for(const q of it){if(Math.floor(T*3+q.sd)%4===0)gl(z.x+Math.cos(q.an)*z.r*q.dd*.85,z.y+Math.sin(q.an)*z.r*q.dd*.7-12,8,'#ffffff',.7*a)}break;
  case'poison':for(const q of it)gl(z.x+Math.cos(q.an)*z.r*q.dd*.8,z.y+Math.sin(q.an)*z.r*q.dd*.7,10+4*Math.sin(T*4+q.sd),z.c,.25*a);break}}
 ctx.globalAlpha=1}
/* --- proyectiles y órbitas con forma de familia --- */
function drawProjFam(p){const fam=p.fam||famOf(p.el),x=p.x,y=p.y,r=p.r,a=Math.atan2(p.vy,p.vx),ca=Math.cos(a),sa=Math.sin(a);
 switch(fam){
  case'fire':for(let i=4;i>=1;i--)gl(x-ca*i*r*.9,y-sa*i*r*.9+Math.sin(T*20+i)*2,r*(2.3-i*.4),i<3?p.c:p.c2,.55-i*.08);gl(x,y,r*3,p.c,.6);gl(x,y,r*1.2,'#fff3cf',.95);break;
  case'water':ctx.globalAlpha=.95;ctx.fillStyle=p.c2;ctx.beginPath();ctx.ellipse(x,y,r*1.7,r*.95,a,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(x+ca*r*.5,y+sa*r*.5-r*.3,r*.3,0,TAU);ctx.fill();gl(x,y,r*2.6,p.c,.5);for(let i=1;i<3;i++)gl(x-ca*i*r*1.6,y-sa*i*r*1.6,r*(1.1-i*.3),p.c2,.5);break;
  case'ice':ctx.save();ctx.translate(x,y);ctx.rotate(T*8);ctx.globalAlpha=.95;ctx.fillStyle=p.c2;ctx.strokeStyle=p.c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-r*1.7);ctx.lineTo(r*.9,0);ctx.lineTo(0,r*1.7);ctx.lineTo(-r*.9,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();gl(x,y,r*2.6,p.c,.5);gl(x-ca*r*2,y-sa*r*2,r,'#ffffff',.5);break;
  case'wind':ctx.strokeStyle=p.c2;ctx.lineWidth=3;ctx.lineCap='round';ctx.globalAlpha=.9;for(let i=0;i<2;i++){ctx.beginPath();ctx.arc(x,y,r*(1.2+i*.7),T*14+i*3,T*14+i*3+2);ctx.stroke()}gl(x,y,r*2,p.c,.5);break;
  case'elec':gl(x,y,r*2.8,p.c,.7);gl(x,y,r,'#ffffff',.95);ctx.strokeStyle=p.c2;ctx.lineWidth=2;ctx.globalAlpha=.9;for(let i=0;i<3;i++){const an=hash(i,Math.floor(T*30))*TAU;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(an)*r*1.5+(hash(i+3,Math.floor(T*30))-.5)*6,y+Math.sin(an)*r*1.5);ctx.lineTo(x+Math.cos(an)*r*2.6,y+Math.sin(an)*r*2.6);ctx.stroke()}break;
  case'light':ctx.save();ctx.translate(x,y);ctx.rotate(T*3);ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.globalAlpha=.95;ctx.beginPath();ctx.moveTo(-r*2.4,0);ctx.lineTo(r*2.4,0);ctx.moveTo(0,-r*2.4);ctx.lineTo(0,r*2.4);ctx.stroke();ctx.restore();gl(x,y,r*3,p.c,.7);gl(x,y,r*1.1,'#ffffff',.95);break;
  case'dark':ctx.globalAlpha=1;ctx.fillStyle='#0c0316';ctx.beginPath();ctx.arc(x,y,r*.95,0,TAU);ctx.fill();ctx.strokeStyle=p.c;ctx.lineWidth=2;ctx.stroke();gl(x,y,r*2.6,p.c,.55);for(let i=0;i<3;i++){const an=T*12+i*2.1;gl(x+Math.cos(an)*r*1.5,y+Math.sin(an)*r*1.5,r*.6,p.c2,.7)}break;
  case'nature':ctx.save();ctx.translate(x,y);ctx.rotate(T*10);ctx.globalAlpha=.95;ctx.fillStyle='#3f9a35';ctx.beginPath();ctx.ellipse(0,0,r*1.8,r*.8,0,0,TAU);ctx.fill();ctx.fillStyle='#9be05a';ctx.beginPath();ctx.ellipse(-r*.3,-r*.15,r*1.1,r*.35,0,0,TAU);ctx.fill();ctx.restore();gl(x,y,r*2.4,p.c,.4);break;
  case'earth':case'metal':ctx.save();ctx.translate(x,y);ctx.rotate(T*6);ctx.globalAlpha=1;ctx.fillStyle=fam==='earth'?'#8a7458':p.c2;ctx.strokeStyle=fam==='earth'?'#4a3c2e':p.c;ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<6;i++){const an=i/6*TAU,rr=r*(1+.25*(i%2));ctx[i?'lineTo':'moveTo'](Math.cos(an)*rr,Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();gl(x,y,r*2,p.c,.35);break;
  case'cosmic':ctx.strokeStyle=p.c2;ctx.lineWidth=2.5;ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(x,y,r*1.4,0,TAU);ctx.stroke();gl(x,y,r*2.6,p.c,.6);gl(x,y,r*.8,'#fff',.9);gl(x-ca*r*3,y-sa*r*3,r*1.4,p.c,.35);break;
  case'poison':ctx.globalAlpha=.85;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(x,y,r*1.2,0,TAU);ctx.fill();ctx.strokeStyle=p.c2;ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#fff';ctx.globalAlpha=.7;ctx.beginPath();ctx.arc(x-r*.4,y-r*.4,r*.3,0,TAU);ctx.fill();gl(x,y,r*2.4,p.c,.4);gl(x-ca*r*2,y-sa*r*2,r*.8,p.c,.4);break;
  default:gl(x,y,r*2.6,p.c,.85);gl(x,y,r*1.1,'#ffffff',.9)}
 ctx.globalAlpha=1}
function drawOrbitsFx(){for(const o of orbits){if(!o.pos)continue;ctx.globalAlpha=.18;ctx.strokeStyle=o.c2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y,o.rad,0,TAU);ctx.stroke();
 for(const q of o.pos){if(!q)continue;const t=(q.a||0)+Math.PI/2;drawProjFam({x:q.x,y:q.y,r:8,vx:Math.cos(t),vy:Math.sin(t),c:o.c,c2:o.c2,fam:o.fam||famOf(o.el)})}}ctx.globalAlpha=1}
/* --- efectos de golpe: tajos, rayos, ondas, haces --- */
function crescent(f,R,a0,a1){const fam=f.fam,steps=fam==='ice'?5:(fam==='fire'||fam==='elec')?18:26,nz=fam==='fire'?.1:fam==='elec'?.14:0,pts=[];
 for(let i=0;i<=steps;i++){const t=i/steps,an=a0+(a1-a0)*t;pts.push([Math.cos(an)*R*(1+nz*(hash(i,Math.floor(T*25))-.5)),Math.sin(an)*R*(1+nz*(hash(i,Math.floor(T*25))-.5))])}
 for(let i=steps;i>=0;i--){const t=i/steps,an=a0+(a1-a0)*t,rr=R*(.55+.2*Math.sin(t*Math.PI));pts.push([Math.cos(an)*rr,Math.sin(an)*rr])}
 ctx.beginPath();pts.forEach((p,i)=>ctx[i?'lineTo':'moveTo'](f.x+p[0],f.y+p[1]));ctx.closePath()}
function drawArcFx(f,k){const p=1-k,sw=f.half*2*eout(Math.min(1,p*2.4)),a0=f.a-f.half,a1=a0+sw,R=f.range*(.8+.2*eout(p));ctx.lineCap='round';ctx.lineJoin='round';
 if(f.fam==='earth'||f.fam==='dark'||f.fam==='nature'||f.fam==='metal'){for(let j=-1;j<=1;j++){const rr=R*(.82+j*.12);ctx.globalAlpha=k;ctx.strokeStyle=f.c2;ctx.lineWidth=5*k+1;ctx.beginPath();ctx.arc(f.x,f.y,rr,a0+.15*(j+1),a1-.15*(1-j));ctx.stroke();ctx.strokeStyle=f.c;ctx.globalAlpha=k*.4;ctx.lineWidth=11*k;ctx.stroke()}}
 else if(f.fam==='wind'){for(let j=0;j<3;j++){ctx.globalAlpha=k*.9;ctx.strokeStyle=j%2?f.c:f.c2;ctx.lineWidth=3*k+1;ctx.beginPath();ctx.arc(f.x,f.y,R*(.65+j*.17),a0+j*.1,a1-j*.05);ctx.stroke()}}
 else{crescent(f,R,a0,a1);ctx.globalAlpha=k*.7;ctx.fillStyle=f.c2;ctx.fill();ctx.globalAlpha=k*.9;ctx.strokeStyle=f.c;ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=k*.35;ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();
  if(f.fam==='water')for(let i=0;i<5;i++){const an=a0+sw*(i/4);ctx.globalAlpha=k;ctx.fillStyle=f.c2;ctx.beginPath();ctx.arc(f.x+Math.cos(an)*R*(1.05+p*.2),f.y+Math.sin(an)*R*(1.05+p*.2),3,0,TAU);ctx.fill()}}
 gl(f.x+Math.cos(f.a)*R*.8,f.y+Math.sin(f.a)*R*.8,R*.5,f.c,k*.35)}
function drawBeamFx(f,k){const fam=f.fam,N=22,ca=Math.cos(f.a),sa=Math.sin(f.a),px=-sa,py=ca,pts=[];
 for(let i=0;i<=N;i++){const t=i/N,L=f.len*Math.min(1,(1-k)*4+.15)*t;let off=0;
  if(fam==='water'||fam==='nature'||fam==='fire'||fam==='poison')off=Math.sin(t*9-T*30)*f.w*.18*(fam==='fire'?1.3:1);
  else if(fam==='elec')off=(hash(i,Math.floor(T*40))-.5)*f.w*.7;
  else if(fam==='dark'||fam==='cosmic')off=Math.sin(t*14+T*10)*f.w*.12;
  pts.push([f.x+ca*L+px*off,f.y+sa*L+py*off])}
 const path=()=>{ctx.beginPath();pts.forEach((p,i)=>ctx[i?'lineTo':'moveTo'](p[0],p[1]))};ctx.lineCap='round';ctx.lineJoin='round';
 ctx.globalAlpha=k*.35;ctx.strokeStyle=f.c;ctx.lineWidth=f.w*1.3*k+2;path();ctx.stroke();
 ctx.globalAlpha=k*.9;ctx.strokeStyle=f.c2;ctx.lineWidth=f.w*.55*k+1;path();ctx.stroke();
 ctx.globalAlpha=k;ctx.strokeStyle=fam==='dark'?'#14041f':'#fff';ctx.lineWidth=f.w*.2*k+1;path();ctx.stroke();
 const e=pts[N];gl(e[0],e[1],f.w*1.2*k+6,f.c2,k*.6);gl(f.x,f.y,f.w*k+6,f.c2,k*.6);
 if(fam==='ice'||fam==='metal'||fam==='earth')for(let i=2;i<N;i+=3){const p=pts[i];ctx.globalAlpha=k;ctx.fillStyle=f.c2;ctx.beginPath();ctx.moveTo(p[0]+px*f.w*.5,p[1]+py*f.w*.5);ctx.lineTo(p[0]+ca*9,p[1]+sa*9);ctx.lineTo(p[0]-px*f.w*.5,p[1]-py*f.w*.5);ctx.fill()}
 if(fam==='nature'||fam==='poison'||fam==='fire')for(let i=1;i<N;i+=2){const p=pts[i],o=Math.sin(i+T*20)*7;gl(p[0]+px*o,p[1]+py*o,5,f.c2,k*.8)}}
function drawBoltFx(f,k){const fam=f.fam,zig=!fam||fam==='elec'||fam==='light'||fam==='cosmic';
 if(zig){ctx.globalAlpha=k;ctx.strokeStyle=f.c2;ctx.lineWidth=3;ctx.beginPath();f.pts.forEach((p,i)=>{const jx=i?(hash(i,Math.floor(T*40))-.5)*14:0,jy=i?(hash(i+9,Math.floor(T*40))-.5)*14:0;ctx[i?'lineTo':'moveTo'](p.x+jx,p.y+jy)});ctx.stroke();ctx.strokeStyle=f.c;ctx.lineWidth=8;ctx.globalAlpha=k*.35;ctx.stroke()}
 else{ctx.lineCap='round';for(let pass=0;pass<2;pass++){ctx.globalAlpha=k*(pass?.9:.35);ctx.strokeStyle=pass?f.c2:f.c;ctx.lineWidth=pass?3:9;ctx.beginPath();f.pts.forEach((p,i)=>{if(!i){ctx.moveTo(p.x,p.y);return}const q=f.pts[i-1],mx=(p.x+q.x)/2+Math.sin(T*20+i)*12,my=(p.y+q.y)/2+Math.cos(T*20+i)*12;ctx.quadraticCurveTo(mx,my,p.x,p.y)});ctx.stroke()}}
 f.pts.forEach(p=>gl(p.x,p.y,16,f.c,k*.7))}
function drawNovaFx(f,k){const p=1-k,R=f.r*(.2+.8*eout(p)),fam=f.fam,al=k;ctx.lineCap='round';
 ctx.globalAlpha=al*.85;ctx.strokeStyle=f.c;ctx.lineWidth=6*k+1.5;ctx.beginPath();ctx.arc(f.x,f.y,R,0,TAU);ctx.stroke();
 ctx.globalAlpha=al*.12;ctx.fillStyle=f.c;ctx.beginPath();ctx.arc(f.x,f.y,R,0,TAU);ctx.fill();
 const n=(fam==='elec'||fam==='light')?10:14;
 for(let i=0;i<n;i++){const a=i/n*TAU+f.sd+(fam==='wind'?p*3:0),ca=Math.cos(a),sa=Math.sin(a),cx=f.x+ca*R,cy=f.y+sa*R;
  switch(fam){
   case'fire':gl(cx,cy,14*k+4,f.c,al*.9);ctx.globalAlpha=al;ctx.fillStyle=f.c2;ctx.beginPath();ctx.moveTo(cx+ca*18*k,cy+sa*18*k);ctx.lineTo(cx-sa*5,cy+ca*5);ctx.lineTo(cx+sa*5,cy-ca*5);ctx.fill();break;
   case'ice':case'metal':ctx.globalAlpha=al;ctx.fillStyle=i%2?f.c:f.c2;ctx.beginPath();ctx.moveTo(cx+ca*22*k,cy+sa*22*k);ctx.lineTo(cx-sa*5-ca*6,cy+ca*5-sa*6);ctx.lineTo(cx+sa*5-ca*6,cy-ca*5-sa*6);ctx.fill();break;
   case'elec':{ctx.globalAlpha=al;ctx.strokeStyle=f.c2;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(f.x,f.y);for(let j=1;j<=5;j++){const rr=R*j/5,jj=(hash(i*7+j,Math.floor(T*30))-.5)*18;ctx.lineTo(f.x+ca*rr-sa*jj,f.y+sa*rr+ca*jj)}ctx.stroke();break}
   case'light':ctx.globalAlpha=al*.85;ctx.strokeStyle=f.c2;ctx.lineWidth=3*k+1;ctx.beginPath();ctx.moveTo(f.x+ca*R*.55,f.y+sa*R*.55);ctx.lineTo(f.x+ca*R*1.05,f.y+sa*R*1.05);ctx.stroke();break;
   case'nature':case'poison':{ctx.save();ctx.translate(cx,cy);ctx.rotate(a+p*6);ctx.globalAlpha=al;ctx.fillStyle=fam==='poison'?f.c:(i%2?'#4aa83a':'#9be05a');ctx.beginPath();ctx.ellipse(0,0,8*k+3,4*k+1.5,0,0,TAU);ctx.fill();ctx.restore();break}
   case'dark':case'cosmic':gl(cx,cy,12*k+3,i%2?f.c:f.c2,al*.8);break;
   case'water':ctx.globalAlpha=al*.9;ctx.fillStyle=f.c2;ctx.beginPath();ctx.arc(cx,cy,4*k+1.5,0,TAU);ctx.fill();break;
   case'earth':ctx.globalAlpha=al;ctx.fillStyle=i%2?'#7a6a58':'#9a8466';ctx.beginPath();ctx.arc(cx+ca*8*p,cy+sa*8*p,5*k+2,0,TAU);ctx.fill();break;
   case'wind':ctx.globalAlpha=al*.8;ctx.strokeStyle=f.c2;ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,R*(.6+.4*(i%3)/3),a,a+.6);ctx.stroke();break}}
 gl(f.x,f.y,f.r*.6*k+20,f.c,al*.25)}
function drawPillarFx(f,k){const w=f.r*.9*k;ctx.globalAlpha=k*.7;ctx.fillStyle=f.c2;ctx.fillRect(f.x-w/2,f.y-720,w,720);ctx.globalAlpha=k;ctx.fillStyle='#fff';ctx.fillRect(f.x-w*.2,f.y-720,w*.4,720);gl(f.x,f.y,f.r*1.2*k,f.c2,k*.8)}
/* --- jugador: flechita de puntería y mapa de hierba misteriosa --- */
function drawAim(){const a=P.aimA;if(a===undefined)return;const pc=P.els.length?EL[P.els[0].id].c:'#c9a24a',R=34,x=P.x+Math.cos(a)*R,y=P.y+Math.sin(a)*R;
 ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.globalAlpha=.9;ctx.lineJoin='round';ctx.fillStyle=pc;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-5,-8);ctx.lineTo(-1,0);ctx.lineTo(-5,8);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
 for(let i=1;i<=3;i++){ctx.globalAlpha=.4-i*.09;ctx.fillStyle=pc;ctx.beginPath();ctx.arc(P.x+Math.cos(a)*(R+14+i*12),P.y+Math.sin(a)*(R+14+i*12),2.3,0,TAU);ctx.fill()}
 const t=P.aimT;if(t&&!t.dead){ctx.globalAlpha=.55+.3*Math.sin(T*8);ctx.strokeStyle=pc;ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.lineDashOffset=-T*20;ctx.beginPath();ctx.arc(t.x,t.y,t.r+9,0,TAU);ctx.stroke();ctx.setLineDash([])}
 ctx.globalAlpha=1}
let grassTiles=null;
function makeGrassTiles(){grassTiles=[];const S=120;
 for(let v=0;v<8;v++){const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');let seed=v*977+13;const rn=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const base=[[11,36,23],[13,40,26],[9,31,21],[14,42,27]][v%4];g.fillStyle=`rgb(${base[0]},${base[1]},${base[2]})`;g.fillRect(0,0,S,S);
  for(let i=0;i<9;i++){g.fillStyle=rn()<.5?'rgba(5,20,13,.25)':'rgba(40,100,62,.16)';g.beginPath();g.ellipse(rn()*S,rn()*S,10+rn()*26,6+rn()*14,rn()*3,0,TAU);g.fill()}
  for(let i=0;i<170;i++){const x=rn()*S,y=rn()*S,h=4+rn()*8,l=rn();g.strokeStyle=l<.35?'#081a12':l<.7?'#1c4a2e':'#33804c';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rn()-.5)*5,y-h);g.stroke()}
  for(let i=0;i<5;i++){const x=rn()*S,y=rn()*S;g.strokeStyle='#4aa86a';g.lineWidth=1.5;for(let j=-2;j<=2;j++){g.beginPath();g.moveTo(x,y);g.lineTo(x+j*3,y-9-rn()*5);g.stroke()}}
  if(v%3===0){for(let i=0;i<2;i++){const x=10+rn()*(S-20),y=14+rn()*(S-24),gr=g.createRadialGradient(x,y,1,x,y,14);gr.addColorStop(0,'rgba(120,255,210,.28)');gr.addColorStop(1,'rgba(120,255,210,0)');g.fillStyle=gr;g.fillRect(x-20,y-20,40,40);
   g.fillStyle='#d8fff0';g.fillRect(x-1,y-4,2,5);g.fillStyle='#5af0c8';g.fillRect(x-3,y-6,6,3)}}
  if(v%4===1){for(let i=0;i<7;i++){const x=rn()*S,y=rn()*S;g.fillStyle=rn()<.5?'#b79cff':'#e8d8ff';g.fillRect(x,y,2,2);g.fillStyle='#ffe28a';g.fillRect(x,y,1,1)}}
  if(v===5||v===2){g.strokeStyle='rgba(120,255,190,.28)';g.lineWidth=1.5;g.beginPath();g.arc(60,60,30,0,TAU);g.stroke();g.beginPath();g.arc(60,60,22,0,TAU);g.stroke();for(let i=0;i<6;i++){const an=i/6*TAU;g.beginPath();g.moveTo(60+Math.cos(an)*22,60+Math.sin(an)*22);g.lineTo(60+Math.cos(an+.5)*30,60+Math.sin(an+.5)*30);g.stroke()}}
  if(v===7){g.fillStyle='#2a3a32';g.beginPath();g.ellipse(70,70,14,9,0,0,TAU);g.fill();g.fillStyle='#3d5247';g.beginPath();g.ellipse(68,67,10,6,0,0,TAU);g.fill()}
  grassTiles.push(c)}}
function drawGrass(x0,y0,x1,y1,S){if(!grassTiles)makeGrassTiles();ctx.imageSmoothingEnabled=false;for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++)ctx.drawImage(grassTiles[Math.floor(hash(gx,gy)*8)%8],gx*S,gy*S)}
function drawMist(){const col=G.map.mist;for(let i=0;i<7;i++){const x=(((i*311+T*(8+i*3)-cam.x*(.15+i*.03))%(W+600))+(W+600))%(W+600)-300,y=(((i*173+Math.sin(T*.2+i)*30-cam.y*(.15+i*.03))%(H+300))+(H+300))%(H+300)-150;gl(x,y,260+i*30,col,.07)}ctx.globalAlpha=1}

function drawGems(){for(const g of gems){if(!onScreen(g.x,g.y,20))continue;
 if(g.heal){ctx.fillStyle='#d94a5e';ctx.beginPath();ctx.arc(g.x,g.y,6,0,TAU);ctx.fill();ctx.fillStyle='#ffd2d8';ctx.fillRect(g.x-1,g.y-4,2,8);ctx.fillRect(g.x-4,g.y-1,8,2);continue}
 const col=g.v<3?'#6fb3ff':g.v<10?'#6fe0a0':'#c77bff',s=3.5+Math.min(4,g.v*.25),bob=Math.sin(T*4+g.x)*1.2;
 ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(g.x,g.y-s+bob);ctx.lineTo(g.x+s*.8,g.y+bob);ctx.lineTo(g.x,g.y+s+bob);ctx.lineTo(g.x-s*.8,g.y+bob);ctx.closePath();ctx.fill()}}
function drawEnemies(){ctx.imageSmoothingEnabled=false;
 for(const e of enemies){if(e.dead||!onScreen(e.x,e.y,110))continue;const x=e.x,y=e.y,r=e.r,S=e.st,bob=Math.sin(T*6+e.id)*1.5;
  let spr,sc;if(e.boss){spr=SPR['boss_'+e.def.id];sc=3.3}else if(e.mini){spr=SPR['mini_'+e.def.id]||SPR[e.def.type];sc=e.def.sc}else{spr=SPR[e.type];sc=ETYPES[e.type].sc*(e.elite?1.5:1)}
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+r*.8,r*.9,r*.35,0,0,TAU);ctx.fill();
  const fr=Math.floor((T*5+e.id)%2),img=(e.flash>0?spr.w:spr.f)[fr%spr.f.length];
  if(e.ghost)ctx.globalAlpha=.78;
  blit(img,x,y+bob-(e.boss?4:2),sc,P.x<x);ctx.globalAlpha=1;
  if(S.wet>0){ctx.globalAlpha=.3;ctx.fillStyle='#3fa7ff';ctx.beginPath();ctx.arc(x,y+bob,r,0,TAU);ctx.fill()}
  if(S.burn>0){ctx.globalAlpha=.3;ctx.fillStyle='#ff7a33';ctx.beginPath();ctx.arc(x,y+bob,r,0,TAU);ctx.fill()}
  if(S.blind>0){ctx.globalAlpha=.35;ctx.fillStyle='#bbbbbb';ctx.beginPath();ctx.arc(x,y+bob,r,0,TAU);ctx.fill()}
  if(S.freeze>0){ctx.globalAlpha=.6;ctx.fillStyle='#bfefff';ctx.beginPath();ctx.arc(x,y+bob,r+2,0,TAU);ctx.fill()}
  if(S.root>0){ctx.globalAlpha=.85;ctx.strokeStyle='#6fc04b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-r,y+r);ctx.lineTo(x-r*.3,y-r*.3);ctx.moveTo(x+r,y+r);ctx.lineTo(x+r*.3,y-r*.2);ctx.stroke()}
  if(S.stun>0){ctx.globalAlpha=.9;ctx.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=T*6+i*2.1;ctx.fillRect(x+Math.cos(a)*r*.8-1.5,y-r-6+Math.sin(a)*3,3,3)}}
  ctx.globalAlpha=1;
  if(e.elite){ctx.strokeStyle='#c9a24a';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y+bob,r+4,0,TAU);ctx.stroke();
   ctx.fillStyle='#000';ctx.fillRect(x-r,y-r-12,r*2,4);ctx.fillStyle='#c9a24a';ctx.fillRect(x-r,y-r-12,r*2*clamp(e.hp/e.mhp,0,1),4)}
  if(e.mini){ctx.strokeStyle='#ff9a3d';ctx.lineWidth=3;ctx.setLineDash([6,5]);ctx.lineDashOffset=-T*20;ctx.beginPath();ctx.arc(x,y+bob,r+6,0,TAU);ctx.stroke();ctx.setLineDash([]);
   if(e.wind>0){ctx.fillStyle='#ff4a5a';ctx.font=`bold 26px ${FONT}`;ctx.textAlign='center';ctx.fillText('!',x,y-r-14)}}}}
function drawAllies(){for(const a of allies){const x=a.x,y=a.y,t=Math.min(1,a.life/.6),c=a.c,c2=a.c2,r=a.r,s=a.skin||(a.k==='golem'?'stone':'tree'),bob=Math.sin(T*5+x*.02)*2,g=ctx;
 g.globalAlpha=t;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+r,r,r*.35,0,0,TAU);g.fill();
 const E=(px,py,w,h,col)=>{g.fillStyle=col;g.beginPath();g.ellipse(px,py,w,h,0,0,TAU);g.fill()},Q=(px,py,w,h,col)=>{g.fillStyle=col;g.fillRect(px,py,w,h)},
  Tri=(x1,y1,x2,y2,x3,y3,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineTo(x3,y3);g.closePath();g.fill()};
 switch(s){
  case 'stone':E(x,y,r,r,'#6b5340');E(x-r*.9,y+4,8,8,'#8a6b50');E(x+r*.9,y+4,8,8,'#8a6b50');E(x,y-r*.8,8,8,'#8a6b50');Q(x-7,y-4,4,4,'#ffd27a');Q(x+3,y-4,4,4,'#ffd27a');break;
  case 'mossgolem':E(x,y,r,r,'#5b5a44');E(x-r*.9,y+4,8,8,'#7a8a50');E(x+r*.9,y+4,8,8,'#7a8a50');E(x,y-r*.7,9,7,'#6fae4a');E(x-8,y-r*.5,5,4,'#8be05a');E(x+9,y-r*.4,5,4,'#8be05a');Q(x-7,y-3,4,4,'#fff3a0');Q(x+3,y-3,4,4,'#fff3a0');break;
  case 'titan':Q(x-r,y-r*.9,r*2,r*1.8,'#7d7f8f');Q(x-r*.8,y-r*.7,r*1.6,r*.5,'#a3a6b8');Q(x-r-6,y-r*.5,8,r*1.1,'#5e6070');Q(x+r-2,y-r*.5,8,r*1.1,'#5e6070');Q(x-7,y-r*.45,5,5,c2);Q(x+3,y-r*.45,5,5,c2);Q(x-r*.5,y+2,r,3,'#4a4c5a');break;
  case 'stitched':E(x,y,r,r,'#7a9a6a');Q(x-r*.7,y-r*.9,r*1.4,6,'#2a2a3a');Q(x-4,y-r*.5,3,r*.8,'#3a3a4a');g.strokeStyle='#2a2a3a';g.lineWidth=2;g.beginPath();g.moveTo(x-r*.7,y);g.lineTo(x+r*.7,y);g.stroke();Q(x-r-5,y-3,6,6,'#aab0b8');Q(x+r-1,y-3,6,6,'#aab0b8');Q(x-6,y-r*.45,4,4,'#fff');Q(x+3,y-r*.45,4,4,'#fff');break;
  case 'ent':Q(x-r*.55,y-r*.5,r*1.1,r*1.5,'#5a3f27');E(x,y-r*.9,r*1.15,r*.8,'#3e8a30');E(x-6,y-r*1.1,6,5,'#8be05a');E(x+7,y-r,5,4,'#d8b04a');Q(x-5,y-r*.2,4,4,'#ffd27a');Q(x+2,y-r*.2,4,4,'#ffd27a');Q(x-r*.9,y,5,r*.8,'#5a3f27');Q(x+r*.8,y,5,r*.8,'#5a3f27');break;
  case 'imp':Tri(x-12,y-2,x-24,y-12+bob,x-8,y+6,'#3a1020');Tri(x+12,y-2,x+24,y-12+bob,x+8,y+6,'#3a1020');E(x,y+2,10,11,c);E(x,y-8,8,8,c);Tri(x-7,y-13,x-4,y-21,x-2,y-13,c2);Tri(x+7,y-13,x+4,y-21,x+2,y-13,c2);Q(x-5,y-9,3,3,'#ffe27a');Q(x+2,y-9,3,3,'#ffe27a');g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.moveTo(x+8,y+8);g.quadraticCurveTo(x+18,y+10,x+16,y+2);g.stroke();break;
  case 'ghost':g.globalAlpha=t*.82;E(x,y-4+bob,11,12,'#e6f2ee');Q(x-11,y-4+bob,22,12,'#e6f2ee');for(let i=0;i<4;i++)Tri(x-11+i*5.5,y+8+bob,x-8.2+i*5.5,y+14+bob,x-5.5+i*5.5,y+8+bob,'#e6f2ee');Q(x-6,y-8+bob,4,5,'#24303a');Q(x+2,y-8+bob,4,5,'#24303a');E(x,y-1+bob,2.5,3,'#24303a');g.globalAlpha=t;break;
  case 'skeleton':E(x,y-8,8,8,'#e8e2cf');Q(x-4,y-10,3,4,'#1a1020');Q(x+1,y-10,3,4,'#1a1020');Q(x-3,y-3,6,2,'#cfc8b0');Q(x-1,y,2,12,'#e8e2cf');for(let i=0;i<3;i++)Q(x-6,y+2+i*3,12,1.5,'#cfc8b0');Q(x-9,y+3,3,9,'#e8e2cf');Q(x+6,y+3,3,9,'#e8e2cf');Q(x+9,y-2,2,16,'#9aa0aa');break;
  case 'wraith':g.globalAlpha=t*.85;Tri(x,y-16+bob,x-13,y+12+bob,x+13,y+12+bob,'#2a1a3a');E(x,y-6+bob,8,9,'#120a1c');Q(x-5,y-8+bob,3,3,c2);Q(x+2,y-8+bob,3,3,c2);g.globalAlpha=t;break;
  case 'ink':E(x,y+2+bob*.5,10,11,'#15101f');Tri(x-9,y-8,x,y-24,x+9,y-8,'#15101f');Q(x-5,y-2,3,3,'#fff');Q(x+2,y-2,3,3,'#fff');E(x+11,y+4,3,3,'#15101f');E(x-11,y+6,2.5,2.5,'#15101f');break;
  case 'wolf':E(x,y+2,13,8,'#8a8794');E(x+10,y-3,7,6,'#9a97a4');Tri(x+7,y-8,x+9,y-15,x+12,y-8,'#8a8794');Tri(x+12,y-8,x+15,y-14,x+16,y-6,'#8a8794');Q(x+14,y-3,3,2,c2);Q(x+16,y-1,4,2,'#2a2a34');Q(x-9,y+8,3,6,'#6e6b78');Q(x+4,y+8,3,6,'#6e6b78');g.strokeStyle='#8a8794';g.lineWidth=3;g.beginPath();g.moveTo(x-12,y);g.quadraticCurveTo(x-20,y-6,x-18,y-12);g.stroke();break;
  case 'hound':E(x,y+4,13,8,'#2a2030');for(let i=-1;i<=1;i++){E(x+i*9,y-6+Math.abs(i)*2,5.5,5,'#3a2a44');Tri(x+i*9-4,y-9,x+i*9-3,y-14,x+i*9-1,y-9,'#3a2a44');Q(x+i*9-3,y-7,2,2,c2);Q(x+i*9+1,y-7,2,2,c2)}Q(x-9,y+9,3,5,'#1a1420');Q(x+6,y+9,3,5,'#1a1420');break;
  case 'ferryman':Tri(x,y-16,x-12,y+12,x+12,y+12,'#2c3a52');E(x,y-6,7,8,'#0c1420');Q(x-4,y-7,2,2,c2);Q(x+2,y-7,2,2,c2);g.strokeStyle='#6a5a3a';g.lineWidth=2;g.beginPath();g.moveTo(x+12,y-14);g.lineTo(x+10,y+14);g.stroke();g.fillStyle=rgba(c2,.25);g.beginPath();g.arc(x+14,y-6+bob,9,0,TAU);g.fill();E(x+14,y-6+bob,3.5,4,c2);break;
  case 'drop':Tri(x-8,y,x,y-16+bob,x+8,y,c);E(x,y+3,9,9,c);E(x-3,y,3,4,c2);Q(x-4,y+2,2,3,'#0b1a2a');Q(x+2,y+2,2,3,'#0b1a2a');break;
  case 'crystal':g.fillStyle=c;g.beginPath();g.moveTo(x,y-17+bob);g.lineTo(x+10,y);g.lineTo(x,y+12);g.lineTo(x-10,y);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(x,y-17+bob);g.lineTo(x+4,y);g.lineTo(x,y+12);g.lineTo(x-4,y);g.closePath();g.fill();break;
  case 'sprite':g.strokeStyle=c2;g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.arc(x,y+bob,5+i*4,T*3+i,T*3+i+3.8);g.stroke()}E(x,y+bob,4,4,c);break;
  case 'orb':g.fillStyle=rgba(c2,.28);g.beginPath();g.arc(x,y+bob,15,0,TAU);g.fill();E(x,y+bob,8,8,c);E(x,y+bob,4,4,'#fff');g.strokeStyle=c2;g.lineWidth=2;g.beginPath();g.moveTo(x-12,y+bob-4);g.lineTo(x-5,y+bob+1);g.lineTo(x-9,y+bob+2);g.lineTo(x-2,y+bob+9);g.stroke();break;
  case 'angel':E(x-11,y-3+bob,9,5,'#fffbe8');E(x+11,y-3+bob,9,5,'#fffbe8');g.fillStyle=rgba(c2,.3);g.beginPath();g.arc(x,y-14+bob,8,0,TAU);g.fill();E(x,y+bob,7,9,c2);E(x,y-8+bob,5,5,'#fff2c8');g.strokeStyle='#ffe27a';g.lineWidth=1.6;g.beginPath();g.ellipse(x,y-15+bob,5,2,0,0,TAU);g.stroke();break;
  case 'star':g.fillStyle=rgba(c,.3);g.beginPath();g.arc(x,y+bob,15,0,TAU);g.fill();g.fillStyle=c2;g.beginPath();for(let i=0;i<10;i++){const rr=i%2?5:12,an=-Math.PI/2+i*Math.PI/5+T;g.lineTo(x+Math.cos(an)*rr,y+bob+Math.sin(an)*rr)}g.closePath();g.fill();break;
  case 'shroom':E(x,y-4,12,8,c);E(x-4,y-6,3,2,c2);E(x+4,y-3,2,2,c2);Q(x-3,y+1,6,11,'#e8e0cc');Q(x-5,y-1,2,2,'#1a1020');Q(x+3,y-1,2,2,'#1a1020');break;
  default:Q(x-4,y-4,8,18,'#4a3622');E(x,y-8,13,13,'#3e8a30');E(x-4,y-11,5,5,'#8be05a')}
 g.globalAlpha=1}}
function drawPlayer(){const x=P.x,y=P.y,bob=P.moving?Math.sin(T*14)*2:Math.sin(T*3)*1;
 ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(x,y+16,12,4,0,0,TAU);ctx.fill();
 if(P.iframes>0&&Math.floor(T*24)%2===0)return;
 ctx.imageSmoothingEnabled=false;const fr=P.moving?Math.floor(T*8)%2:0;blit((SPR.magos[P.char]||SPR.mago).f[fr],x,y-2+bob,2.3,P.sgn<0)}
function drawProjsSolid(){for(const p of projs){if(p.fx!=='rock')continue;ctx.fillStyle='#7a5c40';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,TAU);ctx.fill();ctx.fillStyle='#a8845e';ctx.beginPath();ctx.arc(p.x-p.r*.3,p.y-p.r*.3,p.r*.45,0,TAU);ctx.fill()}}
function drawGlowLayer(){
 const pc=P.els.length?EL[P.els[0].id].c:'#c9a24a',bob=P.moving?Math.sin(T*14)*2:Math.sin(T*3);
 gl(P.x,P.y,70,pc,.14);gl(P.x+P.sgn*11,P.y-13+bob,13,pc,.95);
 for(const e of enemies){if(e.dead||!onScreen(e.x,e.y,60))continue;if(e.elite||e.boss||e.mini)gl(e.x,e.y,e.r*2.4,e.boss?e.def.c2:e.mini?'#ff9a3d':'#c9a24a',e.boss?.35:.2);
  if(e.st.burn>0)gl(e.x,e.y-2,e.r*1.7,'#ff7a33',.5);if(e.st.stun>0)gl(e.x,e.y,e.r*1.4,'#ffe14d',.25)}
 for(const p of projs){if(p.fx==='rock'||!onScreen(p.x,p.y,80))continue;
  if(p.fx==='blade'){ctx.globalAlpha=.9;ctx.strokeStyle=p.c2;ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x-Math.cos(p.ang)*6,p.y-Math.sin(p.ang)*6,p.r*1.6,p.ang-1,p.ang+1);ctx.stroke();gl(p.x,p.y,p.r*2,p.c,.6)}
  else if(p.fx==='lance'){ctx.globalAlpha=.95;ctx.strokeStyle=p.c;ctx.lineWidth=p.r*1.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x-p.vx*.05,p.y-p.vy*.05);ctx.lineTo(p.x,p.y);ctx.stroke();gl(p.x,p.y,p.r*2.2,p.c2,.6)}
  else if(p.fx==='wave'){ctx.globalAlpha=.85;ctx.strokeStyle=p.c2;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.arc(p.x-Math.cos(p.ang)*p.r*.6,p.y-Math.sin(p.ang)*p.r*.6,p.r*1.3,p.ang-1.1,p.ang+1.1);ctx.stroke();gl(p.x,p.y,p.r*2.4,p.c,.4)}
  else if(p.fx==='phoenix'){gl(p.x,p.y,p.r*2.6,p.c,.7);gl(p.x,p.y,p.r*1.2,p.c2,.9);ctx.globalAlpha=.9;ctx.fillStyle=p.c2;const px=-Math.sin(p.ang),py=Math.cos(p.ang),fl=Math.sin(T*18)*.3+1;
   ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+px*p.r*2.2*fl-Math.cos(p.ang)*p.r*1.4,p.y+py*p.r*2.2*fl-Math.sin(p.ang)*p.r*1.4);ctx.lineTo(p.x-Math.cos(p.ang)*p.r*.6,p.y-Math.sin(p.ang)*p.r*.6);ctx.fill();
   ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-px*p.r*2.2*fl-Math.cos(p.ang)*p.r*1.4,p.y-py*p.r*2.2*fl-Math.sin(p.ang)*p.r*1.4);ctx.lineTo(p.x-Math.cos(p.ang)*p.r*.6,p.y-Math.sin(p.ang)*p.r*.6);ctx.fill()}
  else drawProjFam(p)}
 drawOrbitsFx();
 drawStrikesGlow();
 for(const f of fxs){const k=f.life/f.max;
  if(f.t==='ring'){ctx.globalAlpha=k*.9;ctx.strokeStyle=f.c;ctx.lineWidth=4*k+1;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1-k*.85),0,TAU);ctx.stroke()}
 else if(f.t==='arc')drawArcFx(f,k);
  else if(f.t==='bolt')drawBoltFx(f,k);
  else if(f.t==='beam')drawBeamFx(f,k);
  else if(f.t==='nova')drawNovaFx(f,k);
  else if(f.t==='pillar')drawPillarFx(f,k)}
 for(const p of parts){const k=p.life/p.max;gl(p.x,p.y,p.s*(1+k)*1.6,p.c,Math.min(1,k*1.2))}
 ctx.globalAlpha=1}
function drawFloats(){ctx.textAlign='center';ctx.lineJoin='round';for(const f of floats){if(!onScreen(f.x,f.y,40))continue;const k=Math.min(1,f.t/f.max*2);ctx.globalAlpha=k;ctx.font=`bold ${f.size}px ${FONT}`;ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.8)';ctx.strokeText(f.txt,f.x,f.y);ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x,f.y)}ctx.globalAlpha=1}
function drawHostile(){for(const h of hstrikes){const k=1-h.t/h.max;ctx.globalAlpha=.25+.3*k;ctx.fillStyle='#ff2a3a';ctx.beginPath();ctx.arc(h.x,h.y,h.r*k,0,TAU);ctx.fill();ctx.globalAlpha=.8;ctx.strokeStyle='#ff4a5a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,TAU);ctx.stroke()}
 ctx.globalCompositeOperation='lighter';for(const s of eshots){gl(s.x,s.y,s.r*3,s.c,.9);gl(s.x,s.y,s.r,'#fff',.9)}ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}

/* ===== HUD dibujado en el lienzo ===== */
function roundRect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}

function arrowAt(x,y,col){if(onScreen(x,y,30))return;const a=Math.atan2(y-P.y,x-P.x),R=Math.min(W,H)*.42,ex=W/2+Math.cos(a)*R,ey=H/2+Math.sin(a)*R,d=Math.hypot(x-P.x,y-P.y);
 ctx.save();ctx.translate(ex,ey);ctx.rotate(a);ctx.globalAlpha=.75+.25*Math.sin(T*6);ctx.fillStyle=col;ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(-9,-10);ctx.lineTo(-9,10);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
 ctx.globalAlpha=.9;ctx.textAlign='center';ctx.font=`bold 10px ${FONT}`;ctx.fillStyle='#fff';ctx.fillText(Math.round(d/10)+' m',ex-Math.cos(a)*24,ey-Math.sin(a)*24+3);ctx.globalAlpha=1}
function drawArrows(){if(G.rift)arrowAt(G.rift.x,G.rift.y,'#c77bff');const b=G.boss;if(b&&!b.dead)arrowAt(b.x,b.y,'#ff4a5a');
 let n=0;for(const e of near.length?enemies:enemies){if(e.mini&&!e.dead&&n<2){arrowAt(e.x,e.y,'#ff9a3d');n++}}}
function drawMini(){const R=Math.min(56,W*.13),cx=W-16-R,cy=60+R,range=1500;ctx.save();ctx.globalAlpha=.85;ctx.fillStyle='rgba(8,4,14,.72)';ctx.beginPath();ctx.arc(cx,cy,R,0,TAU);ctx.fill();ctx.strokeStyle='#c9a24a';ctx.lineWidth=1.5;ctx.stroke();
 ctx.beginPath();ctx.arc(cx,cy,R-1,0,TAU);ctx.clip();const vw=W/range*R,vh=H/range*R;ctx.strokeStyle='rgba(233,221,194,.25)';ctx.lineWidth=1;ctx.strokeRect(cx-vw/2,cy-vh/2,vw,vh);
 const dot=(x,y,c,r)=>{let dx=(x-P.x)/range*R,dy=(y-P.y)/range*R;const d=Math.hypot(dx,dy),lim=R-r-2;if(d>lim){dx*=lim/d;dy*=lim/d}ctx.fillStyle=c;ctx.beginPath();ctx.arc(cx+dx,cy+dy,r,0,TAU);ctx.fill()};
 for(const p of pickups)dot(p.x,p.y,'#6ad06a',2);for(const e of enemies){if(e.mini&&!e.dead)dot(e.x,e.y,'#ff9a3d',3)}
 if(G.rift)dot(G.rift.x,G.rift.y,'#c77bff',3.5+Math.sin(T*6));if(G.boss&&!G.boss.dead)dot(G.boss.x,G.boss.y,'#ff4a5a',4.5+Math.sin(T*8));
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx,cy,2.6,0,TAU);ctx.fill();ctx.restore();ctx.globalAlpha=1}
function drawHUD(){ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';const m=16,bw=Math.min(230,W*.42);ctx.textAlign='left';ctx.lineJoin='round';
 ctx.fillStyle='rgba(8,4,14,.75)';roundRect(m,m,bw,16,3);ctx.fill();ctx.fillStyle='#a3303c';roundRect(m+1,m+1,(bw-2)*clamp(P.hp/P.mhp,0,1),14,2);ctx.fill();
 ctx.font=`12px ${FONT}`;ctx.fillStyle='#fff';ctx.fillText(`${Math.ceil(P.hp)} / ${P.mhp}`,m+6,m+12);
 ctx.fillStyle='rgba(8,4,14,.75)';roundRect(m,m+22,bw,10,3);ctx.fill();ctx.fillStyle='#8a63d0';roundRect(m+1,m+23,(bw-2)*clamp(P.xp/P.need,0,1),8,2);ctx.fill();
 ctx.fillStyle='#e9ddc2';ctx.font=`bold 13px ${FONT}`;ctx.fillText(`Nivel ${P.lvl}`,m,m+50);ctx.fillStyle='#9a8fa8';ctx.font=`12px ${FONT}`;ctx.fillText(`Bajas ${G.kills}`,m,m+66);
 ctx.textAlign='center';ctx.font=`bold 22px ${FONT}`;ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.8)';const tt=fmtTime(G.time);ctx.strokeText(tt,W/2,m+20);ctx.fillStyle='#e9ddc2';ctx.fillText(tt,W/2,m+20);
 const di=Math.min(Math.floor((G.danger-1)/3),7),dn=DANGER_NAMES[di],dc=DANGER_COLS[di],pw=Math.min(220,W*.52),px=W/2-pw/2,py=m+28;
 ctx.fillStyle='rgba(8,4,14,.8)';roundRect(px,py,pw,20,4);ctx.fill();ctx.strokeStyle=dc;ctx.lineWidth=1.5;roundRect(px,py,pw,20,4);ctx.stroke();
 ctx.fillStyle=dc;ctx.font=`bold 13px ${FONT}`;ctx.fillText(`Dificultad ${G.danger} · ${dn}`,W/2,py+14);
 ctx.fillStyle='rgba(8,4,14,.8)';ctx.fillRect(px,py+22,pw,3);ctx.fillStyle=dc;ctx.fillRect(px,py+22,pw*((G.time%50)/50),3);
 let by=m+62;
 const bb=G.duel?G.duel.boss:(G.boss&&!G.boss.dead?G.boss:null);
 if(bb&&bb.immortal){const bw2=Math.min(420,W*.7),left=Math.max(0,G.finalEnd-G.time);ctx.fillStyle='rgba(8,4,14,.85)';roundRect(W/2-bw2/2,by,bw2,34,4);ctx.fill();ctx.fillStyle=bb.def.c2;ctx.globalAlpha=.35;roundRect(W/2-bw2/2+1,by+1,(bw2-2)*clamp(left/FINAL_T,0,1),32,3);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#fff';ctx.font=`bold 12px ${FONT}`;ctx.fillText(`${bb.def.n} · inmortal · ${Math.ceil(left)} s`,W/2,by+14);ctx.fillStyle='#ffd24a';ctx.font=`bold 15px ${FONT}`;ctx.fillText(`Daño: ${Math.round(G.finalDmg).toLocaleString('es-ES')}`,W/2,by+29);by+=42}
 else if(bb){const bw2=Math.min(420,W*.7);ctx.fillStyle='rgba(8,4,14,.8)';roundRect(W/2-bw2/2,by,bw2,14,3);ctx.fill();ctx.fillStyle=bb.def.c2;roundRect(W/2-bw2/2+1,by+1,(bw2-2)*clamp(bb.hp/bb.mhp,0,1),12,2);ctx.fill();
  ctx.fillStyle='#fff';ctx.font=`bold 12px ${FONT}`;ctx.fillText(bb.def.n,W/2,by+11);by+=22}
 else if(!G.bossSpawned&&!G.mode.noBoss&&!G.mode.rush&&G.time>TIEMPO_BOSS-30){ctx.fillStyle='#c8606c';ctx.font=`bold 13px ${FONT}`;ctx.fillText('El boss está cerca…',W/2,by+8);by+=18}
 if(G.rift){ctx.fillStyle='#c77bff';ctx.font=`bold 13px ${FONT}`;ctx.fillText(`Grieta abierta: ${Math.ceil(G.rift.life)} s`,W/2,by+8);by+=18}
 const mb=enemies.find(q=>q.mini&&!q.dead);if(mb){const bw3=Math.min(300,W*.6);ctx.fillStyle='rgba(8,4,14,.8)';roundRect(W/2-bw3/2,by,bw3,12,3);ctx.fill();ctx.fillStyle='#ff9a3d';roundRect(W/2-bw3/2+1,by+1,(bw3-2)*clamp(mb.hp/mb.mhp,0,1),10,2);ctx.fill();ctx.fillStyle='#fff';ctx.font=`bold 10px ${FONT}`;ctx.fillText(mb.def.n,W/2,by+10);by+=18}
 for(const b of G.banners){ctx.globalAlpha=Math.min(1,b.t);ctx.font=`bold ${W<500?14:17}px ${FONT}`;ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.strokeText(b.txt,W/2,by+16);ctx.fillStyle=b.col;ctx.fillText(b.txt,W/2,by+16);by+=24}ctx.globalAlpha=1;
 const n=P.els.length,cw=58,x0=W/2-n*cw/2,y0=H-m-62-(('ontouchstart' in window)?8:0);
 P.els.forEach((pe,i)=>{const e=EL[pe.id],x=x0+i*cw;
  ctx.fillStyle='rgba(8,4,14,.8)';roundRect(x+3,y0,cw-6,58,4);ctx.fill();ctx.strokeStyle=e.c;ctx.globalAlpha=.7;ctx.lineWidth=1.2;roundRect(x+3,y0,cw-6,56,4);ctx.stroke();ctx.globalAlpha=1;
  ctx.drawImage(iconCanvas(pe.id,44),x+7,y0+2,44,44);if((pe.form||1)>1){ctx.textAlign='left';ctx.font='bold 11px '+FONT;ctx.fillStyle=e.c2;ctx.fillText(pe.form===2?'II':'III',x+cw-24,y0+14)}
  for(let l=0;l<MAXLVL;l++){ctx.fillStyle=l<pe.lvl?e.c:'#3a2b4d';ctx.fillRect(x+8+l*10,y0+36,8,3)}
  if(pe.lvl<MAXLVL||canEvo(pe)){const T_=xpTab(pe),lo=pe.lvl>1?T_[pe.lvl-2]:0,hi=T_[pe.lvl-1],f=clamp((pe.xp-lo)/(hi-lo),0,1);ctx.fillStyle='#2a1f3b';ctx.fillRect(x+8,y0+51,cw-16,3);ctx.fillStyle=e.c;ctx.fillRect(x+8,y0+51,(cw-16)*f,3)}
  for(let l=0;l<4;l++){ctx.fillStyle=pe.own[l]?(l===3?'#ffd24a':e.c2):'#3a2b4d';ctx.fillRect(x+8+l*10,y0+44,8,4)}});
 const fn=G.fuseItems+G.supItems;if(fn!==G.fuseShown){G.fuseShown=fn;const fb=$('btnFusion');fb.hidden=!fn;fb.textContent=`Fragmento ×${fn} (F)`+(MAXSLOTS<5&&P.els.length>=MAXSLOTS?` · ${G.fuseItems}/5`:'');fb.classList.toggle('glow',fn>0)}
 if(fn){ctx.textAlign='center';ctx.fillStyle='#ffd24a';ctx.globalAlpha=.6+.4*Math.sin(T*5);ctx.font=`bold 12px ${FONT}`;ctx.fillText(slotOK()?'5 FRAGMENTOS: ¡puedes ganar un slot extra! (F)':G.fuseItems>0?(P.els.length>=2?'FUSIÓN POSIBLE · pulsa F':'Necesitas 2 elementos para fusionar'):'CORAZÓN SUPREMO · pulsa F',W/2,y0-8);ctx.globalAlpha=1}
 if(!G.duel){drawArrows();drawMini()}
P.relics.forEach((id,i)=>{const im=relicImg(RELICS.find(r=>r.id===id));if(im.complete&&im.naturalWidth)ctx.drawImage(im,m+(i%6)*26,m+74+Math.floor(i/6)*26,24,24)});
 if(joy.active){ctx.globalAlpha=.35;ctx.strokeStyle='#e9ddc2';ctx.lineWidth=2;ctx.beginPath();ctx.arc(joy.ox,joy.oy,50,0,TAU);ctx.stroke();ctx.fillStyle='#e9ddc2';ctx.beginPath();ctx.arc(joy.ox+joy.x*40,joy.oy+joy.y*40,20,0,TAU);ctx.fill();ctx.globalAlpha=1}}

/* ===== fondo animado del menú: humo, brasas, runas flotantes y círculo mágico ===== */
const menuBg={emb:[],runes:[],fog:[]};
function initMenuBg(){menuBg.emb=[];menuBg.runes=[];menuBg.fog=[];
 for(let i=0;i<90;i++)menuBg.emb.push({x:rnd(0,W),y:rnd(0,H),vy:rnd(12,45),s:rnd(.7,2.4),ph:rnd(0,6.28),c:pick(['#ff7a33','#a064ff','#c9a24a'])});
 for(let i=0;i<16;i++)menuBg.runes.push({x:rnd(0,W),y:rnd(0,H),s:rnd(14,30),seed:i*5+1,ph:rnd(0,6.28),vy:rnd(5,16)});
 for(let i=0;i<6;i++)menuBg.fog.push({x:rnd(0,W),y:rnd(0,H),r:rnd(200,380),vx:rnd(-14,14),c:pick(['#4a2a78','#6a1f2e','#2a2058'])})}
function updateMenuBg(dt){for(const e of menuBg.emb){e.y-=e.vy*dt;e.x+=Math.sin(T+e.ph)*10*dt;if(e.y<-10){e.y=H+10;e.x=rnd(0,W)}}
 for(const r of menuBg.runes){r.y-=r.vy*dt;if(r.y<-40){r.y=H+40;r.x=rnd(0,W)}}
 for(const f of menuBg.fog){f.x+=f.vx*dt;if(f.x<-f.r)f.x=W+f.r;if(f.x>W+f.r)f.x=-f.r}}
function drawMenuBg(){ctx.fillStyle='#07050b';ctx.fillRect(0,0,W,H);
 const cx=W/2,cy=H*.4,R=Math.min(W,H)*.46;ctx.save();ctx.translate(cx,cy);ctx.strokeStyle='rgba(201,162,74,.2)';ctx.lineWidth=1.5;
 ctx.beginPath();ctx.arc(0,0,R,0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(0,0,R*.93,0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(0,0,R*.6,0,TAU);ctx.stroke();
 ctx.rotate(T*.06);for(let i=0;i<48;i++){const a=i/48*TAU;ctx.beginPath();ctx.moveTo(Math.cos(a)*R*.93,Math.sin(a)*R*.93);ctx.lineTo(Math.cos(a)*R*(i%4?.97:1.02),Math.sin(a)*R*(i%4?.97:1.02));ctx.stroke()}
 for(let i=0;i<12;i++){const a=i/12*TAU;drawRune(Math.cos(a)*R*.8,Math.sin(a)*R*.8,R*.05,i*3+2,'rgba(201,162,74,.28)',1.6)}
 ctx.rotate(-T*.12);ctx.strokeStyle='rgba(163,48,60,.28)';ctx.beginPath();for(let i=0;i<7;i++){const a=i*3/7*TAU-Math.PI/2;ctx[i?'lineTo':'moveTo'](Math.cos(a)*R*.6,Math.sin(a)*R*.6)}ctx.closePath();ctx.stroke();ctx.restore();
 ctx.globalCompositeOperation='lighter';for(const f of menuBg.fog)gl(f.x,f.y,f.r,f.c,.12);
 for(const r of menuBg.runes){ctx.globalCompositeOperation='source-over';drawRune(r.x,r.y,r.s,r.seed,`rgba(160,110,255,${.12+.12*Math.sin(T+r.ph)})`,2)}
 ctx.globalCompositeOperation='lighter';for(const e of menuBg.emb)gl(e.x,e.y,e.s*3,e.c,.5+.3*Math.sin(T*3+e.ph));
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.drawImage(vig,0,0,W,H)}

function render(){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.setTransform(DPR,0,0,DPR,0,0);
 if(!G||['menu','select','grim','opt','shop'].includes(scene)){drawMenuBg();return}
 const sx=(Math.random()-.5)*cam.shake,sy=(Math.random()-.5)*cam.shake;
 ctx.save();ctx.translate(-Math.round(cam.x)+sx,-Math.round(cam.y)+sy);
 drawFloor();if(G.duel)drawArena();drawZoneBase();drawGems();drawPickups();drawVfxSolid();drawEnemies();drawAllies();drawPowerAura();drawPlayer();drawSParts();drawAim();drawProjsSolid();
 ctx.globalCompositeOperation='lighter';drawZoneGlow();drawGlowLayer();drawRift();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
 drawFloats();drawHostile();ctx.restore();if(G.map.mist)drawMist();
 ctx.globalAlpha=1;ctx.drawImage(vig,0,0,W,H);
 if(zones.some(z=>z.fx==='sandstorm')){ctx.fillStyle='rgba(214,170,90,.16)';ctx.fillRect(0,0,W,H)}
 if(G.freezeTint>0){ctx.fillStyle=`rgba(170,225,255,${Math.min(.2,G.freezeTint*.1)})`;ctx.fillRect(0,0,W,H)}
 if(P.hurtT>0){ctx.fillStyle=`rgba(170,20,35,${P.hurtT*.8})`;ctx.fillRect(0,0,W,H)}
 if(G.flash){ctx.globalAlpha=G.flash.a;ctx.fillStyle=G.flash.c;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
 drawHUD()}

