function startEat(id){endEat();const g=foodModel(id),food=!['piwo','woda','cola','sok','kawa','energetyk','szlugi'].includes(id);
g.visible=false;sc.add(g);eat={g,food,smoke:id=='szlugi',t:4.4,n:0}}
/* 4 kęsy albo łyki: w górę do ust, chwila przy ustach, w dół */
function eatAnim(){const e=eat,g=e.g,el_=4.4-e.t,c=Math.min(3,Math.floor(el_/1.1)),p=el_/1.1-c,k=p<.4?ease(p/.4):p<.7?1:ease(Math.max(0,(1-p)/.3));
if(p>=.5&&e.n<=c){e.n=c+1;if(AC&&!e.smoke){const t=AC.currentTime;if(e.food){tone(170,t,.07,'square',.12,master,70);tone(120,t+.14,.07,'square',.09,master,60)}else{tone(320,t,.11,'sine',.25,master,140);tone(280,t+.18,.11,'sine',.2,master,120)}}}
g.visible=!(e.food&&e.n>=4);if(e.food)g.scale.setScalar(Math.max(.05,1-e.n*.22));
const chew=e.food&&p>.6?Math.sin(el_*22)*.012:0;
if(fp){cam.updateMatrixWorld();g.position.set(.3-.28*k,-.45+.25*k+chew,-.85+.28*k).applyMatrix4(cam.matrixWorld);g.quaternion.copy(cam.quaternion);if(!e.food&&!e.smoke)g.rotateX(k*(.8+c*.15));
const a=vArms[1].g;a.visible=true;vm.updateWorldMatrix(true,false);a.position.copy(vm.worldToLocal(g.position.clone()));a.position.x+=.07;a.position.y-=.07;a.position.z+=.04;a.rotation.set(-.35-.15*k,.3,0)}
else{const t=new V3(-.34+.3*k,1.65+.77*k+chew,.42-.08*k);ik(0,t.clone().add(new V3(-.08,-.06,-.03)),new V3(-1,-.6,0));body.updateWorldMatrix(true,false);g.position.copy(body.localToWorld(t));g.rotation.set(0,face,0);if(!e.food&&!e.smoke)g.rotateX(-k*(.8+c*.15))}}
function endEat(){if(eat){sc.remove(eat.g);eat=null}}
function fxTick(dt){if(eat){eat.t-=dt;if(eat.t<=0||drive)endEat();else eatAnim()}
if(!faza&&drunk>55){faza=true;say('Masz fazę!',3)}else if(faza&&drunk<25)faza=false;
const c=ren.domElement.style,w=performance.now()/1000;
if(faza){c.filter='blur('+(1+Math.sin(w*2))+'px) hue-rotate('+Math.sin(w*.8)*60+'deg) saturate(1.8)';c.transform='scale(1.12) rotate('+Math.sin(w*1.3)*4+'deg) translateX('+Math.sin(w*.9)*25+'px)';if(!paused&&!drive&&speed>0){pos.x+=Math.sin(w*1.7)*dt*2.5;pos.z+=Math.cos(w*1.3)*dt*2.5;collide(pos,.6)}}
else if(!tripOn)c.filter=c.transform='';
if(tripOn&&!paused){if(drive){drive.a+=Math.sin(w*1.9)*dt*.35*tripOn*Math.min(1,Math.abs(drive.v)/8)}else{pos.x+=Math.sin(w*2.3)*dt*3.5*tripOn*(speed>0?1:.25);pos.z+=Math.cos(w*1.7)*dt*3.5*tripOn*(speed>0?1:.25);collide(pos,.6)}}}
const bloodM=new THREE.MeshBasicMaterial({color:0x9c0f18}),poolG=new THREE.CircleGeometry(.8,20);
let sitting=null;
function sitTick(){if(!sitting)return;if(drive||job||jy>0||['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','Space'].some(k=>K[k])){sitting=null;return}const q=sitting;pos.set(q.x,0,q.z);face=q.ry;body.position.y=0;body.rotation.set(0,0,0);legs.forEach(l=>{l.hip.rotation.set(-1.55,0,0);l.knee.rotation.x=1.5})}
for(const q of benches)if(Math.random()<.12)ped(look(false),{sit:true,bx:q.x,z0:q.z,ry:q.ry,v:0,s:0});
/* gwiazdki, policja i wojsko */
let heat=0,calm=0,copT=0;const cops=[],copCars=[];
const stars=()=>heat>=22?5:heat>=14?4:heat>=8?3:heat>=3?2:heat>0?1:0;
let kills=0,killT=0,copKills=0,starT=0,safeT=0;
function crime(n,kind){const now=performance.now();if(dying||now<safeT)return;calm=0;let want=heat;const big=kind=='kill'||kind=='boom';
if(kind=='copkill'){copKills++;want=Math.max(heat,copKills>=10?22:copKills>=6?14:copKills>=3?8:3)}
else if(heat>0)want=Math.max(heat,Math.min(big?13:7,heat+(big?1:n*.25)));
else if(kind=='boom')want=3;
else if(kind=='kill'){if(now-killT>60000)kills=0;killT=now;if(++kills>=3){want=3;kills=0}}
/* najwyżej jedna nowa gwiazdka co 8 s (start od razu maks. 2) */
const have=stars(),max=have<2?2:now-starT>8000?have+1:have;
if(want>heat){const old=heat;heat=want;if(stars()>max)heat=Math.max(old,[0,2.9,7.9,13.9,21.9,30][max]);if(stars()>have)starT=now}}
/* po śmierci: cały pościg znika */
function clearWanted(){PSR.on=PSR.hunt=false;PSR.wait=0;FLANK.length=LATER.length=HUNT.length=0;heat=calm=0;copT=5;kills=copKills=0;safeT=performance.now()+6000;
for(const p of cops){p.gone=true;sc.remove(p.g);const k=peds.indexOf(p);if(k>=0)peds.splice(k,1)}cops.length=0;units.length=0;
for(const c of[...copCars,...rob.chase]){if(c===drive)continue;sc.remove(c.g);const k=cars.indexOf(c);if(k>=0)cars.splice(k,1)}copCars.length=0;rob.chase.length=0;
if(rob.bag){sc.remove(rob.bag);rob.bag=null}if(rob.state){rob.state=0;rob.cool=90}rob.alarm=false;cart={};cartShop=null}
function spawnCop(army,at){const a=R(0,6.28),q=at||{x:pos.x+Math.sin(a)*38,y:0,z:pos.z+Math.cos(a)*38};if(collide(q,1))return;
const o={...look(false),f:false,top:'tee',v:2,c:army?'#4d5a3a':'#1d3a7a',c2:army?'#38432b':'#14213d',bottom:'pants',hat:'cap',bag:0},m=person(o);
const sg=!army&&Math.random()<.35,gun=new THREE.Mesh(new THREE.BoxGeometry(.11,army?1:sg?1.05:.45,.14),new THREE.MeshLambertMaterial({color:sg?0x5a3a22:0x111318}));gun.position.y=army||sg?-1.15:-.98;m.arms[1].add(gun);m.g.position.set(q.x,0,q.z);sc.add(m.g);
const p=Object.assign(m,{f:false,cop:true,army,sg,temp:true,bx:q.x,z0:q.z,v:0,s:0,ox:0,oz:0,ph:R(0,6),t:R(0,3),cd:1});peds.push(p);cops.push(p);
return p}
let DOM=null,FLATG=null;
const ground=(x,z)=>{const fl=FLATG&&FLATG(x,z);if(fl!=null)return fl;const home=DOM&&DOM.ground(x,z);if(home!=null)return home;const m=v=>Math.abs(((v%60)+60)%60-30);return Math.abs(x)<300&&Math.abs(z)<300&&m(x)<22&&m(z)<22?.3:0};
function copTick(p,dt){if(p.dead)return;if(p.exit){const e=p.exit;e.t+=dt;if(e.t<0){p.g.visible=false;return}const u=Math.min(1,e.t/.7);p.g.visible=true;p.g.position.lerpVectors(e.a,e.b,u);p.g.position.y=ground(e.b.x,e.b.z);p.g.rotation.y=Math.atan2(e.b.x-e.a.x,e.b.z-e.a.z);p.legs[0].rotation.x=Math.sin(u*9)*.7;p.legs[1].rotation.x=-p.legs[0].rotation.x;if(u>=1)p.exit=null;return}p.g.position.y=ground(p.g.position.x,p.g.position.z);const g=p.g,v=g.position,dx=pos.x-v.x,dz=pos.z-v.z,d=Math.hypot(dx,dz)||1;g.visible=true;g.rotation.order='YXZ';p.t+=dt;p.cd-=dt;
const seen=sees(v),T=seen?pos:PSR.last;p.ang??=R(0,6.28);let tx=T.x+Math.sin(p.ang)*9,tz=T.z+Math.cos(p.ang)*9,cover=null,bd=16;for(const c of cars){if(c===drive||c.wreck)continue;const q=c.g.position.distanceTo(v);if(q<bd){bd=q;cover=c}}
if(d<16)cover=null;if(cover&&d<30){const c=cover.g.position,l=Math.hypot(c.x-pos.x,c.z-pos.z)||1;tx=c.x+(c.x-pos.x)/l*2.8;tz=c.z+(c.z-pos.z)/l*2.8}
const mx=tx-v.x,mz=tz-v.z,md=Math.hypot(mx,mz),move=cover&&d<30?md>.8:seen?d>(p.sg?8:14):md>2,peek=d<16||p.t%3>1.4;
if(move){v.x+=mx/md*7*dt;v.z+=mz/md*7*dt;for(const q of cops){if(q===p||q.dead)continue;const ax=v.x-q.g.position.x,az=v.z-q.g.position.z,l=Math.hypot(ax,az);if(l>0&&l<5){v.x+=ax/l*dt*5;v.z+=az/l*dt*5}}collide(v,.45);p.ph+=dt*12}
const sw=move?Math.sin(p.ph)*.8:0;g.rotation.set(0,move&&d>20?Math.atan2(mx,mz):Math.atan2(dx,dz),0);p.legs[0].rotation.x=sw;p.legs[1].rotation.x=-sw;p.arms[0].rotation.x=-sw;p.arms[1].rotation.x=peek&&d<35?-1.57:sw;p.bx=v.x;p.z0=v.z;kneel(p,!move&&cover&&!peek,dt);
if(peek&&d<(p.sg?22:35)&&p.cd<=0){p.cd=p.army?.45:p.sg?1.7:.9;const o=new V3(v.x,2.2,v.z),to=new V3(pos.x,2+pos.y,pos.z).sub(o),len=to.length(),dir_=to.normalize(),h=cast(o,dir_,1,len);if(walled(o,new V3(pos.x,2+pos.y,pos.z)))return;if((h.wall||h.car)&&h.t<len-1)return;
const m=new THREE.Mesh(tracerG,tracerM);m.position.copy(o).addScaledVector(dir_,len*.5);m.scale.z=Math.min(len,14);m.lookAt(pos.x,2+pos.y,pos.z);sc.add(m);tracers.push({m,t:.06});if(p.sg)for(let i=0;i<4;i++){const q=m.clone();q.rotation.y+=R(-.12,.12);q.rotation.x+=R(-.06,.06);sc.add(q);tracers.push({m:q,t:.06})}if(AC)gunSound(p.army?'karabin':p.sg?'strzelba':'pistolet');if(p.sg){if(Math.random()<.55)hurt(Math.round(Math.max(5,18-d*.6)))}else if(Math.random()<.3)hurt(p.army?9:5)}}
const units=[];
const rd=document.createElement('canvas');rd.width=rd.height=160;rd.style.cssText='position:fixed;left:12px;bottom:110px;width:150px;height:150px;border-radius:50%;border:3px solid #10131a;pointer-events:none;display:none;z-index:5';document.body.append(rd);
function radar(){const on=heat&&!paused;rd.style.display=on?'block':'none';if(!on)return;const x=rd.getContext('2d'),k=.7,dot=(wx,wz,col,r)=>{x.fillStyle=col;x.beginPath();x.arc(80-(wx-pos.x)*k,80-(wz-pos.z)*k,r,0,7);x.fill()};x.fillStyle='#1b2030';x.fillRect(0,0,160,160);
x.strokeStyle='#4a536b';x.lineWidth=6;for(let i=-300;i<=300;i+=60){x.beginPath();x.moveTo(80-(i-pos.x)*k,0);x.lineTo(80-(i-pos.x)*k,160);x.moveTo(0,80-(i-pos.z)*k);x.lineTo(160,80-(i-pos.z)*k);x.stroke()}
dot(PSR.last.x,PSR.last.z,'#e0303050',45*k);const bl=performance.now()%600<300?'#ff3b3b':'#3b7bff';for(const c of copCars)if(!c.wreck&&!c.slumped&&c.g.visible)dot(c.g.position.x,c.g.position.z,bl,5);for(const p of cops)if(!p.dead)dot(p.g.position.x,p.g.position.z,bl,3);dot(pos.x,pos.z,'#fff',4)}
/* radiowóz startuje daleko na tej samej ulicy, dojeżdża, staje i dopiero wtedy wysiadają policjanci */
function sendUnit(army){const L=ROADS.slice();for(let i=-5;i<=5;i++)L.push([i*60,-300,i*60,300],[-300,i*60,300,i*60]);let r;
for(const[a,b,c,d]of L){const l=Math.hypot(c-a,d-b),ux=(c-a)/l,uz=(d-b)/l,t=Math.max(0,Math.min(l,(PSR.last.x-a)*ux+(PSR.last.z-b)*uz)),q=Math.hypot(PSR.last.x-a-ux*t,PSR.last.z-b-uz*t);if(!r||q<r.q)r={q,a,b,ux,uz,l,t}}
let k=Math.random()<.5?1:-1;const from=()=>Math.max(0,Math.min(r.l,r.t-k*75));if(Math.abs(r.t-from())<40)k=-k;
const start=from(),stop=r.t-k*(9+units.length*7),ox=-r.uz*k*3,oz=r.ux*k*3,c=car(r.a+r.ux*start+ox,r.b+r.uz*start+oz,Math.atan2(r.ux*k,r.uz*k),0,army?'army':'police');c.ai=false;crew(c);cars.push(c);copCars.push(c);
units.push({c,army,left:Math.max(0,(stop-start)*k),dx:r.ux*k,dz:r.uz*k})}
function crew(c){if(c.drvG)return;const o=()=>({...look(false),f:false,top:'tee',v:2,c:'#1d3a7a',c2:'#14213d',bottom:'pants',hat:'cap',bag:0});c.dl=o();c.drvG=seatG(c.dl,.55,0,true);c.pl=o();c.pasG=seatG(c.pl,-.55,0,false);c.g.add(c.drvG,c.pasG)}
function copFire(c,dt){const v=c.g.position,d=Math.hypot(pos.x-v.x,pos.z-v.z);c.fcd=(c.fcd??1)-dt;if(d>55||c.fcd>0)return;c.fcd=1;if(performance.now()<(pursue.next||0))return;pursue.next=performance.now()+450;const o=new V3(v.x,2.2,v.z),to=new V3(pos.x,1.8+pos.y,pos.z).sub(o),len=to.length();to.normalize();if(walled(o,new V3(pos.x,1.8+pos.y,pos.z)))return;const h=cast(o,to,2.5,len);if(h.wall&&h.t<len-2)return;
const m=new THREE.Mesh(tracerG,tracerM);m.position.copy(o).addScaledVector(to,len*.5);m.scale.z=len;m.lookAt(pos.x,1.8+pos.y,pos.z);sc.add(m);tracers.push({m,t:.06});if(AC)gunSound('pistolet');if(Math.random()<(drive?.25:.45))hurt(6)}
const HUNT=[];
function steer(c,tx,tz,want,dt){const v=c.g.position;if(c.back>0){c.back-=dt;want=-7}
c.pv=c.pv||0;c.pv+=Math.max(-22*dt,Math.min(9*dt,want-c.pv));const w=Math.atan2(tx-v.x,tz-v.z),df=Math.atan2(Math.sin(w-c.a),Math.cos(w-c.a));c.a+=Math.max(-1.5*dt,Math.min(1.5*dt,df))*Math.min(1,Math.abs(c.pv)/7)*(c.pv<0?-1:1);
const q={x:v.x+Math.sin(c.a)*c.pv*dt,y:0,z:v.z+Math.cos(c.a)*c.pv*dt};if(collide(q,1.5)){c.pv*=Math.pow(.1,dt);c.jam=(c.jam||0)+dt;if(c.jam>.6){c.back=.9;c.jam=0;c.a+=.4}}else c.jam=0;v.x=q.x;v.z=q.z;c.g.rotation.y=c.a;c.g.visible=true}
function walled(o,to){const d=to.clone().sub(o),len=d.length();d.normalize();for(const s of solids){if(Math.abs(s.x-o.x)>len+s.w||Math.abs(s.z-o.z)>len+s.d)continue;const r=slab([o.x,o.y,o.z],[d.x,d.y,d.z],[s.x-s.w,0,s.z-s.d],[s.x+s.w,s.h||(s.w>5?18:5),s.z+s.d]);if(r&&r.t<len-.2)return true}return false}
function sees(v){if(Math.hypot(pos.x-v.x,pos.z-v.z)<45&&walled(new V3(v.x,2,v.z),new V3(pos.x,1.8+pos.y,pos.z)))return false;const dx=pos.x-v.x,dz=pos.z-v.z,d=Math.hypot(dx,dz);if(d>45)return false;if(d<8)return true;const h=cast(new V3(v.x,1.5,v.z),new V3(dx/d,0,dz/d),3,d);return!(h.wall&&h.t<d-3)}
function pursue(c,dt){const v=c.g.position,d=Math.hypot(pos.x-v.x,pos.z-v.z);if(!drive||!sees(v))return false;
if((c.think=(c.think||0)-dt)<=0){c.think=.8;c.aim={x:pos.x+R(-4,4),z:pos.z+R(-4,4)}}
const sp=Math.abs(drive.v);steer(c,c.aim.x,c.aim.z,d>24?Math.min(25,sp*.9+8):d>13?sp*.7:0,dt);return true}
function huntTick(dt){if(!heat){for(const P of HUNT){sc.remove(P.c.g);for(const L of[cars,copCars]){const i=L.indexOf(P.c);if(i>=0&&P.c!==drive)L.splice(i,1)}}HUNT.length=0;return}
if(MS.st==5||!drive||PSR.wait>0)return;const snap=n=>Math.max(-300,Math.min(300,Math.round(n/60)*60));
if(!PSR.hunt&&(PSR.hunt=true))for(const[a,b]of[[0,120],[0,-120],[120,0]]){const x=snap(pos.x+a),z=snap(pos.z+b),c=car(x,z,0,0,'police');c.ai=false;crew(c);cars.push(c);copCars.push(c);HUNT.push({c,t:[x,z]})}
for(const P of HUNT){const c=P.c,v=c.g.position;if(c===drive||c.wreck||c.burning)continue;copFire(c,dt);if(pursue(c,dt)){P.t=[Math.round(v.x/60)*60,Math.round(v.z/60)*60];continue}let[tx,tz]=P.t;const L=PSR.last;if(Math.hypot(tx-v.x,tz-v.z)<1){P.t=[[60,0],[-60,0],[0,60],[0,-60]].map(([a,b])=>[tx+a,tz+b]).filter(q=>Math.abs(q[0])<=300&&Math.abs(q[1])<=300).sort((a,b)=>Math.hypot(a[0]-L.x,a[1]-L.z)-Math.hypot(b[0]-L.x,b[1]-L.z)+R(-60,60))[0];[tx,tz]=P.t}
const dx=tx-v.x,dz=tz-v.z,l=Math.hypot(dx,dz)||1,k=Math.min(l,17*dt);v.x+=dx/l*k;v.z+=dz/l*k;c.a=c.g.rotation.y=Math.atan2(dx,dz);c.g.visible=true}}
const PSR={on:false,wait:0,hunt:false,last:{x:0,z:0}},FLANK=[],LATER=[];
function later(t,fn){LATER.push({t,fn})}
function dropCar(c){for(const[L,get]of[[HUNT,o=>o.c],[units,o=>o.c],[rob.chase,o=>o],[FLANK,o=>o]]){const i=L.findIndex(o=>get(o)===c);if(i>=0)L.splice(i,1)}if(!copCars.includes(c))copCars.push(c)}
function allDoors(c,open){c.doors.forEach((d,i)=>door(c,i,open))}
function partner(c){if(!(c.type_=='police'||c.type_=='army')||!c.slumped||c.pasDead||!c.pasG||c.burning)return;
later(1,()=>{if(c.wreck||c.burning||c.pasDead||c===drive)return;allDoors(c,true);
later(.5,()=>{if(c.wreck||c.burning||c.pasDead||c===drive||!c.drvG)return;c.g.updateMatrixWorld(true);const w=c.g.localToWorld(new V3(2.4,0,0)),m=person(c.dl),g=m.g;g.position.set(w.x,ground(w.x,w.z)+.25,w.z);g.rotation.order='YXZ';g.rotation.set(-1.55,c.a+1.57,0);sc.add(g);
peds.push(Object.assign(m,{cop:true,dead:true,down:25,temp:true,f:false,bx:w.x,z0:w.z,v:0,s:0,ox:0,oz:0,ph:0,t:0}));bits(w.x,.6,w.z,bloodM,14);sfx('punch');
c.g.remove(c.drvG,c.pasG);c.drvG=seatG(c.pl,.55,0,true);c.pasG=null;c.g.add(c.drvG);c.slumped=false;
later(.8,()=>{allDoors(c,false);if(c.wreck||c.burning||c===drive)return;c.pv=0;c.side=Math.random()<.5?1:-1;c.close=0;FLANK.push(c)})})})}
function flankTick(dt){for(let i=FLANK.length-1;i>=0;i--){const c=FLANK[i],v=c.g.position;if(!heat||c===drive||c.wreck||c.burning||c.slumped){FLANK.splice(i,1);continue}
const d=Math.hypot(pos.x-v.x,pos.z-v.z),h=drive?drive.a:face;let tx=PSR.last.x,tz=PSR.last.z,want=19;
if(sees(v)){copFire(c,dt);c.close-=dt;tx=pos.x;tz=pos.z;if(drive&&c.close<=0){tx+=Math.sin(h)*20+Math.cos(h)*16*c.side;tz+=Math.cos(h)*20-Math.sin(h)*16*c.side;if(Math.hypot(tx-v.x,tz-v.z)<9)c.close=4;want=25}else if(d<13)want=0}
steer(c,tx,tz,want,dt)}}
function copExit(army,c,x,z,delay){c.g.updateMatrixWorld(true);const a=c.g.localToWorld(new V3(x*1.05,0,z)),b=c.g.localToWorld(new V3(x*2.7,0,z)),n=cops.length;spawnCop(army,{x:b.x,y:0,z:b.z});if(cops.length>n){const p=cops[n];p.exit={t:-delay,a,b};p.g.position.set(a.x,0,a.z);p.g.visible=false}}
/* kierowca, który widzi, że w niego celujesz, ucieka autem */
function scareTick(dt){const aim=drag&&armed()&&!GUNS[weapon].melee;for(const c of cars){if(c.escape||!c.ai||!c.drvG||c.slumped||c.wreck||c===drive||!c.g.visible||c.type_=='police'||c.type_=='army')continue;
const v=c.g.position,dx=v.x-pos.x,dz=v.z-pos.z,d=Math.hypot(dx,dz);
const seen=aim&&d>.5&&d<14&&(dx*Math.sin(dir)+dz*Math.cos(dir))/d>.93&&-(dx*Math.sin(c.a)+dz*Math.cos(c.a))/d>-.35&&sees(v);
if(!seen){c.fear_=0;continue}if((c.fear_=(c.fear_||0)+dt)<.3)continue;c.escape=true;c.v=24;c.sp=4;tone_horn();scream(c.dl.f,0,.5);say('Kierowca: „Ma broń!” 🚗💨',2)}}
function unitTick(dt){scareTick(dt);for(let i=LATER.length-1;i>=0;i--){const l=LATER[i];if((l.t-=dt)<=0){LATER.splice(i,1);l.fn()}}flankTick(dt);
for(let i=units.length-1;i>=0;i--){const u=units[i],c=u.c,v=c.g.position;if(!heat||c===drive||c.wreck){units.splice(i,1);continue}
const d=Math.min(u.left,Math.min(30,8+u.left)*dt);v.x+=u.dx*d;v.z+=u.dz*d;u.left-=d;c.g.visible=true;if(u.left>.05)continue;
units.splice(i,1);sfx('bad');allDoors(c,true);const dead=c.slumped,pd=c.pasDead;later(.45,()=>{if(c===drive||c.wreck||c.slumped)return;if(c.drvG){c.g.remove(c.drvG);if(c.pasG)c.g.remove(c.pasG);c.drvG=c.pasG=null}
copExit(u.army,c,1,0,0);if(!c.pasDead)copExit(u.army,c,-1,0,.15);copExit(u.army,c,1,-1.3,.7);copExit(u.army,c,-1,-1.3,.85);later(2,()=>{if(c!==drive&&!c.wreck)allDoors(c,false)})})}}
function wantedTick(dt){if(heat&&!PSR.on){PSR.on=true;PSR.wait=R(7,10);copT=PSR.wait;PSR.hunt=false;PSR.last={x:pos.x,z:pos.z}}if(!heat){PSR.on=PSR.hunt=false;PSR.wait=0}PSR.wait-=dt;
if(heat&&(cops.some(p=>!p.dead&&!p.exit&&sees(p.g.position))||copCars.some(c=>c!==drive&&!c.wreck&&!c.slumped&&c.g.visible&&sees(c.g.position)))){PSR.last={x:pos.x,z:pos.z};calm=0}unitTick(dt);calm+=dt;radar();const n=stars(),near=cops.some(p=>!p.dead&&p.g.position.distanceTo(pos)<50&&sees(p.g.position));huntTick(dt);if(heat&&(calm>20||(calm>8&&Math.hypot(pos.x-PSR.last.x,pos.z-PSR.last.z)>90))&&!near){heat=0;say('Zgubiłeś policję!',3)};if(!heat)copKills=0;
for(let i=cops.length-1;i>=0;i--){const p=cops[i];if(!heat||p.g.position.distanceTo(pos)>120)p.gone=true;if(p.gone)cops.splice(i,1)}
if((copT-=dt)<=0&&cops.length+units.length*2<(rob.state==3?[0,3,4,5,7,8]:[0,2,3,4,5,6])[n]){copT=rob.state==3?1.5:3;sendUnit(n>=4)}
if(!heat)for(let i=copCars.length-1;i>=0;i--){const c=copCars[i],k=cars.indexOf(c);if(c===drive||(job&&job.car===c))continue;if(k>=0&&c.g.position.distanceTo(pos)>25){sc.remove(c.g);cars.splice(k,1)}if(k<0||!cars.includes(c))copCars.splice(i,1)}}
const hairOwn=head.children.slice(hair0).filter(m=>m.material===hair),hairNew=new THREE.Group();head.add(hairNew);
function hairDo(){const h=inv.hair;if(!h)return;hair.color.set(h.color);hairOwn.forEach(m=>m.visible=h.style=='classic');hairNew.children.forEach(m=>m.geometry.dispose());hairNew.clear();const P=(r,x,y,z,sx=1,sy=1,sz=1)=>part(hairNew,r,x,y,z,hair,sx,sy,sz);
const st=h.style;if(['short','slick','mohawk','mullet','afro','manbun'].includes(st)){if(st!='mohawk')P(.29,0,.13,-.07,1.04,.85,1);
if(st=='slick'){P(.2,0,.34,.06,1.35,.55,1.25);P(.2,0,.2,-.2,1.3,1,.8)}if(st=='mohawk')for(let i=0;i<7;i++)P(.09,0,.4-Math.abs(i-3)*.035,.24-i*.09,.55,1.7,1);if(st=='mullet'){P(.24,0,-.12,-.2,1.1,1.3,.6);P(.18,0,.33,.1,1.3,.6,1)}if(st=='afro')P(.43,0,.22,-.08,1.05,.95,.95);if(st=='manbun')P(.13,0,.36,-.22)}
meHead.children.forEach(m=>m.geometry.dispose());meHead.clear();const b=new Bag();b.base.makeScale(.66,.66,.66).setPosition(.55,.16,-.35);headParts(b,{...ME,hair:h.color,style:h.style=='afro'?'afro':'short'});b.mesh(VC2,meHead)}
let barber=null;
const CUTS=[['short','Na jeża',20],['classic','Klasyczna',25],['slick','Zaczes do tyłu',35],['mohawk','Irokez',40],['mullet','Czeska piłkarska',35],['afro','Afro',45],['manbun','Męski kok',35],['bald','Na łyso',15]];
const cutBox=document.createElement('div');cutBox.id='cut';document.body.append(cutBox);
function cutMenu(){cutBox.textContent='';const t=document.createElement('p');t.textContent='Fryzjerka: „Co podać?” · $'+money;cutBox.append(t);const btn=(n,p,fn)=>{const e=document.createElement('button'),a=document.createElement('span');a.textContent=n;e.append(a,p?' $'+p:'');e.disabled=money<p;e.onclick=fn;cutBox.append(e)};
for(const[v,n,p]of CUTS)btn(n,p,()=>snip('style',v,p));for(const[v,n]of[['#2c1a10','Brąz'],['#111111','Czarny'],['#e8c25a','Blond'],['#a8321e','Rudy'],['#2f9bff','Niebieski']])btn(n,10,()=>snip('color',v,10));btn('Wstań (Esc)',0,endBarber)}
function snip(k,v,p){if(money<p||barber.cut)return;money-=p;save();audio();barber.cut={k,v,t:4,next:0};cutBox.style.display='none'}
function startBarber(S){barber={S,cut:null};sitting=null;paused=true;trigger=drag=false;wheel(false);free();for(const k in K)K[k]=false;document.body.classList.add('shop');cutMenu();cutBox.style.display='flex'}
const strandG=new THREE.BoxGeometry(.012,.11,.012),locks=[];
function lockTick(dt){for(let i=locks.length-1;i>=0;i--){const l=locks[i],p=l.m.position;if(p.y>.4){l.v=Math.min(2.2,l.v+6*dt);p.y-=l.v*dt;p.x+=Math.sin(p.y*7+i)*dt*.25;l.m.rotation.x+=dt*3}else{p.y=.4;l.m.rotation.x=1.57;l.life-=dt}if(l.life<=0){sc.remove(l.m);locks.splice(i,1)}}}
function endBarber(){locks.splice(0).forEach(l=>sc.remove(l.m));barber.S.stylist.arms.forEach(a=>a.rotation.x=0);barber=null;cutBox.style.display='none';document.body.classList.remove('shop');paused=false;pos.z+=1.2;lock()}
function barberView(dt){const q=barber.S.chair,st=barber.S.stylist,fx=Math.sin(q.ry),fz=Math.cos(q.ry),c=barber.cut,t=performance.now()/1000;
pos.set(q.x,0,q.z);man.position.set(q.x,.05,q.z);man.rotation.y=q.ry;man.visible=body.visible=meHead.visible=true;fpLegs.visible=vm.visible=false;body.position.y=0;body.rotation.set(0,0,0);head.rotation.set(0,0,0);legs.forEach(l=>{l.hip.rotation.set(-1.55,0,0);l.knee.rotation.x=1.5});
cam.position.set(q.x+fx*2.3,3.3,q.z+fz*2.3+1.9);cam.lookAt(q.x,2.35,q.z);sky.position.copy(cam.position);
lockTick(dt);st.arms.forEach((a,i)=>a.rotation.x=c?-1.9+Math.sin(t*14+i*2)*.18:0);
if(c){c.t-=dt;c.next-=dt;if(c.next<=0){c.next=.38;if(AC){bus();noise(AC.currentTime,.035,6500,.35,gunBus);noise(AC.currentTime+.09,.03,8000,.3,gunBus)}for(let i=0;i<7;i++){const m=new THREE.Mesh(strandG,hair);m.position.set(q.x+R(-.28,.28),R(2.7,3),q.z+R(-.28,.28));m.rotation.set(R(-1,1),R(0,6),R(-1,1));sc.add(m);locks.push({m,v:0,life:3})}}
if(c.t<=0){const h=inv.hair||(inv.hair={style:'classic',color:'#2c1a10'});h[c.k]=c.v;hairDo();save();barber.cut=null;cutMenu();cutBox.style.display='flex'}}}
const garageAt=()=>drive&&Math.abs(drive.v)<8&&GARAGES.some(g=>Math.abs(drive.g.position.x-g.x)<8&&Math.abs(drive.g.position.z-g.z)<8);
function decorate(n,up){if(up.spoiler){const b=new Bag();b.box(up.col,0,1.95,-2.45,2.7,.1,.6);for(const e of[-.9,.9])b.box('#111318',e,1.6,-2.45,.12,.65,.3);b.mesh(VC,n.g)}
if(up.neon){const m=new THREE.Mesh(new THREE.PlaneGeometry(3.6,6),new THREE.MeshBasicMaterial({color:0x22e0ff,transparent:true,opacity:.45,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.12;n.g.add(m)}}
/* auto składane od nowa: znikają wgniecenia, dziury i wybite szyby */
function rebuild(ch){const o=drive,p=o.g.position,up={tune:o.tune,spoiler:o.spoiler,neon:o.neon,col:o.col,...ch};forceCol=up.col;const n=car(p.x,p.z,o.a,0,o.type_);forceCol=null;
Object.assign(n,{home:o.home,tune:up.tune,spoiler:up.spoiler,neon:up.neon,top_:n.top_*(1+.14*up.tune),acc:n.acc*(1+.18*up.tune)});n.g.position.y=p.y;
decorate(n,up);{const i=myCars.indexOf(o);if(i>=0)myCars[i]=n}
if(meDrv.parent===o.g)n.g.add(meDrv);sc.remove(o.g);cars[cars.indexOf(o)]=n;drive=n;audio();sfx('door')}
for(const G of GARAGES){const{x,z,f}=G,b=new Bag(),n=new Bag(),Z=l=>z+f*l,g=new THREE.Group(),wall=(lx,lz,w,d)=>{b.box('#2b3150',x+lx,3.8,Z(lz),w,7,d);solids.push({x:x+lx,z:Z(lz),w:w/2,d:d/2,h:7.3})};
wall(0,-8.4,19,.8);wall(-9.1,0,.8,16);wall(9.1,0,.8,16);b.box('#171b2e',x,7.55,z,19.4,.5,17.6);
for(let i=0;i<12;i++)for(let j=0;j<11;j++)b.box((i+j)%2?'#e8e8ee':'#2a2d36',x-8+i*1.45,.32,Z(-7.3+j*1.45),1.43,.04,1.43);
for(const e of[-1,1]){b.box('#ffd23f',x+e*3.4,.36,Z(-.5),.35,.05,10);b.box('#ffd23f',x+e*4.2,2.6,Z(-2),.45,4.6,.45);b.box('#555c68',x+e*3.6,1,Z(-2),1,.18,.5);
for(let k=0;k<4;k++)b.add(GEO.cyl,'#14161c',x+e*7.6,.6+k*.45,Z(5.5),.8,.42,.8);b.box('#d62828',x+e*6.5,1.2,Z(-7.3),2.6,1.8,1);for(let k=0;k<3;k++)b.box('#e8edf5',x+e*6.5,.75+k*.5,Z(-6.77),2.2,.06,.04);
n.box('#22e0e6',x+e*8.65,6.4,z,.12,.2,15);n.box('#ff4f87',x+e*9.2,3.8,Z(8.45),.25,7,.2);b.cyl(e>0?'#2a6fdb':'#e63946',x+e*7.8,1,Z(-3),.55,1.4)}
for(let k=0;k<9;k++){b.box('#b9bec7',x-3+k*.75,3.6,Z(-7.95),.14,1+(k%3)*.3,.08);b.ball('#b9bec7',x-3+k*.75,4.3+(k%3)*.15,Z(-7.95),.18)}
n.box('#fff6d8',x,7.25,z,.5,.08,10);for(let k=0;k<19;k++)b.box(k%2?'#111318':'#ffd23f',x-9+k,6.9,Z(8.6),1,.55,.2);
b.mesh(VC,g);n.mesh(NEON,g);sc.add(g);const sign=paint(512,96,(c,w,h)=>{c.fillStyle='#14213d';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 54px Impact,sans-serif';c.textAlign='center';c.fillText('MIAMI CUSTOMS',w/2,68,w-30)});plane(12,2.2,sign,x,8.9,Z(8.7),f>0?0:Math.PI);
const m=person({...look(false),f:false,style:'short',top:'tee',c:'#ff8a1f',c2:'#222831',bottom:'pants',hat:'cap',bag:0});m.g.position.set(x-6*1,.33,Z(-4));m.g.rotation.y=f>0?0:Math.PI;sc.add(m.g)}
const gates=GARAGES.map(({x,z,f})=>{const t=paint(256,128,c=>{for(let i=0;i<8;i++){c.fillStyle='#aab1bc';c.fillRect(0,i*16,256,16);c.fillStyle='#d9dee6';c.fillRect(0,i*16,256,3);c.fillStyle='#5b6270';c.fillRect(0,i*16+13,256,3)}c.fillStyle='#ffd23f';c.fillRect(0,112,256,10)}),g=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(17.5,6.6,.25),new THREE.MeshLambertMaterial({map:t.map}));
m.position.y=-3.3;m.castShadow=true;g.add(m);g.position.set(x,6.9,z+f*8.2);sc.add(g);const solid={x,z:z+f*8.2,w:8.75,d:.2,h:7};solids.push(solid);return{g,x,z,f,o:0,solid}});
function gateTick(dt){const p=drive?drive.g.position:pos;for(const G of gates){const l=(p.z-G.z)*G.f,near=Math.abs(p.x-G.x)<10&&l>-9&&l<21;if(near&&G.o==0)sfx('click');G.o=Math.max(0,Math.min(1,G.o+(near?dt:-dt)*.9));G.g.scale.y=1-.94*G.o;G.solid.x=G.o>.75?1e6:G.x}}
/* koła i dźwięk silnika */
let eng=null;function carFx(dt){for(const c of cars){const w=c.g.userData.wh;if(!w)continue;const v=c.g.position,dx=v.x-(c.lx??v.x),dz=v.z-(c.lz??v.z),d=dx*Math.sin(c.a)+dz*Math.cos(c.a),da=Math.atan2(Math.sin(c.a-(c.la??c.a)),Math.cos(c.a-(c.la??c.a)));c.lx=v.x;c.lz=v.z;c.la=c.a;if(!c.g.visible)continue;c.roll=(c.roll||0)+(Math.abs(d)<3?d/.55:0);const steer=c===drive?c.st||0:Math.max(-.5,Math.min(.5,da/Math.max(dt,.001)*.3));for(const q of w){q.sp.rotation.x=c.roll;if(q.front)q.wg.rotation.y=steer}}
if(!AC)return;if(!eng){const g=AC.createGain(),f=AC.createBiquadFilter();f.type='lowpass';g.gain.value=0;const o=[['sawtooth',1],['square',.5]].map(([t,m])=>{const n=AC.createOscillator();n.type=t;n.connect(f);n.start();return{n,m}});f.connect(g);g.connect(master);eng={g,f,o}}
const on=drive&&!paused,sp=on?Math.abs(drive.v):0,rpm=45+(sp%8)*7+Math.min(3,sp/8|0)*9,T=AC.currentTime;for(const q of eng.o)q.n.frequency.setTargetAtTime(rpm*q.m,T,.08);eng.f.frequency.setTargetAtTime(220+rpm*4,T,.1);eng.g.gain.setTargetAtTime(on?.05+sp*.002:0,T,.15)}
/* misja J */
function dressGotta(m){const T=THREE,P=(c,n=20,sp=0x222222)=>new T.MeshPhongMaterial({color:c,shininess:n,specular:sp,side:T.DoubleSide});
const skin=P(0xe2ab86,12),hair=P(0x17100c,30),white=P(0xf6f6f4,8),leath=P(0x161618,70,0x666666),dark=P(0x0a0a0b,40),denim=P(0x18191d,8),silver=P(0xdfe4ec,110,0xffffff),shoe=P(0x222226,30),lip=P(0x9c524e),eye=P(0xffffff,50),iris=P(0x2a170c,60);
const add=(g,geo,mat,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);g.add(o);return o};
const ball=(g,mat,x,y,z,r,a=1,b=1,c=1)=>{const o=add(g,new T.SphereGeometry(r,24,18),mat,x,y,z);o.scale.set(a,b,c);return o};
const lathe=(g,mat,pts,y,dz,from=0,len=Math.PI*2)=>{const o=add(g,new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),40,from,len),mat,0,y,0);o.scale.z=dz;return o};
const tube=(g,mat,pts,r)=>add(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),40,r,8),mat);
const flat=(g,mat,pts,z)=>{const sh=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));return add(g,new T.ExtrudeGeometry(sh,{depth:.025,bevelEnabled:false}),mat,0,0,z)};
for(const o of[...m.g.children])if(!m.legs.includes(o)&&!m.arms.includes(o))m.g.remove(o);
for(const l of[...m.legs,...m.arms])while(l.children.length)l.remove(l.children[0]);
const u=new T.Group();m.g.add(u);
lathe(u,white,[[.43,1.3],[.46,1.5],[.48,1.85],[.47,2.05],[.36,2.19],[.13,2.25]],0,.66);
lathe(u,leath,[[.48,1.33],[.5,1.45],[.52,1.85],[.55,2.08],[.44,2.2],[.17,2.27]],0,.68,.52,Math.PI*2-1.04);
lathe(u,denim,[[.01,1.06],[.3,1.09],[.43,1.2],[.445,1.34]],0,.66);
lathe(u,dark,[[.45,1.3],[.45,1.38]],0,.67);add(u,new T.BoxGeometry(.11,.08,.03),silver,0,1.34,.305);
for(const e of[-1,1]){tube(u,dark,[[e*.24,1.34,.3],[e*.255,1.6,.31],[e*.265,1.9,.33],[e*.26,2.1,.32],[e*.13,2.23,.18]],.022);
flat(u,leath,[[e*.12,2.27],[e*.38,2.18],[e*.33,2.0],[e*.23,2.08]],.33);
add(u,new T.BoxGeometry(.15,.018,.02),dark,e*.38,1.93,.26).rotation.y=e*.75}
tube(u,silver,[[-.15,2.23,.19],[-.11,2.08,.32],[0,1.97,.34],[.11,2.08,.32],[.15,2.23,.19]],.014);
flat(u,silver,[[-.05,1.98],[.05,1.98],[.065,1.91],[.035,1.85],[.015,1.9],[-.015,1.9],[-.035,1.85],[-.065,1.91]],.33);
add(u,new T.CylinderGeometry(.13,.15,.2,20),skin,0,2.3,0);
ball(u,skin,0,2.57,0,.27,1,1.12,.98);
for(const e of[-1,1]){ball(u,skin,e*.27,2.57,0,.055,.6,1.25,.9);ball(u,eye,e*.095,2.61,.238,.045,1.2,.7,.5);ball(u,iris,e*.095,2.61,.262,.022,1,1,.5);
tube(u,hair,[[e*.035,2.655,.27],[e*.1,2.685,.265],[e*.18,2.67,.22]],.022);
ball(u,hair,e*.215,2.66,-.04,.11,.65,1.2,1.5);
ball(u,hair,e*.075,2.462,.262,.05,1.7,.55,.7).rotation.z=-e*.35}
ball(u,skin,0,2.54,.265,.05,.9,1.3,1);ball(u,lip,0,2.43,.262,.038,1.6,.5,.6);
ball(u,hair,0,2.34,.13,.17,1.3,1,1);for(const e of[-1,1])ball(u,hair,e*.17,2.43,.09,.11,.8,1.4,1.2);
ball(u,hair,0,2.74,-.05,.275,1,.65,1.05);ball(u,hair,.02,2.85,.08,.16,1.35,.7,1.25).rotation.x=-.25;ball(u,hair,0,2.58,-.12,.25,1.02,1,.85);
m.arms.forEach((a,i)=>{const s=i?1:-1;ball(a,leath,0,-.02,0,.16);add(a,new T.CylinderGeometry(.155,.125,.5,20),leath,0,-.25,0);ball(a,leath,0,-.5,0,.125);add(a,new T.CylinderGeometry(.125,.1,.42,20),leath,0,-.7,0);add(a,new T.CylinderGeometry(.108,.108,.07,20),dark,0,-.9,0);
ball(a,skin,0,-1.0,0,.095,.7,1.15,1.15);for(let k=0;k<4;k++){const z=(k-1.5)*.05;add(a,new T.CylinderGeometry(.025,.022,.13,10),skin,0,-1.13,z);ball(a,skin,0,-1.195,z,.022)}
add(a,new T.CylinderGeometry(.03,.026,.12,10),skin,-s*.035,-1.02,.12).rotation.x=-.6;ball(a,skin,-s*.035,-1.07,.154,.026)});
{const c=document.createElement('canvas');c.width=512;c.height=384;const x=c.getContext('2d');x.textAlign='center';x.fillStyle='#e9e9ee';x.font='900 86px Impact,sans-serif';x.fillText('GOTT',256,95);x.fillText('ASTRAL',256,350);
x.strokeStyle='#d8a93a';x.lineWidth=12;x.lineJoin='round';x.beginPath();[[150,230],[140,130],[205,180],[256,115],[307,180],[372,130],[362,230]].forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath();x.stroke();x.beginPath();x.moveTo(150,252);x.lineTo(362,252);x.stroke();
const o=add(u,new T.CylinderGeometry(.562,.53,.6,30,1,true,Math.PI-.8,1.6),new T.MeshPhongMaterial({map:new T.CanvasTexture(c),transparent:true}),0,1.74,0);o.scale.z=.68}
for(const l of m.legs){add(l,new T.CylinderGeometry(.2,.155,.58,20),denim,0,-.27,0);ball(l,denim,0,-.55,0,.155);add(l,new T.CylinderGeometry(.155,.12,.54,20),denim,0,-.8,0);ball(l,shoe,0,-1.08,.08,.13,1,.62,1.65);add(l,new T.BoxGeometry(.24,.04,.42),white,0,-1.13,.08)}}
const MS=(()=>{
const L=(pl,en,ru)=>({pl,en,ru}),FX=10.6,FZ=-14;
const fr=person(window.GOTT={...look(false),f:false,fat:1,skin:'#e8b794',hair:'#140e0b',beard:'#19110d',quiff:1,style:'short',top:'tee',plain:1,jacket:'#141416',chain:1,c:'#f4f4f4',c2:'#f4f4f4',bottom:'jeans',pants:'#17181c',hat:null,glasses:false,bag:0,neck:false,belt:true});dressGotta(fr);const home=()=>{sc.add(fr.g);fr.g.visible=true;fr.g.scale.setScalar(1);fr.g.position.set(FX,.3,FZ);fr.g.rotation.set(0,-Math.PI/2,0);fr.legs.forEach(l=>l.rotation.x=0);fr.arms.forEach(a=>a.rotation.x=0)};home();
const S=SHOPS.filter(s=>s.type=='food').sort((a,b)=>Math.abs(Math.hypot(a.x-5,a.z+14)-300)-Math.abs(Math.hypot(b.x-5,b.z+14)-300))[0];
const div=document.createElement('div');div.style.cssText='position:fixed;left:50%;bottom:9%;transform:translateX(-50%);max-width:86vw;background:#000b;color:#fff;padding:10px 18px;border-radius:10px;font:600 18px Rubik,sans-serif;text-align:center;pointer-events:none;display:none;z-index:6';document.body.appendChild(div);
const M={st:0,cut:false,q:[],t:0,van:null,bags:[],away:0,fr};
const W={g:L('Gucci Mnich','Gucci Mnich','Гуччи Мних'),b:L('Gangster','Gangster','Гангстер'),me:L('Yung Adisz','Yung Adisz','Yung Adisz'),j:L('GottaStral','GottaStral','GottaStral'),k:L('Kasjerka','Cashier','Кассирша')},PITCH={me:1,j:.65,k:1.5,g:1.25,b:.45};
function talk(lines,done){M.q=lines.slice();M.done=done;M.t=lines[0]&&lines[0][0]=='j'?.8:0}
function next(){const l=M.q.shift();if(!l){div.style.display='none';const d=M.done;M.done=null;if(d)d();return}
const[w,pl,en,ru,fx]=l,tx=L(pl,en,ru)[LG];div.textContent=W[w][LG]+': '+tx;div.style.display='block';M.t=1.2+tx.length*.075;M.who=w;if(fx)fx();adiszStop();const rec=adisz(w=='g'&&ADISZ.has('g:'+tx)?'g:'+tx:tx);if(rec){M.t=(rec.duration||2)+.15;return}
if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(tx.replace('kur…','kurde'));u.lang={pl:'pl-PL',en:'en-US',ru:'ru-RU'}[LG];u.pitch=PITCH[w];u.rate=1.05;speechSynthesis.speak(u)}}
const gun=new THREE.Group();{const g=new THREE.Group();gunParts('pistolet').bag.mesh(GM,g);const d=new THREE.Box3().setFromObject(g).getSize(new V3());g.scale.setScalar(.55/d.z);gun.add(g)}
const fg=new THREE.Group();{const g=new THREE.Group();gunParts('pistolet').bag.mesh(GM,g);const d=new THREE.Box3().setFromObject(g).getSize(new V3());g.scale.setScalar(.55/d.z);fg.add(g)}fr.arms[1].add(fg);fg.position.set(0,-1.12,.06);fg.rotation.set(Math.PI/2,0,0);fg.visible=false;
function roam(dt){const v=fr.g.position,inside=shopAt(v)===S,me=shopAt(pos)===S,t=performance.now()/1000;let to;
if(inside!==me)to=door();else if(me)to=[S.x+Math.sin(t*.9)*2.2,S.z+S.s*(1+Math.cos(t*.6)*2)];else to=[pos.x+Math.sin(t*.8)*4,pos.z+Math.cos(t*.8)*4];
walk(to,dt*.7);fr.arms[1].rotation.x=-1.55}
const hold=(par,y)=>{if(gun.parent!==par){par.add(gun);gun.position.set(0,y,.05);gun.rotation.set(Math.PI/2,0,0)}},drop=()=>{if(gun.parent)gun.parent.remove(gun)};
const intro=()=>{M.clap=0;audio();snd('pistolet');M.st=1;M.cut=true;speed=0;M.ct=0;weapon='fist';wheel(false);pos.set(FX,0,FZ+3.4);man.position.set(FX,.3,FZ+3.4);face=dir=Math.PI;man.rotation.y=face;fr.g.rotation.y=0;punch=0;
M.after=()=>talk([['j','Siema! Co tam u ciebie?','Yo! What’s up with you?','Йо! Как сам?'],['me','Siema, ziomal! A u ciebie?','Yo man! How about you?','Здорово, бро! А ты как?'],['j','Trochę lipa, kurwa…','Kinda fucked up, man…','Да хреново, блядь…'],['me','A co się stało?','What happened?','А что случилось?'],['j','Jestem zadłużony. Potrzebuję około 400 dolarów, żeby oddać gangowi.','I’m in debt. I need about 400 dollars to pay back the gang.','Я в долгах. Нужно около 400 долларов, чтобы вернуть банде.'],['me','Ja pierdolę…','Holy fuck…','Охуеть…'],['j','Pomożesz mi okraść sklep?','Will you help me rob a store?','Поможешь ограбить магазин?'],['me','Jasne, ziomal.','Sure, man.','Конечно, бро.'],['j','Trzymaj pistolet, może się przydać.','Take this gun, you might need it.','Держи пистолет, пригодится.',()=>{M.give=0;hold(fr.arms[1],-1.05)}],['me','Dobra. Wskakuj do vana!','Alright. Hop in the van!','Ладно. Прыгай в фургон!',()=>{drop();M.give=null;fr.arms[1].rotation.x=0;inv.guns.pistolet={mag:12,res:96};equip('pistolet');save()}]],()=>{M.cut=false;M.st=2;say(L('Wsiądź do vana (F)','Get in the van (F)','Садись в фургон (F)')[LG],4)})};
function spawnVan(x=5,z=FZ+6.4,a=0){forceCol='#f4f5f7';const c=car(x,z,a,0,'van');forceCol=null;c.g.scale.set(1.05,1.18,1.05);cars.push(c);M.van=c;
{const v=new Bag(),D='#1a1d24';for(const e of[-1.255,1.255]){v.box(D,e,1.5,-1.55,.03,.07,4.6);v.box(D,e,1.35,-1.2,.03,.05,.28)}v.box(D,0,1.1,-4.08,.04,.9,.03);v.box(D,.2,1.35,-4.1,.25,.05,.03);for(const e of[-.95,.95])v.box(D,e,2.9,-1.6,.07,.07,3.8);for(const e of[-1.33,1.33])v.box(D,e,1.75,1.2,.14,.3,.16);v.mesh(VC,c.g)}}
const SEATY=.44;
for(const l of fr.legs){const k=new THREE.Group();k.position.y=-.55;for(const o of[...l.children])if(o.position.y<-.6){l.remove(o);o.position.y+=.55;k.add(o)}l.add(k);l.userData.knee=k}
const bend=u=>fr.legs.forEach(l=>{l.rotation.x=-1.5*u;l.userData.knee.rotation.x=1.5*u});
const lap=()=>fr.arms.forEach((a,i)=>a.rotation.set(-.55,0,(i?1:-1)*.05));
const gunArm=i=>{if(fg.parent!==fr.arms[i])fr.arms[i].add(fg)};
const unarm=()=>{M.draw=0;gunArm(1);fr.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.12))};
function seat(){const c=M.van,s=c.g.scale;c.g.add(fr.g);fr.g.scale.set(.66/s.x,.66/s.y,.66/s.z);fr.g.position.set(-.55,SEATY+c.y,-.42);fr.g.rotation.set(0,0,0);unarm();bend(1);lap()}
const obj=document.createElement('div');obj.style.cssText='position:fixed;left:50%;bottom:3%;transform:translateX(-50%);color:#fff;font:700 22px Rubik,sans-serif;text-shadow:0 2px 6px #000;pointer-events:none;display:none;z-index:6;white-space:nowrap';document.body.appendChild(obj);
const cash=new THREE.Group(),wad=new THREE.Group();for(const g of[cash,wad]){const k=new Bag();k.box('#3fa34d',0,0,0,.34,.07,.2);k.box('#d9f2d0',0,0,0,.08,.08,.21);k.mesh(VC,g);g.position.set(0,-1.04,.06)}
const sack=new THREE.Group(),K_=S.keeper;{const k=new Bag(),B='#14151a',T='#2b2d35';k.add(GEO.cyl,B,0,0,0,.42,1.3,.42,0,0,Math.PI/2);for(const e of[-1,1]){k.ball(B,e*.65,0,0,.42,.4,1,1);k.add(GEO.cyl,T,e*.3,0,0,.44,.09,.44,0,0,Math.PI/2);k.box(T,e*.3,.55,0,.07,.32,.09);k.box(T,e*.72,0,0,.08,.3,.34)}k.box(T,0,.72,0,.68,.08,.11);k.box('#8d929c',0,.425,0,1.1,.025,.05);k.box('#c9ced6',.5,.44,.05,.05,.02,.14);k.box(T,0,-.05,.41,.55,.34,.05);k.mesh(VC,sack)}
const big=document.createElement('div');big.style.cssText='position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);text-align:center;font:900 46px Impact,sans-serif;color:#ffd23f;text-shadow:0 3px 10px #000;pointer-events:none;display:none;z-index:7;white-space:nowrap';document.body.appendChild(big);
const seated=()=>fr.g.parent===M.van.g;
const seatW=()=>{M.van.g.updateMatrixWorld(true);return M.van.g.localToWorld(new V3(-.55,SEATY+M.van.y,-.42))};
function enter(dt){if(M.dt==null){M.dt=.45;door(M.van,1,true);M.from_=fr.g.position.clone()}const u=ease(Math.max(0,Math.min(1,1-(M.dt-=dt)/.45)));fr.g.position.lerpVectors(M.from_,seatW(),u);fr.g.scale.setScalar(1-.34*u);fr.g.rotation.y=M.van.a+Math.PI/2*(1-u);bend(u);if(M.dt<=0){seat();door(M.van,1,false);M.dt=null}}
function board(dt){if(M.dt!=null){enter(dt);return}const c=M.van,v=fr.g.position,ca=Math.cos(c.a),sa=Math.sin(c.a),rx=v.x-c.g.position.x,rz=v.z-c.g.position.z,lx=rx*ca-rz*sa,lz=rx*sa+rz*ca;
let tx=-2.3,tz=-.3;if(lx>-1.5){if(lz>3.3)tz=4.2;else if(lz<-4.9)tz=-5.6;else{tx=lx>1.2?2.5:-2.5;tz=lz>-.6?4.2:-5.6}}
const w=spotOf(c,tx,tz),at=walk([w.x,w.z],dt);if((at&&tz==-.3)||(Math.abs(c.v)>5&&Math.hypot(rx,rz)<8))enter(dt)}
function walk(to,dt){const v=fr.g.position;if(M.ex)return false;const goalW={x:to[0],z:to[1]},w_=around(v,goalW,M.van),dx=w_.x-v.x,dz=w_.z-v.z,d=Math.hypot(dx,dz);if(d<.15){fr.legs.forEach(l=>l.rotation.x=0);return w_===goalW}const k=Math.min(d,7*dt);v.x+=dx/d*k;v.z+=dz/d*k;v.y=.3;fr.g.rotation.y=Math.atan2(dx,dz);M.ph=(M.ph||0)+dt*11;fr.legs.forEach((l,i)=>l.rotation.x=Math.sin(M.ph+i*Math.PI)*.7);return false}
function out(){const w=spotOf(M.van,-2.3,-.3);if(fr.g.parent===M.van.g){M.ex={t:0,a:seatW(),b:new V3(w.x,.3,w.z),c:M.van};door(M.van,1,true)}sc.add(fr.g);fr.g.scale.setScalar(1);fr.g.position.set(w.x,.3,w.z);fr.g.rotation.set(0,0,0);bend(0);unarm()}
const door=()=>[S.x,S.z+S.s*7.6];
function rob(){M.st=4;armor=100;equip('pistolet');
fr.g.position.set(S.x+1.3,.33,S.z-S.s*.4);fr.g.rotation.y=S.s>0?Math.PI:0;fr.legs.forEach(l=>l.rotation.x=0);fr.arms[1].rotation.x=-1.55;sack.clear();sack.add(lootBag(),zip,pull);zip.visible=pull.visible=false;M.hold=null;sack.rotation.set(0,0,0);sack.position.set(S.x+.5,.9,S.z-S.s*3.3);M.lift=0;M.put=M.back=null;M.sit=0;sack.scale.setScalar(.42);sc.add(sack);
const bag=()=>{M.throws=Math.min(3,(M.throws||0)+2);tray.visible=true;if(!M.pu){M.pu=0;M.grab=false}};tray.position.set(S.x-.75,1.72,S.z-S.s*2.95);sc.add(tray);tray.visible=false;M.throws=0;M.pu=0;M.sq=0;M.full=0;M.packing=false;
talk([['j','Ręce do góry! To jest napad!','Hands up! This is a robbery!','Руки вверх! Это ограбление!'],['k','O Boże! Nie strzelajcie!','Oh God! Don’t shoot!','Боже! Не стреляйте!'],['me','Kasa do torby! Już!','Money in the bag! Now!','Деньги в пакет! Живо!',bag],['k','Dobrze, już pakuję…','Okay, I’m packing it…','Хорошо, складываю…',bag],['j','Szybciej, wyjmuj!','Faster, take it out!','Быстрее, доставай!',bag],['k','To już wszystko, przysięgam!','That’s all, I swear!','Это всё, клянусь!',bag],['me','Kładź torbę na ladę i siadaj na ziemię!','Put the bag on the counter and sit down!','Клади пакет на стойку и садись на пол!',()=>{M.put=0}]],()=>{M.canTake=true;btn.style.display='block'})}
const btn=document.createElement('button');btn.textContent='🎒 Weź torbę (F / klik)';btn.style.cssText='position:fixed;left:50%;bottom:22%;transform:translateX(-50%);z-index:8;display:none;font:700 20px Rubik,sans-serif;padding:14px 26px;border:0;border-radius:12px;background:#ffd23f;color:#14213d';document.body.appendChild(btn);
function take(){if(!M.canTake||drive||paused||Math.hypot(pos.x-sack.position.x,pos.z-sack.position.z)>5)return false;M.canTake=false;btn.style.display='none';M.back=0;M.from=sack.position.clone();M.hold=pos.clone();M.look_=Math.atan2(sack.position.x-pos.x,sack.position.z-pos.z);sfx('click');return true}
M.take=take;btn.onclick=take;addEventListener('mousedown',()=>{if(M.canTake)take()});
const stack=()=>{const g=new THREE.Group(),k=new Bag();for(let i=0;i<3;i++){k.box(i%2?'#4caf50':'#3fa34d',(i-1)*.012,i*.05-.05,(i%2)*.015,.42,.045,.21)}k.box('#f4f1e8',0,0,0,.1,.17,.225);k.box('#d9f2d0',.14,.052,0,.05,.012,.1);k.mesh(VC,g);return g};
const tray=new THREE.Group();{const k=new Bag();k.box('#2b2f3a',0,0,0,.7,.08,.5);for(const e of[-.34,.34])k.box('#4a5060',e,.07,0,.03,.1,.5);for(let i=0;i<6;i++){const x=-.2+(i%3)*.2,z=i<3?-.11:.11;k.box('#3fa34d',x,.09,z,.17,.1,.19);k.box('#f4f1e8',x,.095,z,.05,.105,.195)}k.mesh(VC,tray)}
const held=stack();held.position.set(0,-1.06,.08);
function packTick(dt){const base=S.s>0?0:Math.PI,side=S.s>0?1:-1;
for(let i=M.bags.length-1;i>=0;i--){const b=M.bags[i];b.u=Math.min(1,b.u+dt/.34);const u=b.u,to=sack.position;b.m.position.lerpVectors(b.from,new V3(to.x,to.y+.22,to.z),u);b.m.position.y+=Math.sin(u*Math.PI)*.55;b.m.rotation.set(u*5,u*3,u*2);b.m.scale.setScalar(1-.3*u*u);
if(u>=1){sc.remove(b.m);M.bags.splice(i,1);M.sq=1;M.full=(M.full||0)+1;snd('pack')}}
if(M.sq>0){M.sq=Math.max(0,M.sq-dt*4);const f=.42+Math.min(.14,(M.full||0)*.018),k=Math.sin(M.sq*Math.PI)*.07;sack.scale.set(f+k,f-k,f+k)}
if(!M.pu&&M.pu!==0)return;if(M.put!=null||M.throws<=0||(M.lift!=null&&M.lift<1)){if(M.put!=null)M.throws=0;if(M.packing){M.packing=false;if(held.parent)held.parent.remove(held);K_.g.rotation.set(0,base,0);K_.arms.forEach(a=>a.rotation.set(0,0,0))}if(M.put!=null)tray.visible=false;M.pu=0;return}
M.packing=true;M.pu+=dt/1.05;const u=M.pu;packPose(K_,u,base,side,held,from=>{const m=stack();m.position.copy(from);sc.add(m);M.bags.push({m,from,u:0})});
if(u>=1){M.pu=0;M.throws--}}
M.kit={stack,tray};
const zip=new THREE.Mesh(new THREE.BoxGeometry(.92,.04,.13),new THREE.MeshLambertMaterial({color:0xb9bec7})),pull=new THREE.Mesh(new THREE.BoxGeometry(.07,.12,.1),new THREE.MeshLambertMaterial({color:0xe0b84a}));zip.position.set(0,.715,-.08);pull.position.set(0,.77,-.08);Object.assign(M.kit,{zip,pull});
function police(){const n0=cops.length;M.clear=false;M.hot=true;M.alarm=20;heat=12;calm=0;copT=6;for(const e of[-1,1]){const c=car(S.x+e*7,S.z+S.s*19,Math.PI/2,0,'police');cars.push(c);copCars.push(c);for(const k of[-2,2])spawnCop(false,{x:S.x+e*7+k,y:0,z:S.z+S.s*22})}M.squad=cops.slice(n0)}
function chase(dt){if(M.seen||!M.last)M.last={x:pos.x+(M.seen?0:R(-90,90)),z:pos.z+(M.seen?0:R(-90,90))};const aim=M.last;if(!M.pol){M.pol=[];for(const[a,b]of[[0,60],[0,-60],[60,0]]){const x=Math.round(pos.x/60)*60+a,z=Math.round(pos.z/60)*60+b,c=car(x,z,0,0,'police');crew(c);cars.push(c);copCars.push(c);M.pol.push({c,t:[x,z]})}}
for(const P of M.pol){if(P.c.wreck||P.c.burning)continue;const v=P.c.g.position,d=Math.hypot(pos.x-v.x,pos.z-v.z);if(d<7&&M.seen)continue;let[tx,tz]=P.t;if(Math.hypot(tx-v.x,tz-v.z)<1){const n=[[60,0],[-60,0],[0,60],[0,-60]].map(([a,b])=>[tx+a,tz+b]).filter(q=>Math.abs(q[0])<=300&&Math.abs(q[1])<=300).sort((a,b)=>Math.hypot(a[0]-aim.x,a[1]-aim.z)-Math.hypot(b[0]-aim.x,b[1]-aim.z)+(M.seen?0:R(-60,60)));P.t=n[0];[tx,tz]=n[0]}
const dx=tx-v.x,dz=tz-v.z,l=Math.hypot(dx,dz)||1,k=Math.min(l,24*dt);copFire(P.c,dt);if(M.seen&&pursue(P.c,dt)){P.t=[Math.round(v.x/60)*60,Math.round(v.z/60)*60];continue}v.x+=dx/l*k;v.z+=dz/l*k;P.c.a=P.c.g.rotation.y=Math.atan2(dx,dz)}
if((M.sir=(M.sir||0)-dt)<=0&&AC){M.sir=.6;M.hi=!M.hi;tone(M.hi?760:560,AC.currentTime,.5,'sine',.08,master)}}
function gottShoot(dt){M.gcd=(M.gcd||0)-dt;const van=M.van;van.g.updateMatrixWorld(true);const o=van.g.localToWorld(new V3(-1.45,2,-.4));let best=null,bd=50;
if(heat&&drive===van){for(const p of cops){const d=p.g.position.distanceTo(o);if(!p.dead&&!(p.down>0)&&d<bd){bd=d;best={p,at:p.g.position.clone().setY(1.8)}}}
for(const P of[...(M.pol||[]),...HUNT]){const c=P.c,d=c.g.position.distanceTo(o);if(!c.wreck&&!c.burning&&c!==van&&d<bd){bd=d;best={c,at:c.g.position.clone().setY(1.3)}}}}
M.hold_=best?1.2:Math.max(0,(M.hold_||0)-dt);M.draw=Math.max(0,Math.min(1,(M.draw||0)+(M.hold_>0?dt/.45:-dt/.45)));
if(best)M.aim=best.at.clone();
const side=M.aim&&van.g.worldToLocal(M.aim.clone()).x>-.55?1:0,arm=fr.arms[side],rest=new THREE.Quaternion().setFromEuler(new THREE.Euler(-.55,0,(side?1:-1)*.05));
lap();if(M.draw<=0||!M.aim){gunArm(1);return}gunArm(side);
fr.g.updateMatrixWorld(true);const sh=arm.getWorldPosition(new V3()),d=M.aim.clone().sub(sh).normalize().applyQuaternion(fr.g.getWorldQuaternion(new THREE.Quaternion()).invert()),aim=new THREE.Quaternion().setFromUnitVectors(new V3(0,-1,0),d);
arm.quaternion.copy(rest).slerp(aim,ease(M.draw));
if(!best||M.draw<1||M.gcd>0)return;fr.g.updateMatrixWorld(true);const hand=arm.localToWorld(new V3(0,-1.2,.05)),to=best.at.clone().sub(hand),len=to.length();to.normalize();if(cast(hand,to,2,len).wall)return;M.gcd=.55;
const m=new THREE.Mesh(tracerG,tracerM);m.position.copy(hand).addScaledVector(to,len*.5);m.scale.z=len;m.lookAt(hand.clone().addScaledVector(to,len));sc.add(m);tracers.push({m,t:.06});if(AC)gunSound('pistolet');arm.rotateX(-.12);
if(best.p)knockPed(best.p,40);else{const end=hand.clone().addScaledVector(to,len-1);damageCar(best.c,14,end,to.clone().negate());bits(end.x,end.y,end.z,sparkM,3)}}
function jaker(dt){const v=fr.g.position;if(fr.g.parent===M.van.g)gottShoot(dt);else gunArm(1);fg.visible=fr.g.parent===M.van.g?M.draw>.25:M.st>=3.5&&M.st<=5;if(!fg.visible&&M.st>5)fr.arms[1].rotation.x=0;
if(M.st==5&&!M.clear&&fr.g.parent!==M.van.g)roam(dt);if(M.st==5&&M.clear&&M.leg<2&&shopAt(v)!==S)M.leg=2;if(fr.g.parent===M.van.g){if(!drive&&M.st>=3.5&&M.st<4){out();M.leg=0}return}
if(M.st==3.5){const path=[door(),[S.x,S.z+S.s*4],[S.x+1.3,S.z-S.s*.4]];if(M.leg<3&&walk(path[M.leg],dt))M.leg++}
if(M.st==5){if(M.leg==null||M.leg>2)M.leg=0;const w=spotOf(M.van,-2.3,-.3),path=[[S.x,S.z+S.s*4],door(),[w.x,w.z]];if(M.leg<2){if(walk(path[M.leg],dt))M.leg++}else if(M.clear&&walk(path[2],dt)&&(!drive||Math.abs(drive.v)<2))enter(dt);
let e=null,bd=30;for(const p of cops){const d=p.g.position.distanceTo(v);if(!p.dead&&!(p.down>0)&&d<bd){bd=d;e=p}}
if(e&&(M.cd=(M.cd||0)-dt)<=0){M.cd=1.1;const o=new V3(v.x,2.2,v.z),to=e.g.position.clone().setY(1.8).sub(o),len=to.length();to.normalize();if(!cast(o,to,1,len).wall){fr.g.rotation.y=Math.atan2(to.x,to.z);fr.arms[1].rotation.x=-1.55;const m=new THREE.Mesh(tracerG,tracerM);m.position.copy(o).addScaledVector(to,len*.5);m.scale.z=len;m.lookAt(e.g.position.x,1.8,e.g.position.z);sc.add(m);tracers.push({m,t:.06});if(AC)gunSound('pistolet');knockPed(e,40)}}}}
let H=null;
function house(){if(H)return H;let best=null,bd=1e9;
for(const k of blds){if(k.h<8||Math.abs(k.x)>290||Math.abs(k.z)>290)continue;const rx=Math.round(k.x/60)*60,d=Math.sign(k.x-rx)||1,fx=k.x-d*k.w,gap=Math.abs(fx-rx),sc_=Math.abs(Math.hypot(k.x-S.x,k.z-S.z)-200)+(collide({x:fx-d*2.2,y:0,z:k.z},.8)?1000:0)+(gap>26?500:0);if(sc_<bd){bd=sc_;best={rx,d,fx,z:k.z}}}
const{rx,d,fx,z}=best,g=new THREE.Group(),b=new Bag(),X=o=>fx-d*o;
b.box('#0d0f14',X(.06),1.6,z,.08,3.2,2);for(const e of[-1.1,1.1])b.box('#c9ced6',X(.2),1.65,z+e,.22,3.3,.18);b.box('#c9ced6',X(.2),3.38,z,.22,.18,2.4);b.box('#3a3f4a',X(.8),3.75,z,1.6,.14,3.4);b.box('#8d929c',X(1.2),.12,z,2.4,.06,2.6);b.mesh(VC,g);
const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.65),paint(256,64,c=>{c.fillStyle='#14213d';c.fillRect(0,0,256,64);c.fillStyle='#fff';c.font='700 40px Impact,sans-serif';c.textAlign='center';c.fillText('BLOK 7',128,47)}));sign.position.set(X(.35),4.3,z);sign.rotation.y=-d*Math.PI/2;g.add(sign);
const door=new THREE.Group(),w=new Bag();door.position.set(X(.2),0,z-.95);w.box('#46566b',0,1.6,.95,.1,3.15,1.9);w.box('#9fd8ff',-d*.06,2.2,.95,.02,1.1,1.1);w.box('#e0b84a',-d*.1,1.45,1.65,.1,.14,.14);w.mesh(VC,door);g.add(door);
const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,14,16,1,true),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.3,side:2,depthWrite:false}));beam.position.set(rx+d*4,7,z);g.add(beam);sc.add(g);
return H={door,beam,d,road:[rx,z],front:[X(2),z],inside:[X(-1.2),z]}}
function bye(){const v=drive.g.position,hx=Math.round((v.x-30)/60)*60+30,hz=Math.round((v.z-30)/60)*60+30,px=v.x,pz=v.z;M.st=5.5;M.hot=false;M.lock=true;heat=0;drive.v=0;goalPt=route=null;for(const q of M.pol||[])q.c.g.position.y=-50;
M.lock=false;M.st=5.7;sack.visible=true;const h=house();h.beam.visible=true;h.door.rotation.y=0;window.gpsY=true;setGoal(h.road);
talk([['j','Uff… chyba ich zgubiliśmy.','Phew… I think we lost them.','Фух… кажется, оторвались.'],['j','Odwieź mnie pod mój blok. Masz na GPS.','Drive me to my apartment block. It’s on the GPS.','Отвези меня к моей многоэтажке. Смотри на GPS.']])}
function drop_(){const h=house();M.st=5.5;M.lock=true;drive.v=0;goalPt=route=null;h.beam.visible=false;window.gpsY=false;
talk([['j','Ja spadam na razie, zadzwonię do ciebie niedługo.','I’m off for now, I’ll call you soon.','Я пока пошёл, скоро позвоню.'],['me','Okej, nara.','Okay, later.','Окей, пока.']],()=>{out();M.path=[h.front,h.inside]})}
function reset(){window.gpsY=false;if(H){H.beam.visible=false;H.door.rotation.y=0}drop();M.dt=null;cash.visible=wad.visible=false;M.throws=M.pu=M.full=M.sq=0;tray.visible=false;if(held.parent)held.parent.remove(held);K_.g.rotation.set(0,S.s>0?0:Math.PI,0);unarm();M.give=null;M.last=M.seen=null;M.away=0;obj.style.display='none';adiszStop();if(window.speechSynthesis)speechSynthesis.cancel();M.lock=false;M.path=null;restore();M.bags.forEach(b=>sc.remove(b.m));M.bags=[];sc.remove(sack,gun);M.sit=0;M.lift=M.put=M.back=null;M.canTake=M.alarmed=M.clear=false;M.squad=[];btn.style.display='none';sack.visible=true;if(M.low)M.low.visible=false;K_.legs.forEach(l=>{l.visible=true;l.rotation.x=0;if(l.userData.knee)l.userData.knee.rotation.x=0});K_.kn=0;K_.ky=null;K_.g.position.y=.33;K_.g.scale.y=1;K_.arms.forEach(a=>a.rotation.x=0);M.pol=null;goalPt=route=null}
const fov_=document.createElement('div');fov_.style.cssText='position:fixed;inset:0;z-index:100;display:none;place-content:center;justify-items:center;gap:16px;background:#000;color:#fff;font:700 20px Rubik,sans-serif;text-align:center';
fov_.innerHTML='<div style="font:900 min(11vw,80px) Impact,sans-serif;color:#e0262f;letter-spacing:4px">MISJA NIEUDANA</div><div></div><button style="font:inherit;padding:12px 26px">X — anuluj misję</button><button style="font:inherit;padding:12px 26px">Z — spróbuj ponownie</button>';document.body.appendChild(fov_);let failed=false;
function fail(why){if(failed)return;failed=true;paused=true;free();for(const k in K)K[k]=false;trigger=drag=false;if(window.speechSynthesis)speechSynthesis.cancel();fov_.children[1].textContent=why;fov_.style.display='grid'}
function choose(again){if(!failed)return;failed=false;fov_.style.display='none';if(drive){drive.v=0;drive.g.remove(meDrv);drive=null;orbit=0;rest()}job=null;clearWanted();hp=100;man.visible=true;if(!again&&M.rep){M.replayStop();paused=false;lock();return}if(G2.st>=1){G2.retry(again);save();paused=false;lock();return}end(false);
if(again){const w=spotOf(M.van,-4,-3);pos.set(w.x,0,w.z);man.position.copy(pos);M.st=2;inv.guns.pistolet={mag:12,res:96};equip('pistolet')}save();paused=false;lock()}
fov_.children[2].onclick=()=>choose(false);fov_.children[3].onclick=()=>choose(true);
addEventListener('keydown',e=>{if(!failed)return;e.preventDefault();e.stopImmediatePropagation();if(e.code=='KeyX')choose(false);if(e.code=='KeyZ')choose(true)},true);
M.restoreWin=()=>{M.st=6;sc.remove(fr.g);M.unlocked[1]=true;if(savedAt?.clan){G2.clan=true;M.unlocked[2]=true}};M.fail=fail;M.active=()=>M.st>=2&&M.st<=5||G2.active();
M.unlocked={1:false,2:false};M.rep=null;
M.replayEnd=()=>{const r=M.rep;if(!r)return;M.rep=null;if(r.n==1){M.st=6;bend(0);sc.remove(fr.g)}if(M.unlocked[2]){G2.clear();G2.finish()}else if(r.waiting)G2.meet();save()};
M.replayBusy=()=>!M.rep&&(M.st>=1&&M.st<6||G2.st>=2&&G2.st<10);
function leaveAll(){failed=false;fov_.style.display='none';if(drive){keepCar(drive);drive.v=0;drive.g.remove(meDrv);drive=null;orbit=0;rest()}job=null;sitting=null;clearWanted();hp=100;man.visible=true;M.hush();M.ex=null;M.bigT=0;big.style.display='none'}
M.replayStop=()=>{if(!M.rep)return;leaveAll();if(M.rep.n==1){bend(0);end(false)}M.replayEnd()};
M.replay=n=>{if(!M.unlocked[n]||M.replayBusy()||dying)return false;M.replayStop();leaveAll();const waiting=G2.st==1;M.rep={n,waiting};G2.clear();bend(0);
if(n==1){end(false);intro()}else{M.st=6;G2.replay()}return true};
M.talk=talk;M.talking=()=>!!(M.q.length||M.done);M.spawnVan=spawnVan;M.hush=()=>{M.q=[];M.done=null;div.style.display='none';adiszStop();if(window.speechSynthesis)speechSynthesis.cancel()};M.banner=h=>{big.innerHTML=h;big.style.display='block';M.bigT=7};
function end(win){M.st=win?6:0;M.hot=false;M.cut=false;M.alarm=0;M.q=[];M.done=null;M.leg=null;div.style.display='none';reset();if(!win){home();if(M.van&&drive!==M.van){sc.remove(M.van.g);cars.splice(cars.indexOf(M.van),1)}spawnVan()}
if(win){const again=!!M.rep;M.unlocked[1]=true;if(again)M.replayEnd();else{money+=200;save()}big.innerHTML='MISSION COMPLETE<br><span style="color:#7dff9b">+$200</span><br><small style="font-size:22px;color:#fff">'+L('400 $ poszło do GottaStrala','$400 went to GottaStral','400 $ ушли GottaStral')[LG]+'</small>';if(again)big.innerHTML='POWTÓRKA UKOŃCZONA';big.style.display='block';M.bigT=7}}
const gone={c:[],p:[]},near=o=>Math.hypot(o.g.position.x-S.x,o.g.position.z-S.z)<55;
function clear(){for(let i=cars.length-1;i>=0;i--){const c=cars[i];if(c!==M.van&&c!==drive&&!copCars.includes(c)&&near(c)){sc.remove(c.g);gone.c.push(...cars.splice(i,1))}}for(let i=peds.length-1;i>=0;i--){const q=peds[i];if(!q.cop&&!q.keeper&&near(q)){sc.remove(q.g);gone.p.push(...peds.splice(i,1))}}}
function restore(){for(const c of gone.c){sc.add(c.g);cars.push(c)}for(const q of gone.p){sc.add(q.g);peds.push(q)}gone.c=[];gone.p=[]}
const quiet={c:[],p:[]},close=o=>Math.hypot(o.g.position.x-FX,o.g.position.z-FZ)<30;
function hush(){if(M.st<2&&Math.hypot(pos.x-FX,pos.z-FZ)<60){for(let i=peds.length-1;i>=0;i--){const q=peds[i];if(!q.cop&&!q.keeper&&close(q)){sc.remove(q.g);quiet.p.push(...peds.splice(i,1))}}for(let i=cars.length-1;i>=0;i--){const c=cars[i];if(c.ai&&close(c)){sc.remove(c.g);quiet.c.push(...cars.splice(i,1))}}}
else if(M.st!=2&&(quiet.p.length||quiet.c.length)){for(const q of quiet.p){sc.add(q.g);peds.push(q)}for(const c of quiet.c){sc.add(c.g);cars.push(c)}quiet.p=[];quiet.c=[]}}
M.tick=dt=>{hush();
if(M.st>=3&&M.st<=5){if(Math.hypot(pos.x-S.x,pos.z-S.z)<90&&!(M.st==5&&M.hide))clear();else restore()}
if(M.st==4||M.st==5)copT=9;
if(M.st==5.7){calm=0;heat=0;copT=9;const h=house();if(M.van.wreck){h.beam.visible=false;window.gpsY=false;goalPt=route=null;end(true)}else if(drive===M.van&&Math.hypot(pos.x-h.road[0],pos.z-h.road[1])<15&&Math.abs(drive.v)<3&&!M.q.length&&!M.done)drop_()}
if(M.path&&M.path.length==1){const h=house();if(!h.door.rotation.y)snd('dopen');h.door.rotation.y=h.d*Math.min(1.7,Math.abs(h.door.rotation.y)+dt*4)};
if(M.st==5.5){calm=0;heat=0;if(!M.q.length&&!M.done&&M.path){if(walk(M.path[0],dt*.6))M.path.shift();if(!M.path.length){M.path=null;sc.remove(fr.g);M.lock=false;end(true)}}}
if(!M.van)spawnVan();
if(M.van.wreck&&M.st>=2&&M.st<=5){say(L('Van zniszczony — misja nieudana','Van destroyed — mission failed','Фургон уничтожен — миссия провалена')[LG],4);fail('Van zniszczony');return}
if(M.bigT>0&&(M.bigT-=dt)<=0)big.style.display='none';
if(M.q.length||M.done){if((M.t-=dt)<=0)next()}
if(M.give!=null)M.give=Math.min(1,M.give+dt*.6);
if(M.st==0&&!drive&&!job&&Math.hypot(pos.x-FX,pos.z-FZ)<3.2)intro();
if(M.st==2){if(!seated()){board(dt);if(drive===M.van&&msgT<=0)say('Poczekaj, aż GottaStral wsiądzie!',1)}}
if(M.st>=2&&M.st<=5&&!seated()&&Math.hypot(pos.x-fr.g.position.x,pos.z-fr.g.position.z)>55){fail('Zostawiłeś GottaStrala');return}
if(M.st==2&&drive===M.van&&seated()&&!job){M.st=3;setGoal([S.x,S.z+S.s*10]);say(L('Jedź do sklepu','Drive to the store','Езжай к магазину')[LG],4)}
if(M.st==3&&drive===M.van&&Math.hypot(pos.x-S.x,pos.z-S.z)<18&&Math.abs(drive.v)<3){M.st=3.5;goalPt=route=null;say(L('Wysiądź (F) i wejdź do sklepu','Get out (F) and enter the store','Выходи (F) и зайди в магазин')[LG],5)}
if(M.st>=3.5&&M.st<6)jaker(dt);else if(M.st==3&&seated()){gottShoot(dt);fg.visible=M.draw>.25}
if(M.st==3.5&&!drive&&!job&&shopAt(pos)===S&&!seated()&&M.leg>=3)rob();
if(M.st==4||M.bags.length)packTick(dt);
if(M.fly!=null&&M.fly<1){M.fly=Math.min(1,M.fly+dt);const u=M.fly;sack.position.set(S.x+.9+(pos.x-S.x-.9)*u,1+u*.6+Math.sin(u*Math.PI)*1.6,S.z-S.s*3.5+(pos.z-S.z+S.s*3.5)*u)}if(M.lift!=null&&M.lift<1){M.lift=Math.min(1,M.lift+dt*1.2);sack.position.set(S.x+.5,.9+1.07*M.lift+Math.sin(M.lift*Math.PI)*.4,S.z-S.s*(3.3-.6*M.lift));K_.arms.forEach(a=>a.rotation.x=-.3-1.1*M.lift)}
if(M.put!=null&&M.put<1){M.put=Math.min(1,M.put+dt*.8);const u=M.put;sack.position.set(S.x+.5+.4*u,1.97+Math.sin(u*Math.PI)*.7,S.z-S.s*(2.7-.35*u));K_.arms.forEach(a=>a.rotation.x=-1.4-Math.sin(u*Math.PI)*.6);if(u==1){M.sit=.001;sfx('door')}}
if(M.sit){M.sit=Math.min(1,M.sit+dt*1.8);const u=M.sit;K_.legs.forEach(l=>{l.visible=true;l.rotation.x=0});K_.g.position.y=.33;K_.ky=null;K_.kn=u;kneel(K_,true,0);K_.arms.forEach(a=>a.rotation.x=-2.7*u)}
if(M.back!=null&&(M.st==4||M.st>=5&&M.st<6)){M.back=Math.min(1,M.back+dt*.27);const u=M.back,seg=(a,b)=>ease(Math.max(0,Math.min(1,(u-a)/(b-a)))),
at=(f,y,sd=0)=>new V3(pos.x+Math.sin(face)*f+Math.cos(face)*sd,pos.y+y,pos.z+Math.cos(face)*f-Math.sin(face)*sd),front=at(.72,1.5),low=at(.3,1.15,.8),high=at(-.1,2.55,.85),back=at(-.34,1.35,.44);
if(u<.2)sack.position.lerpVectors(M.from,front,seg(0,.2));else if(u<.55)sack.position.copy(front);else if(u<.68)sack.position.lerpVectors(front,low,seg(.55,.68));
else if(u<.9){const v=seg(.68,.9);sack.position.copy(low).multiplyScalar((1-v)*(1-v)).addScaledVector(high,2*v*(1-v)).addScaledVector(back,v*v)}else{sack.position.copy(back);sack.position.y-=Math.sin(seg(.9,1)*Math.PI)*.09}
sack.rotation.set(0,face+.8*seg(.7,.9),-.5*Math.sin(seg(.6,.9)*Math.PI)+.2*seg(.8,1));sack.visible=!drive;if(u>.87&&!drive)wearStrap();
const z=seg(.27,.52);zip.visible=pull.visible=z>0;zip.scale.x=Math.max(.01,z);zip.position.x=-.46+.46*z;pull.position.x=-.46+.92*z;if(z<=0)M.zipped=false;else if(!M.zipped){M.zipped=true;snd('zip')}if(0){M.zs=.05;tone(1500+z*1400,AC.currentTime,.025,'square',.05,master)}
if(u==1&&M.st==4&&!M.alarmed){M.alarmed=true;talk([['j','Alarm, kurwa! Gliny! Zdejmujemy ich!','The alarm, shit! Cops! Take them out!','Сигнализация, блядь! Копы! Валим их!',police]],()=>{M.st=5;M.away=0})}}
if(M.alarm>0){M.alarm-=dt;if((M.beep=(M.beep||0)-dt)<=0&&AC){M.beep=.5;tone(960,AC.currentTime,.22,'square',.12,master,700)}}
if(M.st==5){calm=0;heat=Math.max(8,Math.min(13,heat||8));obj.style.display='block';
if(!M.clear){const left=M.squad.filter(p=>!p.dead&&cops.includes(p)).length;if(drive){drive.v=0;say('Najpierw zdejmijcie policję!',1)}
obj.textContent='🎯 '+L('Zdejmij policję','Take out the police','Убери полицию')[LG]+': '+left;if(!left){M.clear=true;talk([['j','Czysto! Uciekamy!','Clear! Let’s go!','Чисто! Уходим!']])}return}
const far=Math.hypot(pos.x-S.x,pos.z-S.z)>40;if(drive===M.van&&far)chase(dt);
const units=[...cops.filter(c=>!c.dead).map(c=>c.g),...(M.pol||[]).map(q=>q.c.g)];
if((M.look=(M.look||0)-dt)<=0){M.look=.3;M.seen=units.some(g=>{const o=g.position.clone().setY(1.5),d=new V3(pos.x,1.5,pos.z).sub(o),l=d.length();if(l<8)return true;if(l>55)return false;const h=cast(o,d.normalize(),3,l);return!(h.wall&&h.t<l-1)})}
M.away=!M.seen&&far?M.away+dt:0;obj.innerHTML='<span style="color:#ffd23f">★★★</span> '+(M.away>0?L('Szukają cię… nie pokazuj się','They’re searching… stay out of sight','Тебя ищут… не высовывайся'):L('Zgub policję','Lose the police','Оторвись от полиции'))[LG];
if(M.away>10&&drive===M.van&&seated()){obj.style.display='none';bye()}}
};
const mouth=(par,x,y,z)=>{const g=new THREE.Group(),mk=(col,sx,sy,sz,dz)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshBasicMaterial({color:col}));m.scale.set(sx,sy,sz);m.position.z=dz;g.add(m);return m};
const lip='#8a3d3a',hole=mk('#2a0808',.085,.02,.02,0),teeth=mk('#f2efe8',.06,.012,.012,.014),up=mk(lip,.09,.016,.022,.008),low=mk(lip,.082,.02,.024,.008);g.position.set(x,y,z);g.visible=false;par.add(g);return{g,hole,teeth,up,low,o:0,t:0,n:0}};
const mj=mouth(fr.g,0,2.43,.29),mm=mouth(head,0,-.145,.292),mk=mouth(K_.g,0,2.43,.29);
M.cam=dt=>{const X=M.ex;if(X){X.t+=dt;const u=Math.max(0,Math.min(1,(X.t-.3)/.6));fr.g.position.lerpVectors(X.a,X.b,ease(u));fr.g.scale.setScalar(.66+.34*u);fr.legs.forEach(l=>l.rotation.x=-1.5*(1-u));if(u==1){door(X.c,1,false);M.ex=null}}const T=performance.now()/1000,sp=M.q&&M.done?M.who:null;
if(M.back!=null&&M.back<1&&M.hold){const u=M.back,seg=(a,b)=>ease(Math.max(0,Math.min(1,(u-a)/(b-a))));pos.copy(M.hold);man.position.copy(pos);face=dir=M.look_;man.rotation.y=face;
const K0=[[0,0,0,.12],[.2,-1.05,-.6,-.1],[.55,-1.05,-.6,-.1],[.68,-.55,-.3,.15],[.8,-2.6,-1.2,.35],[.9,-.7,-1.9,.2],[1,0,0,.12]],j=Math.max(1,K0.findIndex(k=>k[0]>=u)),A=K0[j-1],B=K0[j],t=seg(A[0],B[0]),mix=n=>A[n]+(B[n]-A[n])*t;
arms.forEach((a,i)=>{let x=mix(1),e=mix(2),zz=(i?1:-1)*mix(3);if(i&&u>.22&&u<.55){zz=-.45+.75*seg(.27,.52);x=-1.35;e=-.35}a.sh.rotation.set(x,0,zz);a.el.rotation.set(e,0,0)});
body.rotation.x=.22*Math.sin(seg(0,.25)*Math.PI);body.rotation.y=.55*Math.sin(seg(.55,.9)*Math.PI)}
for(const[m,w]of[[mj,'j'],[mm,'me'],[mk,'k']]){const on=sp==w&&M.t>.9;m.g.visible=sp==w;if((m.n-=dt)<=0){m.n=.07+Math.random()*.08;m.t=on?(Math.random()<.2?.08:.3+Math.random()*.7):0}m.o+=((on?m.t:0)-m.o)*Math.min(1,dt*22);const h=.008+m.o*.045;m.hole.scale.y=h;m.up.position.y=h*.8+.006;m.low.position.y=-h-.006;m.teeth.position.y=h*.55;m.teeth.visible=m.o>.25;m.g.scale.x=1-m.o*.18}
if(M.cut)freeHands();if(!M.cut||M.st!=1)return;drag=trigger=false;face=dir=Math.PI;M.ct+=dt;const k=Math.min(1,M.ct/1.1),z1=FZ+3.4-1.85*k,z0=FZ;
pos.set(FX,0,z1);man.position.set(FX,.3,z1);man.rotation.set(0,Math.PI,0);man.visible=body.visible=true;fpLegs.visible=vm.visible=false;fr.g.position.set(FX,.3,z0);
const step=k<1?Math.sin(M.ct*11)*.5:0;fr.legs.forEach(l=>l.rotation.x=0);legs.forEach((l,i)=>{l.hip.rotation.x=i?step:-step;l.knee.rotation.x=0});
const h=M.ct<.95?0:M.ct<1.25?(M.ct-.95)/.3:M.ct<1.9?1:Math.max(0,1-(M.ct-1.9)/.5),side_=M.ct<1.25?1:Math.max(0,1-(M.ct-1.25)/.25),fa=fr.arms[1],ma=arms[0];
fa.rotation.order=ma.sh.rotation.order='YXZ';fa.rotation.set(-2.35*h,-.5*h*(1-side_),.12+1.15*side_*h);
if(M.ct<2.45){fr.g.updateMatrixWorld(true);man.updateMatrixWorld(true);const Q=fa.localToWorld(new V3(0,-1.07,.04));ik(0,ma.sh.parent.worldToLocal(Q),new V3(0,-1,-.3));const w=1-ease(Math.min(1,h));ma.sh.quaternion.slerp(new THREE.Quaternion(),w);ma.el.quaternion.slerp(new THREE.Quaternion(),w);ma.h.curl(M.ct>1.25?.95:.05)}else{ma.el.quaternion.identity();ma.sh.rotation.set(0,0,0)}
if(M.ct>1.25&&!M.clap){M.clap=1;sfx('punch');shake=.1}if(M.ct>2.4&&M.after){const f=M.after;M.after=null;f()}
if(M.ct>2.7){if(sp=='j'&&M.give==null)fa.rotation.set(-.7+Math.sin(T*5)*.35,Math.sin(T*3)*.3,.3);else if(M.give!=null)fa.rotation.set(-1.5,0,.1);if(sp=='me'){ma.sh.rotation.set(-.7+Math.sin(T*5)*.35,-Math.sin(T*3)*.3,-.3);ma.el.rotation.x=-.8}}
if(M.give!=null){const u=M.give,k=Math.min(1,u/.45),back=Math.max(0,(u-.65)/.35),got=u>=.55;fa.rotation.set(-1.2*(got?1-back:k),0,.05);ma.sh.rotation.set(-.3*k-.2*back,0,-.05);ma.el.rotation.x=-.9*k-.3*back;ma.h.curl(got?.9:.2);if(got)hold(ma.h.g,-.1);else hold(fr.arms[1],-1.05)}
cam.position.set(FX-5.6,2.9,FZ+.9);cam.lookAt(FX,1.9,FZ+.9)};
M.blip=(c,a,b,r)=>{const disc=(k,col)=>{c.fillStyle=col;c.beginPath();c.arc(a,b,k,0,7);c.fill()};c.save();
disc(r+4+Math.sin(performance.now()/220)*1.5,'#2563ff55');disc(r+2,'#10131a');disc(r,'#fff');
const g=c.createLinearGradient(a,b-r,a,b+r);g.addColorStop(0,'#5c9bff');g.addColorStop(1,'#1740d6');disc(r-1.6,g);
c.fillStyle='#fff';c.font='900 '+Math.round(r*1.35)+'px Rubik,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('G',a,b+r*.08);c.restore()};
M.FX=FX;M.FZ=FZ;
M.blipW=(c,a,b,r)=>{r+=3;c.save();c.beginPath();c.moveTo(a-r,b-r);c.lineTo(a+r,b-r);c.lineTo(a+r,b+r*.15);c.quadraticCurveTo(a+r*.8,b+r,a,b+r*1.35);c.quadraticCurveTo(a-r*.8,b+r,a-r,b+r*.15);c.closePath();c.fillStyle='#1d6fff';c.fill();c.lineWidth=2;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.font='900 '+(r*1.3|0)+'px Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('W',a,b+1);c.restore()},blipW0=()=>{c.save();c.fillStyle='#10131a';c.beginPath();c.arc(a,b,r+2,0,7);c.fill();c.fillStyle='#4cf0ff';c.beginPath();c.arc(a,b,r,0,7);c.fill();c.strokeStyle='#10131a';c.lineWidth=1.6;for(const k of[.3,.6]){c.beginPath();c.arc(a,b+r*.4,r*k+1,Math.PI*1.25,Math.PI*1.75);c.stroke()}c.fillStyle='#10131a';c.beginPath();c.arc(a,b+r*.42,1.5,0,7);c.fill();c.restore()};
const tick1=M.tick;M.tick=dt=>{tick1(dt);G2.tick(dt)};const cam1=M.cam;M.cam=dt=>{cam1(dt);G2.cam(dt)};
M.meet=()=>G2.meet();M.clanUse=()=>G2.use();M.gangHit=(p,d,h)=>G2.hit(p,d,h);
return M})();
