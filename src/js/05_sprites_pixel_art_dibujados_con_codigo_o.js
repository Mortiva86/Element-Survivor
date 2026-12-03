/* =====================================================================
   6. SPRITES PIXEL-ART (dibujados con código, originales)
   Cada sprite se pinta con rectángulos en un lienzo diminuto y se amplía sin suavizar.
   ===================================================================== */
const iconCache={};
const rc=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
function outlineCanvas(src,col){const w=src.width+2,h=src.height+2,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(src,1,1);
 const d=g.getImageData(0,0,w,h),a=d.data,o=new Uint8ClampedArray(a);const al=(x,y)=>x<0||y<0||x>=w||y>=h?0:a[(y*w+x)*4+3];
 const rgb=[parseInt(col.slice(1,3),16),parseInt(col.slice(3,5),16),parseInt(col.slice(5,7),16)];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(a[(y*w+x)*4+3]===0&&(al(x-1,y)||al(x+1,y)||al(x,y-1)||al(x,y+1))){const i=(y*w+x)*4;o[i]=rgb[0];o[i+1]=rgb[1];o[i+2]=rgb[2];o[i+3]=255}}
 g.putImageData(new ImageData(o,w,h),0,0);return c}
function whiteCanvas(c){const w=document.createElement('canvas');w.width=c.width;w.height=c.height;const g=w.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,w.width,w.height);return w}
function mkSpr(w,h,frames,ol){const f=[],wh=[];frames.forEach(fn=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const o=outlineCanvas(c,ol||'#140b1c');f.push(o);wh.push(whiteCanvas(o))});return{f,w:wh}}
function blit(img,x,y,sc,flip){const w=img.width*sc,h=img.height*sc;if(flip){ctx.save();ctx.translate(x,y);ctx.scale(-1,1);ctx.drawImage(img,-w/2,-h/2,w,h);ctx.restore()}else ctx.drawImage(img,x-w/2,y-h/2,w,h)}
const SPR={};
const F2=fn=>[0,1].map(f=>g=>fn(g,f));
/* --- el mago --- */
const mkMago=C=>mkSpr(14,18,F2((g,f)=>{
 rc(g,'#7a5530',12,4,1,13);rc(g,'#9a7a40',11,3,3,1);
 rc(g,C[0],3,8,8,8);rc(g,C[1],3,14,8,2);rc(g,C[1],3,8,1,8);rc(g,C[2],9,9,1,5);
 rc(g,'#c9a24a',3,11,8,1);rc(g,'#fff3cf',6,11,2,1);
 rc(g,C[0],10,9,3,2);rc(g,'#e8c9a0',12,10,1,1);
 rc(g,'#e8c9a0',5,6,4,3);rc(g,'#1a0f24',5,7,1,1);rc(g,'#1a0f24',8,7,1,1);rc(g,'#e8e8f0',5,9,4,2);
 rc(g,C[3],2,5,10,1);rc(g,C[3],4,3,6,2);rc(g,C[3],5,1,4,2);rc(g,C[3],6,0,3,1);rc(g,'#c9a24a',4,4,6,1);
 rc(g,'#2a1a10',4+f,16,2,2);rc(g,'#2a1a10',8-f,16,2,2)}));
SPR.magos={};CHARS.forEach(c=>{SPR.magos[c.id]=mkMago(c.cols)});SPR.mago=SPR.magos.mago;
/* --- enemigos normales --- */
SPR.esqueleto=mkSpr(14,16,F2((g,f)=>{const b='#e8e2cf',s='#a8a08a';
 rc(g,'#9a9aa8',12,2,1,8);rc(g,'#7a5530',11,9,3,1);
 rc(g,b,4,0,6,5);rc(g,s,4,4,6,1);rc(g,'#ff3b4a',5,2,1,1);rc(g,'#ff3b4a',8,2,1,1);rc(g,'#2a1a2a',6,3,2,1);
 rc(g,b,6,5,2,6);rc(g,b,4,6,6,1);rc(g,b,4,8,6,1);rc(g,b,4,10,6,1);
 rc(g,b,2,6,1,5);rc(g,b,3,6,1,1);rc(g,b,11,6,1,4);rc(g,s,5,11,4,1);
 rc(g,b,5+f,12,1,3);rc(g,b,8-f,12,1,3);rc(g,s,4+f,15,2,1);rc(g,s,8-f,15,2,1)}));
SPR.zombi=mkSpr(14,16,F2((g,f)=>{const sk='#6f9a5a',sd='#4a6d3c';
 rc(g,sk,4,0,6,5);rc(g,'#2a2a1a',4,0,6,1);rc(g,'#ffe14d',5,2,1,1);rc(g,'#ffe14d',8,2,1,1);rc(g,'#2a1010',6,4,2,1);rc(g,sd,4,3,1,2);
 rc(g,'#4a5b7a',3,5,8,5);rc(g,'#34425c',3,9,8,1);rc(g,'#4a5b7a',4,10,2,1);rc(g,'#4a5b7a',8,10,3,1);
 rc(g,sk,0,6,3,2);rc(g,sk,11,6,3,2);rc(g,sd,0,8,1,1);rc(g,sd,13,8,1,1);
 rc(g,'#3a3045',4,10,6,2);rc(g,'#3a3045',4+f,12,2,3);rc(g,'#3a3045',8-f,12,2,3);rc(g,'#1a1018',4+f,15,2,1);rc(g,'#1a1018',8-f,15,2,1)}));
SPR.murcielago=mkSpr(16,10,F2((g,f)=>{const lens=[2,4,6,5,3,1];
 lens.forEach((l,i)=>{const y=(f?2:0)+i,c=i%2?'#7a3a90':'#5a2a6e';rc(g,c,6-l,y,l,1);rc(g,c,10,y,l,1)});
 rc(g,'#3a2448',6,3,4,5);rc(g,'#3a2448',6,2,1,1);rc(g,'#3a2448',9,2,1,1);rc(g,'#ff3b4a',6,4,1,1);rc(g,'#ff3b4a',9,4,1,1);rc(g,'#fff',7,7,1,1);rc(g,'#fff',8,7,1,1)}));
SPR.babosa=mkSpr(14,10,F2((g,f)=>{const rows=f?[[3,8],[2,10],[1,12],[1,12],[1,12],[1,12]]:[[4,6],[3,8],[2,10],[1,12],[1,12],[1,12],[1,12],[1,12]],y0=f?3:1;
 rows.forEach((r,i)=>rc(g,i===rows.length-1?'#3a8a3a':'#5fc95a',r[0],y0+i,r[1],1));
 rc(g,'#c8ffc0',4,y0+2,2,1);rc(g,'#1a0f24',4,y0+3+(f?1:0),2,2);rc(g,'#1a0f24',8,y0+3+(f?1:0),2,2);rc(g,'#3a8a3a',10,y0+3,1,3)}));
SPR.fantasma=mkSpr(14,16,F2((g,f)=>{const b='#aee9e0',s='#7ac4c0';
 rc(g,b,4,0,6,1);rc(g,b,3,1,8,1);rc(g,b,2,2,10,1);rc(g,b,1,3,12,9);rc(g,s,1,6,1,6);rc(g,s,12,6,1,6);
 for(let k=0;k<4;k++)rc(g,b,1+k*3,12,3,2+((k+f)%2));
 rc(g,'#1a0f24',4,5,2,3);rc(g,'#1a0f24',8,5,2,3);rc(g,'#1a0f24',6,9,2,2)}));
SPR.ogro=mkSpr(18,18,F2((g,f)=>{const sk='#7a8a4a',sd='#566232';
 rc(g,'#6a4a2a',16,2,2,9);rc(g,'#8a6a3a',15,1,3,3);rc(g,sk,15,9,3,2);
 rc(g,sk,6,0,6,5);rc(g,sd,6,0,6,1);rc(g,'#ffe14d',7,2,1,1);rc(g,'#ffe14d',10,2,1,1);rc(g,'#fff',6,4,1,2);rc(g,'#fff',11,4,1,2);rc(g,'#2a1010',8,4,2,1);
 rc(g,'#6a3a2a',3,5,12,7);rc(g,'#4a2418',3,10,12,1);rc(g,'#c9a24a',8,10,2,1);rc(g,sk,1,6,2,6);rc(g,sk,15,6,1,3);rc(g,sd,1,11,2,1);
 rc(g,'#3a3045',5+f,12,3,5);rc(g,'#3a3045',10-f,12,3,5);rc(g,'#1a1018',5+f,17,3,1);rc(g,'#1a1018',10-f,17,3,1)}));
/* --- bosses (24x24) --- */
/* --- sprites únicos de minijefes --- */
SPR.mini_capitan=mkSpr(24,24,F2((g,f)=>{const b='#e8e2cf',s='#a8a08a',st='#8a96a8',rd='#8e2a34',dr='#5a1620',gd='#c9a24a';
 rc(g,dr,4,9,14,12);rc(g,rd,5,9,12,11);
 rc(g,st,6,0,10,3);rc(g,'#c6d0de',7,0,8,1);rc(g,gd,10,0,2,2);rc(g,st,5,3,12,2);
 rc(g,b,7,4,8,6);rc(g,s,7,9,8,1);rc(g,'#ff3b4a',8,6,2,2);rc(g,'#ff3b4a',12,6,2,2);rc(g,'#2a1a2a',10,8,2,2);
 rc(g,st,6,10,10,3);rc(g,gd,6,10,10,1);rc(g,b,8,13,6,1);rc(g,b,8,15,6,1);rc(g,b,10,12,2,6);
 rc(g,b,3,11,2,6);rc(g,st,2,10,4,2);rc(g,b,17,11,2,5);
 rc(g,'#c6d0de',20,0,2,15);rc(g,gd,18,15,6,1);rc(g,'#7a5530',20,16,2,3);
 rc(g,b,8+f,18,2,5);rc(g,b,12-f,18,2,5);rc(g,s,7+f,22,4,1);rc(g,s,11-f,22,4,1)}));
SPR.mini_abom=mkSpr(24,24,F2((g,f)=>{const sk='#7a8f6a',sd='#4f6046',pu='#6a4a7a',bl='#3a2a48',st='#d8d0b0';
 rc(g,sd,4,8,16,12);rc(g,sk,5,8,14,11);rc(g,pu,4,13,16,5);rc(g,bl,4,17,16,2);
 rc(g,sk,8,1,8,8);rc(g,sd,8,7,8,2);rc(g,'#ffe14d',9,3,2,2);rc(g,'#ffe14d',13,3,2,2);rc(g,'#ff3b4a',14,4,1,1);rc(g,'#2a1010',10,7,4,1);rc(g,st,11,7,1,1);rc(g,st,13,7,1,1);
 rc(g,st,10,0,1,3);rc(g,st,6,10,4,1);rc(g,st,14,12,4,1);rc(g,st,8,11,1,2);
 rc(g,sk,0,9+f,4,8);rc(g,sd,0,16+f,4,3);rc(g,sk,20,9-f,4,8);rc(g,sd,20,16-f,4,3);rc(g,sk,2,13,3,5);rc(g,sk,19,13,3,5);
 rc(g,bl,6,19,5,3);rc(g,bl,13,19,5,3);rc(g,'#1a1018',6+f,22,5,2);rc(g,'#1a1018',13-f,22,5,2)}));
SPR.mini_machaca=mkSpr(26,26,F2((g,f)=>{const sk='#b0763c',sd='#7a4a22',bn='#e8e2cf',s='#a8a08a',lt='#5a3a22',mt='#5a6070';
 rc(g,sk,8,1,10,9);rc(g,sd,8,8,10,2);rc(g,'#ffe14d',10,4,2,2);rc(g,'#ffe14d',14,4,2,2);rc(g,'#2a1010',10,8,6,1);rc(g,bn,10,9,2,3);rc(g,bn,14,9,2,3);
 rc(g,lt,8,0,10,2);rc(g,mt,7,0,12,1);
 rc(g,lt,5,10,16,9);rc(g,sk,6,10,14,2);rc(g,'#3a2a18',5,16,16,2);rc(g,'#c9a24a',12,12,2,4);
 rc(g,mt,2,8,6,4);rc(g,'#c6d0de',3,5,1,3);rc(g,'#c6d0de',6,5,1,3);
 rc(g,sk,18,11,4,8);rc(g,sk,3,11,3,8);
 rc(g,'#7a5530',22,6,2,16-f);rc(g,bn,20,0,6,7);rc(g,s,20,6,6,1);rc(g,bn,19,2,1,3);rc(g,bn,25,2,1,3);
 rc(g,sd,8,19,4,5);rc(g,sd,14,19,4,5);rc(g,'#2a1a10',8+f,24,4,2);rc(g,'#2a1a10',14-f,24,4,2)}));
SPR.mini_vampiro=mkSpr(28,22,F2((g,f)=>{const wn='#7a1a2e',wd='#4a0e1c',sk='#e8d8e0',bl='#1a1020';
 [2,4,6,8,6,4,2].forEach((l,i)=>{const y=((f?3:0)+i*1.2)|0;rc(g,i%2?wn:wd,9-l,y+2,l,2);rc(g,i%2?wn:wd,19,y+2,l,2)});
 rc(g,bl,10,6,8,12);rc(g,wd,9,8,10,10);rc(g,'#c9a24a',13,8,2,2);
 rc(g,sk,10,2,8,7);rc(g,bl,10,1,8,2);rc(g,bl,9,2,1,3);rc(g,bl,18,2,1,3);rc(g,'#ff3b4a',11,5,2,1);rc(g,'#ff3b4a',15,5,2,1);rc(g,'#fff',12,8,1,2);rc(g,'#fff',15,8,1,2);rc(g,'#8e1a2a',12,7,4,1);
 rc(g,bl,11,18,2,3);rc(g,bl,15,18,2,3)}));
SPR.mini_reina=mkSpr(24,22,F2((g,f)=>{const a='#5fc95a',b='#3a9a3a',c='#a8f08a',gd='#ffd24a';
 const rows=f?[[6,12],[3,18],[2,20],[1,22],[1,22],[1,22],[2,20]]:[[7,10],[4,16],[2,20],[1,22],[1,22],[1,22],[1,22],[2,20]],y0=f?4:2;
 rows.forEach((r,i)=>rc(g,i>4?b:a,r[0],y0+i*2,r[1],2));
 rc(g,c,5,y0+4,3,2);rc(g,'#fff',8,y0+4,3,3);rc(g,'#222',9,y0+5,1,2);rc(g,'#fff',14,y0+4,3,3);rc(g,'#222',15,y0+5,1,2);rc(g,'#1a4a1a',10,y0+9,5,1);
 rc(g,gd,8,1,9,2);rc(g,gd,8,0,2,1);rc(g,gd,11,0,2,1);rc(g,gd,15,0,2,1);rc(g,'#ff5a8a',12,1,1,1)}));
SPR.mini_espectro=mkSpr(20,26,F2((g,f)=>{const a='#d8e8f0',b='#9cb8c8',gd='#ffd24a',dk='#2a3a4a';
 rc(g,a,5,1,10,9);rc(g,a,3,6,14,14);rc(g,a,2,10,16,10);
 for(let i=0;i<5;i++)rc(g,a,2+i*4,20+((i+f)%2)*2,3,4);
 rc(g,b,3,14,14,2);
 rc(g,gd,6,3,8,7);rc(g,dk,7,5,2,2);rc(g,dk,11,5,2,2);rc(g,dk,9,8,2,1);rc(g,'#fff1b0',6,3,8,1);
 rc(g,a,0,11+f,3,8);rc(g,a,17,11-f,3,8);rc(g,'#8a96a8',0,18+f,3,2);rc(g,'#8a96a8',17,18-f,3,2);rc(g,'#8a96a8',1,20+f,1,4);rc(g,'#8a96a8',18,20-f,1,4)}));
SPR.boss_eterno=mkSpr(24,24,F2((g,f)=>{const d='#120a1c',m='#2a1640',l='#4b2a70',o='#ff3df0',y='#ffe0ff';
 rc(g,d,6,16,4,7);rc(g,d,14,16,4,7);rc(g,l,6,16,1,7);rc(g,l,14,16,1,7);
 rc(g,d,4,6,16,11);rc(g,m,5,7,14,4);rc(g,l,4,6,16,1);
 rc(g,d,0,4+f,5,7);rc(g,d,19,4-f,5,7);rc(g,l,0,4+f,5,1);rc(g,l,19,4-f,5,1);
 rc(g,d,-0+1,11+f,3,9);rc(g,d,20,12-f,3,9);rc(g,o,1,19+f,3,2);rc(g,o,20,20-f,3,2);
 rc(g,d,7,0,10,7);rc(g,l,7,0,10,1);rc(g,d,6,1,1,4);rc(g,d,17,1,1,4);rc(g,o,8,3,3,2);rc(g,o,13,3,3,2);rc(g,y,9,3,1,1);rc(g,y,14,3,1,1);rc(g,'#000',9,6,6,1);rc(g,o,10,6,1,1);rc(g,o,12,6,1,1);rc(g,o,14,6,1,1);
 rc(g,o,11,9,2,6);rc(g,o,8,11,3,1);rc(g,o,13,12,3,1);rc(g,y,11,10,1,3);rc(g,o,8,17,1,3);rc(g,o,15,18,1,3)}));
SPR.boss_coloso=mkSpr(24,24,F2((g,f)=>{const d='#2b2433',m='#3d3347',l='#544762',o='#ff5a1f',y='#ffc24a';
 rc(g,d,7,17,4,6);rc(g,d,13,17,4,6);rc(g,l,7,17,1,6);rc(g,l,13,17,1,6);
 rc(g,d,5,7,14,10);rc(g,m,6,8,12,3);rc(g,l,5,7,14,1);
 rc(g,d,1,6,5,5);rc(g,d,18,6,5,5);rc(g,l,1,6,5,1);rc(g,l,18,6,5,1);
 rc(g,d,0,11+f,4,8);rc(g,d,20,12-f,4,8);rc(g,m,0,19+f,4,3);rc(g,m,20,20-f,4,3);
 rc(g,d,8,1,8,6);rc(g,l,8,1,8,1);rc(g,m,9,2,6,1);rc(g,o,9,3,2,2);rc(g,o,13,3,2,2);rc(g,y,9,3,1,1);rc(g,y,13,3,1,1);rc(g,'#1a0f24',10,6,4,1);
 rc(g,o,11,9,1,6);rc(g,o,8,12,3,1);rc(g,o,12,13,4,1);rc(g,o,15,9,1,3);rc(g,y,11,11,1,2);rc(g,o,9,18,1,3);rc(g,o,14,19,1,3)}));
SPR.boss_reina=mkSpr(24,24,F2((g,f)=>{const w='#e8f4ff',ic='#b8d8ee',bl='#6ad0ff',dk='#4a7aa8';
 for(let y=10;y<23;y++){const hw=3+Math.floor((y-10)*.7);rc(g,ic,12-hw,y,hw*2,1);rc(g,w,12-hw,y,1,1);rc(g,dk,11+hw,y,1,1)}
 rc(g,bl,1,22,22,1);rc(g,bl,9,10,6,1);rc(g,w,11,13,2,6);
 rc(g,ic,5,9,2,7);rc(g,ic,17,9,2,6);rc(g,w,5,15,2,2);rc(g,w,17,14,2,2);
 rc(g,'#8ad8ff',20,3,1,19);rc(g,w,19,1,3,3);rc(g,bl,20,2,1,1);
 rc(g,'#cfe8ff',8,2,8,4);rc(g,'#cfe8ff',8,5,1,8);rc(g,'#cfe8ff',15,5,1,8);rc(g,w,9,4,6,5);rc(g,bl,10,6,1,1);rc(g,bl,13,6,1,1);rc(g,'#c06a8a',11,8,2,1);
 rc(g,'#a8e6ff',8,2,8,1);rc(g,'#a8e6ff',8,0,1,2);rc(g,'#a8e6ff',11,0,2,2);rc(g,'#a8e6ff',15,0,1,2);if(f)rc(g,w,11,0,2,1)}));
SPR.boss_arbol=mkSpr(24,24,F2((g,f)=>{const tr='#4a3622',dk='#2e2014',lf='#3e8a30',l2='#7bd150',ey='#c8ff7a';
 rc(g,tr,4,21,5,2);rc(g,tr,15,21,5,2);rc(g,tr,9,20,6,3);
 rc(g,tr,8,8,8,13);rc(g,dk,8,8,2,13);rc(g,'#5d452c',13,9,2,10);
 rc(g,tr,3,9,5,2);rc(g,tr,1,6+f,3,4);rc(g,tr,16,9,5,2);rc(g,tr,20,7-f,3,4);rc(g,l2,1,5+f,2,2);rc(g,l2,21,6-f,2,2);
 rc(g,lf,4,1,16,6);rc(g,lf,2,3,20,4);rc(g,l2,6,0,6,2);rc(g,l2,14,2,5,2);rc(g,l2,4,4,3,2);rc(g,'#2a5a22',3,6,18,1);
 rc(g,ey,10,11,2,2);rc(g,ey,13,11,2,2);rc(g,'#1a0f10',10,15,5,2);rc(g,tr,11,15,1,1)}));
SPR.boss_rey=mkSpr(24,24,F2((g,f)=>{const bn='#e8e2cf',sh='#a8a08a',gd='#c9a24a',rd='#8e2a34',dr='#5a1620';
 rc(g,rd,3,9,18,13);rc(g,dr,3,9,2,13);rc(g,dr,19,9,2,13);rc(g,dr,3,21,18,1);
 rc(g,bn,8,9,8,1);rc(g,bn,8,11,8,1);rc(g,bn,8,13,8,1);rc(g,bn,11,8,2,9);rc(g,sh,9,16,6,2);rc(g,bn,9,18,2,5);rc(g,bn,13,18,2,5);
 rc(g,bn,8,2,8,6);rc(g,sh,8,7,8,1);rc(g,'#ff3b4a',9,4,2,2);rc(g,'#ff3b4a',13,4,2,2);rc(g,'#2a1a2a',11,6,2,1);
 rc(g,gd,8,1,8,1);rc(g,gd,8,0,1,1);rc(g,gd,11,0,2,1);rc(g,gd,15,0,1,1);rc(g,'#ff3b4a',11,1,2,1);
 rc(g,bn,5,10,2,7);rc(g,bn,17,10,2,7);rc(g,gd,4,8,4,2);rc(g,gd,16,8,4,2);
 rc(g,'#c0c4d0',21,1+f,2,16);rc(g,gd,19,16+f,6,1);rc(g,'#7a5530',21,17+f,2,3)}));
SPR.boss_hidra=mkSpr(24,24,F2((g,f)=>{const bd='#2f7a9a',lt='#4fa6c0',dk='#1e4f66',ey='#ffe14d',wt='#6ad0ff';
 rc(g,dk,2,17,20,5);rc(g,bd,3,16,18,5);rc(g,lt,5,17,3,1);rc(g,lt,11,18,3,1);rc(g,lt,17,17,3,1);
 [3,10,17].forEach((x,i)=>{const o=(i+f)%2;rc(g,bd,x+1,9+o,3,8);rc(g,lt,x+1,9+o,1,8);rc(g,bd,x-1,4+o,7,5);rc(g,lt,x-1,4+o,7,1);rc(g,ey,x,6+o,1,1);rc(g,ey,x+4,6+o,1,1);rc(g,'#fff',x+1,9+o,1,1);rc(g,'#fff',x+3,9+o,1,1);rc(g,'#c0405a',x+2,8+o,1,1)});
 rc(g,wt,0,22,24,1);rc(g,wt,f?1:0,23,22,1)}));
/* --- iconos de elementos (16x16, escaneados por filas: [y,x,ancho,color]) --- */
const PIX={
 fuego:[[1,8,1,'a'],[2,7,2,'a'],[3,7,2,'a'],[4,6,3,'a'],[5,6,3,'a'],[6,5,5,'a'],[7,5,6,'a'],[8,4,7,'a'],[9,4,8,'a'],[10,3,9,'a'],[11,3,10,'a'],[12,3,10,'a'],[13,4,8,'a'],[14,5,6,'a'],[9,4,2,'d'],[10,3,2,'d'],[11,3,2,'d'],[12,3,2,'d'],[13,4,1,'d'],[8,8,2,'b'],[9,7,3,'b'],[10,6,5,'b'],[11,6,5,'b'],[12,6,5,'b'],[13,7,3,'b']],
 agua:[[1,8,1,'a'],[2,7,2,'a'],[3,7,2,'a'],[4,6,4,'a'],[5,6,4,'a'],[6,5,6,'a'],[7,5,6,'a'],[8,4,8,'a'],[9,4,8,'a'],[10,3,10,'a'],[11,3,10,'a'],[12,3,10,'a'],[13,4,8,'a'],[14,5,6,'a'],[10,3,2,'d'],[11,3,2,'d'],[12,3,3,'d'],[13,4,2,'d'],[14,5,2,'d'],[9,5,2,'b'],[10,5,1,'b'],[11,5,1,'b'],[6,7,1,'b']],
 tierra:[[2,7,2,'a'],[3,7,2,'a'],[4,6,4,'a'],[5,6,4,'a'],[6,5,6,'a'],[7,5,6,'a'],[8,4,8,'a'],[9,3,10,'a'],[10,3,10,'a'],[11,2,12,'a'],[12,2,12,'a'],[13,1,14,'a'],[14,1,14,'a'],[4,6,1,'b'],[5,6,1,'b'],[6,5,2,'b'],[7,5,1,'b'],[8,4,2,'b'],[9,3,2,'b'],[10,3,1,'b'],[11,8,5,'d'],[12,9,5,'d'],[13,10,5,'d'],[14,3,3,'d'],[8,9,3,'d'],[9,10,3,'d']],
 viento:[[3,3,9,'a'],[4,11,2,'a'],[5,12,2,'a'],[6,12,2,'a'],[7,8,5,'a'],[7,3,3,'b'],[9,1,9,'a'],[10,10,2,'a'],[11,10,2,'a'],[12,6,6,'a'],[9,1,3,'b'],[13,3,4,'b'],[5,4,5,'b'],[14,6,3,'a']],
 rayo:[[1,8,4,'a'],[2,7,4,'a'],[3,6,4,'a'],[4,5,4,'a'],[5,4,8,'a'],[6,6,6,'a'],[7,7,4,'a'],[8,6,4,'a'],[9,6,3,'a'],[10,5,3,'a'],[11,5,2,'a'],[12,4,2,'a'],[13,4,1,'a'],[1,10,2,'b'],[2,9,2,'b'],[3,8,2,'b'],[4,7,2,'b'],[5,6,5,'b'],[6,8,3,'b'],[7,8,2,'b']],
 vapor:[[3,5,6,'a'],[4,3,10,'a'],[5,2,12,'a'],[6,2,12,'a'],[7,2,12,'a'],[8,3,10,'a'],[9,4,8,'a'],[11,5,1,'b'],[11,9,1,'b'],[12,6,1,'b'],[12,10,1,'b'],[13,5,1,'b'],[13,9,1,'b'],[14,6,1,'b'],[4,5,3,'b'],[5,4,2,'b'],[7,9,4,'d'],[8,10,2,'d']],
 hielo:[[1,7,2,'a'],[2,6,4,'a'],[3,5,6,'a'],[4,4,8,'a'],[5,3,10,'a'],[6,2,12,'a'],[7,1,14,'a'],[8,1,14,'a'],[9,2,12,'a'],[10,3,10,'a'],[11,4,8,'a'],[12,5,6,'a'],[13,6,4,'a'],[14,7,2,'a'],[2,7,2,'b'],[3,7,2,'b'],[4,7,2,'b'],[5,7,2,'b'],[6,7,2,'b'],[7,2,12,'b'],[8,2,12,'b'],[9,7,2,'b'],[10,7,2,'b'],[11,7,2,'b'],[12,7,2,'b'],[13,7,2,'b']],
 magma:[[2,5,6,'d'],[3,3,10,'d'],[4,2,12,'d'],[5,1,14,'d'],[6,1,14,'d'],[7,1,14,'d'],[8,1,14,'d'],[9,1,14,'d'],[10,1,14,'d'],[11,2,12,'d'],[12,3,10,'d'],[13,5,6,'d'],[4,5,1,'a'],[5,6,2,'a'],[6,7,1,'a'],[7,7,2,'a'],[8,9,1,'a'],[9,9,3,'a'],[10,11,1,'a'],[4,10,1,'a'],[5,10,2,'a'],[6,11,1,'a'],[11,4,3,'a'],[12,6,1,'a'],[7,7,1,'b'],[9,10,1,'b'],[5,6,1,'b']],
 madera:[[1,6,4,'a'],[2,4,8,'a'],[3,3,10,'a'],[4,3,10,'a'],[5,2,12,'a'],[6,2,12,'a'],[7,3,10,'a'],[8,4,8,'a'],[3,5,2,'b'],[4,4,2,'b'],[5,3,2,'b'],[6,6,2,'b'],[9,7,2,'d'],[10,7,2,'d'],[11,7,2,'d'],[12,6,4,'d'],[13,5,6,'d'],[14,4,8,'d'],[7,9,3,'d']],
 arena:[[1,3,10,'d'],[2,4,8,'a'],[3,4,8,'a'],[4,5,6,'a'],[5,6,4,'a'],[6,7,2,'a'],[7,7,2,'b'],[8,7,2,'b'],[9,6,4,'b'],[10,5,6,'b'],[11,4,8,'a'],[12,4,8,'a'],[13,3,10,'d'],[14,3,10,'d'],[2,4,2,'b'],[3,4,1,'b']],
 tormenta:[[2,5,6,'a'],[3,3,10,'a'],[4,2,12,'a'],[5,2,12,'a'],[6,3,10,'a'],[3,4,3,'b'],[4,3,2,'b'],[5,9,5,'d'],[6,9,4,'d'],[7,8,3,'b'],[8,7,3,'b'],[9,6,5,'b'],[10,8,3,'b'],[11,7,3,'b'],[12,6,2,'b'],[13,6,2,'b']]
};
Object.assign(PIX,{
 infierno:[[1,9,1,'a'],[2,8,2,'a'],[3,8,3,'a'],[4,7,4,'a'],[5,6,6,'a'],[6,5,7,'a'],[7,4,9,'a'],[8,3,10,'a'],[9,3,10,'a'],[10,3,10,'a'],[11,4,8,'a'],[12,5,6,'a'],[13,6,4,'a'],[5,8,2,'b'],[7,7,3,'b'],[9,5,6,'b'],[11,6,4,'b'],[8,10,3,'d'],[10,10,3,'d'],[12,9,2,'d']],
 cristal:[[2,5,6,'a'],[3,4,8,'a'],[4,3,10,'a'],[5,3,10,'b'],[6,3,10,'a'],[7,4,8,'a'],[8,5,6,'a'],[9,6,4,'a'],[10,7,2,'a'],[3,5,2,'b'],[4,5,1,'b'],[6,9,3,'d'],[7,9,2,'d'],[8,9,2,'d'],[9,9,1,'d']],
 plasma:[[2,6,4,'a'],[3,4,8,'a'],[4,3,10,'a'],[5,3,10,'a'],[6,2,12,'a'],[7,2,12,'a'],[8,2,12,'a'],[9,2,12,'a'],[10,3,10,'a'],[11,3,10,'a'],[12,4,8,'a'],[13,6,4,'a'],[4,6,2,'b'],[5,7,2,'b'],[6,6,3,'b'],[7,8,2,'b'],[8,7,3,'b'],[9,8,2,'b'],[3,10,2,'d'],[11,4,2,'d'],[12,5,2,'d']],
 sonido:[[5,6,2,'b'],[6,6,2,'b'],[7,5,2,'b'],[8,5,2,'b'],[9,6,2,'b'],[10,6,2,'b'],[3,9,2,'a'],[4,10,2,'a'],[5,10,2,'a'],[6,10,2,'a'],[7,10,2,'a'],[8,10,2,'a'],[9,10,2,'a'],[10,10,2,'a'],[11,10,2,'a'],[12,9,2,'a'],[1,12,2,'d'],[2,13,2,'d'],[3,13,2,'d'],[4,14,1,'d'],[5,14,1,'d'],[6,14,1,'d'],[7,14,1,'d'],[8,14,1,'d'],[9,14,1,'d'],[10,14,1,'d'],[11,13,2,'d'],[12,12,2,'d']]
});
function shade(hex,f){const n=parseInt(hex.slice(1),16);return`rgb(${((n>>16)*f)|0},${(((n>>8)&255)*f)|0},${((n&255)*f)|0})`}
/* ===== iconos procedurales para elementos sin dibujo propio (16x16) ===== */
function drawSym(g,sym,pal){
 const R=(y,x,w,k)=>{if(k==='clear')g.clearRect(x,y,w,1);else{g.fillStyle=pal[k];g.fillRect(x,y,w,1)}};
 const disc=(cx,cy,r,k)=>{for(let dy=-r;dy<=r;dy++){const w=Math.floor(Math.sqrt(r*r-dy*dy+.5));R(cy+dy,cx-w,2*w+1,k)}};
 const rows=(a,k)=>a.forEach(r=>R(r[0],r[1],r[2],k));
 switch(sym){
  case 'drop':for(let y=2;y<8;y++){const hw=Math.floor((y-2)/2);R(y,7-hw,2*hw+2,'a')}disc(8,10,4,'a');R(9,5,2,'b');R(10,5,1,'b');R(12,9,3,'d');break;
  case 'star':for(let y=0;y<16;y++){const d=Math.abs(y-7.5),w=2*Math.max(1,Math.floor((7.5-d)*.9));R(y,8-w/2,w,'a')}for(let y=1;y<15;y++)R(y,7,2,'b');break;
  case 'spiral':disc(8,8,6,'a');disc(8,8,4,'d');disc(8,8,3,'a');disc(8,8,1,'b');R(8,2,5,'d');R(3,8,5,'d');break;
  case 'hourglass':R(1,3,10,'b');R(14,3,10,'b');for(let y=2;y<8;y++){const w=Math.max(2,10-Math.floor((y-2)*1.6));R(y,8-w/2,w,'a')}for(let y=8;y<14;y++){const w=Math.max(2,2+Math.floor((y-8)*1.6));R(y,8-w/2,w,'a')}rows([[10,6,4],[11,5,6],[12,4,8],[13,4,8]],'b');R(7,7,2,'d');break;
  case 'crystal':for(let y=1;y<15;y++){const hw=y<7?Math.floor((y+1)*.8):Math.floor((14-y)*.8)+1;R(y,8-hw,hw*2,'a');R(y,8-hw,Math.max(1,hw-1),'d');R(y,9,1,'b')}break;
  case 'leaf':rows([[2,9,3],[3,7,5],[4,6,6],[5,5,7],[6,4,8],[7,4,8],[8,4,7],[9,4,6],[10,5,5],[11,6,3],[12,7,2]],'a');rows([[4,8,1],[5,7,1],[6,6,1],[7,5,1],[8,5,1],[9,6,1]],'b');rows([[12,4,1],[13,3,1],[11,5,1]],'d');break;
  case 'heart':rows([[3,3,4],[3,9,4],[4,2,6],[4,8,6],[5,2,12],[6,2,12],[7,3,10],[8,4,8],[9,5,6],[10,6,4],[11,7,2]],'a');rows([[4,3,2],[5,3,1]],'b');rows([[8,9,3],[9,9,2]],'d');break;
  case 'skull':rows([[2,4,8],[3,3,10],[4,3,10],[5,3,10],[6,3,10],[7,4,8],[8,5,6],[9,5,6],[10,5,6],[11,6,4]],'a');rows([[5,4,2],[5,9,2],[6,4,2],[6,9,2],[8,7,2],[10,6,1],[10,8,1],[10,9,1]],'d');rows([[3,5,2]],'b');break;
  case 'flame':for(const r of PIX.fuego)R(r[0],r[1],r[2],r[3]);break;
  case 'cross':for(let y=1;y<15;y++)R(y,6,4,'a');for(let y=5;y<9;y++)R(y,2,12,'a');for(let y=2;y<14;y++)R(y,7,1,'b');R(6,3,10,'b');break;
  case 'eye':rows([[4,5,6],[5,3,10],[6,2,12],[7,1,14],[8,1,14],[9,2,12],[10,3,10],[11,5,6]],'a');disc(8,7,3,'b');disc(8,7,1,'d');break;
  case 'ring':disc(8,8,6,'a');disc(8,8,3,'clear');disc(8,8,2,'d');R(4,5,3,'b');break;
  case 'shield':for(let y=1;y<10;y++)R(y,3,10,'a');rows([[10,4,8],[11,5,6],[12,6,4],[13,7,2]],'a');rows([[2,4,3],[3,4,2]],'b');for(let y=2;y<12;y++)R(y,7,2,'d');R(5,4,8,'d');break;
  case 'cloud':disc(5,9,3,'a');disc(9,7,4,'a');disc(12,9,3,'a');R(11,3,11,'a');R(12,4,9,'d');R(6,8,2,'b');break;
  case 'moon':disc(8,8,6,'a');disc(11,7,5,'clear');R(6,4,2,'b');R(10,5,1,'d');break;
  case 'mushroom':rows([[2,5,6],[3,3,10],[4,2,12],[5,2,12],[6,2,12],[7,3,10]],'a');rows([[4,4,2],[4,9,2],[3,7,2]],'b');for(let y=8;y<13;y++)R(y,6,4,'b');R(13,5,6,'d');break;
  default:disc(8,8,6,'d');disc(8,8,5,'a');disc(7,7,2,'b')}}
function pixIcon(id,locked){const k='px'+id+locked+(EL[id]?EL[id].c:'');if(iconCache[k])return iconCache[k];const e=EL[id];
 if(e.sup&&!e.sym){const c=document.createElement('canvas');c.width=c.height=20;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(pixIcon(e.sup[0],locked),0,0,13,13);g.drawImage(pixIcon(e.sup[1],locked),7,7,13,13);return iconCache[k]=c}
 const pal=locked?{a:'#1c1428',b:'#2a2038',d:'#120c1c'}:{a:e.c,b:e.c2,d:shade(e.c,.55)};
 const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');if(PIX[id]){for(const r of PIX[id]){g.fillStyle=pal[r[3]];g.fillRect(r[1],r[0],r[2],1)}}else drawSym(g,e.sym,pal);
 return iconCache[k]=outlineCanvas(c,locked?'#3a2b4d':'#140b1c')}
function iconCanvas(id,size,locked){const key=id+'|'+size+'|'+(locked?1:0)+(EL[id]?EL[id].c:'');if(iconCache[key])return iconCache[key];const src=pixIcon(id,locked),c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(src,0,0,size,size);return iconCache[key]=c}
function iconURL(id,size,locked){const c=iconCanvas(id,size,locked);return c._u||(c._u=c.toDataURL())}
function runeURL(seed,col){const k='rune'+seed+col;if(iconCache[k])return iconCache[k];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
 g.strokeStyle=col;g.lineCap='round';g.lineWidth=4;g.shadowColor=col;g.shadowBlur=8;
 const x=32,y=32,s=22;g.beginPath();g.moveTo(x,y-s);g.lineTo(x,y+s);const n=2+Math.floor(hash(seed,1)*2);
 for(let i=0;i<n;i++){const yy=y-s+hash(seed,i+3)*1.6*s,dir=hash(seed,i+9)>.5?1:-1,len=s*(.5+hash(seed,i+17)*.6);g.moveTo(x,yy);g.lineTo(x+dir*len,yy+(hash(seed,i+21)>.5?1:-1)*len*.7)}
 g.stroke();g.beginPath();g.arc(x,y,29,0,TAU);g.lineWidth=2;g.globalAlpha=.5;g.stroke();return iconCache[k]=c.toDataURL()}

