/* =====================================================================
   7. ESTADO DEL JUEGO
   ===================================================================== */
let scene='menu';           // menu | select | grim | opt | play | levelup | fusion | paused | result
let G=null,P=null;
let pickups=[],decor=[],enemies=[],projs=[],zones=[],strikes=[],orbits=[],allies=[],eshots=[],hstrikes=[],gems=[],fxs=[],parts=[],floats=[],sched=[],near=[];
const cam={x:0,y:0,shake:0};
let W=800,H=600,DPR=1,T=0,EID=0;
const keys={},joy={active:false,id:null,ox:0,oy:0,x:0,y:0};
let vig=null;
const getEl=id=>P&&P.els.find(e=>e.id===id);
const fxQ=()=>save.opt.fx?1:.4;

