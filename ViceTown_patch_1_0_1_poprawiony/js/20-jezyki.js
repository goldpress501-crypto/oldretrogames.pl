(()=>{if(!matchMedia('(pointer:coarse)').matches)return;
lock=()=>document.body.classList.add('play');
const css=document.createElement('style');css.textContent=`#hud{display:none}#tc,#tc *{touch-action:none;user-select:none;-webkit-user-select:none}
#tc{position:fixed;inset:0;z-index:5;display:none}.tb{position:absolute;width:46px;height:46px;border-radius:50%;background:#14213db3;border:2px solid #ffffff73;box-shadow:0 3px 10px #0007;color:#fff;font:700 20px sans-serif;display:grid;place-content:center}.tb:active{transform:scale(.9);background:#ff4f87cc}
#js{position:absolute;width:132px;height:132px;border-radius:50%;border:2px solid #fff5;background:#0003;left:calc(20px + env(safe-area-inset-left));bottom:20px}#jk{position:absolute;left:38px;top:38px;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#b9c4d8);box-shadow:0 3px 10px #0008}
#rot{position:fixed;inset:0;z-index:200;background:#14213d;color:#fff;font:700 22px sans-serif;text-align:center;display:none;place-content:center}@media(orientation:portrait){#rot{display:grid}}`;document.head.appendChild(css);
const el=(par,id,cls,txt)=>{const d=document.createElement('div');d.id=id;d.className=cls;d.textContent=txt;par.appendChild(d);return d};
el(document.body,'rot','','📱↻ Obróć telefon poziomo');
const tc=el(document.body,'tc','',''),js=el(tc,'js','',''),jk=el(js,'jk','','');
const key=(c,t='keydown')=>dispatchEvent(new KeyboardEvent(t,{code:c,key:c}));
const move=(x,y,run)=>{window.JOY=x||y?{x,y}:null;K.KeyA=x<-.5;K.KeyD=x>.5;K.KeyW=y<-.3;K.KeyS=y>.45;K.ShiftLeft=run&&!drive};
let jid=null,lid=null,lx=0,ly=0;
function stick(e){const r=js.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/54,y=(e.clientY-r.top-r.height/2)/54;const l=Math.hypot(x,y),m=Math.max(1,l);x/=m;y/=m;jk.style.transform=`translate(${x*40}px,${y*40}px)`;move(x,y,l>1.35)}
let lastLook=0;function look(dx,dy){if(((MS.cut||MS.lock||window.LOCK)&&!window.SIT)||(MS.talking()&&!drive))return;const s=drag?.0022:.0034;lastLook=performance.now();if(drive)orbit-=dx*s;else dir-=dx*s;pitch=Math.max(-1.3,Math.min(.9,pitch-dy*s))}
const fire=on=>{if(on)ren.domElement.onmousedown({button:0});else trigger=false};
js.onpointerdown=e=>{e.stopPropagation();jid=e.pointerId;js.setPointerCapture(jid);stick(e)};js.onpointermove=e=>{if(e.pointerId==jid)stick(e)};
js.onpointerup=js.onpointercancel=()=>{jid=null;jk.style.transform='';move(0,0,false)};
tc.onpointerdown=e=>{if(e.target!==tc)return;lid=e.pointerId;lx=e.clientX;ly=e.clientY;tc.setPointerCapture(lid)};
tc.onpointermove=e=>{if(e.pointerId!=lid)return;look(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY};
function btn(t,right,edge,size,down,up,top){const b=el(tc,'','tb',t);b.style.cssText=`right:calc(${right}px + env(safe-area-inset-right));${top?'top':'bottom'}:${edge}px;width:${size}px;height:${size}px`;let x,y;
b.onpointerdown=e=>{e.stopPropagation();e.preventDefault();b.setPointerCapture(e.pointerId);x=e.clientX;y=e.clientY;down()};
b.onpointermove=e=>{if(!b.hasPointerCapture(e.pointerId))return;look(e.clientX-x,e.clientY-y);x=e.clientX;y=e.clientY};
b.onpointerup=b.onpointercancel=()=>up&&up()}
const tap=c=>()=>{key(c);key(c,'keyup')};
/* duży przycisk akcji: działa przy puszczeniu palca, więc telefon pozwala włączyć muzykę */
const actB=el(tc,'','tb','');actB.style.cssText='left:50%;bottom:14px;transform:translateX(-50%);width:auto;height:auto;padding:13px 20px;border-radius:30px;font:700 17px sans-serif;white-space:nowrap;display:none';let act=null;
actB.onpointerdown=e=>{e.stopPropagation();e.preventDefault()};actB.onpointerup=e=>{e.stopPropagation();audio();if(act)act[1]()};
btn('🔫',24,62,64,()=>fire(true),()=>fire(false));
btn('🎯',98,36,48,()=>drag=!drag);
btn('✋',98,96,46,tap('KeyF'));
const jumpB=el(tc,'','tb','');tc.removeChild(jumpB);btn('⤒',24,8,48,()=>{key('Space')},()=>key('Space','keyup'));const hornB=tc.lastChild;
btn('✋P',160,36,48,()=>K.ShiftRight=true,()=>K.ShiftRight=false);const brakeB=tc.lastChild;let wasDrive=null,unlocked=false;
/* radio na telefonie: dotknięcie = następna stacja; dźwięk odblokowuje się przy puszczeniu palca */
btn('📻',188,8,44,()=>{},()=>{audio();tune(station+1);radioSync(station);const cur=SONGS[station]&&SONGS[station][SONGNR[station]];
if(!unlocked){unlocked=true;for(const l of Object.values(SONGS))for(const a of l)if(a!==cur){a.muted=true;const p=a.play();if(p)p.then(()=>a.pause()).catch(()=>{}).finally(()=>a.muted=false)}}
if(cur){cur.muted=false;cur.play().catch(()=>{unlocked=false})}
say(station<0?'📻 Radio wyłączone':'📻 '+STATIONS[station].n+(songTitle()?' · ♪ '+songTitle():''),2.5)},true);const radioB=tc.lastChild;
btn('🔁',30,136,42,()=>cycle(1));
btn('R',82,152,38,tap('KeyR'));
btn('☰',12,8,36,()=>toggle(true),null,true);
btn('🎥',56,8,36,tap('KeyV'),null,true);
btn('🗺',100,8,36,tap('Escape'),null,true);
btn('📱',144,8,36,tap('ArrowUp'),null,true);
/* wspomaganie celowania: obraca postać w stronę najbliższego celu */
let last=performance.now();
(function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;
const on=started&&!paused&&!panel&&!talk&&!mapOpen;tc.style.display=on?'block':'none';
if(!!drive!==wasDrive){wasDrive=!!drive;brakeB.style.display=radioB.style.display=drive?'grid':'none';hornB.textContent=drive?'📯':'⤒';K.ShiftLeft=K.ShiftRight=false}
act=on&&window.ACT?window.ACT():null;actB.style.display=act?'block':'none';if(act&&actB.textContent!==act[0])actB.textContent=act[0];
if(drive&&now-lastLook>1200)orbit*=Math.exp(-dt*3);
if(!on){if(jid!=null){jid=null;jk.style.transform='';move(0,0,false)}trigger=false}
else if(!drive&&weapon!='fist'&&(drag||trigger)){let best=null,bd=.45;for(const p of[...cops,...rob.guards,...peds.filter(q=>q.gang)]){if(p.dead||p.down>0||!p.g.visible)continue;const x=p.g.position.x-pos.x,z=p.g.position.z-pos.z;if(Math.hypot(x,z)>45)continue;const a=Math.atan2(Math.sin(Math.atan2(x,z)-dir),Math.cos(Math.atan2(x,z)-dir));if(Math.abs(a)<bd){bd=Math.abs(a);best=a}}if(best!=null)dir+=best*Math.min(1,dt*6)}
requestAnimationFrame(frame)})(last);
$('start').addEventListener('click',()=>{const d=document.documentElement;d.requestFullscreen?.().then(()=>screen.orientation.lock?.('landscape')).catch(()=>{})});
})();
