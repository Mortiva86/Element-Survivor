/* =====================================================================
   9. PARTÍCULAS, TEXTOS FLOTANTES, BRILLOS
   ===================================================================== */
const glowCache={};
function glowSpr(color){let c=glowCache[color];if(c)return c;c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
 const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.28,color);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return glowCache[color]=c}
function gl(x,y,r,color,a){ctx.globalAlpha=a;ctx.drawImage(glowSpr(color),x-r,y-r,r*2,r*2)}
function addPart(x,y,vx,vy,life,size,color,grav){if(parts.length>900)return;parts.push({x,y,vx,vy,life,max:life,s:size,c:color,g:grav||0})}
function burst(x,y,n,color,speed,size){n=Math.ceil(n*fxQ());for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(.3,1)*speed;addPart(x,y,Math.cos(a)*s,Math.sin(a)*s,rnd(.3,.7),size*rnd(.7,1.3),color)}}
function ringFx(x,y,r,c,life,c2){fxs.push({t:'ring',x,y,r,life:life||.4,max:life||.4,c,c2:c2||c})}
function floatTxt(x,y,txt,col,size,life){if(floats.length>90)floats.shift();floats.push({x,y,txt,col,size:size||14,t:life||.8,max:life||.8,vy:-40})}
function banner(txt,col){G.banners.push({txt,col:col||'#e9ddc2',t:4});if(G.banners.length>4)G.banners.shift()}
function shake(v){cam.shake=Math.max(cam.shake,v)}

