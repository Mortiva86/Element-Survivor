/* =====================================================================
   16. FIN DE PARTIDA
   ===================================================================== */
function checkUnlocks(){const out=[];for(const id in EL){const e=EL[id];if(e.cond&&!save.unlocked.includes(id)&&e.cond(save)){save.unlocked.push(id);if(!save.seen.includes(id))save.seen.push(id);out.push(id)}}return out}
function endRun(win){if(scene==='result')return;win=win||G.won;const s=save.stats;s.runs++;if(win)s.wins++;s.kills+=G.kills;
 const rec=[];const rkPos=addRank();if(rkPos>0)rec.push(rkPos===1?'¡Nº 1 de la clasificación!':`Clasificación: puesto ${rkPos}`);if(G.kills>s.bestKills){s.bestKills=G.kills;if(G.oldBest.kills>0)rec.push('¡Récord de bajas!')}
 if(Math.floor(G.time)>s.bestTime){s.bestTime=Math.floor(G.time);if(G.oldBest.time>0)rec.push('¡Récord de tiempo!')}
 if(P.lvl>s.bestLevel){s.bestLevel=P.lvl;if(G.oldBest.lvl>0)rec.push('¡Récord de nivel!')}
 G.unlockedNow.push(...checkUnlocks());
 G.coinsGot=Math.max(1,Math.floor((G.time/6+G.kills/12+(win?60:0)+G.bossesKilled*40)*P.coinM*(G.mode.coin||1)));save.coins+=G.coinsGot;
 const nuevo=snapUnl().filter(x=>!G.unlBefore.includes(x));saveSave();scene='result';$('hud').hidden=true;$('btnUlt').hidden=true;
 const t=$('rsTitle');t.textContent=win?'Victoria':(G.mode.noBoss?'Fin del Infinito':'Has caído');t.className='big '+(win?'win':'lose');
 $('rsSub').textContent=win?(G.mode.rush?'Has derrotado a los tres jefes.':G.finalDmg>0?`Has hecho ${Math.round(G.finalDmg).toLocaleString('es-ES')} de daño al ${G.bossDef.n}.`:`Has derrotado a ${G.bossDef.n}.`):(G.mode.noBoss?`Has resistido hasta la dificultad ${G.danger}.`:G.bossSpawned?`${G.bossDef.n} te ha vencido.`:'Las sombras te han alcanzado.');
 $('rsStats').innerHTML=[['Tiempo',fmtTime(G.time)],['Bajas',G.kills],['Nivel',P.lvl],['Daño total',Math.round(G.dmg).toLocaleString('es-ES')]].concat(G.finalDmg>0?[['Daño al jefe',Math.round(G.finalDmg).toLocaleString('es-ES')]]:[]).map(x=>`<div class="stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');
 const ids=Object.keys(P.dmgDone).sort((a,b)=>P.dmgDone[b]-P.dmgDone[a]),mx=Math.max(1,...ids.map(i=>P.dmgDone[i]));
 $('rsBars').innerHTML=ids.length?ids.map(id=>`<div class="bar" style="--c:${EL[id].c}"><span>${EL[id].n}</span><i style="width:${Math.max(3,P.dmgDone[id]/mx*60)}%"></i><em>${Math.round(P.dmgDone[id]).toLocaleString('es-ES')}</em></div>`).join(''):'<p>Sin daño registrado.</p>';
 const rw=[];G.unlockedNow.forEach(id=>rw.push(`Elemento desbloqueado para empezar: <b style="color:${EL[id].c}">${EL[id].n}</b>`));
 G.newFusions.forEach(id=>rw.push(`Fusión descubierta: <b style="color:${EL[id].c}">${EL[id].n}</b>`));rec.forEach(r=>rw.push(r));rw.unshift(`Esencia ganada: <b style="color:#ffd24a">+${G.coinsGot}</b> (total ${save.coins}). Gástala en el Altar.`);nuevo.forEach(x=>rw.push(`¡Desbloqueado! <b style="color:#ffd24a">${x}</b>`));
 $('rsRewards').innerHTML=rw.length?rw.map(x=>`<p>${x}</p>`).join(''):'<p style="color:var(--mute)">Esta vez no hay recompensas nuevas. Prueba fusiones o derrota al boss.</p>';
 showPanel('pResult')}

