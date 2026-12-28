function keepDry(){const v=drive?drive.g.position:pos;if(!drive&&v.x<-705&&v.x>-735&&v.z>-430&&v.z<-410)return;if(onLand(v.x,v.z))v.safe=[v.x,v.z];else if(v.safe){[v.x,v.z]=v.safe;if(drive)drive.v*=-.3}}
const key=(a,b)=>K[a]||K[b]?1:0,mc=$('map').getContext('2d');
function step(dt){let f=MS.cut||MS.lock?0:key('KeyW','KeyW')-key('KeyS','ArrowDown'),t=MS.cut||MS.lock?0:key('KeyA','ArrowLeft')-key('KeyD','ArrowRight');
const J=window.JOY,dz=v=>Math.sign(v)*Math.pow(Math.min(1,Math.max(0,Math.abs(v)-.15)/.75),1.6);
if(J&&!MS.cut&&!MS.lock){if(drive)t=-dz(J.x);else if(Math.hypot(J.x,J.y)>.18){f=-J.y;t=-J.x}else f=t=0}
lights(dt);traffic(dt);crashTick(dt);walkPeds(dt);robTick(dt);chaseTick(dt);extras(dt);damageFx(dt);lifeTick(dt);
gateTick(dt);if(job)stepRun(dt);else if(drive){const c=drive,v=c.g.position;c.v+=f*(f*c.v<0?45:f>0?c.acc*(1+.35*lv('auto'))*.5*(1-.6*Math.min(1,c.v/c.top_)):c.acc*(1+.35*lv('auto')))*dt;c.v*=Math.pow(K.ShiftLeft||K.ShiftRight?.15:f>0&&c.v>=0?1:.7,dt);c.v=Math.max(-7,Math.min(c.top_,c.v));if(manual){const cap=c.top_*GCAP[gear-1];if(c.v>cap)c.v=Math.max(cap,c.v-(c.acc+25)*dt)}c.st=(c.st||0)+(t*.6/(1+Math.abs(c.v)*.045)-(c.st||0))*Math.min(1,dt*(t?3.5:6));const yaw=c.v/3.3*Math.tan(c.st)*(K.ShiftLeft||K.ShiftRight?1.5:1);c.a+=yaw*(1+.25*lv('auto'))*dt;if(c.md==null||Math.abs(c.v)<2)c.md=c.a;c.md+=Math.atan2(Math.sin(c.a-c.md),Math.cos(c.a-c.md))*Math.min(1,dt*(K.ShiftLeft||K.ShiftRight?2:8));v.x+=Math.sin(c.md)*c.v*dt;v.z+=Math.cos(c.md)*c.v*dt;const ac=(c.v-(c.pv||0))/Math.max(dt,.001);c.pv=c.v;c.g.rotation.order='YXZ';c.g.rotation.z+=(Math.max(-.07,Math.min(.07,yaw*c.v*.004))-c.g.rotation.z)*Math.min(1,dt*5);c.g.rotation.x+=(Math.max(-.045,Math.min(.045,-ac*.003))-c.g.rotation.x)*Math.min(1,dt*5);
crashStep(c,dt);for(const o of cars)if(o!==c&&o.g.visible){const d=v.distanceTo(o.g.position);if(d<3.4&&d>0){const[lx,lz]=hitDir(c,o.g.position.x-v.x,o.g.position.z-v.z),sp=Math.abs(c.v);if(sp>5&&!c.cool&&!o.wreck){accident(c,o);c.cool=.8;c.v*=.4}else if(sp>9&&!c.cool){dent(c,lx/d,lz/d,sp*.6);const[ox,oz]=hitDir(o,v.x-o.g.position.x,v.z-o.g.position.z);dent(o,ox/d,oz/d,sp*.5);c.cool=.6}v.add(v.clone().sub(o.g.position).setLength(3.4-d));c.v*=.9}}
c.g.rotation.y=c.a;pos.copy(v);dir=c.a;c.spin.rotation.z=-(c.st||0)*4;gearTick(c,dt)}
else{const run=(K.ShiftLeft||K.ShiftRight),moving=f!=0||t!=0;
/* jak w GTA V: kierunek liczony względem kamery, postać sama się do niego odwraca, kamera się nie kręci */
const strafe=drag||fp||gunT>0,old=face,want=strafe?dir:moving?dir+Math.atan2(t,f):face,diff=Math.atan2(Math.sin(want-face),Math.cos(want-face));
face+=fp?diff:Math.max(-11*dt,Math.min(11*dt,diff*Math.min(1,dt*(strafe?20:12))));
speed+=((moving?(run?14*(1+.3*lv('szyb')):7)*(window.JOY?Math.max(.3,Math.min(1,Math.hypot(f,t))):1):0)-speed)*Math.min(1,dt*(moving?7:11));if(speed<.05)speed=0;
const go=strafe?(moving?dir+Math.atan2(t,f):heading):face,sp=speed*dt*(strafe?1:Math.max(.25,Math.cos(diff)));if(strafe)heading=go;else heading=face;
pos.x+=Math.sin(go)*sp;pos.z+=Math.cos(go)*sp;collide(pos,.6);
const rate=Math.atan2(Math.sin(face-old),Math.cos(face-old))/Math.max(dt,.001);turn+=(Math.max(-1,Math.min(1,rate/5))-turn)*Math.min(1,dt*10);
lean+=((strafe?t*.07:-turn*.2*Math.min(1,speed/7))-lean)*Math.min(1,dt*8);
if(MS.cut)crouch=vy=jy=0;
if(crouch>0){crouch-=dt;if(crouch<=0){crouch=0;vy=9}}
if(vy!=0||jy>0){vy-=26*dt;jy+=vy*dt;if(jy<=0){jy=vy=0;land=.3}}pos.y=jy;
walk+=sp*(run?.95:1.4)*(strafe&&f<0?-1:1)+(moving?0:Math.abs(turn)*dt*8);animate(moving,run,dt);body.rotation.z=Math.max(-.22,Math.min(.22,lean))}
sitTick();man.visible=!drive;if(!job){man.position.copy(pos);man.position.y+=ground(pos.x,pos.z);man.rotation.y=face}}
ren.domElement.onmousedown=e=>{if(MS.st==1){trigger=drag=false;return}if(started&&!paused&&!document.pointerLockElement)lock();if(e.button==2)drag=true;else if(e.button==0&&started&&!paused&&!drive&&!job&&!isWheel()){if(weapon!='fist'){trigger=true;shoot()}else if(inBasket())say('Masz koszyk w ręce – nie możesz bić.',1.5);else if(punch<=0){punch=.42;punchDone=false;hand^=1;guard=2.5}}};addEventListener('contextmenu',e=>e.preventDefault());addEventListener('mouseup',e=>{if(e.button==2)drag=false;if(e.button==0)trigger=false});addEventListener('wheel',e=>{if(started&&!paused&&!job&&!drive&&!isWheel())cycle(e.deltaY>0?1:-1)},{passive:true});addEventListener('blur',()=>{drag=trigger=false;wheel(false);for(const k in K)K[k]=false});addEventListener('mousemove',e=>{if(paused||!started)return;if(isWheel()){aimWheel(e.movementX,e.movementY);return}if(((MS.cut||MS.lock||window.LOCK)&&!window.SIT)||(MS.talking()&&!drive))return;const cut=v=>Math.max(-250,Math.min(250,v)),sens=(drag&&weapon!='fist'?.0018:.003)*(window.SENS||1),mx=cut(e.movementX)*sens;pitch=Math.max(-1.3,Math.min(.9,pitch-cut(e.movementY)*sens));if(drive)orbit-=mx;else dir-=mx});
const camFrom=new THREE.Vector3();
const dbArm=new THREE.Group(),dbX=document.createElement('div');let dbCd=0;
{const M_=c=>new THREE.MeshPhongMaterial({color:c}),add=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,M_(m));o.position.set(x,y,z);dbArm.add(o);return o};
add(new THREE.CylinderGeometry(.105,.145,.42,14),0x23262f,-.045,-.075,.2).rotation.x=Math.PI/2;add(new THREE.CylinderGeometry(.062,.092,.42,14),0xeebb9a,-.045,-.075,.55).rotation.x=Math.PI/2}
const dbGuns={};function dbGun(){let g=dbGuns[weapon];if(!g){g=dbGuns[weapon]=makeRig(weapon);g.left.visible=false;g.g.position.set(0,0,.875);dbArm.add(g.g)}for(const k in dbGuns)dbGuns[k].g.visible=k==weapon;return g}
dbArm.visible=false;sc.add(dbArm);dbX.textContent='+';dbX.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff;font:700 30px monospace;text-shadow:0 0 4px #000;pointer-events:none;z-index:3;display:none';document.body.append(dbX);
let dbGlass=null;
function driveby(dt){dbCd-=dt;const on=!!drive&&drag&&!job&&!paused&&!dying;meSpinR.visible=!on;dbArm.visible=on;dbX.style.display=on?'block':'none';if(!on)return;
if(weapon=='fist'||GUNS[weapon].melee){if(inv.guns.pistolet)equip('pistolet');else{dbArm.visible=false;say('Nie masz broni.',1);return}}
const yaw=dir+orbit,fx=Math.sin(yaw),fz=Math.cos(yaw),h=(1.9+drive.y)*drive.g.scale.y+drive.g.position.y,w=spotOf(drive,.15,.1),aim=new V3(fx*Math.cos(pitch),Math.sin(pitch),fz*Math.cos(pitch));
dbArm.visible=!fp;const rg3=dbGun();rg3.flash.visible=flashT>0;
if(fp){vm.visible=true;vArms.forEach(q=>q.g.visible=false);viewGun();vrigs[weapon].left.visible=false;vFore[1].g.visible=false}
if(!fp){cam.position.set(pos.x-fx*6+fz*1.2,h+1.3,pos.z-fz*6-fx*1.2);cam.lookAt(cam.position.clone().add(aim))}
cam.updateMatrixWorld();const cd=cam.getWorldDirection(new V3()),far=cast(cam.position.clone(),cd,fp?2:8,90),T=cam.position.clone().addScaledVector(cd,far.t||90);
dbArm.position.set(w.x,h-.35,w.z);dbArm.lookAt(T);
const G=GUNS[weapon],am=inv.guns[weapon];if(!trigger||dbCd>0||reloadT>0)return;if(am.mag<=0){trigger=false;reload();return}am.mag--;dbCd=G.rate;if(!G.auto)trigger=false;flashT=.05;kick=1;const o=dbArm.position.clone(),d=T.clone().sub(o).normalize(),r=cast(o,d,2.5,90),len=r.t||90;
const m=new THREE.Mesh(tracerG,tracerM);m.position.copy(o).addScaledVector(d,len*.5);m.scale.z=len;m.lookAt(o.clone().addScaledVector(d,len));sc.add(m);tracers.push({m,t:.06});if(AC)gunSound(weapon);
if(dbGlass!==drive){dbGlass=drive;for(let i=0;i<14;i++){const q=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.01),new THREE.MeshBasicMaterial({color:0xbfeaff}));q.position.set(w.x+R(-.4,.4),h-.4+R(-.4,.3),w.z+R(-.4,.4));q.rotation.set(R(0,3),R(0,3),0);sc.add(q);tracers.push({m:q,t:.25})}if(AC)noise(AC.currentTime,.2,6000,.5,master)}
if(r.ped){knockPed(r.ped,r.head?100:40);calm=0;heat=Math.max(heat,3);sfx('punch');mark()}
else if(r.car){const end=o.clone().addScaledVector(d,r.t);damageCar(r.car,G.dmg*2,end,r.n);if(r.cab&&r.car.hp>0)shootCab(r.car,end);bits(end.x,end.y,end.z,sparkM,4);mark()}}
addEventListener('mousedown',e=>{if(e.button==0&&drive&&drag&&!paused)trigger=true});
addEventListener('wheel',e=>{if(!drive||!drag||paused)return;const own=SLOTS.filter(id=>id!='fist'&&!GUNS[id].melee&&owns(id));if(own.length)equip(own[(own.indexOf(weapon)+(e.deltaY>0?1:-1)+own.length)%own.length])},{passive:true});let blend=0,vdt=.016;
function camClip(){if(fp||paused||talk||barber||window.CAMT)return;const o=drive?drive.g.position:pos,y=(drive?0:pos.y+(FLATG?FLATG(pos.x,pos.z)||0:0))+2.2,c=cam.position,hit=(x,h,z)=>solids.some(q=>Math.abs(x-q.x)<q.w+.35&&Math.abs(z-q.z)<q.d+.35&&h<(q.h??20)&&!(Math.abs(o.x-q.x)<q.w+.35&&Math.abs(o.z-q.z)<q.d+.35));
for(let k=2;k<=30;k++){const u=k/30;if(hit(o.x+(c.x-o.x)*u,y+(c.y-y)*u,o.z+(c.z-o.z)*u)){const v=(k-1)/30;c.set(o.x+(c.x-o.x)*v,y+(c.y-y)*v,o.z+(c.z-o.z)*v);break}}}
function view(){const py=pos.y+(!drive&&FLATG?FLATG(pos.x,pos.z)||0:0);
const gun=weapon!='fist'&&!drive&&!job;adsK+=((drag&&gun&&!GUNS[weapon].melee?1:0)-adsK)*Math.min(1,vdt*12);
const fov=+$('fov').value,want=wallView?55:talk?60:fov-adsK*(fp?24:20);if(Math.abs(cam.fov-want)>.05){cam.fov+=(want-cam.fov)*Math.min(1,vdt*14);cam.updateProjectionMatrix()}
if(barber){barberView(vdt);return}man.visible=!drive&&!talk;if(talk){vm.visible=false;shopView(vdt);sky.position.copy(cam.position);return}shopIn=false;
const yaw=dir+orbit,fx=Math.sin(yaw),fz=Math.cos(yaw),rx=-fz,rz=fx,aim=drag&&!drive&&!job;
body.visible=!fp||!!job;fpLegs.visible=fp&&!job;if(fpLegs.visible)viewLegs();meHead.visible=!(fp&&drive);
vm.visible=fp&&!drive&&!job;if(vm.visible){vArms[1].g.scale.setScalar(1);viewArms()}
const at=(f,r,y)=>new THREE.Vector3(pos.x+fx*f+rx*r,y,pos.z+fz*f+rz*r),C=Math.cos(pitch),S=Math.sin(pitch);
if(job&&job.car&&!drive){blend=1;camFrom.copy(cam.position);const a=spotOf(job.car,7,1.6),b=spotOf(job.car,.9,-.3);cam.position.lerp(tmpV.set(a.x,3.9,a.z),.09);cam.lookAt(b.x,1.3,b.z)}
else if(fp&&drive){const e=spotOf(drive,.55,-.26+(drive.eyeZ||0)),h=(1.9+drive.y+(drive.eyeZ?.7:0))*drive.g.scale.y+drive.g.position.y;cam.position.set(e.x,h,e.z);cam.lookAt(e.x+fx*C*10,h+S*10-.9,e.z+fz*C*10)}
else if(fp){const h=2.62+py+(crouch>0||land>0?body.position.y:body.position.y*.4),f0=drive?.4:.12+Math.max(0,-pitch)*.28;cam.position.copy(at(f0,0,h));cam.lookAt(at(f0+10*C,0,h+10*S-(drive?.4:0)))}
else if(gun&&!GUNS[weapon].melee){const back=5-adsK*2,side=1.5-adsK*.2;cam.position.copy(at(-back*C,side,Math.max(.5,3.15+py-S*back)));cam.lookAt(at(10*C,side,3.15+py+S*10-S*0))}
else if(aim){cam.position.lerp(at(-3.4*C,1.25,Math.max(.6,3.3+py-S*3.4)),.5);cam.lookAt(at(8*C,1.25,2.5+py+S*8))}
else{const d=drive?13:6.5;const goal=at(-d*C,0,Math.max(.6,(drive?5:3.4)+py-S*d));if(drive&&blend>.01){blend*=Math.exp(-vdt*7);cam.position.copy(goal).lerp(camFrom,blend)}else cam.position.copy(goal);cam.lookAt(pos.x,2.2+py*.6,pos.z)}
const inS=!drive&&!job&&shopAt(pos);
if(inS&&!fp){const hy=2.9,w=tmpV.copy(cam.position);let t=1;for(const[p,v,c,r]of[[pos.x,w.x-pos.x,inS.x,5.1],[pos.z,w.z-pos.z,inS.z,5]]){if(Math.abs(v)>1e-6){const m=(c+(v>0?r:-r)-p)/v;t=Math.min(t,Math.max(0,m))}}if(w.y>hy)t=Math.min(t,(4.6-hy)/(w.y-hy));t=Math.max(t,.2);cam.position.set(pos.x+(w.x-pos.x)*t,hy+(w.y-hy)*t,pos.z+(w.z-pos.z)*t);cam.lookAt(pos.x+fx*3,2.3+Math.sin(pitch)*3,pos.z+fz*3)}
if(window.FLATCAM&&!fp&&!drive&&!job)FLATCAM();
if(shake>.002){if(!paused){cam.position.x+=R(-1,1)*shake*.18;cam.position.y+=R(-1,1)*shake*.18;cam.position.z+=R(-1,1)*shake*.18}shake*=Math.exp(-vdt*7)}
if(drunk>0&&!paused)cam.rotateZ(Math.sin(performance.now()/600)*.05*Math.min(1,drunk/10));
const sx_=Math.round(pos.x*4)/4,sz_=Math.round(pos.z*4)/4;sun.position.set(sx_-60,100,sz_+40);sky.position.copy(cam.position);sun.target.position.set(sx_,0,sz_);
if(++frame%4)return;mc.fillStyle='#4a5578';mc.fillRect(0,0,160,160);const P=(x,z)=>[80-(x-pos.x)*.6,80-(z-pos.z)*.6];
for(let i=-5;i<5;i++)for(let j=-5;j<5;j++){const[a,b]=P(i*60+52,j*60+52),park=false;mc.fillStyle=park?'#2fa37a':'#1b2140';mc.fillRect(a,b,26.4,26.4);if(!park){mc.fillStyle='#283058';mc.fillRect(a+2,b+2,10,10);mc.fillRect(a+14,b+14,10,10);mc.fillRect(a+14,b+2,10,10);mc.fillRect(a+2,b+14,10,10)}}
mc.strokeStyle='#8a90a8';mc.lineWidth=5;for(const[x1,z1,x2,z2]of ROADS){mc.beginPath();mc.moveTo(...P(x1,z1));mc.lineTo(...P(x2,z2));mc.stroke()}mc.strokeStyle='#ffd23f55';mc.lineWidth=1;mc.setLineDash([4,4]);for(let k=-5;k<=5;k++){const[a,b]=P(k*60,k*60);mc.beginPath();mc.moveTo(a,0);mc.lineTo(a,160);mc.moveTo(0,b);mc.lineTo(160,b);mc.stroke()}mc.setLineDash([]);
if(route){mc.strokeStyle=(window.gpsY?'#ffd23f':'#c76bff');mc.lineWidth=4;mc.lineJoin='round';mc.beginPath();route.forEach((q,i)=>mc[i?'lineTo':'moveTo'](...P(q[0],q[1])));mc.stroke();let[a,b]=P(goalPt[0],goalPt[1]);const dx=a-80,dy=b-80,l=Math.hypot(dx,dy);if(l>68){a=80+dx*68/l;b=80+dy*68/l}mc.fillStyle='#ffd23f';mc.beginPath();mc.arc(a,b,6,0,7);mc.fill()}if(MS.st==0){let[a,b]=P(MS.FX,MS.FZ);const dx=a-80,dy=b-80,l=Math.hypot(dx,dy);if(l>68){a=80+dx*68/l;b=80+dy*68/l}MS.blip(mc,a,b,7)}if(MS.clanPos){let[a,b]=P(...MS.clanPos);if(Math.hypot(a-80,b-80)<70)MS.blipW(mc,a,b,7)}if(MS.second){let[a,b]=P(...MS.second);const dx=a-80,dy=b-80,l=Math.hypot(dx,dy);if(l>68){a=80+dx*68/l;b=80+dy*68/l}MS.blip(mc,a,b,7)}if(MS.st==5)for(const g of[...cops.filter(c=>!c.dead).map(c=>c.g),...(MS.pol||[]).map(q=>q.c.g)]){const[a,b]=P(g.position.x,g.position.z);if(Math.hypot(a-80,b-80)>74)continue;mc.fillStyle=performance.now()%500<250?'#ff2b2b':'#2b7bff';mc.beginPath();mc.arc(a,b,5,0,7);mc.fill()}for(const S of SHOPS){let[a,b]=P(S.x,S.z);const dx=a-80,dy=b-80,l=Math.hypot(dx,dy);if(l>68){a=80+dx*68/l;b=80+dy*68/l}blip(mc,S.type,a,b,7)}for(const G of GARAGES){let[a,b]=P(G.x,G.z);const dx=a-80,dy=b-80,l=Math.hypot(dx,dy);if(l>68){a=80+dx*68/l;b=80+dy*68/l}blip(mc,'fix',a,b,7)}{let[a,b]=P(-640,-48);const dx=a-80,dy=b-80,l=Math.hypot(dx,dy);if(l>68){a=80+dx*68/l;b=80+dy*68/l}blip(mc,'home',a,b,8)}
{const[a,b]=P(HOSP.x,HOSP.z);mc.fillStyle='#fff';mc.fillRect(a-7,b-7,14,14);mc.fillStyle='#d81f2a';mc.fillRect(a-2,b-5,4,10);mc.fillRect(a-5,b-2,10,4)}
{const h=drive?drive.a:face;mc.save();mc.translate(80,80);mc.rotate(Math.atan2(-Math.sin(h),Math.cos(h)));mc.fillStyle='#4cf0ff';mc.strokeStyle='#fff';mc.lineWidth=2;mc.beginPath();mc.moveTo(0,-11);mc.lineTo(8,9);mc.lineTo(0,4);mc.lineTo(-8,9);mc.closePath();mc.fill();mc.stroke();mc.restore()}}
let shTick=0,frame=0,tick=0,last=0,next=0,n=0,since=0,shown=0;
ren.domElement.addEventListener('webglcontextlost',()=>say('⚠️ Karta graficzna przerwała rysowanie. Jeśli obraz nie wróci, odśwież stronę (F5).',8));
function loop(now){requestAnimationFrame(loop);if(cap){if(now<next-1)return;next=Math.max(next+1000/cap,now)}
const dt=Math.min((now-last)/1000,.05);last=now;vdt=dt||.016;waterT.offset.x-=dt*1.8;if(!paused){strap.visible=false;step(dt);shopTick(dt);keepDry();runTick(dt);wantedTick(dt);fallTick(dt);MS.tick(dt);theftTick()}clubView();view();camClip();driveby(dt);clubCam();danceTick();DOM.tick(vdt);carFx(dt);basketTick();MS.cam(dt);if(eat&&!fp&&!drive){cam.position.set(pos.x+Math.sin(face+.5)*4,pos.y+3,pos.z+Math.cos(face+.5)*4);cam.lookAt(pos.x,pos.y+2.3,pos.z)}fxTick(paused?0:dt);deathTick();gearHud();if(frame%8==0){cull();ui();if(!paused)gpsTick()}radioTick();if(++shTick%3==0)ren.shadowMap.needsUpdate=true;ren.render(sc,cam);
n++;if(now-since>500){shown=Math.round(n*1000/(now-since));n=0;since=now}
crossHud();if(now-tick<80)return;tick=now;hudDraw()}
function crossHud(){const G=GUNS[weapon],on=started&&!paused&&!drive&&!job,gun=on&&G&&!G.melee;$('aim').style.display=on&&!(gun&&fp&&adsK>.7&&weapon!='strzelba')?'block':'none';$('hitm').style.display=hitT>0?'block':'none';
const gap=gun?6+spreadNow()/Math.tan(cam.fov*Math.PI/360)*innerHeight/2:0;[[0,-1],[0,1],[-1,0],[1,0]].forEach(([x,y],i)=>{const e=$('aim').children[i];e.style.display=gun?'block':'none';e.style.transform='translate('+x*(gap+4)+'px,'+y*(gap+4)+'px)'})}
const setH=(e,h)=>{if(e._h!==h)e.innerHTML=e._h=h};
function hudDraw(){setH($('hud'),(started&&!paused&&!document.pointerLockElement?'Kliknij, aby złapać mysz<br>':'')+($('show').checked?shown+' FPS':''));
{const h='<div class="money">'+(money<0?'-$'+-money:'$'+money)+'</div><div id="stars">'+[0,1,2,3,4].map(i=>'<b'+(i<stars()?' class="on"':'')+'>★</b>').join('')+'</div>';if($('stat')._h!==h)$('stat').innerHTML=$('stat')._h=h}
$('hpb').style.width=hp+'%';$('arb').style.width=armor+'%';$('hpn').textContent=Math.round(hp);$('arn').textContent=Math.round(armor);
const G=GUNS[weapon],a=inv.guns[weapon],w=$('wep');w.style.display=started&&!drive?'block':'none';w.className=a&&a.mag<=G.mag/4?'low':'';
setH(w,'<span>'+(G?G.n:'Pięści')+(reloadT>0?' · przeładowanie…':'')+'</span>'+(a?'<b>'+a.mag+'</b> <i>/ '+a.res+'</i>':'')+(reloadT>0?'<u style="width:'+Math.round((1-reloadT/G.reload)*100)+'%"></u>':''));
$('spd').textContent=drive?Math.round(Math.abs(drive.v)*3.6)+' km/h':''}
/* wczytanie miejsca i broni, potem autozapis co 10 s */
if(!(hp>0))hp=100;
if(savedAt&&Number.isFinite(savedAt.x)&&Number.isFinite(savedAt.z)){pos.set(savedAt.x,0,savedAt.z);face=savedAt.face||0;collide(pos,.6);man.position.copy(pos);man.rotation.set(0,face,0);if(savedAt.weapon&&savedAt.weapon!='fist'&&(savedAt.weapon=='noz'?inv.knife:inv.guns[savedAt.weapon]))weapon=savedAt.weapon}
{const t=document.createElement('div');t.textContent='💾 Zapisano';t.style.cssText='position:fixed;left:12px;bottom:110px;z-index:9;display:none;font:600 13px Rubik,sans-serif;color:#fff;background:#0009;padding:5px 10px;border-radius:8px;pointer-events:none';document.body.appendChild(t);
setInterval(()=>{if(started&&!dying&&save()){t.style.display='block';setTimeout(()=>t.style.display='none',1500)}},10000);addEventListener('pagehide',()=>{if(started&&!dying)save()})}
if(savedAt?.story)MS.restoreWin();
for(const d of savedAt?.cars||[]){try{forceCol=d.col;const n=car(d.x,d.z,d.a,0,d.t);forceCol=null;
Object.assign(n,{home:d.home,tune:d.tune,spoiler:d.spoiler,neon:d.neon,hp:d.hp,dmg:d.dmg,top_:n.top_*(1+.14*d.tune),acc:n.acc*(1+.18*d.tune)});decorate(n,d);
const k=cars.findIndex(c=>!c.ai&&!myCars.includes(c)&&Math.hypot(c.home.x-d.home.x,c.home.z-d.home.z)<.5);if(k>=0){sc.remove(cars[k].g);cars[k]=n}else cars.push(n);myCars.push(n)}catch(e){forceCol=null}}
/* zacznij od nowa, z potwierdzeniem */
{const res=$('res'),mk=(tag,text,par)=>{const e=document.createElement(tag);e.textContent=text;par.appendChild(e);return e};
const wrap=document.createElement('div');res.after(wrap);const ask=mk('button','🗑️ Zacznij od nowa',wrap),box=mk('div','',wrap);box.style.display='none';
mk('p','Na pewno? Stracisz pieniądze, broń, rzeczy i zapisane miejsce.',box);const yes=mk('button','Tak, zacznij od nowa',box),no=mk('button','Anuluj',box);
for(const b of[ask,yes,no]){b.type='button';b.style.cssText='margin:6px 6px 0 0;padding:10px 16px;border:0;border-radius:10px;font:700 15px Rubik,sans-serif;cursor:pointer;background:#e9ecf5;color:#14213d'}
yes.style.background='#d6202f';yes.style.color='#fff';
const hide=()=>{box.style.display='none';ask.style.display=''};
ask.onclick=()=>{ask.style.display='none';box.style.display='block'};no.onclick=hide;res.addEventListener('click',hide);
yes.onclick=()=>{wiping=true;try{localStorage.removeItem('swInv2')}catch(e){}location.reload()}}
{const _w=walkPeds;walkPeds=dt=>{_w(dt);bumpPeds();handsUp()};
function bumpPeds(){for(const p of peds){if(!p.g.visible||p.dead||p.down>0||p.sit||p.lie||p.tick)continue;const v=p.g.position;for(const c of cars){if(!c.g.visible)continue;
const h=c.g.rotation.y,fx=Math.sin(h),fz=Math.cos(h),dx=v.x-c.g.position.x,dz=v.z-c.g.position.z,f=dx*fx+dz*fz,l=dx*fz-dz*fx,W=1.6;if(Math.abs(f)>(c.len||4.8)/2+.4||Math.abs(l)>W)continue;
const s=c===drive?Math.abs(drive.v):0;if(s>2){if(s>11)knockPed(p,999,true);else if(!p.cop){knockPed(p,1,false);p.down=2.5}drive.v*=.85}else{const e=(l<0?-W:W)-l;v.x+=fz*e;v.z-=fx*e;if(p.ox!=null){p.ox+=fz*e;p.oz-=fx*e}}break}}}
function handsUp(){if(drive||weapon=='fist')return;for(const p of peds)if(!p.cop&&!p.gang&&!p.dead&&!(p.down>0)&&p.arms&&p.g.visible&&p.g.position.distanceTo(pos)<18&&(shopAt(p.g.position)||rob.inMega(p.g.position)))p.arms.forEach(a=>a.rotation.x=-2.8)}
let shut=0,opened=0;const _o=openMap,_c=closeMap;openMap=on=>{const n=performance.now();if(on){if(mapOpen||n-shut<400)return;opened=n}else shut=n;_o(on)};closeMap=()=>{const n=performance.now();if(n-opened<350)return;shut=n;_c()};
const set=$('fov').closest('label').parentNode;
const slider=(txt,min,max,val,fn)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=txt;Object.assign(i,{type:'range',min,max,value:val});i.oninput=()=>fn(+i.value);l.append(i);l.style.display='none';l.dataset.d='';set.append(l)};
let sv=100;try{sv=+(localStorage.vtSens||100)}catch(e){}window.SENS=sv/100;
slider('Czułość myszy',30,250,sv,v=>{window.SENS=v/100;try{localStorage.vtSens=v}catch(e){}});
slider('Muzyka w radiu',0,100,radioVol*100,v=>{radioVol=v/100;try{localStorage.vtVol=radioVol}catch(e){}});
const l=document.createElement('label'),b=document.createElement('button');b.textContent='Nowa gra';let sure=0;b.onclick=e=>{e.preventDefault();if(!sure){sure=1;b.textContent='Na pewno? Postęp zniknie – kliknij jeszcze raz';setTimeout(()=>{sure=0;b.textContent='Nowa gra'},4000);return}wiping=true;try{for(const k of['swInv2','vtJob1','swStats'])localStorage.removeItem(k)}catch(x){}location.reload()};l.append(b);l.style.display='none';l.dataset.d='';set.append(l)}
requestAnimationFrame(loop);
setTimeout(()=>{try{ren.compile(sc,cam)}catch(e){}ready=true},500);
