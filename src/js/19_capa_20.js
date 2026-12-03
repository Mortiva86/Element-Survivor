/* =====================================================================
   CAPA 20 · fusiones de verdad: siempre 2 ingredientes, resultado único.
   Tier 1 = básico + básico (o fusión + básico). Tier 2 = fusión + fusión (legendarias).
   ===================================================================== */
(function(){
/* 1) limpieza: fuera el relleno generado */
const KEEP=new Set(['vapor','hielo','magma','madera','arena','tormenta','plasma','sonido','veneno','metal','gravedad','alma','sueno','caos','tinta','hongos','estrella','eclipse','prisma','vacio','infierno','bosque','ceniza','oxido','magnetismo','niebla','luna','sagrado','necromancia','ambar','gema','destino','demonio','aurora','sepulcro','invierno','paradoja']);
for(const id of Object.keys(EL)){const e=EL[id];if(e.base||KEEP.has(id))continue;delete EL[id]}
/* recetas válidas: siempre exactamente 2 ingredientes */
const FIXREC={metal:['tierra','rayo'],destino:['tiempo','luz']};
for(let i=REC.length-1;i>=0;i--){const r=REC[i],id=recRes(r);if(!EL[id]){REC.splice(i,1);continue}if(FIXREC[id])REC[i]=[FIXREC[id][0],FIXREC[id][1],id];else if(recOf(r).length!==2)REC.splice(i,1)}
const T2=new Set();window.__T2=T2;
const FUSEH='Fusiónalo en una partida para poder empezar con él.';
const X=(id,ing,n,c,c2,sym,fam,txt,atk,o)=>{o=o||{};
 if(EL[id]){const k=REC.findIndex(r=>recRes(r)===id);if(k>=0)REC.splice(k,1)}
 EL[id]={n,c,c2,sym,txt:`${ing.map(i=>EL[i].n).join(' + ')}. ${txt}`,atk,ls:o.ls||0,hint:o.t2?`Corazón supremo: fusiona ${ing.map(i=>EL[i].n).join(' + ')}.`:`Fusiona ${ing.map(i=>EL[i].n).join(' + ')} en una partida.`,
  cond:s=>(s.fused||[]).includes(id),sup:o.t2?ing.slice():undefined};
 if(!o.t2)delete EL[id].sup;
 FAM[id]=fam;if(o.sig)SIG[id]=o.sig;if(o.t2)T2.add(id);REC.push([ing[0],ing[1],id])};
const L=(o,cd)=>Object.assign({cd:15},o||{});

/* ---------- TIER 1 ---------- */
X('combustion',['fuego','viento'],'Combustión','#ff7a2a','#ffe3a0','flame','fire','El aire aviva las llamas hasta hacerlas estallar.',[
 pj('Cohete ígneo','Un proyectil que deja un charco de brasas al impactar.',{burn:3},{cd:1.4,dmg:20,sp:380,r:9,life:1.4,kb:120,leave:{r:55,life:1.4,tick:.3,tdmg:9,st:{burn:3}}}),
 ar('Soplo abrasador','Un cono de aire en llamas que empuja muy lejos.',{burn:3},{cd:3,dmg:34,range:230,ang:70,kb:420}),
 sk('Bombas de aire caliente','Cuatro estallidos de aire ardiente sobre los enemigos.',{burn:3},{cd:3.8,cnt:4,r:60,delay:.7,dmg:34,fx:'lava'}),
 rn('Pirociclón','Una tormenta de fuego arrasa toda la pantalla.',{burn:5},L({dmg:90,cnt:30,over:3,r:76,fx:'cyclone'}))],{sig:['ember',-90,0,3.2]});
X('berserker',['fuego','sangre'],'Berserker','#d4241a','#ff9a6a','drop','fire','Rabia ardiente: pagas vida a cambio de una furia brutal.',[
 ar('Hachazo ardiente','Un tajo enorme que quema.',{burn:3},{cd:2,dmg:30,range:180,ang:130}),
 bf('Grito de guerra','Más daño y robo de vida unos segundos.',null,{cd:10,dur:5,mult:1.5,ls:.15}),
 pj('Lanzas de brasa','Tres lanzas ardientes que atraviesan.',{burn:3},{cd:1.3,dmg:15,cnt:3,spread:.22,sp:450,r:7,life:1.2,pierce:1}),
 nv('Furia desatada','Estallido enorme. Cuesta 25 de vida.',{burn:6,stun:1},L({dmg:200,r:360,kb:340,cost:25}))],{ls:.06});
X('hoguera',['fuego','vida'],'Hoguera','#ff9a3a','#fff0b0','flame','fire','Una hoguera de campamento: calienta a los tuyos y quema a los demás.',[
 zn('Hoguera de campamento','Un círculo de brasas pegado a ti que quema.',{burn:2},{cd:8,at:'player',attach:true,r:130,life:6,tick:.5,tdmg:10,fx:'ember'}),
 hl('Calor de hogar','Te cura y quema a los cercanos.',{burn:2},{cd:8,pct:.12,dmg:30,r:140}),
 ob('Chispas de leña','Cinco chispas giran a tu alrededor.',{burn:2},{cd:7,cnt:5,rad:70,life:6,dmg:10,tick:.3}),
 hl('Fuego eterno','Cura mucho y una gran onda de fuego quema todo.',{burn:5},L({pct:.5,dmg:150,r:400,kb:200}))],{sig:['ember',-70,0,3]});
X('helios',['fuego','luz'],'Helios','#ffc233','#fff7c8','star','light','Un pedazo de sol que ciega y abrasa.',[
 bm('Lanza solar','Un haz de sol que cruza a todos.',{burn:3,blind:1.5},{cd:3,dmg:40,len:420,w:34}),
 ob('Corona solar','Tres soles pequeños giran a tu alrededor.',{blind:1},{cd:7,cnt:3,rad:95,life:6,dmg:16,tick:.35}),
 sk('Llamarada del alba','Columnas de sol bajo los enemigos.',{burn:3},{cd:4,cnt:3,r:70,delay:.8,dmg:38,fx:'sunfire'}),
 sw('Carro del Sol','Un carro de fuego cruza la pantalla dejando brasas.',{burn:6,blind:3},L({dmg:140,r:80,sp:560,life:2.2,trail:{r:48,life:3,tick:.4,tdmg:16,st:{burn:3}}}))]);
X('meteoro',['fuego','espacio'],'Meteoro','#ff6a2a','#b8b0ff','star','fire','Rocas del espacio en llamas.',[
 sk('Roca incandescente','Dos rocas enormes caen sobre los más fuertes.',{burn:3},{cd:3.8,cnt:2,r:62,delay:.9,dmg:46,pick:'strong',kb:150,fx:'lava'}),
 zn('Estela de ceniza','Una estela de brasas frente a ti que frena.',{burn:2,slow:2},{cd:6,at:'ahead',r:120,life:4,tick:.4,tdmg:14,fx:'ember'}),
 pj('Fragmentos','Cinco esquirlas ardientes en abanico.',{burn:2},{cd:1.5,dmg:11,cnt:5,spread:.5,sp:520,r:5}),
 rn('Lluvia de meteoros','Una lluvia de meteoros aturde y quema.',{burn:5,stun:.8},L({dmg:110,cnt:18,over:3,r:90,fx:'lava'}))],{sig:['ember',-40,200,3]});
X('manantial',['agua','vida'],'Manantial','#58d0e8','#d8fff0','drop','water','Agua pura que cura a quien la bebe.',[
 pj('Chorro cristalino','Un chorro limpio que atraviesa.',{wet:3},{cd:1.1,dmg:14,pierce:2}),
 hl('Fuente sanadora','Te cura y moja a los cercanos.',{wet:3},{cd:7,pct:.1,dmg:26,r:150}),
 zn('Charco vital','Un charco que moja y frena a los enemigos.',{wet:3,slow:1.5},{cd:6,at:'dense',r:140,life:6,tick:.5,tdmg:8,fx:'bubble'}),
 hl('Cascada de vida','Una cascada te cura casi la mitad y empuja a todos.',{wet:5},L({pct:.45,dmg:150,r:420,kb:220}))]);
X('cienaga',['agua','naturaleza'],'Ciénaga','#4f8a4a','#c8e08a','leaf','nature','Barro, juncos y gas: nada sale de ahí.',[
 zn('Lodazal','Barro que frena y enraíza.',{slow:3,root:.8},{cd:6,at:'dense',r:140,life:6,tick:.4,tdmg:10,fx:'root'}),
 pj('Bola de fango','Un pegote pesado que moja y frena.',{slow:2,wet:3},{cd:1.4,dmg:18,r:9,kb:80}),
 sk('Manos del pantano','Manos de barro agarran a los enemigos.',{root:2},{cd:4,cnt:3,r:50,delay:.6,dmg:30,fx:'root'}),
 nv('Gas del pantano','Una nube enorme de gas tóxico.',{poison:6,weak:4},L({dmg:150,r:380,kb:100}))],{sig:['spore',-20,60,3]});
X('estigia',['agua','muerte'],'Estigia','#4a5f8a','#a8e8d0','skull','dark','El río de los muertos: sus aguas apagan la voluntad.',[
 zn('Aguas del Estigia','Aguas oscuras que debilitan y frenan.',{weak:3,slow:2},{cd:6,at:'dense',r:140,life:6,tick:.4,tdmg:12,fx:'bubble'}),
 ob('Almas ahogadas','Cuatro almas giran a tu alrededor.',{weak:2},{cd:7,cnt:4,rad:90,life:6,dmg:13,tick:.35}),
 sm('Barquero','El barquero te acompaña y dispara a los enemigos.',null,{cd:12,dmg:20,life:10,skin:'ferryman'}),
 rn('Río de los muertos','Aguas del Estigia caen por toda la pantalla.',{weak:5,slow:3},L({dmg:80,cnt:26,over:3.5,r:76,fx:'bubble'}))],{sig:['wisp',-50,0,2.8]});
X('clepsidra',['agua','tiempo'],'Clepsidra','#7ab8d0','#f6e6a8','hourglass','water','Un reloj de agua: cada gota roba un segundo.',[
 nv('Gota del tiempo','Una onda de agua que ralentiza.',{slow:3,wet:2},{cd:5,dmg:36,r:200,kb:80}),
 zn('Arena fluyente','Arena y agua que frenan mucho.',{slow:4},{cd:6,at:'ahead',r:130,life:5,tick:.5,tdmg:8,fx:'dune'}),
 ch('Hilo de agua','Un hilo que salta entre enemigos y los frena.',{slow:2,wet:2},{cd:2.8,dmg:20,jumps:5,range:190}),
 fa('Marea detenida','El agua se queda quieta y congela a todos unos segundos.',null,L({dmg:170,dur:4,r:760}))]);
X('gaia',['tierra','vida'],'Gaia','#7a9a4a','#f0e08a','leaf','earth','La tierra viva: protege y aplasta.',[
 sm('Retoño de piedra','Un gólem cubierto de musgo pelea por ti.',null,{cd:12,dmg:34,ally:'golem',life:12,skin:'mossgolem'}),
 zn('Prado fértil','Un prado pegado a ti que enraíza a los enemigos.',{root:1},{cd:7,at:'player',attach:true,r:150,life:6,tick:.6,tdmg:8,fx:'root'}),
 sk('Raíces rocosas','Raíces y rocas emergen y aturden.',{stun:.6},{cd:4,cnt:4,r:52,delay:.55,dmg:28,fx:'rock'}),
 hl('Despertar de la tierra','Te cura y un temblor lanza lejos a todos.',{stun:2},L({pct:.35,dmg:180,r:440,kb:300}))]);
X('eter',['viento','espacio'],'Éter','#9ad0ff','#ffffff','spiral','wind','El viento de entre las estrellas. Rápido y escurridizo.',[
 pj('Pulso etéreo','Dos pulsos veloces que atraviesan.',{slow:1.5},{cd:1.1,dmg:13,cnt:2,spread:.15,sp:560,pierce:2,r:6}),
 bk('Paso de éter','Dash: te teletransportas y dañas donde sales y llegas.',{slow:2},{cd:4,dmg:30,r:100,dist:230}),
 zn('Corriente estelar','Una corriente que arrastra a los enemigos hacia ti.',null,{cd:6,at:'ahead',r:130,life:4,tick:.4,tdmg:12,pull:160,fx:'wind'}),
 nv('Tormenta de éter','Una onda gigante que lanza y aturde.',{slow:4,stun:1},L({dmg:170,r:420,kb:380}))],{sig:['swirl',0,0,3]});
X('banshee',['viento','muerte'],'Banshee','#a8b8c8','#e8f0e8','skull','dark','Un lamento en el viento que hiela el alma.',[
 ar('Alarido','Un cono de grito que debilita y aturde.',{weak:3,stun:.4},{cd:3.2,dmg:30,range:240,ang:80,kb:380}),
 pj('Lamento','Una onda de lamento que atraviesa a todos.',{weak:2},{cd:2,dmg:15,sp:330,r:16,pierce:4,shape:'wave'}),
 ob('Ecos fantasmales','Tres ecos giran a tu alrededor.',{weak:2},{cd:7,cnt:3,rad:100,life:6,dmg:13,tick:.3}),
 nv('Grito final','Un grito que lo aturde todo.',{stun:2.5,weak:5},L({dmg:200,r:460,kb:420}))],{sig:['wisp',-30,0,3]});
X('cuasar',['rayo','espacio'],'Cuásar','#7a6aff','#e0d8ff','ring','cosmic','Un faro de energía en el fin del universo.',[
 bm('Haz de cuásar','Un haz largo que frena.',{slow:1.5},{cd:3,dmg:38,len:600,w:22}),
 zn('Disco de acreción','Un disco que gira pegado a ti y atrae.',{slow:2},{cd:7,at:'player',attach:true,r:110,life:5,tick:.3,tdmg:14,pull:140,fx:'cyclone'}),
 pj('Pulsos','Tres pulsos muy rápidos.',null,{cd:1.1,dmg:13,cnt:3,spread:.12,sp:640,pierce:3,r:5}),
 bm('Chorro relativista','Un haz enorme que cruza el mapa.',{stun:1.5},L({dmg:260,len:900,w:110}))]);
X('galvanismo',['rayo','vida'],'Galvanismo','#b8f060','#ffffff','heart','elec','¡Está vivo! Electricidad que da vida.',[
 hl('Latido eléctrico','Una descarga que te cura un poco y aturde.',{stun:.4},{cd:5,pct:.06,dmg:34,r:140}),
 ob('Chispas vivas','Cuatro chispas giran a tu alrededor.',{stun:.15},{cd:7,cnt:4,rad:80,life:6,dmg:12,tick:.3}),
 sm('Criatura remendada','Una criatura de retales pelea por ti.',null,{cd:13,dmg:40,ally:'golem',life:12,skin:'stitched'}),
 hl('Reanimación','Una gran descarga te cura la mitad y aturde a todos.',{stun:1.5},L({pct:.5,dmg:180,r:420}))]);
X('sacrificio',['sangre','luz'],'Sacrificio','#e04a5a','#ffe9a8','cross','light','Pagas con tu vida y la luz responde con furia.',[
 bm('Ofrenda de sangre','Un haz sagrado. Cuesta 6 de vida.',{blind:1},{cd:2.6,dmg:60,len:420,w:36,cost:6}),
 nv('Penitencia','Una onda que debilita. Cuesta 8 de vida.',{weak:3},{cd:5,dmg:70,r:220,kb:260,cost:8}),
 bf('Pacto sagrado','Más daño, robo de vida y algo de armadura.',null,{cd:12,dur:6,mult:1.5,ls:.2,arm:1}),
 nv('Martirio','Una explosión de luz. Cuesta 30 de vida.',{stun:2,blind:3},L({dmg:320,r:460,kb:380,cost:30}))]);
X('vampiro',['sangre','oscuridad'],'Vampiro','#8a1030','#d8b0ff','drop','dark','Noble de la noche: se alimenta de lo que mata.',[
 ob('Murciélagos','Cinco murciélagos giran y muerden.',{weak:1.5},{cd:7,cnt:5,rad:85,life:6,dmg:11,tick:.3}),
 bm('Sed de sangre','Un haz carmesí que debilita.',{weak:2},{cd:3.4,dmg:34,len:340,w:26}),
 bf('Forma de niebla','Te vuelves niebla: invulnerable un instante y más fuerte.',null,{cd:11,dur:4,mult:1.3,ls:.1,inv:.8}),
 bf('Noche escarlata','Daño x2, robo de vida enorme y armadura.',null,L({dur:8,mult:2,ls:.3,arm:2}))],{ls:.08,sig:['drop',-40,360,2.6]});
X('crepusculo',['oscuridad','tiempo'],'Crepúsculo','#6a4a8a','#ffa860','crescent','dark','La hora entre el día y la noche.',[
 zn('Penumbra','Una penumbra que ciega y frena.',{slow:3,blind:2},{cd:6,at:'dense',r:150,life:6,tick:.4,tdmg:12,fx:'cloud'}),
 pj('Fragmentos de ocaso','Tres esquirlas de sombra naranja.',{slow:1.5},{cd:1.3,dmg:13,cnt:3,spread:.3,r:6}),
 ar('Zarpazo del ocaso','Un tajo ancho que debilita.',{weak:3},{cd:3,dmg:32,range:190,ang:120}),
 fa('Última hora del día','Casi detiene a todos y los golpea al final.',null,L({dmg:150,dur:4,r:760}))]);
X('obsidiana',['oscuridad','cristal'],'Obsidiana','#2a1c3a','#9a7ad8','crystal','metal','Vidrio volcánico, negro y afilado como un cuchillo.',[
 pj('Esquirla de obsidiana','Dos cuchillas que atraviesan.',{weak:1.5},{cd:1.2,dmg:16,cnt:2,spread:.12,sp:520,pierce:3,r:6,shape:'blade'}),
 sk('Colmillos de vidrio negro','Colmillos negros brotan bajo los enemigos.',{weak:3},{cd:3.8,cnt:4,r:46,delay:.5,dmg:34,fx:'spike'}),
 bf('Coraza volcánica','Armadura fuerte y un instante de invulnerabilidad.',null,{cd:12,dur:6,mult:1.2,arm:3,inv:.3}),
 zn('Campo de cuchillas','Un campo enorme de cuchillas te rodea.',{weak:4},L({at:'player',attach:true,r:400,life:6,tick:.3,tdmg:40,fx:'blade'}))],{sig:['diamond',-20,200,2.6]});
X('corrupcion',['oscuridad','naturaleza'],'Corrupción','#4a2a5a','#a8d84a','mushroom','poison','Un bosque que perdió la luz y se pudrió por dentro.',[
 zn('Moho corrupto','Moho que envenena y debilita.',{poison:4,weak:2},{cd:6,at:'dense',r:130,life:6,tick:.4,tdmg:11,fx:'root'}),
 sk('Tentáculos de savia negra','Tentáculos que agarran y envenenan.',{poison:3,root:1.2},{cd:4,cnt:3,r:48,delay:.55,dmg:32,fx:'root'}),
 pj('Esporas ennegrecidas','Cuatro esporas en abanico.',{poison:3},{cd:1.4,dmg:9,cnt:4,spread:.4,sp:360}),
 nv('Plaga','Una plaga que envenena a casi todo.',{poison:8,weak:5},L({dmg:150,r:420,kb:120}))]);
X('purgatorio',['luz','muerte'],'Purgatorio','#e8e0b8','#6a5a9a','cross','light','Luz fría que juzga a los caídos.',[
 ch('Cadena de redención','Una cadena de luz que salta y debilita.',{weak:2,blind:1},{cd:2.8,dmg:18,jumps:5,range:190}),
 zn('Círculo de penitencia','Un círculo sagrado que debilita.',{weak:3},{cd:6,at:'dense',r:140,life:5,tick:.4,tdmg:14,fx:'sunfire'}),
 sk('Juicio','Dos columnas de luz sobre los más fuertes.',{stun:1},{cd:4.5,cnt:2,r:70,delay:.9,dmg:60,pick:'strong',fx:'bolt'}),
 rn('Condena eterna','Luz del juicio sobre toda la pantalla.',{weak:5,blind:2},L({dmg:100,cnt:22,over:3,r:80,fx:'sunfire'}))]);
X('decadencia',['tiempo','muerte'],'Decadencia','#8a7a50','#cfd8a0','hourglass','dark','Todo envejece, todo se pudre.',[
 pj('Moho temporal','Una bola que debilita y envenena.',{weak:2,poison:3},{cd:1.3,dmg:15,pierce:1,r:8}),
 zn('Podredumbre','Un charco que pudre y frena.',{poison:4,slow:2},{cd:6,at:'dense',r:140,life:6,tick:.45,tdmg:12,fx:'cloud'}),
 nv('Envejecimiento','Una onda que debilita y frena a todos.',{weak:4,slow:3},{cd:5,dmg:40,r:200,kb:120}),
 fa('Vejez súbita','Congela a todos y los rompe de golpe.',null,L({dmg:220,dur:3,r:700}))],{sig:['ash',-10,80,3]});
X('estaciones',['tiempo','naturaleza'],'Estaciones','#8ac85a','#ffd27a','leaf','nature','Cada ataque es una estación del año.',[
 hl('Primavera','Te cura y enraíza a los cercanos.',{root:.8},{cd:8,pct:.1,dmg:30,r:150}),
 nv('Verano','Una ola de calor que quema.',{burn:3},{cd:5,dmg:44,r:220,kb:200}),
 sk('Otoño','Cinco hojas cortantes bajo los enemigos.',{weak:2},{cd:3.6,cnt:5,r:44,delay:.45,dmg:30,fx:'blade'}),
 fa('Invierno','Un invierno que congela toda la pantalla.',null,L({dmg:200,dur:4,r:760}))]);
X('coral',['cristal','naturaleza'],'Coral','#ff7a8a','#ffe0d0','crystal','nature','Un arrecife vivo y cortante.',[
 sk('Arrecife brotante','Coral afilado brota bajo los enemigos.',{stun:.5},{cd:3.8,cnt:4,r:46,delay:.5,dmg:28,fx:'spike'}),
 ob('Anémonas','Cuatro anémonas giran y envenenan.',{poison:2,slow:1},{cd:7,cnt:4,rad:75,life:6,dmg:12,tick:.3}),
 zn('Muralla de coral','Un muro sólido de coral frena a la horda.',null,{cd:8,at:'ahead',r:110,life:5,solid:true,fx:'wall',dmg:20}),
 rn('Marea de coral','Lluvia de coral afilado por toda la pantalla.',{stun:1},L({dmg:90,cnt:22,over:3,r:70,fx:'spike'}))]);
X('rosa',['sangre','naturaleza'],'Rosa carmesí','#d02a58','#7acf5a','leaf','nature','Bella, pero sus espinas beben sangre.',[
 sk('Zarzas de espinas','Zarzas que agarran y debilitan.',{root:1.5,weak:2},{cd:4,cnt:3,r:48,delay:.5,dmg:26,fx:'root'}),
 pj('Pétalos cortantes','Cinco pétalos afilados en abanico.',{weak:1.5},{cd:1.4,dmg:10,cnt:5,spread:.45,sp:480,shape:'blade',r:6}),
 bf('Perfume embriagador','Más daño y algo de robo de vida.',null,{cd:10,dur:6,mult:1.25,ls:.12}),
 nv('Florecer de sangre','Una flor gigante estalla y enraíza.',{root:3,weak:4},L({dmg:190,r:400}))],{ls:.05});
X('rubi',['sangre','cristal'],'Rubí','#e0204a','#ffb0c0','crystal','metal','La gema roja: dureza y poder.',[
 pj('Esquirla de rubí','Una esquirla que atraviesa y debilita.',{weak:1.5},{cd:1.2,dmg:16,pierce:2,r:7}),
 bf('Escudo de rubí','Armadura fuerte e invulnerable un instante.',null,{cd:12,dur:6,mult:1.1,arm:4,inv:.5}),
 nv('Resonancia carmesí','La gema vibra y aturde a todos los cercanos.',{stun:.6},{cd:5,dmg:42,r:210,kb:220}),
 bm('Rayo de rubí','Un rayo grueso y rojo que arrasa.',{weak:4,stun:1},L({dmg:260,len:700,w:70}))],{ls:.04});
X('cronocristal',['cristal','tiempo'],'Cronocristal','#7ae0e8','#f0e8a0','hourglass','cosmic','Un cristal que atrapa el tiempo dentro.',[
 zn('Burbuja de tiempo','Una burbuja que ralentiza muchísimo.',{slow:5},{cd:6,at:'dense',r:130,life:5,tick:.5,tdmg:6,fx:'bubble'}),
 ob('Fragmentos temporales','Cuatro esquirlas giran y frenan.',{slow:1.5},{cd:7,cnt:4,rad:90,life:6,dmg:13,tick:.3}),
 ch('Eco de cristal','Un rayo que rebota seis veces.',{slow:2},{cd:2.8,dmg:17,jumps:6,range:190}),
 fa('Instante eterno','El tiempo se rompe: todos quedan congelados.',null,L({dmg:160,dur:4.5,r:760}))]);
X('inframundo',['oscuridad','muerte'],'Inframundo','#3a2250','#8affb0','skull','dark','El reino de los muertos y sus guardianes.',[
 sm('Cerbero','Un sabueso de tres cabezas ataca por ti.',null,{cd:11,dmg:22,life:10,skin:'hound'}),
 ch('Cadenas del Hades','Cadenas que saltan y aturden.',{stun:.5,weak:2},{cd:2.8,dmg:20,jumps:5,range:190}),
 zn('Puerta del Hades','Una puerta que atrae y debilita.',{weak:3},{cd:6,at:'dense',r:140,life:5,tick:.4,tdmg:15,pull:140,fx:'cyclone'}),
 rn('Legión de condenados','Los condenados surgen del suelo por todas partes.',{weak:5},L({dmg:90,cnt:24,over:3,r:76,fx:'spike'}))]);

/* ---------- TIER 2: fusión de dos fusiones (el Corazón supremo) ---------- */
const T={t2:true};
X('dragon',['magma','combustion'],'Dragón','#d83a1a','#ffc060','flame','fire','El rey de las llamas: fuego, lava y viento en una sola bestia.',[
 bm('Aliento de dragón','Un chorro de fuego enorme.',{burn:5},{cd:3,dmg:52,len:460,w:60}),
 ar('Zarpazo de dragón','Un zarpazo que quema y empuja.',{burn:3},{cd:2.4,dmg:48,range:210,ang:110,kb:300}),
 pj('Escamas de lava','Tres escamas que dejan lava.',{burn:3},{cd:1.5,dmg:18,cnt:3,spread:.3,pierce:1,leave:{r:50,life:1.5,tick:.4,tdmg:10,st:{burn:2}}}),
 sw('Vuelo del dragón','El dragón sobrevuela el mapa incendiándolo todo.',{burn:8,stun:1},L({dmg:260,r:90,sp:620,life:2.4,trail:{r:55,life:4,tick:.4,tdmg:24,st:{burn:4}}}))],Object.assign({sig:['ember',-90,0,3.4]},T));
X('leviatan',['tormenta','estigia'],'Leviatán','#2a5a9a','#9af0e0','drop','water','La bestia del mar profundo.',[
 zn('Remolino abisal','Un remolino que arrastra a todos.',{wet:3,slow:2},{cd:6,at:'dense',r:150,life:5,tick:.35,tdmg:18,pull:180,fx:'cyclone'}),
 sk('Tentáculos del abismo','Cuatro tentáculos golpean y aturden.',{wet:3,stun:.5},{cd:3.8,cnt:4,r:56,delay:.55,dmg:42,fx:'geyser'}),
 bm('Chorro presurizado','Un chorro que corta a todos.',{wet:4},{cd:3,dmg:56,len:520,w:40}),
 rn('Tsunami','Una ola gigante cae sobre toda la pantalla.',{wet:6,stun:1.2},L({dmg:130,cnt:26,over:3,r:90,fx:'geyser'}))],T);
X('titan',['gaia','metal'],'Titán','#8a8a98','#e0d8a8','shield','earth','Un gigante de piedra y acero.',[
 sm('Coloso de acero','Un coloso pelea por ti.',null,{cd:13,dmg:60,ally:'golem',life:14,skin:'titan'}),
 sk('Puñetazo del titán','Dos puñetazos brutales sobre los más fuertes.',{stun:1.2},{cd:4,cnt:2,r:80,delay:.8,dmg:80,pick:'strong',fx:'rock'}),
 bf('Piel de acero','Mucha armadura y un instante de invulnerabilidad.',null,{cd:12,dur:7,mult:1.2,arm:4,inv:.4}),
 nv('Terremoto titánico','Un terremoto que aturda a toda la pantalla.',{stun:3},L({dmg:280,r:460,kb:480}))],T);
X('fenix',['hoguera','sagrado'],'Fénix','#ff8a2a','#fff0b8','flame','fire','Muere en llamas y renace más fuerte.',[
 pj('Pluma solar','Dos plumas de fuego sagrado.',{burn:3},{cd:1.2,dmg:20,cnt:2,spread:.2,pierce:2,shape:'phoenix'}),
 hl('Cenizas renacidas','Te cura bastante y quema a los cercanos.',{burn:3},{cd:8,pct:.14,dmg:50,r:170}),
 sw('Vuelo del fénix','El fénix cruza la pantalla en llamas.',{burn:4},{cd:7,dmg:70,r:60,sp:500,life:2,trail:{r:40,life:3,tick:.5,tdmg:12,st:{burn:2}}}),
 hl('Renacer en llamas','Una explosión de fuego te cura el 60% de vida.',{burn:7},L({pct:.6,dmg:260,r:460,kb:300}))],Object.assign({ls:.04},T));
X('trueno',['tormenta','aurora'],'Dios del trueno','#e8e060','#80b8ff','star','elec','El rayo hecho dios.',[
 ch('Martillo del trueno','Un rayo que salta siete veces y aturde.',{stun:.5},{cd:2.8,dmg:28,jumps:7,range:220}),
 sk('Rayos divinos','Cuatro rayos caen sobre los enemigos.',{stun:.7},{cd:3.8,cnt:4,r:56,delay:.45,dmg:48,fx:'bolt'}),
 ob('Corona de relámpagos','Cuatro rayos giran a tu alrededor.',{stun:.15},{cd:7,cnt:4,rad:95,life:6,dmg:16,tick:.3}),
 rn('Ira del cielo','El cielo entero descarga sobre los enemigos.',{stun:1.5},L({dmg:120,cnt:32,over:3,r:84,fx:'bolt'}))],T);
X('cosmos',['estrella','vacio'],'Cosmos','#4a2a9a','#f0e0ff','star','cosmic','El universo entero a tu servicio.',[
 ob('Constelación','Seis estrellas giran a tu alrededor.',{slow:1},{cd:8,cnt:6,rad:105,life:7,dmg:18,tick:.3}),
 zn('Agujero estelar','Un pozo de gravedad que traga a todos.',{slow:3},{cd:6,at:'dense',r:150,life:5,tick:.35,tdmg:20,pull:220,fx:'cyclone'}),
 bm('Haz galáctico','Un haz de luz de estrellas.',null,{cd:3.2,dmg:60,len:600,w:50}),
 rn('Big Bang','Todo explota a la vez.',{stun:1.5,slow:4},L({dmg:150,cnt:30,over:3.5,r:96,fx:'sunfire'}))],T);
X('ragnarok',['berserker','inframundo'],'Ragnarok','#c02a2a','#ffc070','skull','fire','El fin de todo: furia, fuego y muerte.',[
 ar('Hacha del ocaso','Un tajo gigantesco que quema y debilita.',{burn:3,weak:2},{cd:2.4,dmg:60,range:220,ang:140}),
 bf('Furia del Valhalla','Daño x1,7 y mucho robo de vida.',null,{cd:12,dur:6,mult:1.7,ls:.2}),
 ch('Cadenas de Hel','Cadenas que saltan, debilitan y aturden.',{weak:3,stun:.4},{cd:2.8,dmg:26,jumps:6,range:200}),
 nv('Ragnarok','El fin del mundo. Cuesta 40 de vida.',{burn:8,weak:6,stun:2},L({dmg:380,r:520,kb:500,cost:40}))],T);
X('serafin',['sagrado','helios'],'Serafín','#fff2a0','#ffffff','cross','light','Un ángel de seis alas hecho de luz y fuego.',[
 pj('Plumas sagradas','Cuatro plumas de luz que ciegan.',{blind:1.5,burn:2},{cd:1.3,dmg:17,cnt:4,spread:.3,pierce:1}),
 hl('Bendición alada','Te cura mucho y ciega a los cercanos.',{blind:2},{cd:7,pct:.12,dmg:60,r:180}),
 bm('Lanza del serafín','Una lanza de luz y fuego.',{burn:4,blind:2},{cd:3,dmg:64,len:520,w:50}),
 rn('Coro celestial','Luz y fuego caen por toda la pantalla.',{blind:4,burn:5},L({dmg:120,cnt:28,over:3,r:86,fx:'sunfire'}))],T);
X('lich',['necromancia','inframundo'],'Rey Lich','#5a2a8a','#7affd0','skull','dark','Un rey muerto que gobierna a los muertos.',[
 sm('Séquito de huesos','Esqueletos guerreros luchan a tu lado.',null,{cd:9,dmg:26,life:12,skin:'skeleton'}),
 pj('Orbe de filacteria','Un orbe que atraviesa y debilita.',{weak:2,slow:1},{cd:1.4,dmg:24,pierce:3,r:9}),
 zn('Cementerio maldito','Un cementerio que envenena y debilita.',{weak:3,poison:3},{cd:6,at:'dense',r:160,life:6,tick:.35,tdmg:16,fx:'spike'}),
 sm('Ejército de muertos','Un ejército de espectros aparece a tu lado.',null,L({dmg:70,life:16,skin:'wraith'}))],T);
X('hidra',['veneno','cienaga'],'Hidra','#3aa04a','#d8ff5a','mushroom','poison','Corta una cabeza y salen dos. Todas envenenan.',[
 pj('Mordisco de cabeza','Tres cabezas disparan veneno.',{poison:5},{cd:1.4,dmg:20,cnt:3,spread:.35}),
 zn('Charco ácido','Un charco que envenena y frena.',{poison:6,slow:2},{cd:6,at:'dense',r:140,life:6,tick:.35,tdmg:16,fx:'cloud'}),
 ar('Cabezazo','Un golpe ancho que envenena y aturde.',{poison:4,stun:.4},{cd:3,dmg:44,range:200,ang:140}),
 rn('Lluvia de veneno','Gotas de veneno caen por todas partes.',{poison:8,weak:3},L({dmg:85,cnt:26,over:3,r:78,fx:'cloud'}))],T);
X('arbolmundo',['bosque','estaciones'],'Árbol del mundo','#3a9a4a','#f0d070','leaf','nature','Un árbol tan antiguo que guarda las cuatro estaciones.',[
 sm('Ent guardián','Un ent pelea por ti.',null,{cd:13,dmg:50,ally:'golem',life:14,skin:'ent'}),
 sk('Raíces ancestrales','Raíces gigantes agarran a los enemigos.',{root:2},{cd:4,cnt:5,r:54,delay:.5,dmg:36,fx:'root'}),
 hl('Savia vital','Te cura y enraíza a los cercanos.',{root:1},{cd:7,pct:.12,dmg:50,r:170}),
 zn('Dominio del árbol','Un gran dominio de raíces te rodea.',{root:1.5,poison:3},L({at:'player',attach:true,r:440,life:8,tick:.4,tdmg:32,fx:'tree'}))],T);
X('primigenio',['vacio','sueno'],'Primigenio','#1a0a2a','#c060ff','eye','dark','Algo muy antiguo despierta al otro lado del sueño.',[
 zn('Locura','Una zona de locura que debilita y frena.',{weak:3,slow:3},{cd:6,at:'dense',r:150,life:6,tick:.4,tdmg:14,fx:'eye'}),
 sk('Tentáculos de otro mundo','Cuatro tentáculos que aturden.',{stun:.6,weak:2},{cd:3.8,cnt:4,r:52,delay:.55,dmg:40,fx:'root'}),
 pj('Susurros','Cinco susurros que ciegan y debilitan.',{weak:2,blind:1.5},{cd:1.5,dmg:12,cnt:5,spread:.5,sp:360,pierce:2}),
 fa('Despertar del durmiente','El durmiente abre los ojos: todos quedan paralizados.',null,L({dmg:220,dur:4,r:760}))],T);
X('cronos',['clepsidra','destino'],'Cronos','#e8c060','#9ad8e8','hourglass','cosmic','El dueño del tiempo. Para y acelera a su antojo.',[
 nv('Pulso de Cronos','Una onda que ralentiza mucho.',{slow:4},{cd:4.5,dmg:46,r:220,kb:160}),
 ch('Hilos del destino','Hilos que saltan siete veces.',{slow:2,stun:.3},{cd:2.8,dmg:24,jumps:7,range:200}),
 bk('Paso temporal','Dash: saltas en el tiempo y ralentizas lo que dejas atrás.',{slow:3},{cd:4,dmg:34,r:110,dist:240}),
 fa('Fin del tiempo','El tiempo se detiene para todos menos para ti.',null,L({dmg:260,dur:5,r:800}))],T);
X('licantropo',['berserker','luna'],'Licántropo','#9a8aa8','#fff0c8','moon','dark','Bajo la luna llena, la bestia sale.',[
 ar('Garras de luna llena','Garras rápidas que debilitan.',{weak:2},{cd:1.8,dmg:40,range:190,ang:130}),
 bf('Aullido','Más daño y robo de vida.',null,{cd:11,dur:6,mult:1.5,ls:.15}),
 sm('Manada','Lobos de la luna luchan por ti.',null,{cd:10,dmg:28,life:10,skin:'wolf'}),
 bf('Luna de sangre','Daño x2,2, mucho robo de vida y armadura.',null,L({dur:8,mult:2.2,ls:.3,arm:2}))],T);

/* ---------- ajustes finales ---------- */
for(const id of Object.keys(EL)){const e=EL[id];if(!e.atk||e.atk.length<4)continue}
window.__recount=()=>{};
})();

/* los ataques de teletransporte se avisan con "Q" */
for(const id of Object.keys(EL)){const e=EL[id];(e.atk||[]).forEach(a=>{if(isDash(a)&&a.d&&!/Q\./.test(a.d))a.d=a.d.replace(/\.?\s*$/,'')+'. Se activa tú con Q.'})}

