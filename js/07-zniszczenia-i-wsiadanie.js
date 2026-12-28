/* ---------- zniszczenia: latarnie, sygnalizatory i karoseria ---------- */
const fallen=[],puffs=[],sparks=[];
const poleG=new THREE.BoxGeometry(.25,7,.25),headG=new THREE.SphereGeometry(.6,8,6),poleM=M(0x39404f),deadM=M(0x8a8578),sparkM=new THREE.MeshBasicMaterial({color:0xffd23f}),puffM=new THREE.MeshBasicMaterial({color:0x555a63,transparent:true,opacity:.45,depthWrite:false}),puffG=new THREE.SphereGeometry(.35,7,5);
const zero=new THREE.Object3D();
poles.forEach((q,i)=>breakables.push({x:q[0],z:q[2],street:i}));
function bits(x,y,z,m,count){for(let i=0;i<count;i++){const o=new THREE.Mesh(shardG,m);o.position.set(x,y+R(-.3,.3),z);o.scale.setScalar(R(1,2));sc.add(o);shards.push({m:o,vx:R(-3,3),vy:R(1,5),vz:R(-3,3),t:R(1,2.5)})}}
function knock(q,heading){q.dead=true;let g=q.g;
if(q.street!=null){zero.position.set(q.x,-20,q.z);zero.scale.setScalar(0);zero.updateMatrix();for(const m of[poleI,headI]){m.setMatrixAt(q.street,zero.matrix);m.instanceMatrix.needsUpdate=true}
g=new THREE.Group();const a=new THREE.Mesh(poleG,poleM);a.position.y=3.5;const h=new THREE.Mesh(headG,deadM);h.position.y=7.1;g.add(a,h);g.position.set(q.x,0,q.z);sc.add(g)}
else{const n=solids.indexOf(q.solid);if(n>=0)solids.splice(n,1)}
/* obrót wokół podstawy w stronę, w którą jechało auto; soczewki zostają ustawione jak przedtem */
const pivot=new THREE.Group(),inner=new THREE.Group();pivot.position.set(q.x,.15,q.z);pivot.rotation.y=heading;inner.rotation.y=-heading;pivot.add(inner);sc.add(pivot);g.position.set(0,0,0);inner.add(g);
fallen.push({pivot,a:0,w:.6});bits(q.x,.6,q.z,sparkM,14);sfx('crash')}
function chunk(c,at,w,h,d,col){if(debris.length>60)return;const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:col}));m.position.copy(at);m.rotation.set(R(0,3),R(0,6),R(0,3));sc.add(m);const out=at.clone().sub(c.g.position).setY(0).normalize(),f=Math.abs(c.v||0)*.3;
debris.push({m,vx:out.x*R(2,7)+Math.sin(c.a)*f,vz:out.z*R(2,7)+Math.cos(c.a)*f,vy:R(3,8),rx:R(-9,9),rz:R(-9,9),t:R(0,.2)-.3})}
function crunch(c,lx,lz,power){const now=performance.now();if(power<3||now-(c.fxT||0)<220||c.g.position.distanceTo(pos)>80)return;c.fxT=now;
const front=Math.abs(lz)>Math.abs(lx)*1.4,sz=Math.sign(lz)||1,sx=Math.sign(lx)||1,at=c.g.localToWorld(new V3(front?R(-.8,.8):sx*1.3,1,front?sz*2.7:R(-1,1.5))),big=Math.min(1,power/20),paint=c.col||0x888888;
bits(at.x,at.y,at.z,sparkM,8+big*26|0);for(let i=0;i<2+big*8;i++)chunk(c,at,R(.08,.4),R(.03,.1),R(.08,.35),i%3?paint:0x1b1e26);
for(let i=0;i<big*6;i++)puffFx(at.clone(),pick([0x8a8a92,0x55565e]),R(.25,.6),R(.5,1.3),R(-1.5,1.5),R(.8,2.5),R(-1.5,1.5),false);
if(power>7){bits(at.x,1.4,at.z,shardM,6+big*20|0);if(!c.glassGone&&(power>12||c.dmg>35))breakGlass(c)}
const k=front?(sz>0?'lostF':'lostR'):'lost'+sx;if(power>9&&!c[k]){c[k]=true;if(front){chunk(c,at,2.3,.22,.22,0xe8edf5);if(sz>0&&c.dmg>40)chunk(c,at.clone().setY(1.5),1.9,.08,1.1,paint)}else{chunk(c,at,.28,.18,.14,paint);chunk(c,at.clone().setY(.6),.62,.62,.12,0x14161c)}}
if(AC){bus();const t=AC.currentTime;burst(t,.18+big*.35,2600,200,.25+big*.45);tone(90,t,.25,'sine',.2+big*.3,gunBus,35);if(power>7)noise(t+.05,.3,4500,.25*big+.08,gunBus)}
if(c===drive)shake=Math.max(shake,.25+big*.9)}
function dent(c,lx,lz,power){if(c.wreck)return;c.hits=(c.hits||0)+1;c.dmg=Math.min(100,(c.dmg||0)+power*1.3);sfx('crash');crunch(c,lx,lz,power);
const side=Math.abs(lx)>Math.abs(lz)*.7,sx=Math.sign(lx)||1,sz=Math.sign(lz)||1,px=side?sx*1.25:R(-.8,.8),pz=side?R(-1.2,1.6)*(Math.abs(lz)>.2?sz:1):sz*2.65,depth=Math.min(.62,.1+power*.022);
if(c.hits<=16){const pos_=c.shell.geometry.attributes.position,col=c.shell.geometry.attributes.color;
for(let i=0;i<pos_.count;i++){const x=pos_.getX(i),y=pos_.getY(i),z=pos_.getZ(i),d=Math.hypot(x-px,z-pz);if(d>2.1||y<.4)continue;
const k=(1-d/2.1)*depth,n=Math.sin(x*91.7+y*47.3+z*13.1);
pos_.setXYZ(i,x-(side?sx*k:n*k*.5),y+n*k*.6,z-(side?n*k*.5:sz*k));const f=1-k*.8;col.setXYZ(i,col.getX(i)*f,col.getY(i)*f,col.getZ(i)*f)}
pos_.needsUpdate=col.needsUpdate=true;
/* rysy, wgniecenia i odpryski lakieru */
const b=new Bag(),count=3+Math.min(6,power/5|0);
for(let i=0;i<count;i++){const y=R(.75,1.3),u=R(-.45,.45),len=R(.15,.3+power*.012),tilt=R(-.9,.9),col_=pick(['#1b1d22','#2b2e35','#b9bec7']),th=R(.025,.07);
if(side)b.add(GEO.box,col_,sx*1.27,y,pz+u,.02,th,len,tilt,0,0);else b.add(GEO.box,col_,px+u,y,sz*2.78,len,th,.02,0,0,tilt)}
const m=b.mesh(VC,c.g);if(m)c.marks.push(m)}
const w=spotOf(c,side?sx*1.35:px,side?pz:sz*2.8);bits(w.x,1,w.z,power>14?shardM:sparkM,4+Math.min(14,power/2|0))}
const hitDir=(c,dx,dz)=>[dx*Math.cos(c.a)-dz*Math.sin(c.a),dx*Math.sin(c.a)+dz*Math.cos(c.a)];
/* auto ma dwa koła kolizji (przód i tył), więc maska nie wchodzi w ściany */
function crashStep(c,dt){const v=c.g.position,speed=Math.abs(c.v);c.cool=Math.max(0,(c.cool||0)-dt);
if(speed>4&&c===drive){const hit=solids.find(q=>{if(Math.max(q.w,q.d)>2.2||(Math.min(q.w,q.d)<.14&&Math.max(q.w,q.d)>1.2)||breakables.some(b=>b.solid===q))return false;const[lx,lz]=hitDir(c,q.x-v.x,q.z-v.z);return Math.abs(lx)<1.4+Math.min(q.w,q.d)&&Math.abs(lz)<3.2+Math.min(q.w,q.d)&&lz*c.v>0});if(hit){shatter(hit,c);dent(c,0,1,speed*.25);c.v*=.8}}
if(speed>4)for(const q of breakables){if(q.dead)continue;const[lx,lz]=hitDir(c,q.x-v.x,q.z-v.z);if(Math.abs(lx)<1.5&&Math.abs(lz)<3.8&&lz*c.v>0){knock(q,Math.atan2(q.x-v.x,q.z-v.z));dent(c,lx/1.25,lz/2.65,speed*.35);c.v*=.75;break}}
let px=0,pz=0;for(const off of[1.55,-1.55]){const q=new THREE.Vector3(v.x+Math.sin(c.a)*off,0,v.z+Math.cos(c.a)*off),ox=q.x,oz=q.z;if(collide(q,1.25)){px+=q.x-ox;pz+=q.z-oz;v.x+=q.x-ox;v.z+=q.z-oz}}
v.x=Math.max(-760,Math.min(385,v.x));v.z=Math.max(-1090,Math.min(1090,v.z));
if(px||pz){const len=Math.hypot(px,pz),into=-(Math.sin(c.a)*px+Math.cos(c.a)*pz)/len*Math.sign(c.v);
if(into>.3&&speed>6){if(!c.cool){const[lx,lz]=hitDir(c,-px,-pz);dent(c,lx/len,lz/len,speed*into);c.cool=.6}c.v*=-.2}else if(into>0)c.v*=Math.pow(.05,dt)}
}
const debris=[];
function shatter(q,car_){const tree=q.h==4&&q.w<.5,mx=tree?2.6:q.w+.3,mz=tree?2.6:q.d+.3,P=[],C=[],v=new V3(),skip=new Set([...cars.map(c=>c.g),...peds.map(p=>p.g),cam,man]),todo=[sc];
while(todo.length){const o=todo.pop();if(skip.has(o)||!o.visible)continue;todo.push(...o.children);const G=o.geometry;if(!o.isMesh||o.isInstancedMesh||!G||!G.attributes.color)continue;o.updateWorldMatrix(true,false);if(!G.boundingBox)G.computeBoundingBox();const bb=G.boundingBox.clone().applyMatrix4(o.matrixWorld);if(q.x<bb.min.x||q.x>bb.max.x||q.z<bb.min.z||q.z>bb.max.z)continue;
const p=G.attributes.position,col=G.attributes.color,ix=G.index,n=ix?ix.count:p.count;let cut=false;for(let i=0;i<n;i+=3){const ids=[0,1,2].map(k=>ix?ix.getX(i+k):i+k),w=ids.map(j=>v.fromBufferAttribute(p,j).applyMatrix4(o.matrixWorld).clone());
if(!w.every(a=>Math.abs(a.x-q.x)<=mx&&Math.abs(a.z-q.z)<=mz&&a.y<7)||Math.max(w[0].y,w[1].y,w[2].y)<.4)continue;cut=true;w.forEach((a,k)=>{P.push(a.x-q.x,a.y-.6,a.z-q.z);C.push(col.getX(ids[k]),col.getY(ids[k]),col.getZ(ids[k]))});
if(ix){ix.setX(i+1,ids[0]);ix.setX(i+2,ids[0])}else for(const k of[1,2])p.setXYZ(i+k,p.getX(i),p.getY(i),p.getZ(i))}if(cut){p.needsUpdate=true;if(ix)ix.needsUpdate=true}}
const i=solids.indexOf(q);if(i>=0)solids.splice(i,1);sfx('crash');bits(q.x,1,q.z,sparkM,14);if(!P.length)return;
const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('color',new THREE.Float32BufferAttribute(C,3));const m=new THREE.Mesh(G,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));m.position.set(q.x,.6,q.z);sc.add(m);
const sp=Math.min(14,Math.abs(car_.v)*.7),dr=Math.sign(car_.v);debris.push({m,vx:Math.sin(car_.a)*sp*dr,vz:Math.cos(car_.a)*sp*dr,vy:4,rx:Math.cos(car_.a)*3*dr,rz:-Math.sin(car_.a)*3*dr,t:0})}
function damageFx(dt){for(let i=debris.length-1;i>=0;i--){const d=debris[i],p=d.m.position;d.t+=dt;if(d.t<1.2){p.x+=d.vx*dt;p.z+=d.vz*dt;d.vy-=16*dt;p.y=Math.max(.3,p.y+d.vy*dt);d.m.rotation.x+=d.rx*dt;d.m.rotation.z+=d.rz*dt}else if(d.t>20){sc.remove(d.m);d.m.geometry.dispose();d.m.material.dispose();debris.splice(i,1)}}for(const f of fallen)if(f.a<1.5){f.w+=dt*5;f.a=Math.min(1.5,f.a+f.w*dt);f.pivot.rotation.order='YXZ';f.pivot.rotation.x=f.a;if(f.a>=1.5)sfx('door')}
for(const c of cars)if(c.dmg>45&&!c.wreck&&c.g.position.distanceTo(pos)<90){c.puff=(c.puff||0)-dt;if(c.puff<=0){c.puff=c.dmg>75?.09:.22;const w=spotOf(c,R(-.4,.4),1.9),m=new THREE.Mesh(puffG,puffM);m.position.set(w.x,1.5,w.z);sc.add(m);puffs.push({m,t:0})}}
for(let i=puffs.length-1;i>=0;i--){const q=puffs[i];q.t+=dt;q.m.position.y+=dt*1.6;q.m.scale.setScalar(1+q.t*1.8);if(q.t>1.5){sc.remove(q.m);puffs.splice(i,1)}}}
/* ---------- wsiadanie, włamanie, wyrzucanie kierowcy ---------- */
let job=null,msg='',msgT=0;
const say=(t,d=2.5)=>{msg=t;msgT=d},doorSet=new Set(),shards=[],fled=[];
const spotOf=(c,x,z)=>({x:c.g.position.x+Math.cos(c.a)*x+Math.sin(c.a)*z,z:c.g.position.z-Math.sin(c.a)*x+Math.cos(c.a)*z});
/* piesi towarzysze obchodzą vana zamiast przez niego przenikać */
function around(a,b,c){if(!c||!c.g.parent)return b;const ca=Math.cos(c.a),sa=Math.sin(c.a),loc=p=>{const x=p.x-c.g.position.x,z=p.z-c.g.position.z;return[x*ca-z*sa,x*sa+z*ca]},
inB=p=>Math.abs(p[0])<1.7&&p[1]>-4.7&&p[1]<3.2,
hit=(p,q)=>{let t0=0,t1=1;for(const[i,lo,hi]of[[0,-1.7,1.7],[1,-4.7,3.2]]){const d=q[i]-p[i];if(Math.abs(d)<1e-6){if(p[i]<=lo||p[i]>=hi)return false;continue}const u=(lo-p[i])/d,w=(hi-p[i])/d;t0=Math.max(t0,Math.min(u,w));t1=Math.min(t1,Math.max(u,w))}return t0<t1},
A=loc(a),B=loc(b),D=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),W=p=>({x:p[0]*ca+p[1]*sa+c.g.position.x,z:-p[0]*sa+p[1]*ca+c.g.position.z});
/* ktoś stoi w obrysie auta: najpierw wychodzi bokiem */
if(inB(A))return W([A[0]<0?-2.4:2.4,A[1]]);
/* cel wypada w aucie: przesuń go obok, po tej samej stronie co idący */
if(inB(B)&&a!==b){B[0]=A[0]<0?-2.4:2.4;const w=W(B);b.x=w.x;b.z=w.z}
if(!hit(A,B))return b;let best=null,bs=1e9;
for(const k of[[-2.4,4.1],[2.4,4.1],[-2.4,-5.5],[2.4,-5.5]]){if(D(A,k)<.3||hit(A,k))continue;const s=D(A,k)+D(k,B)+(hit(k,B)?10:0);if(s<bs){bs=s;best=k}}
return best?spotOf(c,best[0],best[1]):b}
function door(c,i,open){const d=c.doors[i];d.to=open?-d.s*1.15:0;doorSet.add(d);snd(open?'copen':'cclose')||sfx('door')}
const shardM=new THREE.MeshBasicMaterial({color:0xcdf3ff,transparent:true,opacity:.8,side:THREE.DoubleSide}),shardG=new THREE.TetrahedronGeometry(.07);
function smash(c){c.broken=true;const d=c.doors[0];if(d.glass)d.glass.visible=false;sfx('glass');
for(let i=0;i<34;i++){const z=R(c.S.dr+.1,c.S.df-.2),w=spotOf(c,1.18,z),m=new THREE.Mesh(shardG,shardM);m.position.set(w.x,R(c.S.belt,c.S.belt+.7),w.z);m.scale.setScalar(R(.5,1.6));sc.add(m);const out=R(-1.5,1.8);shards.push({m,vx:Math.cos(c.a)*out+R(-.7,.7),vy:R(0,2.5),vz:-Math.sin(c.a)*out+R(-.7,.7),t:R(3,5)})}}
function stepRun(dt){const s=job.q[0];if(!s)return;if(!s.on){s.on=true;s.t=0;if(s.start)s.start()}s.t+=dt;const u=s.d?Math.min(1,s.t/s.d):0;if(s.tick)s.tick(u,dt);if(s.d?u>=1:s.done){if(s.end)s.end();if(!job)return;job.q.shift();if(!job.q.length)job=null}}
function rest(){body.position.set(0,0,0);body.rotation.set(0,0,0);head.rotation.y=0;legs.forEach(l=>{l.hip.rotation.x=0;l.knee.rotation.x=0});arms.forEach((a,i)=>{a.sh.rotation.set(0,0,(i?1:-1)*.15);a.el.rotation.set(-.15,0,0);a.h.curl(.45);a.h.g.visible=true});for(const k in rigs)rigs[k].g.visible=false;for(const k in P)delete P[k]}
function sitPose(u){legs.forEach(l=>{l.hip.rotation.x=-1.5*u;l.knee.rotation.x=1.55*u});arms.forEach((a,i)=>{a.sh.rotation.set(-.9*u,0,(i?1:-1)*.12);a.el.rotation.set(-.9*u,0,0)})}
const arm=(x,el,c=1.5)=>{const a=arms[1];a.sh.rotation.x=x;a.el.rotation.x=el;a.h.curl(c)};
function walkTo(c,x,z){const s={tick(u,dt){const w=spotOf(c,x,z),dx=w.x-pos.x,dz=w.z-pos.z,d=Math.hypot(dx,dz),m=Math.min(d,7*dt);
if(d<.08||s.t>3){pos.x=w.x;pos.z=w.z;s.done=true}else{pos.x+=dx/d*m;pos.z+=dz/d*m;face=Math.atan2(dx,dz);walk+=m*1.1;animate(true,true,dt)}man.position.copy(pos);man.position.y+=ground(pos.x,pos.z);man.rotation.y=face},end(){rest()}};return s}
function enter(c){const occupied=!!c.drvG,locked=c.locked,q=[];c.ai=false;c.v=0;pos.y=jy=vy=crouch=punch=speed=turn=lean=0;drag=false;
const lx=(pos.x-c.g.position.x)*Math.cos(c.a)-(pos.z-c.g.position.z)*Math.sin(c.a),lz=(pos.x-c.g.position.x)*Math.sin(c.a)+(pos.z-c.g.position.z)*Math.cos(c.a),end=lz>=0?3.6:c.type_=='van'?-5.2:-3.6;
if(lx<1.3){if(lx<-1.3)q.push(walkTo(c,-2.3,end));q.push(walkTo(c,2.3,end))}
q.push(walkTo(c,2.05,-.5));
q.push({d:.2,start(){rest();face=c.a-Math.PI/2;man.rotation.y=face}});
if(locked&&!c.cab&&!c.broken){say('Wybijasz szybę…');let hit=false;
q.push({d:.75,tick(u){if(u<.45){const k=u/.45;arm(-.7*k,-2.3*k);body.rotation.y=.4*k}else{const k=Math.min(1,(u-.45)/.15);arm(-.7-.9*k,-2.3+2.1*k);body.rotation.y=.4-.75*k;if(k>=1&&!hit){hit=true;sfx('punch');smash(c)}}}});
q.push({d:.6,start(){say('Sięgasz do klamki…')},tick(u){const k=Math.sin(u*Math.PI*.5);arm(-1.6+.5*k,-.2-.8*k,.5);body.rotation.y=-.35*(1-u);body.rotation.x=.2*k},end(){sfx('click')}})}
q.push({d:.5,start(){door(c,0,true);body.rotation.set(0,0,0)},tick(u){arm(-1.3+.6*u,-.3-1.4*u)}});
if(occupied){let out=false;q.push({d:1.1,start(){say('Wysiadka!')},tick(u){const k=u<.4?u/.4:1-(u-.4)/.6;arms.forEach(a=>{a.sh.rotation.x=-1.6*(u<.4?k:.4+.6*k);a.el.rotation.x=u<.4?-.3:-1.8*(1-k*.5);a.h.curl(1.4)});body.rotation.x=u<.4?.3*k:-.2*k;
if(u>=.4&&!out){out=true;eject(c)}},end(){rest()}})}
let from;q.push({d:.75,start(){from={x:pos.x,z:pos.z};rest()},tick(u){const k=ease(u),to=spotOf(c,.55,-.35);man.position.set(from.x+(to.x-from.x)*k,(.16+c.y)*k+Math.sin(u*Math.PI)*.15,from.z+(to.z-from.z)*k);man.scale.setScalar(1-.34*k);man.rotation.y=c.a-Math.PI/2*(1-k);pos.x=man.position.x;pos.z=man.position.z;sitPose(k)},
end(){drive=c;man.visible=false;man.scale.setScalar(1);rest();meDrv.position.set(0,c.y,0);meArms.position.y=1.28;c.g.add(meDrv);pos.copy(c.g.position);dir=c.a;orbit=0;pitch=0}});
q.push({d:.35,start(){door(c,0,false)}});
if(locked){if(c.spare)q.push({d:1.5,start(){say('Znalazłeś kluczyk w schowku. Wkładasz go do stacyjki…',1.5);c.key.visible=true;sfx('click')},tick(u){c.key.position.z=c.S.df-.55+.22*Math.min(1,u/.6);c.key.rotation.z=u>.7?(u-.7)*4:0},end(){sfx('click')}});
else q.push(lockpick(c))}
q.push({d:locked?.9:.1,start(){if(locked){sfx('engine');say('Silnik odpalony!')}c.locked=false},end(){c.key.visible=true;c.key.rotation.z=0}});
job={car:c,q}}
function lockpick(c){let pin=0,z=.4,m=0,flash=0;const tool=new THREE.Mesh(new THREE.BoxGeometry(.025,.025,.24),new THREE.MeshBasicMaterial({color:0xe8edf5}));
const place=()=>{z=R(.05,.72);$('pzone').style.left=z*100+'%';$('pzone').style.width=[22,18,15][pin]+'%';$('ptxt').textContent='Wytrych: zapadka '+(pin+1)+' z 3'};
const close=()=>{$('pick').style.display='none';c.inner.remove(tool)};
const s={start(){$('pick').style.display='block';tool.position.set(.27,1.19+c.y,c.S.df-.42);c.inner.add(tool);place()},
tick(u,dt){const ph=(s.t*(.65+pin*.2))%2;m=ph<1?ph:2-ph;$('pmark').style.left='calc('+m*100+'% - 2px)';flash=Math.max(0,flash-dt);tool.rotation.z+=dt*(flash?30:2);tool.rotation.x=Math.sin(s.t*9)*.12},
press(){if(m>=z-.01&&m<=z+[22,18,15][pin]/100+.01){sfx('click');if(++pin>=3){close();s.done=true;return}}else{sfx('bad');flash=.3;pin=Math.max(0,pin-1)}place()},
cancel(){close();job=null;leave()}};return s}
function leave(){const c=drive,q=[];if(!c)return;keepCar(c);c.v=0;K.KeyW=K.ArrowUp=K.KeyS=K.ArrowDown=false;if(c.big){busOut(c);return}
q.push({d:.3,start(){door(c,0,true)}});let from;
q.push({d:.6,start(){from=spotOf(c,.55,-.35);drive=null;orbit=0;c.g.remove(meDrv);rest();man.visible=true;pos.set(from.x,0,from.z);face=c.a+Math.PI/2;dir=c.a},
tick(u){const k=ease(u),to=spotOf(c,2.3,-.5);man.position.set(from.x+(to.x-from.x)*k,(.16+c.y)*(1-k),from.z+(to.z-from.z)*k);man.scale.setScalar(.66+.34*k);man.rotation.y=c.a+Math.PI/2*k;pos.x=man.position.x;pos.z=man.position.z;sitPose(1-k)},
end(){man.scale.setScalar(1);rest();collide(pos,.6)}});
q.push({d:.25,start(){door(c,0,false)}});job={car:c,q}}
function useF(){if(window.RAP){window.stopRap();return}if(window.SIT){if(!window.SIT.lock)window.SIT.d=-1;return}if(job||MS.cut||MS.lock)return;if(MS.clanUse())return;if(MS.take&&MS.take())return;if(drive){if(garageAt()){openPanel('garage');return}leave();return}if(jy>0||crouch>0)return;if(window.salonUse&&window.salonUse())return;if(DOM.use())return;if(shopClosed()){say(atBar()||inClub()?'Barman schował się pod ladą.':'🔒 Sklep zamknięty',2);return}if(atBar()){openPanel('bar');return}if(onFloor()){dance=(dance+1)%4;dp={x:pos.x,z:pos.z};if(!dance){body.position.y=0;body.rotation.set(0,0,0)}return}const V=shopAt(pos);if(V&&V.vest&&Math.hypot(pos.x-V.vest.x,pos.z-V.vest.z)<2.4){openVest(V);return}if(V&&V.chair&&Math.hypot(pos.x-V.chair.x,pos.z-V.chair.z)<2.2){startBarber(V);return}
const RK=nearRack();if(RK){openFit();return}
if(atCounter()?.type=='wear'){say('Ubrania wybierasz przy wieszaku.',2);return}
const K0=atCounter();if(K0&&K0.type=='food'&&inBasket()){payCart(K0===MEGA?'Kasjer':'Kasjerka');return}
const Q=shelfAt();if(Q&&!(MS.st>=3.5&&MS.st<6)){takeItem(Q);return}
if(!drive&&Math.hypot(pos.x-DEAL.x,pos.z-DEAL.z)<3.2){if(money<100)say('Diler: „Najpierw kasa. 100$.”',2);else deal();return}
const S=atCounter();if(S&&S.type=='food'){if(inBasket()){payCart(S===MEGA?'Kasjer':'Kasjerka');return}if(dog==2){dog=0;inv.items.hotdog=(inv.items.hotdog||0)+1;consume('hotdog')}else if(dog==1)say((S===MEGA?'Kasjer':'Kasjerka')+': „Jeszcze chwilka…”',2);else if(money<12)say((S===MEGA?'Kasjer':'Kasjerka')+': „Brakuje pieniędzy.”',2);else{money-=12;save();dog=1;say((S===MEGA?'Kasjer':'Kasjerka')+': „Proszę poczekać, zaraz będzie.” (-$12)',3);const who=S===MEGA?'Kasjer':'Kasjerka';setTimeout(()=>{dog=2;say(who+': „Hot dog gotowy!” Odbierz przy kasie (F)',5)},6000)}return}
if(S&&S.type=='hair'){say('Usiądź na fotelu.',2);return}if(S&&S.type=='gun'){SHOPG=S;startTalk();return}if(!S){if(sitting){sitting=null;return}const q=benches.find(q=>Math.hypot(q.x-pos.x,q.z-pos.z)<2.2);if(q){sitting=q;return}}if(S){openPanel('shop',S);$('psay').textContent='Kasjerka: „Dzień dobry! Co podać?”';return}const c=nearCar();if(c){if(c.big)busIn(c);else enter(c)}}
/* napady na zwykłe sklepy: mało kasy, potem sklep zamknięty */
let holdT=0,holdS=null;
function shopClosed(){if(drive||(MS.st>=1&&MS.st<6))return false;const armed=weapon!='fist';
if((atBar()||inClub())&&armed)return true;if(atBar()&&clubEmpty)return true;const S=shopAt(pos)||(rob.inMega(pos)?MEGA:null);return!!S&&(armed||S.closed>0)}
function keepersTick(){for(const k of KEEPERS){const S=k.keeper;if(!k.inP){k.inP=true;peds.push(k);for(const q of solids){const f=(q.z-k.cz)*(S.s>0?1:-1);if(Math.abs(q.x-k.cx)<=q.w+.6&&f>0&&f<3.2&&q.d<1.5)q.h=1.5}}
if(k.dead&&S.closed>0)k.down=Math.max(k.down||0,1);
if(k.dead&&!(S.closed>0)&&Math.hypot(k.cx-pos.x,k.cz-pos.z)>30){k.dead=false;k.down=0;k.hp=undefined;k.g.position.set(k.cx,.33,k.cz);k.g.rotation.set(0,S.s>0?0:Math.PI,0);k.arms.forEach(a=>a.rotation.set(0,0,0));k.legs.forEach(a=>a.rotation.x=0);if(k.pool){sc.remove(k.pool);k.pool=null}if(!peds.includes(k))peds.push(k);sc.add(k.g)}}}
function shopTick(dt){keepersTick();const busy=MS.st>=1&&MS.st<6,armed=!drive&&weapon!='fist',here=shopAt(pos);MEGA.closed=Math.max(0,(MEGA.closed||0)-dt);
for(const S of SHOPS){S.closed=Math.max(0,(S.closed||0)-dt);const k=S.keeper.dead?null:S.keeper,st=S.stylist,sc_=!busy&&((armed&&here===S)||(S.closed>0&&here===S));
if(sc_){if(!S.up&&AC&&k)scream(k.f,0,.6);S.up=true;for(const m of[k,st])if(m){m.arms.forEach(a=>a.rotation.x=-2.8)}if(k)k.g.rotation.y=Math.atan2(pos.x-k.g.position.x,pos.z-k.g.position.z)}
else if(S.up){S.up=false;for(const m of[k,st])if(m){m.arms.forEach(a=>a.rotation.x=0)}if(k)k.g.rotation.y=S.s>0?0:Math.PI}}
const S=here,dx=S?S.keeper.g.position.x-pos.x:0,dz=S?S.keeper.g.position.z-pos.z:0,d=Math.hypot(dx,dz)||1;
for(const T of SHOPS){const P=T.pack;if(!P)continue;const k=T.keeper,kp=k.g.position,far=Math.hypot(kp.x-pos.x,kp.z-pos.z);
if(!armed||busy||far>14||k.dead){packEnd(P.anim);sc.remove(P.bag);T.pack=null;say('Sprzedawca schował kasę…',2);continue}
P.t+=dt;if(!P.done){if(packStep(P.anim,dt)){P.done=P.t;P.from=P.bag.position.clone();packEnd(P.anim)}}
else{const u=Math.min(1,(P.t-P.done)/.5);k.g.rotation.set(0,Math.atan2(pos.x-kp.x,pos.z-kp.z),0);k.arms.forEach(a=>a.rotation.x=-1.4-Math.sin(u*Math.PI)*.6);P.bag.position.lerpVectors(P.from,new V3(pos.x,1.3+pos.y,pos.z),u);P.bag.position.y+=Math.sin(u*Math.PI)*.6;if(u>=1){sc.remove(P.bag);T.pack=null;T.closed=180;money+=P.got;heat=Math.max(heat,6);calm=0;copT=0;save();say('🤑 +$'+P.got+' z kasy. Sklep zamknięty, uciekaj!',4)}}}
if(S&&S.pack)return;
if(!S||busy||!armed||S.closed>0||!(drag||gunT>0)||d>10||(dx*Math.sin(dir)+dz*Math.cos(dir))/d<.8){holdT=0;if(S&&!busy&&armed&&!(S.closed>0)&&msgT<=0)say('🎯 Wyceluj w sprzedawcę, żeby okraść sklep',.6);return}
if(holdS!==S){holdS=S;holdT=0}holdT+=dt;say('💰 Sprzedawca wyjmuje kasę… '+Math.min(100,holdT/3*100|0)+'%',.4);
if(holdT<3)return;holdT=0;const bag=lootBag(),anim=packStart(S.keeper,bag,S.keeper.g.position.x,1.97,S.z-S.s*2.7,S.s>0?0:Math.PI,.42,4);sc.add(bag);S.pack={t:0,bag,anim,got:40+(Math.random()*7|0)*10};say('Sprzedawca pakuje kasę do torby…',3)}
function nearCar(){let best=null,bd=5;for(const c of cars){if(!c.g.visible||c.wreck||c.burning)continue;const d=c.g.position.distanceTo(pos);if(d<bd){bd=d;best=c}}return best}
/* wyrzuceni z auta: upadek, pozbieranie się i ucieczka */
function runner(o,x,z,x2,z2,t,a){const m=person(o);sc.add(m.g);m.g.position.set(x,.2,z);m.g.rotation.order='YXZ';m.g.rotation.y=a;fled.push(Object.assign(m,{t,from:{x,z},to:{x:x2,z:z2},ph:0}))}
function eject(c){if(c.slumped&&c.drvG){const w=spotOf(c,2,-.4),m=person(c.dl);sc.add(m.g);m.g.position.set(w.x,0,w.z);const p=Object.assign(m,{f:c.dl.f,temp:true,bx:w.x,z0:w.z,v:0,s:0,ox:0,oz:0,ph:0});peds.push(p);c.g.remove(c.drvG);c.drvG=null;knockPed(p,999,true);return}const s0=spotOf(c,.9,-.35),s1=spotOf(c,3.4,-1.7);c.g.remove(c.drvG);c.drvG.traverse(o=>o.geometry&&o.geometry.dispose());c.drvG=null;runner(c.dl,s0.x,s0.z,s1.x,s1.z,0,c.a-Math.PI/2);sfx('punch');
if(c.pasG){const p0=spotOf(c,-2,-.45);c.g.remove(c.pasG);c.pasG.traverse(o=>o.geometry&&o.geometry.dispose());c.pasG=null;door(c,1,true);runner(c.pl,p0.x,p0.z,p0.x,p0.z,2.4,c.a-Math.PI/2);setTimeout(()=>door(c,1,false),1800)}}
function extras(dt){for(const d of doorSet){d.a+=(d.to-d.a)*Math.min(1,dt*11);if(Math.abs(d.to-d.a)<.005){d.a=d.to;doorSet.delete(d)}d.g.rotation.y=d.a}
for(let i=shards.length-1;i>=0;i--){const s=shards[i];s.t-=dt;if(s.m.position.y>.06){s.vy-=12*dt;s.m.position.x+=s.vx*dt;s.m.position.y+=s.vy*dt;s.m.position.z+=s.vz*dt;s.m.rotation.x+=dt*9;s.m.rotation.z+=dt*7}if(s.t<0){sc.remove(s.m);shards.splice(i,1)}}
for(let i=fled.length-1;i>=0;i--){const p=fled[i],g=p.g;p.t+=dt;
if(p.t<.6){const k=ease(p.t/.6);g.position.set(p.from.x+(p.to.x-p.from.x)*k,.2+Math.sin(k*Math.PI)*.8,p.from.z+(p.to.z-p.from.z)*k);g.scale.setScalar(.66+.34*k);g.rotation.x=-Math.PI/2*k;p.arms[0].rotation.x=p.arms[1].rotation.x=-2*k}
else if(p.t<1.7){g.position.y=.35;p.legs[0].rotation.x=Math.sin(p.t*9)*.3;p.legs[1].rotation.x=-p.legs[0].rotation.x}
else if(p.t<2.4){const k=ease((p.t-1.7)/.7);g.rotation.x=-Math.PI/2*(1-k);g.position.y=.35*(1-k)}
else{g.scale.setScalar(1);const a=Math.atan2(g.position.x-pos.x,g.position.z-pos.z);g.rotation.set(0,a,0);g.position.y=0;g.position.x+=Math.sin(a)*6.5*dt;g.position.z+=Math.cos(a)*6.5*dt;collide(g.position,.5);p.ph+=dt*15;const w=Math.sin(p.ph)*.9;p.legs[0].rotation.x=w;p.legs[1].rotation.x=-w;p.arms[0].rotation.x=-2.6+w*.4;p.arms[1].rotation.x=-2.6-w*.4}
if(p.t>10){sc.remove(g);g.traverse(o=>o.geometry&&o.geometry.dispose());fled.splice(i,1)}}
msgT=Math.max(0,msgT-dt);banner=Math.max(0,banner-dt)}
let small=null;
const farLayer=(o,far)=>{if(o.userData.far===far)return;o.userData.far=far;o.traverse(m=>m.layers.set(far?1:0))};
function smallList(){const out=[],v=new THREE.Vector3(),sk=new Set([...cars.map(c=>c.g),...peds.map(p=>p.g),cam,man,basket,...gps]);sc.updateMatrixWorld();
const walk_=o=>{if(sk.has(o))return;if(o.isMesh&&!o.children.length){const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();v.setFromMatrixScale(o.matrixWorld);const r=g.boundingSphere.radius*Math.max(v.x,v.y,v.z);if(r<3.5){out.push({o})}}else for(const k of o.children)walk_(k)};sc.children.forEach(walk_);return out}
function cull(){const lv=+$('q').value,cm=cam.position;small??=smallList();const sd=lowM()?60:[90,140,230][lv],cd=lowM()?70:[110,160,220][lv];
for(const q of small){const g=q.o.geometry;g.boundingSphere||g.computeBoundingSphere();const c=g.boundingSphere.center,e=q.o.matrixWorld.elements,far=Math.abs(e[0]*c.x+e[4]*c.y+e[8]*c.z+e[12]-cm.x)>sd||Math.abs(e[2]*c.x+e[6]*c.y+e[10]*c.z+e[14]-cm.z)>sd;if(far!==!!q.f){q.f=far;q.o.layers.set(far?1:0)}}
for(const c of cars)farLayer(c.g,c!==drive&&c.g.position.distanceTo(cm)>cd);
for(const S of SHOPS)S.keeper.g.visible=Math.hypot(S.x-cam.position.x,S.z-cam.position.z)<90;for(const c of cars){const d=c.g.position.distanceTo(cam.position);if(c.lim&&c.ai&&c!==drive)c.g.visible=d<230&&$('traf').checked;c.inner.visible=c===drive||d<(lowM()?8:22);if(MOB){for(const t of c.g.userData.trim||[])t.q.visible=t.r.visible=!lowM()||c===drive||d<22}if(c.lever)c.lever.visible=c!==drive;if(c.drvG)c.drvG.visible=d<(lowM()?25:55);if(c.pasG)c.pasG.visible=d<(lowM()?14:35);const w=c.g.userData.wh;if(w&&!c.big)for(const q of w)q.wg.visible=d<(lowM()?45:120)}}
function ui(){let h='';if(started&&!paused){if(msgT>0)h=msg;else if(shopClosed())h=inClub()||atBar()?(weapon!='fist'?'Wszyscy uciekli z klubu! Schowaj broń.':'Barman jeszcze nie wrócił…'):'🔒 Sklep zamknięty';else if(DOM.hint())h=DOM.hint();else if(onFloor())h=dance?'F — inny taniec ('+dance+'/3), ruch kończy':'F — zatańcz';else if(atBar())h='F — zamów drinka';else if(garageAt())h='F — warsztat';else if(!drive&&shopAt(pos)?.vest&&Math.hypot(pos.x-shopAt(pos).vest.x,pos.z-shopAt(pos).vest.z)<2.4)h='F — kamizelki';else if(!drive&&shopAt(pos)?.chair&&Math.hypot(pos.x-shopAt(pos).chair.x,pos.z-shopAt(pos).chair.z)<2.2)h='F — usiądź na fotelu';else if(shelfAt()&&!job){const g=GOODS[shelfItem(shelfAt())];h='F — weź: '+g.i+' '+g.n+' $'+g.p+' · koszyk '+inBasket()+'/'+BASKET+(inBasket()?' · do zapłaty $'+cartSum():'')}else if(atCounter()&&!job)h=atCounter().type=='food'&&inBasket()?'F — zapłać $'+cartSum()+' przy kasie':atCounter().type=='gun'?'F — pogadaj ze sprzedawcą':'F — zakupy';else if(!drive&&!job){const c=nearCar();if(c)h=c.drvG?'F — wyrzuć kierowcę i zabierz auto':c.locked?'F — włam się do auta':'F — wsiądź'}else if(drive&&!job&&station<0&&Math.abs(drive.v)<1)h='Q — radio · F — wysiądź';if(!h&&inBasket())h='🧺 '+inBasket()+' szt. · do zapłaty $'+cartSum()+' – idź do kasy (bez płacenia = kradzież)'}
$('hint').textContent=h;$('hint').style.display=h?'block':'none';
const st=STATIONS[station],r=drive&&(st||banner>0);$('radio').style.display=r?'block':'none';if(r)$('radio').textContent=st?'📻 '+st.f+' '+st.n+' · '+(songTitle()?'♪ '+songTitle():st.g):'Radio wyłączone'}

function collide(v,r){let hit=false;for(const s of solids){const dx=v.x-s.x,dz=v.z-s.z,ox=s.w+r-Math.abs(dx),oz=s.d+r-Math.abs(dz);if(ox>0&&oz>0){hit=true;if(ox<oz)v.x+=Math.sign(dx)*ox;else v.z+=Math.sign(dz)*oz}}v.x=Math.max(-760,Math.min(385,v.x));v.z=Math.max(-1090,Math.min(1090,v.z));return hit}
