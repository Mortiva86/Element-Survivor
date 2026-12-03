/* =====================================================================
   10. CREAR JUGADOR Y PARTIDA
   ===================================================================== */
function newPEl(id,lvl){return{id,lvl:lvl||1,form:1,xp:0,cds:[.4,.7,1.0,1.5],own:[false,false,false,false],mast:0}}
function startRun(elId,v0,opts){
 opts=opts||{};const CH=CHARS.find(c=>c.id===opts.char)||resolvePref('char',CHARS),MAP=MAPS.find(c=>c.id===opts.map)||resolvePref('map',MAPS),MODE=MODES.find(c=>c.id===opts.mode)||resolvePref('mode',MODES);
 audioInit();
 for(const k of Object.keys(EL))if(EL[k].dyn)delete EL[k];
 resetForms();
 EID=0;MAXSLOTS=4;sparts=[];decor=[];enemies=[];projs=[];zones=[];strikes=[];orbits=[];allies=[];eshots=[];hstrikes=[];gems=[];fxs=[];parts=[];floats=[];sched=[];near=[];
 const unlockedBoss=BOSSES.filter(b=>!save.unlocked.includes(b.drop));
 G={map:MAP,mode:MODE,pendingRelics:0,newEl:0,bossesKilled:0,fought:[],nextBossAt:0,bossAt:MODE.bossAt||TIEMPO_BOSS,unlBefore:snapUnl(),time:0,kills:0,dmg:0,pendingLevels:0,pendingPicks:[],danger:1,nextMini:120,miniIdx:0,nextRift:MODE.rush?1e9:rnd(45,130),rift:null,duel:null,duelRes:null,fuseItems:0,supItems:0,autoFuse:false,won:false,duelN:0,lastDuel:null,fuseShown:-1,banners:[],boss:null,bossSpawned:false,bossDef:(MAP.boss&&BOSSES.find(b=>b.id===MAP.boss))||pick(unlockedBoss.length?unlockedBoss:BOSSES),bossDead:false,endAt:0,
  spawnAcc:0,nextWave:25,nextElite:40,newFusions:[],unlockedNow:[],flash:null,freezeTint:0,oldBest:{kills:save.stats.bestKills,time:save.stats.bestTime,lvl:save.stats.bestLevel}};
 G.rift2=rnd(G.nextRift+40,235);G.riftN=0;
 P={x:0,y:0,r:11,hp:100,mhp:100,sp:190,lvl:1,xp:0,need:46,pick:85,dmgM:1,cdM:1,areaM:1,regen:0,armor:0,xpM:1,extra:0,
  els:[newPEl(elId,1)],iframes:0,sgn:1,dir:0,moving:false,rerolls:RELANZAR,kills:0,dmgDone:{},pas:{},hurtT:0,tmp:null};
 P.els[0].own[Math.min(2,Math.max(0,v0||0))]=true;if(!save.seen.includes(elId)){save.seen.push(elId);saveSave()}
 applyLoadout(CH,MAP,MODE);pickups=[];G.pkNext=14;P.pw=null;
 cam.x=-W/2;cam.y=-H/2;cam.shake=0;G.fuseShown=-1;
 scene='play';showPanel(null);$('hud').hidden=false;updateUltBtn();
 banner('Muévete con WASD o las flechas. Tus ataques son automáticos.','#c9a24a');
}
function updateUltBtn(){$('btnUlt').hidden=true}

