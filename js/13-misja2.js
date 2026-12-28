/* ===== misja 2: przystanek, odbicie Gucciego, klan WIFI ===== */
const G2=(()=>{
const PURPLE='#7b2cff',GOAL=18,GATE={x:80,z:690};
const G={st:0,clan:false,gang:[],cars:[],guards:[],t:0,wave:0,kills:0,props:[],camT:null};
let stop=null,camp=null,free_=null,hide=null,gucci=null,shop=null,hud=null,bands=[],talkI=0;
const P=v=>v.g.position,dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const spot=(list,r)=>{for(const[x,z]of list){const q={x,y:0,z};if(!collide(q,r))return{x,z}}return{x:list[0][0],z:list[0][1]}};
const sayL=(t,d=4)=>say(t,d);
function goal(x,z){setGoal([x,z])}
function noGoal(){goalPt=route=null}
/* fioletowa bandana na twarzy */
function bandana(par,y,z,r=.29,s=1){return makeBand(par,y,z,r,s,PURPLE)}
function wear(){unwear();MS.bandana=true;bands.push(bandana(MS.fr.g,2.47,0,.3));if(!inv.wear.includes('bandana_f'))inv.wear.push('bandana_f');inv.on.mask=null;inv.on.bandana='bandana_f';dress()}
G.bandana=bandana;
function unwear(){if(MS.bandana&&inv.on.bandana=='bandana_f'){inv.on.bandana=null;dress()}MS.bandana=false;for(const b of bands)if(b.parent)b.parent.remove(b);bands=[]}
/* Gucci Mnich */
function dressGucci(m){const J=new THREE.Color('#22386f'),N='#1d3268',F='#7a1f8e',P=new THREE.Color(F),V=new THREE.Vector3();m.g.updateMatrixWorld(true);m.g.traverse(o=>{if(!o.geometry||!o.geometry.attributes.color)return;o.geometry=o.geometry.clone();const C=o.geometry.attributes.color,p=o.geometry.attributes.position;for(let i=0;i<C.count;i++){if(Math.abs(C.getX(i)-J.r)+Math.abs(C.getY(i)-J.g)+Math.abs(C.getZ(i)-J.b)>.06)continue;V.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);m.g.worldToLocal(V);if(V.x>0)C.setXYZ(i,P.r,P.g,P.b)}});
const front=(x,y)=>{const a=m.g.localToWorld(new THREE.Vector3(x,y,2)),b=m.g.localToWorld(new THREE.Vector3(x,y,0)),h=new THREE.Raycaster(a,b.sub(a).normalize()).intersectObject(m.g,true)[0];return h?m.g.worldToLocal(h.point.clone()).z:.27};
const blob=[];for(const[x,y,r,c]of[[-.27,1.95,.08,'#4a73bd'],[-.17,1.62,.1,'#0d1838'],[-.3,1.45,.07,'#3f66b0'],[-.2,2.05,.06,'#0d1838'],[-.14,1.33,.07,'#4a73bd'],[.27,1.92,.09,'#d63aae'],[.18,1.6,.1,'#3b1454'],[.31,1.42,.07,'#d63aae'],[.2,2.07,.06,'#3b1454'],[.13,1.33,.07,'#c22fa0']])blob.push([x,y,front(x,y),r,c]);
const sp=[];for(let k=0;k<=8;k++){const x=.27-k*.065,y=2.08-k*.095;sp.push(new THREE.Vector3(x,y,front(x,y)+.035))}const tee=front(0,1.98),zip=front(0,1.55);
const add=(geo,c,x,y,z,par=m.g,shine=8)=>{const q=new THREE.Mesh(geo,new THREE.MeshPhongMaterial({color:c,shininess:shine,side:THREE.DoubleSide}));q.position.set(x,y,z);par.add(q);return q},B=(w,h,d)=>new THREE.BoxGeometry(w,h,d),S=(r,a,b,c,d)=>new THREE.SphereGeometry(r,24,16,a,b,c,d);
for(const[x,y,z,r,c]of blob)add(S(r),c,x,y,z-.004).scale.set(1.2,.8,.16);
for(const a of[0,1])for(const[y,z,c]of[[-.25,.13,a?'#d63aae':'#4a73bd'],[-.62,.12,a?'#3b1454':'#0d1838']])add(S(.07),c,a?.05:-.05,y,z,m.arms[a]).scale.set(1,1.5,.35);
add(B(.14,.2,.03),'#f4f4f4',0,2.04,tee);add(B(.025,.8,.02),'#c9ced6',0,1.55,zip+.012,m.g,60);
for(const[s,c]of[[-1,N],[1,F]]){add(S(.39,s<0?-Math.PI*.5:Math.PI*.5,Math.PI,0,2.35),c,0,2.62,-.05).scale.set(1,1.1,1.05);const e=add(new THREE.TorusGeometry(.29,.045,8,20,Math.PI),c,0,2.6,.2);e.rotation.z=s<0?Math.PI/2:-Math.PI/2;e.scale.y=1.22}
add(S(.3,0,6.29,0,1.25),'#111116',0,2.66,0);const br=add(new THREE.CylinderGeometry(.2,.2,.035,20,1,false,-Math.PI/2,Math.PI),'#111116',0,2.755,.22);br.rotation.x=.1;
for(const e of[-.105,.105]){add(B(.17,.075,.02),'#050507',e,2.61,.308,m.g,120);add(B(.02,.02,.22),'#050507',e*2.45,2.63,.19)}add(B(.06,.018,.02),'#050507',0,2.625,.31);
const ch=add(new THREE.TorusGeometry(.17,.022,8,32),'#e8b923',0,2.02,tee+.035,m.g,100);ch.scale.set(.85,1.35,1);
add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp),24,.026,8),'#c1121f',0,0,0);
const h=m.arms[1];add(new THREE.CylinderGeometry(.085,.085,.34,14),'#2a1208',0,-1.12,.15,h,90);add(new THREE.CylinderGeometry(.088,.088,.11,14),'#2fae4a',0,-1.1,.15,h);add(new THREE.CylinderGeometry(.032,.085,.13,14),'#3fbf5a',0,-.89,.15,h,90);add(new THREE.CylinderGeometry(.038,.038,.045,12),'#2fae4a',0,-.8,.15,h);return m}
function makeGucci(){const m=person({...look(false),f:false,fat:0,skin:'#d9a27c',hair:'#2a1a10',beard:'#3a2418',style:'short',top:'tee',c:'#22386f',c2:'#141418',jacket:'#22386f',bottom:'jeans',pants:'#d8d2c0',shoe:'#1f5b3a',hat:'cap',glasses:true,chain:1,neck:false,belt:true,bag:0,tattoo:0,v:0});
/* kurtka: prawa strona granatowa, lewa fioletowa */
const J=new THREE.Color('#22386f'),F=new THREE.Color('#6d2390'),V=new V3();m.g.updateMatrixWorld(true);
m.g.traverse(o=>{if(!o.geometry||!o.geometry.attributes.color)return;const C=o.geometry.attributes.color,q=o.geometry.attributes.position;for(let i=0;i<C.count;i++){if(Math.abs(C.getX(i)-J.r)+Math.abs(C.getY(i)-J.g)+Math.abs(C.getZ(i)-J.b)>.02)continue;V.fromBufferAttribute(q,i).applyMatrix4(o.matrixWorld);if(V.x>0)C.setXYZ(i,F.r,F.g,F.b)}});
kneeify(m);return m}
/* broń w ręce towarzysza */
function armGun(m){if(m.gun)return m.gun;const g=new THREE.Group(),h=new THREE.Group();gunParts('pistolet').bag.mesh(GM,h);const d=new THREE.Box3().setFromObject(h).getSize(new V3());h.scale.setScalar(.55/d.z);g.add(h);g.position.set(0,-1.02,.06);g.rotation.x=Math.PI/2;m.arms[1].add(g);return m.gun=g}
/* ruch */
function step_(m,to,dt,sp=7){const v=P(m);if(MS.ex&&m===MS.fr)return false;const w_=around(v,to,MS.van),dx=w_.x-v.x,dz=w_.z-v.z,d=Math.hypot(dx,dz);m.ph=(m.ph||0)+dt*11;
if(d<.2){m.legs.forEach(l=>{l.rotation.x=0;if(l.userData.knee)l.userData.knee.rotation.x=0});return w_===to}
const k=Math.min(d,sp*dt);v.x+=dx/d*k;v.z+=dz/d*k;v.y=ground(v.x,v.z);m.g.rotation.set(0,Math.atan2(dx,dz),0);m.legs.forEach((l,i)=>l.rotation.x=Math.sin(m.ph+i*Math.PI)*.7);m.arms.forEach((a,i)=>a.rotation.x=-Math.sin(m.ph+i*Math.PI)*.5);return false}
function stand(m){m.g.scale.setScalar(1);m.g.rotation.set(0,m.g.rotation.y,0);m.legs.forEach(l=>{l.rotation.x=0;if(l.userData.knee)l.userData.knee.rotation.x=0});m.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.12))}
/* miejsca w vanie: Gott z przodu, Gucci z tyłu */
const SEAT={gott:[-.55,-.42,.44],gucci:[-.5,-1.42,.44]};
function sitIn(m,key){const c=MS.van,[x,z,y]=SEAT[key],s=c.g.scale;stand(m);c.g.add(m.g);m.g.scale.set(.66/s.x,.66/s.y,.66/s.z);m.g.position.set(x,y+c.y,z);m.g.rotation.set(0,0,0);m.legs.forEach(l=>{l.rotation.x=-1.5;if(l.userData.knee)l.userData.knee.rotation.x=1.5});m.arms.forEach((a,i)=>a.rotation.set(-.55,0,(i?1:-1)*.05));m.seat=key;m.walkT=0}
function outOf(m,dx=0){if(!m.seat)return;const c=m.g.parent,w=spotOf({g:c,a:c.rotation.y},-2.4,m.seat=='gott'?-.1:-1.5+dx);sc.add(m.g);m.seat=null;stand(m);P(m).set(w.x,ground(w.x,w.z),w.z);const v=MS.van;if(c===v.g){door(v,1,true);setTimeout(()=>door(v,1,false),700)}}
function board(m,key,dt){if(m.seat)return;const c=MS.van,v=P(m),ca=Math.cos(c.a),sa=Math.sin(c.a),rx=v.x-c.g.position.x,rz=v.z-c.g.position.z,lx=rx*ca-rz*sa,lz=rx*sa+rz*ca,dz=key=='gott'?-.1:-1.5;
let tx=-2.4,tz=dz;if(lx>-1.5){if(lz>3.3)tz=4.2;else if(lz<-4.9)tz=-5.6;else{tx=lx>1.2?2.5:-2.5;tz=lz>-.6?4.2:-5.6}}
const w=spotOf(c,tx,tz);m.walkT=(m.walkT||0)+dt;const at=step_(m,w,dt);if((at&&tx<0&&tz==dz)||m.walkT>7||(Math.abs(c.v)>4&&dist(v,c.g.position)<8)){sitIn(m,key);door(c,1,true);setTimeout(()=>door(c,1,false),450)}}
function follow(m,dt,off){if(m.seat)return;const v=P(m);if(dist(v,pos)>45){v.set(pos.x+off,0,pos.z+2)}
const inS=shopAt(pos),mine=shopAt(v);let to={x:pos.x+off,z:pos.z+1.8};
if(inS!==mine){const S=inS||mine,door_={x:S.x,z:S.z+S.s*7},dz=(v.z-S.z)*S.s;to=inS&&!mine&&Math.abs(v.x-S.x)<2.5&&dz>4&&dz<8?{x:S.x,z:S.z+S.s*3}:door_}
if(house&&inside(house,v)!==inside(house,pos)&&!inside(cellar,pos)){const d=house.door,out=inside(house,v),near=Math.abs(v.x-d.x)<1&&Math.abs(v.z-d.z)<2.6;to=near?{x:d.x,z:d.z+house.s*(out?3:-3)}:{x:d.x,z:d.z+house.s*(out?-2:2)};step_(m,to,dt);return}
if(dist(v,pos)<2.6&&inS===mine){step_(m,v,dt);m.g.rotation.y=Math.atan2(pos.x-v.x,pos.z-v.z)}else step_(m,to,dt)}
const buddies=()=>[[MS.fr,'gott',1.8],...(gucci&&G.st>=6?[[gucci,'gucci',-1.8]]:[])];
function crew_(dt){const aboard=drive===MS.van||(!drive&&dist(pos,MS.van.g.position)<3.5&&job);
for(const[m,key,off]of buddies()){if(aboard)board(m,key,dt);else{if(m.seat&&!drive&&!job)outOf(m);follow(m,dt,off)}}
return buddies().every(([m])=>m.seat)}
function vanNear(x,z,a){const c=MS.van;if(c&&drive===c)return;if(c){for(const[m]of buddies())if(m.seat)outOf(m);sc.remove(c.g);const i=cars.indexOf(c);if(i>=0)cars.splice(i,1)}MS.spawnVan(x,z,a)}
/* przystanek */
function buildStop(){if(stop)return stop;stop=spot([[30,49.4],[-30,49.4],[30,-49.4],[-30,-49.4],[90,49.4],[-90,49.4]],1.6);const{x,z}=stop,s=z>0?1:-1,g=new THREE.Group(),b=new Bag(),y=.3;
b.box('#3a3f4a',x,y+.04,z,6,.08,1.9);for(const e of[-2.7,2.7]){b.box('#2b323c',x+e,y+1.7,z-s*.75,.14,3.4,.14);b.box('#2b323c',x+e,y+1.7,z+s*.55,.14,3.4,.14)}
b.box('#ffd23f',x,y+3.5,z-s*.1,6.1,.2,2);b.box('#8a5a3b',x,y+.75,z-s*.45,3.6,.14,.55);for(const e of[-1.5,1.5])b.box('#222831',x+e,y+.38,z-s*.45,.14,.75,.45);
b.cyl('#c9ced6',x+3.7,y+1.6,z+s*.5,.08,3.2);b.mesh(VC,g);
const glass=new THREE.Mesh(new THREE.BoxGeometry(5.4,2.2,.05),new THREE.MeshBasicMaterial({color:0x9be7ff,transparent:true,opacity:.22,depthWrite:false}));glass.position.set(x,y+1.9,z-s*.78);g.add(glass);
const tx=paint(512,96,(c,w,h)=>{c.fillStyle='#14213d';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='900 46px Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('PRZYSTANEK CENTRUM',w/2,h/2,w-20)}).map;
const sign=new THREE.Mesh(new THREE.PlaneGeometry(5,.8),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide}));sign.position.set(x,y+4,z+s*.6);if(s<0)sign.rotation.y=Math.PI;g.add(sign);sc.add(g);
solids.push({x,z:z-s*.78,w:2.8,d:.15,h:3});return stop}
const gottAtStop=()=>{const{x,z}=buildStop(),s=z>0?1:-1,g=MS.fr.g;sc.add(g);g.visible=true;stand(MS.fr);MS.fr.seat=null;g.position.set(x+1.4,.3,z+s*.9);g.rotation.y=s>0?0:Math.PI};
G.meet=()=>{if(MS.rep?.n==1){MS.rep.waiting=true;return}if(G.clan||G.st>1)return;G.st=1;G.told=false;gottAtStop();MS.second=[stop.x,stop.z]};
/* obóz gangu w Tomaszowie */
/* bronie gangsterów: cd = przerwa między strzałami (s), p = szansa trafienia, dmg = obrażenia */
const GW={pistolet:{cd:.7,p:.22,dmg:5},magnum:{cd:1.2,p:.22,dmg:11},smg:{cd:.22,p:.11,dmg:3},strzelba:{cd:1.3,p:.35,dmg:14},karabin:{cd:.35,p:.15,dmg:5}},GWL=['karabin','strzelba','magnum','smg','pistolet'];let gwN=0;
function gwHit(p,len){const w=GW[p.wid],k=p.wid=='strzelba'?(len<12?1.4:len<25?.8:.4):1;if(Math.random()<w.p)hurt(Math.round(w.dmg*k))}
function gwModel(m,id){const size=i=>{const h=new THREE.Group();gunParts(i).bag.mesh(GM,h);return h},d=new THREE.Box3().setFromObject(size('pistolet')).getSize(new V3()),g=new THREE.Group(),h=size(id);h.scale.setScalar(.55/d.z);g.add(h);g.position.set(0,-1.02,.06);g.rotation.x=Math.PI/2;m.arms[1].add(g)}
function gangster(x,z,hp=60){const o={...look(false),f:false,top:'tee',v:2,c:pick(['#2a1a45','#3c2a63','#1d1233']),c2:PURPLE,bottom:'pants',hat:'cap',glasses:false,bag:0},m=person(o);bandana(m.g,2.47,0,.3);
const wid=GWL[gwN++%GWL.length];gwModel(m,wid);P(m).set(x,ground(x,z),z);sc.add(m.g);
const p=Object.assign(m,{f:false,gang:true,wid,temp:true,hp,bx:x,z0:z,v:0,s:0,ox:0,oz:0,ph:R(0,6),cd:R(1,2.5),fight:false});p.tick=gangTick;peds.push(p);return p}
function gangTick(p,dt){const g=p.g,v=g.position;p.bx=v.x;p.z0=v.z;v.y=ground(v.x,v.z);g.rotation.order='YXZ';const dx=pos.x-v.x,dz=pos.z-v.z,d=Math.hypot(dx,dz)||1;
if(!p.fight){g.rotation.set(0,d<14?Math.atan2(dx,dz):p.face||0,0);return}
let move=false;if(d>13){const ox=v.x,oz=v.z;v.x+=(dx/d+Math.sin(p.ph*.2)*.4*(dz/d))*4.2*dt;v.z+=(dz/d-Math.sin(p.ph*.2)*.4*(dx/d))*4.2*dt;collide(v,.45);move=Math.hypot(v.x-ox,v.z-oz)>.01}
p.ph+=dt*11;const sw=move?Math.sin(p.ph)*.7:0;p.legs[0].rotation.x=sw;p.legs[1].rotation.x=-sw;p.arms[0].rotation.x=-sw;p.arms[1].rotation.x=d<30?-1.57:sw;g.rotation.set(0,Math.atan2(dx,dz),0);
if((p.cd-=dt)<=0&&d<28){p.cd=GW[p.wid].cd*R(1.8,2.8);const o=new V3(v.x,2.2,v.z),to=new V3(pos.x,2+pos.y,pos.z).sub(o),len=to.length(),n=to.normalize(),h=cast(o,n,1,len);if((h.wall||h.car&&h.car!==drive)&&h.t<len-1)return;tracer(o,n,len,p.wid);gwHit(p,len)}}
function tracer(o,n,len,id='pistolet'){const t=new THREE.Mesh(tracerG,tracerM);t.position.copy(o).addScaledVector(n,len*.5);t.scale.z=Math.min(len,18);t.lookAt(o.clone().addScaledVector(n,len));sc.add(t);tracers.push({m:t,t:.06});audio();if(AC)gunSound(id)}
G.hit=(p,dmg,headshot)=>{if(p.dead||p.killed)return;const v=P(p);p.hp-=headshot?100:Math.max(dmg,20);bits(v.x,v.y+1.6,v.z,bloodM,8);
if(!p.fight){for(const q of G.guards)q.fight=true}
if(p.hp<=0){p.killed=p.dead=true;p.down=25;p.part=1.6;G.kills++;p.g.scale.y=1;p.g.rotation.order='YXZ';falls.push({p,g:p.g,gy:p.g.position.y,t:0,s:Math.random()<.5?-1:1})}};
function removeGang(){for(const p of G.gang.concat(G.guards)){sc.remove(p.g);const i=peds.indexOf(p);if(i>=0)peds.splice(i,1)}G.gang=[];G.guards=[];for(const q of G.cars){sc.remove(q.c.g);const i=cars.indexOf(q.c);if(i>=0)cars.splice(i,1)}G.cars=[];for(const o of G.props)sc.remove(o);G.props=[];restore();cut=null;amb=null;if(knife&&knife.parent)knife.parent.remove(knife);if(door_)setDoor(false)}
function purpleCar(x,z,a){forceCol=PURPLE;const c=car(x,z,a,0,pick(['sedan','suv','classic']));forceCol=null;c.locked=true;cars.push(c);G.cars.push({c});return c}
/* dom gangu z piwnicą */
let flat=null,house=null,cellar=null,door_=null,ropes=[],cut=null,hidden=null,amb=null,drvT=0,knife=null;
const freeRect=(list,hw,hd)=>{for(const[x,z]of list)if(!solids.some(q=>Math.abs(q.x-x)<q.w+hw&&Math.abs(q.z-z)<q.d+hd)&&!(DOM&&DOM.near(x,z)))return{x,z};return{x:list[0][0],z:list[0][1]}};
const grid=(x0,z0)=>{const a=[[x0,z0]];for(let r=8;r<=120;r+=8)for(let k=0;k<12;k++){const x=x0+Math.cos(k*.524)*r,z=z0+Math.sin(k*.524)*r;if(x>-745&&Math.abs(z)>18&&x<-320)a.push([x,z])}return a};
const HW=10,HD=8,H=4.6;
const wall=(b,c,x,z,w,d,h=H,y=0)=>{b.box(c,x,y+h/2,z,w,h,d);solids.push({x,z,w:w/2,d:d/2,h:y+h})};
const inside=(R,v)=>R&&Math.abs(v.x-R.x)<R.hw&&Math.abs(v.z-R.z)<R.hd;
function weedPlant(b,x,z){b.cyl('#8a4b2a',x,.3,z,.32,.6);b.cyl('#3f7a2b',x,1.1,z,.05,1.1);for(let i=0;i<4;i++){const y=.85+i*.25,r=.46-i*.08;for(let k=0;k<5;k++){const a=k*1.256+i*.6;b.add(GEO.blade,i%2?'#3f9b35':'#57b947',x+Math.cos(a)*r*.6,y,z+Math.sin(a)*r*.6,r,.04,.14,0,-a,.3)}}b.ball('#8fd65a',x,1.72,z,.12,1,1.6,1)}
function buildCellar(){const q={x:-720,z:-420},{x,z}=q,g=new THREE.Group(),b=new Bag(),n=new Bag();cellar={x,z,hw:8,hd:6,g};
b.box('#4a4a50',x,.02,z,16,.06,12);wall(b,'#6b655d',x,z-6,16.4,.4,4);wall(b,'#6b655d',x,z+6,16.4,.4,4);wall(b,'#5f5a53',x-8,z,.4,12,4);wall(b,'#5f5a53',x+8,z,.4,12,4);b.box('#2e2c2a',x,4.1,z,16.4,.2,12.4);
for(const dz of[-4,-1.2,1.6])for(let dx=-6;dx<=4;dx+=2){weedPlant(b,x+dx,z+dz)}
for(const dz of[-4,-1.2,1.6]){n.box('#d37bff',x-1,3.5,z+dz,11,.08,.3);b.box('#222831',x-1,3.6,z+dz,11.2,.1,.45)}
for(const dz of[-4,-2.6])b.cyl('#2a6fdb',x+7,.7,z+dz,.55,1.4);for(let k=0;k<4;k++)b.box('#8a6a3b',x+7,.3+k*.02,z-.6+k*.8,.8,.6,.6);
for(let k=0;k<5;k++)b.box('#7a5433',x+6.2,.2+k*.35,z+5.4-k*.4,1.6,.2,.5);
b.mesh(VC,g);n.mesh(NEON,g);sc.add(g)}
function buildHouse(){const q={x:-563,z:-32},{x,z}=q,s=z<0?1:-1,Z=l=>z+s*l,g=new THREE.Group(),b=new Bag(),n=new Bag(),C='#f6eedc',T='#8a5a3b';
house={x,z,s,Z,hw:HW,hd:HD,g,door:{x,z:Z(HD)}};const LIT=litMat();b.box('#c8b6a0',x,.09,Z(HD+8.5),2.6,.1,17);
b.box('#d2ad7c',x,.08,z,HW*2,.16,HD*2);b.box('#e9dcc0',x-5.5,.17,Z(2),5,.02,5.5);
for(const e of[-5,3])n.box('#dff3ff',x+e,2.5,Z(-HD+.23),2.2,1.5,.04),b.box('#ffffff',x+e,2.5,Z(-HD+.26),.08,1.5,.02),b.box('#ffffff',x+e,1.7,Z(-HD+.28),2.4,.1,.12);
for(const e of[-1,1])for(const l of[-2,3])n.box('#dff3ff',x+e*(HW-.23),2.5,Z(l),.04,1.5,2);
wall(b,C,x,Z(-HD),HW*2+.4,.4);wall(b,C,x-HW,z,.4,HD*2);wall(b,C,x+HW,z,.4,HD*2);
for(const e of[-1,1])wall(b,C,x+e*(HW+1.3)/2,Z(HD),HW-1.3,.4);
b.box(C,x,4.1,Z(HD),2.6,1,.4);b.box('#e8dcc8',x,H+.02,z,HW*2+.3,.16,HD*2+.3);
for(let k=0;k<5;k++)b.box(k%2?'#8a3b2a':'#9c4430',x,H+.3+k*.32,z,HW*2+1.4-k*.6,.32,HD*2+1.4-k*2.6);
for(const e of[-7,-4,4,7]){b.box(T,x+e,2.4,Z(HD+.23),2,1.7,.08);n.box('#ffe7a8',x+e,2.4,Z(HD+.29),1.7,1.4,.03);b.box(T,x+e,2.4,Z(HD+.32),.08,1.4,.03)}
/* kuchnia w tylnym prawym rogu */
wall(b,'#c9a878',x+1.5,Z(-5.2),.3,5.4);wall(b,'#c9a878',x+8.5,Z(-2),3,.3);
for(let k=0;k<6;k++)for(let j=0;j<6;j++)b.box((k+j)%2?'#e9e4d8':'#444a55',x+2.3+k*1.35,.17,Z(-7.4+j),1.35,.02,1);
wall(b,'#f4f4f4',x+5,Z(-7.3),4.6,.9,1.1);b.box('#3a3f4a',x+5,1.16,Z(-7.3),4.7,.1,1);wall(b,'#dfe6ee',x+8.9,Z(-7.1),1.3,1.3,2.8);
for(const e of[0,.6])b.cyl('#222831',x+4+e,1.24,Z(-7.3),.22,.05);b.box('#8a5a3b',x+8,1,Z(-4.3),1.7,.12,1.3);b.box('#5a3a22',x+8,.5,Z(-4.3),.2,1,.2);for(const e of[-.4,.3])b.cyl('#3fae62',x+8+e,1.25,Z(-4.3),.09,.4);
/* salon */
b.box('#4a90c2',x-7.6,.5,Z(2),1.4,.9,4);b.box('#3a78a8',x-8.3,1.2,Z(2),.35,1,4);b.box('#8a5a3b',x-5.4,.5,Z(2),1.2,.6,2);b.box('#10131a',x+9.6,2,Z(3),.15,1.6,2.8);n.box('#4cc9f0',x+9.5,2,Z(3),.03,1.4,2.6);
for(const e of[-6,0,6])for(const l of[-4,2])n.box('#fffbe8',x+e,H-.12,Z(l),2,.08,.7);
/* zejście do piwnicy */
b.box('#15110d',x-7,.18,Z(-5.8),2.4,.03,3);for(let k=0;k<4;k++)b.box('#6b4226',x-7,.2,Z(-4.6-k*.7),2.2,.02,.25);for(const e of[-1.3,1.3])wall(b,'#5a3a22',x-7+e,Z(-5.8),.12,3,1.1);
b.mesh(LIT,g);n.mesh(NEON,g);
const tx=paint(256,96,(c,w,h)=>{c.fillStyle='#14213d';c.fillRect(0,0,w,h);c.fillStyle='#7dff9b';c.font='900 46px Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('PIWNICA',w/2,h/2)}).map;
const sg=new THREE.Mesh(new THREE.PlaneGeometry(2,.75),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide}));sg.position.set(x-7,2.6,Z(-7.7));if(s<0)sg.rotation.y=Math.PI;g.add(sg);
/* metalowe drzwi */
const d=new THREE.Group(),db=new Bag();d.position.set(x-1.3,0,Z(HD));db.box('#7d848f',1.3,1.8,0,2.6,3.6,.22);for(const y of[.5,1.8,3.1])db.box('#565c66',1.3,y,0,2.62,.14,.28);for(let k=0;k<6;k++)for(const e of[.18,2.42])db.ball('#c9ced6',e,.35+k*.6,s*.14,.06);db.box('#222831',1.3,2.5,s*.13,.6,.14,.04);db.ball('#e0b84a',2.15,1.6,s*.2,.1);db.mesh(VC,d);g.add(d);
door_={g:d,solid:{x,z:Z(HD),w:1.3,d:.2,h:H},open:0,want:0};solids.push(door_.solid);sc.add(g);buildCellar()}
function setDoor(open){door_.want=open?1:0;const i=solids.indexOf(door_.solid);if(open&&i>=0)solids.splice(i,1);else if(!open&&i<0)solids.push(door_.solid)}
const litMat=()=>{const m=VC.clone();m.emissive.set('#4a463e');return m};
const chairPos=()=>({x:house.x+5,z:house.Z(-3.8)});
function buildCamp(){if(!house)buildHouse();camp=house.door;setDoor(false);
const{x,z}=chairPos(),s=house.s,g=new THREE.Group(),b=new Bag();b.box('#8a5a3b',x,.7,z,.8,.1,.8);b.box('#8a5a3b',x,1.35,z-s*.4,.8,1.3,.1);for(const a of[-.34,.34])for(const c of[-.34,.34])b.box('#5a3a22',x+a,.35,z+c,.09,.7,.09);b.mesh(VC,g);sc.add(g);G.props.push(g);
ropes=[1.25,1.5,1.75].map(y=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.46,.035,8,28),new THREE.MeshLambertMaterial({color:0xc9a86a}));m.rotation.x=Math.PI/2;m.position.set(x,y,z-s*.08);m.scale.y=.9;sc.add(m);G.props.push(m);return m});
for(const[a,c,f]of[[-3,3,0],[3.5,4.5,-1],[-4.5,-1,1]]){const p=gangster(house.x+a,house.Z(c));p.face=s>0?f:Math.PI-f;G.guards.push(p)}
gucci=gucci||makeGucci();sc.add(gucci.g);gucci.seat=null;sitGucci()}
function sitGucci(){const{x,z}=chairPos();stand(gucci);P(gucci).set(x,-.4,z);gucci.g.rotation.y=house.s>0?0:Math.PI;gucci.legs.forEach(l=>{l.rotation.x=-1.5;if(l.userData.knee)l.userData.knee.rotation.x=1.5});gucci.arms.forEach((a,i)=>a.rotation.set(.45,0,(i?-1:1)*.12))}
function knock(){G.st=5.5;const d=house.door,s=house.s;pos.set(d.x,0,d.z+s*1.7);man.position.copy(pos);face=dir=s>0?Math.PI:0;man.rotation.y=face;noGoal();equip('fist');
KNOCK.currentTime=0;KNOCK.play().catch(()=>{});
MS.talk([['b','Kto tam?','Who is it?','Кто там?'],['me','Przyszliśmy po Gucci Mnicha. Szef kazał.','We came for Gucci Mnich. Boss’s orders.','Мы за Гуччи Мнихом. Шеф приказал.'],['b','Dobra, wchodźcie.','Fine, come in.','Ладно, заходите.']],()=>{G.st=5.6;setDoor(true);sfx('door');sayL('Wejdź do środka. Gucci Mnich jest w kuchni.',5)})}
function startCut(){G.st=5.7;noGoal();equip('fist');const c=chairPos(),s=house.s;cut={t:0,n:0};pos.set(c.x-1.25,0,c.z+s*.46);man.position.copy(pos);face=dir=Math.atan2(c.x-pos.x,c.z-pos.z);man.rotation.set(0,face,0);
if(!knife){knife=new THREE.Group();const k=new Bag();k.box('#2a1d14',0,0,-.01,.045,.055,.15);k.box('#c9a54a',0,0,.07,.055,.08,.02);k.box('#dfe5ee',0,0,.15,.014,.052,.14);k.add(GEO.cone,'#dfe5ee',0,0,.245,.009,.055,.026,Math.PI/2,0,0);k.mesh(VC,knife);knife.position.set(0,-.56,.03);knife.rotation.x=1.25}man.updateMatrixWorld(true);{const cp=new V3(c.x+.6,2.7,c.z+s*2.6),d_=i_=>arms[i_].sh.getWorldPosition(new V3()).distanceTo(cp);cut.kn=d_(0)<d_(1)?0:1}arms[cut.kn].el.add(knife);
cine(new V3(c.x+.6,2.7,c.z+s*2.6),new V3(c.x-.65,1.35,c.z))}
/* ustawia bark i łokieć tak, żeby dłoń trafiła w punkt w świecie */
function cutReach(a,target,side){const U=.45,F=.56,down=new V3(0,-1,0),t=body.worldToLocal(target.clone()).sub(a.sh.position),d=Math.max(.25,Math.min(U+F-.01,t.length()));t.normalize();
const A=Math.acos(Math.max(-1,Math.min(1,(U*U+d*d-F*F)/(2*U*d)))),pole=new V3(side*.5,-1,-.4);pole.addScaledVector(t,-pole.dot(t)).normalize();
const up=t.clone().multiplyScalar(Math.cos(A)).addScaledVector(pole,Math.sin(A)),fore=t.clone().multiplyScalar(d).addScaledVector(up,-U).normalize();
a.sh.quaternion.setFromUnitVectors(down,up);a.el.quaternion.setFromUnitVectors(down,fore.applyQuaternion(a.sh.quaternion.clone().invert()))}
function cutTick(dt){const c=chairPos(),s=house.s;cut.t+=dt;const saw=Math.sin(cut.t*11),i=Math.min(2,Math.floor(cut.t/1.1)),y=[1.75,1.5,1.25][i];
man.visible=body.visible=true;vm.visible=fpLegs.visible=false;
body.position.y+=((y-1.75)*.35-body.position.y)*Math.min(1,dt*8);const kn=cut.kn;body.rotation.set(.2+(1.75-y)*.25,kn?-.35:.35,0);man.updateMatrixWorld(true);
const to=new V3(pos.x-c.x,0,pos.z-c.z).normalize(),side=new V3(-to.z,0,to.x),rope=new V3(c.x,y,c.z-s*.08).addScaledVector(to,.44);
const aim=to.clone().negate().add(new V3(0,-.3,0)).normalize(),tip=rope.clone().addScaledVector(side,saw*.11);cutReach(arms[kn],tip.clone().addScaledVector(aim,-.27),kn?1:-1);man.updateMatrixWorld(true);knife.quaternion.copy(arms[kn].el.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(new THREE.Quaternion().setFromUnitVectors(new V3(0,0,1),aim)));
const own=arms[1-kn].sh.getWorldPosition(new V3()).sub(arms[kn].sh.getWorldPosition(new V3())).setY(0).normalize();cutReach(arms[1-kn],rope.clone().addScaledVector(own,.34).add(new V3(0,.06,0)),kn?-1:1);
arms[kn].h.curl(1.5);arms[1-kn].h.curl(1.1);head.rotation.set(.25,kn?.3:-.3,0);
const n=Math.min(3,Math.floor(cut.t/1.1));while(cut.n<n){ropes[2-cut.n].visible=false;cut.n++;sfx('click')}
if(cut.t>3.6){knife.parent.remove(knife);head.rotation.set(0,0,0);rest();cut=null;G.camT=null;stand(gucci);P(gucci).set(c.x,.16,c.z+s*.9);faceTo(gucci,pos);G.st=5.8;
MS.talk([['j','Szybciej, idź!','Faster, go!','Быстрее, иди!']],()=>{G.st=6;sayL('Do vana!',4)})}}
/* F w misji: drzwi, więzy, piwnica */
function houseUse(){if(drive){if((G.st==6.8||G.st==8)&&!amb.stopped){say('Poczekaj, aż się zatrzymają!',2);return true}return false}
if(!house)return false;const near=(x,z,r)=>Math.hypot(pos.x-x,pos.z-z)<r;
if(G.st==5&&near(house.door.x,house.door.z+house.s*1.2,3.2)){knock();return true}
if((G.st==5.6)&&near(chairPos().x,chairPos().z,3)){startCut();return true}
if(G.st>=5.6&&near(house.x-7,house.Z(-3.8),2.2)){pos.set(cellar.x+4.6,0,cellar.z+4.4);man.position.copy(pos);face=dir=Math.PI*1.25;say('Piwnica. F przy schodach, żeby wrócić.',3);return true}
if(inside(cellar,pos)&&near(cellar.x+6,cellar.z+4,2.6)){pos.set(house.x-7,0,house.Z(-3));man.position.copy(pos);face=dir=house.s>0?0:Math.PI;return true}
return false}
/* zasadzka */
function clearArea(c){hidden=hidden||{peds:[],cars:[],heavy:[]};const far=v=>Math.hypot(v.x-c.x,v.z-c.z)>170,keep=new Set(G.gang.concat(G.guards)),mine=new Set(G.cars.map(q=>q.c));
for(let i=peds.length-1;i>=0;i--){const p=peds[i];if(p.keeper||keep.has(p)||far(p.g.position))continue;sc.remove(p.g);hidden.peds.push(p);peds.splice(i,1)}
for(let i=cars.length-1;i>=0;i--){const q=cars[i];if(q===MS.van||mine.has(q)||far(q.g.position))continue;sc.remove(q.g);hidden.cars.push(q);cars.splice(i,1)}
for(let i=heavy.length-1;i>=0;i--){const h=heavy[i];if(far(h))continue;sc.remove(h.g);hidden.heavy.push(h);heavy.splice(i,1)}}
function restore(){if(!hidden)return;for(const p of hidden.peds){peds.push(p);sc.add(p.g)}for(const q of hidden.cars){cars.push(q);sc.add(q.g)}for(const h of hidden.heavy){heavy.push(h);sc.add(h.g)}hidden=null}
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
const reach=(x,z,[dx,dz])=>{let d=5;for(;d<=40;d+=1.5){const q={x:x+dx*d,y:0,z:z+dz*d};if(collide(q,1.5))break}return d-1.5};
function ambushSpot(){const list=[],p=P(MS.van);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)list.push([Math.round(p.x/60)*60+i*60,Math.round(p.z/60)*60+j*60]);
list.push([p.x,p.z]);for(let r=10;r<=90;r+=10)for(let k=0;k<8;k++)list.push([p.x+Math.cos(k*.785)*r,p.z+Math.sin(k*.785)*r]);
let best=null,bs=-1e9;for(const[x,z]of list){if(collide({x,y:0,z},3))continue;const score=DIRS.reduce((a,d)=>a+Math.min(30,reach(x,z,d)),0)-Math.hypot(x-p.x,z-p.z)*.3;if(score>bs){bs=score;best={x,z}}}return best||{x:p.x,z:p.z}}
function startAmbush(){G.st=6.8;noGoal();const c=MS.van,p=P(c),vz=Math.max(435,Math.min(480,p.z+Math.cos(c.a)*5));G.kills=0;
amb={to:{x:Math.max(116,Math.min(124,p.x)),z:vz},v:Math.abs(c.v),t:0,out:false,stopped:false};drive.v=0;clearArea(amb.to);sfx('punch');
for(const dir of[1,-1])for(const x of[115.3,124.7]){const q=purpleCar(x,vz+dir*105,dir>0?Math.PI:0);G.cars[G.cars.length-1].drive={dir,d:105,end:22,out:false}}
arm();MS.talk([['me','Kurwa, zajechali nam drogę! Z obu stron mostu!','Shit, they blocked the bridge! Both sides!','Блядь, перекрыли мост с двух сторон!']],()=>{})}
function holdVan(dt){const c=MS.van,p=c.g.position;amb.t+=dt;const k=Math.min(1,dt*4);amb.v=Math.max(0,amb.v-34*dt);p.x+=(amb.to.x-p.x)*k;p.z+=Math.sign(amb.to.z-p.z)*Math.min(Math.abs(amb.to.z-p.z),Math.max(2,amb.v)*dt);c.v=0;amb.a0??=c.a;const u=Math.min(1,amb.t/.9),e=1-(1-u)*(1-u);c.a=amb.a0+e*Math.PI/2;c.g.rotation.y=c.a;c.g.rotation.z=Math.sin(u*Math.PI)*.09;c.g.rotation.x=amb.v>1?.05:c.g.rotation.x*(1-k);pos.x=p.x;pos.z=p.z}
function carsTick(dt){let all=true;for(const q of G.cars){const d=q.drive;if(!d||d.out)continue;all=false;const left=d.d-d.end;d.d=Math.max(d.end,d.d-Math.max(6,Math.min(30,left*1.8))*dt);const c=q.c,v=c.g.position;v.z=amb.to.z+d.dir*d.d;
const turn=Math.max(0,Math.min(1,1-(d.d-d.end)/10)),a0=d.dir>0?Math.PI:0;c.a=c.g.rotation.y=a0+turn*Math.PI/2;
if(d.d<=d.end){d.out=true;sfx('door');door(c,0,true);door(c,1,true);for(let slot=0;slot<3;slot++){const x=v.x+(slot-1)*1.7,p=gangster(x,v.z+d.dir*1.9,60);p.fight=true;p.tick=coverTick;
p.ai={slot,dir:d.dir,cx:v.x,cz:v.z,state:'hide',t:R(.3,2.2),shots:0};G.gang.push(p)}}}return all}
/* gangsterzy: chowają się za autami i co jakiś czas się wychylają */
function coverTick(p,dt){const a=p.ai,v=p.g.position;p.bx=v.x;p.z0=v.z;v.y=ground(v.x,v.z);p.g.rotation.order='YXZ';if(p.down>0)p.down=0;
const hx=a.cx+(a.slot-1)*1.7,hz=a.cz+a.dir*2.5,out={x:Math.max(111.2,Math.min(128.8,a.cx+(a.slot-1)*3.9)),z:hz};
const face=()=>p.g.rotation.set(0,Math.atan2(pos.x-v.x,pos.z-v.z),0);let crouch=false;
if(a.state=='hide'){const there=step_(p,{x:hx,z:hz},dt,6);if(there){face();crouch=true;p.arms[1].rotation.x=-.6;if((a.t-=dt)<=0){a.state='peek';a.t=R(1.4,2.4);a.cd=R(.35,.7)}}}
else{const there=a.slot==1||step_(p,out,dt,7);if(there){face();p.arms[1].rotation.set(-1.57,0,0);p.arms[0].rotation.x=a.slot==1?-1.3:0;a.t-=dt;
if((a.cd-=dt)<=0){a.cd=GW[p.wid].cd*R(.85,1.25);const o=new V3(v.x,a.slot==1?3:2.2,v.z),to=new V3(pos.x,2+pos.y,pos.z).sub(o),len=to.length(),n=to.normalize(),h=cast(o,n,1,len),block=a.slot!=1&&(h.wall||h.car&&h.car!==drive)&&h.t<len-1;tracer(o,n,len,p.wid);if(!block)gwHit(p,len)}
if(a.t<=0){a.state='hide';a.t=R(1,3)}}}
kneel(p,crouch,dt)}
/* Gott: biega wokół vana, strzela, robi uniki */
function gottFight(dt){const m=MS.fr,v=P(m),c=MS.van,g=armGun(m);g.visible=true;const a=m.ai||(m.ai={state:'move',t:0,cd:.6,to:null,side:0});
const lx=(pos.x-c.g.position.x)*Math.cos(c.a)-(pos.z-c.g.position.z)*Math.sin(c.a),side=lx<0?-1:1;
let best=null,bd=60;for(const p of G.gang){if(p.killed)continue;const d=dist(v,P(p))*(p.g.scale.y<.8?2:1);if(d<bd){bd=d;best=p}}
const pick_=()=>{const w=spotOf(c,side*R(2.6,4.6),pick([-5.6,-3,0,2.6,5]));return{x:Math.max(111.5,Math.min(128.5,w.x)),z:w.z}};
if(!a.to||a.side!=side){if(a.side&&a.side!=side){const w=spotOf(c,a.side*2.8,-5.8),w2=spotOf(c,side*2.8,-5.8);a.via=[w,w2]}a.side=side;a.to=pick_();a.state='move'}
a.t-=dt;let lean=0,moving=false,low=false;
if(a.state=='move'){const to=a.via&&a.via.length?a.via[0]:a.to,there=step_(m,to,dt,7.5);moving=!there;if(there){if(a.via&&a.via.length)a.via.shift();else{a.state='aim';a.t=R(1,2.2)}}}
else if(a.state=='roll'){const u=1-a.t/.45;v.x=Math.max(111.5,Math.min(128.5,v.x+a.rx*8*dt));v.z+=a.rz*8*dt;v.y=ground(v.x,v.z)+Math.sin(u*Math.PI)*.25;lean=Math.sin(u*Math.PI)*.8*a.rs;low=true;if(a.t<=0){a.state='aim';a.t=R(.8,1.6)}}
else if(a.state=='duck'){low=true;m.legs.forEach(l=>{l.rotation.x=0});if(a.t<=0){a.state='move';a.to=pick_()}}
else{m.legs.forEach(l=>{l.rotation.x=0;if(l.userData.knee)l.userData.knee.rotation.x=0});if(a.t<=0){const r=Math.random();if(r<.35){const w=spotOf(c,0,0),d=Math.hypot(v.x-w.x,v.z-w.z)||1;a.state='roll';a.t=.45;a.rs=Math.random()<.5?-1:1;a.rx=-(v.z-w.z)/d*a.rs;a.rz=(v.x-w.x)/d*a.rs}else if(r<.6){a.state='duck';a.t=R(.6,1.2)}else{a.state='move';a.to=pick_()}}}
if(best&&a.state!='roll'&&a.state!='duck'){const q=P(best),yaw=Math.atan2(q.x-v.x,q.z-v.z);m.g.rotation.set(0,yaw,0);m.arms[1].rotation.set(-1.57,0,.12);if(!moving)m.arms[0].rotation.set(-1.35,0,.5);
if((a.cd-=dt)<=0){a.cd=moving?R(.8,1.2):R(.45,.8);const o=new V3(v.x,v.y+2.1,v.z),to=new V3(q.x,q.y+1.6*best.g.scale.y,q.z).sub(o),len=to.length();to.normalize();tracer(o,to,len);const h=cast(o,to,1,len);if(!((h.wall||h.car)&&h.t<len-1.5)&&Math.random()<(moving?.3:.45))G.hit(best,30,false)}}
else{m.g.rotation.z=lean;if(!moving)m.arms[1].rotation.set(-.4,0,.12)}
kneel(m,low,dt)}
function talkWin(){G.st=8.5;if(MS.fr.gun)MS.fr.gun.visible=false;stand(MS.fr);MS.talk([['g','Udało się!','We made it!','Получилось!'],['me','Ani jeden nie został. Zwijamy się!','Not one left. Let’s roll!','Никого не осталось. Валим!']],()=>{if(G.st!=8.5)return;fade('',()=>{removeGang();G.st=8.6;sayL('Wsiądź do vana (F).',5)},900)})}
function fade(text,mid,hold){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:90;background:#000;color:#fff;display:grid;place-content:center;font:900 min(10vw,72px) Impact,sans-serif;letter-spacing:3px;opacity:0;transition:opacity .6s';d.textContent=text;document.body.appendChild(d);requestAnimationFrame(()=>requestAnimationFrame(()=>d.style.opacity=1));setTimeout(()=>{try{mid()}finally{setTimeout(()=>{d.style.opacity=0;setTimeout(()=>d.remove(),700)},text?hold:100)}},700)}
/* bandany: wieszak, potem kasa */
function vestAsk(dt){const S=SHOPS.find(q=>q.name=='CALIBER AMMO');
if(!G.vq){if(drive!==MS.van||job||MS.talking()||Math.abs(drive.v)<3)return;if((G.vt+=dt)<1.5)return;G.vq=1;
MS.talk([['j','Adisz, może kupimy kamizelki, chociaż te najtańsze?','Adisz, maybe we buy vests, at least the cheapest?','Адиш, может, купим жилеты, хоть самые дешёвые?']],()=>{if(G.st!=4)return;paused=true;free();for(const k in K)K[k]=false;trigger=drag=false;
const o=document.createElement('div');o.id='vq';o.style.cssText='position:fixed;left:50%;bottom:6%;transform:translateX(-50%);z-index:45;background:#0b1020e6;color:#fff;padding:16px;border-radius:14px;text-align:center;font:700 18px Rubik,sans-serif';o.innerHTML='Pójść i kupić kamzy?<br>';
for(const[n,yes]of[['TAK',true],['NIE',false]]){const q=document.createElement('button');q.textContent=n;q.style.cssText='margin:10px 8px 0;padding:10px 34px;border:0;border-radius:10px;font:700 18px Rubik,sans-serif;cursor:pointer;background:#ffd23f;color:#14213d';
q.onclick=()=>{o.remove();paused=false;lock();const l=yes?['me','Lepiej tak, mogą się zorientować.','Better do it, they might catch on.','Лучше так, они могут догадаться.']:['me','Nie ma sensu, nie skapną się, i tak jestem spłukany.','No point, they won’t notice, and I’m broke anyway.','Нет смысла, не заметят, да и я на мели.'];MS.talk([l],()=>{if(G.st!=4)return;if(yes){G.vq=2;money=Math.max(money,150);goal(S.x,S.z);sayL('Jedźcie do sklepu z bronią w centrum (GPS) i kup kamizelkę.',5)}else{G.vq=3;sayL('Jedźcie vanem po Gucci Mnicha (GPS).',4)}})};o.appendChild(q)}document.body.appendChild(o)})}
else if(G.vq==2&&armor>0&&!paused){G.vq=3;goal(camp.x,camp.z+house.s*8);sayL('Kamza jest. Jedźcie po Gucci Mnicha (GPS).',5)}}
function shopUse(){if(drive)return false;const rk=nearRack();
if(rk&&rk.S===shop){openFit({mission:true,done:picked=>{if(picked){G.st=3.5;sayL('Idź z Gottem do kasy obok i zapłać za 2 bandany (F).',5)}}});return true}
if(atCounter()===shop){if(G.st!=3.5){say('Najpierw wybierz bandanę przy wieszaku.',2);return true}G.st=3.9;
MS.talk([['k','Tylko te dwie bandany? To będzie 20 dolarów.','Just these two bandanas? That’s 20 dollars.','Только две банданы? С вас 20 долларов.'],['me','Tak, płacę z konta.','Yeah, charge my account.','Да, спишите со счёта.']],()=>{money-=20;audio();sfx('click');wear();save();G.st=4;G.vq=0;G.vt=0;buildCamp();goal(camp.x,camp.z+house.s*8);say(money<0?'-$20 · na koncie: -$'+-money:'-$20 · na koncie: $'+money,3);setTimeout(()=>{if(G.st==4)sayL('Jedźcie vanem po Gucci Mnicha (GPS).',5)},3100)});return true}
return false}
function allies(dt){for(const[m]of[[MS.fr],[gucci]]){if(!m)continue;const g=armGun(m),v=P(m);g.visible=true;let best=null,bd=40;for(const p of G.gang){const d=dist(v,P(p));if(!p.killed&&d<bd){bd=d;best=p}}
const off=m===MS.fr?3:-3,want={x:pos.x+off,z:pos.z+1.5};if(dist(v,pos)>9)step_(m,want,dt,6);else{m.legs.forEach(l=>{l.rotation.x=0;if(l.userData.knee)l.userData.knee.rotation.x=0});m.arms[0].rotation.x=0}
if(best){const q=P(best);m.g.rotation.y=Math.atan2(q.x-v.x,q.z-v.z);m.arms[1].rotation.set(-1.57,0,.12);if((m.cd=(m.cd??1)-dt)<=0){m.cd=R(1.1,1.7);const o=new V3(v.x,v.y+2.1,v.z),to=new V3(q.x,q.y+1.6,q.z).sub(o),len=to.length();to.normalize();const h=cast(o,to,1,len);if(!(h.wall&&h.t<len-1)){tracer(o,to,len);if(Math.random()<.55)G.hit(best,30,false)}}}else m.arms[1].rotation.set(0,0,.12)}}
function counter(t){if(!hud){hud=document.createElement('div');hud.style.cssText='position:fixed;left:50%;bottom:3%;transform:translateX(-50%);color:#fff;font:700 22px Rubik,sans-serif;text-shadow:0 2px 6px #000;pointer-events:none;z-index:6;white-space:nowrap';document.body.appendChild(hud)}hud.style.display=t?'block':'none';if(t&&hud._t!==t)hud.textContent=hud._t=t}
function cine(a,b){G.camT={a,b}}
const faceTo=(m,q)=>{m.g.rotation.y=Math.atan2(q.x-P(m).x,q.z-P(m).z)};
function arm(){const g=inv.guns.pistolet||(inv.guns.pistolet={mag:12,res:0});g.res=Math.max(g.res,144);g.mag=Math.max(g.mag,12);hp=100;equip('pistolet')}
/* rozmowy */
function talkStop(){window.LOCK=true;G.st=2;G.told=false;MS.cut=true;speed=0;const f=P(MS.fr),s=stop.z>0?1:-1;pos.set(f.x-2.6,0,f.z);man.position.set(pos.x,.3,pos.z);face=dir=Math.PI/2;man.rotation.y=face;MS.fr.g.rotation.y=-Math.PI/2;equip('fist');
cine(new V3(f.x-1.3,3,f.z+s*6.2),new V3(f.x-1.3,2,f.z));MS.second=null;
MS.talk([['me','Siema stary, co chciałeś, Gott?','Yo man, what did you want, Gott?','Здорово, чего хотел, Готт?'],['j','Porwali mojego kolegę, Gucci Mnicha! Podobno są gdzieś w Tomaszowie, obok twojego domu.','They kidnapped my buddy Gucci Mnich! Word is they’re in Tomaszów, near your house.','Похитили моего кореша Гуччи Мниха! Говорят, они где-то в Томашове, рядом с твоим домом.'],['me','Serio? Trzeba go uwolnić! Ale jak?','Seriously? We gotta free him! But how?','Серьёзно? Надо его вытащить! Но как?'],['me','Zaplanujmy podstęp: przebierzemy się w sklepie za ich fioletowe bandany i powiemy, że bierzemy go na przesłuchanie.','Let’s trick them: we grab their purple bandanas at a store and say we’re taking him for questioning.','Обманем их: наденем в магазине их фиолетовые банданы и скажем, что забираем его на допрос.'],['j','Dobry plan, ziomal. Jedziemy do sklepu!','Good plan, man. Let’s hit the store!','Хороший план. Погнали в магазин!']],()=>{window.LOCK=false;G.camT=null;MS.cut=false;G.st=3;
const s2=stop.z>0?1:-1;vanNear(stop.x-7,stop.z+s2*4.2,Math.PI/2);shop=SHOPS.filter(q=>q.type=='wear').sort((a,b)=>dist(a,stop)-dist(b,stop))[0];goal(shop.x,shop.z+shop.s*10);sayL('Wsiądź do białego vana i jedźcie do sklepu z ubraniami (GPS).')})}
function talkClan(){G.st=9;counter('');
 MS.cut=true;speed=0;MS.talk([['j','Dobra, jesteśmy w Szklanym Mieście.','Okay, we’re in Glass City.','Ладно, мы в Стеклянном городе.'],['j','Ej, stwórzmy nasz klan!','Yo, let’s start our own clan!','Эй, давайте создадим свой клан!'],['me','Dobra. Ale jak będzie się nazywał?','Sure. But what do we call it?','Давай. А как назовём?'],['g','Może WIFI klan?','How about WIFI clan?','Может, WIFI клан?'],['me','Idealnie! Tylko trzeba nam jakiejś bazy.','Perfect! We just need a base.','Идеально! Нужна только база.'],['g','Dajcie mi dwa dni. Coś załatwię.','Give me two days. I’ll sort it out.','Дайте два дня. Я всё устрою.']],()=>{if(G.st!=9)return;fade('2 DNI PÓŹNIEJ',twoDays,2200)})}
function twoDays(){if(G.st!=9){MS.cut=false;return}if(drive){drive.v=0;drive.g.remove(meDrv);drive=null;orbit=0;rest()}G.st=10;G.clan=true;G.need=true;clanUp();const d=flat.door,s=flat.s;vanNear(flat.x+6,flat.Z(11),Math.PI/2);pos.set(d.x,0,flat.Z(10.5));man.position.copy(pos);face=dir=s>0?Math.PI:0;man.rotation.set(0,face,0);equip('fist');MS.cut=false;MS.talk([['j','Adisz, chodź na górę i siadaj za biurkiem, szefie.','Adisz, come upstairs and take the desk, boss.','Адиш, поднимайся и садись за стол, шеф.']],()=>{sayL('Wejdź do klatki, zapukaj (F) i usiądź przy biurku (F).',8)})}
function stopRap(){if(!window.RAP)return;window.RAP=false;PAPIER.pause();MS.cut=false;rest()}
window.stopRap=stopRap;
window.ACT=()=>{if(window.RAP)return['⏹ Skończ nagrywać',stopRap];const S=window.SIT;if(S)return S.lock?null:['⬆ Wstań',()=>S.d=-1];
if(!flat||G.st!=10||drive||MS.cut||MS.talking()||!inFlat(pos))return null;
if(near_({x:flat.X(7.2),z:flat.Z(4.2)},1.9))return['🎤 Nawijaj',()=>MS.clanUse()];if(near_(flat.desk,2.6))return['💻 Usiądź przy komputerze',()=>MS.clanUse()];return null};
let desk_=null,done1=false;try{done1=!!localStorage.vtJob1}catch(e){}
function closePC(){if(!desk_)return;desk_.remove();desk_=null;paused=false;lock();if(window.SIT)window.SIT.d=-1}
addEventListener('keydown',e=>{if(desk_&&(e.code=='KeyF'||e.code=='KeyX'||e.code=='Escape')){e.preventDefault();e.stopImmediatePropagation();closePC()}},true);
function openPC(){paused=true;free();for(const k in K)K[k]=false;const d=desk_=document.createElement('div');d.style.cssText='position:fixed;inset:2%;z-index:46;border:10px solid #111;border-radius:14px;background:linear-gradient(135deg,#1d3b8f,#6d2390);color:#fff;font:600 16px Rubik,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:10px;overflow:auto;padding:8px;touch-action:manipulation';d.innerHTML='<div style="font:900 30px Impact,sans-serif">WIFI OS · ZADANIA</div>';
const add=(txt,fn,off)=>{const q=document.createElement('button');q.innerHTML=txt;q.disabled=!!off;q.style.cssText='width:min(440px,85%);padding:14px;border:0;border-radius:10px;font:700 16px Rubik,sans-serif;cursor:pointer;background:'+(off?'#777':'#ffd23f')+';color:#14213d';q.onclick=fn;d.appendChild(q)};
add('🎯 Odstrzel młodego Kordena — $250',()=>{closePC();startJob(1)},window.JOB);add((done1?'🏎️ ':'🔒 ')+'Ukradnij sportową furę i sprzedaj u mechanika — $400',()=>{closePC();startJob(2)},!done1||window.JOB);add('Zamknij (F)',closePC);const x=document.createElement('button');x.textContent='✕ Wyjdź';x.style.cssText='position:absolute;top:8px;right:8px;padding:11px 16px;border:2px solid #fff;border-radius:24px;background:#e63946;color:#fff;font:700 16px Rubik,sans-serif;cursor:pointer';x.onclick=closePC;d.appendChild(x);document.body.appendChild(d)}
/* młody Korden spaceruje po chodniku tam i z powrotem */
function kordenWalk(p,dt){const stop=MS.cut||window.LOCK||(!drive&&Math.hypot(p.g.position.x-pos.x,p.g.position.z-pos.z)<1.6);
if(!stop)p.s=(p.s+p.v*dt)%60;const z=p.s<30?72+p.s:132-p.s;p.bx=70.1;p.z0=z;p.g.position.set(70.1,.3,z);p.g.rotation.y=p.s<30?0:Math.PI;
p.ph+=dt*(stop?1.2:p.v*2.4);const sw=stop?0:Math.sin(p.ph)*.55;p.legs[0].rotation.x=sw;p.legs[1].rotation.x=-sw;p.arms[0].rotation.x=-sw*.8;p.arms[1].rotation.x=sw*.8}
/* pościg właściciela za skradzioną furą */
let owner=null;
function ownerGone(){if(!owner)return;const o=owner.c;if(drive!==o){sc.remove(o.g);const i=cars.indexOf(o);if(i>=0)cars.splice(i,1)}owner=null}
function ownerSpawn(o){for(let i=0;i<30;i++){const a=drive.a+Math.PI+R(-.7,.7),r=R(22,34),q={x:drive.g.position.x+Math.sin(a)*r,y:0,z:drive.g.position.z+Math.cos(a)*r};if(!collide(q,2)&&onLand(q.x,q.z)){o.g.position.set(q.x,0,q.z);o.a=Math.atan2(drive.g.position.x-q.x,drive.g.position.z-q.z);o.v=8;return true}}return false}
function ownerTick(J){const now=performance.now();
if(!owner){if(!drive||drive!==J.car)return;const o=car(drive.g.position.x,drive.g.position.z,drive.a,0,'sport');o.ai=false;if(!ownerSpawn(o)){sc.remove(o.g);return}cars.push(o);owner={c:o,at:now,stuck:0,cool:0};say('🚨 Właściciel cię goni! Zgub go i dojedź do mechanika!',4);return}
const O=owner,o=O.c,dt=Math.min(.05,(now-O.at)/1000);O.at=now;if(paused||o.wreck||drive===o)return;
const v=o.g.position,T=drive?drive.g.position:pos,dx=T.x-v.x,dz=T.z-v.z,d=Math.hypot(dx,dz)||1,want=d>(drive?3:9)?Math.min(23,9+d*.5):0,diff=Math.atan2(Math.sin(Math.atan2(dx,dz)-o.a),Math.cos(Math.atan2(dx,dz)-o.a));
o.v+=Math.max(-30*dt,Math.min(12*dt,want-o.v));o.a+=Math.max(-1.6*dt,Math.min(1.6*dt,diff))*Math.min(1,o.v/6);
const q={x:v.x+Math.sin(o.a)*o.v*dt,y:0,z:v.z+Math.cos(o.a)*o.v*dt};if(collide(q,1.4)){o.a+=2.5*dt;o.v*=Math.pow(.25,dt);O.stuck+=dt}else O.stuck=Math.max(0,O.stuck-dt);
v.x=q.x;v.z=q.z;o.g.rotation.y=o.a;if(drive&&(O.stuck>2||d>120)){ownerSpawn(o);O.stuck=0}
O.cool-=dt;if(drive&&d<3.8){v.x-=dx/d*(3.8-d);v.z-=dz/d*(3.8-d);if(o.v>6&&O.cool<=0){dent(drive,.3,-1,10);drive.v*=.7;o.v*=.4;shake=Math.max(shake,.7);O.cool=1.5}}}
function startJob(n){if(n==1){const x=66,z=84,m=person({...look(false),f:false,c:'#d62828',hat:'cap'}),p=Object.assign(m,{bx:x,z0:z,v:2,s:0,ox:0,oz:0,ph:0,tick:kordenWalk});p.g.position.set(70.1,.3,z);sc.add(p.g);peds.push(p);window.JOB={n,p};goal(x,z);sayL('Weź vana i znajdź młodego Kordena (GPS). Klamkę masz przy sobie.',6)}
else{const x=-124,z=66,c=car(x,z,0,0,'lambo');c.ai=false;c.locked=false;cars.push(c);window.JOB={n,car:c};goal(x,z);sayL('Ukradnij sportową furę (GPS) i zawieź ją do mechanika.',6)}}
function jobTick(){const S=window.SIT;if(S&&S.t>=1&&S.d>0&&!S.pc&&!S.lock&&!G.need&&!G.tour){S.pc=true;openPC()}const J=window.JOB;if(owner&&(!J||J.n!==2))ownerGone();if(!J)return;if(J.n==2&&J.got)ownerTick(J);
if(J.n==1){if(!J.armed&&!drive&&Math.hypot(pos.x-66,pos.z-84)<30){J.armed=true;equip('pistolet')}if(J.p.dead){window.JOB=null;done1=true;try{localStorage.vtJob1=1}catch(e){}money+=250;noGoal();save();MS.banner('ZADANIE WYKONANE<br><span style="color:#7dff9b">+$250</span>')}}
else if(!J.got&&drive===J.car){J.got=true;goal(GARAGES[0].x,GARAGES[0].z);sayL('Jedź do mechanika (GPS), wejdź w warsztat (F) i sprzedaj furę.',6)}}
window.sellCar=()=>{const c=drive;window.JOB=null;closePanel();money+=400;c.v=0;noGoal();leave();const i=myCars.indexOf(c);if(i>=0)myCars.splice(i,1);c.locked=true;save();MS.banner('FURA SPRZEDANA<br><span style="color:#7dff9b">+$400</span>')};
function tourTick(){const T_=G.tour,S=window.SIT;if(!T_){if(G.need&&S&&S.t>=1&&S.d>0){S.lock=true;const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:44;background:#000;opacity:0;transition:opacity 1s;pointer-events:none';const n=document.createElement('div');n.style.cssText='position:fixed;left:5%;right:5%;bottom:9%;z-index:45;text-align:center;color:#fff;font:700 24px Rubik,sans-serif;text-shadow:0 2px 8px #000';document.body.append(o,n);requestAnimationFrame(()=>o.style.opacity=1);G.tour={at:performance.now(),o,n}}return}
 const s=(performance.now()-T_.at)/1000;T_.o.style.opacity=s<1.4||s>14?1:0;if(s>1.2&&s<15){const a=(s-1.2)*.45,V=THREE.Vector3;const H_=T_.h??=Math.max(30,...solids.filter(q=>Math.hypot(q.x-flat.x,q.z-flat.z)<60).map(q=>Math.min(q.h??0,80)+12));G.camT={a:new V(flat.x+Math.sin(a)*42,H_,flat.z+Math.cos(a)*42),b:new V(flat.x,8,flat.z)}}
 const k=s<1.6?-1:s<3.7?0:s<8.1?1:s<11.2?2:-1,N=['To siedziba WIFI klanu.','Tu rządzą Adisz, Gott i Gucci Mnich.','Przyjeżdżaj tu po zadania. I nie tylko.'];if(k!==T_.k){T_.k=k;T_.n.textContent=k<0?'':N[k];if(k>=0)adisz(N[k])}
 if(s>=15){T_.o.remove();T_.n.remove();G.tour=G.camT=null;G.need=false;S.lock=false;complete()}}
function complete(){const again=!!MS.rep;MS.rep=null;MS.unlocked[2]=true;G.st=10;G.clan=true;if(!again)money+=800;unwear();MS.banner(again?'POWTÓRKA UKOŃCZONA':'MISSION COMPLETE<br><span style="color:#7dff9b">+$800</span><br><small style="font-size:22px;color:#4cf0ff">📶 Odblokowano: WIFI KLAN w Szklanym Mieście</small>');removeGang();if(!again)msgs_('WIFI KLAN: Mamy mieszkanie w bloku, wpadaj!');save()}
const msgs_=t=>{if(window.gottSms)window.gottSms(t)};
/* siedziba klanu w Szklanym Mieście */
const H1=3.6,BY=.3,FK=1.2;
function buildFlat(){const n0=solids.length,x=SLOT.x,z=SLOT.z,s=-1,Z=l=>z+s*l,X=u=>x+u,g=new THREE.Group(),b=new Bag(),n=new Bag(),C='#e2ddce',IN='#f3ead8';
sc.remove(SLOT.g);const si=solids.indexOf(SLOT.solid);if(si>=0)solids.splice(si,1);
const box=(c,u,y,l,w,h,d)=>b.box(c,X(u),y,Z(l),w,h,d),lamp=(c,u,y,l,w,h,d)=>n.box(c,X(u),y,Z(l),w,h,d),col=(u,l,w,d,h=8)=>solids.push({x:X(u),z:Z(l),w:w/2,d:d/2,h}),W=(c,u,l,w,d,h,y=0)=>wall(b,c,X(u),Z(l),w,d,h,y),F=(c,u,y,l,w,h,d)=>box(c,u,H1+y,l,w,h,d);
box('#b9bcc0',0,.15,0,30,.3,30);
/* ściany zewnętrzne */
W(C,0,-7,20.4,.4,7.2);W(C,-10,0,.4,14,7.2);W(C,10,0,.4,14,7.2);W(C,-8.2,7,3.6,.4,7.2);W(C,3,7,14.8,.4,7.2);box(C,-5.4,5.25,7,2.1,3.9,.4);
box('#8d929c',-5.4,3.35,7.8,3.2,.16,1.5);box('#c9ced6',-4.3,1.8,7.25,.14,3,.14);
/* klatka schodowa: schody w górę i półpiętro */
box('#8a8780',-7,BY+.01,0,5.8,.04,13.6);
for(let i=0;i<14;i++){const top=BY+(H1-BY)*(i+1)/14;box(i%2?'#a7a39a':'#bbb7ae',-8.3,(BY+top)/2,3.25-i*.5,3,top-BY,.5)}
box('#a7a39a',-6.9,H1-.12,-5.2,5.8,.24,3.5);box('#6d6a63',-5.4,(H1-.24)/2,-3.5,2.8,H1-.24,.2);
for(let i=0;i<=7;i++){const l=3.5-i,y=BY+(H1-BY)*i/7;box('#2b2f3a',-6.8,y+.55,l,.1,1.1,.1);box('#2b2f3a',-6.8,y+1.12,l-.5,.12,.1,1.1)}
box('#2b2f3a',-5.4,H1+1.05,-3.5,2.8,.1,.1);for(let u=-6.8;u<=-4;u+=.7)box('#2b2f3a',u,H1+.55,-3.5,.07,1.05,.07);
col(-6.8,0,.2,7);col(-5.4,-3.4,2.8,.2);
for(const[l,y]of[[4,4.6],[-5,6.7]]){lamp('#fff1c0',-7,y,l,1.4,.1,.5)}
for(let k=0;k<3;k++)box('#5a6272',-9.72,1.5,4.4+k*.7,.12,.6,.55);
/* ściana klatka-mieszkanie z drzwiami na półpiętrze */
W(C,-4,1.3,.4,11.4,7.2);W(C,-4,-6.7,.4,.6,7.2);box(C,-4,H1/2,-5.4,.4,H1,2);box(C,-4,H1+3.25,-5.4,.4,.7,2);
box('#e0b84a',-4.24,H1+2.3,-4.05,.05,.35,.5);
/* podłoga i sufit mieszkania */
F('#b98a5a',3,-.1,0,14,.2,13.8);F('#e8e2d2',0,3.7,0,20.3,.2,14.3);
for(let k=0;k<13;k++)F('#a87a4c',-3.5+k*1.05,.005,0,.05,.02,13.6);
/* ścianka biura */
W(IN,4,-3.9,.3,6.2,3.6,H1);W(IN,4,4.15,.3,5.7,3.6,H1);F(IN,4,3.15,.1,.3,.9,2.4);
/* salon: kanapa z poduchami, dywan, stolik ze szkłem, telewizor z konsolą, lampa i kwiat */
F('#14161c',-2.9,.16,3.2,1.6,.12,3.9);F('#2f5d86',-2.9,.45,3.2,1.5,.46,3.8);F('#264c70',-3.55,1.05,3.2,.36,1.1,3.8);
for(const l of[1.95,3.2,4.45]){F('#3f78a8',-2.75,.76,l,1.15,.2,1.2);F('#3f78a8',-3.3,1.22,l,.24,.66,1.16)}
for(const l of[1.32,5.08]){F('#264c70',-2.9,.82,l,1.55,.55,.28);F('#4a86b8',-2.9,1.13,l,1.58,.1,.34)}
for(const[l,c]of[[1.8,'#ffd23f'],[4.6,'#ff4f87']]){F(c,-3.02,1.13,l,.22,.52,.56);F('#ffffff',-2.9,1.13,l,.03,.1,.1)}col(-2.9,3.2,1.5,3.8);
F('#5b2c6f',-.2,.02,3.2,3.8,.03,4.3);F('#4cf0ff',-.2,.036,3.2,3.4,.01,3.9);F('#2a2d38',-.2,.042,3.2,3.2,.012,3.7);
F('#9fd8e8',-.4,.58,3.2,1.15,.05,1.85);F('#5a3a22',-.4,.3,3.2,.95,.05,1.6);for(const u of[-.9,.1])for(const l of[2.35,4.05])F('#c9ced6',u,.29,l,.07,.55,.07);
F('#f4ead2',-.5,.66,2.8,.45,.07,.45);F('#c1121f',-.5,.7,2.8,.3,.02,.3);F('#e63946',-.2,.69,3.7,.13,.16,.13);F('#111318',-.55,.63,3.55,.28,.05,.18);col(-.4,3.2,1.1,1.8);
F('#6b3f22',3.3,.46,3.3,.8,.7,3);F('#3a2214',3.3,.83,3.3,.86,.06,3.1);for(const l of[2.3,3.3,4.3]){F('#4a2c1a',2.89,.46,l,.03,.55,.9);F('#e0b84a',2.86,.55,l,.03,.04,.25)}for(const l of[1.9,4.7])F('#14161c',3.3,.05,l,.6,.1,.12);
F('#10131a',3.55,1.95,3.3,.1,1.6,2.8);lamp('#4cc9f0',3.49,H1+1.95,3.3,.02,1.45,2.65);lamp('#ffd23f',3.475,H1+2.25,2.6,.01,.4,.4);lamp('#3fae62',3.475,H1+1.5,3.3,.01,.45,2.65);
F('#f4f4f0',3.15,.93,2.4,.35,.14,.55);F('#111318',3.05,.89,3.9,.22,.06,.3);for(const l of[1.55,5.05]){F('#10131a',3.35,1.3,l,.35,.9,.3);lamp('#b45cff',3.16,H1+1.4,l,.02,.18,.18)}col(3.3,3.3,.8,3);
F('#14161c',-3.3,.05,6,.5,.1,.5);F('#c9ced6',-3.3,1.2,6,.07,2.3,.07);lamp('#ffe2a0',-3.3,H1+2.45,6,.6,.45,.6);
F('#8a3b2e',1.9,.35,6.1,.55,.7,.55);for(const[u,y,l,w]of[[1.9,1.05,6.1,.75],[1.75,1.5,6,.5],[2.05,1.75,6.2,.4]])F('#2f8f4e',u,y,l,w,.45,w);
/* kuchnia: szafki z uchwytami, płyta, zlew, okap, lodówka */
F('#e9edf2',.2,.7,-6.3,5,1.2,.9);F('#14161c',.2,.06,-6.25,5,.12,.8);F('#2a2d38',.2,1.35,-6.3,5.1,.1,1);
for(let u=-1.8;u<=2.3;u+=1){F('#cfd6de',u,.72,-5.84,.94,1.05,.03);F('#3a3f4a',u,1.12,-5.8,.4,.05,.05)}
F('#10131a',-.6,1.41,-6.3,1.1,.03,.7);for(const u of[-.9,-.3])b.cyl('#e63946',X(u),H1+1.43,Z(-6.3),.2,.02);b.cyl('#c9ced6',X(-.9),H1+1.56,Z(-6.3),.19,.24);
F('#9aa0aa',1.6,1.41,-6.3,.9,.04,.6);F('#3a3f4a',1.6,1.43,-6.3,.7,.02,.44);F('#c9ced6',1.6,1.65,-6.55,.08,.45,.08);F('#c9ced6',1.6,1.86,-6.42,.07,.07,.3);
F('#dfe6ee',3.2,1.45,-6.25,1,2.9,1.1);F('#9aa0aa',3.2,1.95,-5.69,.96,.03,.02);for(const y of[1.45,2.4])F('#3a3f4a',2.85,y,-5.65,.06,.6,.08);
for(let u=-1.9;u<=2;u+=1.3){F('#22a0a8',u,2.75,-6.55,1.24,.95,.5);F('#2bb6bf',u,2.75,-6.29,1.1,.82,.02);F('#f4f1e8',u+.4,2.45,-6.27,.06,.25,.04)}F('#c9ced6',-.6,2.18,-6.4,1.1,.14,.75);lamp('#fff6d8',.2,H1+2.24,-6.3,3.6,.03,.1);col(.7,-6.3,6,1.1);
/* stół z krzesłami, pizza i kubki */
F('#a8713f',.4,1.02,-2.6,2.3,.1,1.5);F('#6b4226',.4,.94,-2.6,2.1,.08,1.3);for(const u of[-.55,1.35])for(const l of[-3.15,-2.05])F('#5a3a22',u,.47,l,.14,.94,.14);
for(const u of[-1.2,2]){const e=u<0?-.32:.32;F('#7b4a2a',u,.62,-2.6,.75,.08,.75);F('#ffd23f',u,.71,-2.6,.66,.12,.66);for(const p of[-.3,.3]){for(const q of[-.3,.3])F('#3a2214',u+p,.3,-2.6+q,.08,.6,.08);F('#3a2214',u+e,1.15,-2.6+p,.08,1,.08)}for(const y of[1.25,1.62])F('#7b4a2a',u+e,y,-2.6,.09,.2,.72)}
F('#d9b27a',.4,1.1,-2.6,.75,.06,.75);F('#e0772f',.4,1.14,-2.6,.6,.03,.6);for(const[u,l]of[[.25,-2.75],[.55,-2.5],[.45,-2.8],[.25,-2.4]])F('#c1121f',u,1.165,l,.09,.01,.09);for(const u of[-.4,1.2])b.cyl('#4cf0ff',X(u),H1+1.19,Z(-2.3),.09,.22);col(.4,-2.6,2.2,1.4);
/* sypialnia: dwa łóżka z kołdrami i poduszkami, szafka nocna z lampką */
for(const[u,c,d]of[[5.3,'#6d2390','#8f3fc0'],[7.55,'#14538a','#1f74bd']]){F('#3a2214',u,.28,-5.15,1.7,.3,2.85);for(const p of[-.76,.76])for(const q of[-6.45,-3.85])F('#14161c',u+p,.08,q,.14,.16,.14);
F('#f4f1ea',u,.55,-5.15,1.6,.28,2.75);F(c,u,.73,-4.7,1.68,.14,1.9);for(const p of[-.83,.83])F(c,u+p,.56,-4.7,.05,.42,1.9);F('#f4f1ea',u,.82,-5.6,1.7,.08,.32);F(d,u,.81,-4.15,1.7,.04,.55);
for(const p of[-.38,.38]){F('#ffffff',u+p,.8,-6.15,.66,.2,.48);F('#e6e9f0',u+p,.91,-6.15,.5,.05,.34)}
F('#5a3a22',u,1.15,-6.62,1.8,1.4,.14);for(let k=-2;k<=2;k++)F('#7b4a2a',u+k*.34,1.25,-6.53,.28,1.05,.05);F('#e0b84a',u,1.88,-6.62,1.86,.07,.18);
F('#3a2214',u,.55,-3.7,1.74,.5,.1);col(u,-5.15,1.7,2.9)}
F('#5a3a22',6.42,.4,-6.35,.45,.8,.5);F('#e0b84a',6.42,.55,-6.08,.14,.05,.03);F('#c9ced6',6.42,.95,-6.35,.06,.3,.06);lamp('#ffe2a0',6.42,H1+1.2,-6.35,.32,.26,.32);
F('#2a6fdb',6.4,.02,-3.1,3.6,.03,.7);
/* biuro szefa: biurko gamingowe, fotel kubełkowy, sejf, regał, mapa */
F('#5b2c6f',7,.015,0,4.6,.03,6);F('#22232c',7,.033,0,4.2,.01,5.6);
F('#6b3f22',7.4,1.15,0,1.5,.1,3.6);F('#8a5a3b',7.4,1.21,0,1.42,.02,3.5);lamp('#4cf0ff',6.64,H1+1.14,0,.02,.04,3.6);for(const l of[-1.5,1.5]){F('#17181d',7.4,.56,l,1.3,1.1,.45);for(const y of[.35,.7,1])F('#c9ced6',6.73,y,l,.03,.03,.25)}F('#2a2d38',8.05,.7,0,.08,.8,2.5);
for(const l of[-.65,.65]){F('#10131a',7.1,1.25,l,.35,.06,.5);F('#10131a',7.05,1.45,l,.08,.4,.1);F('#10131a',7.05,1.85,l,.08,.7,1.15);lamp('#5ab8ff',7.1,H1+1.85,l,.02,.6,1.05);lamp('#e8f7ff',7.12,H1+2,l-.15,.01,.08,.6);lamp('#ffd23f',7.12,H1+1.7,l+.2,.01,.14,.3)}
F('#14161c',7.72,1.23,0,.7,.015,1.9);F('#17181d',7.75,1.25,0,.35,.05,1);for(let k=0;k<9;k++)lamp(['#ff4f87','#b45cff','#4cf0ff'][k%3],7.75,H1+1.285,-.4+k*.1,.25,.01,.06);F('#17181d',7.75,1.26,.8,.22,.08,.14);
F('#10131a',7.4,1.55,-1.55,.7,.7,.3);for(const y of[1.4,1.7])lamp('#4cf0ff',7.76,H1+y,-1.55,.02,.14,.14);F('#e63946',7.8,1.33,-.95,.14,.24,.14);
F('#1a1c24',8.6,.75,0,1,.18,1);F('#7b2cff',8.6,.86,0,.8,.06,.7);F('#1a1c24',9.08,1.55,0,.2,1.55,1);F('#7b2cff',8.96,1.55,0,.03,1.4,.18);F('#1a1c24',9.05,2.45,0,.22,.3,.6);lamp('#4cf0ff',8.93,H1+2.45,0,.02,.1,.3);
for(const l of[-.6,.6]){F('#7b2cff',8.65,1.1,l,.8,.1,.16);F('#17181d',8.8,.95,l,.1,.25,.1);F('#1a1c24',8.98,1.55,l*.8,.15,1.2,.14)}F('#9aa0aa',8.65,.4,0,.14,.6,.14);F('#17181d',8.65,.08,0,1,.1,.14);F('#17181d',8.65,.08,0,.14,.1,1);col(7.4,0,1.4,3.6);
/* studio: osobny pokój z wygłuszeniem */
W(IN,7.9,2.3,4.2,.2,3.6,H1);F(IN,4.95,3.15,2.3,1.8,.9,.2);F('#22232c',7,.02,4.5,5.6,.03,4.2);
for(let y=.45;y<3.2;y+=.55){for(let u=4.5,k=0;u<9.6;u+=.55,k++){const c=(k+Math.round(y*2))%2?'#5b2c6f':'#22232c';F(c,u,y,6.72,.5,.5,.12);if(u>6.1)F(c,u,y,2.46,.5,.5,.12)}for(let l=2.8,k=0;l<6.5;l+=.55,k++){const c=(k+Math.round(y*2))%2?'#22232c':'#5b2c6f';F(c,9.74,y,l,.12,.5,.5);F(c,4.2,y,l,.12,.5,.5)}}
b.cyl('#17181d',X(7.2),H1+.05,Z(4.8),.45,.08);b.cyl('#9aa0aa',X(7.2),H1+1.1,Z(4.8),.04,2.1);F('#10131a',7.2,2.2,4.75,.18,.34,.18);F('#c9ced6',7.2,2.45,4.75,.22,.18,.22);F('#2b2f3a',7.2,2.3,4.55,.55,.55,.04);
F('#3a2214',8.9,.55,4.6,.9,1.1,2);F('#10131a',8.9,1.16,4.6,.7,.1,1.4);for(let k=0;k<6;k++)lamp('#4cf0ff',8.65,H1+1.23,4.05+k*.22,.12,.02,.08);for(const l of[3.6,5.6]){F('#17181d',9.2,1.5,l,.4,.7,.45);lamp('#c9ced6',8.99,H1+1.5,l,.02,.25,.25)}col(8.9,4.6,.9,2);lamp('#ff3b3b',4.95,H1+3.05,2.16,.7,.2,.04);
F('#6d747f',9.2,.8,-5.8,1.2,1.6,1.2);F('#e0b84a',8.57,.9,-5.8,.06,.35,.35);col(9.2,-5.8,1.2,1.2);

F('#e8d9a8',9.74,2.2,-2.6,.06,1.6,2.6);for(const[y,l]of[[2.5,-3.2],[1.9,-2.2],[2.3,-1.8]])F('#c1121f',9.69,y,l,.04,.18,.18);

/* okna i lampy */
for(const u of[-1,2])lamp('#dff3ff',u,H1+2.1,6.76,1.8,1.5,.04);for(const l of[-3.5,3.5])lamp('#dff3ff',9.77,H1+2.1,l,.04,1.5,1.6);
for(const[u,l]of[[0,3],[0,-3],[7,0]])lamp('#fffbe8',u,H1+3.55,l,1.6,.08,1);
/* piętra bloku */
b.box('#cfc9ba',x,14.6,z,20.4,14.6,14.4);b.box('#6d6a63',x,22.15,z,21,.5,15);
for(let f=0;f<4;f++){const y=9.1+f*3.5;b.box('#d9896a',x,y-(f?1.75:1.62),z,20.6,.3,14.6);for(let k=-8;k<=8;k+=3.2)for(const e of[-1,1]){const lit=Math.round(k*3+f*2+e+40)%5==0,q=lit?n:b;q.box(lit?'#ffe2a0':'#4d6378',x+k,y,z+e*7.24,1.6,1.6,.06);b.box('#f4f1e8',x+k,y-.9,z+e*7.3,1.8,.14,.2)}}
b.mesh(litMat(),g);n.mesh(NEON,g);
const sign=(t,w,u,y,l,ry,bg,fg)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.31),new THREE.MeshBasicMaterial({map:paint(512,160,(c,W_,H_)=>{c.fillStyle=bg;c.fillRect(0,0,W_,H_);c.fillStyle=fg;c.font='900 84px Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W_/2,H_/2,W_-24)}).map}));p.position.set(X(u),y,Z(l));p.rotation.y=ry;g.add(p)};
sign('WIFI KLAN',6,2,5.4,7.25,Math.PI,'#10131a','#4cf0ff');sign('KLATKA A',1.8,-5.4,3.85,7.3,Math.PI,'#14213d','#ffffff');sign('WIFI KLAN',2.2,-4.22,H1+3.2,-5.4,-Math.PI/2,'#10131a','#4cf0ff');sign('BIURO SZEFA',2.2,3.82,H1+3.15,.1,-Math.PI/2,'#14213d','#ffd23f');
sign('STUDIO',1.6,7,H1+2.9,2.17,0,'#10131a','#ff5d8f');
/* drzwi mieszkania */
const dg=new THREE.Group(),db=new Bag();dg.position.set(X(-4),H1,Z(-4.4));db.box('#7a4a2b',0,1.45,s*-1,.18,2.9,2);db.box('#e0b84a',-.14,1.35,s*-1.7,.1,.14,.14);db.mesh(VC,dg);g.add(dg);
const solid={x:X(-4),z:Z(-5.4),w:.2,d:1,h:8};solids.push(solid);sc.add(g);
const eg=new THREE.Group(),eb=new Bag();eg.position.set(X(-6.4),0,Z(7));eb.box('#6b4226',1,1.8,0,1.98,3,.16);eb.box('#c9ced6',1,2.4,0,1.2,.9,.18);eb.box('#e0b84a',1.7,1.6,0,.14,.14,.34);eb.mesh(VC,eg);g.add(eg);const es={x:X(-5.4),z:Z(7),w:1,d:.2,h:8};solids.push(es);
g.scale.setScalar(FK);g.position.set(x*(1-FK),0,z*(1-FK));for(const q of solids.slice(n0)){q.x=x+(q.x-x)*FK;q.z=z+(q.z-z)*FK;q.w*=FK;q.d*=FK;q.h*=FK}
const WX=u=>x+u*FK,WZ=l=>z+s*l*FK;flat={x,z,s,Z:WZ,X:WX,e:{g:eg,solid:es,open:0,want:0},door:{x:WX(-5.4),z:WZ(7)},knock:{x:WX(-4.9),z:WZ(-5.4)},desk:{x:WX(7.6),z:WZ(0)},d:{g:dg,solid,open:0,want:0,busy:false}};
FLATG=(px,pz)=>{const u=(px-x)/FK,l=(pz-z)*s/FK;if(Math.abs(u)>15||Math.abs(l)>15)return null;if(Math.abs(u)>10||Math.abs(l)>7)return BY*FK;if(u>=-4||l<=-3.4)return H1*FK;if(u<-6.8&&l<3.5)return(BY+(H1-BY)*(3.5-l)/7)*FK;return BY*FK}}
const inFlat=v=>flat&&Math.abs(v.x-flat.x)<10*FK&&Math.abs(v.z-flat.z)<7*FK;
/* kamera zostaje w mieszkaniu: pod sufitem i między ścianami */
window.FLATCAM=()=>{if(!inFlat(pos))return;const h=(FLATG(pos.x,pos.z)||0)+pos.y+2.2,c=cam.position;let t=1;
for(const[p,v,lo,hi]of[[pos.x,c.x-pos.x,flat.x-9.5*FK,flat.x+9.5*FK],[h,c.y-h,0,(H1+3.6)*FK-.4],[pos.z,c.z-pos.z,flat.z-6.6*FK,flat.z+6.6*FK]])if(Math.abs(v)>1e-6)t=Math.min(t,Math.max(0,((v>0?hi:lo)-p)/v));
if(t<1){t=Math.max(t,.15);c.set(pos.x+(c.x-pos.x)*t,h+(c.y-h)*t,pos.z+(c.z-pos.z)*t);cam.lookAt(pos.x+Math.sin(dir)*3,h+Math.sin(pitch)*3,pos.z+Math.cos(dir)*3)}};
function flatDoor(open){const d=flat.d,i=solids.indexOf(d.solid);d.want=open?1:0;if(open&&i>=0)solids.splice(i,1);else if(!open&&i<0)solids.push(d.solid)}
function clanUp(){if(!flat)buildFlat();hide={x:flat.x,z:flat.z};
gucci=gucci||makeGucci();for(const[m,e]of[[MS.fr,-1.4],[gucci,1.4]]){if(m.gun)m.gun.visible=false;sc.add(m.g);m.seat=null;stand(m);m.g.visible=true;if(e<0){P(m).set(flat.X(1.6),H1*FK,flat.Z(.6));m.g.rotation.y=-Math.PI/2}else{P(m).set(flat.X(1.5),H1*FK,flat.Z(-1.6));m.g.rotation.y=-Math.PI/2}}MS.clanPos=[flat.door.x,flat.door.z]}
const CHAT=[[['g','Siema, Adisz! Witaj w siedzibie WIFI klanu.'],['me','Siema, Gucci. Zasięg jest?'],['g','Pełne kreski, ziomal.']],[['j','Yo, Adisz! Klan trzyma się mocno.'],['me','I tak ma być.'],['j','Jak coś się będzie działo, dam ci znać.']],[['g','Jeszcze raz dzięki, że mnie wyciągnęliście.'],['j','WIFI nie zostawia swoich.'],['me','Nigdy.']]];
const JOBS=[{n:'📦 Kurier',d:'Zawieź paczkę na drugi koniec miasta.',pay:150,pts:[[60,690],[0,-120]]},{n:'💰 Zbieranie długów',d:'Odbierz kasę z trzech miejsc.',pay:250,pts:[[-120,690],[120,450],[-60,60]]},{n:'⏱️ Szybki kurs',d:'Dojedź do Tomaszowa w 2 minuty.',pay:300,pts:[[-560,0]],time:120}];
let task=null,office=null;
function officeClose(){if(!office)return;office.remove();office=null;paused=false;lock()}
function officeOpen(){paused=true;free();for(const k in K)K[k]=false;trigger=drag=false;office=document.createElement('div');office.style.cssText='position:fixed;inset:0;z-index:40;background:#0b1020d9;display:grid;place-content:center;gap:10px;padding:16px;color:#fff;font:600 15px Rubik,sans-serif;text-align:center';
office.innerHTML='<div style="font:900 34px Impact,sans-serif;color:#ffd23f">BIURO SZEFA</div><div>Gucci Mnich: „'+(task?'Masz już robotę. Dokończ albo odpuść.':'Siema, szefie. Co bierzemy?')+'”</div>';
const add=(t,fn)=>{const q=document.createElement('button');q.type='button';q.innerHTML=t;q.style.cssText='min-width:min(420px,88vw);padding:12px 18px;border:0;border-radius:10px;font:700 15px Rubik,sans-serif;background:#ffd23f;color:#14213d;cursor:pointer;text-align:left';q.onclick=fn;office.appendChild(q)};
if(!task)for(const j of JOBS)add(j.n+' — $'+j.pay+'<br><small>'+j.d+'</small>',()=>{task={j,i:0,t:j.time||0};goal(...j.pts[0]);officeClose();sayL('Zadanie przyjęte. Zejdź na dół i jedź według GPS.',5)});else add('✖ Porzuć zadanie',()=>{task=null;noGoal();counter('');officeClose()});
add('Zamknij (X)',officeClose);document.body.appendChild(office)}
addEventListener('keydown',e=>{if(window.RAP&&e.code=='KeyF'&&!e.repeat){stopRap();e.preventDefault();e.stopImmediatePropagation();return}if(window.SIT&&e.code=='KeyF'&&!e.repeat){if(!window.SIT.lock)window.SIT.d=-1;e.preventDefault();e.stopImmediatePropagation();return}if(office&&(e.code=='KeyX'||e.code=='Escape')){e.preventDefault();e.stopImmediatePropagation();officeClose()}},true);
function taskTick(dt){if(!task)return;const j=task.j,p=j.pts[task.i];if(j.time&&(task.t-=dt)<=0){task=null;noGoal();counter('');sayL('Za wolno. Szef nie płaci.',4);return}
counter(j.n+' '+(task.i+1)+'/'+j.pts.length+(j.time?' · '+Math.ceil(task.t)+' s':''));
if(Math.hypot(pos.x-p[0],pos.z-p[1])<12){audio();sfx('click');if(++task.i>=j.pts.length){money+=j.pay;task=null;noGoal();counter('');save();MS.banner('ZADANIE WYKONANE<br><span style="color:#7dff9b">+$'+j.pay+'</span>')}else{goal(...j.pts[task.i]);sayL('Dobra, teraz następne miejsce (GPS).',3)}}}
const near_=(q,r)=>Math.hypot(pos.x-q.x,pos.z-q.z)<r;
G.use=()=>{if(G.st>=3&&G.st<9){if(G.st<4&&shopUse())return true;return houseUse()}if(!G.clan||G.st!=10||!flat||drive||office)return false;
const d=flat.d,in_=inFlat(pos)&&pos.x>flat.x-3.8*FK*FK;
if(near_(flat.door,2.6)){const e=flat.e,i=solids.indexOf(e.solid);e.want=e.want?0:1;if(e.want&&i>=0)solids.splice(i,1);else if(!e.want&&i<0)solids.push(e.solid);sfx('door');return true}
 if(!d.want&&near_(flat.knock,1.8)&&!in_){if(!G.need){flatDoor(true);sfx('door');return true}if(d.busy||MS.talking())return true;d.busy=true;for(const t of[0,300,600])setTimeout(()=>sfx('punch'),t);MS.talk([['g','Kto tam?','Who is it?','Кто там?'],['me','To ja, Adisz.','It’s me, Adisz.','Это я, Адиш.'],['g','Właź, szefie!','Come in, boss!','Заходи, шеф!']],()=>{d.busy=false;flatDoor(true);sfx('door')});return true}
if(!d.want&&in_&&near_({x:flat.X(-3.2),z:flat.Z(-5.4)},1.8)){flatDoor(true);sfx('door');return true}
if(!in_)return false;
if(near_({x:flat.X(7.2),z:flat.Z(4.2)},1.7)){window.RAP=true;MS.cut=true;speed=0;equip('fist');pos.x=flat.X(7.2);pos.z=flat.Z(4);PAPIER.currentTime=0;PAPIER.play().catch(()=>{});PAPIER.onended=()=>stopRap();return true}
 if(near_(flat.desk,2.6)){window.SIT={t:0,d:1,x:pos.x,z:pos.z,at:performance.now()};MS.cut=true;speed=0;equip('fist');return true}
if(near_(P(MS.fr),2.6)){if(!MS.talking()){faceTo(MS.fr,pos);MS.talk(CHAT[talkI++%CHAT.length].map(([w,t])=>[w,t,t,t]),()=>{})}return true}
return false};
function flatTick(dt){if(!flat)return;const d=flat.d;d.open+=(d.want-d.open)*Math.min(1,dt*6);d.g.rotation.y=d.open*1.7;const e=flat.e;e.open+=(e.want-e.open)*Math.min(1,dt*7);e.g.rotation.y=e.open*1.6;
if(d.want&&!inFlat(pos))flatDoor(false);
if(drive||MS.talking()||msgT>0||G.st!=10)return;const in_=inFlat(pos)&&pos.x>flat.x-3.8*FK;
if(window.RAP){say('F — skończ nagrywać',1)}else if(near_({x:flat.X(7.2),z:flat.Z(4.2)},1.7))say('F — nawijaj do mikrofonu',1);else if(window.SIT){say('F — wstań',1)}else if(near_(flat.door,2.6))say('F — otwórz / zamknij drzwi klatki',1);else if(!d.want&&!in_&&near_(flat.knock,1.8))say(G.need?'F — zapukaj':'F — wejdź',1);else if(in_&&near_(flat.desk,2.6))say('F — usiądź przy komputerze',1);else if(in_&&near_(P(MS.fr),2.6))say('F — pogadaj z Gottem',1)}
/* porażka i restart */
function reset(){unwear();removeGang();counter('');G.camT=null;MS.cut=false;MS.hush();noGoal();if(gucci){sc.remove(gucci.g);if(gucci.gun)gucci.gun.visible=false}if(MS.fr.gun)MS.fr.gun.visible=false;G.st=0;MS.fr.seat=null;G.meet()}
for(const n of['keydown','mousedown','pointerdown','touchstart'])addEventListener(n,e=>{if(window.LOCK&&!paused&&e.code!='Escape'){e.stopImmediatePropagation();e.preventDefault()}},true);
G.clear=()=>{window.LOCK=false;window.stopRap?.();if(G.tour){adiszStop();G.tour.o.remove();G.tour.n.remove();G.tour=null}G.need=false;window.SIT=null;document.getElementById('vq')?.remove();task=null;officeClose();unwear();removeGang();counter('');G.camT=null;MS.cut=false;MS.hush();noGoal();if(gucci){if(gucci.g.parent)gucci.g.parent.remove(gucci.g);gucci.seat=null;if(gucci.gun)gucci.gun.visible=false}if(MS.fr.gun)MS.fr.gun.visible=false;G.st=0;G.clan=false;G.near=false;G.wave=G.kills=0;MS.fr.seat=null;MS.second=null;MS.clanPos=null};
G.finish=()=>{G.clan=true};
G.replay=()=>{gottAtStop();talkStop()};
G.retry=again=>{reset();if(again){pos.set(stop.x-5,0,stop.z+(stop.z>0?2.5:-2.5));man.position.copy(pos);arm();equip('fist')}};
G.active=()=>G.st>=3&&G.st<9;
G.tick=dt=>{
if(!G.clan&&G.st==0&&MS.second)G.meet();
if(G.clan){if(G.st<10){G.st=10;clanUp()}if(G.st==10){flatTick(dt);taskTick(dt)}return}
if(G.st==1){const v=P(MS.fr);if(!drive&&!job&&dist(pos,v)<4)talkStop();else if(!drive)faceTo(MS.fr,pos);return}
if(G.st<3)return;
copT=9;heat=0;calm=0;
if((G.st>=3&&G.st<8||G.st>=8.6&&G.st<9)&&MS.van.wreck){MS.fail('Van zniszczony');return}
if(door_){door_.open+=(door_.want-door_.open)*Math.min(1,dt*5);door_.g.rotation.y=house.s*door_.open*1.7}
if(G.st>=3&&G.st<4){crew_(dt);if(!drive&&shopAt(pos)===shop&&!G.told){G.told=true;sayL('Podejdź do wieszaka z ubraniami (F).',5)}return}
if(G.st==4){crew_(dt);vestAsk(dt);if(drive&&dist(pos,camp)<24){G.st=5;noGoal();sayL('Wysiądź (F), podejdź do metalowych drzwi i zapukaj (F).',6)}return}
if(G.st>=5&&G.st<6){if(G.guards.some(p=>p.fight||p.killed)){MS.fail('Podstęp się wydał');return}if(G.st>=5.6){follow(MS.fr,dt,1.4)}else crew_(dt);
if(G.st==5.7){cutTick(dt);return}if(G.st!=5.7&&G.st!=5.8&&G.st!=5.5)sitGucci();
if(msgT<=0&&!drive){const c=chairPos();if(G.st==5&&Math.hypot(pos.x-house.door.x,pos.z-house.door.z-house.s*1.2)<3.2)say('F — zapukaj',1);if(G.st==5.6&&Math.hypot(pos.x-c.x,pos.z-c.z)<3)say('F — rozetnij więzy nożem',1)}return}
if(G.st==6){const all=crew_(dt);if(all&&drive===MS.van){G.st=6.5;drvT=0;goal(GATE.x,GATE.z);sayL('Jedźcie do Szklanego Miasta (GPS).',5)}return}
if(G.st==6.5){crew_(dt);if(drive===MS.van&&!job&&Math.abs(pos.x-120)<11&&pos.z>425&&pos.z<525)startAmbush();return}
if(G.st==6.8||G.st==8){if(drive===MS.van&&!job)holdVan(dt);const arrived=carsTick(dt);if(arrived&&!amb.stopped){amb.stopped=true;sayL('Wysiądź (F) i schowaj się za vanem!',5)}if(G.st==6.8&&G.cars.some(q=>q.drive?.out))G.st=8;if(G.st!=8)return;
if(!amb.out){if(!drive&&!job){amb.out=true;outOf(MS.fr);MS.fr.ai=null;equip('pistolet');sayL('Strzelaj! Gott cię kryje, Gucci nie ma broni i siedzi w vanie.',6)}}else gottFight(dt);
const alive=G.gang.filter(p=>!p.killed).length;counter('⚔️ Gang: '+G.kills+' / 12');if(arrived&&!alive&&amb.out){counter('');talkWin()}return}
if(G.st==8.5)return;
if(G.st==8.6){const all=crew_(dt);if(all&&drive===MS.van){G.st=8.7;goal(-30,661);sayL('Jedźcie dalej aż pod klub (GPS).',5)}return}
if(G.st==8.7){crew_(dt);if(drive===MS.van&&!job&&Math.hypot(pos.x+30,pos.z-661)<36){G.st=8.8;noGoal();drive.v=0}return}
if(G.st==9&&drive===MS.van){drive.v=0}
 if(G.st==8.8){if(drive===MS.van){drive.v=0;talkClan()}return}};
G.cam=()=>{if(window.LOCK){MS.cut=true;speed=0;punch=0;jy=vy=crouch=0;trigger=drag=false;for(const k in K)K[k]=false;if(weapon!='fist')equip('fist')}jobTick();tourTick();if(window.RAP&&flat){const q=performance.now()/1000;face=dir=flat.s>0?0:Math.PI;man.rotation.y=face;man.position.set(pos.x,FLATG(pos.x,pos.z)+Math.abs(Math.sin(q*5))*.05,pos.z);arms[1].sh.rotation.x=-1;arms[1].el.rotation.x=-1.9;arms[0].sh.rotation.x=-.6+Math.sin(q*5)*.4;arms[0].el.rotation.x=-.9;head.rotation.y=Math.sin(q*2.5)*.15}
const S=window.SIT;if(S&&flat){const now=performance.now();S.t=Math.max(0,Math.min(1,S.t+S.d*Math.min(.05,(now-S.at)/1000)/.9));S.at=now;const u=S.t*S.t*(3-2*S.t),cx=flat.X(8.6),cz=flat.Z(0);pos.x=S.x+(cx-S.x)*u;pos.z=S.z+(cz-S.z)*u;face=dir=-Math.PI/2;man.rotation.y=face;sitPose(u);man.position.set(pos.x,FLATG(pos.x,pos.z)-.15*u,pos.z);if(S.d<0&&S.t==0){window.SIT=null;MS.cut=false;rest()}}
let R_=inside(house,pos)?house:inside(cellar,pos)?cellar:null,lift=0;if(inFlat(pos)){const u=pos.x-flat.x;R_=u<-4*FK?{x:flat.x-7*FK,z:flat.z,hw:3*FK,hd:7*FK}:u<4*FK?{x:flat.x,z:flat.z,hw:4*FK,hd:7*FK}:{x:flat.x+7*FK,z:flat.z,hw:3*FK,hd:7*FK};lift=FLATG(pos.x,pos.z)}
if(R_&&!drive&&!fp&&!G.camT){const w=cam.position;let t=1;for(const[p,v,c,h]of[[pos.x,w.x-pos.x,R_.x,R_.hw-.45],[pos.z,w.z-pos.z,R_.z,R_.hd-.45]])if(Math.abs(v)>1e-6)t=Math.min(t,Math.max(0,(c+(v>0?h:-h)-p)/v));w.x=pos.x+(w.x-pos.x)*t;w.z=pos.z+(w.z-pos.z)*t;w.y=Math.min(lift+3.4,Math.max(w.y,lift?lift+2.6:0));if(flat&&R_!==house&&R_!==cellar&&inFlat(pos)&&weapon=='fist')cam.lookAt(pos.x,lift+2.1,pos.z)}
window.CAMT=!!G.camT;if(G.camT){cam.position.copy(G.camT.a);cam.lookAt(G.camT.b);man.visible=body.visible=true;fpLegs.visible=vm.visible=false}
if(MS.bandana&&drive){let b=meHead.getObjectByName('band');if(!b){b=bandana(meHead,.16+.66*2.47,-.35,.3,.66);b.position.x=.55;b.name='band'}}else{const b=meHead.getObjectByName('band');if(b)meHead.remove(b)}};
return G})();

