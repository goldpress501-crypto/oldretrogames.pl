const NPCG={s:prep(new THREE.SphereGeometry(1,10,7)),m:prep(new THREE.SphereGeometry(1,8,5)),t:{},h:{},l:{}};
NPCG.r=(()=>{const g=new THREE.SphereGeometry(1,12,8),p=g.attributes.position,q=v=>Math.sign(v)*Math.pow(Math.abs(v),.55);for(let i=0;i<p.count;i++)p.setXYZ(i,q(p.getX(i)),q(p.getY(i)),q(p.getZ(i)));g.computeVertexNormals();return prep(g)})();
const hairQ=new THREE.Quaternion(),hairE=new THREE.Euler(),hairV=new V3();
function addNpc(b,[k,c,x,y,z,a,h,d,e]){if(k=='W'){hairE.setFromQuaternion(hairQ.setFromUnitVectors(hairV.set(0,1,0),new V3(d*.45,-.9,e*.45).normalize()));b.add(GEO.blade,c,x+d*h*.3,y-h*.35,z+e*h*.3,a,h,a,hairE.x,hairE.y,hairE.z)}else if(k=='E')b.add(Math.max(a,h,d)>.1?NPCG.s:NPCG.m,c,x,y,z,a,h,d);else if(k=='Q')b.add(NPCG.m,c,x,y,z,a,h,d,d==null?0:e,0,arguments[1][9]||0);else if(k=='R')b.add(NPCG.r,c,x,y,z,a,h,d);else if(k=='B')b.add(GEO.box,c,x,y,z,a,h,d,0,0,e);else if(k=='H')b.add(NPCG.h.g??=prep(new THREE.SphereGeometry(1,14,6,0,Math.PI*2,0,Math.PI/2)),c,x,y,z,a,h,d,e);else if(k=='L'){const g=NPCG.l[a]??=prep(new THREE.LatheGeometry(a.map(p=>new THREE.Vector2(p[0],p[1])),12));b.add(g,c,x,y,z,h,1,d)}else{const r=(a/h).toFixed(2);b.add(NPCG.t[r]??=prep(new THREE.CylinderGeometry(+r,1,1,10)),c,x,y,z,h,d,h*e)}}
function person(o){const M=npcParts(o),g=new THREE.Group(),
part=(list,par)=>{const b=new Bag();for(const q of list)addNpc(b,q);b.mesh(VC2,par)};part(M.body,g);
const legs=[-1,1].map(s=>{const l=new THREE.Group();l.position.set(s*M.x,1.15,0);g.add(l);part(M.leg,l);return l}),arms=[-1,1].map((s,i)=>{const a=new THREE.Group();a.position.set(s*M.ax,2.08,0);a.rotation.z=s*.12;g.add(a);part(M.arms[i],a);return a});return{g,legs,arms}}
/* przechodnie chodzą po chodnikach wokół kwartałów i po plaży */
const peds=[],SIDE=19.9;
/* dzieli nogę w kolanie, żeby dało się ją zgiąć */
function kneeify(m){for(const l of m.legs){const old=l.userData.knee;if(old&&old.children.length)continue;const k=old||new THREE.Group();k.position.y=-.55;for(const o of[...l.children]){if(!o.isMesh||o.geometry.index)continue;const A=o.geometry.attributes,P_=A.position,up=[],lo=[];for(let i=0;i+2<P_.count;i+=3)((P_.getY(i)+P_.getY(i+1)+P_.getY(i+2))/3+o.position.y<-.57?lo:up).push(i,i+1,i+2);
const part=ix=>{const g=new THREE.BufferGeometry();for(const n in A){const a=A[n],z=a.itemSize,d=new a.array.constructor(ix.length*z);ix.forEach((v,j)=>{for(let c=0;c<z;c++)d[j*z+c]=a.array[v*z+c]});g.setAttribute(n,new THREE.BufferAttribute(d,z,a.normalized))}return g};
const low=new THREE.Mesh(part(lo),o.material);low.geometry.translate(0,o.position.y+.55,0);low.castShadow=o.castShadow;o.geometry=part(up);k.add(low)}l.add(k);l.userData.knee=k}}
/* płynne przyklęknięcie: jedna stopa z przodu, drugie kolano na ziemi, tułów lekko pochylony */
function kneel(m,on,dt){let u=m.kn||0;u+=((on?1:0)-u)*Math.min(1,dt*8);if(!on&&u<.01)u=0;if(!u&&!m.kn)return;m.kn=u;kneeify(m);const e=u*u*(3-2*u);
[[-1.5,1.6],[-.12,1.72]].forEach(([h,b],i)=>{const l=m.legs[i];if(on)l.rotation.x+=(h-l.rotation.x)*e;else l.rotation.x=h*e;l.userData.knee.rotation.x=b*e});
const g=m.g,base=m.ky!=null&&Math.abs(g.position.y-m.ky)<1e-6?m.kb:g.position.y;m.kb=base;g.position.y=m.ky=base-.55*e*g.scale.y;if(!u)m.ky=null}
function ped(o,p){const m=person(o);m.f=o.f;m.g.scale.setScalar(R(.92,1.05)*(o.f?.97:1));sc.add(m.g);Object.assign(m,p,{ph:R(0,6),ox:0,oz:0});peds.push(m);return m}
for(let i=-5;i<5;i++)for(let j=-5;j<5;j++){const n=Math.hypot(i,j)<3?2:1;for(let k=0;k<n;k++)ped(look(false),{cx:i*60+30,cz:j*60+30,s:R(0,8*SIDE),v:R(2,3.4)*(Math.random()<.5?1:-1)})}
/* 30 wędrowców o różnych strojach: chodzą po chodnikach całego miasta i przechodzą przez ulice */
const roadNode=i=>(Math.floor(i/2))*60+(i&1?49.9:10.1);
{const G_=(c,c2,more)=>({c,c2,...more}),W=[
G_('#111318','#e63946',{f:false,top:'tee',v:2,style:'short',hat:'cap',bottom:'pants'}),G_('#f4f4f4','#14213d',{f:false,jacket:'#5a3a22',chain:1,style:'locks',bottom:'jeans'}),G_('#ffd23f','#111318',{f:true,top:'tee',v:2,style:'pony',bottom:'jeans'}),G_('#2f8f4e','#f4f4f4',{f:false,fat:1,top:'tee',v:0,style:'bald',beard:'#2a1a10',bottom:'shorts'}),G_('#b45cff','#14161c',{f:true,top:'dress',style:'afro',hat:null}),
G_('#e63946','#ffffff',{f:false,top:'tee',v:0,style:'mohawk',glasses:true}),G_('#14213d','#ffd23f',{f:false,top:'suit',style:'short',glasses:true,hat:null}),G_('#22a0a8','#f4f4f4',{f:true,top:'tank',style:'long',bottom:'shorts',hat:'sun'}),G_('#8a5a3b','#2a1c14',{f:false,top:'hawaii',hat:'cowboy',beard:'#6b4226',bottom:'jeans'}),G_('#ff4f87','#4cf0ff',{f:true,top:'tee',v:1,style:'bun',bottom:'skirt',bag:'pack'}),
G_('#3a3f4a','#e0772f',{f:false,jacket:'#2f4f2f',hat:'beanie',style:'long',bottom:'pants'}),G_('#4cf0ff','#6d2390',{f:false,top:'tank',style:'afro',bottom:'shorts',chain:1}),G_('#6d2390','#ffd23f',{f:true,jacket:'#14161c',style:'short',glasses:true,bottom:'jeans'}),G_('#e0772f','#14213d',{f:false,fat:1,top:'tee',v:3,hat:'cap',bottom:'jeans'}),G_('#c1121f','#111318',{f:true,top:'suit',style:'long',bottom:'skirt'})];
for(let k=0,N=matchMedia('(pointer:coarse)').matches?14:30;k<N;k++){const o={...look(false),...W[k%W.length]};if(k>=W.length){[o.c,o.c2]=[o.c2,o.c];if(o.jacket)o.jacket=pick(CLOTH);o.hair=pick(HAIRS)}o.skin=SKINS[k%SKINS.length];
const gx=(k*7)%12-6,gz=(k*5+(k/12|0)*3)%12-6,x=roadNode(gx),z=roadNode(gz);ped(o,{roam:{x:gx,z:gz,nx:gx,nz:gz,px:x,pz:z},bx:x,z0:z,v:R(2,3.4),s:0})}}
for(let i=0;i<46;i++){const x=R(336,380),z=R(-270,270),t=i%3;const m=ped(look(true),t?{bx:x,z0:z,v:t==1?R(1.6,2.6):0,s:R(0,30)}:{bx:x,z0:z,v:0,s:0,lie:true});if(t==2)m.g.rotation.y=R(-.5,.5)+Math.PI/2;if(!t){m.g.rotation.set(-Math.PI/2,0,0);for(const a of m.arms)a.rotation.z*=3}}
function walkPeds(dt){const car=drive&&Math.abs(drive.v)>4;for(let i=peds.length-1;i>=0;i--)if(peds[i].gone){sc.remove(peds[i].g);peds.splice(i,1)}
for(const p of peds){const far=Math.hypot((p.cx??p.bx)-pos.x,(p.cz??p.z0)-pos.z)>(lowM()?32:[70,100,170][+$('q').value]);p.g.visible=!far;if(far)continue;
if(p.down>0){woundTick(p,dt);continue}
if(p.tick){p.tick(p,dt);continue}
if((MS.cut||window.LOCK||(!drive&&MS.talking()))&&!p.cop){p.legs&&p.legs.forEach(l=>l.rotation.x=0);continue}
if(p.cop){copTick(p,dt);continue}
if(fearTick(p,dt))continue;
p.scare=Math.max(0,(p.scare||0)-dt);const hurry=p.scare>0?3:1;
let x,z,face=null,moving=p.v!=0;
if(p.sit){p.g.position.set(p.bx,0,p.z0);p.g.rotation.set(0,p.ry,0);p.legs.forEach(l=>l.rotation.x=-1.5);p.arms.forEach(a=>a.rotation.x=-.5);continue}
if(p.walk){const[a,c,wz]=p.walk,L=c-a;if(moving)p.s=(p.s+Math.abs(p.v)*dt)%(2*L);x=a+(p.s<L?p.s:2*L-p.s);z=wz;face=p.s<L?Math.PI/2:-Math.PI/2;p.bx=x;p.z0=z}
else if(p.roam){const r=p.roam;let tx_=roadNode(r.nx),tz_=roadNode(r.nz),dx=tx_-r.px,dz=tz_-r.pz,d=Math.hypot(dx,dz);
if(d<.3){const opt=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[r.nx+a,r.nz+b]).filter(([a,b])=>a>=-10&&a<=9&&b>=-10&&b<=9&&!(a==r.x&&b==r.z));const n=pick(opt);r.x=r.nx;r.z=r.nz;[r.nx,r.nz]=n}
else{moving=!(!drive&&Math.hypot(r.px-pos.x,r.pz-pos.z)<1.4);if(moving){const step=Math.min(d,p.v*hurry*dt);r.px+=dx/d*step;r.pz+=dz/d*step}face=Math.atan2(dx,dz)}x=r.px;z=r.pz;p.bx=x;p.z0=z}
else if(p.cx!=null){const stop=!drive&&Math.hypot(p.g.position.x-pos.x,p.g.position.z-pos.z)<1.4;if(stop)moving=false;else p.s=(p.s+p.v*hurry*dt+8*SIDE)%(8*SIDE);const e=p.s/(2*SIDE)|0,t=p.s%(2*SIDE)-SIDE;
[x,z]=[[t,-SIDE],[SIDE,t],[-t,SIDE],[-SIDE,-t]][e];x+=p.cx;z+=p.cz;face=[Math.PI/2,0,-Math.PI/2,Math.PI][e]+(p.v<0?Math.PI:0)}
else if(p.lie){p.g.position.set(p.bx,.35,p.z0+1.4);continue}
else{if(moving){p.s+=p.v*dt;const q=p.s%60;z=p.z0+(q<30?q:60-q)-15;face=q<30?0:Math.PI}else z=p.z0;x=p.bx}
/* odskok przed pędzącym autem */
let tx=0,tz=0;if(p.ret){p.ret=false;p.ox=p.g.position.x-x;p.oz=p.g.position.z-z}const far2=Math.hypot(p.ox,p.oz)>3,rt=Math.min(1,dt*(far2?.35:8));if(far2)moving=true;
p.ox+=(tx-p.ox)*rt;p.oz+=(tz-p.oz)*rt;
p.g.position.set(x+p.ox,p.cx!=null?.3:p.roam?(Math.abs(x-Math.round(x/60)*60)<9||Math.abs(z-Math.round(z/60)*60)<9?.12:.3):p.walk?.12:0,z+p.oz);if(face!=null)p.g.rotation.y=face;p.ph+=dt*(moving?Math.abs(p.v)*2.4*hurry:1.2);const sw=moving?Math.sin(p.ph)*.55:0;
p.legs[0].rotation.x=sw;p.legs[1].rotation.x=-sw;p.arms[0].rotation.x=-sw*.8;p.arms[1].rotation.x=sw*.8+(moving?0:Math.sin(p.ph)*.05);
/* zginane kolana z bliska */
if(!lowM()&&(p.legs[0].userData.knee||Math.hypot(x-pos.x,z-pos.z)<35)){kneeify(p);p.legs.forEach((l,i)=>l.userData.knee.rotation.x=moving?.08+Math.pow(Math.max(0,(i?1:-1)*Math.cos(p.ph)),1.4)*1.1:0)}}}
/* ---------- bronie: dane, modele i dłonie ---------- */
const GUNS={
noz:{n:'Nóż',d:'Cichy i tani. Leży na ladzie.',price:100,melee:true,dmg:5,rate:.45},
pistolet:{n:'Pistolet 9 mm',d:'Celny i lekki. Dobry na start.',price:400,dmg:9,rate:.19,mag:12,pack:36,ap:50,spread:.011,rec:.022,pel:1,reload:1.25,snd:[1,.20,3600]},
magnum:{n:'Magnum .50',d:'Potężny huk i mocne kopnięcie.',price:700,dmg:22,rate:.5,mag:7,pack:21,ap:70,spread:.006,rec:.075,pel:1,reload:1.6,snd:[1.45,.34,2600]},
smg:{n:'Pistolet maszynowy',d:'Seria za serią. Trzymaj lewy przycisk.',price:900,dmg:6,rate:.075,mag:30,pack:90,ap:90,spread:.028,rec:.011,pel:1,auto:true,reload:1.7,snd:[.75,.13,4200]},
strzelba:{n:'Strzelba',d:'Dziewięć śrucin naraz. Z bliska niszczy auta.',price:1100,dmg:4,rate:.85,mag:6,pack:18,ap:70,spread:.055,rec:.095,pel:9,two:true,reload:2.1,snd:[1.6,.42,2000]},
karabin:{n:'Karabin',d:'Mocny, celny i automatyczny.',price:1600,dmg:11,rate:.11,mag:30,pack:90,ap:110,spread:.013,rec:.019,pel:1,auto:true,two:true,reload:2,snd:[1.15,.24,3000]}};
const ORDER=['noz','pistolet','magnum','smg','strzelba','karabin'];
const GM=new THREE.MeshPhongMaterial({vertexColors:true,shininess:55,specular:0x555555});
const UP=new V3(0,1,0),tq=new THREE.Quaternion(),tq2=new THREE.Quaternion(),te=new THREE.Euler();
/* walec z kulkami między dwoma punktami: z tego zrobione są palce */
function seg(b,c,a,e,r){const d=new V3(e[0]-a[0],e[1]-a[1],e[2]-a[2]),l=d.length();tq.setFromUnitVectors(UP,d.normalize());te.setFromQuaternion(tq);
b.add(GEO.cyl,c,(a[0]+e[0])/2,(a[1]+e[1])/2,(a[2]+e[2])/2,r,l,r,te.x,te.y,te.z);b.ball(c,a[0],a[1],a[2],r);b.ball(c,e[0],e[1],e[2],r)}
const flashTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.3,'#ffe27a');g.addColorStop(.65,'#ff8a1faa');g.addColorStop(1,'#ff550000');x.fillStyle=g;x.beginPath();for(let i=0;i<14;i++){const r=i%2?13:31,a=i*Math.PI/7;x.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}x.fill();return new THREE.CanvasTexture(c)})();
const flashM=new THREE.MeshBasicMaterial({map:flashTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
/* układ broni: środek chwytu w (0,0,0), lufa w stronę +z, góra +y */
function gunParts(id){const b=new Bag(),s='#2c313c',s2='#4a5160',dk='#14161c',wood='#8a5530';
const bx_=(c,x,y,z,w,h,d,rx=0)=>b.add(GEO.box,c,x,y,z,w,h,d,rx,0,0),tube_=(c,y,z,r,l)=>b.add(GEO.cyl,c,0,y,z,r,l,r,Math.PI/2,0,0);
const guard=()=>{bx_(dk,0,-.012,.075,.014,.012,.09);bx_(dk,0,.012,.12,.014,.05,.012);bx_(s2,0,.012,.062,.012,.045,.012,-.3)};
let muz=.3,sight=.115,fore=null;
if(id=='noz'){bx_(dk,0,-.065,0,.04,.17,.055);for(let i=0;i<4;i++)bx_(wood,0,-.125+i*.04,0,.046,.022,.06);bx_('#c9a54a',0,.028,0,.05,.022,.12);bx_('#dfe5ee',0,.19,.004,.014,.3,.062);bx_('#ffffff',0,.19,.037,.006,.3,.008);b.add(GEO.cone,'#dfe5ee',0,.375,.004,.008,.075,.031);muz=0}
else{bx_(dk,0,-.065,-.015,.034,.19,.075,.22);bx_(s2,0,-.065,-.015,.038,.13,.045,.22);guard()}
if(id=='pistolet'){bx_(s,0,.035,.06,.058,.035,.27);bx_(s2,0,.08,.07,.064,.06,.34);for(let i=0;i<5;i++)bx_(dk,0,.08,-.075+i*.018,.067,.05,.008);bx_(dk,0,.118,.23,.012,.018,.018);bx_('#8d96a8',0,.111,.06,.03,.004,.3);for(const e of[-1,1]){bx_('#0b0c10',e*.031,.058,.07,.004,.006,.34);for(let i=0;i<4;i++)bx_(dk,e*.033,.085,.19+i*.014,.004,.045,.006);bx_('#a9b2c3',e*.031,.035,.01,.006,.012,.045);for(let i=0;i<5;i++)bx_('#05060a',e*.019,-.11+i*.022,-.03+i*.005,.004,.008,.05,.22)}
bx_('#0b0c10',-.033,.092,.04,.004,.03,.08);bx_(dk,0,.075,-.11,.022,.045,.022,-.4);bx_(s2,0,.008,.17,.048,.016,.1);tube_('#05060a',.08,.257,.01,.004);bx_('#3a4150',0,-.265,-.06,.046,.02,.1,.22);for(const e of[-1,1])bx_(dk,e*.018,.118,-.085,.012,.018,.022);tube_(dk,.08,.245,.018,.02);bx_(dk,0,-.17,-.04,.064,.02,.09,.22);muz=.27;sight=.122}
if(id=='magnum'){bx_('#c3c9d4',0,.04,.04,.064,.055,.22);bx_('#e3e7ee',0,.095,.14,.066,.07,.46);for(let i=0;i<5;i++)bx_(s,0,.134,.04+i*.06,.02,.012,.028);bx_('#c9a54a',0,.095,.02,.07,.02,.14);bx_(dk,0,.148,.355,.012,.026,.022);for(const e of[-1,1])bx_(dk,e*.02,.142,-.07,.012,.022,.025);tube_(dk,.095,.375,.022,.012);bx_(wood,0,-.075,-.018,.066,.15,.066,.22);muz=.4;sight=.15}
if(id=='smg'){bx_(s,0,.075,.07,.085,.1,.36);bx_(s2,0,.13,.07,.04,.018,.3);tube_(dk,.08,.31,.03,.14);tube_(s2,.08,.385,.036,.03);bx_(dk,0,-.19,-.045,.048,.14,.062,.22);bx_(dk,0,.16,-.08,.05,.045,.02);bx_(dk,0,.16,.22,.012,.045,.015);bx_(dk,0,.02,.2,.05,.08,.06);bx_(dk,0,.09,-.19,.02,.02,.18);bx_(dk,0,.05,-.28,.04,.12,.02);muz=.41;sight=.172;fore=[.01,.2]}
if(id=='strzelba'){bx_(s,0,.075,.06,.075,.1,.26);tube_(s2,.11,.46,.027,.58);tube_(dk,.055,.41,.025,.46);bx_(wood,0,.052,.42,.08,.075,.2);for(let i=0;i<5;i++)bx_('#6b3d20',0,.052,.35+i*.035,.085,.078,.012);bx_(wood,0,.035,-.17,.065,.1,.22,-.2);bx_(wood,0,-.005,-.32,.07,.15,.14,-.2);bx_(dk,0,-.022,-.392,.074,.16,.02,-.2);bx_('#c9a54a',0,.14,.74,.012,.012,.012);bx_('#e63946',.04,.08,.06,.006,.04,.08);muz=.76;sight=.14;fore=[.02,.3]}
if(id=='karabin'){bx_(s,0,.072,.08,.072,.095,.38);bx_(s2,0,.122,.06,.05,.02,.3);bx_(wood,0,.068,.36,.076,.078,.2);bx_(wood,0,.128,.34,.05,.03,.16);tube_(s2,.085,.56,.018,.22);tube_(dk,.085,.69,.028,.05);bx_(dk,0,.13,.6,.014,.075,.022);bx_(dk,0,.145,.2,.04,.028,.022);
bx_(dk,0,-.035,.155,.052,.11,.075,-.22);bx_(dk,0,-.13,.19,.052,.11,.072,-.5);bx_(s2,0,-.14,.19,.056,.02,.07,-.5);bx_(wood,0,.045,-.19,.062,.085,.2,-.14);bx_(wood,0,.018,-.32,.066,.14,.12,-.14);bx_(dk,0,.004,-.385,.07,.15,.018,-.14);muz=.73;sight=.168;fore=[.025,.33]}
return{bag:b,muz,sight,fore}}
function rightHand(skin){const b=new Bag(),r=.022,z=y=>y*.22;
b.add(GEO.ball,skin,-.043,-.045,-.035,.03,.078,.052,.22,0,0);b.ball(skin,-.02,-.02,-.068,.034);
for(const y of[-.038,-.08,-.12]){seg(b,skin,[-.048,y,-.015+z(y)],[-.042,y,.048+z(y)],r);seg(b,skin,[-.042,y,.048+z(y)],[.034,y-.004,.05+z(y)],r*.9)}
seg(b,skin,[-.056,.002,-.035],[-.056,.018,.05],r*.95);seg(b,skin,[-.056,.018,.05],[-.034,.012,.082],r*.85);
seg(b,skin,[-.022,0,-.065],[.038,.022,-.04],r*1.15);seg(b,skin,[.038,.022,-.04],[.045,.032,.035],r);
seg(b,skin,[-.035,-.05,-.055],[-.045,-.075,-.115],.043);return b}
function leftHand(skin,fore){const b=new Bag(),r=.022;
if(!fore){b.add(GEO.ball,skin,.07,-.072,-.012,.028,.068,.052,.22,0,0);const Z=y=>y*.22;for(const y of[-.058,-.097,-.134]){seg(b,skin,[.074,y,.01+Z(y)],[.05,y,.098+Z(y)],r*.95);seg(b,skin,[.05,y,.098+Z(y)],[-.036,y+.003,.1+Z(y)],r*.85)}seg(b,skin,[.064,-.022,-.04],[.067,-.004,.075],r);seg(b,skin,[.072,-.085,-.038],[.105,-.11,-.09],.042);return{b,wrist:new V3(.105,-.11,-.09)}}
const[y,z]=fore;b.add(GEO.ball,skin,.012,y-.04,z,.055,.03,.075);for(const d of[-.05,-.008,.034]){seg(b,skin,[.02,y-.045,z+d],[-.055,y-.02,z+d],r);seg(b,skin,[-.055,y-.02,z+d],[-.058,y+.035,z+d],r*.9)}
seg(b,skin,[.04,y-.03,z-.03],[.06,y+.035,z+.02],r*1.05);seg(b,skin,[.02,y-.05,z-.04],[.075,y-.09,z-.09],.043);return{b,wrist:new V3(.075,y-.09,z-.09)}}
/* komplet: broń + obie dłonie + błysk */
function makeRig(id,skinC='#d99a6c'){const g=new THREE.Group(),p=gunParts(id);p.bag.mesh(GM,g);
const r=new THREE.Group();rightHand(skinC).mesh(VC,r);g.add(r);const lh=leftHand(skinC,p.fore),l=new THREE.Group();if(!GUNS[id].melee){lh.b.mesh(VC,l);g.add(l)}
const flash=new THREE.Group();flash.position.set(0,id=='magnum'?.095:.085,p.muz);for(const[rx,ry]of[[0,0],[0,Math.PI/2],[Math.PI/2,0]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(.24,.24),flashM);q.rotation.set(rx,ry,0);if(rx||ry)q.position.z=.09;flash.add(q)}flash.visible=false;g.add(flash);
const long=id=='smg'||id=='karabin',shell=id=='strzelba',mg=new THREE.Mesh(new THREE.BoxGeometry(shell?.035:.042,shell?.035:long?.2:.14,shell?.09:.065),new THREE.MeshPhongMaterial({color:shell?0xc0392b:0x3a4150,shininess:80}));const home=new V3(0,shell?-.02:long?-.11:-.12,shell?.2:long?.15:-.025);mg.position.copy(home);mg.visible=!GUNS[id].melee&&!shell;g.add(mg);
return{g,id,mag:mg,home,left:l,flash,sight:p.sight,wr:new V3(-.045,-.075,-.115),wl:lh.wrist}}
/* paczkowane produkty z etykietami (jeden atlas tekstur dla wszystkich sklepów) */
const PACKS=[['CHRUPKI','paprykowe','#d62828','#ffd23f','chips'],['CHIPSY','solone','#1d4ed8','#fff3b0','chips'],['CHIPSY','cebulka','#2f9e44','#ffffff','chips'],['NACHOS','ser','#f77f00','#7a1f00','chips'],
['PŁATKI','miodowe','#ffb703','#8a3b00','bowl'],['CHOCO','kulki','#5a2d0c','#ffd166','bowl'],['KRAKERSY','sezamowe','#e9c46a','#7a3e00','round'],['HERBATNIKI','maślane','#2a9d8f','#fff1c9','round'],
['ŻELKI','misie','#ff4f87','#ffffff','candy'],['PALUSZKI','z solą','#264653','#ffd23f','sticks'],['BATON','orzech','#7b2cbf','#ffd23f','bar'],['POPCORN','maślany','#c1121f','#ffffff','pop'],
['ZUPKA','kurczak','#ffd60a','#c1121f','bowl'],['ZUPKA','ostra','#c1121f','#ffd60a','bowl'],['KANAPKA','z szynką','#f1faee','#1d7a3a','bar'],['SOCZEK','jabłko','#80b918','#ffffff','round']];
const packTex=(()=>{const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');PACKS.forEach(([n,sub,bg,fg,ic],i)=>{g.save();g.translate((i%4)*256,(i/4|0)*256);g.beginPath();g.rect(0,0,256,256);g.clip();
const gr=g.createLinearGradient(0,0,256,0);gr.addColorStop(0,'#0005');gr.addColorStop(.25,'#fff4');gr.addColorStop(.55,'#0000');gr.addColorStop(1,'#0006');g.fillStyle=bg;g.fillRect(0,0,256,256);
g.fillStyle=fg;g.globalAlpha=.16;for(let k=0;k<6;k++){g.beginPath();g.moveTo(128,150);g.arc(128,150,200,k*1.05,k*1.05+.4);g.fill()}g.globalAlpha=1;
g.textAlign='center';g.textBaseline='middle';g.font='900 50px Impact,Arial,sans-serif';g.lineWidth=9;g.strokeStyle='#0008';g.strokeText(n,128,54,236);g.fillStyle=fg;g.fillText(n,128,54,236);g.font='bold 27px sans-serif';g.fillText(sub,128,98,230);
const D=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
if(ic=='chips')for(let k=0;k<6;k++){g.fillStyle=k%2?'#ffd166':'#f4a93a';g.beginPath();g.ellipse(72+k*23,172+(k%3)*13,34,21,k,0,7);g.fill()}
else if(ic=='bowl'){for(let k=0;k<14;k++)D(70+(k*37)%118,150+(k%3)*11,13,k%2?'#e59a2f':'#ffcf6b');g.fillStyle='#fff';g.beginPath();g.ellipse(128,180,82,48,0,0,Math.PI);g.fill()}
else if(ic=='round')for(const[x,y]of[[92,166],[164,166],[128,194]]){D(x,y,40,'#d9963c');D(x,y,31,'#f0bd62');for(let k=0;k<5;k++)D(x+Math.cos(k*1.26)*17,y+Math.sin(k*1.26)*17,4,'#8a5a20')}
else if(ic=='candy')for(let k=0;k<7;k++){const x=62+k*22,y=170+(k%2)*30,col=['#e63946','#ffd23f','#3fae62','#f77f00'][k%4];D(x,y,18,col);D(x-11,y-15,7,col);D(x+11,y-15,7,col)}
else if(ic=='sticks'){g.strokeStyle='#d9963c';g.lineWidth=11;for(let k=0;k<8;k++){g.beginPath();g.moveTo(100+k*8,220);g.lineTo(58+k*20,130);g.stroke()}}
else if(ic=='bar'){g.fillStyle='#7a431d';g.fillRect(48,146,160,62);g.fillStyle='#d9963c';g.fillRect(48,168,160,14);for(let k=0;k<6;k++)D(62+k*26,160,8,'#f0d29a')}
else{for(let k=0;k<18;k++)D(72+(k*29)%114,130+(k*13)%44,15,k%3?'#fff6d8':'#ffe08a');g.fillStyle='#fff';g.fillRect(74,170,108,70);g.fillStyle='#c1121f';for(let k=0;k<4;k++)g.fillRect(80+k*27,170,13,70)}
g.fillStyle='#fff';g.fillRect(12,226,70,22);g.fillStyle='#111';for(let k=0;k<20;k++)g.fillRect(16+k*3.2,229,k%3?1:2,16);
g.fillStyle=gr;g.fillRect(0,0,256,256);g.restore()});const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t})();
const packM=new THREE.MeshLambertMaterial({map:packTex,emissive:0x333333,emissiveMap:packTex});
const packBox=new THREE.BoxGeometry(1,1,1).toNonIndexed(),packCyl=new THREE.CylinderGeometry(.5,.42,1,16,1,false,Math.PI).toNonIndexed();
class Packs{constructor(){this.p=[];this.n=[];this.u=[]}
add(k,x,y,z,w,h,d,ry,cyl){const src=cyl?packCyl:packBox,p=src.attributes.position,n=src.attributes.normal,u=src.attributes.uv,c=Math.cos(ry),sn=Math.sin(ry),cx=(k%4)/4,cy=1-((k/4|0)+1)/4;
for(let i=0;i<p.count;i++){let X=p.getX(i)*w,Y=p.getY(i)*h,Z=p.getZ(i)*d;const NX=n.getX(i),NY=n.getY(i),NZ=n.getZ(i);if(!cyl&&Y>0&&KIND(k)=='chips'){Z*=.25;X*=.94}
this.p.push(x+X*c+Z*sn,y+Y+h/2,z-X*sn+Z*c);this.n.push(NX*c+NZ*sn,NY,-NX*sn+NZ*c);
let a=u.getX(i),b=u.getY(i);if(cyl){if(Math.abs(NY)>.5){a=.04;b=.5}}else if(Math.abs(NZ)<.5){a=.02+a*.06;b=.3+b*.4}
this.u.push(cx+(.004+a*.992)/4,cy+(.004+b*.992)/4)}}
mesh(par=sc){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.computeBoundingSphere();const m=new THREE.Mesh(g,packM);par.add(m);return m}}
const KIND=k=>PACKS[k][4];
/* rząd towaru wzdłuż osi z; face: w którą stronę patrzy etykieta (+1/-1 po osi x) */
function stock(P,b,x,y,z0,z1,face,seed){const ry=face*Math.PI/2;let z=z0,g=seed;
while(z<z1-.3){const k=(g*5+seed*3)%PACKS.length,drink=g%5==3,n=3;
for(let i=0;i<n&&z<z1-.2;i++){if(drink){product(b,[7,8,9,11,12][(g+seed)%5],x+face*.12,y,z+.15)}
else{const kind=KIND(k),cup=k==12||k==13,h=kind=='chips'?.6:kind=='bar'?.2:kind=='bowl'&&!cup?.66:cup?.34:.5,w=cup?.34:.38;
for(const back of[0,1]){if(cup)P.add(k,x+face*(.2-back*.36),y,z+.19,w,h,w,ry,true);else if(kind=='bar')for(let q=0;q<3-back;q++)P.add(k,x+face*(.2-back*.36),y+q*(h+.01),z+.19,w,h,.24,ry);else P.add(k,x+face*(.22-back*.34),y,z+.19,w,h,.2,ry)}}
z+=.43}
b.box('#fff7c2',x+face*.47,y-.06,z-.65,.02,.09,.34);z+=.08;g++}}
