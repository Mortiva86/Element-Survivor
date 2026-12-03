/* =====================================================================
   5. SONIDO (sintetizado con WebAudio, todo original)
   ===================================================================== */
let AC=null,master=null,droneG=null;const lastSfx={};
function audioInit(){if(AC){if(AC.state==='suspended')AC.resume();return}
 try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=save.opt.vol;master.connect(AC.destination);
  droneG=AC.createGain();droneG.gain.value=.05;droneG.connect(master);
  [55,55.7,82.4].forEach(f=>{const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=f;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=180;o.connect(lp);lp.connect(droneG);o.start()});
 }catch(e){AC=null}}
function tone(f,d,type,vol,slide){if(!AC)return;try{const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);
 if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}catch(e){}}
function sfx(n){if(!AC||save.opt.vol<=0)return;const now=performance.now(),gap=n==='hit'?70:n==='gem'?45:n==='kill'?50:n==='cast'?90:20;
 if(lastSfx[n]&&now-lastSfx[n]<gap)return;lastSfx[n]=now;
 switch(n){
  case 'hit':tone(180+Math.random()*60,.06,'square',.04,-80);break;
  case 'kill':tone(120,.1,'triangle',.06,-60);break;
  case 'gem':tone(660+Math.random()*200,.07,'sine',.05,200);break;
  case 'cast':tone(300,.12,'sawtooth',.035,300);break;
  case 'hurt':tone(90,.22,'sawtooth',.12,-40);break;
  case 'level':[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.25,'triangle',.12),i*90));break;
  case 'ult':tone(80,.9,'sawtooth',.2,500);tone(160,.9,'square',.07,900);break;
  case 'boss':tone(55,1.4,'sawtooth',.2,-10);tone(58,1.4,'square',.08);break;
  case 'fusion':[392,523,659,880].forEach((f,i)=>setTimeout(()=>tone(f,.3,'sine',.12,60),i*70));break;
  case 'click':tone(420,.05,'triangle',.06);break;
  case 'boom':tone(70,.35,'sawtooth',.14,-30);break;
 }}
function setVolume(v){save.opt.vol=v;if(master)master.gain.value=v}

