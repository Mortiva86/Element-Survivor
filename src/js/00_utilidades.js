/* =====================================================================
   1. UTILIDADES
   ===================================================================== */
const $=id=>document.getElementById(id);
const cv=$('cv'), ctx=cv.getContext('2d');
const TAU=Math.PI*2;
const FONT="'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif";
const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const dist2=(ax,ay,bx,by)=>{const dx=ax-bx,dy=ay-by;return dx*dx+dy*dy};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const sq=v=>v*v;
function hash(x,y){let h=((x*374761393)+(y*668265263))|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296}
const angDiff=(a,b)=>((a-b+Math.PI*3)%TAU)-Math.PI;
const fmtTime=s=>{s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

