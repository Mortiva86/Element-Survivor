/* =====================================================================
   8. REDIMENSIONAR
   ===================================================================== */
function resize(){DPR=Math.min(window.devicePixelRatio||1,1.75);W=Math.max(320,window.innerWidth);H=Math.max(300,window.innerHeight);
 cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);ctx.setTransform(DPR,0,0,DPR,0,0);
 vig=document.createElement('canvas');vig.width=Math.ceil(W/2);vig.height=Math.ceil(H/2);const g=vig.getContext('2d');
 const gr=g.createRadialGradient(vig.width/2,vig.height/2,Math.min(vig.width,vig.height)*.35,vig.width/2,vig.height/2,Math.hypot(vig.width,vig.height)*.55);
 gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(2,0,6,.78)');g.fillStyle=gr;g.fillRect(0,0,vig.width,vig.height);initMenuBg()}
window.addEventListener('resize',resize);

