/* =====================================================================
   CAPA 22 · mapas con personalidad: suelo pintado, adornos y peligros propios
   ===================================================================== */
(function(){
const S=120,MT={};
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rng=seed=>{let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}};
const wob=(g,x,y,len,ang,rn,seg,j)=>{g.beginPath();g.moveTo(x,y);for(let i=0;i<seg;i++){ang+=(rn()-.5)*j;x+=Math.cos(ang)*len/seg;y+=Math.sin(ang)*len/seg;g.lineTo(x,y)}g.stroke();return[x,y,ang]};
const ell=(g,x,y,rx,ry,col)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()};
const grad=(g,x,y,r,c0,c1)=>{const q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
/* ---- pintores de suelo: (g, v, rn) ---- */
const FLOOR={
 ruinas(g,v,rn){g.fillStyle=['#1d1830','#201a35','#18132b','#241d3b'][v%4];g.fillRect(0,0,S,S);
  const rows=3;for(let r=0;r<rows;r++){const h=S/rows,off=(r%2)*20;for(let c=-1;c<3;c++){const x=c*60+off,y=r*h;g.fillStyle=`rgba(${60+rn()*25|0},${50+rn()*20|0},${90+rn()*30|0},.35)`;g.fillRect(x+2,y+2,56,h-4);g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=2;g.strokeRect(x+1,y+1,58,h-2)}}
  g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=1.3;for(let i=0;i<2;i++)wob(g,rn()*S,rn()*S,40+rn()*40,rn()*TAU,rn,6,1.2);
  for(let i=0;i<10;i++){g.fillStyle=rn()<.5?'rgba(70,110,70,.35)':'rgba(120,100,170,.2)';g.fillRect(rn()*S,rn()*S,2+rn()*3,2)}
  if(v===3||v===6){g.strokeStyle='rgba(150,110,255,.5)';g.lineWidth=1.5;g.beginPath();g.arc(60,60,28,0,TAU);g.stroke();g.beginPath();g.arc(60,60,20,0,TAU);g.stroke();for(let i=0;i<5;i++){const a=i/5*TAU;g.beginPath();g.moveTo(60+Math.cos(a)*20,60+Math.sin(a)*20);g.lineTo(60+Math.cos(a+2.5)*28,60+Math.sin(a+2.5)*28);g.stroke()}grad(g,60,60,34,'rgba(150,110,255,.18)','rgba(150,110,255,0)')}},
 volcan(g,v,rn){g.fillStyle=['#150a08','#190c09','#120706','#1c0e0a'][v%4];g.fillRect(0,0,S,S);
  for(let i=0;i<8;i++)ell(g,rn()*S,rn()*S,8+rn()*22,5+rn()*12,rn()<.5?'rgba(0,0,0,.35)':'rgba(70,32,20,.25)');
  const nl=1+(v%3);for(let i=0;i<nl;i++){const x=rn()*S,y=rn()*S,a=rn()*TAU;g.lineCap='round';
   g.strokeStyle='rgba(255,70,10,.28)';g.lineWidth=9;wob(g,x,y,70+rn()*40,a,rn,7,1.6);
   const st=rn;g.strokeStyle='#ff7a1f';g.lineWidth=2.4;wob(g,x,y,70+rn()*40,a,rn,7,1.6);}
  for(let i=0;i<16;i++){g.fillStyle=rn()<.5?'#ff9a3a':'#ffd070';g.fillRect(rn()*S,rn()*S,1.5,1.5)}
  g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=1.2;wob(g,rn()*S,rn()*S,40,rn()*TAU,rn,5,1.3)},
 glaciar(g,v,rn){g.fillStyle=['#0d1b2a','#0f2033','#0b1724','#12263a'][v%4];g.fillRect(0,0,S,S);
  for(let i=0;i<7;i++)ell(g,rn()*S,rn()*S,12+rn()*28,6+rn()*14,rn()<.5?'rgba(160,220,255,.09)':'rgba(5,15,30,.3)');
  g.lineCap='round';for(let i=0;i<3;i++){const x=rn()*S,y=rn()*S,a=rn()*TAU;g.strokeStyle='rgba(200,240,255,.35)';g.lineWidth=1.6;const r=wob(g,x,y,40+rn()*50,a,rn,6,1.3);
   if(rn()<.7){g.lineWidth=1;wob(g,r[0],r[1],18,r[2]+1,rn,3,1)}}
  for(let i=0;i<14;i++){const x=rn()*S,y=rn()*S;g.fillStyle='rgba(230,248,255,.7)';g.fillRect(x,y,1.5,1.5);if(i<3){g.fillRect(x-3,y+.3,7,.8);g.fillRect(x+.3,y-3,.8,7)}}
  if(v%3===1)ell(g,rn()*S,rn()*S,18+rn()*10,8,'rgba(240,250,255,.14)')},
 bosque(g,v,rn){g.fillStyle=['#1a120a','#1d140b','#150e08','#20160c'][v%4];g.fillRect(0,0,S,S);
  for(let i=0;i<8;i++)ell(g,rn()*S,rn()*S,8+rn()*20,5+rn()*10,rn()<.5?'rgba(0,0,0,.28)':'rgba(70,50,25,.25)');
  for(let i=0;i<22;i++){const x=rn()*S,y=rn()*S;g.save();g.translate(x,y);g.rotate(rn()*TAU);g.fillStyle=['#7a4a1c','#9a5f24','#5e3a16','#a8782c'][i%4];g.globalAlpha=.8;g.beginPath();g.ellipse(0,0,4+rn()*3,2+rn(),0,0,TAU);g.fill();g.restore()}
  g.lineCap='round';g.strokeStyle='#2a1a0c';g.lineWidth=3;for(let i=0;i<2;i++)wob(g,rn()*S,rn()*S,50+rn()*40,rn()*TAU,rn,6,1.4);
  if(v%2===0){for(let i=0;i<2;i++){const x=10+rn()*100,y=10+rn()*100;g.fillStyle='#d8c8a0';g.fillRect(x-1,y,2,5);ell(g,x,y,4,2.6,'#b0402a');g.fillStyle='#f0e0c0';g.fillRect(x-2,y-1,1,1)}}},
 desierto(g,v,rn){g.fillStyle=['#2a1f10','#2e2212','#251b0e','#322614'][v%4];g.fillRect(0,0,S,S);
  g.lineWidth=2;for(let i=0;i<5;i++){const y=10+i*24+rn()*8;g.strokeStyle=i%2?'rgba(255,225,150,.1)':'rgba(0,0,0,.2)';g.beginPath();g.moveTo(0,y);for(let x=0;x<=S;x+=10)g.lineTo(x,y+Math.sin(x*.07+v+i)*5);g.stroke()}
  for(let i=0;i<30;i++){g.fillStyle=rn()<.5?'rgba(255,225,150,.25)':'rgba(0,0,0,.25)';g.fillRect(rn()*S,rn()*S,1.5,1.5)}
  if(v%3===0)for(let i=0;i<3;i++)ell(g,rn()*S,rn()*S,2+rn()*3,1.5+rn()*2,'#5a4a34');
  if(v===5){g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1.3;wob(g,rn()*S,rn()*S,50,rn()*TAU,rn,5,1.2)}},
 marea(g,v,rn){g.fillStyle=['#0c141a','#0e1820','#0a1116','#101c24'][v%4];g.fillRect(0,0,S,S);
  for(let i=0;i<9;i++){ell(g,rn()*S,rn()*S,6+rn()*16,4+rn()*9,rn()<.5?'rgba(0,0,0,.3)':'rgba(60,90,110,.2)')}
  for(let i=0;i<5;i++){const x=rn()*S,y=rn()*S;g.fillStyle=['#2a3640','#34424e','#222c35'][i%3];g.beginPath();g.ellipse(x,y,5+rn()*7,4+rn()*5,rn(),0,TAU);g.fill();g.fillStyle='rgba(180,220,240,.14)';g.fillRect(x-3,y-2,4,1.5)}
  if(v%3!==2){const x=20+rn()*80,y=20+rn()*80,rx=14+rn()*14,ry=8+rn()*7;ell(g,x,y,rx,ry,'rgba(20,50,80,.7)');g.strokeStyle='rgba(140,200,240,.5)';g.lineWidth=1;g.beginPath();g.ellipse(x,y,rx*.6,ry*.6,0,0,TAU);g.stroke();g.fillStyle='rgba(220,245,255,.5)';g.fillRect(x-rx*.4,y-ry*.4,3,1)}}
};
/* ---- adornos (sprites sueltos) ---- */
const PROPS={
 ruinas:[
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(w/2,h-8,24,7,0,0,TAU);g.fill();g.fillStyle='#4a4266';g.fillRect(w/2-14,28,28,h-34);g.fillStyle='#5f5784';g.fillRect(w/2-14,28,9,h-34);g.fillStyle='#38314f';g.fillRect(w/2-18,h-16,36,9);g.fillRect(w/2-17,22,34,8);g.strokeStyle='#2a2440';g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.moveTo(w/2-5+i*7,32);g.lineTo(w/2-5+i*7,h-18);g.stroke()}g.fillStyle='#38314f';g.beginPath();g.moveTo(w/2-14,28);g.lineTo(w/2-3,20);g.lineTo(w/2+10,30);g.fill()},
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(w/2,h/2+6,30,10,0,0,TAU);g.fill();for(let i=0;i<9;i++){const x=w/2+(i-4)*5,y=h/2+Math.sin(i*2)*5;g.fillStyle=['#4a4266','#38314f','#5f5784'][i%3];g.beginPath();g.moveTo(x-8,y+6);g.lineTo(x-2,y-8);g.lineTo(x+8,y+2);g.lineTo(x+6,y+8);g.fill()}},
  (g,w,h)=>{grad(g,w/2,h/2,40,'rgba(160,110,255,.35)','rgba(160,110,255,0)');g.fillStyle='#2a2440';g.fillRect(w/2-9,h/2,18,16);g.fillStyle='#3a3258';g.fillRect(w/2-12,h/2-4,24,6);g.fillStyle='#d6b8ff';g.beginPath();g.moveTo(w/2,h/2-22);g.lineTo(w/2+7,h/2-6);g.lineTo(w/2-7,h/2-6);g.fill();g.fillStyle='#fff';g.fillRect(w/2-1,h/2-14,2,6)},
  (g,w,h)=>{g.save();g.translate(w/2,h/2);g.rotate(.4);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-26,-4,56,18);g.fillStyle='#463e62';g.fillRect(-28,-10,56,18);g.fillStyle='#5a5280';g.fillRect(-28,-10,56,5);g.strokeStyle='#2a2440';g.strokeRect(-28,-10,56,18);g.restore()}],
 volcan:[
  (g,w,h)=>{grad(g,w/2,h/2,48,'rgba(255,80,10,.55)','rgba(255,80,10,0)');g.fillStyle='#ff6a1a';g.beginPath();g.ellipse(w/2,h/2,26,14,0,0,TAU);g.fill();g.fillStyle='#ffb040';g.beginPath();g.ellipse(w/2-3,h/2-2,16,8,0,0,TAU);g.fill();g.fillStyle='#fff0a0';g.beginPath();g.ellipse(w/2-5,h/2-3,7,3,0,0,TAU);g.fill();g.strokeStyle='#1a0a08';g.lineWidth=4;g.beginPath();g.ellipse(w/2,h/2,28,16,0,0,TAU);g.stroke()},
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(w/2,h-12,26,8,0,0,TAU);g.fill();for(let i=0;i<4;i++){const x=w/2+(i-1.5)*11,hh=22+(i%2)*16;g.fillStyle='#0c0810';g.beginPath();g.moveTo(x-7,h-12);g.lineTo(x,h-12-hh);g.lineTo(x+7,h-12);g.fill();g.fillStyle='#3a2a52';g.beginPath();g.moveTo(x-2,h-14);g.lineTo(x,h-12-hh);g.lineTo(x+3,h-14);g.fill()}},
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(w/2,h/2+10,26,8,0,0,TAU);g.fill();g.fillStyle='#2c1f1a';g.beginPath();g.moveTo(w/2-24,h/2+8);g.lineTo(w/2-14,h/2-14);g.lineTo(w/2+8,h/2-18);g.lineTo(w/2+26,h/2+6);g.fill();g.fillStyle='#46322a';g.beginPath();g.moveTo(w/2-14,h/2-14);g.lineTo(w/2+8,h/2-18);g.lineTo(w/2+2,h/2-4);g.fill();g.strokeStyle='#ff6a1a';g.lineWidth=1.5;g.beginPath();g.moveTo(w/2-8,h/2+6);g.lineTo(w/2+4,h/2-2);g.lineTo(w/2+10,h/2+6);g.stroke()},
  (g,w,h)=>{g.fillStyle='#d8cdb8';g.beginPath();g.arc(w/2,h/2,11,Math.PI,0);g.fillRect(w/2-11,h/2,22,8);g.fill();g.fillStyle='#1a0a08';g.fillRect(w/2-7,h/2-4,5,5);g.fillRect(w/2+2,h/2-4,5,5);g.fillRect(w/2-3,h/2+3,2,5);g.fillRect(w/2+1,h/2+3,2,5)}],
 glaciar:[
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(w/2,h-10,24,7,0,0,TAU);g.fill();for(let i=0;i<4;i++){const x=w/2+(i-1.5)*11,hh=26+((i*7)%3)*14;g.fillStyle='#6fc8f0';g.beginPath();g.moveTo(x-6,h-10);g.lineTo(x-1,h-10-hh);g.lineTo(x+7,h-10);g.fill();g.fillStyle='#d8f6ff';g.beginPath();g.moveTo(x-1,h-10-hh);g.lineTo(x+7,h-10);g.lineTo(x+2,h-10);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x-3,h-18-hh*.4,1.5,8)}},
  (g,w,h)=>{ell(g,w/2,h/2,34,18,'#0a1a2c');ell(g,w/2,h/2,30,15,'#2a6a98');ell(g,w/2-4,h/2-3,20,8,'#5aa8d8');g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.4;g.beginPath();g.moveTo(w/2-14,h/2-2);g.lineTo(w/2-4,h/2+3);g.lineTo(w/2+6,h/2-4);g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(w/2+12,h/2-6,6,1.5)},
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(w/2,h/2+10,30,8,0,0,TAU);g.fill();ell(g,w/2,h/2+4,28,14,'#dcecf6');ell(g,w/2-6,h/2-2,18,9,'#f4fbff');ell(g,w/2+10,h/2+8,12,5,'#b8d4e4')},
  (g,w,h)=>{for(let i=0;i<5;i++){const x=w/2+(i-2)*8,l=10+(i%3)*8;g.fillStyle='#bfeaff';g.beginPath();g.moveTo(x-3,10);g.lineTo(x+3,10);g.lineTo(x,10+l);g.fill()}g.fillStyle='#8cc8e8';g.fillRect(w/2-22,6,44,6)}],
 bosque:[
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(w/2,h-8,22,7,0,0,TAU);g.fill();g.fillStyle='#2e2016';g.beginPath();g.moveTo(w/2-9,h-8);g.lineTo(w/2-5,26);g.lineTo(w/2+5,26);g.lineTo(w/2+9,h-8);g.fill();g.fillStyle='#46321f';g.fillRect(w/2-3,30,4,h-40);g.strokeStyle='#2e2016';g.lineWidth=3;g.lineCap='round';for(const[dx,dy,ex,ey]of[[0,34,-22,14],[0,40,20,20],[-2,28,-10,6],[2,26,12,4],[-3,48,-16,40]]){g.beginPath();g.moveTo(w/2+dx,dy);g.lineTo(w/2+ex,ey);g.stroke()}},
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(w/2,h/2+8,22,7,0,0,TAU);g.fill();g.fillStyle='#3a2818';g.fillRect(w/2-14,h/2-8,28,16);ell(g,w/2,h/2-8,14,6,'#6a4a2a');g.strokeStyle='#8a6a40';g.lineWidth=1;for(let i=1;i<4;i++){g.beginPath();g.ellipse(w/2,h/2-8,i*3.4,i*1.4,0,0,TAU);g.stroke()}ell(g,w/2+8,h/2-12,5,2,'#3e6a30')},
  (g,w,h)=>{g.strokeStyle='#3a2616';g.lineWidth=5;g.lineCap='round';for(let i=0;i<5;i++){g.beginPath();g.moveTo(w/2,h/2);g.quadraticCurveTo(w/2+Math.cos(i*1.3)*20,h/2+Math.sin(i*1.3)*14,w/2+Math.cos(i*1.3+.4)*34,h/2+Math.sin(i*1.3+.4)*24);g.stroke()}g.strokeStyle='#5a3e22';g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();g.moveTo(w/2,h/2-1);g.quadraticCurveTo(w/2+Math.cos(i*1.3)*20,h/2-1+Math.sin(i*1.3)*14,w/2+Math.cos(i*1.3+.4)*34,h/2-1+Math.sin(i*1.3+.4)*24);g.stroke()}},
  (g,w,h)=>{g.save();g.translate(w/2,h/2);g.rotate(-.25);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-32,2,66,14);g.fillStyle='#3a2616';g.fillRect(-32,-8,66,16);g.fillStyle='#5a3e22';g.fillRect(-32,-8,66,4);ell(g,-32,0,4,8,'#8a6a40');g.fillStyle='#3e6a30';g.fillRect(-10,-9,22,3);g.restore()}],
 desierto:[
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(w/2,h-8,16,5,0,0,TAU);g.fill();g.fillStyle='#2f6a3a';g.fillRect(w/2-5,22,10,h-30);g.beginPath();g.arc(w/2,22,5,Math.PI,0);g.fill();g.fillRect(w/2-17,38,5,16);g.fillRect(w/2-17,38,17,5);g.fillRect(w/2+12,32,5,16);g.fillRect(w/2,42,17,5);g.fillStyle='#4a9a56';g.fillRect(w/2-3,24,3,h-36);g.fillStyle='#f0e0b0';for(let i=0;i<5;i++)g.fillRect(w/2-6,30+i*9,1,1)},
  (g,w,h)=>{g.fillStyle='#e8dcc0';g.strokeStyle='#e8dcc0';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(w/2-30,h/2+4);g.lineTo(w/2+26,h/2+4);g.stroke();for(let i=0;i<5;i++){g.beginPath();g.ellipse(w/2-18+i*9,h/2-4,4,10,0,0,TAU);g.stroke()}g.fillStyle='#e8dcc0';g.beginPath();g.arc(w/2+32,h/2+4,8,0,TAU);g.fill();g.fillStyle='#2a1f10';g.fillRect(w/2+29,h/2+1,3,3);g.fillRect(w/2+34,h/2+1,3,3)},
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(w/2+4,h/2+12,40,10,0,0,TAU);g.fill();const q=g.createLinearGradient(0,h/2-18,0,h/2+14);q.addColorStop(0,'#6a5430');q.addColorStop(1,'#3a2c18');g.fillStyle=q;g.beginPath();g.moveTo(w/2-44,h/2+14);g.quadraticCurveTo(w/2-10,h/2-30,w/2+10,h/2-8);g.quadraticCurveTo(w/2+30,h/2+2,w/2+44,h/2+14);g.fill();g.strokeStyle='rgba(255,225,150,.25)';g.lineWidth=1.5;g.beginPath();g.moveTo(w/2-34,h/2+6);g.quadraticCurveTo(w/2-8,h/2-22,w/2+8,h/2-8);g.stroke()},
  (g,w,h)=>{g.strokeStyle='#5a4228';g.lineWidth=2;g.lineCap='round';for(let i=0;i<9;i++){const a=-1.2+i*.3;g.beginPath();g.moveTo(w/2,h-12);g.quadraticCurveTo(w/2+Math.sin(a)*14,h-34,w/2+Math.sin(a)*26,h-12-Math.cos(a)*30);g.stroke()}g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(w/2,h-10,16,4,0,0,TAU);g.fill()}],
 marea:[
  (g,w,h)=>{ell(g,w/2,h/2,34,18,'#0c1c2c');ell(g,w/2,h/2,30,15,'#1a4a70');g.strokeStyle='rgba(160,220,250,.6)';g.lineWidth=1.2;for(let i=1;i<4;i++){g.beginPath();g.ellipse(w/2,h/2,i*8,i*4.2,0,0,TAU);g.stroke()}g.fillStyle='rgba(255,255,255,.5)';g.fillRect(w/2-14,h/2-5,6,1.5);g.fillStyle='#e8a6a0';g.beginPath();g.arc(w/2+10,h/2+2,3,Math.PI,0);g.fill()},
  (g,w,h)=>{g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(w/2,h-10,30,8,0,0,TAU);g.fill();g.fillStyle='#2a3640';g.beginPath();g.moveTo(w/2-30,h-10);g.lineTo(w/2-22,h/2-6);g.lineTo(w/2-4,h/2-20);g.lineTo(w/2+18,h/2-10);g.lineTo(w/2+30,h-10);g.fill();g.fillStyle='#3e4e5c';g.beginPath();g.moveTo(w/2-22,h/2-6);g.lineTo(w/2-4,h/2-20);g.lineTo(w/2+2,h/2+6);g.fill();g.fillStyle='#3e6a4a';g.fillRect(w/2+8,h-22,12,5);g.fillStyle='rgba(180,220,240,.2)';g.fillRect(w/2-12,h/2-12,8,2)},
  (g,w,h)=>{g.strokeStyle='#2c6a3c';g.lineWidth=3;g.lineCap='round';for(let i=0;i<6;i++){const x=w/2-14+i*6;g.beginPath();g.moveTo(x,h-6);g.bezierCurveTo(x-8,h-24,x+8,h-40,x-2,h-56+i%3*4);g.stroke()}g.strokeStyle='#4a9a5a';g.lineWidth=1;for(let i=0;i<6;i++){const x=w/2-14+i*6;g.beginPath();g.moveTo(x,h-6);g.bezierCurveTo(x-8,h-24,x+8,h-40,x-2,h-56+i%3*4);g.stroke()}},
  (g,w,h)=>{g.save();g.translate(w/2,h/2);g.rotate(.5);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-30,2,62,10);g.fillStyle='#5a4a3a';g.fillRect(-30,-6,62,10);g.fillStyle='#7a6850';g.fillRect(-30,-6,62,3);g.fillStyle='#4a3c2e';g.fillRect(-12,-9,4,16);g.restore();g.fillStyle='#e8d8c0';g.beginPath();g.arc(w/2+26,h/2+12,5,Math.PI,0);g.fill();g.fillStyle='#e8a6a0';g.beginPath();g.arc(w/2-28,h/2+14,4,Math.PI,0);g.fill()}]
};
/* ---- generar y dibujar ---- */
function build(M){if(MT[M.id])return MT[M.id];const f=FLOOR[M.id];if(!f)return null;const T_=[];for(let v=0;v<8;v++){const c=mkc(S,S),g=c.getContext('2d'),rn=rng(v*977+M.id.length*131+M.id.charCodeAt(0)*7);f(g,v,rn);T_.push(c)}
 const P_=(PROPS[M.id]||[]).map(fn=>{const c=mkc(120,120),g=c.getContext('2d');fn(g,120,120);return c});return MT[M.id]={tiles:T_,props:P_}}
const _df=drawFloor;
drawFloor=function(){const M=(G&&G.map)||MAPS[0];if(M.grass)return _df();const B=build(M);if(!B)return _df();
 const x0=Math.floor(cam.x/S)-1,y0=Math.floor(cam.y/S)-1,x1=Math.floor((cam.x+W)/S)+1,y1=Math.floor((cam.y+H)/S)+1;ctx.fillStyle=M.bg;ctx.fillRect(cam.x-20,cam.y-20,W+40,H+40);ctx.imageSmoothingEnabled=false;
 for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++)ctx.drawImage(B.tiles[Math.floor(hash(gx,gy)*8)%8],gx*S,gy*S);
 const k=B.props.length;if(!k)return;const y0p=y0-1;
 for(let gy=y0p;gy<=y1;gy++)for(let gx=x0-1;gx<=x1;gx++){const h=hash(gx+977,gy-313);if(h<.84)continue;const i=Math.floor((h-.84)/.16*k*3)%k,ox=hash(gx,gy+55)*40-20,oy=hash(gx+31,gy)*40-20;ctx.drawImage(B.props[i],gx*S+ox,gy*S+oy)}
 if(M.id==='volcan'||M.id==='ruinas'){ctx.globalCompositeOperation='lighter';const col=M.id==='volcan'?'#ff6a1a':'#9a6aff';for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){const h=hash(gx+977,gy-313);if(h>=.84&&Math.floor((h-.84)/.16*k*3)%k===(M.id==='volcan'?0:2)){gl(gx*S+60,gy*S+60,70+Math.sin(T*3+gx)*8,col,.12)}}ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}};
/* ---- peligros propios del mapa ---- */
const HZ={volcan:{every:3.4,r:70,t:1.1,col:'#ff6a1a'},marea:{every:3.8,r:55,t:.85,col:'#9ab8ff'},ruinas:{every:5,r:80,t:1.2,col:'#b48cff'}};
const _am=ambient;
ambient=function(dt){_am(dt);if(!G||!G.map||G.duel||G.endAt)return;const h=HZ[G.map.id];if(!h)return;
 G.hzT=(G.hzT===undefined?h.every:G.hzT)-dt;if(G.hzT>0)return;G.hzT=h.every*rnd(.8,1.2);
 const an=rnd(0,TAU),d=rnd(40,260),x=P.x+Math.cos(an)*d,y=P.y+Math.sin(an)*d,dmg=8+Math.min(14,G.danger*1.4);
 hstrikes.push({x,y,r:h.r,t:h.t,max:h.t,dmg});
 if(G.map.id==='volcan'){ringFx(x,y,h.r,h.col,h.t,'#ffd070')}};
})();

