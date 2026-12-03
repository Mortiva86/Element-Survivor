/* =====================================================================
   4. GUARDADO (localStorage dentro de try/catch)
   ===================================================================== */
/* ===== MAPAS, MODOS, PERSONAJES, TIENDA Y RELIQUIAS ===== */
const isOpen=it=>save.dev||!it.cond||it.cond(save);
const sumBoss=s=>Object.values(s.stats.bossKills||{}).reduce((a,b)=>a+b,0);
const MAPS=[
 {id:'prado',n:'Prado Encantado',desc:'Hierba oscura, niebla y luciérnagas: un claro misterioso lleno de runas. +20% de daño de Madera y Naturaleza.',bonus:['madera','naturaleza'],boss:null,bg:'#0a2016',f:[1,1,1],rune:'120,255,170',amb:'luciernagas',grass:true,mist:'#6fe0b0'},
 {id:'ruinas',n:'Ruinas Antiguas',desc:'Piedra y runas olvidadas. El jefe final es una sorpresa. Sin bonus elemental.',bonus:[],boss:null,bg:'#09060f',f:[1,.8,1.5],rune:'106,67,168',amb:'motas'},
 {id:'volcan',n:'Volcán Ardiente',desc:'Suelo de lava fría. Jefe: Coloso de Obsidiana. +20% de daño de Fuego y Magma.',bonus:['fuego','magma'],boss:'coloso',hint:'Gana 1 partida.',cond:s=>s.stats.wins>=1,bg:'#120706',f:[2,.75,.55],rune:'255,90,31',amb:'brasas'},
 {id:'glaciar',n:'Glaciar Eterno',desc:'Hielo azul y nieve. Jefe: Reina de Escarcha. +20% de daño de Hielo y Agua.',bonus:['hielo','agua'],boss:'reina',hint:'Gana 1 partida.',cond:s=>s.stats.wins>=1,bg:'#060b12',f:[.8,1.15,1.8],rune:'106,208,255',amb:'nieve'},
 {id:'bosque',n:'Bosque Marchito',desc:'Raíces y hojas muertas. Jefe: Árbol Marchito. +20% de daño de Madera y Tierra.',bonus:['madera','tierra'],boss:'arbol',hint:'Gana 2 partidas.',cond:s=>s.stats.wins>=2,bg:'#060d07',f:[.8,1.5,.8],rune:'123,209,80',amb:'hojas'},
 {id:'desierto',n:'Desierto Maldito',desc:'Dunas y huesos. Jefe: Rey Esqueleto. +20% de daño de Arena y Viento.',bonus:['arena','viento'],boss:'rey',hint:'Gana 2 partidas.',cond:s=>s.stats.wins>=2,bg:'#120e06',f:[1.9,1.6,.9],rune:'226,196,124',amb:'arena'},
 {id:'marea',n:'Costa de la Marea',desc:'Rocas bajo la lluvia. Jefe: Hidra de la Marea. +20% de daño de Tormenta y Rayo.',bonus:['tormenta','rayo'],boss:'hidra',hint:'Gana 3 partidas.',cond:s=>s.stats.wins>=3,bg:'#05090d',f:[.6,1.2,1.55],rune:'127,141,255',amb:'lluvia'}
];
const MODES=[
 {id:'normal',n:'Clásico',desc:'Sobrevive 30 minutos: aparece un jefe inmortal y tu objetivo es hacerle todo el daño posible en 90 s. Entre el segundo 45 y el minuto 4 se abren al menos 2 grietas al azar, y después siguen apareciendo; cada una es un duelo contra un jefe.'},
 {id:'infinito',n:'Infinito',desc:'Sin jefe final. Aguanta todo lo que puedas: la dificultad nunca se detiene. Esencia +20%.',noBoss:true,coin:1.2,hint:'Gana 1 partida.',cond:s=>s.stats.wins>=1},
 {id:'horda',n:'Horda',desc:'El doble de enemigos, pero más débiles. Experiencia +50% y esencia +50%.',spawn:2,hp:.6,xp:1.5,coin:1.5,hint:'Gana 1 partida.',cond:s=>s.stats.wins>=1},
 {id:'duelo',n:'Duelo de jefes',desc:'Tres jefes seguidos desde el primer minuto. Esencia x2.',rush:true,bossAt:45,coin:2,hint:'Gana 2 partidas.',cond:s=>s.stats.wins>=2}
];
const CHARS=[
 {id:'mago',n:'Mago Errante',desc:'Aprendiz: +10% de experiencia.',cols:['#5b2f8f','#3a1d5e','#7a45b5','#6d3ba6'],apply(){P.xpM+=.1}},
 {id:'guardiana',n:'Guardiana de Piedra',desc:'Piel de roca: +30 de vida, +1 de armadura y -8% de velocidad.',hint:'Gana 1 partida.',cond:s=>s.stats.wins>=1,cols:['#8a5a2a','#5a3a1a','#b07a3a','#a8743a'],apply(){P.mhp+=30;P.armor+=1;P.sp*=.92}},
 {id:'cazador',n:'Cazador de Tormentas',desc:'Veloz y eléctrico: +12% de velocidad y +15% de daño de Rayo, Tormenta y Viento.',hint:'Acumula 1000 bajas.',cond:s=>s.stats.kills>=1000,cols:['#2a5a9a','#1a3a6a','#4a7aca','#3a6ab0'],apply(){P.sp*=1.12;['rayo','tormenta','viento'].forEach(e=>P.elBonus[e]=(P.elBonus[e]||0)+.15)}},
 {id:'alquimista',n:'Alquimista',desc:'Maestro de mezclas: +2 relanzamientos y las fusiones salen con +1 nivel.',hint:'Descubre 3 fusiones.',cond:s=>s.recipes.length>=3,cols:['#2a7a4a','#1a5a3a','#4aaa6a','#3a9a5a'],apply(){P.rerolls+=2;P.fuseBonus=1}},
 {id:'nigromante',n:'Nigromante',desc:'Roba vida: recupera 0,4 de vida por baja y +10% de daño, pero empieza con 15 de vida menos.',hint:'Derrota a 2 bosses.',cond:s=>sumBoss(s)>=2,cols:['#3a2a3a','#1f1424','#5a4560','#5a1a2a'],apply(){P.killHeal+=.4;P.dmgM+=.1;P.mhp-=15}}
];
const SHOP=[
 {id:'vida',n:'Corazón robusto',d:'+10 de vida inicial por nivel.',max:5,base:40},
 {id:'fuerza',n:'Furia arcana',d:'+4% de daño por nivel.',max:5,base:60},
 {id:'vel',n:'Paso ligero',d:'+3% de velocidad por nivel.',max:5,base:50},
 {id:'iman',n:'Campo magnético',d:'+10% de radio de recogida por nivel.',max:5,base:40},
 {id:'sabio',n:'Mente aguda',d:'+5% de experiencia por nivel.',max:5,base:60},
 {id:'regen',n:'Sangre viva',d:'+0,15 de vida por segundo por nivel.',max:4,base:70},
 {id:'relanz',n:'Dado extra',d:'+1 relanzamiento por partida por nivel.',max:3,base:120},
 {id:'armor',n:'Piel curtida',d:'+1 de armadura por nivel.',max:2,base:200},
 {id:'suerte',n:'Fortuna',d:'+10% de esencia al final de cada partida por nivel.',max:5,base:80}
];
const RELICS=[
 {id:'ojo',n:'Ojo del Destino',d:'+12% de probabilidad de golpe crítico (daño x2).',seed:5},
 {id:'fenix',n:'Pluma de Fénix',d:'Revives una vez con la mitad de vida.',seed:13},
 {id:'reloj',n:'Reloj de Arena Roto',d:'Tus ataques se recargan un 12% más rápido.',seed:17},
 {id:'cuenco',n:'Cuenco de Sangre',d:'Recuperas 0,5 de vida por cada baja.',seed:21},
 {id:'hierro',n:'Amuleto de Hierro',d:'Recibes 2 puntos menos de daño por golpe.',seed:27},
 {id:'grimorio',n:'Grimorio Perdido',d:'+1 relanzamiento y +15% de experiencia.',seed:33},
 {id:'gema',n:'Corazón de Gema',d:'+15% de daño en todos tus ataques.',seed:39},
 {id:'botas',n:'Botas del Viento',d:'Te mueves un 15% más rápido.',seed:45},
 {id:'piedra',n:'Piedra Imán',d:'Recoges experiencia desde un 60% más lejos.',seed:51},
 {id:'vela',n:'Vela Negra',d:'Las áreas de tus ataques crecen un 20%.',seed:55},
 {id:'dado',n:'Dado del Caos',d:'+1 proyectil, rayo o golpe múltiple.',seed:61},
 {id:'moneda',n:'Moneda Maldita',d:'Ganas un 40% más de esencia al final.',seed:67}
];

const SAVE_KEY='elements-survivor-v1';
function defaultSave(){return {unlocked:['fuego','agua','tierra','viento'],seen:['fuego','agua','tierra','viento'],recipes:[],fused:[],
 stats:{runs:0,wins:0,kills:0,bossKills:{},bestTime:0,bestKills:0,bestLevel:0,bestFinal:0},opt:{vol:.6,fx:true,nums:true,lang:'es'},coins:0,rank:[],shop:{},relics:[],pref:{char:'mago',map:'prado',mode:'normal'},dev:false}}
let save=defaultSave();
function loadSave(){try{const raw=localStorage.getItem(SAVE_KEY);if(!raw)return;const o=JSON.parse(raw),d=defaultSave();
 save=Object.assign(d,o);save.stats=Object.assign(d.stats,o.stats||{});save.opt=Object.assign(d.opt,o.opt||{});save.shop=Object.assign({},d.shop,o.shop||{});save.pref=Object.assign(d.pref,o.pref||{});if(!Array.isArray(save.relics))save.relics=[];save.coins=+save.coins||0;save.dev=!!save.dev;
 ['unlocked','seen','recipes','fused'].forEach(k=>{if(!Array.isArray(save[k]))save[k]=d[k]});if(!save.seenPrado){save.pref.map='prado';save.seenPrado=true}}catch(e){}}
function saveSave(){save.updatedAt=Date.now();try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}cloudDirty()}
/* --- fusión de dos guardados: nunca se pierde progreso --- */
function normSave(o){const d=defaultSave();if(!o||typeof o!=='object')return d;const r=Object.assign(d,o);r.stats=Object.assign(defaultSave().stats,o.stats||{});r.opt=Object.assign(defaultSave().opt,o.opt||{});r.shop=Object.assign({},o.shop||{});r.pref=Object.assign(defaultSave().pref,o.pref||{});
 ['unlocked','seen','recipes','fused','relics'].forEach(k=>{if(!Array.isArray(r[k]))r[k]=defaultSave()[k]||[]});if(!Array.isArray(r.rank))r.rank=[];r.coins=+r.coins||0;r.gen=+r.gen||0;r.updatedAt=+r.updatedAt||0;return r}
function mergeSave(a,b){a=normSave(a);b=normSave(b);if(a.gen!==b.gen)return a.gen>b.gen?a:b;
 const n=a.updatedAt>=b.updatedAt?a:b,o=n===a?b:a,r=JSON.parse(JSON.stringify(n));
 ['unlocked','seen','recipes','fused','relics'].forEach(k=>{r[k]=Array.from(new Set([].concat(a[k],b[k])))});
 const sa=a.stats,sb=b.stats;['runs','wins','kills','bestTime','bestKills','bestLevel','bestFinal'].forEach(k=>{r.stats[k]=Math.max(+sa[k]||0,+sb[k]||0)});
 r.stats.bossKills=Object.assign({},sb.bossKills||{},sa.bossKills||{});for(const k in r.stats.bossKills)r.stats.bossKills[k]=Math.max((sa.bossKills||{})[k]||0,(sb.bossKills||{})[k]||0);
 r.shop={};for(const k of new Set(Object.keys(a.shop).concat(Object.keys(b.shop))))r.shop[k]=Math.max(+a.shop[k]||0,+b.shop[k]||0);
 r.rank=rankTrim((a.rank||[]).concat(b.rank||[]));
 r.dev=!!(a.dev&&b.dev);r.seenPrado=true;return r}
function rankTrim(l){const seen=new Set(),out=[];for(const x of l){if(!x||typeof x!=='object')continue;const k=x.d+'|'+x.m+'|'+x.sc;if(seen.has(k))continue;seen.add(k);out.push(x)}
 const res=[];for(const m of ['normal','infinito','horda','duelo']){res.push(...out.filter(x=>x.m===m).sort((p,q)=>q.sc-p.sc).slice(0,10))}return res}
function saveStr(){return JSON.stringify(save)}
/* --- nube privada (cuenta de claude.ai) --- */
const cloud={st:'local',ref:null,busy:false,dirty:false,last:'',timer:0};
function cloudMsg(){const e=$('saveStat');if(!e)return;e.textContent=cloud.st==='ok'?'☁ Progreso guardado en tu cuenta y en este navegador.':cloud.st==='err'?'Guardado en este navegador. La nube falló; se reintentará.':cloud.st==='wait'?'Conectando con tu cuenta…':'Guardado solo en este navegador (sin cuenta no hay nube). Usa «Crear código» como copia.'}
async function cloudInit(){
 try{if(typeof claude==='undefined'||!claude.use){cloud.st='local';return}
  cloud.st='wait';cloudMsg();
  const to=new Promise(r=>setTimeout(()=>r(null),10000));
  const db=await Promise.race([claude.use('db'),to]),us=await Promise.race([claude.use('user'),to]);
  if(!db||!us){cloud.st='local';cloudMsg();return}
  const id=await us.id();if(!id){cloud.st='local';cloudMsg();return}
  cloud.ref=db.doc('data/users/'+id+'/save');
  const snap=await Promise.race([cloud.ref.get(),to]);
  if(snap&&snap.exists){const d=snap.data();if(d&&typeof d.json==='string'){try{const rem=JSON.parse(d.json);const before=saveStr();
    if(scene==='menu'||!G){save=mergeSave(save,rem);if(saveStr()!==before){try{localStorage.setItem(SAVE_KEY,saveStr())}catch(e){}}}
    else{cloud.pending=rem}
    cloud.last=d.json}catch(e){}}}
  cloud.st='ok';cloudMsg();if(scene==='menu')refreshMenuFoot();cloudDirty(true)
 }catch(e){cloud.st='err';cloudMsg()}}
function cloudDirty(now){if(!cloud.ref)return;cloud.dirty=true;clearTimeout(cloud.timer);cloud.timer=setTimeout(cloudPush,now?50:1500)}
async function cloudPush(){if(!cloud.ref||cloud.busy||!cloud.dirty)return;const js=saveStr();if(js===cloud.last){cloud.dirty=false;return}
 cloud.busy=true;cloud.dirty=false;
 try{await cloud.ref.set({v:1,at:Date.now(),json:js});cloud.last=js;cloud.st='ok'}catch(e){cloud.st='err';cloud.dirty=true;setTimeout(()=>cloudDirty(),15000)}
 cloud.busy=false;cloudMsg();if(cloud.dirty&&cloud.st==='ok')cloudDirty()}
/* récord en vivo: si cierras la app a media partida, el récord no se pierde */
function liveSave(){try{if(G&&P&&['play','paused','levelup'].includes(scene)){const s=save.stats;let ch=false;
  if(Math.floor(G.time)>s.bestTime){s.bestTime=Math.floor(G.time);ch=true}if(G.kills>s.bestKills){s.bestKills=G.kills;ch=true}if(P.lvl>s.bestLevel){s.bestLevel=P.lvl;ch=true}
  if(ch)saveSave()}}catch(e){}}
function exportCode(){return 'ES1:'+btoa(unescape(encodeURIComponent(saveStr())))}
function importCode(t){t=(t||'').trim();if(t.indexOf('ES1:')!==0)throw new Error('formato');const o=JSON.parse(decodeURIComponent(escape(atob(t.slice(4)))));if(!o||!Array.isArray(o.unlocked)||!o.stats)throw new Error('datos');return o}
loadSave();

