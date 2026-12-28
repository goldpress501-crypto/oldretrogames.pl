/* ---------- trafienia i strzelanie ---------- */
function slab(o,d,min,max){let a=0,b=1e9,ax=0;for(let k=0;k<3;k++){if(Math.abs(d[k])<1e-6){if(o[k]<min[k]||o[k]>max[k])return null;continue}let q=(min[k]-o[k])/d[k],w=(max[k]-o[k])/d[k];if(q>w)[q,w]=[w,q];if(q>a){a=q;ax=k}b=Math.min(b,w)}return a<=b?{t:a,ax}:null}
function cast(o,d,t0,far=170){let h={t:far,n:new V3(0,1,0)};
if(d.y<-.001&&-o.y/d.y<h.t)h={t:-o.y/d.y,n:new V3(0,1,0),wall:true};
const ex=o.x+d.x*h.t,ez=o.z+d.z*h.t,x0=Math.min(o.x,ex),x1=Math.max(o.x,ex),z0=Math.min(o.z,ez),z1=Math.max(o.z,ez);
for(const s of solids){if(s.x+s.w<x0||s.x-s.w>x1||s.z+s.d<z0||s.z-s.d>z1)continue;const r=slab([o.x,o.y,o.z],[d.x,d.y,d.z],[s.x-s.w,0,s.z-s.d],[s.x+s.w,s.h||(s.w>5?18:5),s.z+s.d]);if(r&&r.t>t0&&r.t<h.t){const n=new V3();n.setComponent(r.ax,-Math.sign(d.getComponent(r.ax)));h={t:r.t,n,wall:true}}}
for(const c of cars){if(!c.g.visible||c===drive)continue;const p=c.g.position;if(Math.abs(p.x-o.x)>far+4||Math.abs(p.z-o.z)>far+4)continue;const[ox,oz]=hitDir(c,o.x-p.x,o.z-p.z),[dx,dz]=hitDir(c,d.x,d.z),top=c.y>0?2.7:2.4;
const open=c.glassGone&&!c.wreck&&!(c.drvG&&!c.slumped)&&!(c.pasG&&!c.pasDead),H=(c.len||0)/2;for(const[mn,mx]of c.big?[[[-1.5,.3,-H],[1.5,1.9,H]],[[-1.45,open?3.2:1.9,-H],[1.45,3.6,H]]]:[[[-1.45,.3,c.type_=='van'?-4.2:-2.8],[1.45,1.62,2.8]],[[-1.25,open?2.35:1.62,c.type_=='van'?-3.9:-1.65],[1.25,top+.1,1.15]]]){const r=slab([ox,o.y-p.y,oz],[dx,d.y,dz],mn,mx);if(r&&r.t>t0&&r.t<h.t){const l=[0,0,0];l[r.ax]=-Math.sign([dx,d.y,dz][r.ax]);const ca=Math.cos(c.a),sa=Math.sin(c.a);h={t:r.t,car:c,cab:mn[1]>1,n:new V3(l[0]*ca+l[2]*sa,l[1],-l[0]*sa+l[2]*ca)}}}}
for(const p of peds){if(!p.g.visible||p.dead||(p.lie&&!(p.down>0)))continue;const v=p.g.position,dn=p.down>0,mx_=dn?v.x-Math.sin(p.g.rotation.y)*1.4:v.x,mz_=dn?v.z-Math.cos(p.g.rotation.y)*1.4:v.z,rd=dn?1.3:.45,r=slab([o.x,o.y,o.z],[d.x,d.y,d.z],[mx_-rd,v.y-.3,mz_-rd],[mx_+rd,v.y+(dn?.6:3),mz_+rd]);if(r&&r.t>t0&&r.t<h.t)h={t:r.t,ped:p,head:!dn&&o.y+d.y*r.t>v.y+2.3,part:o.y+d.y*r.t-v.y,n:d.clone().negate()}}
return h}
const falls=[];
function fallTick(dt){for(let i=falls.length-1;i>=0;i--){const q=falls[i],p=q.p;q.t+=dt;const u=Math.min(1,q.t/.9),hit=Math.min(1,u/.3),d=Math.max(0,(u-.3)/.55),k=Math.min(1,d*d),bounce=u>.82?Math.sin((u-.82)/.18*Math.PI)*.12:0;
q.g.rotation.x=-.3*Math.sin(hit*Math.PI/2)*(1-k)-Math.PI/2*k+bounce;q.g.rotation.z=q.s*.25*Math.sin(u*Math.PI);q.g.position.y=q.gy+.25*k-.3*Math.sin(Math.min(1,u/.6)*Math.PI);
if(p.arms)p.arms.forEach((a,j)=>{a.rotation.x=-2*Math.sin(u*Math.PI)-.3*u;a.rotation.z=(j?-1:1)*(.15+.8*Math.sin(u*Math.PI*.8))});if(p.legs)p.legs.forEach((l,j)=>l.rotation.x=(j?.5:-.9)*Math.sin(u*Math.PI));
if(u>=1){q.g.rotation.z=0;falls.splice(i,1)}}}
function shotPed(p,head,part){if(p.dead)return;if(p.gang){MS.gangHit(p,34,head);return}if(head||p.down>0){knockPed(p,100,head,part);return}
const now=performance.now();if(now-(p.shotAt||0)<60)return;p.shotAt=now;const v=p.g.position;
if(p.cop){knockPed(p,45,false,part);return}p.hp=(p.hp??100)-25;if(p.hp>0){bits(v.x,v.y+1.5,v.z,bloodM,8);crime(1)}else knockPed(p,0,false,part)}
function knockPed(p,dmg=35,head=false,part=1.6){if(p.dead)return;if(!drive&&dmg<999){if(weapon=='fist'||weapon=='noz'){dmg*=1+lv('sila');train('sila',1.5)}}if(p.gang){MS.gangHit(p,dmg,head);return}if(p.down>0){p.dead=true;p.down=25;bits(p.g.position.x,p.g.position.y+.3,p.g.position.z,bloodM,12);crime(p.cop?4:2,p.cop?'copkill':'kill');return}if(p.keeper){head=true;p.keeper.closed=180;say('Sprzedawca nie żyje! Policja już jedzie.',3);crime(4,'kill');heat=Math.max(heat,6)}let die=head;if(!head&&p.cop){p.hp=(p.hp??(p.army?200:120))-dmg;if(p.hp>0){bits(p.g.position.x,p.g.position.y+1.5,p.g.position.z,bloodM,8);crime(1);return}die=true;dmg=0}p.part=part;p.hp=die?0:(p.hp??100)-dmg;p.fear=p.flee=0;p.down=die?25:R(7,12);if(die){p.dead=true;crime(p.cop?4:2,p.cop?'copkill':'kill')}
const g=p.g;g.rotation.order='YXZ';const gy=p.cx!=null?.3:0;falls.push({p,g,gy,t:0,s:Math.random()<.5?-1:1});
bits(g.position.x,gy+1.2,g.position.z,bloodM,14);
if(!p.pool){p.pool=new THREE.Mesh(poolG,bloodM);p.pool.rotation.x=-Math.PI/2;p.pool.position.set(g.position.x,gy+.02,g.position.z);p.pool.scale.setScalar(.3);sc.add(p.pool)}
if(AC&&p.hp>0)scream(p.f,0,.7*Math.max(.1,1-g.position.distanceTo(pos)/55));if(p.hp<=0){p.dead=true;p.down=25}crime((p.cop?3:1)+(p.dead?2:0),p.dead?(p.cop?'copkill':'kill'):0)}
function woundTick(p,dt){const g=p.g,t=performance.now()/1000;p.down-=dt;if(p.pool&&p.pool.scale.x<1.3)p.pool.scale.addScalar(dt*.15);
if(!p.dead){g.rotation.z=0;const leg=p.part<1.25,ax=leg?-.45:p.part>1.8?-1.15:-.7;p.legs[0].rotation.x=leg?-.9:0;p.legs[1].rotation.x=0;p.arms.forEach((a,i)=>{a.rotation.x=ax+Math.sin(t*2)*.03;a.rotation.z=(i?-1:1)*(leg?.25:.7)});
if(p.down<=0&&Math.random()>p.hp/100+.25){p.dead=true;p.down=25}}
else{g.rotation.z=0;p.legs.forEach(l=>l.rotation.x=0);p.arms.forEach(a=>a.rotation.x=0)}
if(p.down<=0){g.rotation.x=g.rotation.z=0;p.legs.forEach(l=>l.rotation.x=0);p.arms.forEach((a,i)=>{a.rotation.x=0;a.rotation.z=(i?1:-1)*.12});if(p.pool){sc.remove(p.pool);p.pool=null}
if(p.dead){p.dead=false;p.hp=100;p.ox=p.oz=0;if(p.temp)p.gone=true}else p.flee=8}}
/* celowanie: ręce w górę; gdy się odwrócisz, ucieczka */
function fearTick(p,dt){const g=p.g,dx=g.position.x-pos.x,dz=g.position.z-pos.z,d=Math.hypot(dx,dz)||1,cos=(dx*Math.sin(dir)+dz*Math.cos(dir))/d,armed_=weapon!='fist'&&!drive&&!job,aimed=armed_&&drag&&!GUNS[weapon].melee&&d<30&&cos>.95;
if(aimed){if(!(p.fear>0)&&!(p.flee>0)&&AC)scream(p.f,0,.7*(1-d/45));p.fear=Math.max(p.fear||0,2);p.flee=0}
if(p.fear>0){p.away=armed_&&cos>.5&&d<45?0:(p.away||0)+dt;if(!aimed)p.fear-=dt;const k=performance.now()/90;p.legs.forEach(l=>l.rotation.x=0);p.arms.forEach((a,i)=>{a.rotation.x=-2.95+Math.sin(k+i*2)*.08;a.rotation.z=(i?1:-1)*.3});g.rotation.y=Math.atan2(-dx,-dz);if(p.lie)g.rotation.x=0;
if(p.away>.7||p.fear<=0){p.fear=p.away=0;p.flee=8;p.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*.12)}return true}
if(p.flee>0){p.flee-=dt;g.position.x+=dx/d*8*dt;g.position.z+=dz/d*8*dt;collide(g.position,.4);g.rotation.x=0;g.rotation.y=Math.atan2(dx,dz);p.ph+=dt*13;const w=Math.sin(p.ph)*.9;p.legs[0].rotation.x=w;p.legs[1].rotation.x=-w;p.arms[0].rotation.x=-w;p.arms[1].rotation.x=w;
if(p.flee<=0){p.ret=true;if(p.lie)g.rotation.x=-Math.PI/2;if(p.temp)p.gone=true}return true}
return false}
/* trafienie w szybę i w kierowcę lub pasażera */
function shootCab(c,end){if(!c.glassGone){c.glassGone=c.broken=true;c.g.traverse(o=>{if(o.material===glassM)o.visible=false});sfx('glass');bits(end.x,end.y,end.z,shardM,22)}
const[lx]=hitDir(c,end.x-c.g.position.x,end.z-c.g.position.z),law=c.type_=='police'||c.type_=='army',pas=c.pasG&&(lx<0||!c.drvG||(law&&c.slumped&&!c.pasDead)),key=pas?'pasG':'drvG';if(!c[key])return;
const g=c[key],y=.9,z=-.35,a=.5;g.rotation.x=a;g.position.set(0,y-y*Math.cos(a)+z*Math.sin(a),z-y*Math.sin(a)-z*Math.cos(a));bits(end.x,end.y,end.z,bloodM,8);
if(law){if(pas){if(!c.pasDead){c.pasDead=true;crime(4,'copkill')}return}if(c.slumped)return;c.slumped=true;c.ai=false;crime(4,'copkill');dropCar(c);tone_horn();c.run={t:2,aim:null,turn:-.75};runaways.add(c);return}
if(pas&&c.drvG&&!c.slumped){c.escape=c.ai=true;c.v=26}if(pas||c.slumped)return;c.slumped=true;c.ai=false;tone_horn();
let best=null,bd=1e9;for(const h of blds){const d=Math.hypot(h.x-c.g.position.x,h.z-c.g.position.z);if(d<bd){bd=d;best=h}}
c.run={t:9,aim:Math.random()<.8?best:null,turn:R(-.5,.5)};runaways.add(c)}
const runaways=new Set();
function tone_horn(){if(!AC)return;const n=hornPlay(HORN_VOL,1,true);if(!n)return;const t=AC.currentTime+2.2;n.g.gain.setTargetAtTime(0,t,.05);n.o.stop(t+.3)}
function runTick(dt){for(const c of runaways){const r=c.run,v=c.g.position;if(c.wreck||c===drive){runaways.delete(c);continue}if((r.t-=dt)<=0){runaways.delete(c);partner(c);continue}
if(r.aim){const w=Math.atan2(r.aim.x-v.x,r.aim.z-v.z);c.a+=Math.max(-1.6*dt,Math.min(1.6*dt,Math.atan2(Math.sin(w-c.a),Math.cos(w-c.a))))}else c.a+=r.turn*dt;
v.x+=Math.sin(c.a)*15*dt;v.z+=Math.cos(c.a)*15*dt;c.g.rotation.y=c.a;const nose={x:v.x+Math.sin(c.a)*2.4,y:0,z:v.z+Math.cos(c.a)*2.4};
if(collide(nose,.5)){v.x=nose.x-Math.sin(c.a)*2.4;v.z=nose.z-Math.cos(c.a)*2.4;dent(c,0,1,14);damageCar(c,CARHP*.3);boomSound(v.distanceTo(pos)+25);bits(nose.x,1.2,nose.z,sparkM,18);runaways.delete(c);partner(c)}}}
function mark(){hitT=.14;if(AC){bus();tone(1900,AC.currentTime,.05,'square',.07,gunBus,1500)}}
function damageCar(c,dmg,point,n){if(c.wreck)return;c.hp-=dmg;if(c===drive||(job&&job.car===c))c.hp=Math.max(30,c.hp);
if(point){c.g.updateMatrixWorld(true);const l=c.g.worldToLocal(point.clone()),ln=n.clone().applyAxisAngle(UP,-c.a);if(c.marks.length<34)c.marks.push(hole(c.g,l,ln))}
c.dmg=Math.max(c.dmg||0,Math.min(100,(1-c.hp/CARHP)*110));
if(c.hp<CARHP*.65&&!c.glassGone){c.glassGone=true;c.g.traverse(o=>{if(o.material===glassM)o.visible=false});sfx('glass')}
if(c.hp<CARHP*.2&&!c.burning){c.burning=true;c.ai=false;c.v=0;say('Auto się pali, odsuń się!',2.5);if(c.drvG)eject(c)}}
function explode(c){if(c.wreck)return;crime(3,'boom');c.wreck=true;c.burning=false;c.ai=false;c.v=0;c.hp=0;c.home.locked=c.locked;c.locked=false;c.deadT=0;c.vy=8;c.tilt=R(-1,1);
if(c.drvG)eject(c);
for(const m of c.marks){c.g.remove(m);if(m.parent)m.parent.remove(m)}c.marks=[];
c.g.traverse(o=>{if(!o.isMesh)return;if(o.material===glassM||o.material===NEON)o.visible=false;else o.material=burntM});
c.doors.forEach(d=>{d.to=-d.s*1.3;doorSet.add(d)});
const p=c.g.position,at_=new V3(p.x,1.4,p.z);
for(let i=0;i<34;i++){const a=R(0,6.28),s=R(2,13);puffFx(at_.clone().add(new V3(R(-1,1),R(-.5,.8),R(-1,1))),pick([0xffd23f,0xff8a1f,0xff4d1a,0xfff1b0]),R(.5,1.3),R(.35,.9),Math.cos(a)*s,R(1,9),Math.sin(a)*s,true)}
for(let i=0;i<22;i++)puffFx(at_.clone().add(new V3(R(-1.5,1.5),R(0,1.5),R(-1.5,1.5))),pick([0x222226,0x3a3a40,0x555560]),R(.7,1.4),R(1.6,3.4),R(-3,3),R(2,7),R(-3,3),false);
bits(p.x,1.5,p.z,burntM,30);bits(p.x,1.5,p.z,sparkM,26);
xLight.position.set(p.x,3,p.z);xLight.intensity=5;
const dist=p.distanceTo(pos);boomSound(dist);shake=Math.max(shake,Math.max(0,1.4-dist/30));
for(const o of cars){if(o===c||o.wreck||!o.g.visible)continue;const d=o.g.position.distanceTo(p);if(d<9){damageCar(o,CARHP*.75*(1-d/9)+10);const[lx,lz]=hitDir(o,p.x-o.g.position.x,p.z-o.g.position.z);dent(o,lx/d,lz/d,10)}}
for(const q of peds){const d=q.g.position.distanceTo(p);if(d<11)knockPed(q,999,true);if(d<60)q.scare=8}
if(drive&&drive!==c&&dist<7)hurt(1000);
if(!drive&&dist<12){const k=Math.max(0,9-dist)*.55;pos.x+=(pos.x-p.x)/Math.max(.1,dist)*k;pos.z+=(pos.z-p.z)/Math.max(.1,dist)*k;collide(pos,.6);vy=6+(9-dist)*.4;jy=Math.max(jy,.05);hurt(dist<7?1000:150*(1-dist/12))}}
function wrecksTick(dt){for(let i=0;i<cars.length;i++){const c=cars[i],p=c.g.position;
if(c.burning){c.hp-=dt*11;c.fireT=(c.fireT||0)-dt;if(c.fireT<=0){c.fireT=.05;const w=spotOf(c,R(-.8,.8),R(1.2,2.5));puffFx(new V3(w.x,1.3,w.z),pick([0xffb02e,0xff5a1f,0xffd23f]),R(.18,.42),R(.3,.6),R(-.4,.4),R(1.5,3.5),R(-.4,.4),true)}if(c.hp<=0&&c!==drive&&!(job&&job.car===c))explode(c)}
if(!c.wreck&&!c.burning&&c.hp<CARHP*.55&&c.g.visible&&p.distanceTo(pos)<90&&(c.smT=(c.smT||0)-dt)<=0){c.smT=c.hp<CARHP*.35?.07:.18;const w=spotOf(c,R(-.5,.5),2);puffFx(new V3(w.x,1.3,w.z),c.hp<CARHP*.35?0x26262a:0x9a9aa2,R(.2,.4),R(1,2),R(-.3,.3),R(1.2,2.4),R(-.3,.3),false)}
if(!c.wreck)continue;c.deadT+=dt;
if(c.vy!=null){c.vy-=22*dt;p.y+=c.vy*dt;c.g.rotation.z+=c.tilt*dt*.7;if(p.y<=0){p.y=0;c.vy=null;c.g.rotation.z=c.tilt*.05;sfx('door')}}
c.fireT=(c.fireT||0)-dt;if(c.deadT<25&&c.fireT<=0&&p.distanceTo(pos)<100){c.fireT=.11;const w=spotOf(c,R(-.9,.9),R(-1.8,2));puffFx(new V3(w.x,1.2,w.z),pick([0xff7a1f,0xff4d1a]),R(.2,.5),R(.4,.8),0,R(1.5,3),0,true);if(Math.random()<.5)puffFx(new V3(w.x,2.2,w.z),0x2b2b30,R(.4,.8),2.4,R(-.3,.3),R(1.5,2.5),R(-.3,.3),false)}
if(c.deadT>60&&p.distanceTo(pos)>70){sc.remove(c.g);c.g.traverse(o=>o.geometry&&o.geometry!==holeG&&o.geometry.dispose());const h=c.home,n=car(h.x,h.z,h.a,h.v,h.type);n.locked=!!h.locked;n.lim=h.lim||c.lim;if(n.home)n.home.lim=n.lim;n.spare=Math.random()<.33;if(n.ai)n.g.visible=$('traf').checked;cars[i]=n}}}
function reload(){const G=GUNS[weapon];if(!G||G.melee||reloadT>0)return;const a=inv.guns[weapon];if(a.mag>=G.mag)return;if(a.res<=0){say('Brak amunicji. Kup w sklepie z bronią.',2);return}reloadT=G.reload*(1-.35*lv('zwin'));train('zwin',.4);audio();if(AC){bus();const t=AC.currentTime;if(smp(weapon))return;click_(t+.1,900);click_(t+G.reload*.6,600);click_(t+G.reload*.85,1600)}}
let punchDone=true;
function punchHit(){const a=fp?dir:face;for(const off of[0,-.35,.35])for(const y of[1.4,.6]){const o=new V3(pos.x,y+pos.y,pos.z),d=new V3(Math.sin(a+off),0,Math.cos(a+off)),h=cast(o,d,0,3.4);if(!(h.t<3.4)||!(h.ped||h.car))continue;const end=o.clone().addScaledVector(d,h.t);
if(h.ped){knockPed(h.ped,34,false,h.part);panic()}else{const c=h.car,[lx,lz]=hitDir(c,pos.x-c.g.position.x,pos.z-c.g.position.z),l=Math.hypot(lx,lz)||1;damageCar(c,6);dent(c,lx/l,lz/l,4);bits(end.x,end.y,end.z,sparkM,4);if(!heat)crime(.5)}sfx('punch');mark();shake=Math.max(shake,.08);return}}
function stabKnife(){if(swingT>0)return;swingT=GUNS.noz.rate;stab=false;if(!fp)face=dir;gunT=.5;audio();if(AC){bus();burst(AC.currentTime,.16,900,5000,.25,'bandpass')}}
function shoot(){if(!armed())return;const G=GUNS[weapon];if(G.melee){if(inBasket())say('Masz koszyk w ręce – nie możesz bić.',1.5);else stabKnife();return}if(shotCd>0||reloadT>0)return;if(shopAt(pos)&&!MS.hot){say('W sklepie schowaj broń.',1.5);return}audio();
const a=inv.guns[weapon];if(a.mag<=0){if(AC){bus();click_(AC.currentTime,1800)}shotCd=.3;trigger=false;reload();return}
a.mag--;shotCd=G.rate;gunT=1.6;flashT=.045;if(!fp){face=dir}gunSound(weapon);panic();if(!heat)crime(.5);else crime(.05);
const base=new V3();cam.getWorldDirection(base);const o=cam.position.clone(),t0=Math.max(0,tmpV.set(pos.x,2.3+pos.y,pos.z).sub(o).dot(base));
const side=new V3().crossVectors(base,UP).normalize(),up=new V3().crossVectors(side,base);
let from=null;const rg=fp?vrigs[weapon]:rigs[weapon];if(rg){rg.flash.rotation.z=R(0,6);rg.flash.updateWorldMatrix(true,false);from=new V3().setFromMatrixPosition(rg.flash.matrixWorld)}
if(!from)from=new V3(pos.x+Math.sin(face)*1.1-Math.cos(face)*.3,2.2+pos.y,pos.z+Math.cos(face)*1.1+Math.sin(face)*.3);mLight.position.copy(from);
const spread=spreadNow();let hitAny=false;
for(let k=0;k<G.pel;k++){const r=Math.sqrt(Math.random())*spread,an=R(0,6.283),d=base.clone().addScaledVector(side,Math.cos(an)*r).addScaledVector(up,Math.sin(an)*r).normalize();
const h=cast(o,d,t0),end=o.clone().addScaledVector(d,h.t);
if(k<5){const m=new THREE.Mesh(tracerG,tracerM);m.position.copy(from).add(end).multiplyScalar(.5);m.scale.z=Math.min(from.distanceTo(end),14);m.position.copy(from).lerp(end,R(.35,.65));m.lookAt(end);sc.add(m);tracers.push({m,t:.05})}
if(h.car||h.ped)train('cel',.5);if(h.car){damageCar(h.car,G.dmg,end,h.n);if(h.cab&&h.car.hp>0)shootCab(h.car,end);hitAny=true;bits(end.x,end.y,end.z,sparkM,3);if(k==0&&AC){bus();tone(R(900,1600),AC.currentTime+.03,.09,'square',.1,gunBus,300);noise(AC.currentTime+.02,.08,2500,.25,gunBus)}}
else if(h.ped){shotPed(h.ped,h.head,h.part);hitAny=true}
else if(h.wall){const m=hole(sc,end,h.n);holes.push(m);if(holes.length>90)sc.remove(holes.shift());bits(end.x,end.y,end.z,sparkM,2);puffFx(end.clone().addScaledVector(h.n,.1),0xb8b0a4,.1,.5,h.n.x*1.5,h.n.y*1.5,h.n.z*1.5,false)}}
if(hitAny)mark();
/* łuska */
const sh=new THREE.Mesh(brassG,brassM);sh.position.copy(from).addScaledVector(base,-.45);sc.add(sh);const rx=-Math.cos(dir),rz=Math.sin(dir);shards.push({m:sh,vx:rx*R(2,3.5),vy:R(2,3.5),vz:rz*R(2,3.5),t:2.5});
puffFx(from,0xd8d8d8,.07,.4,base.x*2,.6,base.z*2,false);
kick=1;const s=drag?.7:1;pitch=Math.min(.9,pitch+G.rec*s);recoil+=G.rec*s*.75;dir+=R(-.35,.35)*G.rec*s;bloom=Math.min(2.5,bloom+(G.auto?.28:.6));shake=Math.max(shake,G.rec*2.2);
for(const p of peds)if(p.g.position.distanceTo(pos)<45)p.scare=6;
if(a.mag<=0&&a.res>0)setTimeout(()=>{if(inv.guns[weapon]===a)reload()},220)}
const spreadNow=()=>{const G=GUNS[weapon];if(!G||G.melee)return 0;return G.spread*(1-.6*lv('cel'))*(drag?.45:1.25)*(1+bloom*.7)*(1+Math.min(1,speed/10)*.8)*(jy>0?2:1)};
function lifeTick(dt){gunT=Math.max(0,gunT-dt);shotCd=Math.max(0,shotCd-dt);kick=Math.max(0,kick-dt*9);flashT=Math.max(0,flashT-dt);bloom=Math.max(0,bloom-dt*4);hitT=Math.max(0,hitT-dt);useT=Math.max(0,useT-dt);drunk=Math.max(0,drunk-dt*3);
const back=Math.min(recoil,dt*(recoil*9+.02));recoil-=back;pitch-=back*.8;
if(reloadT>0){reloadT-=dt;if(reloadT<=0){const a=inv.guns[weapon],G=GUNS[weapon];if(a){const n=Math.min(G.mag-a.mag,a.res);a.mag+=n;a.res-=n;save()}reloadT=0}}
if(swingT>0){swingT-=dt;if(!stab&&swingT<GUNS.noz.rate*.55){stab=true;const fx=Math.sin(face),fz=Math.cos(face);let hit=false;
for(const p of peds){const x=p.g.position.x-pos.x,z=p.g.position.z-pos.z,d=Math.hypot(x,z);if(p.g.visible&&!(p.down>0)&&d<2.4&&x*fx+z*fz>0){knockPed(p);hit=true;break}}
if(!hit)for(const c of cars){const x=c.g.position.x-pos.x,z=c.g.position.z-pos.z;if(c.g.visible&&!c.wreck&&Math.hypot(x,z)<4.2&&x*fx+z*fz>0){damageCar(c,GUNS.noz.dmg);bits(pos.x+fx*1.6,1.4,pos.z+fz*1.6,sparkM,5);sfx('door');hit=true;break}}
if(hit)mark()}}
if(trigger&&armed()&&GUNS[weapon].auto&&shotCd<=0)shoot();
for(let i=tracers.length-1;i>=0;i--){const t=tracers[i];if((t.t-=dt)<0){sc.remove(t.m);tracers.splice(i,1)}}
if(smoke>0){smoke-=dt;if(!drive&&(smoke%1.1)<dt){const m=new THREE.Mesh(puffG,puffM);m.scale.setScalar(.3);m.position.set(pos.x+Math.sin(face)*.5,2.6+pos.y,pos.z+Math.cos(face)*.5);sc.add(m);puffs.push({m,t:.6})}}

partsTick(dt);wrecksTick(dt);shopDoors(dt)}
function shopDoors(dt){for(const S of SHOPS){const open=!drive&&Math.hypot(pos.x-S.x,pos.z-(S.z+S.s*5.7))<5.5?1:0,was=S.open||0;if(open!=(S.want||0)){S.want=open;if(Math.hypot(pos.x-S.x,pos.z-S.z)<20)sfx('door')}S.open=was+(open-was)*Math.min(1,dt*6);S.doors.forEach((d,i)=>d.rotation.y=(i?1:-1)*S.s*1.55*S.open)}}
/* ---------- rozmowa i ściana z bronią ---------- */
let talk=null,wallView=null;
let SHOPG=SHOPS.find(S=>S.type=='gun');
function sayClerk(t){$('gsay').textContent='Sprzedawca: „'+t+'”'}
function startTalk(){talk={sel:0};paused=true;trigger=drag=false;wheel(false);free();for(const k in K)K[k]=false;document.body.classList.add('shop');$('gs').style.display='block';$('gwall').style.display='none';$('gtalk').style.display='flex';sayClerk(pick(['Siema! W czym mogę pomóc?','Witam w Kalibrze. Czego szukasz?','Dobrze trafiłeś. Mam wszystko na ścianie.']));talkDraw()}
const TALK=[['Pokaż, co masz na ścianie',()=>openWall(1)],['Potrzebuję amunicji',()=>{const own=Object.keys(inv.guns);if(!own.length){sayClerk('Najpierw weź jakąś spluwę, potem pogadamy o nabojach.');return}openWall(ORDER.indexOf(own[0]))}],['Co polecasz?',()=>sayClerk('Na początek pistolet. Na auta strzelba albo karabin, kilka serii i lecą w powietrze.')],['Na razie, do widzenia',()=>closeShop()]];
function talkDraw(){const e=$('gtalk');e.textContent='';TALK.forEach(([t,f],i)=>{const b=document.createElement('button');b.textContent=(i+1)+'. '+t;if(i==talk.sel)b.className='sel';b.onclick=()=>{talk.sel=i;talkDraw();audio();sfx('click');f()};e.append(b)})}
function openVest(V){SHOPG=V;startTalk();wallView={i:0,v:true};$('gtalk').style.display='none';$('gwall').style.display='block';wallDraw()}
function openWall(i){wallView={i};$('gtalk').style.display='none';$('gwall').style.display='block';SHOPG.keeper.g.position.x=SHOPG.x+SHOPG.s*4.5;wallDraw()}
function closeWall(){if(wallView&&wallView.v){closeShop();return}wallView=null;$('gwall').style.display='none';$('gtalk').style.display='flex';SHOPG.keeper.g.position.x=SHOPG.x;sayClerk('Coś jeszcze?');talkDraw()}
function closeShop(){talk=wallView=null;SHOPG.keeper.g.position.x=SHOPG.x;$('gs').style.display='none';document.body.classList.remove('shop');paused=false;save();lock()}
function browse(d){const n=wallView.v?VESTS.length:ORDER.length;wallView.i=(wallView.i+d+n)%n;audio();sfx('click');wallDraw()}
const owns=id=>id=='noz'?inv.knife:!!inv.guns[id];
function wallDraw(){if(wallView.v){const V=VESTS[wallView.i],on=armor>=V.a;$('gname').textContent=V.n;$('gdesc').textContent=V.d;$('gcount').textContent=(wallView.i+1)+' / '+VESTS.length;$('gcash').textContent='$'+money;
$('gbars').innerHTML='<span>Ochrona</span><u><b style="width:'+V.a+'%"></b></u>';$('gprice').textContent=on?'Masz na sobie':'$'+V.p;const b=$('gbuy');b.textContent=on?'Założone':'Kup (Enter)';b.disabled=on||money<V.p;$('gammo').style.display='none';return}
const id=ORDER[wallView.i],G=GUNS[id],own=owns(id);$('gname').textContent=G.n;$('gdesc').textContent=G.d;$('gcount').textContent=(wallView.i+1)+' / '+ORDER.length;$('gcash').textContent='$'+money+'';
const bars=G.melee?[['Obrażenia',.2],['Szybkość',.6],['Zasięg',.1]]:[['Obrażenia',Math.min(1,G.dmg*G.pel/36)],['Szybkostrzelność',Math.min(1,.09/G.rate+.05)],['Celność',1-Math.min(.92,G.spread*16)],['Magazynek',G.mag/30]];
$('gbars').innerHTML=bars.map(([n,v])=>'<span>'+n+'</span><u><b style="width:'+Math.round(v*100)+'%"></b></u>').join('');
$('gprice').textContent=own?(G.melee?'Masz już':'W kaburze: '+inv.guns[id].mag+' + '+inv.guns[id].res):'$'+G.price+'';
const buy=$('gbuy');buy.textContent=own?'Kupione':'Kup (Enter)';buy.disabled=own||money<G.price;
const am=$('gammo');am.style.display=own&&!G.melee?'':'none';am.textContent='+'+(G.pack||0)+' naboi · '+'$'+(G.ap||0)+' (R)';am.disabled=money<(G.ap||0)}
function buyGun(){if(wallView.v){const V=VESTS[wallView.i];if(armor>=V.a)return;if(money<V.p){audio();sfx('bad');sayClerk('Za mało kasy, kolego.');return}money-=V.p;armor=V.a;audio();sfx('click');save();wallDraw();return}
const id=ORDER[wallView.i],G=GUNS[id];if(owns(id)){sayClerk(G.melee?'Ten nóż już masz.':'To już twoje. Amunicja pod R.');return}if(money<G.price){audio();sfx('bad');sayClerk('Za mało kasy, kolego.');return}money-=G.price;audio();sfx('click');
if(G.melee)inv.knife=true;else inv.guns[id]={mag:G.mag,res:G.pack};syncWheel();equip(id);save();if(AC){bus();click_(AC.currentTime+.12,900);click_(AC.currentTime+.3,1500)}sayClerk('Dobry wybór. '+G.n+' jest twój.');wallDraw()}
function buyAmmo(){if(wallView.v)return;const id=ORDER[wallView.i],G=GUNS[id];if(!owns(id)||G.melee)return;if(money<G.ap){audio();sfx('bad');sayClerk('Na naboje też trzeba mieć.');return}money-=G.ap;inv.guns[id].res+=G.pack;audio();sfx('click');save();sayClerk('Proszę, '+G.pack+' sztuk.');wallDraw()}
function shopKey(e){e.preventDefault();const c=e.code;if(wallView){if(c=='KeyA'||c=='ArrowLeft')browse(-1);else if(c=='KeyD'||c=='ArrowRight')browse(1);else if(e.repeat)return;else if(c=='Enter'||c=='Space'||c=='KeyE'||c=='KeyF')buyGun();else if(c=='KeyR')buyAmmo();else if(c=='Escape'||c=='Backspace')closeWall();return}
if(e.repeat)return;const n=TALK.length;if(c=='KeyW'||c=='ArrowUp'){talk.sel=(talk.sel+n-1)%n;talkDraw()}else if(c=='KeyS'||c=='ArrowDown'){talk.sel=(talk.sel+1)%n;talkDraw()}else if(c=='Enter'||c=='Space'||c=='KeyE'||c=='KeyF'){audio();TALK[talk.sel][1]()}else if(/^(Digit|Numpad)[1-4]$/.test(c)){talk.sel=+c.slice(-1)-1;talkDraw();TALK[talk.sel][1]()}else if(c=='Escape')closeShop()}
$('gprev').onclick=e=>{e.target.blur();browse(-1)};$('gnext').onclick=e=>{e.target.blur();browse(1)};$('gbuy').onclick=e=>{e.target.blur();buyGun()};$('gammo').onclick=e=>{e.target.blur();buyAmmo()};$('gback').onclick=e=>{e.target.blur();closeWall()};
const shopLook=new V3(),shopEye=new V3();let shopIn=false;
function shopView(dt){const S=SHOPG,s=S.s,Z=l=>S.z+s*l,k=Math.min(1,dt*8);
let eye,at_;if(wallView&&wallView.v){const q=Z(-2.2+wallView.i*1.9);eye=new V3(S.x+s*4.2,2.75,q);at_=new V3(S.x+s*6,2.3,q)}else if(wallView){const w=S.wall[wallView.i];if(w.id=='noz'){eye=new V3(S.x+s*w.lx,3.05,Z(-.75));at_=new V3(S.x+s*w.lx,1.05,Z(-2.6))}else{eye=new V3(S.x+s*w.lx*.85,3.05,Z(-1.45));at_=new V3(S.x+s*w.lx,w.y-.7,Z(-5.2))}}
else{eye=new V3(S.x+s*.9,3.1,Z(.4));at_=new V3(S.x,2.45,Z(-4))}
if(!shopIn){shopIn=true;shopEye.copy(cam.position);shopLook.copy(at_)}shopEye.lerp(eye,k);shopLook.lerp(at_,k);cam.position.copy(shopEye);cam.lookAt(shopLook);
const t=performance.now()/1000;(S.vests||[]).forEach((g,i)=>{const on=wallView&&wallView.v&&wallView.i==i;g.position.x+=(S.x+s*(on?5.65:5.96)-g.position.x)*k;g.rotation.y=(s>0?-1:1)*Math.PI/2+(on?Math.sin(t*1.5)*.35:0)});S.wall.forEach((w,i)=>{const on=wallView&&!wallView.v&&wallView.i==i;w.glow.visible=!!on;if(w.id=='noz'){w.g.position.y=on?2+Math.sin(t*3)*.04:1.75;w.g.rotation.y=on?Math.sin(t*1.4)*.5:0}else{w.g.position.z+=(Z(on?-4.75:-5.12)-w.g.position.z)*k;w.g.rotation.z=on?Math.sin(t*2)*.04:0}})}
if(!inv.foto){inv.foto=1;for(const id of['biala','czarne'])if(!inv.wear.includes(id))inv.wear.push(id);inv.on.top='biala';inv.on.legs='czarne'}
dress();
