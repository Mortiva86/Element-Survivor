/* =====================================================================
   CAPA 24 · enemigos nuevos: arquero, hechicero, embestidor y tanque (+ más vida general)
   ===================================================================== */
(function(){
Object.assign(ETYPES,{
 arquero:{hp:34,sp:50,r:11,dmg:8,xp:3,col:'#c9d6a8',sc:2.4},
 hechicero:{hp:46,sp:46,r:11,dmg:10,xp:5,col:'#b48cff',sc:2.5},
 embestidor:{hp:90,sp:52,r:15,dmg:15,xp:5,col:'#9a6a3a',sc:2.6},
 tanque:{hp:380,sp:33,r:20,dmg:20,xp:12,col:'#8a98b8',sc:2.8}});
/* sprites */
SPR.arquero=mkSpr(14,16,F2((g,f)=>{const b='#c9d6a8',s='#8fa06a';
 rc(g,'#3a5a2a',4,0,6,2);rc(g,'#3a5a2a',3,2,8,2);rc(g,b,4,3,6,3);rc(g,'#ff3b4a',5,4,1,1);rc(g,'#ff3b4a',8,4,1,1);
 rc(g,b,6,6,2,5);rc(g,b,4,7,6,1);rc(g,b,4,9,6,1);rc(g,'#3a5a2a',4,6,1,5);rc(g,'#3a5a2a',9,6,1,5);
 rc(g,'#7a5530',11,3,1,10);rc(g,'#7a5530',10,3,1,1);rc(g,'#7a5530',10,12,1,1);rc(g,'#d8d8d8',11,4,1,8);rc(g,b,10,7,2,1);
 rc(g,s,5+f,11,1,4);rc(g,s,8-f,11,1,4);rc(g,s,4+f,15,2,1);rc(g,s,8-f,15,2,1)}));
SPR.hechicero=mkSpr(14,16,F2((g,f)=>{
 rc(g,'#2a1a4a',6,0,2,1);rc(g,'#3a2a6a',5,1,4,1);rc(g,'#3a2a6a',4,2,6,1);rc(g,'#4a3a7a',3,3,8,1);
 rc(g,'#e8d8c0',5,4,4,3);rc(g,'#ffd070',5,5,1,1);rc(g,'#ffd070',8,5,1,1);rc(g,'#d8d8e8',6,7,2,2);
 rc(g,'#5a3a9a',4,7,6,6);rc(g,'#7a5ac0',4,7,6,1);rc(g,'#3a2a6a',3,9,1,5);rc(g,'#3a2a6a',10,9,1,5);rc(g,'#3a2a6a',3+f,13,8-2*f,2);
 rc(g,'#7a5530',12,2,1,12);rc(g,'#b48cff',11,0,3,3);rc(g,'#fff',12,1,1,1)}));
SPR.embestidor=mkSpr(18,14,F2((g,f)=>{
 rc(g,'#6a4a28',3,3,11,7);rc(g,'#8a6038',4,3,9,2);rc(g,'#4a3018',3,8,11,2);rc(g,'#6a4a28',1,4,3,5);rc(g,'#4a3018',1,4,1,2);
 rc(g,'#f0e8d0',0,7,2,1);rc(g,'#f0e8d0',0,8,1,2);rc(g,'#ff3b4a',2,5,1,1);rc(g,'#4a3018',13,3,3,2);rc(g,'#8a6038',14,4,2,1);
 rc(g,'#4a3018',4+f,10,2,4);rc(g,'#4a3018',7-f,10,2,4);rc(g,'#4a3018',10+f,10,2,4);rc(g,'#4a3018',13-f,10,2,4);
 rc(g,'#c0402a',5,2,1,1);rc(g,'#c0402a',8,2,1,1);rc(g,'#c0402a',11,2,1,1)}));
SPR.tanque=mkSpr(16,18,F2((g,f)=>{const m='#8a98b8',d='#5a6a88',l='#b8c8e0';
 rc(g,d,5,0,6,5);rc(g,m,5,0,6,2);rc(g,'#14101c',6,3,4,1);rc(g,'#ff3b4a',6,3,1,1);rc(g,'#ff3b4a',9,3,1,1);rc(g,l,7,0,2,1);
 rc(g,m,3,5,10,8);rc(g,l,4,6,8,1);rc(g,d,3,10,10,1);rc(g,d,1,5,3,4);rc(g,l,1,5,3,1);rc(g,d,12,5,3,4);rc(g,l,12,5,3,1);
 rc(g,'#7a5530',14,3,1,13);rc(g,'#d8d8d8',13,1,3,4);
 rc(g,'#3a4a68',0,8,5,9);rc(g,'#5a6a88',1,9,3,7);rc(g,'#ffd070',2,11,1,2);
 rc(g,d,5+f,13,3,4);rc(g,d,8-f,13,3,4);rc(g,'#14101c',4+f,17,4,1);rc(g,'#14101c',8-f,17,4,1)}));
/* comportamientos */
const shoot=(e,ang,sp,r,c,dm)=>eshots.push({x:e.x,y:e.y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,r,dmg:Math.round(e.dmg*dm),life:3.2,c});
const BEH={
 arquero(e,dt){const S=e.st;if(S.stun>0||S.freeze>0)return;const d=Math.hypot(P.x-e.x,P.y-e.y);
  e.zs=d<190?-.7:d<290?0:1;e.sc=(e.sc===undefined?rnd(.6,2.2):e.sc)-dt;
  if(e.sc<=0&&d<520){e.sc=2.4;shoot(e,Math.atan2(P.y-e.y,P.x-e.x),250,6,'#e8e2cf',.9);sfx('hit')}},
 hechicero(e,dt){const S=e.st;if(S.stun>0||S.freeze>0)return;const d=Math.hypot(P.x-e.x,P.y-e.y);
  e.zs=d<260?-.5:d<360?0:1;e.sc=(e.sc===undefined?rnd(1,3):e.sc)-dt;
  if(e.sc<=0&&d<560){e.sc=3.4;const a=Math.atan2(P.y-e.y,P.x-e.x);for(let i=-1;i<=1;i++)shoot(e,a+i*.22,175,8,'#b48cff',.8);ringFx(e.x,e.y,22,'#b48cff',.3,'#fff')}},
 embestidor(e,dt){const S=e.st;if(S.stun>0||S.freeze>0||S.root>0){e.ph=0;return}
  const d=Math.hypot(P.x-e.x,P.y-e.y);e.pt=(e.pt===undefined?rnd(1.5,3.5):e.pt)-dt;
  if(!e.ph&&e.pt<=0&&d<420&&d>90){e.ph=1;e.pw=.65;e.dx=(P.x-e.x)/d;e.dy=(P.y-e.y)/d;floatTxt(e.x,e.y-26,'!','#ff6a4a',20,.6)}
  if(e.ph===1){e.zs=0;e.pw-=dt;e.flash=.08;if(e.pw<=0){e.ph=2;e.cw=.5}}
  else if(e.ph===2){e.zs=0;e.cw-=dt;e.x+=e.dx*e.sp*5.2*dt;e.y+=e.dy*e.sp*5.2*dt;if(Math.random()<.5)addPart(e.x,e.y,rnd(-20,20),rnd(-20,20),.35,3,'#c8a070');if(e.cw<=0){e.ph=0;e.pt=rnd(3,4.5)}}},
 tanque(e,dt){e.kx=0;e.ky=0}
};
const _ue2=updateEnemies;updateEnemies=function(dt){for(const e of enemies){if(e.dead||e.boss||e.mini)continue;const B=BEH[e.type];if(B)B(e,dt)}_ue2(dt)};
/* aparición */
const _pt=pickType;pickType=function(d){
 const pool=[['esqueleto',8]];if(d>=2)pool.push(['murcielago',5]);if(d>=3)pool.push(['zombi',5],['arquero',4]);if(d>=4)pool.push(['babosa',4],['embestidor',3]);if(d>=5)pool.push(['fantasma',4]);
 if(d>=6)pool.push(['tanque',2],['hechicero',3]);if(d>=7)pool.push(['ogro',3]);if(d>=10)pool.push(['tanque',2],['hechicero',2],['embestidor',2],['arquero',2]);
 let tot=0;pool.forEach(p=>tot+=p[1]);let r=Math.random()*tot;for(const p of pool){r-=p[1];if(r<=0)return p[0]}return'esqueleto'};
})();

initLang();resize();goMenu();requestAnimationFrame(frame);cloudInit();
window.ES={YE:()=>window.__YE,R:()=>window.__R,allies:()=>allies,doDash,dashList,T2:()=>window.__T2,sigAt,sparts:()=>sparts,SIG,evolve,setForm,resetForms,xpTab,canEvo,FORMS,halfway,newElReady,openNewEl,pickups:()=>pickups,spawnPickup,collectPickup,mergeSave,exportCode,importCode,getSave:()=>save,setSave:v=>{save=v},saveSave,liveSave,cloud,decor:()=>decor,drawGrass,famOf,FAM,start:startRun,REC,useFuse,grantFuse,spawnRift,startDuel,finishDuel,applyFuse,fuseOptions,pickOffers,genOptions,castAttack,getEl,gainRelic,MAPS,MODES,CHARS,SHOP,RELICS,nextPending,spawnMini,spawnBoss,SPR,get G(){return G},get P(){return P},get scene(){return scene},get enemies(){return enemies},step:dt=>{T+=dt;if(scene==='play')updateGame(dt)},get save(){return save},tryUlt,
 give:id=>{if(!getEl(id))P.els.push(newPEl(id,1))},setLvl:(id,l)=>{const pe=getEl(id);pe.lvl=l;pe.xp=0},endRun,EL};