/* =====================================================================
   3. DATOS: ELEMENTOS Y ATAQUES (Forma I)
   Cada elemento: 4 ataques -> básico (nv1), medio (nv2), grande (nv3), ulti (nv4)
   ===================================================================== */
const A=(n,d,k,o)=>Object.assign({n,d,k},o);
const EL={
 fuego:{n:'Fuego',c:'#ff7a33',c2:'#ffd27a',base:true,txt:'Llama hambrienta. Quema todo lo que toca.',atk:[
  A('Bola de fuego','Proyectil que va al enemigo más cercano y lo quema.','proj',{cd:.9,dmg:12,sp:380,r:7,life:1.6,st:{burn:3}}),
  A('Látigo de llamas','Arco de fuego frente al jugador que golpea a varios enemigos.','arc',{cd:3.2,dmg:22,range:150,ang:120,st:{burn:3}}),
  A('Anillo de fuego','Explosión circular alrededor del jugador que quema a todos.','nova',{cd:7,dmg:35,r:170,kb:220,st:{burn:4}}),
  A('Fénix ardiente','Un ave de fuego cruza la pantalla en barrido y deja un rastro ardiente.','sweep',{dmg:70,sp:520,r:55,life:2.2,st:{burn:5},trail:{r:42,life:3,tick:.5,tdmg:10,st:{burn:2}}})]},
 agua:{n:'Agua',c:'#3fa7ff',c2:'#b8e4ff',base:true,txt:'Marea tranquila. Moja a los enemigos y los empuja.',atk:[
  A('Chorro de agua','Proyectil rápido que empuja al enemigo.','proj',{cd:.75,dmg:9,sp:560,r:6,life:1.2,kb:140,st:{wet:4}}),
  A('Burbuja','Atrapa a un enemigo, lo daña y lo deja mojado.','strike',{cd:3.5,cnt:1,r:36,delay:.2,dmg:16,kb:0,fx:'bubble',st:{wet:5,stun:1.6}}),
  A('Ola','Una ola en línea que empuja y moja a todos los que toca.','proj',{cd:6.5,dmg:28,sp:300,r:40,life:2.4,pierce:99,kb:260,shape:'wave',st:{wet:5}}),
  A('Diluvio','Inunda una zona enorme, ralentiza y daña durante varios segundos.','zone',{dmg:0,at:'player',r:300,life:6,tick:.4,tdmg:14,slow:.5,fx:'rain',st:{wet:2}})]},
 tierra:{n:'Tierra',c:'#b8895a',c2:'#ecd2a6',base:true,txt:'Roca pesada. Golpes lentos, pero que aplastan.',atk:[
  A('Piedra lanzada','Proyectil lento pero pesado.','proj',{cd:1.35,dmg:20,sp:260,r:10,life:2.2,kb:90,fx:'rock'}),
  A('Pinchos de roca','Pinchos que emergen bajo los enemigos cercanos.','strike',{cd:3.5,cnt:4,r:42,delay:.55,dmg:20,fx:'spike'}),
  A('Muro de roca','Levanta un muro que bloquea el paso y aplasta al caer.','zone',{cd:8,dmg:30,at:'ahead',r:95,life:5,solid:true,fx:'wall'}),
  A('Gólem','Invoca un gólem aliado temporal que golpea en área.','summon',{dmg:45,ally:'golem',life:12})]},
 viento:{n:'Viento',c:'#8fe8c8',c2:'#e8fff6',base:true,txt:'Aire cortante. Atraviesa y aparta a los enemigos.',atk:[
  A('Cuchilla de aire','Proyectil que atraviesa a varios enemigos.','proj',{cd:.85,dmg:10,sp:520,r:8,life:1.3,pierce:3,fx:'blade'}),
  A('Remolino','Gira alrededor del jugador, dañando y empujando.','orbit',{cd:6,cnt:3,rad:85,life:4.5,dmg:9,tick:.45,kb:120}),
  A('Ráfaga empujadora','Cono de viento que lanza a los enemigos lejos.','arc',{cd:5.5,dmg:8,range:230,ang:70,kb:430}),
  A('Ciclón','Un ciclón gigante persigue enemigos y los arrastra al centro.','zone',{dmg:0,at:'dense',r:130,life:7,tick:.25,tdmg:12,pull:260,chase:true,fx:'cyclone'})]},
 rayo:{n:'Rayo',c:'#ffe14d',c2:'#fffbd0',base:true,txt:'Chispa veloz. Salta de enemigo en enemigo.',hint:'Derrota al Coloso de Obsidiana.',atk:[
  A('Chispa','Impacta en un enemigo y salta a otro cercano.','chain',{cd:.8,dmg:13,jumps:2,range:160}),
  A('Cadena eléctrica','El rayo encadena entre hasta 5 enemigos.','chain',{cd:3.4,dmg:18,jumps:5,range:190}),
  A('Descarga en área','Gran descarga eléctrica alrededor del jugador que aturde.','nova',{cd:7,dmg:32,r:160,kb:60,st:{stun:1.4}}),
  A('Tormenta de rayos','Decenas de rayos caen sobre toda la pantalla.','rain',{dmg:55,cnt:28,over:3,r:55,fx:'bolt',st:{stun:.6}})]},
 vapor:{n:'Vapor',c:'#cfd9e8',c2:'#ffffff',txt:'Fuego + Agua. Ciega y escalda.',hint:'Gana 2 partidas (derrota al boss).',cond:s=>s.stats.wins>=2,atk:[
  A('Soplo de vapor','Daña y ciega un poco.','arc',{cd:1,dmg:11,range:115,ang:70,st:{blind:2.5}}),
  A('Chorro hirviente','Línea de vapor que quema.','beam',{cd:3.2,dmg:24,len:260,w:26,st:{burn:2.5}}),
  A('Nube escaldante','Zona de vapor que daña con el tiempo.','zone',{cd:7,dmg:0,at:'dense',r:120,life:5,tick:.5,tdmg:13,fx:'cloud',st:{blind:1}}),
  A('Erupción de vapor','Explosión circular grande.','nova',{dmg:120,r:380,kb:300,st:{burn:4,blind:3}})]},
 hielo:{n:'Hielo',c:'#a8e6ff',c2:'#ffffff',txt:'Agua + Viento. Ralentiza y congela.',hint:'Derrota a la Reina de Escarcha.',atk:[
  A('Lanza de hielo','Proyectil que ralentiza.','proj',{cd:1,dmg:12,sp:440,r:7,life:1.5,fx:'lance',st:{slow:2.5}}),
  A('Carámbanos','Carámbanos que caen del cielo sobre los enemigos.','strike',{cd:3.6,cnt:6,r:40,delay:.6,dmg:18,pick:'rand',fx:'icicle',st:{slow:3}}),
  A('Muro de hielo','Muro helado que congela a quien lo toca.','zone',{cd:7.5,dmg:0,at:'ahead',r:100,life:4.5,tick:.3,tdmg:4,fx:'icewall',st:{freeze:1.2}}),
  A('Edad de hielo','Congela toda la pantalla y luego la rompe en pedazos.','freezeall',{dmg:90,dur:3.5,r:900})]},
 magma:{n:'Magma',c:'#ff4d1f',c2:'#ffb347',txt:'Fuego + Tierra. Lava que deja charcos.',hint:'Gana 1 partida (derrota al boss).',cond:s=>s.stats.wins>=1,atk:[
  A('Escupitajo de lava','Proyectil que deja un charco.','proj',{cd:1.2,dmg:15,sp:340,r:9,life:1.5,st:{burn:3},leave:{r:45,life:2.5,tick:.5,tdmg:8,st:{burn:2}}}),
  A('Grietas de magma','Grietas que se abren y queman.','strike',{cd:3.6,cnt:4,r:46,delay:.5,dmg:24,fx:'crack',st:{burn:3}}),
  A('Géiser','Chorro de lava que lanza a los enemigos.','strike',{cd:7,cnt:2,r:75,delay:.7,dmg:45,kb:380,fx:'geyser',st:{burn:3}}),
  A('Erupción total','Erupciones por todo el mapa.','rain',{dmg:70,cnt:26,over:3.5,r:85,fx:'lava',st:{burn:4}})]},
 madera:{n:'Madera',c:'#6fc04b',c2:'#d4f5a8',txt:'Agua + Tierra. Raíces que atrapan. Arde muy bien.',hint:'Derrota al Árbol Marchito.',atk:[
  A('Estaca','Proyectil rápido que clava al enemigo.','proj',{cd:.9,dmg:13,sp:540,r:6,life:1.3,fx:'lance',st:{root:.7}}),
  A('Raíces atrapantes','Raíces que inmovilizan a varios enemigos.','strike',{cd:4,cnt:5,r:45,delay:.45,dmg:12,fx:'root',st:{root:2.4}}),
  A('Árbol espinoso','Torreta viva temporal que dispara espinas.','summon',{cd:9,dmg:14,ally:'turret',life:9}),
  A('Despertar del bosque','Árboles gigantes brotan y golpean toda la pantalla.','rain',{dmg:85,cnt:14,over:2.5,r:95,fx:'tree',st:{root:2.5}})]},
 arena:{n:'Arena',c:'#e2c47c',c2:'#fff0c4',txt:'Tierra + Viento. Ciega y ralentiza.',hint:'Derrota al Rey Esqueleto.',atk:[
  A('Puñado de arena','Ráfaga corta que ciega.','arc',{cd:1.1,dmg:9,range:120,ang:80,kb:60,st:{blind:3}}),
  A('Dunas','Montículos que ralentizan.','zone',{cd:5,dmg:0,at:'dense',r:130,life:5,tick:.5,tdmg:6,slow:.5,fx:'dune'}),
  A('Torbellino de arena','Remolino que sube y daña.','zone',{cd:7.5,dmg:0,at:'dense',r:105,life:4.5,tick:.3,tdmg:10,pull:180,fx:'sandspin'}),
  A('Tormenta del desierto','Tormenta de arena que cubre la pantalla y ciega a todos.','zone',{dmg:0,at:'player',attach:true,r:800,life:6,tick:.5,tdmg:14,fx:'sandstorm',st:{blind:1.5,slow:1.5}})]},
 tormenta:{n:'Tormenta',c:'#7f8dff',c2:'#dfe4ff',txt:'Agua + Rayo. Nubes, rayos y granizo.',hint:'Derrota a la Hidra de la Marea.',atk:[
  A('Nube de lluvia','Nube que sigue y moja.','zone',{cd:6,dmg:0,at:'dense',r:90,life:6,tick:.5,tdmg:7,chase:true,fx:'cloud',st:{wet:3}}),
  A('Relámpago nublado','Rayos que caen de tu nube.','strike',{cd:3,cnt:3,r:34,delay:.2,dmg:26,fx:'bolt',st:{stun:.5}}),
  A('Granizada','Granizo que cae en una zona amplia.','zone',{cd:6.5,dmg:0,at:'dense',r:160,life:3.5,tick:.25,tdmg:9,fx:'hail',st:{slow:1}}),
  A('Ojo del huracán','Huracán alrededor del jugador con rayos y viento constantes.','zone',{dmg:0,at:'player',attach:true,r:230,life:8,tick:.3,tdmg:26,push:100,fx:'eye',st:{wet:2}})]}
};
const BASES=['fuego','agua','tierra','viento','rayo'];
/* ===== ATAQUES ALTERNATIVOS: en cada nivel de cada elemento puedes elegir entre dos ataques ===== */
const ALT={
 fuego:[
  A('Chispas ardientes','Tres chispas en abanico que prenden fuego.','proj',{cd:1.1,dmg:7,cnt:3,spread:.26,sp:420,r:5,life:1.2,st:{burn:2}}),
  A('Muro de brasas','Un muro de brasas delante de ti que quema a quien lo cruza.','zone',{cd:5.5,dmg:0,at:'ahead',r:90,life:4,tick:.4,tdmg:10,fx:'ember',st:{burn:2}}),
  A('Meteorito','Cae un meteoro enorme sobre el enemigo más fuerte.','strike',{cd:8,cnt:1,r:110,delay:1,dmg:85,kb:300,pick:'strong',fx:'lava',st:{burn:4}}),
  A('Sol ardiente','Un sol de fuego te envuelve y abrasa todo a tu alrededor.','zone',{dmg:0,at:'player',attach:true,r:260,life:6,tick:.3,tdmg:20,fx:'sunfire',st:{burn:2}})],
 agua:[
  A('Gota perforante','Una gota muy rápida que atraviesa a dos enemigos.','proj',{cd:.6,dmg:10,sp:700,r:5,life:1,pierce:2,st:{wet:3}}),
  A('Remolino de agua','Cuatro esferas de agua giran a tu alrededor y empujan.','orbit',{cd:6,cnt:4,rad:100,life:5,dmg:8,tick:.4,kb:150,st:{wet:3}}),
  A('Géiser','Tres chorros brotan bajo los enemigos y los lanzan por el aire.','strike',{cd:6.5,cnt:3,r:60,delay:.6,dmg:34,kb:300,fx:'geyser',st:{wet:4}}),
  A('Marea alta','Una oleada enorme sale de ti, empuja y moja a todos.','nova',{dmg:90,r:420,kb:500,st:{wet:6}})],
 tierra:[
  A('Guijarros','Tres piedras pequeñas en abanico.','proj',{cd:1.1,dmg:9,cnt:3,spread:.3,sp:380,r:6,life:1.3,kb:40,fx:'rock'}),
  A('Estalagmitas','Seis pinchos de roca brotan en puntos al azar cerca de los enemigos.','strike',{cd:3.5,cnt:6,r:36,delay:.45,dmg:16,pick:'rand',fx:'spike'}),
  A('Terremoto','El suelo tiembla a tu alrededor y aturde a los enemigos.','nova',{cd:8,dmg:38,r:200,kb:120,st:{stun:1.2}}),
  A('Lluvia de rocas','Decenas de rocas caen por toda la pantalla.','rain',{dmg:60,cnt:24,over:3,r:60,fx:'spike',st:{stun:.4}})],
 viento:[
  A('Soplo veloz','Dos ráfagas muy rápidas que atraviesan.','proj',{cd:.6,dmg:7,cnt:2,spread:.12,sp:640,r:6,life:1.1,pierce:1,fx:'blade'}),
  A('Tornado menor','Un pequeño tornado persigue y arrastra a los enemigos.','zone',{cd:6,dmg:0,at:'dense',r:80,life:4,tick:.3,tdmg:9,pull:200,chase:true,fx:'cyclone'}),
  A('Huracán','Un golpe de viento enorme que lanza a todos muy lejos.','nova',{cd:8,dmg:15,r:260,kb:600}),
  A('Furia del cielo','Decenas de cuchillas de viento caen por toda la pantalla.','rain',{dmg:45,cnt:22,over:3,r:70,fx:'wind'})],
 rayo:[
  A('Rayo certero','Un haz eléctrico en línea recta, rápido y largo.','beam',{cd:1,dmg:16,len:320,w:14}),
  A('Esfera eléctrica','Dos esferas de rayo orbitan a tu alrededor y electrocutan.','orbit',{cd:6,cnt:2,rad:70,life:5,dmg:14,tick:.3,kb:40,st:{stun:.3}}),
  A('Castigo celestial','Un rayo gigante cae sobre el enemigo más fuerte y lo aturde.','strike',{cd:8,cnt:1,r:90,delay:.6,dmg:110,pick:'strong',fx:'bolt',st:{stun:1.5}}),
  A('Trueno divino','Un trueno brutal sacude toda la zona y aturde a todos.','nova',{dmg:100,r:450,kb:80,st:{stun:2}})],
 vapor:[
  A('Gota hirviente','Un proyectil de agua hirviendo que atraviesa y ciega.','proj',{cd:1,dmg:12,sp:440,r:7,life:1.4,pierce:1,st:{blind:2}}),
  A('Géiser de vapor','Tres chorros de vapor a presión bajo los enemigos.','strike',{cd:3.5,cnt:3,r:50,delay:.5,dmg:28,kb:250,fx:'geyser',st:{burn:2}}),
  A('Locomotora','Una locomotora de vapor arrolla todo en línea recta.','sweep',{cd:8,dmg:60,sp:480,r:40,life:2,st:{burn:3}}),
  A('Caldera infernal','Una nube hirviente te rodea, quema y ciega.','zone',{dmg:0,at:'player',attach:true,r:320,life:6,tick:.4,tdmg:18,fx:'cloud',st:{blind:1,burn:2}})],
 hielo:[
  A('Esquirla gélida','Tres esquirlas de hielo en abanico que ralentizan.','proj',{cd:1,dmg:8,cnt:3,spread:.22,sp:460,r:5,life:1.3,fx:'lance',st:{slow:2}}),
  A('Aliento de hielo','Un cono de aire helado que congela un momento.','arc',{cd:4,dmg:20,range:190,ang:90,st:{freeze:.8}}),
  A('Glaciar','Cae un bloque de hielo gigante sobre el enemigo más fuerte.','strike',{cd:8,cnt:1,r:120,delay:.9,dmg:90,pick:'strong',fx:'icicle',st:{freeze:2}}),
  A('Ventisca','Una tormenta de nieve te rodea, ralentiza y congela.','zone',{dmg:0,at:'player',attach:true,r:300,life:7,tick:.35,tdmg:16,slow:.5,fx:'icewall',st:{freeze:.5}})],
 magma:[
  A('Bomba de lava','Una bola lenta y pesada que deja un gran charco.','proj',{cd:1.5,dmg:20,sp:280,r:10,life:1.6,st:{burn:3},leave:{r:60,life:3,tick:.5,tdmg:10,st:{burn:2}}}),
  A('Río de lava','Un chorro de lava en línea que quema todo.','beam',{cd:4,dmg:30,len:300,w:40,st:{burn:3}}),
  A('Cráter','Se abre un cráter ardiente bajo el grupo más grande de enemigos.','zone',{cd:7,dmg:0,at:'dense',r:130,life:5,tick:.4,tdmg:22,fx:'lava',st:{burn:3}}),
  A('Volcán','Un anillo de lava te rodea, quema y empuja.','zone',{dmg:0,at:'player',attach:true,r:280,life:6,tick:.3,tdmg:24,push:80,fx:'lava',st:{burn:3}})],
 madera:[
  A('Espinas','Tres espinas en abanico que frenan un instante.','proj',{cd:1,dmg:8,cnt:3,spread:.2,sp:520,r:5,life:1,fx:'lance',st:{root:.3}}),
  A('Enredadera','Una enredadera cubre una zona, ralentiza y atrapa.','zone',{cd:6,dmg:0,at:'dense',r:110,life:5,tick:.4,tdmg:8,slow:.7,fx:'root',st:{root:.6}}),
  A('Brote gigante','Tres brotes enormes brotan bajo los enemigos y los inmovilizan.','strike',{cd:7,cnt:3,r:70,delay:.7,dmg:40,fx:'tree',st:{root:2}}),
  A('Selva viva','Una selva entera crece a tu alrededor y atrapa a los enemigos.','zone',{dmg:0,at:'player',attach:true,r:280,life:8,tick:.4,tdmg:15,slow:.3,fx:'root',st:{root:.8}})],
 arena:[
  A('Lanza de arena','Una lanza de arena que atraviesa a tres enemigos y ciega.','proj',{cd:1,dmg:11,sp:520,r:6,life:1.3,pierce:3,st:{blind:1.5}}),
  A('Espejismo','Cuatro espejismos confunden y ciegan a los enemigos.','strike',{cd:4,cnt:4,r:50,delay:.5,dmg:18,pick:'rand',fx:'dune',st:{blind:3}}),
  A('Muro de dunas','Un muro de arena sólido que frena a la horda.','zone',{cd:8,dmg:25,at:'ahead',r:110,life:5,solid:true,fx:'wall'}),
  A('Desierto eterno','Una oleada de arena ciega y ralentiza a casi todos.','nova',{dmg:70,r:500,kb:100,st:{blind:5,slow:5}})],
 tormenta:[
  A('Gota eléctrica','Una gota cargada de electricidad que atraviesa y moja.','proj',{cd:1,dmg:12,sp:520,r:6,life:1.2,pierce:1,fx:'lance',st:{wet:2}}),
  A('Cadena de nubes','Un rayo que salta entre cuatro enemigos y los moja.','chain',{cd:3,dmg:20,jumps:4,range:200,st:{wet:2}}),
  A('Tornado eléctrico','Un tornado con rayos persigue y arrastra a los enemigos.','zone',{cd:7,dmg:0,at:'dense',r:120,life:5,tick:.3,tdmg:16,pull:150,chase:true,fx:'cyclone',st:{stun:.2}}),
  A('Tormenta perfecta','Rayos y lluvia caen sin parar por toda la pantalla.','rain',{dmg:50,cnt:30,over:4,r:70,fx:'bolt',st:{wet:2}})]
};

Object.assign(EL,{
 infierno:{n:'Infierno',c:'#ff5a2a',c2:'#ffe08a',txt:'Fuego + Viento. Llamas que el viento hace girar y empuja.',hint:'Gana 3 partidas.',cond:s=>s.stats.wins>=3,atk:[
  A('Llamarada cortante','Cuchilla de fuego que atraviesa a varios enemigos.','proj',{cd:.9,dmg:12,sp:500,r:8,life:1.3,pierce:3,fx:'blade',st:{burn:3}}),
  A('Torbellino ígneo','Llamas que giran a tu alrededor y empujan.','orbit',{cd:6,cnt:3,rad:90,life:4.5,dmg:10,tick:.45,kb:100,st:{burn:2}}),
  A('Ráfaga de fuego','Cono de fuego que lanza a los enemigos lejos.','arc',{cd:5,dmg:24,range:240,ang:80,kb:380,st:{burn:4}}),
  A('Tormenta ígnea','Un ciclón de fuego persigue y arrastra a los enemigos.','zone',{dmg:0,at:'dense',r:150,life:7,tick:.25,tdmg:16,pull:240,chase:true,fx:'cyclone',st:{burn:3}})]},
 cristal:{n:'Cristal',c:'#9fb8ff',c2:'#f0f4ff',txt:'Tierra + Rayo. Cristales cargados que aturden.',hint:'Gana 3 partidas.',cond:s=>s.stats.wins>=3,atk:[
  A('Esquirla cristalina','Proyectil que atraviesa y aturde un instante.','proj',{cd:1.1,dmg:14,sp:480,r:6,life:1.4,pierce:1,fx:'lance',st:{stun:.2}}),
  A('Cristales cargados','Cristales eléctricos brotan bajo varios enemigos.','strike',{cd:3.6,cnt:4,r:45,delay:.45,dmg:22,pick:'rand',fx:'icicle',st:{stun:.6}}),
  A('Pilar prismático','Un haz de luz cristalina en línea que aturde.','beam',{cd:6.5,dmg:40,len:380,w:40,st:{stun:1}}),
  A('Geoda estelar','Cristales gigantes caen por toda la pantalla.','rain',{dmg:75,cnt:20,over:3,r:80,fx:'bolt',st:{stun:.8}})]},
 plasma:{n:'Plasma',c:'#ff6ad5',c2:'#ffe3f7',txt:'Fuego + Rayo. Energía ardiente y desbordada.',hint:'Gana 3 partidas.',cond:s=>s.stats.wins>=3,atk:[
  A('Bola de plasma','Proyectil ardiente que atraviesa a un enemigo.','proj',{cd:1,dmg:15,sp:400,r:8,life:1.5,pierce:1,st:{burn:2}}),
  A('Arco de plasma','Un arco que salta entre hasta 6 enemigos y quema.','chain',{cd:3,dmg:22,jumps:5,range:190,st:{burn:2}}),
  A('Fusión nuclear','Explosión que quema y aturde a todos los cercanos.','nova',{cd:7,dmg:45,r:190,kb:240,st:{burn:3,stun:1}}),
  A('Sol artificial','Una esfera de plasma te envuelve y abrasa todo.','zone',{dmg:0,at:'player',attach:true,r:320,life:6,tick:.3,tdmg:28,fx:'eye',st:{burn:3}})]},
 sonido:{n:'Sonido',c:'#c58bff',c2:'#f3e3ff',txt:'Viento + Rayo. Ondas que aturden y empujan.',hint:'Gana 3 partidas.',cond:s=>s.stats.wins>=3,atk:[
  A('Onda sónica','Una onda que atraviesa a muchos enemigos.','proj',{cd:.9,dmg:11,sp:520,r:20,life:1.3,pierce:4,kb:100,shape:'wave'}),
  A('Eco','Un rayo sonoro que rebota entre 5 enemigos.','chain',{cd:3.2,dmg:18,jumps:4,range:200,st:{stun:.3}}),
  A('Estruendo','Explosión de sonido que lanza lejos y aturde.','nova',{cd:6.5,dmg:30,r:200,kb:340,st:{stun:1.4}}),
  A('Sinfonía del trueno','Truenos caen por toda la pantalla.','rain',{dmg:55,cnt:26,over:3,r:60,fx:'bolt',st:{stun:.6}})]}
});
Object.assign(ALT,{
 infierno:[
  A('Dardos incandescentes','Tres dardos de fuego en abanico.','proj',{cd:1,dmg:7,cnt:3,spread:.24,sp:480,r:5,life:1.2,st:{burn:2}}),
  A('Muro de llamas','Un muro de fuego delante de ti.','zone',{cd:5.5,dmg:0,at:'ahead',r:100,life:4,tick:.35,tdmg:12,fx:'ember',st:{burn:3}}),
  A('Cometa','Un cometa cae sobre el enemigo más fuerte.','strike',{cd:7.5,cnt:1,r:90,delay:.7,dmg:85,kb:200,pick:'strong',fx:'geyser',st:{burn:4}}),
  A('Infierno rugiente','Explosión enorme de fuego y viento.','nova',{dmg:110,r:420,kb:320,st:{burn:5}})],
 cristal:[
  A('Chispa de cuarzo','Rayo corto que salta entre 4 enemigos.','chain',{cd:.9,dmg:14,jumps:3,range:170}),
  A('Escudo de cuarzo','Cuatro cristales orbitan y aturden.','orbit',{cd:6,cnt:4,rad:75,life:5,dmg:12,tick:.35,kb:60,st:{stun:.2}}),
  A('Muro cristalino','Un muro sólido de cristal frena a la horda.','zone',{cd:8,dmg:22,at:'ahead',r:110,life:5,solid:true,fx:'wall'}),
  A('Resplandor','Una luz cegadora que aturda a casi todos.','nova',{dmg:105,r:460,kb:120,st:{stun:2.5}})],
 plasma:[
  A('Ráfaga de plasma','Cuatro disparos de plasma en abanico.','proj',{cd:1.2,dmg:6,cnt:4,spread:.2,sp:460,r:5,life:1.1,st:{burn:1.5}}),
  A('Rayo de plasma','Un haz de plasma en línea recta.','beam',{cd:3.8,dmg:32,len:320,w:28,st:{burn:3}}),
  A('Cañón de plasma','Dos disparos enormes sobre los enemigos más fuertes.','strike',{cd:7.5,cnt:2,r:80,delay:.6,dmg:70,pick:'strong',fx:'bolt',st:{burn:3,stun:1}}),
  A('Supernova','Explosión estelar que quema y aturde.','nova',{dmg:130,r:480,kb:260,st:{burn:5,stun:1.5}})],
 sonido:[
  A('Notas agudas','Tres notas en abanico que aturden.','proj',{cd:1.1,dmg:7,cnt:3,spread:.25,sp:500,r:5,life:1.2,st:{stun:.2}}),
  A('Altavoz','Tres altavoces orbitan y empujan.','orbit',{cd:6,cnt:3,rad:80,life:5,dmg:12,tick:.35,kb:140,st:{stun:.2}}),
  A('Grito','Cono de sonido que lanza lejos y aturde.','arc',{cd:5,dmg:26,range:260,ang:100,kb:450,st:{stun:1}}),
  A('Ruptura de tímpanos','Un estruendo que aturde a toda la pantalla.','nova',{dmg:100,r:500,kb:200,st:{stun:3}})]
});
/* fusión suprema: se crea al unir dos fusiones, mezclando los ataques de las dos */
const hasEl=(el,...ids)=>ids.includes(el)||(EL[el]&&EL[el].sup?EL[el].sup.some(p=>ids.includes(p)):false);
const elIds=()=>Object.keys(EL).filter(id=>!EL[id].dyn);
const bossMult=(d,el)=>{const one=x=>d.weak[x]||d.res[x]||1,s=EL[el]&&EL[el].sup;return s?(one(s[0])+one(s[1]))/2:one(el)};
for(const id in ALT)EL[id].alt=ALT[id];
/* ===== CAPA 5: todos los elementos. Cada uno: 3 ataques normales + 1 legendario ===== */
delete EL.infierno;delete EL.cristal;
for(const id of Object.keys(EL)){const e=EL[id];e.atk=[e.atk[0],e.atk[1],e.atk[2],Object.assign({cd:15},e.atk[3])];delete e.alt}
const mk=(k,def)=>(n,d,st,o)=>A(n,d,k,Object.assign({},def,o||{},st?{st}:{}));
const pj=mk('proj',{cd:1,dmg:12,sp:430,r:7,life:1.5}),ar=mk('arc',{cd:3.5,dmg:22,range:165,ang:100}),nv=mk('nova',{cd:7,dmg:34,r:170,kb:200}),
 zn=mk('zone',{cd:7,dmg:0,at:'dense',r:120,life:5,tick:.4,tdmg:12}),sk=mk('strike',{cd:3.6,cnt:3,r:44,delay:.5,dmg:20,pick:'rand'}),
 ch=mk('chain',{cd:3,dmg:16,jumps:4,range:180}),bm=mk('beam',{cd:3.5,dmg:26,len:330,w:30}),ob=mk('orbit',{cd:6,cnt:3,rad:80,life:5,dmg:12,tick:.4,kb:60}),
 sm=mk('summon',{cd:9,dmg:14,ally:'turret',life:9}),rn=mk('rain',{cd:16,dmg:60,cnt:22,over:3,r:70,fx:'bolt'}),sw=mk('sweep',{cd:16,dmg:70,sp:500,r:50,life:2.2}),
 fa=mk('freezeall',{cd:16,dmg:90,dur:3.5,r:900}),bf=mk('buff',{cd:14,dur:6}),hl=mk('heal',{cd:12,pct:.3}),bk=mk('blink',{cd:5,dmg:24,r:90,dist:200});
const NEWE=(n,c,c2,sym,txt,atk,x)=>Object.assign({n,c,c2,sym,txt,atk},x||{});
const BAS=(x)=>Object.assign({base:true},x);
const NEW={
 sangre:BAS(NEWE('Sangre','#c4162f','#ff8a8a','drop','Poder a costa de vida: roba salud con cada golpe.',[
  pj('Lanza de sangre','Proyectil rápido que roba un poco de vida.',null,{cd:.85,dmg:11,sp:540,life:1.2,r:6}),
  ar('Garras sangrientas','Zarpazos frontales que curan al golpear.',null,{cd:2.6,dmg:20,range:140,ang:110}),
  nv('Estallido carmesí','Sacrificas algo de vida para una gran explosión.',{weak:3},{cd:8,dmg:60,r:190,kb:260,cost:8}),
  bf('Pacto de sangre','Unos segundos con daño x2 y robo de vida total.',null,{cd:18,dur:8,mult:2,ls:.15})],{ls:.05,hint:'Acumula 300 bajas.',cond:s=>s.stats.kills>=300})),
 oscuridad:BAS(NEWE('Oscuridad','#5b3a8a','#b79cff','orb','Sombras que debilitan y agarran.',[
  pj('Orbe sombrío','Orbe que persigue y debilita al enemigo.',{weak:3},{cd:1,dmg:11,sp:360,r:8,life:2}),
  sk('Zarcillos oscuros','Tentáculos que agarran y ralentizan.',{root:1.4,slow:3},{cnt:4,r:40,delay:.45,dmg:14,fx:'root'}),
  zn('Niebla negra','Zona oscura que debilita y daña a los de dentro.',{weak:2},{r:140,life:5,tdmg:12,fx:'cloud'}),
  zn('Noche eterna','La pantalla se oscurece y todos los enemigos pierden vida por segundo.',{weak:2},{cd:18,at:'player',attach:true,r:900,life:7,tick:.5,tdmg:30,fx:'cloud'})],{hint:'Juega 2 partidas.',cond:s=>s.stats.runs>=2})),
 luz:BAS(NEWE('Luz','#fff3a8','#ffffff','star','Haces de luz que atraviesan y ciegan.',[
  bm('Rayo de luz','Haz recto que atraviesa enemigos.',null,{cd:1,dmg:14,len:340,w:16}),
  nv('Flash cegador','Destello que ciega y hace fallar a los enemigos.',{blind:3},{cd:5,dmg:10,r:220,kb:30}),
  pj('Lanza sagrada','Lanza gigante que perfora y explota al final.',null,{cd:6,dmg:50,sp:480,r:18,life:1.6,pierce:99,kb:80,fx:'lance'}),
  sk('Juicio solar','Columna de luz enorme que cae sobre el enemigo más fuerte y arrasa alrededor.',{burn:2},{cd:16,cnt:1,r:170,delay:.9,dmg:260,pick:'strong',fx:'bolt'})],{hint:'Gana 1 partida.',cond:s=>s.stats.wins>=1})),
 espacio:BAS(NEWE('Espacio','#5f6bff','#c5cbff','spiral','Portales, saltos y grietas dimensionales.',[
  pj('Proyectil dimensional','Disparo que atraviesa un portal y vuelve por detrás.',null,{cd:1,dmg:13,sp:480,r:7,life:2,pierce:99}),
  bk('Salto','Te teletransportas y dañas al salir y al llegar.',{stun:.6},{cd:5,dmg:26,r:95,dist:210}),
  sk('Desgarro','Una grieta en el espacio que desplaza a los enemigos al azar.',null,{cd:6,cnt:3,r:70,delay:.5,dmg:22,kb:420,fx:'crack'}),
  zn('Colapso espacial','Todos los enemigos cercanos se juntan en un punto y explotan.',{stun:1},{cd:18,r:420,life:3.5,tick:.2,tdmg:34,pull:520,fx:'eye'})],{hint:'Gana 2 partidas.',cond:s=>s.stats.wins>=2})),
 tiempo:BAS(NEWE('Tiempo','#d9b24c','#fff0b8','hourglass','Ralentiza, repite y detiene el tiempo.',[
  nv('Pulso temporal','Onda que ralentiza a los enemigos.',{slow:3},{cd:3.5,dmg:12,r:200,kb:20}),
  ch('Eco del pasado','Repite tu ataque con daño reducido.',{slow:1.5},{cd:2.6,dmg:14,jumps:3,range:170}),
  hl('Rebobinar','Vuelves a un estado de hace unos segundos: recuperas vida.',null,{cd:13,pct:.25,dmg:20,r:150}),
  fa('Tiempo detenido','Congela todo menos a ti durante unos segundos.',null,{cd:20,dmg:110,dur:4.5})],{hint:'Gana 3 partidas.',cond:s=>s.stats.wins>=3})),
 cristal:BAS(NEWE('Cristal','#9fb8ff','#f0f4ff','crystal','Esquirlas, cristales y armaduras brillantes.',[
  pj('Esquirla','Proyectil que rebota entre enemigos.',null,{cd:.95,dmg:12,sp:470,r:6,life:1.6,pierce:2,fx:'lance'}),
  sk('Cristales brotantes','Cristales que emergen del suelo y cortan.',null,{cnt:4,r:42,delay:.45,dmg:22,fx:'icicle'}),
  bf('Armadura de cristal','Absorbe daño: casi invulnerable un rato.',null,{cd:14,dur:5,inv:1.2,arm:3}),
  rn('Cristalización','Convierte enemigos en cristal y explotan en esquirlas.',{stun:.8},{cd:17,dmg:70,cnt:24,over:3,r:70,fx:'icicle'})],{hint:'Acumula 1500 bajas.',cond:s=>s.stats.kills>=1500})),
 naturaleza:BAS(NEWE('Naturaleza','#5aa53a','#d4f5a8','leaf','Semillas, zarzas y bestias salvajes.',[
  pj('Semilla explosiva','Semilla que brota y explota.',null,{cd:1.2,dmg:15,sp:380,r:8,life:1.4,leave:{r:50,life:2,tick:.5,tdmg:8,st:{root:.4}}}),
  zn('Espinas silvestres','Zarzas que dañan al contacto y ralentizan.',{slow:2},{r:110,life:5,tdmg:10,slow:.6,fx:'root'}),
  zn('Enjambre','Nube de insectos que persigue y muerde.',null,{cd:8,r:80,life:6,tick:.25,tdmg:9,chase:true,fx:'cloud'}),
  sm('Ira de la naturaleza','Invoca bestias aliadas que atacan durante unos segundos.',null,{cd:18,dmg:40,ally:'golem',life:12})],{hint:'Juega 4 partidas.',cond:s=>s.stats.runs>=4})),
 vida:BAS(NEWE('Vida','#ff7aa8','#ffd6e4','heart','Cura mientras daña.',[
  pj('Orbe curativo','Orbe que daña a los enemigos y cura un poco.',null,{cd:1,dmg:11,sp:400,r:8,life:1.6}),
  zn('Aura vital','Aura que cura y empuja a los enemigos.',null,{cd:7,at:'player',attach:true,r:130,life:5,tick:.4,tdmg:9,push:90,fx:'cloud'}),
  sk('Florecer','Flores que curan y dañan en área.',null,{cd:5,cnt:4,r:55,delay:.5,dmg:20,fx:'tree'}),
  hl('Renacimiento','Restauras toda la vida y liberas una onda de luz que daña a todos.',null,{cd:22,pct:1,dmg:120,r:480})],{ls:.04,hint:'Gana 1 partida.',cond:s=>s.stats.wins>=1})),
 muerte:BAS(NEWE('Muerte','#7a8a78','#d9e6d0','skull','Marcas, huesos y ejecuciones.',[
  pj('Calavera maldita','Calavera que persigue y marca al enemigo.',{weak:4},{cd:1.1,dmg:13,sp:340,r:9,life:2}),
  sk('Mano esquelética','Mano que agarra y hiere a un enemigo.',{root:1.6},{cd:3.2,cnt:1,r:50,delay:.4,dmg:34,pick:'strong',fx:'root'}),
  sk('Marca de la muerte','El enemigo marcado recibe daño aumentado.',{weak:6},{cd:6,cnt:2,r:80,delay:.7,dmg:48,pick:'strong',fx:'crack'}),
  sw('Guadaña espectral','Barre la pantalla ejecutando a enemigos de poca vida.',{weak:3},{cd:16,dmg:150,sp:620,r:150,life:2})],{hint:'Acumula 800 bajas.',cond:s=>s.stats.kills>=800})),
 veneno:NEWE('Veneno','#7fd13a','#d9ffa8','drop','Naturaleza + Muerte. Daño con el tiempo y corrosión.',[
  pj('Dardo venenoso','Aplica una capa de veneno.',{poison:5},{cd:.9,dmg:9,sp:520,r:5}),
  zn('Nube tóxica','Nube que daña con el tiempo.',{poison:4},{r:120,life:6,tdmg:9,fx:'cloud'}),
  zn('Charco corrosivo','Zona que corroe armaduras y daña.',{poison:4,weak:3},{cd:8,r:110,life:6,tdmg:12,fx:'lava'}),
  nv('Epidemia','Envenena a todos los enemigos.',{poison:9,weak:4},{cd:18,dmg:60,r:700,kb:0})]),
 metal:NEWE('Metal','#aeb6c4','#eef2f8','shield','Tierra + Fuego + Viento. Acero que golpea y protege.',[
  pj('Cuchillas de metal','Bumerán que va y vuelve.',null,{cd:1.2,dmg:16,sp:420,r:9,life:1.8,pierce:99}),
  ar('Martillazo','Golpe pesado frontal que aturde.',{stun:.9},{cd:3.6,dmg:34,range:150,ang:90,kb:200}),
  bf('Escudo de acero','Un escudo que te protege un momento.',null,{cd:12,dur:4,inv:1,arm:4}),
  rn('Lluvia de espadas','Cientos de espadas caen del cielo.',null,{cd:17,dmg:55,cnt:34,over:3.5,r:55,fx:'icicle'})]),
 gravedad:NEWE('Gravedad','#6b5aa8','#cbbfff','ring','Espacio + Tierra. Atrae, aplasta y devora.',[
  zn('Esfera gravitatoria','Esfera que atrae enemigos.',null,{cd:5,r:90,life:3,tdmg:6,pull:200,fx:'eye'}),
  zn('Pozo de gravedad','Zona que arrastra y ralentiza.',{slow:2},{cd:7,r:150,life:5,tdmg:8,pull:160,slow:.5,fx:'eye'}),
  nv('Aplastamiento','Los enemigos cercanos reciben daño de golpe.',{stun:.5},{cd:6,dmg:60,r:130,kb:0}),
  zn('Agujero negro','Devora a los enemigos del mapa durante unos segundos.',{stun:.3},{cd:18,r:460,life:5,tick:.25,tdmg:38,pull:560,fx:'eye'})]),
 alma:NEWE('Alma','#8fd9e8','#e8fbff','orb','Sangre + Muerte. Espectros y almas robadas.',[
  pj('Susurro','Proyectil espectral que roba un poco de vida.',null,{cd:.9,dmg:11,sp:430,r:7,life:1.6,pierce:1}),
  sm('Espectro aliado','Un fantasma ataca a tu lado.',null,{cd:9,dmg:14,ally:'turret',life:10}),
  ch('Cosecha de almas','Las almas atacan a los enemigos cercanos.',null,{cd:3.4,dmg:20,jumps:5,range:200}),
  ob('Ejército de almas','Una legión de espectros que ataca a todos.',null,{cd:17,cnt:8,rad:130,life:8,dmg:20,tick:.3,kb:80})],{ls:.04}),
 sueno:NEWE('Sueño','#9c8cff','#e8e4ff','cloud','Oscuridad + Vida. Adormece a los enemigos.',[
  ar('Polvo de sueño','Ralentiza y adormece.',{slow:3,stun:.6},{cd:2.4,dmg:8,range:150,ang:90}),
  sk('Burbuja de sueño','Encierra a un enemigo dormido.',{stun:2.2},{cd:4,cnt:2,r:40,delay:.4,dmg:12,fx:'bubble',pick:'strong'}),
  zn('Pesadilla','Los enemigos dormidos reciben daño extra periódico.',{stun:.3,weak:3},{cd:8,r:140,life:6,tdmg:14,fx:'cloud'}),
  nv('Sueño eterno','Todos los enemigos duermen durante unos segundos.',{stun:4},{cd:20,dmg:40,r:800,kb:0})]),
 caos:NEWE('Caos','#ff4dd2','#fff0fb','spiral','Rayo + Oscuridad. Efectos aleatorios.',[
  pj('Chispa caótica','Proyectil con efecto elemental aleatorio.',null,{cd:.9,dmg:12,sp:460,r:7,life:1.5,rnd:[{burn:3},{wet:3},{stun:.6},{slow:3},{root:.8},{weak:3}]}),
  nv('Dado del caos','Efecto aleatorio sobre los enemigos.',null,{cd:5,dmg:20,r:190,kb:100,rnd:[{burn:3},{freeze:1.2},{stun:1},{blind:3}]}),
  zn('Torbellino de caos','Zona con efectos aleatorios.',null,{cd:8,r:140,life:6,tdmg:12,rnd:[{burn:2},{wet:2},{slow:2},{blind:2}],fx:'cyclone'}),
  rn('Caos total','Lluvia de efectos aleatorios por toda la pantalla.',null,{cd:17,dmg:60,cnt:30,over:3.5,r:65,fx:'bolt',rnd:[{burn:3},{freeze:1},{stun:1},{weak:3},{blind:3}]})]),
 tinta:NEWE('Tinta','#3b3350','#9a8fc4','drop','Agua + Oscuridad. Manchas, clones y criaturas dibujadas.',[
  pj('Salpicadura de tinta','Proyectil que mancha y ralentiza.',{slow:3,blind:1},{cd:1,dmg:11,sp:430,r:8,life:1.5}),
  sm('Clon de tinta','Una copia ataca a tu lado.',null,{cd:9,dmg:15,ally:'turret',life:10}),
  bm('Trazo','Línea de tinta que daña a todo lo que cruza.',{slow:2},{cd:4,dmg:30,len:380,w:34}),
  sm('Obra maestra','Dibujas una criatura enorme que ataca por ti.',null,{cd:18,dmg:55,ally:'golem',life:13})]),
 hongos:NEWE('Hongos','#c46a8f','#ffd1e0','mushroom','Madera + Muerte. Esporas y setas explosivas.',[
  pj('Espora','Nube pequeña que se pega al enemigo.',{poison:4},{cd:.9,dmg:8,sp:380,r:7,life:1.4}),
  sk('Seta explosiva','Seta que crece y explota.',{poison:3},{cd:3.8,cnt:3,r:55,delay:.8,dmg:26,fx:'tree'}),
  zn('Micelio','Red subterránea que daña a los enemigos.',{poison:3,slow:2},{cd:8,r:150,life:6,tdmg:10,fx:'root'}),
  nv('Plaga fúngica','Infecta a todo el mapa.',{poison:10},{cd:18,dmg:55,r:700,kb:0})]),
 estrella:NEWE('Estrella','#ffd93d','#fff7c2','star','Luz + Espacio. Estrellas orbitantes y meteoritos.',[
  ob('Estrella fugaz','Una estrella que orbita al jugador.',null,{cd:5,cnt:1,rad:90,life:5,dmg:16,tick:.25,kb:80}),
  ob('Constelación orbital','Varias estrellas giran a tu alrededor.',null,{cd:8,cnt:5,rad:120,life:6,dmg:12,tick:.3,kb:60}),
  rn('Lluvia de meteoritos','Meteoritos caen en zonas aleatorias.',null,{cd:8,dmg:45,cnt:9,over:2.5,r:80,fx:'lava'}),
  nv('Supernova','Explosión enorme que borra a casi todo lo que hay en pantalla.',{burn:3},{cd:20,dmg:220,r:620,kb:300})]),
 eclipse:NEWE('Eclipse','#6a4cc4','#ffd27a','ring','Luz + Oscuridad. Luz y sombra que debilitan.',[
  bm('Rayo lunar','Haz frío que debilita.',{weak:3},{cd:1.2,dmg:15,len:330,w:20}),
  zn('Sombra solar','Zona que daña y debilita.',{weak:3},{cd:7,r:130,life:5,tdmg:13,fx:'cloud'}),
  ob('Corona','Anillo de luz y sombra que gira y daña.',null,{cd:7,cnt:6,rad:110,life:6,dmg:14,tick:.3,kb:70}),
  nv('Eclipse total','Oscurece y daña toda la pantalla.',{weak:4,blind:3},{cd:19,dmg:150,r:750,kb:100})]),
 prisma:NEWE('Prisma','#ff9ad9','#ffffff','crystal','Luz + Cristal. Rayos que se dividen y reflejan.',[
  pj('Rayo dividido','Un rayo que se separa en tres.',null,{cd:1.1,dmg:9,cnt:3,spread:.3,sp:520,r:6,life:1.3,pierce:1,fx:'lance'}),
  ob('Espejos','Espejos que giran y reflejan el daño.',null,{cd:7,cnt:4,rad:90,life:6,dmg:13,tick:.35,kb:60}),
  bm('Arcoíris láser','Rayo multicolor que atraviesa.',null,{cd:5,dmg:38,len:420,w:36}),
  rn('Prisma supremo','Un prisma gigante dispara rayos en todas direcciones.',null,{cd:18,dmg:65,cnt:32,over:3,r:60,fx:'bolt'})]),
 vacio:NEWE('Vacío','#3a2a5c','#a68aff','ring','Espacio + Tiempo. Silencio, grietas y absorción.',[
  bm('Grieta','Línea de daño que atraviesa enemigos.',null,{cd:1,dmg:15,len:360,w:12}),
  zn('Silencio','Zona donde los enemigos apenas pueden actuar.',{stun:.4,blind:2},{cd:8,r:130,life:5,tdmg:6,fx:'eye'}),
  zn('Devorador','Esfera de vacío que absorbe a los enemigos.',null,{cd:8,r:110,life:4,tick:.3,tdmg:16,pull:260,fx:'eye'}),
  nv('Vacío absoluto','Elimina a los enemigos normales cercanos.',null,{cd:20,dmg:260,r:360,kb:0})]),
 infierno:NEWE('Infierno','#d11a2a','#ff9a3d','flame','Fuego + Oscuridad. Llamas malditas y demonios.',[
  pj('Llama maldita','Llama que quema sin parar.',{burn:6},{cd:.95,dmg:12,sp:400,r:8,life:1.5}),
  sm('Demonio menor','Invoca un diablillo aliado que lanza fuego.',null,{cd:9,dmg:16,ally:'turret',life:10}),
  sk('Cadenas ardientes','Cadenas de fuego que atrapan y queman.',{root:1.5,burn:3},{cd:5,cnt:3,r:46,delay:.5,dmg:22,fx:'root'}),
  rn('Portal del Infierno','Un portal abre demonios que arrasan la pantalla.',{burn:4},{cd:18,dmg:75,cnt:26,over:3.5,r:80,fx:'lava'})]),
 bosque:NEWE('Bosque Ancestral','#2f8a45','#b4f0a8','leaf','Vida + Naturaleza. Guardianes y raíces que curan.',[
  pj('Brote','Brote que cura al jugador y daña al enemigo.',null,{cd:1,dmg:12,sp:410,r:7,life:1.5}),
  sm('Guardián del bosque','Guardián de madera que protege y ataca.',null,{cd:10,dmg:22,ally:'golem',life:11}),
  sk('Espíritu del árbol','Espíritu que lanza raíces y cura.',{root:1.6},{cd:5,cnt:4,r:50,delay:.45,dmg:20,fx:'root'}),
  zn('Yggdrasil','Árbol colosal que cura, protege y ataca a todos.',{root:.8},{cd:20,at:'player',attach:true,r:340,life:9,tick:.35,tdmg:30,slow:.4,fx:'root'})],{ls:.03}),
 ceniza:NEWE('Ceniza','#9a9a9a','#e0e0e0','flame','Fuego + Muerte. Cenizas que ciegan y queman.',[
  ar('Puñado de cenizas','Ciega y quema.',{blind:2.5,burn:3},{cd:1.2,dmg:11,range:130,ang:90}),
  zn('Nube de ceniza','Zona que ralentiza y daña.',{slow:2,burn:2},{cd:7,r:130,life:5,tdmg:11,slow:.6,fx:'cloud'}),
  sk('Estatua de ceniza','Convierte un enemigo en estatua que explota.',{stun:1.5,burn:3},{cd:5,cnt:2,r:65,delay:.8,dmg:42,pick:'strong',fx:'dune'}),
  rn('Lluvia de ceniza','Cae ceniza ardiente por todo el mapa.',{burn:4,blind:2},{cd:17,dmg:55,cnt:28,over:3.5,r:70,fx:'lava'})]),
 oxido:NEWE('Óxido','#c46a2a','#ffcf9a','shield','Metal + Agua. Corroe defensas.',[
  pj('Escupitajo oxidado','Reduce la defensa.',{weak:4},{cd:1,dmg:11,sp:410,r:7,life:1.5}),
  zn('Charco oxidante','Zona que corroe.',{weak:3},{cd:7,r:120,life:6,tdmg:11,fx:'lava'}),
  ob('Estrella oxidada','Estrella que gira y corroe.',{weak:2},{cd:7,cnt:3,rad:100,life:6,dmg:14,tick:.35,kb:60}),
  rn('Lluvia ácida','Lluvia que oxida a todos.',{weak:5},{cd:17,dmg:50,cnt:30,over:4,r:75,fx:'bolt'})]),
 magnetismo:NEWE('Magnetismo','#e04a4a','#8fb0ff','ring','Metal + Rayo. Atrae y electrocuta.',[
  zn('Imán','Atrae a los enemigos.',null,{cd:5,r:100,life:3,tdmg:6,pull:260,fx:'eye'}),
  ch('Chispa magnética','Descarga que aturde.',{stun:.4},{cd:2.8,dmg:18,jumps:4,range:190}),
  zn('Campo magnético','Zona que atrae y electrocuta.',{stun:.2},{cd:8,r:150,life:5,tick:.3,tdmg:16,pull:180,fx:'eye'}),
  nv('Polo opuesto','Atrae todo y lo lanza fuera.',{stun:1},{cd:18,dmg:110,r:520,kb:520})]),
 niebla:NEWE('Niebla','#b9c4d4','#f2f6ff','cloud','Vapor + Oscuridad. Ciega, oculta y envenena.',[
  ar('Bruma','Reduce la visión de los enemigos.',{blind:3},{cd:1.8,dmg:10,range:150,ang:110}),
  zn('Banco de niebla','Zona que oculta y debilita.',{blind:2,weak:2},{cd:7,r:140,life:6,tdmg:10,fx:'cloud'}),
  zn('Niebla venenosa','Daño con el tiempo.',{poison:4},{cd:8,r:140,life:6,tdmg:12,fx:'cloud'}),
  zn('Niebla espesa','Cubre el mapa; los enemigos se pierden.',{blind:3},{cd:18,at:'player',attach:true,r:900,life:8,tick:.5,tdmg:26,fx:'sandstorm'})]),
 luna:NEWE('Luna','#cfd9ff','#ffffff','moon','Agua + Luz. Luz lunar y mareas.',[
  pj('Rayo lunar','Proyectil de luz y agua.',{wet:3},{cd:.95,dmg:12,sp:460,r:7,life:1.5,fx:'lance'}),
  pj('Marea lunar','Ola de luz.',{wet:3},{cd:5,dmg:28,sp:300,r:42,life:2.4,pierce:99,kb:240,shape:'wave'}),
  ar('Luna menguante','Corte en forma de luna.',{weak:2},{cd:3.6,dmg:30,range:180,ang:140}),
  nv('Noche plateada','La luna ilumina y daña a todos.',{wet:3,weak:3},{cd:19,dmg:140,r:700,kb:120})]),
 sagrado:NEWE('Sagrado','#ffe9a0','#ffffff','cross','Luz + Vida. Bendiciones que curan y protegen.',[
  pj('Orbe sagrado','Daña a los malvados y cura.',null,{cd:1,dmg:12,sp:420,r:8,life:1.5}),
  bm('Cruz de luz','Luz en forma de cruz.',null,{cd:4,dmg:28,len:300,w:34}),
  bf('Escudo sagrado','Te protege un momento.',null,{cd:13,dur:5,inv:1.5,arm:3}),
  hl('Oración','Cura mucho y daña a todos.',null,{cd:20,pct:.6,dmg:130,r:560})],{ls:.04}),
 necromancia:NEWE('Necromancia','#6a9a5a','#d0ffc0','skull','Muerte + Vida. Esqueletos que luchan por ti.',[
  pj('Bola de huesos','Proyectil de huesos.',null,{cd:1,dmg:13,sp:420,r:8,life:1.5}),
  sm('Esqueleto aliado','Invoca un esqueleto.',null,{cd:9,dmg:16,ally:'turret',life:10}),
  zn('Cementerio','Zona que levanta esqueletos y daña.',{slow:2},{cd:9,r:140,life:7,tdmg:13,fx:'dune'}),
  sm('Resurrección de los caídos','Los muertos luchan por ti.',null,{cd:19,dmg:60,ally:'golem',life:14})],{ls:.03}),
 ambar:NEWE('Ámbar','#e8a22a','#ffe4a0','drop','Madera + Tiempo. Resina que inmoviliza.',[
  pj('Gota de resina','Ralentiza.',{slow:3},{cd:1,dmg:11,sp:400,r:7,life:1.5}),
  zn('Charco de resina','Atrapa a los enemigos.',{root:.6,slow:2},{cd:7,r:120,life:6,tdmg:6,slow:.7,fx:'root'}),
  sk('Capullo de ámbar','Inmoviliza a un enemigo.',{root:3},{cd:5,cnt:2,r:55,delay:.5,dmg:30,pick:'strong',fx:'bubble'}),
  rn('Lluvia de resina','Resina cae del cielo.',{root:2},{cd:17,dmg:55,cnt:26,over:3.5,r:75,fx:'bubble'})]),
 gema:NEWE('Gema','#5af0c8','#d6fff3','crystal','Cristal + Tierra. Gemas pesadas y potenciadoras.',[
  pj('Gema lanzada','Proyectil pesado.',null,{cd:1.3,dmg:22,sp:330,r:10,life:1.8,kb:100,fx:'rock'}),
  sk('Veta de gemas','Gemas que brotan del suelo.',null,{cd:3.8,cnt:4,r:44,delay:.45,dmg:22,fx:'icicle'}),
  bf('Gema de poder','Una gema que potencia tus ataques.',null,{cd:14,dur:8,mult:1.4}),
  rn('Lluvia de gemas','Cae una lluvia de gemas.',null,{cd:17,dmg:65,cnt:28,over:3.5,r:65,fx:'icicle'})]),
 destino:NEWE('Destino','#c58bff','#fff3d0','eye','Tiempo + Espacio + Vida. Golpes seguros y críticos.',[
  pj('Visión','Un proyectil que nunca falla.',null,{cd:1,dmg:15,sp:520,r:7,life:2}),
  ch('Hilo del destino','Conecta enemigos y comparte daño.',null,{cd:3,dmg:18,jumps:6,range:200}),
  bf('Suerte','Más probabilidad de críticos.',null,{cd:14,dur:9,crit:.4}),
  bf('Premonición','Ves el futuro y esquivas todo unos segundos.',null,{cd:20,dur:6,inv:4,mult:1.5})]),
 demonio:NEWE('Demonio','#9a1a6a','#ff6aa8','flame','Sangre + Infierno. Fuego demoníaco y pactos.',[
  pj('Tridente','Proyectil que quema.',{burn:4},{cd:.95,dmg:13,sp:450,r:8,life:1.5,pierce:1}),
  ar('Llama demoníaca','Fuego rojo en cono.',{burn:4},{cd:3,dmg:26,range:190,ang:90}),
  nv('Pacto menor','Sacrificas vida por daño.',{burn:3},{cd:7,dmg:70,r:200,kb:240,cost:10}),
  sm('Invocación','Invoca un demonio que lucha por ti.',null,{cd:19,dmg:70,ally:'golem',life:14})],{ls:.03})
};
Object.assign(EL,NEW);
/* los que ya existían: fusiones (no básicas) */
const FUSEHINT='Fusiónalo en una partida para poder empezar con él.';
for(const id of Object.keys(EL)){const e=EL[id];if(!e.base&&!e.dyn){const old=e.cond;e.hint=e.hint?e.hint+' También: fusiónalo en una partida.':FUSEHINT;e.cond=s=>(s.fused||[]).includes(id)||(old?old(s):false)}}
/* RECETAS: todos los ingredientes + resultado al final */
const REC=[['agua','tierra','madera'],['agua','viento','hielo'],['agua','rayo','tormenta'],['fuego','tierra','magma'],['tierra','fuego','viento','metal'],['tierra','viento','arena'],
 ['naturaleza','muerte','veneno'],['madera','muerte','hongos'],['luz','oscuridad','eclipse'],['luz','cristal','prisma'],['espacio','tiempo','vacio'],['sangre','muerte','alma'],
 ['vida','naturaleza','bosque'],['espacio','tierra','gravedad'],['viento','rayo','sonido'],['fuego','oscuridad','infierno'],['rayo','oscuridad','caos'],['oscuridad','vida','sueno'],
 ['agua','oscuridad','tinta'],['luz','espacio','estrella'],['fuego','agua','vapor'],['fuego','rayo','plasma'],['fuego','muerte','ceniza'],['metal','agua','oxido'],['metal','rayo','magnetismo'],
 ['vapor','oscuridad','niebla'],['agua','luz','luna'],['luz','vida','sagrado'],['muerte','vida','necromancia'],['madera','tiempo','ambar'],['cristal','tierra','gema'],
 ['tiempo','espacio','vida','destino'],['sangre','infierno','demonio']];
const recOf=r=>r.slice(0,-1),recRes=r=>r[r.length-1];
const baseIds=()=>Object.keys(EL).filter(id=>EL[id].base);
const getAtk=(id,idx)=>EL[id].atk[idx];

/* ===== CAPA 8: EVOLUCIONES (Forma II y III de los 14 elementos básicos) ===== */
const FM=(n,c,c2,txt,atk,ls)=>({n,c,c2,txt,atk,ls:ls||0});
const FORMS={
 fuego:[
  FM('Fuego azul','#3a8cff','#bfe8ff','Llama azul, mucho más caliente.',[
   pj('Dardo azul','Perfora a 3 enemigos y quema fuerte.',{burn:5},{cd:.8,dmg:22,sp:480,r:7,life:1.5,pierce:3}),
   zn('Látigo azul','Llamas azules delante de ti que arden en el suelo.',{burn:4},{cd:6,at:'ahead',r:120,life:4,tick:.35,tdmg:20,fx:'ember'}),
   nv('Corona azul','Gran anillo de fuego azul que se expande.',{burn:5},{cd:6.5,dmg:75,r:240,kb:260}),
   sw('Fénix azul','Un fénix azul cruza la pantalla y deja un rastro ardiente.',{burn:6},{cd:15,dmg:140,sp:560,r:65,life:2.4,trail:{r:50,life:3.5,tick:.5,tdmg:16,st:{burn:3}}})]),
  FM('Fuego negro','#2a1538','#c04cff','Fuego negro que no se apaga.',[
   pj('Flecha negra','La quemadura casi no se apaga.',{burn:12},{cd:.7,dmg:34,sp:560,r:7,life:1.5,pierce:4}),
   ch('Cadenas de fuego negro','Atan a varios enemigos y propagan la quemadura.',{burn:8},{cd:2.8,dmg:44,jumps:7,range:220}),
   sk('Pilares negros','Columnas que caen y arden mucho tiempo.',{burn:9},{cd:5,cnt:5,r:60,delay:.6,dmg:75,fx:'lava'}),
   rn('Ragnarök','Un mar de fuego negro cubre la pantalla.',{burn:10},{cd:15,dmg:140,cnt:34,over:3.5,r:90,fx:'lava'})])],
 agua:[
  FM('Marea','#2f6bff','#a8d4ff','Agua con fuerza de corriente.',[
   pj('Chorro a presión','Empuja y atraviesa a varios.',{wet:4},{cd:.7,dmg:18,sp:620,r:8,life:1.2,kb:220,pierce:4}),
   sk('Burbuja gigante','Atrapa a varios enemigos a la vez.',{wet:5,stun:2},{cd:3.6,cnt:4,r:55,delay:.25,dmg:30,fx:'bubble'}),
   zn('Muro de agua','Barrera que empuja sin parar a quien la toca.',{wet:2},{cd:7.5,at:'ahead',r:110,life:5,tick:.3,tdmg:12,push:240,fx:'rain'}),
   pj('Maremoto','Tres olas gigantes cruzan la pantalla.',{wet:6},{cd:15,dmg:150,sp:420,r:90,life:3,pierce:99,kb:380,shape:'wave',cnt:3,spread:.38})]),
  FM('Tsunami','#1a3fd0','#7fd0ff','Un océano entero a tu servicio.',[
   sk('Géiser','Chorros que brotan bajo los enemigos.',{wet:4},{cd:2.8,cnt:5,r:50,delay:.45,dmg:48,kb:300,fx:'geyser'}),
   zn('Vórtice','Remolino que absorbe y ahoga.',{wet:3},{cd:7,at:'dense',r:150,life:5,tick:.3,tdmg:26,pull:300,fx:'cyclone'}),
   pj('Ola colosal','Una ola gigante cruza el mapa.',{wet:5},{cd:7,dmg:90,sp:380,r:110,life:3.4,pierce:99,kb:420,shape:'wave'}),
   zn('Ira del océano','El mapa se inunda: ralentiza y daña a todos.',{wet:2},{cd:15,at:'player',attach:true,r:520,life:7,tick:.4,tdmg:40,slow:.55,fx:'rain'})])],
 tierra:[
  FM('Roca','#9c6b3f','#e6c9a0','Piedra viva, dura y pesada.',[
   pj('Peñasco','Roca enorme y pesada.',null,{cd:1.2,dmg:42,sp:300,r:13,life:2.2,kb:160,fx:'rock'}),
   sk('Lanzas de piedra','Pinchos de piedra bajo los enemigos.',null,{cd:3,cnt:6,r:48,delay:.5,dmg:38,fx:'spike'}),
   pj('Alud','Rocas que ruedan y aplastan en línea.',{stun:.5},{cd:6.5,dmg:60,sp:260,r:26,life:3,pierce:99,cnt:3,spread:.3,kb:200,fx:'rock'}),
   sm('Coloso de roca','Un gólem mayor que aplasta a todos.',null,{cd:15,dmg:110,ally:'golem',life:16})]),
  FM('Terremoto','#7a4a28','#d9b27c','La tierra tiembla bajo tus pies.',[
   nv('Sismo','Onda que aturde en área.',{stun:1.2},{cd:3.2,dmg:48,r:150,kb:200}),
   bm('Fisura','Grieta larga que daña a todo lo que cruza.',{stun:.8},{cd:4,dmg:75,len:420,w:50}),
   sk('Montaña','Surge una montaña bajo los enemigos fuertes.',{stun:1.5},{cd:7,cnt:3,r:95,delay:.8,dmg:130,kb:300,pick:'strong',fx:'spike'}),
   rn('Cataclismo','La tierra se parte por todo el mapa.',{stun:1},{cd:15,dmg:150,cnt:30,over:3,r:100,fx:'crack'})])],
 viento:[
  FM('Ráfaga','#5fe0b0','#f0fff8','Aire afilado como cuchillas.',[
   pj('Corte doble','Dos cuchillas de aire que atraviesan.',null,{cd:.75,dmg:20,sp:560,r:8,life:1.3,pierce:4,cnt:2,spread:.2,fx:'blade'}),
   pj('Lluvia de cuchillas','Ráfaga de cuchillas en abanico.',null,{cd:3,dmg:16,sp:520,r:7,life:1.2,pierce:2,cnt:7,spread:.22,fx:'blade'}),
   zn('Muro de viento','Barrera de viento que empuja a los enemigos.',null,{cd:7,at:'ahead',r:100,life:5,tick:.3,tdmg:10,push:260,fx:'cyclone'}),
   zn('Huracán','Viento gigante que arrastra y daña.',null,{cd:15,at:'player',attach:true,r:420,life:7,tick:.3,tdmg:34,pull:220,fx:'cyclone'})]),
  FM('Tornado','#2fc79a','#e0fff4','Un cielo hecho de tornados.',[
   ar('Guadaña de viento','Arco enorme que corta todo.',null,{cd:2.6,dmg:50,range:260,ang:200,kb:200}),
   zn('Tornados menores','Tornados que persiguen a los enemigos.',null,{cd:6,at:'dense',r:90,life:6,tick:.3,tdmg:22,pull:150,chase:true,fx:'cyclone'}),
   zn('Tornado gigante','Arrasa una zona enorme.',null,{cd:8,at:'dense',r:200,life:6,tick:.25,tdmg:30,pull:280,chase:true,fx:'cyclone'}),
   rn('Furia del cielo','Decenas de cuchillas y tornados por toda la pantalla.',null,{cd:15,dmg:120,cnt:36,over:3.5,r:70,fx:'bolt'})])],
 rayo:[
  FM('Relámpago','#ffd21f','#fff7b0','Rayos que se ramifican.',[
   ch('Rayo ramificado','Se divide y salta entre varios enemigos.',{stun:.3},{cd:.8,dmg:24,jumps:3,range:200}),
   ch('Cadena de relámpagos','Salta entre 10 enemigos.',null,{cd:3,dmg:30,jumps:10,range:220}),
   sk('Jaula eléctrica','Electrocuta y aturde a un grupo.',{stun:2},{cd:6.5,cnt:6,r:60,delay:.3,dmg:40,fx:'bolt'}),
   rn('Trueno divino','Rayos masivos en una gran zona.',{stun:.8},{cd:15,dmg:110,cnt:34,over:3,r:75,fx:'bolt'})]),
  FM('Rayo divino','#fff29a','#ffffff','La ira de los cielos.',[
   pj('Lanza de trueno','Perfora a todos los enemigos.',{stun:.4},{cd:.7,dmg:40,sp:700,r:9,life:1.3,pierce:99,fx:'lance'}),
   ch('Cadena infinita','El rayo no pierde fuerza al saltar.',null,{cd:2.8,dmg:50,jumps:16,range:260}),
   sk('Castigo celestial','Cae un rayo gigante sobre el enemigo más fuerte.',{stun:2},{cd:6,cnt:1,r:120,delay:.7,dmg:260,pick:'strong',fx:'bolt'}),
   rn('Cólera del cielo','Cientos de rayos sin parar durante varios segundos.',{stun:.6},{cd:15,dmg:100,cnt:90,over:6,r:60,fx:'bolt'})])],
 sangre:[
  FM('Sangre ardiente','#e0361f','#ffb347','Sangre que arde y roba vida.',[
   pj('Dardo ardiente','Quema y roba vida.',{burn:4},{cd:.75,dmg:20,sp:560,r:7,life:1.2}),
   ar('Zarpazos voraces','Zarpazos que queman y roban vida.',{burn:2},{cd:2.2,dmg:38,range:160,ang:130}),
   zn('Hemorragia','Daño por segundo en un área.',{weak:2},{cd:6,at:'dense',r:140,life:5,tick:.35,tdmg:26,fx:'cloud'}),
   bf('Furia de sangre','Daño x2 y robo de vida durante unos segundos.',null,{cd:15,dur:9,mult:2.2,ls:.2})],.08),
  FM('Marea carmesí','#9b0f2a','#ff5a6a','Un mar de sangre te obedece.',[
   pj('Lanza carmesí','Lanza que perfora y roba vida.',null,{cd:.65,dmg:36,sp:640,r:7,life:1.3,pierce:3}),
   bm('Látigo de sangre','Golpea en línea y debilita.',{weak:3},{cd:3,dmg:70,len:360,w:38}),
   zn('Océano rojo','Zona a tu alrededor que daña a los enemigos.',{weak:3},{cd:7,at:'player',attach:true,r:260,life:7,tick:.35,tdmg:34,fx:'cloud'}),
   bf('Rey de sangre','Invulnerable unos segundos, daño x3 y robo de vida.',null,{cd:16,dur:8,mult:3,ls:.25,inv:4})],.12)],
 oscuridad:[
  FM('Sombra','#3d2466','#a78bff','Sombras que atraviesan.',[
   pj('Dardo de sombra','Atraviesa y debilita.',{weak:4},{cd:.8,dmg:21,sp:520,r:8,life:1.5,pierce:3}),
   ar('Garras de sombra','Zarpazos de largo alcance.',{weak:3},{cd:2.4,dmg:40,range:210,ang:90}),
   bf('Manto de sombras','Más daño y esquiva golpes unos segundos.',null,{cd:12,dur:7,mult:1.4,arm:2,inv:1.2}),
   sm('Legión de sombras','Sombras aliadas atacan a todos.',null,{cd:15,dmg:60,ally:'turret',life:14})]),
  FM('Abismo','#1d0f3a','#8a5cff','El vacío te responde.',[
   pj('Lanza del abismo','Perfora y debilita.',{weak:4},{cd:.7,dmg:38,sp:600,r:8,life:1.4,pierce:99}),
   zn('Boca del abismo','Un agujero que devora a los enemigos.',{weak:3},{cd:6.5,at:'dense',r:140,life:5,tick:.3,tdmg:34,pull:320}),
   bm('Grieta abisal','Un tajo oscuro cruza la pantalla.',{weak:4},{cd:5,dmg:110,len:700,w:60}),
   zn('Devorador de mundos','Un agujero gigante engulle a casi todos.',{weak:4},{cd:15,at:'dense',r:330,life:6,tick:.25,tdmg:55,pull:420})])],
 luz:[
  FM('Destello','#ffe96a','#ffffff','Luz que ciega y purifica.',[
   pj('Haz doble','Dos rayos de luz que perforan.',null,{cd:.8,dmg:20,sp:640,r:6,life:1.1,pierce:5,cnt:2,spread:.14,fx:'lance'}),
   nv('Estallido de luz','Aturde y ciega en área.',{stun:1.4,blind:2},{cd:5,dmg:50,r:200,kb:120}),
   rn('Lluvia de luz','Haces que caen del cielo.',null,{cd:6,dmg:45,cnt:10,over:1.5,r:55,fx:'bolt'}),
   hl('Alba','Una onda de luz barre la pantalla y te cura.',null,{cd:15,pct:.35,dmg:130,r:420,kb:200})]),
  FM('Sol','#ffd24a','#fffbe0','El poder de una estrella.',[
   pj('Rayo solar','Perfora y quema.',{burn:5},{cd:.65,dmg:38,sp:700,r:8,life:1.2,pierce:99,fx:'lance'}),
   bm('Llamarada solar','Explosión de luz y fuego en línea.',{burn:5},{cd:3.2,dmg:75,len:420,w:60}),
   ob('Corona solar','Esferas de luz que giran y queman.',{burn:3},{cd:7,cnt:5,rad:100,life:6,dmg:28,tick:.35,kb:80}),
   zn('Amanecer del Sol','Un sol cae sobre el mapa y calcina.',{burn:6},{cd:15,at:'dense',r:380,life:5,tick:.25,tdmg:60,fx:'sunfire'})])],
 espacio:[
  FM('Portal','#6a7bff','#d2d8ff','Portales y grietas del espacio.',[
   pj('Proyectil gemelo','Dos proyectiles que atraviesan.',null,{cd:.8,dmg:20,sp:500,r:8,life:1.6,cnt:2,spread:.3,pierce:2}),
   zn('Portales entrelazados','Los enemigos que los cruzan salen heridos.',{slow:1.5},{cd:6,at:'dense',r:110,life:5,tick:.35,tdmg:24,pull:140}),
   bm('Rasgadura','Una grieta que corta en línea.',{stun:.6},{cd:4,dmg:68,len:420,w:46}),
   bk('Inversión espacial','Te teletransportas y dañas donde sales y donde entras.',null,{cd:15,dmg:140,r:260,dist:300})]),
  FM('Dimensión','#4a55e0','#b9c0ff','Varias dimensiones atacan a la vez.',[
   pj('Disparo dimensional','Proyectiles desde varias direcciones.',null,{cd:.7,dmg:34,sp:520,r:8,life:1.6,cnt:5,spread:.5,pierce:3}),
   bk('Salto en cadena','Teletransporte que daña al salir y al llegar.',null,{cd:3.5,dmg:70,r:110,dist:240}),
   zn('Zona de duplicación','Zona donde los enemigos reciben daño constante.',{slow:1},{cd:7,at:'dense',r:170,life:6,tick:.25,tdmg:38}),
   ob('Multiverso','Copias tuyas de otras dimensiones giran y atacan.',null,{cd:15,cnt:8,rad:130,life:9,dmg:50,tick:.3,kb:120})])],
 tiempo:[
  FM('Ralentización','#e0b83a','#fff4c4','El tiempo se arrastra.',[
   pj('Pulso lento','Ralentiza mucho al enemigo.',{slow:5},{cd:.85,dmg:20,sp:480,r:9,life:1.5,pierce:2}),
   pj('Eco doble','Dispara dos veces seguidas.',{slow:3},{cd:2.6,dmg:30,sp:520,r:8,life:1.4,cnt:2,spread:.08,pierce:3}),
   zn('Bucle temporal','Zona donde los enemigos casi no se mueven.',{slow:3},{cd:7,at:'dense',r:160,life:5,tick:.4,tdmg:20,slow:.8,fx:'cloud'}),
   fa('Parada breve','Congela a los enemigos cercanos y luego los rompe.',null,{cd:15,dmg:100,dur:3,r:520})]),
  FM('Detener el tiempo','#c79a28','#ffe9a0','Tú decides cuándo corre el tiempo.',[
   bf('Aceleración','Tus ataques pegan más fuerte unos segundos.',null,{cd:6,dur:5,mult:1.3}),
   bf('Paradoja','Recibes mucho menos daño unos segundos.',null,{cd:10,dur:6,arm:4,inv:.8}),
   sk('Fractura temporal','El enemigo más fuerte cae dos veces.',{stun:1.5},{cd:5,cnt:3,r:70,delay:.5,dmg:90,pick:'strong'}),
   fa('Eternidad','El tiempo se detiene durante 8 segundos.',null,{cd:15,dmg:200,dur:8,r:900})])],
 cristal:[
  FM('Esquirlas','#7fa0ff','#e8eeff','Cristal afilado.',[
   pj('Cristal afilado','Perfora a varios enemigos.',null,{cd:.75,dmg:22,sp:560,r:7,life:1.6,pierce:5,fx:'lance'}),
   zn('Muro de cristal','Un muro que bloquea y daña al caer.',{slow:1},{cd:7,at:'ahead',r:100,life:5,tick:.3,tdmg:12,solid:true,dmg:34,fx:'wall'}),
   rn('Granizo de cristal','Lluvia de cristales en área.',null,{cd:6,dmg:48,cnt:14,over:2,r:60,fx:'icicle'}),
   bf('Gran espejo','Gran defensa y daño extra unos segundos.',null,{cd:15,dur:6,mult:1.3,arm:5,inv:1.5})]),
  FM('Cristal eterno','#5a7cf0','#ffffff','Cristal puro, casi indestructible.',[
   pj('Lanza de cristal puro','Atraviesa todo.',null,{cd:.65,dmg:40,sp:720,r:8,life:1.4,pierce:99,fx:'lance'}),
   sk('Bosque de cristal','Cristales que brotan y cortan.',{slow:2},{cd:4,cnt:8,r:55,delay:.45,dmg:62,fx:'icicle'}),
   bf('Escudo eterno','Casi no recibes daño durante unos segundos.',null,{cd:12,dur:6,arm:8,inv:3}),
   zn('Catedral de cristal','Una catedral de cristal te rodea y ataca a los de fuera.',{stun:.6},{cd:15,at:'player',attach:true,r:320,life:8,tick:.3,tdmg:55,fx:'icewall'})])],
 naturaleza:[
  FM('Espinas','#4a9a2e','#cdf0a0','Espinas, zarzas y bestias.',[
   pj('Dardo de espina','Veneno suave y sangrado.',{poison:4},{cd:.8,dmg:18,sp:520,r:6,life:1.3,pierce:2,fx:'lance'}),
   zn('Zarzal','Campo de zarzas que ralentiza y envenena.',{poison:2},{cd:6,at:'dense',r:150,life:6,tick:.4,tdmg:22,slow:.4}),
   sm('Manada','Criaturas aliadas que atacan.',null,{cd:12,dmg:60,ally:'turret',life:14}),
   sw('Estampida','Una manada enorme cruza la pantalla.',{poison:5},{cd:15,dmg:140,sp:540,r:70,life:2.4})]),
  FM('Selva viva','#2e7a1e','#b6e47c','La selva entera respira contigo.',[
   nv('Flor carnívora','Devora a los enemigos cercanos.',{poison:5},{cd:3.2,dmg:60,r:130,kb:0}),
   zn('Lianas voraces','Atrapan y envenenan a los enemigos.',{root:2,poison:3},{cd:6,at:'dense',r:150,life:5,tick:.4,tdmg:26,slow:.6}),
   sm('Titán de la selva','Una bestia gigante aliada.',null,{cd:12,dmg:140,ally:'golem',life:18}),
   rn('Madre naturaleza','La pantalla se llena de vida salvaje que ataca.',{poison:5,root:1.5},{cd:15,dmg:130,cnt:32,over:4,r:80,fx:'tree'})])],
 vida:[
  FM('Regeneración','#ff6a9a','#ffd9e6','Vida que cura al dañar.',[
   ob('Orbes sanadores','Dos orbes que dañan y te curan un poco.',null,{cd:5,cnt:2,rad:70,life:4.5,dmg:20,tick:.4}),
   hl('Aura regeneradora','Curas y dañas a los de alrededor.',null,{cd:6,pct:.12,dmg:30,r:150,kb:80}),
   bf('Capullo','Invulnerable unos segundos.',null,{cd:12,dur:4,inv:3.5,arm:3}),
   hl('Ola vital','Una onda cura mucho y daña a todos.',null,{cd:15,pct:.4,dmg:140,r:450,kb:200})],.06),
  FM('Resurrección','#ff4f88','#ffffff','La vida siempre vuelve.',[
   pj('Rayo de vida','Daña y cura.',null,{cd:.65,dmg:40,sp:700,r:7,life:1.2,pierce:5}),
   hl('Fuente de vida','Curas y dañas en un área enorme.',null,{cd:6,pct:.2,dmg:60,r:260,kb:120}),
   bf('Savia de vida','Más daño y robo de vida durante un buen rato.',null,{cd:12,dur:8,mult:1.3,ls:.12}),
   hl('Resurrección total','Curas casi toda tu vida y una onda daña a todos.',null,{cd:15,pct:.8,dmg:220,r:520,kb:260})],.1)],
 muerte:[
  FM('Maldición','#8a9a88','#e6f2dc','Maldiciones que se contagian.',[
   pj('Calaveras gemelas','Dos calaveras que debilitan.',{weak:3},{cd:.9,dmg:20,sp:380,r:9,life:2.2,cnt:2,spread:.35}),
   sk('Manos del inframundo','Varias manos agarran a la vez.',{root:2},{cd:4,cnt:6,r:45,delay:.5,dmg:36,fx:'root'}),
   zn('Plaga de muerte','Maldición que daña y debilita.',{weak:4,poison:3},{cd:7,at:'dense',r:150,life:6,tick:.4,tdmg:22,fx:'cloud'}),
   sm('Danza macabra','Esqueletos aliados atacan.',null,{cd:15,dmg:80,ally:'turret',life:15})]),
  FM('Segador','#5c6c5a','#d7ffd0','La muerte viene a cosechar.',[
   ar('Hoz','Arco enorme que castiga fuerte.',{weak:3},{cd:2.2,dmg:62,range:230,ang:170}),
   bf('Cosecha','Más daño y robo de vida un rato.',null,{cd:10,dur:7,mult:1.4,ls:.15}),
   sk('Juicio final','Marca y golpea a los enemigos más fuertes.',{weak:4},{cd:6,cnt:8,r:60,delay:.7,dmg:100,pick:'strong'}),
   rn('Muerte absoluta','La muerte cae sobre toda la pantalla.',{weak:5},{cd:15,dmg:200,cnt:40,over:3.5,r:80,fx:'bolt'})])]
};
for(const id in FORMS){const e=EL[id];if(!e)continue;e.f1={n:e.n,c:e.c,c2:e.c2,txt:e.txt,atk:e.atk,ls:e.ls||0};
 e.forms=FORMS[id].map(f=>({n:f.n,c:f.c,c2:f.c2,txt:f.txt,ls:f.ls,atk:f.atk.slice(0,3).concat([Object.assign({cd:15},f.atk[3])])}))}
function setForm(id,f){const e=EL[id];if(!e||!e.f1)return;const s=f<=1?e.f1:e.forms[f-2];e.n=s.n;e.c=s.c;e.c2=s.c2;e.txt=s.txt;e.atk=s.atk;e.ls=s.ls}
function resetForms(){for(const id of Object.keys(EL))if(EL[id].f1)setForm(id,1)}
const FORM_MULT=[1,2.2,4.5],EVO_BASE=3600;
const xpTab=pe=>NEXT_XP.concat([EVO_BASE]).map(v=>Math.round(v*FORM_MULT[(pe.form||1)-1]));
const canEvo=pe=>!!(EL[pe.id]&&EL[pe.id].forms&&(pe.form||1)<3&&pe.lvl>=MAXLVL);

/* ===== CAPA 11: 22 elementos nuevos (fusiones de parejas básicas sin receta) ===== */


const BOSSES=[
 {id:'coloso',n:'Coloso de Obsidiana',drop:'rayo',hp:4600,r:46,c:'#2b2433',c2:'#ff5a1f',weak:{agua:1.6,hielo:1.4,tormenta:1.3},res:{fuego:.5,magma:.3,tierra:.8}},
 {id:'reina',n:'Reina de Escarcha',drop:'hielo',hp:4000,r:40,c:'#b8d8ee',c2:'#6ad0ff',weak:{fuego:1.6,magma:1.6,vapor:1.3},res:{agua:.6,hielo:.2,viento:.8}},
 {id:'arbol',n:'Árbol Marchito',drop:'madera',hp:4400,r:48,c:'#3a2c1c',c2:'#7bd150',weak:{fuego:1.7,magma:1.5,rayo:1.3},res:{agua:.7,madera:.2,tierra:.8}},
 {id:'rey',n:'Rey Esqueleto',drop:'arena',hp:4800,r:46,c:'#e8e2cf',c2:'#c9a24a',weak:{tierra:1.5,agua:1.3,vapor:1.3},res:{hielo:.6,rayo:.8,viento:.8}},
 {id:'hidra',n:'Hidra de la Marea',drop:'tormenta',hp:5200,r:50,c:'#2f7a9a',c2:'#6ad0ff',weak:{rayo:1.6,viento:1.3,hielo:1.2},res:{agua:.3,vapor:.6,tormenta:.4}}
];
const FINALB={id:'eterno',n:'Devorador Eterno',drop:null,hp:1e9,r:56,c:'#120a1c',c2:'#ff3df0',weak:{},res:{},immortal:true};
const PASIVAS=[
 {id:'vida',n:'Corazón de ceniza',d:'+20 de vida máxima y curas 20.',max:5,seed:3},
 {id:'vel',n:'Pies de viento',d:'Te mueves un 8% más rápido.',max:5,seed:7},
 {id:'iman',n:'Imán de almas',d:'Recoges experiencia desde un 25% más lejos.',max:5,seed:11},
 {id:'poder',n:'Poder arcano',d:'Todo tu daño sube un 10%.',max:5,seed:19},
 {id:'conc',n:'Concentración',d:'Tus ataques se recargan un 7% más rápido.',max:5,seed:23},
 {id:'area',n:'Sigilo expansivo',d:'Las áreas de tus ataques crecen un 10%.',max:5,seed:29},
 {id:'regen',n:'Sangre lenta',d:'Recuperas 0,6 de vida por segundo.',max:5,seed:31},
 {id:'armor',n:'Piel de piedra',d:'Recibes 1 punto menos de daño por golpe.',max:4,seed:37},
 {id:'sabio',n:'Sabiduría antigua',d:'Ganas un 12% más de experiencia.',max:5,seed:41},
 {id:'eco',n:'Eco arcano',d:'Tus proyectiles, rayos y golpes múltiples suman +1.',max:2,seed:43}
];
const ETYPES={
 esqueleto:{hp:18,sp:62,r:11,dmg:7,xp:1,col:'#e8e2cf',sc:2.4},
 murcielago:{hp:11,sp:100,r:9,dmg:5,xp:1,col:'#7a3a90',sc:2.4,wave:1},
 zombi:{hp:60,sp:40,r:13,dmg:11,xp:3,col:'#6f9a5a',sc:2.6},
 babosa:{hp:30,sp:54,r:11,dmg:8,xp:2,col:'#5fc95a',sc:2.4},
 fantasma:{hp:22,sp:78,r:10,dmg:8,xp:2,col:'#aee9e0',sc:2.5,wave:1,ghost:1},
 ogro:{hp:140,sp:40,r:17,dmg:18,xp:6,col:'#7a8a4a',sc:2.6}
};
const MINIS=[
 {id:'capitan',n:'Capitán Hueso',type:'esqueleto',sc:3.4,hp:1400,r:30,dmg:20,sp:70,ai:'dash',add:{type:'esqueleto',n:3}},
 {id:'abom',n:'Abominación',type:'zombi',sc:3.4,hp:2100,r:36,dmg:24,sp:42,ai:'summon',sum:'zombi'},
 {id:'machaca',n:'Machacahuesos',type:'ogro',sc:3.2,hp:2500,r:38,dmg:28,sp:46,ai:'stomp'},
 {id:'vampiro',n:'Vampiro Alfa',type:'murcielago',sc:3.4,hp:1600,r:28,dmg:18,sp:120,ai:'dash',add:{type:'murcielago',n:4}},
 {id:'reina',n:'Reina Babosa',type:'babosa',sc:3.4,hp:1800,r:32,dmg:20,sp:50,ai:'summon',sum:'babosa'},
 {id:'espectro',n:'Espectro Dorado',type:'fantasma',sc:3.4,hp:1500,r:26,dmg:18,sp:95,ai:'dash',add:{type:'fantasma',n:3}}
];
const DANGER_NAMES=['Calma','Inquietud','Peligro','Amenaza','Pesadilla','Horror','Infierno','Apocalipsis'];
const DANGER_COLS=['#6fe0a0','#c9e06f','#ffd24a','#ff9a3d','#ff6a3d','#ff4a5a','#c77bff','#ffffff'];

