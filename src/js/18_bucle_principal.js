/* =====================================================================
   19. BUCLE PRINCIPAL
   ===================================================================== */
let last=performance.now();
function frame(ts){requestAnimationFrame(frame);let dt=(ts-last)/1000;last=ts;if(!(dt>0))dt=.016;dt=Math.min(dt,.05);T+=dt;
 try{if(scene==='play')updateGame(dt);else if(!G||['menu','select','grim','opt','shop'].includes(scene))updateMenuBg(dt);render()}
 catch(err){console.error(err)}}
/* ===== IDIOMAS (es / en) ===== */
const EN_RAW=`Jugar|Play
Elementos|Elements
Altar de Esencia|Essence Altar
Opciones|Options
Clasificación|Leaderboard
Cómo se juega|How to play
Un juego de|A game by
y|and
Instagram: @Mortiva86|Instagram: @Mortiva86
DASH (Q)|DASH (Q)
Multijugador|Multiplayer
Próximamente|Coming soon
Grimorio de los Elementos|Grimoire of the Elements
Grimorio de elementos|Elemental Grimoire
Volver|Back
Volumen|Volume
Partículas y brillos|Particles and glow
Números de daño|Damage numbers
Desbloquear todo (modo prueba)|Unlock everything (test mode)
Copia de seguridad|Backup
Crear código|Create code
Cargar|Load
Borrar progreso|Erase progress
Borrar|Erase
Idioma|Language
Calidad alta|High quality
Calidad baja|Low quality
Comenzar|Start
Continuar|Resume
Pausa|Pause
Pausa (P)|Pause (P)
Menú|Menu
Mapa|Map
Modo|Mode
Personaje|Character
Elemento inicial|Starting element
Prepara tu partida|Get ready
Recompensas|Rewards
Reliquias|Relics
Relanzar|Reroll
Jugar de nuevo|Play again
Abandonar partida|Quit run
Daño por elemento|Damage per element
Subes de nivel|Level up
Pulsa 1, 2 o 3 para elegir|Press 1, 2 or 3 to choose
Fragmento (F)|Fragment (F)
Guardar para después|Save for later
Victoria|Victory
Has caído|You have fallen
Fin del Infinito|End of Infinite
Tiempo|Time
Bajas|Kills
Nivel|Level
Daño total|Total damage
Daño al jefe|Boss damage
Básico|Basic
Fusión|Fusion
Bloqueado|Locked
Máximo|Maxed
Aún no hay partidas en este modo.|No runs in this mode yet.
Clásico|Classic
Infinito|Infinite
Horda|Horde
Duelo|Duel
Duelo de jefes|Boss rush
Clásico: gana quien más daño haga al Devorador Eterno (minuto 30).|Classic: the highest damage to the Eternal Devourer (minute 30) wins.
Se guardan tus 10 mejores partidas de cada modo.|Your 10 best runs of each mode are saved.
El boss está cerca…|The boss is near…
Sin llegar al jefe|Boss not reached
de daño al jefe|damage to the boss
FUSIÓN POSIBLE · pulsa F|FUSION POSSIBLE · press F
FRAGMENTO DE FUSIÓN · pulsa F|FUSION FRAGMENT · press F
CORAZÓN SUPREMO · pulsa F|SUPREME HEART · press F
5 FRAGMENTOS: ¡puedes ganar un slot extra! (F)|5 FRAGMENTS: you can gain an extra slot! (F)
Necesitas 2 elementos para fusionar|You need 2 elements to fuse
Slot de elemento extra|Extra element slot
5 fragmentos|5 fragments
Gasta 5 fragmentos para llevar un 5º elemento a la vez.|Spend 5 fragments to carry a 5th element at once.
¡Slot de elemento extra! Ahora llevas hasta 5|Extra element slot! You can now carry up to 5
Un nuevo elemento despierta: elige uno|A new element awakens: choose one
Elige una reliquia|Choose a relic
Corazón supremo: elige la fusión suprema|Supreme Heart: choose the supreme fusion
Fragmento de fusión: elige una fusión|Fusion Fragment: choose a fusion
Nuevo elemento|New element
Fusión suprema|Supreme fusion
Reliquia|Relic
Mejora pasiva|Passive upgrade
Ofrenda|Offering
Cáliz de sangre|Blood chalice
Recuperas la mitad de tu vida.|You recover half your life.
¡EVOLUCIÓN!|EVOLUTION!
★ LEGENDARIO ★|★ LEGENDARY ★
Fusión descubierta|Fusion discovered
Con tus elementos actuales no hay ninguna fusión posible.|No fusion is possible with your current elements.
No puedes fusionar dentro de una grieta.|You can't fuse inside a rift.
Guarda el objeto: úsalo (F) cuando tengas los elementos de una receta.|Keep the item: use it (F) when you have the elements of a recipe.
¡Obtienes un Fragmento de fusión!|You got a Fusion Fragment!
¡Se ha abierto una grieta! Entra para luchar contra un jefe (70 s)|A rift has opened! Enter it to fight a boss (70 s)
La grieta se ha cerrado…|The rift has closed…
La grieta te expulsa… sin recompensa.|The rift expels you… no reward.
¡El jefe se enfurece!|The boss is enraged!
¡Imán!|Magnet!
¡Imán! Toda la experiencia vuela hacia ti.|Magnet! All the experience flies to you.
¡Chuleta! Recuperas vida.|Steak! You recover life.
¡Potenciador!|Power-up!
¡Potenciador! +50% de daño durante 15 s.|Power-up! +50% damage for 15 s.
¡Astillado!|Shattered!
¡Conductor!|Conductor!
¡Congelado!|Frozen!
¡Crítico!|Critical!
¡Deshielo!|Thaw!
¡Vapor!|Steam!
¡Incendio!|Blaze!
¡La Pluma de Fénix te revive!|The Phoenix Feather revives you!
¡Una oleada se acerca!|A wave is coming!
Un élite se aproxima…|An elite approaches…
Prepárate… llega otro jefe.|Get ready… another boss is coming.
¡VICTORIA! Sigue jugando o termina desde Pausa.|VICTORY! Keep playing or finish from Pause.
¡Nº 1 de la clasificación!|#1 on the leaderboard!
¡Récord de bajas!|Kills record!
¡Récord de nivel!|Level record!
¡Récord de tiempo!|Time record!
El miniboss deja una reliquia: ¡elige una!|The miniboss drops a relic: choose one!
Muévete con WASD o las flechas. Tus ataques son automáticos.|Move with WASD or the arrow keys. Your attacks are automatic.
Las sombras te han alcanzado.|The shadows have caught you.
Has derrotado a los tres jefes.|You defeated all three bosses.
Guardado solo en este navegador (sin cuenta no hay nube). Usa «Crear código» como copia.|Saved only in this browser (no account, no cloud). Use “Create code” as a backup.
☁ Progreso guardado en tu cuenta y en este navegador.|☁ Progress saved to your account and this browser.
Conectando con tu cuenta…|Connecting to your account…
Ese código no es válido.|That code is not valid.
Código creado: selecciónalo y cópialo.|Code created: select it and copy it.
Código creado y copiado. Guárdalo en un sitio seguro.|Code created and copied. Keep it somewhere safe.
Progreso cargado. Se ha unido con el que ya tenías.|Progress loaded. It was merged with what you already had.
Fragmento|Fragment
Abisal|Abyssal
Astral|Astral
Ancestral|Ancestral
Letal|Lethal
Celestial|Celestial
Primordial|Primordial
Infernal|Infernal
Cósmico|Cosmic
Sagrado|Holy
Salvaje|Wild
Prohibido|Forbidden
Eterno|Eternal
Mítico|Mythic
Arcano|Arcane
Supremo|Supreme
Fantasma|Ghost
Dorado|Golden
Olvidado|Forgotten
Radiante|Radiant
Sombrío|Gloomy
Sol ardiente|Blazing Sun
Cometa|Comet
Ascua eterna|Eternal Ember
Incendio forestal|Wildfire
Océano cósmico|Cosmic Ocean
Marea eterna|Eternal Tide
Cuarzo líquido|Liquid Quartz
Selva húmeda|Wet Jungle
Arcilla roja|Red Clay
Caverna|Cavern
Fósil|Fossil
Gólem vivo|Living Golem
Osario|Ossuary
Brisa sangrienta|Bloody Breeze
Vendaval umbrío|Shadow Gale
Viento solar|Solar Wind
Torbellino temporal|Time Whirlwind
Ventisca de cristal|Crystal Blizzard
Aliento vital|Vital Breath
Susurro mortal|Deadly Whisper
Rayo temporal|Time Bolt
Cuarzo eléctrico|Electric Quartz
Árbol del trueno|Thunder Tree
Galvanismo|Galvanism
Reanimación|Reanimation
Sacrificio|Sacrifice
Luna de sangre|Blood Moon
Linaje|Lineage
Rubí|Ruby
Savia roja|Red Sap
Transfusión|Transfusion
Agujero negro|Black Hole
Crepúsculo|Twilight
Obsidiana|Obsidian
Bosque sombrío|Gloomy Forest
Amanecer|Dawn
Fotosíntesis|Photosynthesis
Flora cósmica|Cosmic Flora
Nebulosa|Nebula
Agonía estelar|Stellar Agony
Estaciones|Seasons
Coral|Coral
Cristal vital|Vital Crystal
Cristal fúnebre|Funeral Crystal
Máximo nivel|Max level
Calma|Calm
Inquietud|Unease
Peligro|Danger
Amenaza|Threat
Pesadilla|Nightmare
Horror|Horror
Infierno|Hell
Apocalipsis|Apocalypse
Fuego|Fire
Agua|Water
Tierra|Earth
Viento|Wind
Rayo|Lightning
Vapor|Steam
Hielo|Ice
Magma|Magma
Madera|Wood
Arena|Sand
Tormenta|Storm
Plasma|Plasma
Sonido|Sound
Sangre|Blood
Oscuridad|Darkness
Luz|Light
Espacio|Space
Tiempo|Time
Cristal|Crystal
Naturaleza|Nature
Vida|Life
Muerte|Death
Veneno|Poison
Metal|Metal
Gravedad|Gravity
Alma|Soul
Sueño|Sleep
Caos|Chaos
Tinta|Ink
Hongos|Fungi
Estrella|Star
Eclipse|Eclipse
Prisma|Prism
Vacío|Void
Infierno|Inferno
Bosque Ancestral|Ancient Forest
Ceniza|Ash
Óxido|Rust
Magnetismo|Magnetism
Niebla|Fog
Luna|Moon
Sagrado|Holy
Necromancia|Necromancy
Ámbar|Amber
Gema|Gem
Destino|Fate
Demonio|Demon
Llamarada|Blaze
Furia|Fury
Fénix|Phoenix
Vidrio|Glass
Marea roja|Red tide
Manantial|Spring
Pantano|Swamp
Fulgurita|Fulgurite
Raíces|Roots
Aurora|Aurora
Polen|Pollen
Láser|Laser
Frenesí|Frenzy
Púlsar|Pulsar
Cronocristal|Chronocrystal
Vampirismo|Vampirism
Réquiem|Requiem
Cripta|Crypt
Espejo|Mirror
Renacer|Rebirth
Decadencia|Decay
Oro|Gold
Fuego azul|Blue Fire
Fuego negro|Black Fire
Marea|Tide
Roca|Rock
Terremoto|Earthquake
Ráfaga|Gust
Relámpago|Flash
Rayo divino|Divine Lightning
Sangre ardiente|Burning Blood
Marea carmesí|Crimson Tide
Sombra|Shadow
Abismo|Abyss
Destello|Flare
Sol|Sun
Portal|Portal
Dimensión|Dimension
Ralentización|Slowdown
Detener el tiempo|Stop Time
Esquirlas|Shards
Cristal eterno|Eternal Crystal
Espinas|Thorns
Selva viva|Living Jungle
Regeneración|Regeneration
Resurrección|Resurrection
Maldición|Curse
Segador|Reaper
Tornado|Tornado
Mago Errante|Wandering Mage
Guardiana de Piedra|Stone Guardian
Cazador de Tormentas|Storm Hunter
Alquimista|Alchemist
Nigromante|Necromancer
Aprendiz: +10% de experiencia.|Apprentice: +10% experience.
Piel de roca: +30 de vida, +1 de armadura y -8% de velocidad.|Rock skin: +30 life, +1 armor and -8% speed.
Veloz y eléctrico: +12% de velocidad y +15% de daño de Rayo, Tormenta y Viento.|Fast and electric: +12% speed and +15% Lightning, Storm and Wind damage.
Maestro de mezclas: +2 relanzamientos y las fusiones salen con +1 nivel.|Master of mixing: +2 rerolls and fusions come out +1 level.
Roba vida: recupera 0,4 de vida por baja y +10% de daño, pero empieza con 15 de vida menos.|Life thief: recovers 0.4 life per kill and +10% damage, but starts with 15 less life.
Prado Encantado|Enchanted Meadow
Ruinas Antiguas|Ancient Ruins
Volcán Ardiente|Burning Volcano
Glaciar Eterno|Eternal Glacier
Bosque Marchito|Withered Forest
Desierto Maldito|Cursed Desert
Costa de la Marea|Tide Coast
Sobrevive 30 minutos: aparece un jefe inmortal y tu objetivo es hacerle todo el daño posible en 90 s. Entre el segundo 45 y el minuto 4 se abren al menos 2 grietas al azar, y después siguen apareciendo; cada una es un duelo contra un jefe.|Survive 30 minutes: an immortal boss appears and your goal is to deal as much damage to it as possible in 90 s. Between second 45 and minute 4 at least 2 random rifts open, and they keep appearing afterwards; each one is a duel against a boss.
Sin jefe final. Aguanta todo lo que puedas: la dificultad nunca se detiene. Esencia +20%.|No final boss. Hold out as long as you can: difficulty never stops. Essence +20%.
El doble de enemigos, pero más débiles. Experiencia +50% y esencia +50%.|Twice the enemies, but weaker. Experience +50% and essence +50%.
Tres jefes seguidos desde el primer minuto. Esencia x2.|Three bosses in a row from the first minute. Essence x2.
Ojo del Destino|Eye of Fate
Pluma de Fénix|Phoenix Feather
Reloj de Arena Roto|Broken Hourglass
Cuenco de Sangre|Blood Bowl
Amuleto de Hierro|Iron Amulet
Grimorio Perdido|Lost Grimoire
Corazón de Gema|Gem Heart
Botas del Viento|Wind Boots
Piedra Imán|Lodestone
Vela Negra|Black Candle
Dado del Caos|Chaos Die
Moneda Maldita|Cursed Coin
+12% de probabilidad de golpe crítico (daño x2).|+12% critical hit chance (x2 damage).
Revives una vez con la mitad de vida.|Revive once with half your life.
Tus ataques se recargan un 12% más rápido.|Your attacks recharge 12% faster.
Recuperas 0,5 de vida por cada baja.|Recover 0.5 life per kill.
Recibes 2 puntos menos de daño por golpe.|Take 2 less damage per hit.
+1 relanzamiento y +15% de experiencia.|+1 reroll and +15% experience.
+15% de daño en todos tus ataques.|+15% damage on all your attacks.
Te mueves un 15% más rápido.|You move 15% faster.
Recoges experiencia desde un 60% más lejos.|Pick up experience from 60% farther.
Las áreas de tus ataques crecen un 20%.|Your attack areas grow 20%.
+1 proyectil, rayo o golpe múltiple.|+1 projectile, bolt or multi-hit.
Ganas un 40% más de esencia al final.|Gain 40% more essence at the end.
Corazón robusto|Sturdy Heart
Furia arcana|Arcane Fury
Paso ligero|Light Step
Campo magnético|Magnetic Field
Mente aguda|Sharp Mind
Sangre viva|Living Blood
Dado extra|Extra Die
Piel curtida|Tanned Skin
Fortuna|Fortune
+10 de vida inicial por nivel.|+10 starting life per level.
+4% de daño por nivel.|+4% damage per level.
+3% de velocidad por nivel.|+3% speed per level.
+10% de radio de recogida por nivel.|+10% pickup radius per level.
+5% de experiencia por nivel.|+5% experience per level.
+0,15 de vida por segundo por nivel.|+0.15 life per second per level.
+1 relanzamiento por partida por nivel.|+1 reroll per run per level.
+1 de armadura por nivel.|+1 armor per level.
+10% de esencia al final de cada partida por nivel.|+10% essence at the end of each run per level.
Corazón de ceniza|Ash Heart
Pies de viento|Wind Feet
Imán de almas|Soul Magnet
Poder arcano|Arcane Power
Concentración|Focus
Sigilo expansivo|Expansive Stealth
Sangre lenta|Slow Blood
Piel de piedra|Stone Skin
Sabiduría antigua|Ancient Wisdom
Eco arcano|Arcane Echo
+20 de vida máxima y curas 20.|+20 max life and heal 20.
Te mueves un 8% más rápido.|You move 8% faster.
Recoges experiencia desde un 25% más lejos.|Pick up experience from 25% farther.
Todo tu daño sube un 10%.|All your damage rises 10%.
Tus ataques se recargan un 7% más rápido.|Your attacks recharge 7% faster.
Las áreas de tus ataques crecen un 10%.|Your attack areas grow 10%.
Recuperas 0,6 de vida por segundo.|Recover 0.6 life per second.
Recibes 1 punto menos de daño por golpe.|Take 1 less damage per hit.
Ganas un 12% más de experiencia.|Gain 12% more experience.
Tus proyectiles, rayos y golpes múltiples suman +1.|Your projectiles, bolts and multi-hits get +1.
Coloso de Obsidiana|Obsidian Colossus
Reina de Escarcha|Frost Queen
Árbol Marchito|Withered Tree
Rey Esqueleto|Skeleton King
Hidra de la Marea|Tide Hydra
Devorador Eterno|Eternal Devourer
Capitán Hueso|Captain Bone
Abominación|Abomination
Machacahuesos|Bonecrusher
Vampiro Alfa|Alpha Vampire
Reina Babosa|Slime Queen
Espectro Dorado|Golden Specter
Recibes 1 punto menos de daño por golpe.|Take 1 less damage per hit.
Aún no hay partidas en este modo.|No runs in this mode yet.
Fusión posible|Fusion possible
Sin receta directa con tus elementos; aun así podrás fusionarlo y crear un elemento nuevo.|No direct recipe with your elements; you can still fuse it into a brand-new element.
La fusión nace con 1 ataque y +1 nivel; el resto de sus ataques (distintos y más potentes que los normales) los desbloqueas al subir de nivel o con «Desbloquear ataque». +60% de daño, recarga un 15% más rápida y libera un slot.|The fusion is born with 1 attack and +1 level; the rest of its attacks (different and stronger than normal ones) are unlocked by levelling up or with 'Unlock attack'. +60% damage, 15% faster recharge, and frees a slot.
Tendrás los ataques normales de las dos fusiones.|You will have the normal attacks of both fusions.
Fusión · ataque nuevo|Fusion · new attack
Aprendes un ataque más de esta fusión (eliges entre varios). Los ataques de fusión son distintos y más potentes que los normales.|You learn one more attack of this fusion (choose from several). Fusion attacks are different and stronger than normal ones.`;
const EN={};EN_RAW.split('\n').forEach(l=>{const i=l.indexOf('|');if(i>0)EN[l.slice(0,i)]=l.slice(i+1)});
const HELP_EN=`<h3>Goal</h3><p>Survive, kill enemies, level up and pick upgrades. In Classic mode, at minute 30 the Eternal Devourer appears: it is immortal and you have 90 s to deal as much damage as you can. Your total damage goes on the Leaderboard.</p>
<h3>Controls</h3><p>WASD or arrow keys (joystick on mobile). Your elements attack the nearest enemy automatically. P = pause, F = fuse, Q = Dash (teleport attacks are no longer automatic: you trigger them; on mobile, the blue button).</p>
<h3>New elements</h3><ul><li>You start with one. Only 1 new element per run, in the second half: from minute 15, the next miniboss or boss you kill lets you pick one (with an element at level 3 or higher).</li><li>You can carry at most 4 elements at a time.</li></ul>
<h3>Evolution</h3><p>A basic element at max level can evolve (Fire → Blue Fire → Black Fire…). When it evolves its attacks reset and you keep 1.</p>
<h3>Fusions</h3><ul><li>Enter the rifts (purple portal) and beat the duel boss: it gives you a Fusion Fragment.</li><li>Press F with a Fragment to fuse two of your elements. Every fusion uses exactly 2 ingredients and gives a brand-new element with its own name and attacks (recipes are in the Grimoire).</li><li>A fusion is born with 1 attack: unlock the rest by levelling up or with the 'Unlock attack' option. Its attacks are different (boomerangs, mines, waves, black holes…) and stronger. +1 level, +60% damage, 15% faster recharge, and frees a slot.</li><li>The Supreme Heart (minute 15 and the final boss) fuses two fusions into a legendary element. It is the last tier: it cannot be fused further.</li><li>With all 4 slots full and 5 Fragments, F gives you a 5th slot.</li></ul>
<h3>Status effects (on enemies)</h3><ul><li><b>Burn</b> (fire): damage over time. If wet, it turns into steam.</li><li><b>Wet</b> (water): lightning deals +60% damage to it.</li><li><b>Frozen</b> (ice): can't move; hit it with earth and it shatters for double damage.</li><li><b>Stunned</b> (lightning, heavy hits): stands still for a moment.</li><li><b>Slowed</b> (mud, pollen, time): moves at half speed.</li><li><b>Rooted</b> (earth, roots): cannot advance.</li><li><b>Blind</b> (light): wanders aimlessly and misses.</li><li><b>Weakened</b> (blood, death): takes +25% damage.</li><li><b>Poison</b> (nature): continuous damage.</li></ul>
<h3>Map items</h3><ul><li><b>Magnet</b>: pulls in all experience.</li><li><b>Steak</b>: heals life.</li><li><b>Power-up</b>: +50% damage for a few seconds.</li></ul>
<h3>Minimap and arrows</h3><p>The circle at the top right shows bosses (red), minibosses (orange), rifts (purple) and items (green). The arrows at the screen edge point you where to go.</p>`;
const PAT=[
 [/^Partidas (\d+)\s+·\s+Victorias (\d+)\s+·\s+Bajas totales (\d+)\s+·\s+Mejor tiempo (\S+)\s+·\s+Esencia (\d+)$/,'Runs $1  ·  Wins $2  ·  Total kills $3  ·  Best time $4  ·  Essence $5'], [/^(.+): \+20% de daño de (.+)$/,(m,a,b)=>`${trSeg(a)}: +20% ${trSeg(b)} damage`],[/^Nivel (\d+)$/,'Level $1'],[/^Bajas (\d+)$/,'Kills $1'],[/^Dificultad (\d+) · (.+)$/,(m,a,b)=>`Difficulty ${a} · ${trSeg(b)}`],
 [/^Grieta abierta: (\d+) s$/,'Rift open: $1 s'],[/^Fragmento ×(\d+) \(F\)(.*)$/,'Fragment ×$1 (F)$2'],[/^Daño: (.*)$/,'Damage: $1'],
 [/^(.+) · inmortal · (\d+) s$/,(m,a,b)=>`${trSeg(a)} · immortal · ${b} s`],[/^¡(.+) despierta!$/,(m,a)=>`${trSeg(a)} awakens!`],
 [/^¡(.+)! Es inmortal: hazle todo el daño que puedas en (\d+) s$/,(m,a,b)=>`${trSeg(a)}! It is immortal: deal all the damage you can in ${b} s`],
 [/^¡Duelo contra (.+)!$/,(m,a)=>`Duel against ${trSeg(a)}!`],[/^¡Miniboss: (.+)!$/,(m,a)=>`Miniboss: ${trSeg(a)}!`],
 [/^Nuevo elemento: (.+)$/,(m,a)=>`New element: ${trSeg(a)}`],[/^Fusión: (.+)$/,(m,a)=>`Fusion: ${trSeg(a)}`],[/^Fusión suprema: (.+)$/,(m,a)=>`Supreme fusion: ${trSeg(a)}`],
 [/^¡La dificultad aumenta! Nivel (\d+)$/,'Difficulty rises! Level $1'],[/^¡Subes al nivel (\d+)!$/,'Level up! Level $1!'],
 [/^(.+) · nivel (\d+)$/,(m,a,b)=>`${trSeg(a)} · level ${b}`],[/^Despertar de (.+)$/,(m,a)=>`Awakening of ${trSeg(a)}`],[/^Maestría de (.+)$/,(m,a)=>`${trSeg(a)} mastery`],
 [/^(.+) · maestría$/,(m,a)=>`${trSeg(a)} · mastery`],[/^(.+) · ataque normal$/,(m,a)=>`${trSeg(a)} · normal attack`],
 [/^Tu (.+) despierta: elige un ataque$/,(m,a)=>`Your ${trSeg(a)} awakens: choose an attack`],[/^Relanzar \((\d+)\)$/,'Reroll ($1)'],[/^Comprar · (\d+)$/,'Buy · $1'],
 [/^¡(.+) derrotado en la grieta!$/,(m,a)=>`${trSeg(a)} defeated in the rift!`],[/^¡(.+) ha caído! Suelta el elemento (.+)\.$/,(m,a,b)=>`${trSeg(a)} has fallen! It drops the element ${trSeg(b)}.`],
 [/^Clasificación: puesto (\d+)$/,'Leaderboard: rank $1'],[/^([\d.,]+) de daño al jefe$/,'$1 damage to the boss'],[/^(\d+) bajas$/,'$1 kills'],
 [/^(.+) te ha vencido\.$/,(m,a)=>`${trSeg(a)} has defeated you.`],[/^Has hecho ([\d.,]+) de daño al (.+)\.$/,(m,a,b)=>`You dealt ${a} damage to the ${trSeg(b)}.`],
 [/^Has derrotado a (.+)\.$/,(m,a)=>`You defeated ${trSeg(a)}.`],[/^Has resistido hasta la dificultad (\d+)\.$/,'You held out until difficulty $1.'],
 [/^¡Tiempo! Daño al jefe: (.*)$/,'Time! Damage to the boss: $1'],[/^Sin llegar al jefe · (.+)$/,'Boss not reached · $1'],
 [/^Esencia ganada: <b style="color:#ffd24a">\+(\d+)<\/b> \(total (\d+)\)\. Gástala en el Altar\.$/,'Essence earned: <b style="color:#ffd24a">+$1</b> (total $2). Spend it at the Altar.'],
 [/^¡Desbloqueado! (.*)$/,'Unlocked! $1'],[/^(\d+) jefes? · (.+)$/,'$1 boss(es) · $2'],[/^3 jefes · (.+)$/,'3 bosses · $1'],
 [/^¡Fusión posible con lo que ya llevas: (.+)!$/,(m,a)=>`Fusion possible with what you carry: ${trSeg(a)}!`],
];
const _KL=Object.keys(EN).filter(k=>k.length>=12).sort((x,y)=>y.length-x.length);
function trSeg(t){if(EN[t])return EN[t];let o=t;for(const k of _KL){if(o.includes(k))o=o.split(k).join(EN[k])}
 const parts=o.split(/( · | → |: | \+ |, | y |\. )/);let hit=o!==t;const r=parts.map((p,i)=>{if(i%2)return p===' y '?' and ':p;let e=EN[p];if(e!==undefined){hit=true;return e}if(p.endsWith('.')&&EN[p.slice(0,-1)]!==undefined){hit=true;return EN[p.slice(0,-1)]+'.'}return p});return hit?r.join(''):t}
const _trc=new Map();
function tr(t){if(typeof t!=='string'||!t||LANG==='es')return t;let c=_trc.get(t);if(c!==undefined)return c;if(_trc.size>4000)_trc.clear();c=tr0(t);_trc.set(t,c);return c}
function tr0(t){const k=t.trim();if(!k)return t;if(EN[k])return t.replace(k,EN[k]);
 for(const [re,f] of PAT){if(re.test(k))return t.replace(k,k.replace(re,f))}
 const r=trSeg(k);return r===k?t:t.replace(k,r)}
let LANG='es';
const _txtOrig=new WeakMap();
function trNode(n){if(n.nodeType===3){const v=n.nodeValue;if(!v||!v.trim())return;let o=_txtOrig.get(n);if(!o||v!==o.out){o={src:v,out:v};_txtOrig.set(n,o)}const out=LANG==='es'?o.src:tr(o.src);o.out=out;if(v!==out)n.nodeValue=out}
 else if(n.nodeType===1){if(n.tagName==='SCRIPT'||n.tagName==='STYLE')return;if(n.tagName==='TEXTAREA'){if(!n._ph)n._ph=n.placeholder;n.placeholder=LANG==='es'?n._ph:'Your save code appears here. To recover your progress elsewhere, paste the code and press “Load”.'}
  for(const c of n.childNodes)trNode(c)}}
function setLang(l){LANG=l==='en'?'en':'es';_trc.clear();document.documentElement.lang=LANG;trNode(document.body);const ot=document.title;document.title=LANG==='es'?'Elements Survivor':'Elements Survivor'}
function initLang(){LANG=(save.opt&&save.opt.lang)||'es';
 const ft=ctx.fillText.bind(ctx),st=ctx.strokeText.bind(ctx),mt=ctx.measureText.bind(ctx);
 ctx.fillText=(t,...a)=>ft(tr(t),...a);ctx.strokeText=(t,...a)=>st(tr(t),...a);ctx.measureText=t=>mt(tr(t));
 let busy=false;new MutationObserver(ms=>{if(busy)return;busy=true;try{for(const m of ms){if(m.type==='characterData')trNode(m.target);else m.addedNodes.forEach(trNode)}}finally{busy=false}}).observe(document.body,{childList:true,subtree:true,characterData:true});
 setLang(LANG)}

/* ===== MEJORA VISUAL + HABILIDADES ESPECIALES (parche) ===== */
const XE=[];
const SH={
 flame:g=>{[[0,-1],[.35,-.45],[.55,-.7],[.75,0],[.5,.6],[0,1],[-.5,.6],[-.75,0],[-.5,-.55],[-.3,-.35]].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()},
 sun:g=>{for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?.55:1;i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(r,0)}g.closePath()},
 drop:g=>{g.moveTo(0,-1);g.quadraticCurveTo(.9,.2,.5,.7);g.quadraticCurveTo(0,1.1,-.5,.7);g.quadraticCurveTo(-.9,.2,0,-1)},
 shard:g=>{[[0,-1],[.6,-.3],[.4,1],[-.4,1],[-.6,-.3]].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()},
 spiral:g=>{for(let t=0;t<11;t+=.3){const r=.08+t/12,x=Math.cos(t)*r,y=Math.sin(t)*r;t?g.lineTo(x,y):g.moveTo(x,y)}return 1},
 bolt:g=>{[[.2,-1],[-.55,.15],[-.05,.15],[-.25,1],[.6,-.2],[.05,-.2]].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()},
 fang:g=>{[[-.55,-1],[.55,-1],[.1,.3],[0,1],[-.1,.3]].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()},
 eye:g=>{g.moveTo(-1,0);g.quadraticCurveTo(0,-1.1,1,0);g.quadraticCurveTo(0,1.1,-1,0);g.moveTo(.32,0);g.arc(0,0,.32,0,TAU)},
 moon:g=>{g.moveTo(0,-1);g.bezierCurveTo(-1.2,-.6,-1.2,.6,0,1);g.bezierCurveTo(-.45,.5,-.45,-.5,0,-1)},
 star:g=>{[[0,-1],[.22,-.22],[1,0],[.22,.22],[0,1],[-.22,.22],[-1,0],[-.22,-.22]].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()},
 clock:g=>{g.arc(0,0,.9,0,TAU);g.moveTo(0,0);g.lineTo(0,-.6);g.moveTo(0,0);g.lineTo(.4,.12);return 1},
 leaf:g=>{g.moveTo(-.9,.9);g.bezierCurveTo(-.9,-.4,.2,-1,.95,-.95);g.bezierCurveTo(1,.2,.3,.9,-.9,.9)},
 heart:g=>{g.moveTo(0,.9);g.bezierCurveTo(-1.3,0,-.6,-1,0,-.4);g.bezierCurveTo(.6,-1,1.3,0,0,.9)},
 skull:g=>{g.arc(0,-.2,.75,0,TAU);g.rect(-.4,.4,.8,.5);g.moveTo(-.1,-.2);g.arc(-.3,-.2,.2,0,TAU);g.moveTo(.5,-.2);g.arc(.3,-.2,.2,0,TAU)}};
const PXR={bolt:PIX.rayo,
 fang:[[2,3,10,'a'],[3,3,10,'a'],[4,4,8,'a'],[5,4,8,'a'],[6,5,6,'a'],[7,5,6,'a'],[8,6,4,'a'],[9,6,4,'a'],[10,7,2,'a'],[11,7,2,'a'],[12,7,1,'a'],[3,4,2,'b'],[4,4,1,'b'],[5,5,1,'b'],[7,9,2,'d'],[8,9,1,'d'],[9,9,1,'d']],
 sun:[[4,5,6,'a'],[5,4,8,'a'],[6,4,8,'a'],[7,4,8,'a'],[8,4,8,'a'],[9,4,8,'a'],[10,5,6,'a'],[6,5,3,'b'],[7,5,2,'b'],[9,9,3,'d'],[10,8,3,'d'],[1,7,2,'b'],[14,7,2,'b'],[7,1,2,'b'],[7,14,2,'b'],[2,3,2,'a'],[2,11,2,'a'],[12,3,2,'a'],[12,11,2,'a']]};
const GSYM={shard:'crystal',clock:'hourglass'},pgc={};
function pixG(n,c,c2){const k=n+c+c2;if(pgc[k])return pgc[k];const pal={a:c,b:c2,d:shade(c,.55)},cn=document.createElement('canvas');cn.width=cn.height=16;const g=cn.getContext('2d');
 if(PXR[n])for(const r of PXR[n]){g.fillStyle=pal[r[3]];g.fillRect(r[1],r[0],r[2],1)}else drawSym(g,GSYM[n]||n,pal);return pgc[k]=outlineCanvas(cn,'#140b1c')}
function glyph(g,n,x,y,s,c,c2,rot){const im=pixG(n||'star',c,c2),w=s*2.3;g.save();g.translate(x,y);g.rotate(rot||0);g.imageSmoothingEnabled=false;g.drawImage(im,-w/2,-w/2,w,w);g.restore()}
const abIc={};
function abIcon(n,c,c2){const k=n+c;if(abIc[k])return abIc[k];const cn=document.createElement('canvas');cn.width=cn.height=56;const g=cn.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(pixG(n,c,c2),0,0,56,56);return abIc[k]=cn.toDataURL()}
/* --- tabla de habilidades especiales: [nombre, descripción, motor, glifo, parámetros] --- */
const EXD={
 fuego:[['Llamas errantes','Tres espíritus ígneos persiguen a los enemigos y los queman.','orbs','flame',{cd:4.5,dmg:11,n:3,st:{burn:3}}],['Onda de fuego','Tres ondas de fuego solar se expanden desde ti.','ring','sun',{cd:7.5,dmg:20,n:3,r:210,st:{burn:3}}]],
 agua:[['Medusa','Medusas que buscan enemigos, los mojan y los frenan.','orbs','drop',{cd:4.5,dmg:9,n:3,sp:230,st:{wet:4,slow:1.5}}],['Marea','Ondas de marea que empujan y mojan a todos.','ring','drop',{cd:7,dmg:16,n:2,r:240,st:{wet:4}}]],
 tierra:[['Pilares de roca','Sellos de roca que estallan en pilares bajo los enemigos.','pit','shard',{cd:5,dmg:34,n:4,r:60,delay:.7,st:{stun:.8}}],['Terremoto','Sacudidas en anillo que aplastan lo que te rodea.','ring','shard',{cd:8,dmg:28,n:3,r:230,st:{stun:.7}}]],
 viento:[['Hojas de aire','Dos hoces de aire giran a tu alrededor segando todo.','rot','spiral',{cd:7,dmg:11,n:2,len:150,life:4.5}],['Halcón de viento','Aves de viento cazan a los enemigos y los atraviesan.','orbs','spiral',{cd:4,dmg:10,n:2,sp:420,pierce:4}]],
 rayo:[['Onda eléctrica','Ondas eléctricas sucesivas que aturden.','ring','bolt',{cd:7,dmg:20,n:3,r:200,st:{stun:.8}}],['Aguja de rayo','Agujas de luz que caen y electrocutan una zona.','pit','bolt',{cd:5,dmg:38,n:3,r:55,delay:.5,st:{stun:1}}]],
 sangre:[['Cuervos de sangre','Cuervos que muerden y te devuelven un poco de vida.','orbs','fang',{cd:4.5,dmg:11,n:3,heal:1,st:{weak:3}}],['Charco de sangre','Sellos de sangre que estallan y debilitan.','pit','fang',{cd:5.5,dmg:36,n:3,r:65,delay:.7,st:{weak:4}}]],
 oscuridad:[['Ojos de sombra','Ojos oscuros que persiguen y debilitan.','orbs','eye',{cd:4.5,dmg:12,n:3,st:{weak:3}}],['Onda oscura','Ondas de sombra que expanden la noche.','ring','moon',{cd:8,dmg:22,n:3,r:240,st:{weak:3,slow:2}}]],
 luz:[['Haz de luz','Dos haces de luz giran y ciegan a quien tocan.','rot','star',{cd:7,dmg:12,n:2,len:210,life:4.5,st:{blind:2}}],['Columna de luz','Columnas de luz sagrada caen sobre los enemigos.','pit','sun',{cd:5.5,dmg:40,n:4,r:60,delay:.6,st:{blind:2.5}}]],
 espacio:[['Agujero negro','Un sello que revienta el espacio y arrastra enemigos.','pit','spiral',{cd:7,dmg:44,n:2,r:95,delay:.9,st:{slow:3}}],['Estrellas errantes','Estrellas errantes que persiguen y atraviesan.','orbs','star',{cd:4,dmg:10,n:4,sp:360,pierce:3}]],
 tiempo:[['Onda del tiempo','Ondas de tiempo que ralentizan a todos.','ring','clock',{cd:8,dmg:18,n:3,r:240,st:{slow:3}}],['Reloj de arena','Relojes que estallan y frenan la zona.','pit','clock',{cd:6,dmg:34,n:3,r:75,delay:.8,st:{slow:3.5}}]],
 cristal:[['Cristales giratorios','Tres prismas giran y aturden al cortar.','rot','shard',{cd:7,dmg:12,n:3,len:140,life:4.5,st:{stun:.3}}],['Pinchos de cristal','Gemas que se clavan en el suelo y estallan.','pit','shard',{cd:5,dmg:36,n:4,r:55,delay:.55,st:{stun:.7}}]],
 naturaleza:[['Semillas','Semillas vivas que buscan enemigos y los envenenan.','orbs','leaf',{cd:4.5,dmg:9,n:3,st:{poison:4}}],['Zarzas','Zarzas que brotan y atrapan a los enemigos.','pit','leaf',{cd:5.5,dmg:30,n:4,r:70,delay:.6,st:{root:2.2,poison:3}}]],
 vida:[['Pétalos','Pétalos que dañan y te curan al impactar.','orbs','heart',{cd:4.5,dmg:9,n:3,heal:1.4}],['Flor de vida','Ondas de vida que hieren a los enemigos y te curan.','ring','heart',{cd:9,dmg:18,n:2,r:220,heal:6}]],
 muerte:[['Almas errantes','Almas que persiguen y envenenan.','orbs','skull',{cd:4.5,dmg:11,n:3,st:{poison:4,weak:2}}],['Aliento de muerte','Oleadas de muerte que debilitan a todos.','ring','skull',{cd:8,dmg:22,n:3,r:230,st:{weak:4,poison:3}}]]};
const mkX=d=>{const o=Object.assign({v:d[2],g:d[3]},d[4]);o.num=o.n;delete o.n;return A(d[0],d[1],'x',o)};
const EX={};
for(const id in EXD){if(!EL[id])continue;EX[id]=EXD[id].map(d=>mkX(d));EL[id].atk=EL[id].atk.slice(0,4).concat(EX[id])}
const _sf=setForm;setForm=function(id,f){_sf(id,f);const X=EX[id],e=EL[id];if(X&&e)e.atk=e.atk.slice(0,4).concat(X)};
const _sr=startRun;startRun=function(){XE.length=0;return _sr.apply(this,arguments)};
/* --- ofertas, tarjetas y ejecución --- */
const _po=pickOffers;pickOffers=function(pe){const o=_po(pe),ex=[4,5,6,7,8].filter(i=>!pe.own[i]&&EL[pe.id].atk[i]);if(!ex.length)return o;
 if(![0,1,2].some(i=>!pe.own[i]))return o.filter(x=>x.idx===3).concat(ex.sort(()=>Math.random()-.5).map(idx=>({type:'pick',id:pe.id,idx}))).slice(0,3);
 if(o.length>1&&o[1].idx!==3&&Math.random()<.5)o[1]={type:'pick',id:pe.id,idx:ex[Math.floor(Math.random()*ex.length)]};return o};
const _oi=optInfo;optInfo=function(o){if(o.type==='pick'&&o.idx>=4){const e=EL[o.id],a=e.atk[o.idx];if(a)return{tag:`${e.n} · habilidad especial`,title:a.n,txt:a.d,img:abIcon(a.g,e.c,e.c2),col:e.c2}}return _oi(o)};
/* ===== DASH (Q): los ataques de teletransporte ya no son automáticos ===== */
function isDash(a){return !!a&&(a.k==='blink'||(a.k==='x'&&a.v==='dash'))}
function dashList(){const o=[];if(!P)return o;for(const pe of P.els)for(let i=0;i<9;i++){if(!pe.own[i])continue;const a=EL[pe.id]&&EL[pe.id].atk[i];if(isDash(a))o.push([pe,i,a])}return o}
function doDash(){if(scene!=='play'||!P||!G)return false;for(const [pe,i,a] of dashList()){if(pe.cds[i]>0)continue;if(castAttack(pe,i)!==false){pe.cds[i]=a.cd*cdMult(pe);return true}}floatTxt(P.x,P.y-26,dashList().length?'Dash recargando…':'Sin Dash','#9ab0c8',12,.6);return false}
function updateDashBtn(){const b=$('btnDash');if(!b)return;const L=scene==='play'&&P&&G?dashList():[];if(!L.length){b.hidden=true;return}b.hidden=false;const m=Math.min(...L.map(([pe,i])=>Math.max(0,pe.cds[i])));b.textContent=m>0?m.toFixed(1)+' s':'DASH (Q)';b.classList.toggle('cd',m>0)}
setInterval(updateDashBtn,100);
const _ca=castAttack;castAttack=function(pe,idx){const a=EL[pe.id].atk[idx];if(!a||a.k!=='x')return _ca(pe,idx);
 const e=EL[pe.id],mult=dmgMultEl(pe.id),dmg=a.dmg*mult,ar=P.areaM,base={el:pe.id,dmg,st:a.st,c:e.c,c2:e.c2,g:a.g,heal:a.heal||0,hit:new Set(),v:a.v};
 if(a.v==='orbs'){const n=a.num+P.extra;for(let i=0;i<n;i++){const an=rnd(0,TAU);XE.push(Object.assign({k:'orb',x:P.x+Math.cos(an)*14,y:P.y+Math.sin(an)*14,ang:an,sp:a.sp||320,life:3.4,r:11,pierce:a.pierce||2},base,{hit:new Set()}))}}
 else if(a.v==='ring'){const n=a.num;for(let i=0;i<n;i++)XE.push(Object.assign({k:'ring',t:-i*.32,dur:.7,r:a.r*ar},base,{hit:new Set()}))}
 else if(a.v==='rot'){XE.push(Object.assign({k:'rot',life:a.life,max:a.life,arms:a.num+(P.extra>0?1:0),len:a.len*ar,ang:rnd(0,TAU),hit:new Map()},base))}
 else{const pool=near.slice(0,14).sort(()=>Math.random()-.5),n=a.num+(P.extra>1?1:0);for(let i=0;i<n;i++){const t=pool[i],x=t?t.x:P.x+rnd(-160,160),y=t?t.y:P.y+rnd(-160,160);XE.push(Object.assign({k:'pit',x,y,t:0,delay:a.delay,r:a.r*ar},base))}}
 ringFx(P.x,P.y,60,e.c,.4,e.c2);sfx('cast');return true};
updateAttacks=function(dt){for(const pe of P.els){for(let i=0;i<9;i++){if(!pe.own[i])continue;const a=EL[pe.id].atk[i];if(!a)continue;pe.cds[i]-=dt;if(pe.cds[i]>0)continue;if(isDash(a)){pe.cds[i]=0;continue}
 if(a.k==='x'?near.length>0:canFire(a)){if(castAttack(pe,i)!==false){pe.cds[i]=a.cd*cdMult(pe)*(1+Math.random()*.05);if(i===3){const e=EL[pe.id];G.flash={c:e.c,a:.3};shake(9);sfx('ult');banner(`★ ¡${a.n}! ★`,'#ffd24a')}}}}}};
const _up=updateProjs;updateProjs=function(dt){_up(dt);
 for(const q of XE){
  if(q.k==='orb'){q.life-=dt;q.tt=(q.tt||0)-dt;if(q.tt<=0||!q.tg||q.tg.dead||q.hit.has(q.tg)){q.tt=.2;let b=null,bd=1e12;for(const e of enemies){if(e.dead||q.hit.has(e))continue;const d=dist2(q.x,q.y,e.x,e.y);if(d<bd){bd=d;b=e}}q.tg=b}
   if(q.tg&&!q.str)q.ang+=clamp(angDiff(Math.atan2(q.tg.y-q.y,q.tg.x-q.x),q.ang),-6*dt,6*dt);q.x+=Math.cos(q.ang)*q.sp*dt;q.y+=Math.sin(q.ang)*q.sp*dt;addPart(q.x,q.y,0,0,.35,3,q.c);
   for(const e of enemies){if(e.dead||q.hit.has(e)||dist2(q.x,q.y,e.x,e.y)>sq(q.r+e.r))continue;hurt(e,q.dmg,q.el,q.st,60,Math.cos(q.ang),Math.sin(q.ang));q.hit.add(e);if(q.heal)P.hp=Math.min(P.mhp,P.hp+q.heal);burst(q.x,q.y,5,q.c,100,2.5);if(--q.pierce<0){q.life=0;break}}
   if(q.life<=0)q.dead=1}
  else if(q.k==='ring'){q.t+=dt;if(q.t<0)continue;if(!q.hl){q.hl=1;if(q.heal)P.hp=Math.min(P.mhp,P.hp+q.heal);shake(3)}const R=q.r*eout(q.t/q.dur);
   for(const e of enemies){if(e.dead||q.hit.has(e))continue;if(dist2(P.x,P.y,e.x,e.y)<sq(R+e.r)){q.hit.add(e);hurt(e,q.dmg,q.el,q.st,170,e.x-P.x,e.y-P.y)}}if(q.t>q.dur+.15)q.dead=1}
  else if(q.k==='rot'){q.life-=dt;q.ang+=dt*3.4;for(const e of enemies){if(e.dead)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>q.len+e.r||(q.hit.get(e)||0)>G.time)continue;const a=Math.atan2(dy,dx);
    for(let i=0;i<q.arms;i++)if(Math.abs(angDiff(a,q.ang+i*TAU/q.arms))<.3+e.r/Math.max(d,20)){hurt(e,q.dmg,q.el,q.st,90,dx,dy);q.hit.set(e,G.time+.4);break}}if(q.life<=0)q.dead=1}
  else if(q.k==='pit'){q.t+=dt;if(!q.boom&&q.t>=q.delay){q.boom=1;hurtArea(q.x,q.y,q.r,q.dmg,q.el,q.st,150);ringFx(q.x,q.y,q.r*1.3,q.c,.45,q.c2);burst(q.x,q.y,16,q.c,200,3);shake(4);sfx('boom')}if(q.t>q.delay+.4)q.dead=1}}
 for(let i=XE.length;i--;)if(XE[i].dead)XE.splice(i,1)};
const _dg=drawGlowLayer;drawGlowLayer=function(){_dg();const g=ctx;g.save();
 for(const q of XE){
  if(q.k==='orb'){gl(q.x,q.y,q.r*3,q.c,.25);g.globalAlpha=1;glyph(g,q.g,q.x,q.y,q.r*1.25,q.c,q.c2,q.ang+T*4)}
  else if(q.k==='ring'){if(q.t<0)continue;const p=q.t/q.dur,R=q.r*eout(p),al=1-p*.85;g.globalAlpha=al;g.strokeStyle=q.c2;g.lineWidth=5*(1-p)+2;g.beginPath();g.arc(P.x,P.y,R,0,TAU);g.stroke();g.strokeStyle=q.c;g.lineWidth=2;g.beginPath();g.arc(P.x,P.y,R*.9,0,TAU);g.stroke();
   for(let i=0;i<10;i++){const a=T*1.2+i*TAU/10;g.globalAlpha=al;glyph(g,q.g,P.x+Math.cos(a)*R,P.y+Math.sin(a)*R,8*(1-p*.5),q.c,q.c2,a)}gl(P.x,P.y,R*.7,q.c,.06*al)}
  else if(q.k==='rot'){const f=Math.min(1,q.life*2.5);for(let i=0;i<q.arms;i++){const a=q.ang+i*TAU/q.arms,ex=P.x+Math.cos(a)*q.len,ey=P.y+Math.sin(a)*q.len;
    g.globalAlpha=.4*f;g.strokeStyle=q.c2;g.lineWidth=3;g.beginPath();g.arc(P.x,P.y,q.len*.9,a-.55,a);g.stroke();g.globalAlpha=.7*f;g.strokeStyle=q.c;g.lineWidth=6;g.beginPath();g.moveTo(P.x,P.y);g.lineTo(ex,ey);g.stroke();
    gl(ex,ey,30,q.c,.3*f);g.globalAlpha=f;glyph(g,q.g,ex,ey,15,q.c,q.c2,T*5)}}
  else if(q.k==='pit'){if(q.t<0)continue;const k=Math.min(1,q.t/q.delay);if(!q.boom){g.globalAlpha=.35+.5*k;g.strokeStyle=q.c2;g.lineWidth=2;g.setLineDash([8,6]);g.beginPath();g.arc(q.x,q.y,q.r*(.5+.5*k),0,TAU);g.stroke();g.setLineDash([]);glyph(g,q.g,q.x,q.y,q.r*.38,q.c,q.c2,T*2);gl(q.x,q.y,q.r*(.6+k*.6),q.c,.1+.2*k)}
   else{const b=1-(q.t-q.delay)/.4,w=q.r*.9*b,gr=g.createLinearGradient(0,q.y-520,0,q.y);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,q.c2);g.globalAlpha=Math.max(0,b)*.7;g.fillStyle=gr;g.fillRect(q.x-w/2,q.y-520,w,520);gl(q.x,q.y,q.r*1.5,q.c,Math.max(0,b)*.4)}}}
 g.restore();g.globalAlpha=1};
/* --- mejora gráfica: círculo arcano bajo el mago, brillo (bloom), luz ambiental y glifos orbitando --- */
const _dp=drawPlayer;drawPlayer=function(){const c=P.els.length?EL[P.els[0].id]:{c:'#c9a24a',c2:'#ffe9a8'};ctx.save();ctx.translate(P.x,P.y+15);ctx.scale(1,.36);
 for(const [r,w,sp] of [[30,2,.6],[20,1.5,-.9]]){ctx.rotate(T*sp);ctx.strokeStyle=rgba(c.c,.55);ctx.lineWidth=w;ctx.setLineDash([10,7]);ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke()}ctx.setLineDash([]);
 for(let i=0;i<6;i++){const a=i*TAU/6;ctx.fillStyle=rgba(c.c2,.6);ctx.beginPath();ctx.arc(Math.cos(a)*30,Math.sin(a)*30,2,0,TAU);ctx.fill()}ctx.restore();_dp()};
const bl1=document.createElement('canvas'),bl2=document.createElement('canvas'),ELG={fuego:'flame',agua:'drop',tierra:'shard',viento:'spiral',rayo:'bolt',sangre:'fang',oscuridad:'eye',luz:'sun',espacio:'star',tiempo:'clock',cristal:'shard',naturaleza:'leaf',vida:'heart',muerte:'skull'};
const _rd=render;render=function(){_rd();if(!G||['menu','select','grim','opt','shop'].includes(scene))return;
 const w=Math.ceil(W/4),h=Math.ceil(H/4);if(bl1.width!==w){bl1.width=bl2.width=w;bl1.height=bl2.height=h}
 const a=bl1.getContext('2d'),b=bl2.getContext('2d');a.clearRect(0,0,w,h);a.drawImage(cv,0,0,w,h);b.clearRect(0,0,w,h);b.filter='brightness(1) contrast(1.35) blur(2px)';b.drawImage(bl1,0,0);b.filter='none';
 const g=ctx;g.save();g.setTransform(DPR,0,0,DPR,0,0);g.imageSmoothingEnabled=true;g.globalCompositeOperation='lighter';g.globalAlpha=.2;g.drawImage(bl2,0,0,W,H);
 const px=P.x-cam.x,py=P.y-cam.y,pc=P.els.length?EL[P.els[0].id].c:'#c9a24a',lg=g.createRadialGradient(px,py,10,px,py,300);lg.addColorStop(0,rgba(pc,.05));lg.addColorStop(1,rgba(pc,0));g.globalAlpha=1;g.fillStyle=lg;g.fillRect(0,0,W,H);
 P.els.forEach((pe,i)=>{const an=T*1.5+i*TAU/P.els.length,E=EL[pe.id],x=px+Math.cos(an)*34,y=py-8+Math.sin(an)*13;gl(x,y,12,E.c,.25);g.globalAlpha=1;glyph(g,ELG[pe.id]||'star',x,y,5.5,E.c,E.c2,0)});
 g.globalCompositeOperation='saturation';g.globalAlpha=.3;g.fillStyle='#808080';g.fillRect(0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over';const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.hypot(W,H)*.62);vg.addColorStop(0,'rgba(4,1,10,0)');vg.addColorStop(1,'rgba(4,1,10,.45)');g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()};

/* ===== PARCHE 2: más habilidades, animaciones nuevas, fusiones y mejoras de nivel ===== */
const EXD2={
 fuego:[['Lluvia de meteoros','Cometas de fuego caen del cielo y estallan en cráteres.','meteor','flame',{cd:6,dmg:38,n:4,r:70,st:{burn:3}}],['Embestida de fuego','Atraviesas a los enemigos en una estela de llamas.','dash','flame',{cd:6.5,dmg:42,dist:240,st:{burn:4}}]],
 agua:[['Espiral de agua','Una espiral de agua se abre desde ti en varios brazos.','spiral','drop',{cd:8,dmg:8,n:3,life:2.2,st:{wet:3}}],['Gotas giratorias','Gotas que orbitan y disparan chorros a los enemigos.','sat','drop',{cd:9,dmg:13,n:3,life:6,st:{wet:3}}]],
 tierra:[['Lluvia de rocas','Rocas enormes caen y aplastan.','meteor','shard',{cd:6.5,dmg:40,n:4,r:75,st:{stun:.8}}],['Piedras orbitales','Piedras flotantes que lanzan esquirlas.','sat','shard',{cd:9,dmg:15,n:3,life:6}]],
 viento:[['Espiral de viento','Brazos de aire giran hacia fuera cortando todo.','spiral','spiral',{cd:8,dmg:9,n:3,life:2.2}],['Impulso de viento','Te lanzas como el viento y cortas a quien cruzas.','dash','spiral',{cd:5.5,dmg:30,dist:260}]],
 rayo:[['Salto eléctrico','Te conviertes en rayo y aturdes a quien atraviesas.','dash','bolt',{cd:6,dmg:38,dist:260,st:{stun:.8}}],['Orbes de rayo','Orbes que descargan rayos a los enemigos.','sat','bolt',{cd:9,dmg:14,n:3,life:6,st:{stun:.3}}]],
 sangre:[['Lluvia de sangre','Gotas de sangre caen y estallan.','meteor','fang',{cd:6,dmg:36,n:4,r:68,st:{weak:3}}],['Embestida de sangre','Cargas y desgarras a los enemigos.','dash','fang',{cd:6,dmg:44,dist:230,st:{weak:4}}]],
 oscuridad:[['Espiral oscura','Una espiral de noche se expande desde ti.','spiral','moon',{cd:8,dmg:9,n:3,life:2.2,st:{weak:2}}],['Ojos orbitales','Ojos que te rodean y castigan a quien se acerca.','sat','eye',{cd:9,dmg:14,n:3,life:6,st:{weak:2}}]],
 luz:[['Estrellas fugaces','Estrellas caen del cielo y cegan.','meteor','star',{cd:6,dmg:36,n:5,r:62,st:{blind:2}}],['Salto de luz','Te desplazas en un destello y cegas a quien cruzas.','dash','star',{cd:5.5,dmg:32,dist:270,st:{blind:3}}]],
 espacio:[['Espiral de estrellas','Brazos de estrellas giran hacia fuera.','spiral','star',{cd:8,dmg:9,n:4,life:2.4,st:{slow:1.5}}],['Lunas orbitales','Lunas diminutas que disparan haces.','sat','star',{cd:9,dmg:14,n:4,life:6,st:{slow:1.5}}]],
 tiempo:[['Salto en el tiempo','Das un salto en el tiempo y ralentizas lo que dejas atrás.','dash','clock',{cd:6,dmg:30,dist:260,st:{slow:3}}],['Péndulos','Péndulos que orbitan y frenan a los enemigos.','sat','clock',{cd:9,dmg:13,n:3,life:6,st:{slow:2}}]],
 cristal:[['Meteorito de cristal','Gemas enormes caen y se rompen en esquirlas.','meteor','shard',{cd:6,dmg:38,n:4,r:66,st:{stun:.6}}],['Espiral de cristal','Espiral de esquirlas cristalinas.','spiral','shard',{cd:8,dmg:9,n:3,life:2.2,st:{stun:.15}}]],
 naturaleza:[['Espiral de espinas','Espinas que giran hacia fuera y envenenan.','spiral','leaf',{cd:8,dmg:8,n:3,life:2.2,st:{poison:3}}],['Espíritus del bosque','Espíritus que orbitan y hieren a los cercanos.','sat','leaf',{cd:9,dmg:13,n:3,life:6,st:{poison:3}}]],
 vida:[['Lluvia de pétalos','Pétalos caen, dañan y te curan al estallar.','meteor','heart',{cd:6.5,dmg:30,n:4,r:66}],['Hadas orbitales','Hadas que orbitan, hieren y te curan.','sat','heart',{cd:9,dmg:12,n:3,life:6,heal:1.5}]],
 muerte:[['Lluvia de huesos','Calaveras caen del cielo y debilitan.','meteor','skull',{cd:6,dmg:36,n:4,r:68,st:{weak:3}}],['Embestida espectral','Te vuelves espectro y desgarras lo que cruzas.','dash','skull',{cd:6,dmg:36,dist:250,st:{weak:3,poison:2}}]]};
for(const id in EXD2){if(!EX[id])continue;EX[id]=EX[id].concat(EXD2[id].map(d=>mkX(d)));EL[id].atk=EL[id].atk.slice(0,4).concat(EX[id])}
const _c2=castAttack;castAttack=function(pe,idx){const a=EL[pe.id].atk[idx];if(!a||a.k!=='x'||!['meteor','spiral','sat','dash'].includes(a.v))return _c2(pe,idx);
 const e=EL[pe.id],dmg=a.dmg*dmgMultEl(pe.id),ar=P.areaM,b={el:pe.id,dmg,st:a.st,c:e.c,c2:e.c2,g:a.g,heal:a.heal||0};
 if(a.v==='meteor'){const pool=near.slice(0,16).sort(()=>Math.random()-.5),n=a.num+P.extra;for(let i=0;i<n;i++){const t=pool[i%Math.max(1,pool.length)];XE.push(Object.assign({k:'met',t:-i*.16,dur:.6,tx:(t?t.x:P.x)+rnd(-30,30),ty:(t?t.y:P.y)+rnd(-30,30),r:a.r*ar},b))}}
 else if(a.v==='spiral')XE.push(Object.assign({k:'spi',t:0,life:a.life,em:0,arms:a.num+(P.extra>0?1:0),a0:rnd(0,TAU)},b));
 else if(a.v==='sat')XE.push(Object.assign({k:'sat',life:a.life,max:a.life,n:a.num+P.extra,ang:rnd(0,TAU),zt:0,zs:[]},b));
 else{const t=near[0],an=(P.moving||!t)?P.dir:Math.atan2(t.y-P.y,t.x-P.x),x0=P.x,y0=P.y,vx=Math.cos(an)*a.dist,vy=Math.sin(an)*a.dist;
  for(const en of enemies){if(en.dead)continue;const tt=clamp(((en.x-x0)*vx+(en.y-y0)*vy)/(vx*vx+vy*vy),0,1),px=x0+vx*tt-en.x,py=y0+vy*tt-en.y;if(px*px+py*py<sq(46+en.r))hurt(en,dmg,pe.id,a.st,200,vx,vy)}
  for(let i=0;i<7;i++)XE.push(Object.assign({k:'gh',x:x0+vx*i/6,y:y0+vy*i/6,t:-i*.03,dur:.5,an},b));P.x=x0+vx;P.y=y0+vy;P.iframes=Math.max(P.iframes,.5);shake(4);sfx('boom')}
 sfx('cast');return true};
const _u2=updateProjs;updateProjs=function(dt){_u2(dt);
 if(P.shl){P.sT=(P.sT===undefined?8:P.sT)-dt;if(P.sT<=0){P.sT=24-4*P.shl;P.iframes=Math.max(P.iframes,1.5);ringFx(P.x,P.y,50,'#9fd8ff',.6,'#fff')}}
 for(const q of XE){
  if(q.k==='met'){q.t+=dt;if(q.t<0)continue;if(!q.boom&&q.t>=q.dur){q.boom=1;hurtArea(q.tx,q.ty,q.r,q.dmg,q.el,q.st,200);if(q.heal)P.hp=Math.min(P.mhp,P.hp+q.heal);ringFx(q.tx,q.ty,q.r*1.2,q.c,.4,q.c2);burst(q.tx,q.ty,14,q.c,190,3);shake(3);sfx('boom')}if(q.boom){q.bt=(q.bt||0)+dt;if(q.bt>.5)q.dead=1}}
  else if(q.k==='spi'){q.t+=dt;q.em-=dt;if(q.em<=0){q.em=.07;for(let i=0;i<q.arms;i++)XE.push({k:'orb',str:1,x:P.x,y:P.y,ang:q.a0+q.t*3.2+i*TAU/q.arms,sp:250,life:1.8,r:8,pierce:1,el:q.el,dmg:q.dmg,st:q.st,c:q.c,c2:q.c2,g:q.g,heal:0,hit:new Set()})}if(q.t>q.life)q.dead=1}
  else if(q.k==='sat'){q.life-=dt;q.ang+=dt*2.2;q.zt-=dt;q.zs=q.zs.filter(z=>(z.t-=dt)>0);
   if(q.zt<=0){q.zt=.55;for(let i=0;i<q.n;i++){const a=q.ang+i*TAU/q.n,sx=P.x+Math.cos(a)*74,sy=P.y+Math.sin(a)*74;let b=null,bd=sq(230);for(const e of enemies){if(e.dead)continue;const d=dist2(sx,sy,e.x,e.y);if(d<bd){bd=d;b=e}}
    if(b){hurt(b,q.dmg,q.el,q.st,40,b.x-sx,b.y-sy);if(q.heal)P.hp=Math.min(P.mhp,P.hp+q.heal*.5);q.zs.push({x0:sx,y0:sy,x1:b.x,y1:b.y,t:.18})}}}if(q.life<=0)q.dead=1}
  else if(q.k==='gh'){q.t+=dt;if(q.t>q.dur)q.dead=1}}
 for(let i=XE.length;i--;)if(XE[i].dead)XE.splice(i,1)};
const _d2=drawGlowLayer;drawGlowLayer=function(){_d2();const g=ctx;g.save();
 for(const q of XE){
  if(q.k==='met'){if(q.t<0)continue;if(!q.boom){const p=q.t/q.dur,x=q.tx-300*(1-p),y=q.ty-560*(1-p);g.lineCap='round';for(const [w,al,col] of [[9,.25,q.c],[3,.8,q.c2]]){g.globalAlpha=al;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x-300*.35,y-560*.35);g.lineTo(x,y);g.stroke()}
    gl(x,y,q.r*.6,q.c,.4);g.globalAlpha=1;glyph(g,q.g,x,y,q.r*.28,q.c,q.c2,T*6)}
   else{const b=q.bt/.5;g.globalAlpha=Math.max(0,1-b);g.strokeStyle=q.c2;g.lineWidth=3;g.beginPath();g.ellipse(q.tx,q.ty,q.r*(.3+.8*eout(b)),q.r*(.3+.8*eout(b))*.6,0,0,TAU);g.stroke();
    for(let i=0;i<7;i++){const a=i*TAU/7+q.tx;glyph(g,q.g,q.tx+Math.cos(a)*q.r*b*1.1,q.ty+Math.sin(a)*q.r*b*.7-Math.sin(b*3.1)*26,6*(1-b),q.c,q.c2,a+b*5)}}}
  else if(q.k==='sat'){const f=Math.min(1,q.life*2);g.globalAlpha=.18*f;g.strokeStyle=q.c2;g.lineWidth=1.5;g.beginPath();g.arc(P.x,P.y,74,0,TAU);g.stroke();
   for(let i=0;i<q.n;i++){const a=q.ang+i*TAU/q.n,x=P.x+Math.cos(a)*74,y=P.y+Math.sin(a)*74;gl(x,y,20,q.c,.28*f);g.globalAlpha=f;glyph(g,q.g,x,y,10,q.c,q.c2,-q.ang*2)}
   for(const z of q.zs){g.globalAlpha=z.t/.18;g.strokeStyle=q.c2;g.lineWidth=2;g.beginPath();g.moveTo(z.x0,z.y0);for(let s=1;s<4;s++)g.lineTo(z.x0+(z.x1-z.x0)*s/4+rnd(-7,7),z.y0+(z.y1-z.y0)*s/4+rnd(-7,7));g.lineTo(z.x1,z.y1);g.stroke()}}
  else if(q.k==='gh'){if(q.t<0)continue;const k=1-q.t/q.dur;g.globalAlpha=k*.45;glyph(g,q.g,q.x,q.y,18*k+4,q.c,q.c2,q.an+q.t*6);gl(q.x,q.y,26,q.c,k*.25)}}
 g.restore();g.globalAlpha=1};
/* --- fusiones nuevas --- */
const fu=(id,a,b,n,c,c2,sym,txt,atk,fam)=>{EL[id]=NEWE(n,c,c2,sym,txt,atk,{hint:FUSEHINT});FAM[id]=fam;REC.push([a,b,id])};
fu('aurora','rayo','luz','Aurora','#6fe0c0','#f2f0b0','star','Luz y electricidad que ciegan y aturden.',[
 pj('Rayo de luz','Proyectil de luz eléctrica que atraviesa y ciega.',{blind:2,stun:.2},{dmg:13,pierce:2,fx:'lance',cd:.9}),ch('Cadena de luz','Rayo que salta entre 6 enemigos y los ciega.',{blind:2},{jumps:5,dmg:20}),
 bm('Haz prismático','Haz de luz que atraviesa y aturde.',{blind:2,stun:.6},{dmg:42,len:400,w:44}),rn('Lluvia de luz','Lluvia de luz por toda la pantalla.',{blind:2.5,stun:.8},{dmg:70,cnt:26,over:3.5,r:80,cd:15})],'light');
fu('sepulcro','tierra','muerte','Sepulcro','#6b7a5a','#c9d6b8','diamond','Tierra de tumbas: debilita, envenena y aplasta.',[
 sk('Lápidas','Lápidas que emergen y aplastan.',{weak:3},{cnt:4,r:50,dmg:26,fx:'spike'}),zn('Fosa','Zona que debilita y envenena.',{poison:3,weak:2},{r:130,tdmg:12,fx:'dune'}),
 sm('Esqueleto','Un guardián de huesos que dispara.',null,{dmg:18}),nv('Onda funeraria','Gran onda funeraria.',{weak:5,stun:1},{cd:15,dmg:110,r:420,kb:260})],'earth');
fu('fenix','fuego','vida','Fénix','#ff8f3a','#ffe0a0','flame','Llamas que renacen: queman y curan.',[
 pj('Pluma ardiente','Pluma de fuego que atraviesa.',{burn:3},{dmg:14,pierce:1}),hl('Renacer','Te curas y quemas a quien te rodea.',{burn:3},{cd:10,pct:.15,dmg:24,r:150}),
 ar('Ala de fuego','Un ala que barre y quema.',{burn:4},{dmg:28,range:190,ang:120}),sw('Fénix de vida','Un fénix cruza la pantalla.',{burn:5},{dmg:90,r:60,trail:{r:42,life:3,tick:.5,tdmg:12,st:{burn:2}}})],'fire');
fu('invierno','hielo','muerte','Invierno eterno','#9fc8e6','#e8f4ff','crescent','Frío de ultratumba: congela y debilita.',[
 pj('Aliento de hielo','Proyectil gélido que debilita.',{freeze:.6,weak:2},{dmg:14,fx:'lance'}),zn('Ventisca','Ventisca que frena y debilita.',{slow:3,weak:2},{r:150,tdmg:14,fx:'hail'}),
 sk('Estacas de hielo','Estacas de hielo del suelo.',{freeze:1},{cnt:5,fx:'icicle'}),fa('Gran helada','Congela y rompe toda la pantalla.',null,{dmg:140})],'ice');
fu('paradoja','tiempo','rayo','Paradoja','#e6c24c','#9fe8ff','clock','Rayos fuera del tiempo.',[
 ch('Eco eléctrico','Rayo que salta y ralentiza.',{slow:2},{jumps:5}),ob('Relojes','Cuatro relojes orbitan y aturden.',{slow:1,stun:.2},{cnt:4}),
 bk('Teletransporte','Te teletransportas dañando.',{stun:.6},{dmg:34}),nv('Onda temporal','Onda que congela el tiempo.',{slow:5,stun:2},{cd:15,dmg:120,r:440})],'elec');
fu('cometa','espacio','fuego','Cometa','#ff9f5a','#a9b8ff','star','Fuego estelar que cae del cielo.',[
 pj('Fragmento de cometa','Proyectil veloz que quema.',{burn:3},{dmg:14,sp:480}),sk('Lluvia de asteroides','Asteroides que caen.',{burn:3},{cnt:4,r:56,dmg:28,fx:'lava'}),
 zn('Estela','Estela que atrae y quema.',{burn:2,slow:2},{r:140,tdmg:14,fx:'cyclone',pull:120}),sw('Cometa gigante','Un cometa gigante cruza.',{burn:5},{dmg:100,r:70,trail:{r:45,life:3,tick:.5,tdmg:12,st:{burn:2}}})],'fire');
/* --- catálogo ampliado de mejoras de nivel --- */
const P2=[{id:'crit',n:'Golpe crítico',d:'+8% de probabilidad de golpe crítico (doble de daño).',g:'star',max:4},{id:'exec',n:'Ejecución',d:'Los enemigos con menos de un 8% de vida mueren al instante (no jefes).',g:'skull',max:4},
 {id:'shield',n:'Escudo mágico',d:'Un escudo te hace invulnerable 1,5 s cada pocos segundos.',g:'shard',max:3},{id:'counter',n:'Contraataque',d:'Al recibir daño liberas una onda que hiere y empuja.',g:'sun',max:3},
 {id:'rage',n:'Rabia',d:'Hasta +20% de daño cuanta menos vida tengas.',g:'flame',max:3},{id:'vamp',n:'Robo de vida',d:'Curas el 2% del daño que haces.',g:'fang',max:3},
 {id:'boom',n:'Muerte explosiva',d:'Los enemigos tienen un 7% de explotar al morir.',g:'bolt',max:4},{id:'kb',n:'Empuje',d:'Tus golpes empujan mucho más.',g:'spiral',max:3},{id:'haste',n:'Impulso',d:'+6% de velocidad y 4% de recarga más rápida.',g:'clock',max:4}];
const _go=genOptions;genOptions=function(){const out=_go();P.p2=P.p2||{};const pool=P2.filter(p=>(P.p2[p.id]||0)<p.max);
 for(let i=0;i<out.length;i++){if(!pool.length)break;if(['up','evo'].includes(out[i].type))continue;if(Math.random()<.65)out[i]={type:'pas2',id:pool.splice(Math.floor(Math.random()*pool.length),1)[0].id}}return out};
const _oi2=optInfo;optInfo=function(o){if(o.type==='pas2'){const p=P2.find(x=>x.id===o.id);return{tag:'Mejora especial',title:`${p.n} (${(P.p2[p.id]||0)+1}/${p.max})`,txt:p.d,img:runeURL(300+P2.indexOf(p),'#c9a24a'),col:'#e0c27a'}}return _oi2(o)};
const _ao=applyOption;applyOption=function(o){if(o.type!=='pas2')return _ao(o);P.p2=P.p2||{};P.p2[o.id]=(P.p2[o.id]||0)+1;
 switch(o.id){case'crit':P.crit=(P.crit||0)+.08;break;case'exec':P.exec=(P.exec||0)+.08;break;case'shield':P.shl=(P.shl||0)+1;break;case'counter':P.ctr=(P.ctr||0)+1;break;case'rage':P.rage=(P.rage||0)+.2;break;case'vamp':P.vamp=(P.vamp||0)+.02;break;case'boom':P.boom=(P.boom||0)+.07;break;case'kb':P.kbB=(P.kbB||0)+.35;break;case'haste':P.sp*=1.06;P.cdM*=.96}};
const _hu=hurt;hurt=function(e,dmg,el,st,kb,dx,dy){if(P&&e&&!e.dead){if(P.rage)dmg*=1+P.rage*(1-P.hp/P.mhp);if(P.exec&&!e.boss&&!e.mini&&!e.immortal&&e.hp<e.mhp*P.exec)dmg=Math.max(dmg,e.hp+1);
 if(P.crit&&Math.random()<P.crit){dmg*=2;floatTxt(e.x,e.y-e.r-8,'¡Crítico!','#ffd24a',12,.6)}if(P.kbB)kb=(kb||0)+60*P.kbB;if(P.vamp)P.hp=Math.min(P.mhp,P.hp+Math.min(dmg,200)*P.vamp)}return _hu(e,dmg,el,st,kb,dx,dy)};
const _ke=killEnemy;killEnemy=function(e,el){const was=e.dead;_ke(e,el);if(!was&&e.dead&&P.boom&&Math.random()<P.boom){hurtArea(e.x,e.y,75,24*P.dmgM,el,null,150);ringFx(e.x,e.y,75,'#ff9a3d',.3,'#ffe0a0');burst(e.x,e.y,8,'#ff9a3d',150,3)}};
const _dm=damagePlayer;damagePlayer=function(d){const b=P.hp;_dm(d);if(P.ctr&&P.hp<b){hurtArea(P.x,P.y,120+30*P.ctr,25*P.ctr*P.dmgM,P.els[0]?P.els[0].id:'fuego',null,320);ringFx(P.x,P.y,130,'#ffe9a8',.4,'#fff')}};

/* ===== PARCHE 3: 5 estilos nuevos de ataque, animaciones mejoradas ===== */
const EXD3={
 fuego:['Mina de fuego','Siembra minas ardientes que explotan cuando un enemigo se acerca.','mine','flame',{cd:7,dmg:40,n:3,r:80,st:{burn:3}}],
 agua:['Gota rebotante','Una gran gota que rebota de enemigo en enemigo.','bounce','drop',{cd:5,dmg:14,n:5,st:{wet:3}}],
 tierra:['Fisura de roca','Una grieta avanza y revienta el suelo en línea recta.','fissure','shard',{cd:6.5,dmg:30,n:8,r:46,st:{stun:.6}}],
 viento:['Corte de viento','Dos cortes en cruz que atraviesan todo.','slash','spiral',{cd:5,dmg:20,n:2,r:70}],
 rayo:['Chispa guardiana','Una chispa viva te acompaña y dispara a los enemigos.','fam','bolt',{cd:12,dmg:12,life:10,st:{stun:.2}}],
 sangre:['Sangre rebotante','Una gota de sangre que rebota y te cura.','bounce','fang',{cd:5,dmg:15,n:5,heal:1,st:{weak:2}}],
 oscuridad:['Trampa de sombra','Trampas oscuras que debilitan al explotar.','mine','moon',{cd:7,dmg:38,n:3,r:80,st:{weak:3}}],
 luz:['Corte de luz','Cortes de luz que atraviesan y ciegan.','slash','star',{cd:5,dmg:20,n:2,r:70,st:{blind:2}}],
 espacio:['Fisura espacial','Una línea de portales que revienta el espacio.','fissure','star',{cd:6.5,dmg:30,n:8,r:46,st:{slow:2}}],
 tiempo:['Reloj guardián','Un reloj vivo te sigue y frena a los enemigos.','fam','clock',{cd:12,dmg:11,life:10,st:{slow:2}}],
 cristal:['Mina de cristal','Cristales que estallan cuando se acerca un enemigo.','mine','shard',{cd:7,dmg:38,n:3,r:75,st:{stun:.6}}],
 naturaleza:['Raíces en línea','Una línea de raíces brota del suelo y envenena.','fissure','leaf',{cd:6.5,dmg:26,n:8,r:44,st:{root:1.6,poison:3}}],
 vida:['Hada guardiana','Un hada te acompaña, dispara y te cura.','fam','heart',{cd:12,dmg:9,life:10,heal:.6}],
 muerte:['Guadaña','Dos tajos de guadaña que debilitan.','slash','skull',{cd:5,dmg:22,n:2,r:75,st:{weak:3}}]};
for(const id in EXD3){if(!EX[id])continue;const d=EXD3[id];EX[id].push(mkX(d));EL[id].atk=EL[id].atk.slice(0,4).concat(EX[id])}
const _c3=castAttack;castAttack=function(pe,idx){const a=EL[pe.id].atk[idx];if(!a||a.k!=='x'||!['fissure','bounce','fam','mine','slash'].includes(a.v))return _c3(pe,idx);
 const e=EL[pe.id],dmg=a.dmg*dmgMultEl(pe.id),ar=P.areaM,b={el:pe.id,dmg,st:a.st,c:e.c,c2:e.c2,g:a.g,heal:a.heal||0},t=near[0],an=t?Math.atan2(t.y-P.y,t.x-P.x):P.dir;
 if(a.v==='fissure'){for(let i=0;i<a.num;i++)XE.push(Object.assign({k:'pit',x:P.x+Math.cos(an)*(70+i*52),y:P.y+Math.sin(an)*(70+i*52),t:-i*.07,delay:.3,r:a.r*ar},b))}
 else if(a.v==='bounce')XE.push(Object.assign({k:'orb',x:P.x,y:P.y,ang:an,sp:470,life:4,r:15,pierce:a.num+P.extra,hit:new Set()},b));
 else if(a.v==='fam'){for(let i=XE.length;i--;)if(XE[i].k==='fam'&&XE[i].el===pe.id)XE.splice(i,1);XE.push(Object.assign({k:'fam',life:a.life,ang:rnd(0,TAU),ft:.3},b))}
 else if(a.v==='mine'){for(let i=0;i<a.num+(P.extra>1?1:0);i++){const m=rnd(0,TAU),d=rnd(50,150);XE.push(Object.assign({k:'min',x:P.x+Math.cos(m)*d,y:P.y+Math.sin(m)*d,t:0,life:12,r:a.r*ar},b))}}
 else for(let i=0;i<a.num;i++){const o=(i-(a.num-1)/2)*.7;XE.push(Object.assign({k:'sla',x:P.x,y:P.y,ang:an+o,t:0,life:.8,r:a.r*ar,hit:new Set(),h:[]},b))}
 sfx('cast');return true};
const _u3=updateProjs;updateProjs=function(dt){_u3(dt);
 for(const q of XE){
  if(q.k==='orb'){(q.tr=q.tr||[]).push({x:q.x,y:q.y});if(q.tr.length>9)q.tr.shift()}
  else if(q.k==='rot'){if(Math.random()<.6){const a=q.ang+Math.floor(Math.random()*q.arms)*TAU/q.arms,d=Math.random()*q.len;addPart(P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,0,0,.4,2.5,q.c)}}
  else if(q.k==='fam'){q.life-=dt;q.ang+=dt*1.6;q.fx=P.x+Math.cos(q.ang)*56;q.fy=P.y+Math.sin(q.ang)*40-18;q.ft-=dt;
   if(q.ft<=0){let b=null,bd=sq(380);for(const e of enemies){if(e.dead)continue;const d=dist2(q.fx,q.fy,e.x,e.y);if(d<bd){bd=d;b=e}}
    if(b){q.ft=.65;XE.push({k:'orb',x:q.fx,y:q.fy,ang:Math.atan2(b.y-q.fy,b.x-q.fx),sp:400,life:1.6,r:7,pierce:0,el:q.el,dmg:q.dmg,st:q.st,c:q.c,c2:q.c2,g:q.g,heal:q.heal,hit:new Set()})}else q.ft=.2}
   if(q.life<=0)q.dead=1}
  else if(q.k==='min'){q.t+=dt;q.life-=dt;if(q.t>.6)for(const e of enemies){if(!e.dead&&dist2(q.x,q.y,e.x,e.y)<sq(q.r*.6+e.r)){q.boom=1;break}}
   if(q.boom){hurtArea(q.x,q.y,q.r,q.dmg,q.el,q.st,180);ringFx(q.x,q.y,q.r*1.3,q.c,.4,q.c2);burst(q.x,q.y,14,q.c,180,3);shake(3);sfx('boom');q.dead=1}else if(q.life<=0)q.dead=1}
  else if(q.k==='sla'){q.t+=dt;q.x+=Math.cos(q.ang)*520*dt;q.y+=Math.sin(q.ang)*520*dt;q.h.push({x:q.x,y:q.y});if(q.h.length>5)q.h.shift();
   for(const e of enemies){if(e.dead||q.hit.has(e))continue;if(dist2(q.x,q.y,e.x,e.y)<sq(q.r+e.r)){q.hit.add(e);hurt(e,q.dmg,q.el,q.st,200,Math.cos(q.ang),Math.sin(q.ang))}}if(q.t>q.life)q.dead=1}}
 for(let i=XE.length;i--;)if(XE[i].dead)XE.splice(i,1)};
const _d3=drawGlowLayer;drawGlowLayer=function(){_d3();const g=ctx;g.save();g.lineCap='round';
 for(const q of XE){
  if(q.k==='orb'&&q.tr){const n=q.tr.length;for(let j=1;j<n;j++){g.globalAlpha=j/n*.4;g.strokeStyle=j%2?q.c2:q.c;g.lineWidth=j/n*q.r*1.2;g.beginPath();g.moveTo(q.tr[j-1].x,q.tr[j-1].y);g.lineTo(q.tr[j].x,q.tr[j].y);g.stroke()}}
  else if(q.k==='ring'&&q.t>=0){const p=q.t/q.dur,R=q.r*eout(p),al=1-p*.85,gr=g.createRadialGradient(P.x,P.y,R*.55,P.x,P.y,R);gr.addColorStop(0,rgba(q.c,0));gr.addColorStop(1,rgba(q.c,.18*al));g.globalAlpha=1;g.fillStyle=gr;g.beginPath();g.arc(P.x,P.y,R,0,TAU);g.fill();
   g.strokeStyle=q.c2;g.lineWidth=1.5;g.globalAlpha=al*.7;for(let i=0;i<16;i++){const a=T*.8+i*TAU/16;g.beginPath();g.moveTo(P.x+Math.cos(a)*R*.88,P.y+Math.sin(a)*R*.88);g.lineTo(P.x+Math.cos(a)*R*1.04,P.y+Math.sin(a)*R*1.04);g.stroke()}}
  else if(q.k==='pit'&&q.t>=0&&!q.boom){const k=Math.min(1,q.t/q.delay);g.strokeStyle=q.c2;g.lineWidth=1.5;g.globalAlpha=.25+.4*k;g.beginPath();g.arc(q.x,q.y,q.r*(1.3-.7*k),0,TAU);g.stroke();
   g.beginPath();for(let i=0;i<3;i++){const a=T*2+i*TAU/3,r=q.r*.55*(.5+.5*k);i?g.lineTo(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r):g.moveTo(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r)}g.closePath();g.stroke();
   for(let i=0;i<12;i++){const a=-T+i*TAU/12;g.beginPath();g.moveTo(q.x+Math.cos(a)*q.r*.62,q.y+Math.sin(a)*q.r*.62);g.lineTo(q.x+Math.cos(a)*q.r*.7,q.y+Math.sin(a)*q.r*.7);g.stroke()}}
  else if(q.k==='sat'&&q.n>2){const f=Math.min(1,q.life*2);g.globalAlpha=.14*f;g.strokeStyle=q.c;g.lineWidth=1.5;g.beginPath();for(let i=0;i<q.n;i++){const a=q.ang+i*TAU/q.n,x=P.x+Math.cos(a)*74,y=P.y+Math.sin(a)*74;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.stroke()}
  else if(q.k==='fam'&&q.fx!==undefined){const f=Math.min(1,q.life*2),bob=Math.sin(T*6)*3,fl=Math.sin(T*14)*.5;g.globalAlpha=.8*f;g.strokeStyle=q.c2;g.lineWidth=2;for(const s of[-1,1]){g.beginPath();g.ellipse(q.fx+s*9,q.fy+bob-2,10,5,s*(.5+fl),0,TAU);g.stroke()}
   gl(q.fx,q.fy+bob,22,q.c,.28*f);g.globalAlpha=f;glyph(g,q.g,q.fx,q.fy+bob,11,q.c,q.c2,Math.sin(T*3)*.4)}
  else if(q.k==='min'){const k=Math.min(1,q.t/.6),pu=Math.sin(T*6)*.5+.5;g.globalAlpha=.3+.4*k;g.strokeStyle=q.c2;g.lineWidth=1.5;g.setLineDash([4,5]);g.beginPath();g.arc(q.x,q.y,q.r*.6,0,TAU);g.stroke();g.setLineDash([]);gl(q.x,q.y,26,q.c,.1+.18*k*pu);g.globalAlpha=.5+.5*k;glyph(g,q.g,q.x,q.y,9+pu*2*k,q.c,q.c2,T)}
  else if(q.k==='sla'){const f=1-q.t/q.life,R=q.r*1.1;q.h.forEach((p,j)=>{g.globalAlpha=f*(j/q.h.length)*.35;g.strokeStyle=q.c;g.lineWidth=4;g.beginPath();g.arc(p.x-Math.cos(q.ang)*q.r*.5,p.y-Math.sin(q.ang)*q.r*.5,R,q.ang-.95,q.ang+.95);g.stroke()});
   g.globalAlpha=f;g.strokeStyle=q.c2;g.lineWidth=7*f+2;g.beginPath();g.arc(q.x-Math.cos(q.ang)*q.r*.5,q.y-Math.sin(q.ang)*q.r*.5,R,q.ang-1,q.ang+1);g.stroke();g.strokeStyle=q.c;g.lineWidth=3;g.beginPath();g.arc(q.x-Math.cos(q.ang)*q.r*.5,q.y-Math.sin(q.ang)*q.r*.5,R*.82,q.ang-.85,q.ang+.85);g.stroke();gl(q.x,q.y,q.r,q.c,.18*f)}}
 g.restore();g.globalAlpha=1};

