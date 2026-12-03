/* =====================================================================
   11. DAÑO, ESTADOS Y SINERGIAS
   ===================================================================== */
function dmgMultEl(el){const pe=getEl(el),E_=EL[el],fm=E_&&!E_.base?(window.__T2&&window.__T2.has(el)?1.95:E_.dyn?1.7:1.6):1;return fm*(pe?1+.12*(pe.lvl-1)+.15*(pe.mast||0)+.25*((pe.form||1)-1):1)*P.dmgM*(1+(P.elBonus[el]||0))*(P.tmp?P.tmp.m:1)*(P.pw&&G.time<P.pw.until?1.5:1)}
function cdMult(pe){const E_=EL[pe.id];return Math.pow(.94,pe.lvl-1)*P.cdM*(E_&&!E_.base?.85:1)}
function recordDmg(el,real){P.dmgDone[el]=(P.dmgDone[el]||0)+real;G.dmg+=real;
 const pe=getEl(el);if(pe&&(pe.lvl<MAXLVL||canEvo(pe))){pe.xp+=real;if(pe.xp>=xpTab(pe)[pe.lvl-1]){if(pe.lvl<MAXLVL)elLevelUp(pe,true);else evolve(pe)}}}
function evolve(pe){const id=pe.id,E=EL[id];if(!E||!E.forms||(pe.form||1)>=3)return;pe.form=(pe.form||1)+1;setForm(id,pe.form);
 pe.lvl=1;pe.xp=0;pe.own=[false,false,false,false];pe.own[Math.floor(Math.random()*3)]=true;pe.cds=[.5,.8,1.1,2];
 orbits=orbits.filter(o=>o.el!==id);G.pendingPicks=G.pendingPicks.filter(p=>p.id!==id);
 banner(`¡EVOLUCIÓN! ${E.n}`,E.c2);banner('Tus ataques se reinician: te queda 1 nuevo y debes conseguir el resto.',E.c);
 ringFx(P.x,P.y,160,E.c,.9,E.c2);ringFx(P.x,P.y,90,E.c2,.6,E.c);burst(P.x,P.y,50,E.c,260,3.5);shake(10);G.flash={c:E.c2,a:.45};sfx('fusion')}
function elLevelUp(pe,pick){pe.lvl++;pe.xp=Math.max(pe.xp,pe.lvl>1?xpTab(pe)[pe.lvl-2]:0);const e=EL[pe.id];if(pick)G.pendingPicks.push({id:pe.id});
 banner(`${e.n} sube a nivel ${pe.lvl}`,e.c);sfx('level');ringFx(P.x,P.y,90,e.c,.6,e.c2);burst(P.x,P.y,20,e.c,160,3)}
function addStatus(e,k,d,el){const S=e.st;if(k==='poison'){S.poison=Math.max(S.poison||0,d);e.poiEl=el;return}
 if(k==='stun'||k==='freeze'||k==='root'){if(e.boss)d*=.3;else if(e.elite)d*=.6}
 if(k==='slow'&&hasEl(el,'hielo')&&S.wet>0){S.wet=0;S.freeze=Math.max(S.freeze,e.boss?.5:1.4);if(e.tagT<=0){floatTxt(e.x,e.y-e.r-14,'¡Congelado!','#bfefff',13);e.tagT=.8}return}
 if(k==='burn'){if(S.root>0&&!e.big){e.big=true;if(e.tagT<=0){floatTxt(e.x,e.y-e.r-14,'¡Incendio!','#ff9a3d',14);e.tagT=.8}}S.burn=Math.max(S.burn,d);e.burnEl=el;return}
 S[k]=Math.max(S[k]||0,d)}
function hurt(e,dmg,el,st,kb,dx,dy){
 if(e.dead)return;const S=e.st;let m=1,tag=null;
 if(hasEl(el,'rayo','tormenta')&&S.wet>0){m*=1.6;tag=['¡Conductor!','#fff27a']}
 if(hasEl(el,'tierra')&&S.freeze>0){m*=2;S.freeze=0;tag=['¡Astillado!','#bfefff'];burst(e.x,e.y,10,'#bfefff',140,3)}
 if(hasEl(el,'fuego','magma')){
  if(S.freeze>0){S.freeze=0;m*=1.3;tag=['¡Deshielo!','#9fe0ff']}
  if(S.wet>0){S.wet=0;m*=1.2;tag=['¡Vapor!','#e6edf7'];burst(e.x,e.y,8,'#dfe8f5',90,3);if(st){st=Object.assign({},st);delete st.burn}}}
 if(S.weak>0)m*=1.25;
 if(e.boss){const d=e.def;m*=bossMult(d,el)}
 dmg*=m;const crt=P.crit+(P.tmp?P.tmp.crit:0);if(crt&&Math.random()<crt){dmg*=2;if(!tag)tag=['¡Crítico!','#ffd24a']}
 const real=e.immortal?dmg:Math.min(dmg,e.hp);e.hp-=dmg;if(e.immortal){e.hp=e.mhp;G.finalDmg+=dmg}e.flash=.09;
 recordDmg(el,real);{const ls=(EL[el]&&EL[el].ls||0)+(P.tmp?P.tmp.ls:0);if(ls&&P.hp<P.mhp)P.hp=Math.min(P.mhp,P.hp+real*ls)}
 if(save.opt.nums)floatTxt(e.x+rnd(-6,6),e.y-e.r,Math.round(dmg),EL[el]?EL[el].c:'#fff',dmg>=40?18:13,.7);
 if(tag&&e.tagT<=0){floatTxt(e.x,e.y-e.r-16,tag[0],tag[1],13);e.tagT=.8}
 if(Math.random()<.75)sigAt(el,e.x,e.y,2,110);
 if(st)for(const k in st)addStatus(e,k,st[k],el);
 if(kb){const d=Math.hypot(dx,dy)||1;const f=e.boss?.08:e.elite?.4:1;e.kx+=dx/d*kb*f;e.ky+=dy/d*kb*f}
 if(e.hp<=0)killEnemy(e,el);else sfx('hit')}
function hurtArea(x,y,r,dmg,el,st,kb){let n=0;for(const e of enemies){if(e.dead)continue;const rr=r+e.r;if(dist2(x,y,e.x,e.y)<rr*rr){hurt(e,dmg,el,st,kb||0,e.x-x,e.y-y);n++}}return n}
function dot(e,dmg,el){if(e.dead)return;const real=e.immortal?dmg:Math.min(dmg,e.hp);e.hp-=dmg;if(e.immortal){e.hp=e.mhp;G.finalDmg+=dmg}recordDmg(el,real);
 if(save.opt.nums)floatTxt(e.x+rnd(-5,5),e.y-e.r,Math.round(dmg),EL[el]?EL[el].c:'#fff',11,.5);if(e.hp<=0)killEnemy(e,el)}
function killEnemy(e,el){if(e.dead)return;e.dead=true;P.kills++;G.kills++;if(P.killHeal)P.hp=Math.min(P.mhp,P.hp+P.killHeal);
 gems.push({x:e.x,y:e.y,v:e.xp,t:0,mag:false});
 if(e.elite||Math.random()<.012)gems.push({x:e.x+8,y:e.y,v:0,heal:true,t:0,mag:false});
 sigAt(el,e.x,e.y,4,170);
 if(!G.duel&&(e.elite||e.mini||e.boss||Math.random()<.006))spawnPickup(e.x+rnd(-14,14),e.y+rnd(-14,14));
 if(gems.length>260){const g=gems[Math.floor(Math.random()*gems.length)];g.v+=e.xp}
 burst(e.x,e.y,e.elite?18:6,e.boss?e.def.c2:e.col,e.elite?150:90,2.5);sfx('kill');if(e.boss&&!e.duel)bossDeath();if(e.duel)G.duelRes=true;if(e.mini)miniDeath(e)}
function damagePlayer(d){if(P.iframes>0||G.endAt)return;d=Math.max(1,Math.round(d)-P.armor-(P.tmp?P.tmp.arm:0));P.hp-=d;P.iframes=.3;P.hurtT=.25;shake(6);sfx('hurt');floatTxt(P.x,P.y-20,'-'+d,'#ff6a7a',16,.8)}

