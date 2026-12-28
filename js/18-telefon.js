{const css=document.createElement('style');css.textContent=`#ph,#bx{position:fixed;display:none;z-index:30;font:14px Rubik,system-ui,sans-serif;color:#fff}
#ph{top:12px;right:12px;width:290px;height:min(580px,92vh,calc(100vh - 42px));border:9px solid #15151b;border-radius:38px;background:linear-gradient(160deg,#2b1d5c,#b8337a,#ff9a62);box-shadow:0 12px 40px #000a;overflow:hidden;flex-direction:column}
#ph button,#bx button{border:0;border-radius:14px;padding:11px;margin:4px;background:#ffffff26;color:#fff;font:600 14px inherit;cursor:pointer}#ph .s{flex:1;overflow:auto;padding:8px;display:flex;flex-direction:column}
#ph .g{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:24px}#ph .g button{margin:0;padding:8px 0;font-size:22px;background:none}#ph .g span{display:block;font-size:10px;margin-top:4px}#ph canvas{width:100%;border-radius:14px;flex:none;margin-bottom:8px}
#bx{inset:0;background:#0b0820ee;place-content:center;text-align:center}#bx canvas{width:min(90vw,640px)}
.gcall{position:fixed;right:14px;bottom:14px;width:236px;height:min(430px,82vh);display:flex;flex-direction:column;border:9px solid #15151b;border-radius:38px;background:linear-gradient(160deg,#2b1d5c,#b8337a,#ff9a62);box-shadow:0 12px 40px #000a;color:#fff;font:600 15px Rubik,system-ui,sans-serif;z-index:31;overflow:hidden;animation:gup .45s ease-out,gbuzz 1.6s .45s infinite}
.gcall.on{animation:none}.gcall .notch{width:84px;height:18px;margin:0 auto;background:#15151b;border-radius:0 0 12px 12px;flex:none}.gcall .bar{display:flex;justify-content:space-between;padding:0 14px;font-size:11px;margin-top:-13px}
.gcall .who{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}.gcall img{width:104px;height:104px;max-height:28vh;border-radius:50%;background:#dfe3ea;object-fit:cover}.gcall b{font-size:23px}.gcall small{opacity:.8}
.gcall .row{display:flex;justify-content:space-around;padding:6px 0}.gcall button{width:56px;height:56px;border-radius:50%;border:0;padding:0;cursor:pointer;display:grid;place-items:center}.gcall .hint{font-size:9px;text-align:center;opacity:.75;padding:0 4px 8px}
@keyframes gup{from{transform:translateY(110%)}}@keyframes gbuzz{0%,30%,100%{transform:none}5%,15%,25%{transform:translateX(-3px) rotate(-1deg)}10%,20%{transform:translateX(3px) rotate(1deg)}}`;document.head.appendChild(css);
const el=(t,p,x,f)=>{const e=document.createElement(t);if(x)e.textContent=x;if(f)e.onclick=f;p.appendChild(e);return e};
const ph=el('div',document.body);ph.id='ph';const top=el('div',ph);top.style.cssText='text-align:center;padding:6px;background:#0006';const scr=el('div',ph);scr.className='s';el('button',ph,'⌂ Menu',()=>call?0:home());const xb=el('button',top,'✕ Zamknij',()=>close());xb.style.cssText='display:block;width:calc(100% - 8px);padding:7px;background:#e63946';
let open=false,call=null,feed=null,T=0,ringT=0,timer=0,called=false,ring=0,again=0;try{ring=+localStorage.swRing||0}catch(e){}
const msgs={Mama:['Synku, zjadłeś coś dzisiaj?'],GottaStral:['Zapisz mój numer, ziomal.'],Kacper:['Idziemy dziś na boks?'],Olek:['Widziałeś diabelski młyn w Biegunce?'],Policja:['Komunikat: zwolnij na drogach wybrzeża.']};
{const d=savedAt?.phone;if(d){for(const n in msgs)if(Array.isArray(d.msgs?.[n]))msgs[n]=d.msgs[n];called=!!d.called;if(called)setTimeout(()=>MS.meet(),1500)}}
window.gottSms=t=>{msgs.GottaStral.push(t);say('💬 SMS od: GottaStral',4)};
window.phoneData=()=>{const m={};for(const n in msgs)m[n]=msgs[n].slice(-20);return{msgs:m,called:called&&!again&&!call}};
const RINGS=[['Klasyczny',[880,0,880,0]],['Neon',[523,659,784,1047]],['Tropik',[659,880,740,988]],['Retro',[392,392,523,392]]];
const play=i=>{audio();RINGS[i][1].forEach((f,k)=>f&&tone(f,AC.currentTime+k*.18,.16,'square',.12,master))};
function show(){if(open)return;open=true;paused=true;free();for(const k in K)K[k]=false;ph.style.display='flex';home()}
function close(){open=false;feed=null;ph.style.display='none';paused=false;lock()}
function page(t){scr.textContent='';feed=null;if(t)el('h3',scr,t)}
function home(){page();const g=el('div',scr);g.className='g';[['📞','Telefon',phone],['📰','Wiadomości',news],['🌐','Internet',net],['💬','SMS',sms]].forEach(([i,n,f])=>{const x=el('button',g,i,f);el('span',x,n)})}
function news(){page('Wiadomości');el('p',scr,'Nowy diabelski młyn w Biegunce Tomasza Perły!');el('p',scr,'W Biegunce posadzili nową trawę.')}
function phone(){page('Kontakty');el('button',scr,'🧢 GottaStral — zadzwoń',()=>{page('Dzwonię: GottaStral…');let n=0;const me=setInterval(()=>{if(!scr.textContent.includes('Dzwonię'))return clearInterval(me);audio();tone(425,AC.currentTime,1,'sine',.1,master);if(++n>4){clearInterval(me);page('GottaStral nie odbiera.')}},1500)});el('small',scr,'Reszta kontaktów na razie tylko pisze SMS-y.')}
function sms(){page('SMS');for(const n in msgs)el('button',scr,n+': '+msgs[n].at(-1),()=>chat(n))}
function chat(n){page(n);for(const m of msgs[n])el('p',scr,m);for(const r of['Spoko 👍','Zaraz będę','Nie teraz'])el('button',scr,r,()=>{msgs[n].push('Yung Adisz: '+r);save();chat(n)})}
function settings(){page('Dzwonek');RINGS.forEach((r,i)=>el('button',scr,(i==ring?'✔ ':'')+r[0],()=>{ring=i;try{localStorage.swRing=i}catch(e){}play(i);settings()}))}
function net(){page('Internet');el('button',scr,'🎵 ClipTok',clips);}
const V=[['🐬','Delfin robi salto'],['🛹','Trik na deskorolce'],['🐈','Kot kontra ogórek'],['🍔','Burger gigant'],['🕺','Taniec na plaży'],['🚗','Maluch po tuningu'],['🦜','Gadająca papuga'],['🏄','Fala życia'],['🎸','Solo na dachu'],['🌅','Zachód nad przystanią']];
function clips(){page();feed=[];V.forEach(([ic,t],i)=>{const c=el('canvas',scr);c.width=270;c.height=440;feed.push([c,ic,t,i])})}
(function anim(n){requestAnimationFrame(anim);if(!feed)return;const t=n/1000;for(const[c,ic,txt,i]of feed){const x=c.getContext('2d');x.fillStyle='hsl('+(i*36+t*8)+',65%,35%)';x.fillRect(0,0,270,440);for(let k=0;k<14;k++){x.fillStyle='#ffffff22';x.beginPath();x.arc((k*67+t*30*(1+i%3))%300-15,(k*97)%440,8+k%5*5,0,7);x.fill()}
x.save();x.translate(135+Math.sin(t*2+i)*50,210+Math.abs(Math.sin(t*4+i))*-60);x.rotate(i%2?t*2:Math.sin(t*5)*.4);x.font='90px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(ic,0,0);x.restore();x.fillStyle='#fff';x.font='bold 17px sans-serif';x.textAlign='left';x.fillText(txt,12,400);x.fillText('♥ '+(i*731+120),12,424)}})(0);
let cw=null,face_=null;const sub=document.createElement('div');
sub.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);max-width:80vw;padding:8px 16px;border-radius:8px;background:#000b;color:#fff;font:600 18px Rubik,sans-serif;text-align:center;z-index:5;display:none;pointer-events:none';document.body.append(sub);
function faceOf(look_){const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(192,192);const S_=new THREE.Scene(),o=person(look_).g,c=new THREE.PerspectiveCamera(32,1,.1,30),d=new THREE.DirectionalLight(0xffffff,.7);
S_.add(o,new THREE.AmbientLight(0xffffff,.7),d);d.position.set(1,3,4);const y=new THREE.Box3().setFromObject(o).max.y-.5;c.position.set(0,y+.05,2.5);c.lookAt(0,y,0);r.render(S_,c);const url=r.domElement.toDataURL();r.dispose();r.forceContextLoss();return url}
function portrait(){return face_||(face_=faceOf(window.GOTT))}
function hangUp(){if(cw)cw.remove();cw=null;sub.style.display='none';call=null}
function ringIn(){hangUp();call={t:0};ringT=0;cw=document.createElement('div');cw.className='gcall';
cw.innerHTML='<div class="notch"></div><div class="bar"><span>9:41</span><span>▂▄▆ 🔋</span></div><div class="who"><img alt="GottaStral"><b>GottaStral</b><small>dzwoni…</small></div><div class="row"></div><div class="hint">Enter / ↑ — odbierz · Backspace — rozłącz</div>';
cw.querySelector('img').src=portrait();const row=cw.querySelector('.row');
for(const[col,rot,fn,name]of[['#22b24c',0,answer,'Odbierz'],['#e0353f',135,decline,'Rozłącz']]){const q=document.createElement('button');q.setAttribute('aria-label',name);q.style.background=col;
q.innerHTML='<svg viewBox="0 0 24 24" width="28" height="28" style="transform:rotate('+rot+'deg)"><path fill="#fff" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.3 0 .7-.2 1z"/></svg>';q.onclick=fn;row.append(q)}
document.body.append(cw)}
function decline(){if(!call)return;const was=call.on;adiszStop();hangUp();if(was)arrange();else again=60}
function arrange(){msgs.GottaStral.push('Czekam na przystanku w centrum.');MS.meet();say('📍 Spotkaj się z GottaStralem na przystanku w centrum (niebieskie G na mapie, klawisz M)',6)}
function answer(){if(!call||call.on)return;const me=call;me.on=true;cw.classList.add('on');cw.querySelector('small').textContent='w trakcie rozmowy';cw.querySelector('.row').firstChild.style.display='none';cw.querySelector('.hint').textContent='Backspace — rozłącz';
const say_=(who,t,d)=>setTimeout(()=>{if(call!==me)return;sub.textContent=who+': '+t;sub.style.display='block';adisz(t)},d);
say_('GottaStral','Stary, spotkajmy się na przystanku w centrum, mamy do pogadania.',300);say_('Yung Adisz','Spoko, siema.',4000);
setTimeout(()=>{if(call!==me)return;hangUp();arrange()},7500)}
addEventListener('keydown',e=>{if(!call||open||paused)return;if(e.code=='Enter')answer();else if(e.code=='Backspace'){e.preventDefault();decline()}});
/* przystań */
{const b=new Bag();b.box('#a9713f',372,.25,60,24,.3,10);for(let z=40;z<=80;z+=20){b.box('#8a5a30',392,.3,z,22,.3,3);b.box('#fff',405,.9,z+4,9,1.2,3.4);b.box(z%40?'#ff4f87':'#22c1c3',403,2,z+4,3,1,2.4);b.cyl('#ddd',407,4,z+4,.12,6)}b.mesh(VC,sc)}
/* atrakcje w Biegunce: ring i diabelski młyn */
/* trawa w Tomaszowie: taka sama jak w głównym mieście */
{const m=new THREE.MeshLambertMaterial({color:0x58b35e}),lay=(x1,z1,x2,z2,y)=>{const o=0;grass((x1+x2)/2,y,(z1+z2)/2,x2-x1,z2-z1)};
lay(-704,-61,-536,-11,.08);lay(-697,8,-660,60,.04);lay(-620,8,-537,60,.04);lay(-660,48,-620,60,.04);
const tf=[];for(let i=0;i<3600;i++){const north=i%2,x=north?R(-702,-538):R(-695,-539),z=north?R(-59,-13):R(13,58);
if(DOM.near(x,z))continue;if(north?Math.hypot(x+652,z+28)<8||Math.hypot(x+665,z+54)<3||Math.abs(x+620)<7&&z>-32&&z<-16:x>-662&&x<-618&&z<50)continue;tf.push([x,north?.08:.04,z,R(0,6),R(.7,1.7)])}inst(tuftGeo,VC,tf)}
/* chodnik w Tomaszowie: ceglana jodełka z kremową obwódką */
{const walk=paint(256,256,g=>{g.fillStyle='#e9d8b4';g.fillRect(0,0,256,256);for(let y=-1;y<8;y++)for(let x=-1;x<8;x++){g.fillStyle=['#c2643f','#b5563a','#cf7750','#a94f38'][(x*3+y*5+16)%4];const v=(x+y)&1;for(let k=0;k<2;k++)g.fillRect(x*32+(v?k*16+1:1),y*32+(v?1:k*16+1),v?14:30,v?30:14)}g.fillStyle='#2f8f8a';for(let x=0;x<4;x++){g.save();g.translate(x*64+32,128);g.rotate(.785);g.fillRect(-9,-9,18,18);g.restore()}}).map;
const lay=(x1,z1,x2,z2)=>{const t=walk.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set((x2-x1)/4.6,(z2-z1)/4.6);const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),new THREE.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.position.set((x1+x2)/2,.12,(z1+z2)/2);m.receiveShadow=true;sc.add(m)};
lay(-700,-11.8,-538,-7.2);lay(-700,7.2,-538,11.8);lay(-643,11.8,-637,15.7);
const b=new Bag();for(const z of[-7.1,7.1,-11.9,11.9])b.box('#f1e6cc',-619,.08,z,162,.14,.22);
for(let z=-5.6;z<=5.7;z+=1.4)b.box('#f7f7f2',-620,0,z,3.4,.03,.75);for(const x of[-625.4,-614.6])b.box('#f7f7f2',x,0,x<-620?3.6:-3.6,.45,.03,6.6);
const lamps=[];for(const[x,z,f]of[[-622.6,7.7,-1],[-617.4,-7.7,1]]){b.cyl('#2b323c',x,2.2,z,.12,4.4);b.box('#14161c',x,4.9,z,.5,1.5,.5);lamps.push([0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.17,12,8),new THREE.MeshBasicMaterial());m.position.set(x+f*.22,5.35-i*.45,z);sc.add(m);return m}))}
setInterval(()=>{const q=zebra();for(const l of lamps)l.forEach((m,i)=>m.material.color.set((i==0&&q==2)||(i==1&&q==1)||(i==2&&q==0)?[0xff3b30,0xffd23f,0x34e06a][i]:0x33363c))},200);
for(const[x,z,r]of[[-627,8.4,-1],[-613,-8.4,1]]){b.cyl('#c9ced6',x,1.6,z,.08,3.2);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),paint(128,128,g=>{g.fillStyle='#1d5fd1';g.fillRect(0,0,128,128);g.fillStyle='#fff';g.beginPath();g.moveTo(64,12);g.lineTo(118,108);g.lineTo(10,108);g.fill();g.strokeStyle='#14161c';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(66,56);g.lineTo(62,78);g.lineTo(50,98);g.moveTo(62,78);g.lineTo(76,98);g.moveTo(50,72);g.lineTo(78,68);g.stroke();g.fillStyle='#14161c';g.beginPath();g.arc(68,44,7,0,7);g.fill()}));m.material.side=THREE.DoubleSide;m.position.set(x,3.6,z);m.rotation.y=r*Math.PI/2;sc.add(m)}
b.mesh(VC,sc);
for(let i=0;i<14;i++)ped(look(false),{walk:[-696,-542,(i%2?1:-1)*(8.6+(i%3)*.7)],s:R(0,300),v:R(1.4,2.6),bx:-620,z0:9})}
/* autobusy i ciężarówki: jeżdżą po stałych trasach */
function makeHeavy(bus,col,path,at){const g=new THREE.Group(),b=new Bag(),len=bus?11:11.6,glass='#1f3346';
if(bus){b.box('#2b2f36',0,.72,0,2.9,.16,11);for(const x of[-1.4,1.4])b.box(col,x,1.35,0,.1,1.5,11);for(const z of[-5.45,5.45])b.box(col,0,1.35,z,2.9,1.5,.1);for(let z=-5.4;z<=5.5;z+=1.8)for(const x of[-1.4,1.4])b.box(col,x,2.65,z,.14,1.12,.16);b.box('#f4f4f0',0,3.4,0,2.94,.42,11);b.box('#d9dce6',0,3.75,-1,2,.3,4);for(const x of[-1.45,1.45])b.box('#ffd23f',x,1.9,0,.03,.14,11.02);b.box('#ffd23f',0,1.9,5.51,2.93,.14,.03);b.box('#ffd23f',0,1.9,-5.51,2.93,.14,.03);
for(const z of[3.9,-.6])b.box('#10161f',-1.47,1.75,z,.06,2.4,1.2)}
else{b.box('#2b2f36',0,.72,4.2,2.9,.16,2.8);for(const x of[-1.4,1.4])for(const[z,l]of[[3,.4],[5.4,.4]])b.box(col,x,1.35,z,.1,1.4,l);for(const z of[2.85,5.55])b.box(col,0,1.35,z,2.9,1.4,.1);b.box(col,0,3.12,4.2,2.9,.12,2.8);for(const x of[-1.4,1.4])for(const z of[2.85,5.55])b.box(col,x,2.55,z,.12,1.1,.12);b.box(col,0,3.35,3.7,2.6,.5,1.8);b.box('#c9ced6',0,1.35,5.64,1.9,.7,.08);
b.box('#2b2f36',0,1,-.3,2.2,.35,11);b.box(pick(['#eef0f3','#f4a300','#3d8bfd','#e63946','#3fae62','#7b2cbf','#222831','#22c1c3']),0,2.65,-1.6,2.95,2.9,8.2);for(let z=-5.4;z<2.3;z+=1.3)b.box('#c9ced6',0,2.65,z,2.97,2.8,.05);b.box(col,0,2,-1.6,3,.45,8.22)}
for(const x of[-.95,.95]){b.box('#fff6c2',x,1.05,len/2+(bus?.02:-.17),.5,.28,.06);b.box('#ff3b30',x,1.05,-len/2+(bus?-.02:.08),.45,.28,.06)}b.box('#20242b',0,.72,len/2-(bus?0:.18),2.96,.32,.25);b.mesh(VC,g);
const txt=new THREE.MeshBasicMaterial({map:paint(512,96,(c,w,h)=>{c.fillStyle='#14213d';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='900 52px Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(bus?'LINIA 1 • TOMASZÓW':'PERŁA TRANSPORT',w/2,h/2,w-20)}).map});
for(const e of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(bus?5:6,bus?.4:1.1),txt);m.position.set(e*(bus?1.485:1.5),bus?3.4:3.2,bus?0:-1.6);m.rotation.y=e*Math.PI/2;g.add(m)}
const lever=new THREE.Group(),spin=new THREE.Group(),doors=bus?[]:[1,-1].map(e=>{const d=new THREE.Group(),k=new Bag();d.position.set(e*1.42,0,5.2);k.box(col,0,1.35,-1,.1,1.4,1.96);k.box('#c9ced6',e*.06,1.5,-1,.02,.08,1.9);k.box('#e8edf5',e*.09,1.72,-1.7,.05,.07,.28);k.box(col,0,2.55,-1.96,.1,1.05,.07);k.box('#111318',0,2.06,-1,.14,.07,1.96);k.box('#2b2f3a',-e*.07,1.35,-1,.03,1.1,1.7);k.box('#111318',-e*.11,1.6,-1.2,.08,.08,.8);k.box('#14161c',e*.28,2.35,-.05,.12,.55,.28);k.box('#c9ced6',e*.14,2.3,-.05,.24,.05,.05);k.mesh(VC,d);g.add(d);return{d,e}});
{const k=new Bag(),n=new Bag(),Z=len/2-1.6,D=Z+.95,DK='#1b1e26',CH='#c9ced6',
/* fotel: amortyzator, siedzisko i oparcie z boczkami, zagłówek, podłokietniki */
seat=(x,z,w,c,arm)=>{k.box('#14161c',x,.84,z,w,.08,.55);k.cyl('#3a3f4a',x,1.17,z,.09,.62);k.box('#14161c',x,1.52,z,w*.9,.12,.55);k.box(c,x,1.68,z,w,.18,.6);k.add(GEO.box,c,x,2.17,z-.34,w,.86,.15,-.08,0,0);k.add(GEO.box,'#14161c',x,2.17,z-.43,w+.04,.9,.05,-.08,0,0);
for(const e of[-1,1]){k.add(GEO.box,c,x+e*(w/2-.04),2.14,z-.25,.09,.72,.14,-.08,0,0);k.box(c,x+e*(w/2-.04),1.76,z,.09,.08,.58);if(arm)k.box('#14161c',x+e*(w/2+.04),1.9,z-.08,.07,.06,.42);k.box(CH,x+e*.07,2.64,z-.37,.025,.14,.025)}
for(const e of[-.12,0,.12]){k.box('#f2d3b0',x+e,1.775,z,.012,.012,.55);k.add(GEO.box,'#f2d3b0',x+e,2.17,z-.262,.012,.7,.012,-.08,0,0)}k.box(c,x,2.77,z-.39,w*.62,.22,.15)};
seat(.55,Z-.4,.62,'#7a2f2f',1);if(!bus){seat(-.5,Z-.4,.6,'#7a2f2f',1);
/* kuszetka, poduszka, zasłonki, CB radio */
k.box('#2a2f3a',0,1.5,3.05,2.7,.14,.36);k.box('#2456a6',0,1.62,3.05,2.6,.12,.34);k.box('#f4f4f0',-1,1.73,3.05,.45,.12,.3);for(const x of[-1.27,1.27])for(let i=0;i<3;i++)k.box('#7a2f2f',x,2.45,3+i*.1,.05,1.1,.07);k.box('#111111',-.25,2.93,D-.15,.42,.14,.22);n.box('#7dff6b',-.25,2.93,D-.265,.14,.05,.01)}
k.box('#2a2d36',0,.815,Z,2.68,.03,2.3);
/* deska rozdzielcza: daszek, drewno, zegary, nawiewy, przyciski, nawigacja */
k.box(DK,0,1.82,D,2.7,.42,.45);k.box('#111318',0,2.05,D+.03,2.72,.05,.52);k.box('#8a5a3b',0,1.93,D-.232,2.68,.09,.02);n.box('#4cf0ff',0,1.99,D-.245,2.66,.014,.012);
k.box(DK,.55,2.11,D-.05,.78,.18,.22);for(const x of[.34,.55,.76]){k.add(GEO.ring,CH,x,2.12,D-.175,.085,.085,.08);n.box('#ff4f87',x,2.135,D-.17,.012,.07,.006)}
for(let i=0;i<7;i++){const x=-.14-i*.1;k.box('#090a0e',x,1.76,D-.235,.075,.075,.02);n.box(['#ffd23f','#e63946','#3fae62'][i%3],x,1.775,D-.25,.035,.018,.008)}
for(const x of[-1.15,-.82,1.15])for(const e of[-.03,.02])k.box(CH,x,1.79+e,D-.235,.22,.018,.015);
k.box('#090a0e',-.3,2.18,D-.1,.42,.24,.05);n.box('#2a6fdb',-.3,2.18,D-.13,.37,.19,.008);n.box('#ffd23f',-.3,2.18,D-.138,.03,.15,.004);
/* kolumna kierownicy, kierunkowskazy, pedały */
k.add(GEO.cyl,'#2a2f3a',.55,1.8,Z+.52,.07,.62,.07,.9,0,0);for(const e of[-1,1]){k.box('#111111',.55+e*.18,1.93,Z+.42,.24,.035,.035);k.ball(CH,.55+e*.31,1.93,Z+.42,.03)}
for(const[x,w]of[[.82,.12],[.56,.18],[.3,.18]]){k.add(GEO.box,CH,x,.94,D-.3,w,.24,.04,.5,0,0);k.box('#2a2f3a',x,.86,D-.22,.04,.08,.18)}
/* tunel i płytka skrzyni biegów ze schematem, hamulec ręczny */
k.box(DK,.05,1.2,Z+.16,.42,.8,.72);k.box(CH,.05,1.615,Z+.16,.32,.02,.34);for(const x of[-.06,.05,.16])k.box('#090a0e',x,1.628,Z+.16,.022,.006,.24);k.box('#090a0e',.05,1.63,Z+.16,.24,.006,.022);k.box('#e63946',-.11,1.72,Z-.08,.05,.22,.05);
/* lusterko i osłony przeciwsłoneczne */
k.box('#111318',0,2.98,D-.05,.55,.14,.05);n.box('#9be7ff',0,2.98,D-.08,.5,.1,.008);for(const x of[-.7,.7])k.box('#2a2f3a',x,3.04,D-.05,.75,.09,.22);
if(bus){k.box(DK,1.2,1.45,Z+.1,.26,1.25,.9);for(let i=0;i<4;i++)n.box(i%2?'#ffd23f':'#3fae62',1.2,2.09,Z-.2+i*.18,.1,.015,.08);
/* kasa, poręcze, lampy, kasownik */
k.box(CH,-.4,1.3,Z+.4,.34,.95,.34);k.box('#14213d',-.4,1.86,Z+.4,.4,.2,.4);n.box('#3fae62',-.4,1.97,Z+.4,.2,.015,.14);
for(const x of[-.34,.34]){k.box('#ffd23f',x,3.02,-.9,.05,.05,8);for(const z of[-4.6,-2.8,-1,.8,2.6])k.cyl('#ffd23f',x,1.95,z,.032,2.3)}for(let z=-4.5;z<4;z+=1.7)n.box('#fff6d8',0,3.16,z,.4,.02,.9);k.box('#f4a300',.34,2.1,.8,.14,.28,.1);
for(let z=-4.2;z<3;z+=1.8)for(const x of[-1.1,-.6,.6,1.1]){k.cyl('#3a3f4a',x,1.18,z-.3,.045,.7);k.box('#2456a6',x,1.58,z-.3,.46,.16,.52);k.add(GEO.box,'#2456a6',x,2.02,z-.57,.46,.82,.11,-.07,0,0);for(const e of[-.21,.21])k.box('#173d73',x+e,2.02,z-.52,.06,.72,.08);k.box('#ffd23f',x,2.46,z-.6,.4,.06,.13)}}
k.mesh(VC,g);n.mesh(NEON,g);
/* dźwignia (kierowca AI) i obracana kierownica */
const l=new Bag();l.add(GEO.cyl,'#14161c',.05,1.69,Z+.16,.08,.12,.08);l.add(GEO.cyl,CH,.05,1.87,Z+.16,.022,.34,.022);l.ball('#111111',.05,2.07,Z+.16,.08);l.mesh(VC,lever);g.add(lever);
const w=new Bag();w.add(GEO.ring,'#111318',0,0,0,.29,.29,.4);w.add(GEO.ring,'#8a5a3b',0,0,-.015,.265,.265,.12);for(const r of[0,2.1,-2.1])w.add(GEO.box,CH,Math.sin(r)*.13,-Math.cos(r)*.13,0,.045,.26,.035,0,0,r);w.box('#111318',0,0,-.02,.17,.12,.06);w.ball('#ffd23f',0,0,-.06,.035);w.mesh(VC,spin);
const hub=new THREE.Group();hub.position.set(.55,1.98,Z+.33);hub.rotation.x=-.3;hub.add(spin);g.add(hub)}
const wh=[];
for(const z of bus?[3.4,-3.5]:[4.2,-2.9,-4.5])for(const x of[-1.33,1.33]){const w=new THREE.Group(),k=new Bag();k.add(GEO.cyl,'#14161c',0,0,0,.62,.45,.62,0,0,Math.PI/2);k.add(GEO.cyl,'#c9ced6',0,0,0,.3,.47,.3,0,0,Math.PI/2);k.box('#3a3f4a',0,0,0,.49,.45,.09);k.mesh(VC,w);w.position.set(x,.62,z);g.add(w);wh.push(w)}
const pane=new THREE.Mesh(new THREE.BoxGeometry(2.86,1.05,bus?10.9:2.75),new THREE.MeshLambertMaterial({color:0x9fd8ff,transparent:true,opacity:.22,depthWrite:false}));pane.position.set(0,2.6,bus?0:4.2);g.add(pane);
const pass=[],drvO=look(false),drv=seatG(drvO,.55,.87,true);drv.position.z=len/2-1.6;g.add(drv);if(bus)for(let z=-4.2;z<3;z+=1.8){const o=look(false),x=z%2?.6:-.6,p=seatG(o,x,.8,false);p.position.z=z;g.add(p);pass.push({o,m:p,x,z})}
sc.add(g);const h={doors,pass,drvO,lever,spin,drv,pane,hp:200,bus,g,len,path,wh,v:0,max:bus?13:15,x:0,z:0,dx:1,dz:0,i:0};const[a,c]=[path[at],path[(at+1)%path.length]];h.i=(at+1)%path.length;h.x=(a[0]+c[0])/2;h.z=(a[1]+c[1])/2;h.a=Math.atan2(c[0]-a[0],c[1]-a[1]);heavy.push(h)}
{const T1=[[-690,4],[-330,4],[-330,-4],[-690,-4]],HW=[[116,330],[116,1040],[124,1040],[124,330]],CITY=[[-176,-176],[176,-176],[176,176],[-176,176]];
makeHeavy(true,'#e8a317',T1,0);makeHeavy(false,'#c1121f',T1,2);makeHeavy(true,'#1d7ac1',CITY,0);makeHeavy(false,'#2f7a4a',CITY,2);makeHeavy(true,'#c2417a',HW,0);makeHeavy(false,'#1f4fa0',HW,2);
const loop=r=>[[-r,-r],[r,-r],[r,r],[-r,r]];[['#e63946',1,116,1],['#7b2cbf',0,116,3],['#22c1c3',1,56,2],['#ff8a3d',0,56,0],['#3fae62',1,176,2],['#222831',0,176,3]].forEach(([c,u,r,a])=>makeHeavy(!!u,c,loop(r),a))}
let hLast=performance.now();(function heavyTick(now){requestAnimationFrame(heavyTick);const dt=Math.min(.05,Math.max(0,(now-hLast)/1000));hLast=now;if(paused)return;const P=drive?drive.g.position:pos;
for(const h of heavy){h.px??=h.x;h.pz??=h.z;h.off??=0;
if(!h.dead&&(!h.drv.visible||!h.max)&&!job&&Math.hypot(h.x-P.x,h.z-P.z)>60){h.drv.visible=true;h.max=h.bus?13:15}const[tx,tz]=h.path[h.i],dist=Math.hypot(tx-h.px,tz-h.pz);if(dist<.6){h.i=(h.i+1)%h.path.length;continue}h.dx=(tx-h.px)/dist;h.dz=(tz-h.pz)/dist;
const ax=Math.abs(h.dz)>Math.abs(h.dx),mid=ax?(Math.abs(h.px-120)<9?120:Math.round(h.px/60)*60):Math.round(h.pz/60)*60,side=Math.sign(ax?(mid-h.px)*h.dz:(h.pz-mid)*h.dx)||1;let goal=0;
const dodge=(x,z)=>{const rx=x-h.px,rz=z-h.pz,f=rx*h.dx+rz*h.dz,l=rx*h.dz-rz*h.dx;if(f>-h.len/2-3&&f<h.len/2+22&&Math.abs(l)<2.8){const o=l+side*3.8;if(Math.abs(o)>Math.abs(goal))goal=Math.max(-7.5,Math.min(7.5,o))}};
let hold=false;if(!drive){const d=Math.hypot(P.x-h.x,P.z-h.z);if(d<18){h.stopMe??=Math.random()<.85;hold=h.stopMe}else if(d>32)h.stopMe=undefined;h.bl=null;if(!hold)dodge(P.x,P.z)}
else{const rx=P.x-h.px,rz=P.z-h.pz,pf=rx*h.dx+rz*h.dz-h.len/2,pl=rx*h.dz-rz*h.dx;if(!h.bl&&pf>-1&&pf<20&&Math.abs(pl-h.off)<3)h.bl={t:0,age:0};const B=h.bl;
if(B){B.age+=dt;if(h.v<.5)B.t+=dt;if(!B.go){hold=true;if(B.t>3.5&&!B.honk){B.honk=true;hornAt(Math.hypot(rx,rz))}if(B.t>6){B.go=true;B.ram=Math.random()<.2;B.goal=B.ram?h.off:Math.max(-7.5,Math.min(7.5,pl+side*4.2))}else if(Math.abs(pl-h.off)>5||pf>28)h.bl=null}
else{goal=B.goal;if(pf<-h.len-3||pf>30||B.age>18)h.bl=null}}}
for(const c of cars)if(c.g.visible&&c!==drive&&(!c.ai||c.wreck))dodge(c.g.position.x,c.g.position.z);for(const o of heavy)if(o!==h&&!o.max)dodge(o.x,o.z);
const step_=Math.max(2.2,h.v*.6)*dt;h.off+=Math.max(-step_,Math.min(step_,goal-h.off));
let gap=99;const see=(x,z)=>{const rx=x-h.x,rz=z-h.z,f=rx*h.dx+rz*h.dz-h.len/2,l=Math.abs(rx*h.dz-rz*h.dx);if(f>-1&&l<2.4)gap=Math.min(gap,f)};if(!(h.bl&&h.bl.go&&h.bl.ram))see(P.x,P.z);for(const c of cars)if(c.g.visible&&c!==drive)see(c.g.position.x-h.dx*2.6,c.g.position.z-h.dz*2.6);for(const o of heavy)if(o!==h)see(o.x-o.dx*o.len/2,o.z-o.dz*o.len/2);
if(Math.abs(h.z)<8&&Math.abs(h.dx)>.9&&zebra()==2){const d=(-620-h.x)*h.dx-h.len/2-3;if(d>-1.5)gap=Math.min(gap,d)}
const want=hold||gap<2?0:Math.min(h.max,(gap-2)*.8,3+dist*.5);h.v+=Math.max(-16*dt,Math.min(4*dt,want-h.v));h.px+=h.dx*h.v*dt;h.pz+=h.dz*h.v*dt;h.x=h.px+h.dz*h.off;h.z=h.pz-h.dx*h.off;
const ta=Math.atan2(h.dx,h.dz);h.a+=Math.atan2(Math.sin(ta-h.a),Math.cos(ta-h.a))*Math.min(1,dt*5);h.g.position.set(h.x,0,h.z);h.g.rotation.y=h.a;h.g.visible=Math.hypot(h.x-P.x,h.z-P.z)<(lowM()?70:190);for(const p of h.pass)p.m.visible=!lowM()||Math.hypot(h.x-P.x,h.z-P.z)<12;for(const w of h.wh)w.rotation.x+=h.v*dt/.62;
/* gracz i jego auto nie przenikają przez pojazd */
const fx=Math.sin(h.a),fz=Math.cos(h.a),rx=P.x-h.x,rz=P.z-h.z,f=rx*fx+rz*fz,l=rx*fz-rz*fx,W=drive?2.8:2,L=h.len/2+(drive?2.4:.6);if(Math.abs(f)<L&&Math.abs(l)<W){
/* wypychamy najkrótszą drogą: z przodu i z tyłu wzdłuż, z boku w bok */
if(L-Math.abs(f)<W-Math.abs(l)){const e=(f<0?-L:L)-f;P.x+=fx*e;P.z+=fz*e}else{const e=(l<0?-W:W)-l;P.x+=fz*e;P.z-=fx*e}
if(drive){const c=drive,md=c.md??c.a,into=(Math.sin(md)*(h.x-P.x)+Math.cos(md)*(h.z-P.z))*c.v>0,sp=Math.abs(c.v);pos.copy(P);
if(into){if(sp>6&&!(c.cool>0)){const[lx,lz]=hitDir(c,h.x-P.x,h.z-P.z),n=Math.hypot(lx,lz)||1;dent(c,lx/n,lz/n,sp*.8);shake=Math.max(shake,Math.min(1,sp/20));c.cool=.8}c.v*=sp>3?-.25:0;h.v*=.5}}}}})(hLast);
/* porwanie: kierowca wylatuje, pasażerowie krzyczą, na postoju uciekają */
const runners=[];let jacked=[];
function runOut(o,c,lx,lz,delay){const m=person(o),a=c.g.localToWorld(new THREE.Vector3(lx,0,lz)),b=c.g.localToWorld(new THREE.Vector3(lx*3,0,lz)),r={m,t:-delay,dx:b.x-a.x,dz:b.z-a.z};const d=Math.hypot(r.dx,r.dz)||1;r.dx/=d;r.dz/=d;m.g.position.set(a.x,.1,a.z);m.g.visible=false;sc.add(m.g);runners.push(r)}
function hijack(c,h){c.g.updateMatrixWorld(true);if(h.alive===false){h.drvO=h.drvO||{}}else{runOut(h.drvO,c,1.7,c.eyeZ,0);const r=runners[runners.length-1];r.thrown=true;r.x0=r.m.g.position.x;r.z0=r.m.g.position.z;r.door=h.doors.find(q=>q.e>0);sfx('punch');shake=Math.max(shake,.25);scream(h.drvO.f,0,.3)}if(h.pass.length){jacked.push({c,list:h.pass.slice(),moved:false,sc:.4,wait:0});h.pass.length=0}}
let jLast=performance.now();(function jackTick(now){requestAnimationFrame(jackTick);const dt=Math.min(.05,Math.max(0,(now-jLast)/1000));jLast=now;if(paused)return;
for(let i=jacked.length-1;i>=0;i--){const j=jacked[i],c=j.c,v=Math.abs(c.v),mine=drive===c;if(v>3)j.moved=true;j.wait-=dt;
if(!mine||(j.moved&&v<.6)){if(j.wait<=0){const p=j.list.shift();p.m.parent&&p.m.parent.remove(p.m);c.g.updateMatrixWorld(true);runOut(p.o,c,-2.3,j.list.length%2?3.9:-.6,0);scream(p.o.f,0,.2);j.wait=.3;if(!j.list.length){jacked.splice(i,1);if(mine)say('Pasażerowie uciekli!',2)}}continue}
for(const p of j.list){p.m.position.y=Math.abs(Math.sin(now*.018+p.z*3))*(v>2?.09:.03);p.m.position.x=Math.sin(now*.011+p.z)*.04}
if((j.sc-=dt)<=0){const p=pick(j.list);scream(p.o.f,0,.22);j.sc=R(.5,1.3);if(Math.random()<.25)say(pick(['AAA! Zatrzymaj się!','Pomocy! Porwanie!','Wypuść nas!','Ratunku!']),1.6)}}
for(let i=runners.length-1;i>=0;i--){const r=runners[i],g=r.m.g;r.t+=dt;if(r.t<0)continue;g.visible=true;
if(r.thrown){const t=r.t,cl=a=>Math.max(0,Math.min(1,a)),u=cl(t/.8);if(r.door)r.door.d.rotation.y=-r.door.e*1.25*cl(Math.min(t/.2,(2.6-t)/.4));
g.rotation.order='YXZ';g.rotation.y=Math.atan2(-r.dx,-r.dz);
if(t<2.6){const up=cl((t-2)/.6);g.position.set(r.x0+r.dx*2.6*u,.1+1.6*(1-u)+Math.sin(u*Math.PI)*.9+(t>=.8?.25*(1-up):0),r.z0+r.dz*2.6*u);g.rotation.x=-1.5*u*(1-up);r.m.arms.forEach((a,k)=>a.rotation.x=t<.8?-2.5+Math.sin(t*25+k*3):-.3);r.m.legs.forEach((l,k)=>l.rotation.x=t<.8?Math.sin(t*20+k*3):0);if(t>=.8&&!r.hit){r.hit=true;sfx('punch')}continue}g.rotation.x=0}
if(r.t<.6&&!r.thrown){g.position.x+=r.dx*3*dt;g.position.z+=r.dz*3*dt;g.position.y=.1+Math.sin(r.t/.6*Math.PI)*.6}else{g.position.x+=r.dx*5.5*dt;g.position.z+=r.dz*5.5*dt;g.position.y=.1;r.m.legs.forEach((l,k)=>l.rotation.x=Math.sin(r.t*11+k*Math.PI)*.8);r.m.arms.forEach((l,k)=>l.rotation.x=-2.6+Math.sin(r.t*13+k*2)*.4)}
g.rotation.y=Math.atan2(r.dx,r.dz);if(r.t>7){sc.remove(g);runners.splice(i,1)}}})(jLast);
/* klakson z nagrania; HORN_VOL = głośność */
const HORN_VOL=.25,HORN_SRC=HORN_DATA;let hornBuf=null,hornLoading=false;
function hornLoad(){if(hornLoading||!AC)return;hornLoading=true;AC.decodeAudioData(Uint8Array.from(atob(HORN_SRC),c=>c.charCodeAt(0)).buffer,b=>hornBuf=b,()=>hornLoading=false)}
function hornPlay(vol,rate,hold,at=AC.currentTime){if(!hornBuf)return null;const o=AC.createBufferSource(),g=AC.createGain();o.buffer=hornBuf;o.playbackRate.value=rate;if(hold){o.loop=true;o.loopStart=.45;o.loopEnd=.62}g.gain.value=vol;o.connect(g);g.connect(master);o.start(at);return{o,g,t0:at,rate}}
function hornAt(d){if(!AC)return;hornPlay(HORN_VOL*Math.max(.15,1-d/60),1,false)}
let myHorn=null;const hornOff=()=>{if(myHorn){const h=myHorn,t=Math.max(AC.currentTime,h.t0+.7/h.rate);h.g.gain.setTargetAtTime(0,t,.03);h.o.stop(t+.2);myHorn=null}};
addEventListener('keydown',e=>{if(e.code!='Space'||e.repeat||!drive||paused||panel||job||talk)return;audio();hornOff();myHorn=hornPlay(HORN_VOL,drive.big?.7:1,true)});
addEventListener('keyup',e=>{if(e.code=='Space')hornOff()});addEventListener('blur',hornOff);
const RX=-620,RZ=-24;{const b=new Bag(),n=new Bag();b.box('#5f9a48',-617,-.07,34,160,.2,52);
{const busy=(x,z)=>(x>-659&&x<-621&&z<48)||[[-690,22],[-672,22],[-690,46],[-672,46],[-610,24],[-590,24],[-610,48],[-590,48],[-570,48],[-548,40]].some(([a,c])=>Math.abs(x-a)<6&&Math.abs(z-c)<5.5)||(x>-615&&x<-593&&z<16),tf=[];
for(let i=0;i<0;i++){const x=R(-696,-538),z=R(11,59);if(busy(x,z))continue;tf.push([x,.04,z,R(0,6),R(.6,1.25)]);if(i%8==0)b.ball(pick(['#ff6fb5','#ffd23f','#ffffff','#b45cff','#ff5d5d']),x+.5,.3,z,.2)}inst(tuftGeo,VC2,tf);
for(const[x,z]of[[-681,34],[-663,54],[-681,57],[-617,54],[-601,36],[-580,34],[-580,57],[-562,28],[-562,40],[-559,56],[-546,22],[-546,56],[-663,11.5],[-575,18],[-699,34]]){const h=R(2.6,4);b.cyl('#6b4a2e',x,h/2,z,.32,h);for(let i=0;i<6;i++)b.ball(pick(['#2f7a3a','#57a64a','#45b566','#3c8f43']),x+Math.cos(i*2.4)*1.1,h+.6+(i%3)*.55,z+Math.sin(i*2.4)*1.1,R(1,1.5));solids.push({x,z,w:.35,d:.35,h:4})}}
b.mesh(VC,sc);n.mesh(NEON,sc);
}
/* autobusy i ciężarówki: prowadzenie (F) i strzelanie */
const nearHeavy=()=>heavy.find(h=>{const rx=pos.x-h.x,rz=pos.z-h.z,f=rx*Math.sin(h.a)+rz*Math.cos(h.a),l=rx*Math.cos(h.a)-rz*Math.sin(h.a);return Math.abs(f)<h.len/2+1&&Math.abs(l)<3.6});
const busW=(o,l,f)=>{const p=o.g?o.g.position:o;return{x:p.x+Math.cos(o.a)*l+Math.sin(o.a)*f,z:p.z-Math.sin(o.a)*l+Math.cos(o.a)*f}};
const busDoor=(d,u)=>{if(d)d.d.rotation.y=-d.e*1.25*u};
function walkStep(a,b,d){return{d,tick(u,dt){man.visible=true;man.position.set(a.x+(b.x-a.x)*u,.15,a.z+(b.z-a.z)*u);man.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);walk+=dt*9;animate(true,false,dt)},end(){rest()}}}
function sitBus(c){c.g.add(meDrv);man.visible=false;drive=c;c.key.visible=true;pos.copy(c.g.position);dir=c.a;orbit=0;pitch=0;sfx('engine');busDoor(c.bd,0);if(station<0)tune(Object.keys(STATIONS)[0]|0);say('Jedziesz! 📻 Radio: Q',3)}
function addRadio(c,h){const g=new THREE.Group(),box=(w,ht,d,m,x,y)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,ht,d),m);o.position.set(x,y,0);g.add(o)};box(.5,.22,.14,new THREE.MeshLambertMaterial({color:0x14161c}),0,0);const scr=new THREE.MeshBasicMaterial({color:0x35e0a0});box(.22,.09,.16,scr,0,.02);box(.07,.07,.17,scr,-.18,0);box(.07,.07,.17,scr,.18,0);g.position.set(-.55,c.y+1.55,h.len/2-.75);c.g.add(g)}
function busTake(h){const c=car(h.x,h.z,h.a,0,'suv');for(const o of c.g.children)o.visible=false;c.g.remove(c.inner);c.spin=h.spin;h.lever.visible=false;c.g.scale.set(1,1,1);const alive=h.drv.visible;h.g.remove(h.drv);const body=new THREE.Group();while(h.g.children.length)body.add(h.g.children[0]);c.g.add(body);sc.remove(h.g);heavy.splice(heavy.indexOf(h),1);
c.ai=false;c.locked=false;c.big=true;c.len=h.len;c.bd=h.doors.find(q=>q.e>0);c.top_*=1.05;c.acc*=.85;c.eyeZ=h.len/2-1.6;c.hp=Math.max(30,h.hp*3);c.g.position.set(h.x,c.g.position.y,h.z);cars.push(c);meDrv.position.set(0,c.y+.7,h.len/2-1.6);drive=c;if(h.bus)addRadio(c,h);h.alive=alive;hijack(c,h);return c}
function busIn(c,h){const o=c||h,front=o.len/2-1.6,out=busW(o,2.3,front),inn=busW(o,.8,front),from={x:pos.x,z:pos.z},q=[];rest();
q.push(walkStep(from,out,Math.max(.2,Math.hypot(out.x-from.x,out.z-from.z)/5)));
q.push({d:c?.35:1,start(){man.rotation.y=Math.atan2(inn.x-out.x,inn.z-out.z);if(!c){c=busTake(h);job.car=c}sfx('door')},tick(u){if(!h||!h.alive)busDoor(c.bd,u)}});
q.push(walkStep(out,inn,.6));q.push({d:.15,end(){sitBus(c)}});job={car:c,q}}
function busOut(c){const front=c.len/2-1.6,inn=busW(c,.8,front),out=busW(c,2.5,front),w=walkStep(inn,out,.7);job={car:c,q:[{d:.3,tick(u){busDoor(c.bd,u)}},Object.assign(w,{start(){drive=null;c.g.remove(meDrv);rest()},end(){rest();pos.set(out.x,0,out.z);man.position.copy(pos);collide(pos,.6)}}),{d:.3,tick(u){busDoor(c.bd,1-u)}}]}}
addEventListener('keydown',e=>{if(e.code!='KeyF'||e.repeat||!started||paused||drive||job||panel||talk)return;const h=nearHeavy();if(!h||h.dead)return;e.stopImmediatePropagation();h.max=0;h.v=0;busIn(null,h)},true);
const shoot0=shoot;shoot=function(){const before=shotCd;shoot0();if(shotCd<=before||GUNS[weapon].melee)return;const d=cam.getWorldDirection(new V3()),p=cam.position.clone();
for(let i=0;i<300;i++){p.addScaledVector(d,.3);if(p.y<.3||p.y>3.9)continue;for(const h of heavy){const rx=p.x-h.x,rz=p.z-h.z,f=rx*Math.sin(h.a)+rz*Math.cos(h.a),l=rx*Math.cos(h.a)-rz*Math.sin(h.a);if(Math.abs(f)>h.len/2||Math.abs(l)>1.5)continue;
bits(p.x,p.y,p.z,sparkM,5);h.hp-=GUNS[weapon].dmg||20;if(p.y>2&&(h.bus?f>3.2:f>2.7)&&h.drv.visible){h.drv.visible=false;h.max=0;say('Trafiłeś kierowcę!',2)}if(h.hp<=0&&!h.dead){h.dead=true;h.max=0;h.pane.visible=false;say('Pojazd rozwalony! 🔥',3);const fire=setInterval(()=>{if(!heavy.includes(h))return clearInterval(fire);if(!paused)puffFx(new V3(h.x+R(-1,1),R(2,3.5),h.z+R(-3,3)),pick([0x333333,0xff5a1f,0xffb02e]),R(.3,.6),R(.5,1),R(-.4,.4),R(1.5,3),R(-.4,.4))},90)}return}}};
/* kwiaty, krzewy i drzewa w wolnych miejscach Tomaszowa */
{const b=new Bag(),put=[],free=(x,z,r)=>!DOM.near(x,z)&&!(Math.abs(x+563)<14&&Math.abs(z+22)<13)&&!(x>-664&&x<-616&&z>0&&z<52)&&!(Math.hypot(x+652,z+28)<10)&&!(Math.abs(x+620)<9&&z>-34)&&!onPath(x,z)&&!solids.some(q=>Math.abs(x-q.x)<q.w+r&&Math.abs(z-q.z)<q.d+r)&&!put.some(q=>Math.hypot(x-q[0],z-q[1])<r+q[2]);
for(let i=0,n=0;i<1500&&n<170;i++){const x=R(-697,-542),z=i%2?R(14,57):R(-57,-14),big=n<35,r=big?2.4:1;if(!free(x,z,r))continue;put.push([x,z,r]);n++;
if(big){const h=R(2.4,3.8),c=pick([['#2f7a3a','#45b566','#57a64a'],['#ff9ec4','#ffc2da','#ff7fb0'],['#3c8f43','#6fae3f','#2f9e54']]);b.cyl('#6b4a2e',x,h/2,z,.28,h);for(let k=0;k<5;k++)b.ball(c[k%3],x+Math.cos(k*2.4),h+.4+(k%3)*.5,z+Math.sin(k*2.4),1.3);solids.push({x,z,w:.35,d:.35,h})}
else{const c=pick(['#ff6fb5','#ffd23f','#ffffff','#b45cff','#ff5d5d']);for(let k=0;k<6;k++){const u=x+R(-.9,.9),v=z+R(-.9,.9);b.box('#2f7a3a',u,.3,v,.07,.5,.07);b.ball(c,u,.6,v,.19)}}}b.mesh(VC,sc)}
/* minigra bokserska */
const bx=el('div',document.body);bx.id='bx';const h=el('h2',bx,'RING PERŁY'),cv=el('canvas',bx);cv.width=640;cv.height=360;el('p',bx,'J / spacja: cios · A / D: unik · Esc: wyjście');let box=null;const g=cv.getContext('2d');
function boxStart(){box={me:100,foe:100,t:1.2,warn:0,dodge:0,cd:0,hit:0,last:performance.now()};paused=true;free();for(const k in K)K[k]=false;bx.style.display='grid';requestAnimationFrame(boxLoop)}
function boxEnd(){box=null;bx.style.display='none';paused=false;lock()}
function boxLoop(n){if(!box)return;const b=box,d=Math.min(.05,(n-b.last)/1000);b.last=n;b.dodge-=d;b.cd-=d;b.hit-=d;
if(!b.over){if(b.warn>0){if((b.warn-=d)<=0){if(b.dodge<=0){b.me-=14;sfx('punch')}b.t=.6+Math.random()}}else if((b.t-=d)<=0)b.warn=.55;if(b.me<=0||b.foe<=0){b.over=true;const win=b.foe<=0;if(win){money+=50;save()}h.textContent=win?'WYGRANA! +50 $':'NOKAUT! Spróbuj jeszcze raz';setTimeout(()=>{h.textContent='RING PERŁY';boxEnd()},2500)}}
g.fillStyle='#1b1640';g.fillRect(0,0,640,360);g.fillStyle='#2a6fdb';g.fillRect(0,280,640,80);const fx=320,face=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};face(fx,230,75,'#e63946');face(fx,120,48,b.hit>0?'#fff':'#c68642');face(fx-16,112,6,'#111');face(fx+16,112,6,'#111');const p=b.warn>0?1-b.warn/.55:0;face(fx-90+p*60,190+p*40,30+p*30,'#c1121f');face(fx+90,190,30,'#c1121f');
const o=b.dodge>0?b.side*130:0;face(240+o,340-(b.cd>.15?130:0),45,'#22c1c3');face(400+o,340,45,'#22c1c3');g.fillStyle='#7dff9b';g.fillRect(20,20,Math.max(0,b.me)*2,16);g.fillStyle='#ff4f87';g.fillRect(620-Math.max(0,b.foe)*2,20,Math.max(0,b.foe)*2,16);if(b.warn>0){g.fillStyle='#ffd23f';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('UNIK!',320,60)}requestAnimationFrame(boxLoop)}
const near=()=>false;
addEventListener('keydown',e=>{const c=e.code,stop=()=>{e.preventDefault();e.stopImmediatePropagation()};
if(box){stop();if(c=='Escape')boxEnd();else if(!box.over){if((c=='KeyJ'||c=='Space')&&box.cd<=0){box.cd=.35;if(box.dodge<=0){box.foe-=box.warn>0?4:9;box.hit=.1;sfx('punch')}}if(c=='KeyA'||c=='KeyD'){box.dodge=.4;box.side=c=='KeyA'?-1:1}}return}
if(call&&!call.on&&!paused&&started&&c=='ArrowUp'){stop();answer();return}
if(open){stop();if(c=='Enter')answer();else if(c=='ArrowUp'||c=='Escape')close();return}
if(!started||paused||panel||talk||barber||mapOpen||MS.cut)return;if(c=='ArrowUp'){stop();show()}else if(c=='KeyB'&&near()){stop();boxStart()}},true);
/* zdarzenia */
let smsT=50,wait=0,shownB=false;const SMS=[['Mama','Wracaj na obiad!'],['Kacper','Jestem w Biegunce, wpadaj.'],['Olek','Pożyczysz 20 $?'],['Policja','Uwaga, wzmożone patrole.']];
setInterval(()=>{if(call&&!call.on&&++ringT%2)play(ring);if(!started||paused)return;if(again&&!call&&--again==0&&!MS.second)ringIn();if(near()){if(!shownB){say('B — walka bokserska',4);shownB=true}}else shownB=false;
if(MS.st==6&&!called&&++wait>=60&&!drive?.wreck){called=true;ringIn()}if(--smsT<=0){smsT=90;const[n,t]=pick(SMS);msgs[n].push(t);say('💬 SMS od: '+n,4);play(ring)}},1000);
}
