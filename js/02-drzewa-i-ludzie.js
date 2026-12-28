function leafy(x,z){if(Math.abs(x+640)<22&&Math.abs(z+48)<19||Math.abs(x+563)<13&&z<-6&&z>-42)return;const b=bag(x,z),h=R(2.5,3.5);b.add(GEO.taper,'#8a5a3b',x,h/2,z,.35,h,.35);for(let i=0;i<5;i++)b.ball(pick(['#2f9e54','#45b566','#268a47']),x+R(-1.2,1.2),h+R(.2,1.6),z+R(-1.2,1.2),R(1,1.6));solids.push({x,z,w:.4,d:.4})}
function bush(x,z){if(Math.abs(x+640)<22&&Math.abs(z+48)<19||Math.abs(x+563)<13&&z<-6&&z>-42)return;const b=bag(x,z);b.ball('#1f6b3a',x,.55,z,.65,1.2,.75,1.2);for(let i=0;i<22;i++){const a=i*2.4,r=R(.25,.8);b.ball(pick(['#2f9e54','#45b566','#268a47','#5cc46f']),x+Math.cos(a)*r,R(.5,1.15)-r*.25,z+Math.sin(a)*r,R(.2,.36))}const f=pick(['#ff4f87','#ffd23f','#ffffff','#ff7a3d']);for(let i=0;i<9;i++){const a=R(0,6.28),r=R(.1,.75);b.ball(f,x+Math.cos(a)*r,1.3-r*.45,z+Math.sin(a)*r,.09)}}
const grassC=paint(256,256,g=>{g.fillStyle='#55ad52';g.fillRect(0,0,256,256);for(let i=0;i<2600;i++){g.fillStyle=['#3f9443','#68c25c','#7fd069','#4aa04a','#8fcf5a'][i%5];g.fillRect(Math.random()*256,Math.random()*256,2,3+Math.random()*6)}for(let i=0;i<45;i++){g.fillStyle=i%3?'#fff':'#ffe14d';g.fillRect(Math.random()*254,Math.random()*254,3,3)}}).map;
const grass=(x,y,z,w,d)=>{const t=grassC.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/8,d/8);const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:t}));o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;sc.add(o)};
const tufts=[];const lawn=(x,z,w,d,n)=>{grass(x,.35,z,w,d);for(let i=0;i<n;i++)tufts.push([x+R(-w/2,w/2),.32,z+R(-d/2,d/2),R(0,6),R(.7,1.5)])};
const benches=[];
/* ławka: listwy z drewna na żeliwnych bokach z podłokietnikami */
function benchParts(b){for(const z of[-.24,0,.24])b.box('#b5763f',0,.95,z,2.6,.09,.2);for(const y of[1.33,1.65])b.box('#b5763f',0,y,-.43,2.6,.24,.08);
for(const s of[-1.15,1.15]){for(const z of[-.3,.3])b.box('#2b3038',s,.47,z,.1,.92,.1);b.box('#2b3038',s,.87,0,.1,.08,.7);b.box('#2b3038',s,1.3,-.5,.1,.9,.08)}}
const onPath=(x,z)=>z<-7&&z>-40&&[-690,-665,-640,-600,-575,-563,-550].some(p=>Math.abs(x-p)<3.6);
function bench(x,z,ry){if(onPath(x,z))x+=7.5;benches.push({x,z,ry});const b=bag(x,z);b.base.makeRotationY(ry).setPosition(x,0,z);benchParts(b);b.base.identity()}
function prop(x,z){if(onPath(x,z))return;if(Math.abs(x+640)<22&&Math.abs(z+48)<19||Math.abs(x+563)<13&&z<-6&&z>-42)return;const b=bag(x,z),t=Math.random()*4|0;
if(t==0){b.cyl('#2f7d5b',x,.9,z,.45,1.2);b.cyl('#222',x,1.55,z,.5,.12)}
else if(t==1){b.cyl('#e63946',x,.75,z,.28,.9);b.ball('#e63946',x,1.22,z,.3);b.box('#e63946',x,.85,z,.85,.22,.22)}
else if(t==2){b.box('#2a6fdb',x,1.1,z,1,1.6,.8);b.box('#dff',x,1.35,z+.41,.75,.7,.04);b.box('#ffd23f',x,2,z,1.15,.2,.95)}
else{b.box('#d9d4c7',x,.65,z,1.6,.7,1.6);for(let i=0;i<5;i++)b.ball('#3fae62',x+R(-.4,.4),1.25,z+R(-.4,.4),.45);b.ball('#ff4f87',x,1.7,z,.2)}}
let paveT=paint(256,256,x=>{x.fillStyle='#6f7278';x.fillRect(0,0,256,256);for(let r=0;r<8;r++)for(let k=-1;k<4;k++){const l=52+Math.random()*14;x.fillStyle='hsl(30,6%,'+l+'%)';x.fillRect(k*64+(r%2)*32+2,r*32+2,60,28);x.fillStyle='#ffffff30';x.fillRect(k*64+(r%2)*32+2,r*32+2,60,2)}for(let n=0;n<900;n++){x.fillStyle=Math.random()<.5?'#00000022':'#ffffff22';x.fillRect(Math.random()*256,Math.random()*256,2,2)}});
paveT=paveT.map;paveT.wrapS=paveT.wrapT=THREE.RepeatWrapping;paveT.repeat.set(9,9);paveT.needsUpdate=true;
const paveM=new THREE.MeshLambertMaterial({map:paveT}),curbM=M(0xc9ccd1);
const HB=[[-1,-5],[-2,-5],[1,-5],[-1,-4],[0,-4],[-2,-4]].find(([i,j])=>!SHOPS.some(q=>q.i==i&&q.j==j))||[-1,-5],HX=HB[0]*60+30,HZ=HB[1]*60+30,HOSP={x:HX,z:HZ+9};
function hospital(x,z){const b=new Bag(),n=new Bag(),B=(c,u,y,v,w,h,d)=>b.box(c,x+u,y,z+v,w,h,d),W='#f7f5ef',T='#1f8a8a',R_='#d81f2a';
B('#cfd4da',0,.4,-5,42,.2,26);
const block=(u,v,w,h,d)=>{B('#8fa3ad',u,.9,v,w+.3,1.2,d+.3);B(W,u,h/2+.8,v,w,h,d);B(T,u,h+1,v,w+.7,.45,d+.7);B('#9aa3ab',u,h+1.4,v,w-1,.4,d-1);
for(let y=3.4;y<h;y+=3){B(T,u,y-1.3,v+d/2+.04,w,.16,.1);for(let q=-w/2+1.6;q<w/2-.8;q+=2.5){if(u==0&&y<5&&Math.abs(q)<5)continue;B('#ffffff',u+q,y,v+d/2+.06,1.8,2,.12);(y*7+q*3&1?n:b).box(y*7+q*3&1?'#ffe9a8':'#3f8fc9',x+u+q,y,z+v+d/2+.14,1.5,1.7,.06);B('#ffffff',u+q,y,v+d/2+.2,.09,1.7,.04);B('#b9c0c7',u+q,y-1.08,v+d/2+.2,2,.14,.3)}}
solids.push({x:x+u,z:z+v,w:w/2,d:d/2,h:h+2})};
block(0,-10,16,19,11);block(-13,-8,10,11,13);block(13,-8,10,11,13);
B(W,0,18,-4.3,6,6,.5);n.box(R_,x,18,z-3.95,1.5,4.8,.2);n.box(R_,x,18,z-3.95,4.8,1.5,.2);
n.box('#aee4ff',x,2.7,z-4.4,8,3.8,.15);for(const q of[-4,-2,0,2,4])B('#dfe4e8',q,2.7,-4.25,.14,3.8,.1);
B(T,0,5.2,-1.6,12,.5,6);B(W,0,5.55,-1.6,11,.25,5.4);for(const q of[-5.4,5.4]){b.cyl(W,x+q,2.8,z+1,.32,4.6);b.cyl(T,x+q,.7,z+1,.45,.4)}
for(let k=0;k<3;k++)B('#e6e9ec',0,.55-k*.08,-3.6+k*.8,9,.2,.8);
B('#3b3d45',0,21,-10,11,.3,9);for(const q of[-1.6,1.6])B(W,q,21.2,-10,.6,.1,5);B(W,0,21.2,-10,3.2,.1,.6);
b.ball(R_,x+13,13.7,z-8,1.5,1.5,.9,1);b.ball('#cfe8ff',x+14,13.8,z-8,.8);B(R_,10.5,13.8,-8,3.5,.45,.45);B('#222',13,14.9,-8,7,.08,.35);B('#222',13,14.9,-8,.35,.08,7);B('#222',13,12.6,-7,3.4,.12,.15);B('#222',13,12.6,-9,3.4,.12,.15);
for(const e of[-1,1]){for(let k=0;k<5;k++){const u=e*(8+k*2.4);b.ball('#2f9e54',x+u,.9,z+.2,.7);b.ball(k%2?'#ff6fb5':'#ffd23f',x+u,1.5,z+.5,.2)}
b.cyl('#c9ced6',x+e*20,3.5,z+4,.1,7);B(e<0?'#ffffff':R_,e*20-e,6.5,4,1.9,1.1,.06);
const u=e*13,v=6;B('#ffffff',u,1.7,v,2.8,2.1,4);B('#ffffff',u,1.35,v+2.7,2.7,1.4,1.5);B('#2a4a66',u,2.25,v+2.55,2.5,.7,1);B(R_,u,1.5,v,2.86,.4,4.06);n.box('#2a6fff',x+u,2.95,z+v+1,1.4,.25,.4);for(const q of[-1.35,1.35])for(const r of[-1.3,2.4]){B('#14161c',u+q,.7,v+r,.35,.9,.9);B('#c9ced6',u+q*1.05,.7,v+r,.3,.4,.4)}
solids.push({x:x+u,z:z+v+.7,w:1.5,d:2.9,h:3})}
const gr=new THREE.Group();sc.add(gr);b.mesh(VC,gr);n.mesh(NEON,gr);
const m=new THREE.Mesh(new THREE.PlaneGeometry(11,1.7),paint(640,100,(g,w,h)=>{g.fillStyle='#14213d';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='900 68px Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('✚ SZPITAL MIEJSKI ✚',w/2,h/2+3,w-20)}));m.position.set(x,6.55,z+1.15);sc.add(m)}
for(let i=-5;i<5;i++)for(let j=-5;j<5;j++){const x=i*60+30,z=j*60+30,park=false;
box(44,.3,44,park?M(0x58b35e):paveM,x,.15,z);
if(!park)for(const e of[-1,1]){box(44.2,.32,.45,curbM,x,.16,z+e*21.9);box(.45,.32,43.3,curbM,x+e*21.9,.16,z)}
if(park){for(let k=0;k<5;k++)tree(x+(k%2?1:-1)*R(9,19),z+R(-18,18));for(let k=0;k<5;k++)leafy(x+R(-18,18),z+(k%2?1:-1)*R(10,19));for(let k=0;k<12;k++)bush(x+(k%2?1:-1)*R(7,18),z+R(-18,18));
for(let k=0;k<350;k++)tufts.push([x+R(-21,21),.3,z+R(-21,21),R(0,6),R(.7,1.8)]);for(const s of[-1,1]){bench(x+s*15,z+6,-s*Math.PI/2);bench(x+s*15,z-6,-s*Math.PI/2)}
const b=bag(x,z);b.box('#e8d9b5',x,.34,z+15,3.4,.05,14);b.box('#e8d9b5',x,.34,z-15,3.4,.05,14)}
else if(x==SALON.x&&z==SALON.z){}else if(x==HX&&z==HZ)hospital(x,z);
else if(!GARAGES.some(g=>g.x==x&&g.z==z)){const mid=Math.hypot(i,j)<2.5;for(const a of[-10,10])for(const c of[-10,10])if(!SHOPS.some(s=>s.i==i&&s.j==j&&s.a==a&&s.c==c))building(x+a,z+c,R(12,15),R(12,15),mid?R(18,58):R(8,20));
lawn(x,z,2.6,36,28);lawn(x,z,36,2.6,28);for(const s of[-1,1]){bush(x+s*19,z);tree(x,z+s*19.5,R(7,10))}
for(let k=0;k<3;k++)prop(x+(Math.random()<.5?-20.8:20.8),z+R(-14,14))}}
for(let z=-290;z<300;z+=18){tree(326,z,R(9,13));if(z%36==0)bench(331,z+8,Math.PI/2);for(let x=-300;x<=300;x+=60)box(.3,.05,6,M(0xffe066),x,.03,z)}
/* ozdoby mapy */
const B=(w,h,d)=>new THREE.BoxGeometry(w,h,d),white=M(0xf4f4f4);
inst(B(3,1.2,2.4),M(0xb9bec7),tops);
const cross=[],dash=[],poles=[],heads=[];
for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){const x=i*60,z=j*60;for(let k=-2;k<=2;k++)for(const s of[-10,10]){cross.push([x+k*2.6,.05,z+s]);cross.push([x+s,.05,z+k*2.6,Math.PI/2])}
for(let k=18;k<50;k+=12)if(i<5)dash.push([x+k,.04,z]);if(i<5){poles.push([x+30,3.5,z+9]);heads.push([x+30,7.1,z+9])}}
inst(B(1.2,.05,3),white,cross);inst(B(6,.05,.3),M(0xffe066),dash);const poleI=inst(new THREE.CylinderGeometry(.09,.19,7,10),M(0x2b323c),poles);
const lampM=new THREE.MeshLambertMaterial({color:0xfff3c4,emissive:0xffd36b});winMats.push(lampM);const headI=inst(new THREE.LatheGeometry([[0,-.4],[.2,-.36],[.4,.18],[.62,.24],[.16,.46],[.07,.64],[0,.66]].map(p=>new THREE.Vector2(...p)),8),lampM,heads);
for(let i=-5;i<5;i++)for(let j=-5;j<5;j++){const x=i*60+30,z=j*60+30;if(false){const b=new Bag(),g=new THREE.Group(),stone='#e6dfd0',water='#48c9f5';
b.cyl(stone,x,.45,z,5.6,.3);b.cyl(water,x,.78,z,5.2,.36);for(let k=0;k<32;k++){const a=k/32*6.283;b.ball(stone,x+Math.cos(a)*5.4,.95,z+Math.sin(a)*5.4,.56,1,.65,1)}
b.cyl(stone,x,1.6,z,.6,2);b.cyl(stone,x,2.55,z,2.3,.25);b.cyl(water,x,2.72,z,2.05,.12);b.cyl(stone,x,3.3,z,.3,1.3);b.cyl(stone,x,3.95,z,1.1,.18);b.cyl(water,x,4.07,z,.95,.08);b.ball(stone,x,4.3,z,.28);
{const jet=(pts,r)=>{const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,r,6,false),waterM);sc.add(m)};
for(let q=0;q<14;q++){const a=q/14*6.283,at=(d,y)=>new V3(x+Math.cos(a)*d,y,z+Math.sin(a)*d);jet([at(.15,4.45),at(.6,5.25),at(1.3,5),at(1.9,3.9),at(2.1,2.8)],.05);jet([at(2.25,2.7),at(2.75,2.55),at(3.15,1.8),at(3.4,.98)],.07)}
jet([new V3(x,4.3,z),new V3(x,5.4,z),new V3(x,6.3,z)],.12);
for(const[r,y]of[[5.05,.98],[2,2.8],[.9,4.13]]){const m=new THREE.Mesh(new THREE.CircleGeometry(r,32),waterM);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);sc.add(m)}}
b.mesh(VC,g);sc.add(g);solids.push({x,z,w:5,d:5})}}
const um=[[],[]],towels=[];for(let z=-280;z<290;z+=17){const x=R(342,372);um[Math.random()*2|0].push([x,3,z]);towels.push([x+3,.05,z,R(0,3)])}
['#ff4f87','#2a6fdb'].forEach((c,i)=>inst(new THREE.ConeGeometry(3,1.3,10),M(c),um[i]));inst(B(.2,3,.2),white,um.flat().map(p=>[p[0],1.5,p[2]]));inst(B(1.6,.08,3.4),M(0x22c1c3),towels);
const cl=[];for(let i=0;i<60;i++){const x=R(-400,500),z=R(-400,400),y=R(90,130);for(let k=0;k<3;k++)cl.push([x+k*9,y+R(-2,2),z+R(-4,4)])}
inst(new THREE.SphereGeometry(8,8,6).scale(1,.5,1),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x555566}),cl);
function merge(root,chunk){const G=new Map();root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert();
for(const o of[...root.children]){if(!o.isMesh||o.isInstancedMesh)continue;const src=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();src.applyMatrix4(inv.clone().multiply(o.matrixWorld));
const ms=[].concat(o.material),gr=ms.length>1?src.groups:[{start:0,count:src.attributes.position.count,materialIndex:0}];
for(const g of gr){const m=ms[g.materialIndex],key=(m.map?m.uuid:m.type+m.color.getHex())+(chunk?'|'+Math.floor(o.position.x/chunk)+','+Math.floor(o.position.z/chunk):'');
let e=G.get(key);if(!e)G.set(key,e={m,position:[],normal:[],uv:[]});
for(const n of['position','normal','uv']){const a=src.attributes[n],z=a.itemSize;for(let i=g.start*z;i<(g.start+g.count)*z;i++)e[n].push(a.array[i])}}
root.remove(o);o.geometry.dispose()}
for(const e of G.values()){const g=new THREE.BufferGeometry();for(const n of['position','normal','uv'])g.setAttribute(n,new THREE.Float32BufferAttribute(e[n],n=='uv'?2:3));const o=new THREE.Mesh(g,e.m);o.castShadow=o.receiveShadow=true;root.add(o)}}
merge(sc,200);
/* postacie i auta */
/* znaki drogowe i billboardy */
const road=[paint(64,64,x=>{x.fillStyle='#1d63c9';x.fillRect(0,0,64,64);x.fillStyle='#fff';x.font='bold 46px sans-serif';x.textAlign='center';x.fillText('P',32,49)}),
paint(64,64,x=>{x.fillStyle='#fff';x.beginPath();x.arc(32,32,31,0,7);x.fill();x.strokeStyle='#d62839';x.lineWidth=8;x.beginPath();x.arc(32,32,27,0,7);x.stroke();x.fillStyle='#111';x.font='bold 26px sans-serif';x.textAlign='center';x.fillText('50',32,42)}),
paint(64,64,x=>{x.fillStyle='#1d63c9';x.fillRect(0,0,64,64);x.fillStyle='#fff';x.beginPath();x.moveTo(32,6);x.lineTo(60,56);x.lineTo(4,56);x.fill();x.fillStyle='#111';x.beginPath();x.arc(33,23,4,0,7);x.fill();x.lineWidth=4;x.strokeStyle='#111';x.beginPath();x.moveTo(32,28);x.lineTo(30,40);x.lineTo(23,52);x.moveTo(30,40);x.lineTo(39,52);x.moveTo(23,36);x.lineTo(41,34);x.stroke()})];
const NS=['West Ave','Alton Rd','Lenox Ave','Michigan Ave','Jefferson Ave','Meridian Ave','Euclid Ave','Pennsylvania Ave','Washington Ave','Collins Ave','Ocean Drive'],
EW=['5th Street','6th Street','7th Street','8th Street','11th Street','Española Way','14th Street','Lincoln Road','17th Street','Dade Blvd','23rd Street'];
const [signNS,signEW]=[NS,EW].map(l=>l.map(t=>paint(256,48,x=>{x.fillStyle='#0c7a5a';x.fillRect(0,0,256,48);x.fillStyle='#fff';x.font='bold 24px sans-serif';x.textAlign='center';x.fillText(t,128,33,240)})));
for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){const x=i*60,z=j*60,b=bag(x,z),n=(i*3+j*5+60)%3;
b.cyl('#9aa0aa',x-9.2,1.7,z+9.2,.09,3.4);plane(1.3,1.3,road[n],x-9.2,3.6,z+9.28,0);plane(1.3,1.3,road[n],x-9.2,3.6,z+9.12,Math.PI);
b.cyl('#9aa0aa',x+9.2,2.2,z-9.2,.09,4.4);const s=signNS[i+5],s2=signEW[j+5];plane(3.2,.6,s2,x+9.13,3.85,z-9.2,Math.PI/2);plane(3.2,.6,s2,x+9.27,3.85,z-9.2,-Math.PI/2);plane(3.2,.6,s,x+9.2,4.5,z-9.13,0);plane(3.2,.6,s,x+9.2,4.5,z-9.27,Math.PI)}
const ads=[['SOUTH BEACH','#ff4f87','#3a1c71'],['WAVE SODA','#ffd23f','#e6532e'],['RADIO NEON 98.6','#4cf0ff','#1b1533']].map(([t,a,c])=>paint(512,192,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,c);g.addColorStop(1,'#ff7a8a');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#ffe27a';x.beginPath();x.arc(420,150,60,Math.PI,0);x.fill();x.fillStyle=a;x.font='italic bold 56px Impact,sans-serif';x.textAlign='center';x.fillText(t,w/2,100,w-40)}));
for(let i=0;i<10;i++){const x=(i%5-2)*120+8.6,z=(i<5?-1:1)*(70+i*17%110);if(Math.abs(z-60*Math.round(z/60))<13)continue;const b=bag(x,z);b.cyl('#555c68',x,5,z-3,.22,10);b.cyl('#555c68',x,5,z+3,.22,10);plane(9,3.4,ads[i%3],x+.3,11,z,Math.PI/2);plane(9,3.4,ads[i%3],x-.3,11,z,-Math.PI/2)}
/* sygnalizacja świetlna: dwie fazy, dla jazdy wzdłuż Z i wzdłuż X */
const lamps=[0,1].map(()=>['#ff2b2b','#ffc21a','#22ff77'].map(c=>({on:new THREE.Color(c),m:new THREE.MeshBasicMaterial({color:c})})));
const hasLight=(i,j)=>Math.abs(i)<=3&&Math.abs(j)<=3&&i%3==0&&j%3==0;
/* wszystko, co da się przewrócić autem */
const KEEPERS=[],breakables=[],lensG=new THREE.CircleGeometry(.2,12);
for(let i=-3;i<=3;i+=3)for(let j=-3;j<=3;j+=3){const x=i*60,z=j*60;
for(const[sx,sz,axis,ry]of[[-1,-1,0,Math.PI],[1,1,0,0],[1,-1,1,Math.PI/2],[-1,1,1,-Math.PI/2]]){const px=x+sx*8.8,pz=z+sz*8.8,g=new THREE.Group(),b=new Bag(),fx=Math.sin(ry),fz=Math.cos(ry);
g.position.set(px,0,pz);b.cyl('#3b404b',0,2.7,0,.13,5.4);b.box('#161a22',0,5.9,0,.6,1.6,.6);
for(let k=0;k<3;k++){b.box('#0b0d12',fx*.4,6.62-k*.5,fz*.4,.46,.05,.2,ry);const l=new THREE.Mesh(lensG,lamps[axis][k].m);l.position.set(fx*.36,6.4-k*.5,fz*.36);l.rotation.y=ry;g.add(l)}
b.mesh(VC,g);sc.add(g);const solid={x:px,z:pz,w:.15,d:.15};solids.push(solid);breakables.push({x:px,z:pz,g,solid})}}
let clock=0,light=[2,0];
function lights(dt){clock=(clock+dt)%22;const s=clock<9?[2,0]:clock<11?[1,0]:clock<20?[0,2]:[0,1];light=s;lamps.forEach((a,ax)=>a.forEach((l,k)=>l.m.color.copy(l.on).multiplyScalar(k==s[ax]?1:.16)))}
lights(0);
/* plaża: wieże ratowników, leżaki, deski surfingowe i piłki */
for(let z=-260;z<280;z+=65){const b=bag(362,z),c=pick(['#ff4f87','#22c1c3','#ffd23f']);for(const a of[-1.4,1.4])for(const d of[-1.4,1.4])b.cyl('#fff',362+a,1.4,z+d,.14,2.8);b.box('#fff',362,2.9,z,3.6,.25,3.6);b.box(c,362,4,z,2.8,2,2.8);b.box('#27364f',363.45,4.2,z,.1,.9,1.8);b.add(GEO.cone,'#fff',362,5.6,z,2.6,1.2,2.6,0,Math.PI/4,0);bag(362,z).add(GEO.box,'#b5763f',366,1.4,z,4.2,.15,1.2,0,0,-.6)}
for(let z=-280;z<290;z+=11){const x=R(340,378),b=bag(x,z),t=Math.random();
if(t<.4){b.add(GEO.ball,pick(['#ff4f87','#4cc9f0','#ffd23f','#7b2cbf']),x,1.4,z,.45,1.7,.09,.18,R(0,3),0);b.add(GEO.box,'#fff',x,1.4,z,.06,2.8,.2)}
else if(t<.7){b.box('#fff',x,.55,z,1,.12,2.2);b.add(GEO.box,pick(['#22c1c3','#ff4f87']),x,1,z-1.3,1,.12,1.3,.8,0,0)}
else{b.ball('#fff',x,.55,z,.55);b.add(GEO.ring,'#e63946',x,.55,z,.56,.56,.56)}}
/* ---------- ludzie: ubrania, fryzury i dodatki ---------- */
const SKINS=['#f1c9a5','#e0ac69','#c68642','#8d5524','#5c3a21','#f7d7c4'],HAIRS=['#1b1310','#3b2314','#7a4a22','#d9a441','#b0402a','#c9c9c9'],CLOTH=['#ff4f87','#22c1c3','#ffd23f','#ffffff','#7b2cbf','#e63946','#2a6fdb','#ff8a3d','#3fae62','#222831'];
const spot=(b,c,x,y,z,r,sx,sy,sz)=>b.ball(c,x,y,z,r,sx,sy,sz);
function look(beach){const f=Math.random()<.5,o={f,skin:pick(SKINS),hair:pick(HAIRS),c:pick(CLOTH),c2:pick(CLOTH),style:pick(f?['long','pony','bun','short','afro','long']:['short','short','afro','mohawk','bald','locks','long']),
top:pick(f?['tee','tank','dress','dress','hawaii']:['tee','hawaii','tank','suit','hawaii']),bottom:pick(f?['jeans','shorts','skirt']:['jeans','shorts','jeans']),hat:Math.random()<.35?pick(['cap','sun','cowboy','beanie']):null,glasses:Math.random()<.4,bag:pick([0,0,0,'pack','hand']),neck:Math.random()<.25,belt:Math.random()<.6};
if(beach){o.top=f?'bikini':'bare';o.bottom=f?'bikini':'trunks';o.bag=0;o.belt=false;if(o.hat=='beanie')o.hat='sun'}return o}
/* tułów i głowa; wspólne dla przechodniów i osób w autach */
function upper(b,o,noHead){const w=o.f?.34:o.fat?.51:.42,bare=o.top=='bare'||o.top=='bikini',shirtC=o.jacket?'#f4f4f4':bare?o.skin:o.top=='suit'?'#2b3145':o.c;
b.add(GEO.taper,shirtC,0,1.76,0,w,.9,w*.62,Math.PI,0,0);spot(b,shirtC,0,2.14,0,w,1.12,.34,.66);
if(o.top=='bikini'){for(const s of[-1,1])spot(b,o.c,s*.13,1.9,.19,.14,1,.85,.75);b.box(o.c,0,1.9,0,w*1.8,.07,w*1.08)}
if(o.top=='tank'){for(const s of[-1,1])spot(b,o.skin,s*w*.78,2.15,0,.13,1,1,1);b.box(o.c2,0,1.7,w*.55,w*1.2,.09,.04)}
if(o.top=='hawaii')for(const y of[1.55,1.72])b.box('#ffffff',0,y,0,w*1.72,.05,w*1.2);
if(o.top=='tee'&&!o.plain)b.box(o.c2,0,1.85,w*.6,w*.9,.22,.03);
if(o.top=='suit'){b.box('#fff',0,1.9,w*.6,.18,.55,.03);b.box(o.c,0,1.84,w*.63,.07,.45,.03)}
if(o.top=='dress')b.add(GEO.dress,o.c,0,1.0,0,.56,.75,.45);
const hips=o.bottom=='bikini'||o.bottom=='trunks'?o.c:o.top=='dress'?o.c:o.bottom=='jeans'?o.pants||'#31528c':o.c2;
if(o.jacket){b.add(GEO.jacket,o.jacket,0,1.76,0,w*1.1,.92,w*.69);for(const e of[-1,1]){b.add(GEO.box,'#2c2c31',e*w*.4,1.77,w*.6,.035,.9,.03,0,0,-e*.14);b.add(GEO.box,'#232327',e*w*.36,2.13,w*.64,.13,.2,.035,-.25,0,e*.5)}}
if(o.chain){const Z=(x,y)=>{const f=.7+.3*Math.min(1,(y-1.31)/.9),a=y<2.21?w*.62*f*Math.sqrt(Math.max(0,1-(x/(w*f))**2)):0,q=1-(x/(w*1.12))**2-((y-2.14)/(w*.34))**2;return Math.max(a,q>0?w*.66*Math.sqrt(q):0,.11)+.008};
for(let i=-30;i<=30;i++){const t=Math.abs(i)/30,x=Math.sign(i)*.135*Math.pow(t,.8),y=1.97+.3*t*t;b.ball(i%2?'#eef1f6':'#b9c0cb',x,y,Z(x,y),.013)}b.box('#dfe3ea',0,1.945,Z(0,1.945),.06,.05,.018)}
spot(b,hips,0,1.24,0,w*.86,1,.62,.66);if(o.bottom=='skirt'&&o.top!='dress')b.add(GEO.dress,o.c2,0,1.05,0,.48,.45,.4);if(o.belt&&o.top!='dress'){b.add(GEO.cyl,'#2a1c14',0,1.34,0,w*.86,.09,w*.57);b.box('#e0b84a',0,1.34,w*.57,.12,.09,.04)}
if(o.neck)b.add(GEO.ring,'#e0b84a',0,2.17,.1,.18,.2,.18,1.2,0,0);
if(o.bag=='pack'){spot(b,o.c2,0,1.82,-w*.8,.3,1,1.2,.7);for(const s of[-1,1])b.box('#222',s*w*.55,1.95,w*.55,.07,.55,.04)}
{const f=w*.64,B=(c,x,y,z,a,h,d,rz=0)=>b.add(GEO.box,c,x,y,z,a,h,d,0,0,rz),v=o.v??=Math.random()*4|0;
if(!bare){b.add(GEO.ring,o.c2,0,2.2,0,.16,.16,.2,1.57,0,0);B(shirtC,0,1.36,0,w*1.75,.1,w*1.12);
if(o.top=='tee'&&!o.plain){if(v==0)for(let y=1.45;y<2.1;y+=.17){B(o.c2,0,y,f*.98,w*1.3,.06,.03);B(o.c2,0,y,-f*.98,w*1.3,.06,.03)}
else if(v==1){spot(b,o.c,0,2.2,-w*.55,.24,1,.8,.8);B(o.c,0,1.55,f,w*1.1,.25,.07);for(const e of[-.07,.07])B('#fff',e,1.98,f+.03,.025,.3,.02)}
else if(v==2){for(const e of[-1,1]){B('#232838',e*w*.55,1.75,f*.92,w*.6,.82,.09);B('#3b4258',e*w*.27,2.03,f+.04,.09,.36,.04,e*.35)}B('#c9ced8',0,1.7,f+.02,.025,.7,.02)}
else{B('#fff',w*.4,1.95,f+.03,.14,.14,.03);B(o.c2,0,1.7,f+.02,w*1.1,.18,.03)}}
if(o.top=='hawaii'||o.top=='suit'){for(const e of[-1,1])B(o.top=='suit'?'#1b2030':'#fff',e*.13,2.04,f+.05,.09,.34,.04,e*.45);for(let k=0;k<4;k++)b.ball('#f4f1e8',0,1.45+k*.15,f+.055,.028);if(o.top=='suit')B(o.c2,w*.55,1.98,f+.03,.12,.08,.03)}}
if(o.bottom=='jeans'||o.bottom=='pants')for(const e of[-1,1]){B('#c9a54a',e*w*.45,1.3,w*.61,.03,.03,.02);B('#1c2a45',e*w*.45,1.19,w*.6,.18,.02,.02,e*.5)}}
if(noHead)return;
headParts(b,o)}
function headParts(b,o){const P=[];headList(o,P);for(const q of P){q[3]-=.03;addNpc(b,q)}}
function legB(o){const b=new Bag(),long=o.bottom=='jeans'||o.top=='suit',pc=o.top=='suit'?'#2b3145':o.bottom=='jeans'?o.pants||'#31528c':o.c2,r=o.f?.13:o.fat?.2:.16,dress=o.top=='dress';
b.add(GEO.taper,long?pc:o.skin,0,-.3,0,r,.6,r,Math.PI,0,0);if(o.bottom=='shorts'&&!dress||o.bottom=='trunks')b.cyl(o.bottom=='trunks'?o.c:pc,0,-.17,0,r*1.08,.36);
b.add(GEO.taper,long&&!dress?pc:o.skin,0,-.79,0,r*.8,.56,r*.8,Math.PI,0,0);b.ball(long&&!dress?pc:o.skin,0,-.54,0,r*.84);
const beach=o.bottom=='bikini'||o.bottom=='trunks';b.box(beach?o.c2:'#f4f4f4',0,-1.11,.08,.22,.07,.42);if(!beach)b.ball(o.f?o.c:'#c8455f',0,-1.04,.09,.13,.9,.6,1.6);else b.ball(o.skin,0,-1.05,.09,.11,.9,.55,1.6);return b}
function armB(o,s){const b=new Bag(),bare=['bare','bikini','tank','dress'].includes(o.top),sl=o.jacket||(o.top=='suit'?'#2b3145':o.c),r=o.f?.085:o.fat?.14:.11;
b.ball(bare?o.skin:sl,0,-.02,0,r*1.25);b.add(GEO.cyl,bare?o.skin:sl,0,-.22,0,r,.44,r);b.add(GEO.taper,o.top=='suit'||o.jacket?sl:o.skin,0,-.65,0,r*.95,.46,r*.95,Math.PI,0,0);if(o.tattoo){b.box('#2f4146',0,-.6,r*.8,r*.9,.22,.035);b.box('#2f4146',s*r*.75,-.72,.02,.035,.16,r*.8)}b.box(o.skin,0,-.94,0,r*.9,.16,r*1.7);for(let k=0;k<4;k++){const z=(k-1.5)*r*.42;b.box(o.skin,0,-1.08-(k==1||k==2?.015:0),z,r*.55,.15,r*.34)}b.box(o.skin,-s*r*.35,-.98,r*1.05,r*.45,.14,r*.45);
if(s>0&&o.neck)b.cyl('#e0b84a',0,-.8,0,r*.82,.06);if(s<0&&o.bag=='hand'){b.box(o.c2,0,-1.2,0,.16,.32,.42);b.box('#222',0,-.99,0,.04,.14,.24)}return b}
function dressCashier(m){const T=THREE,P=(c,n=12)=>new T.MeshPhongMaterial({color:c,shininess:n,specular:0x222222,side:T.DoubleSide});
const skin=P(0xf0bd9c),hair=P(0xf0cf6a,45),top=P(0xf4f1ea),card=P(0x2f8f6a),jean=P(0x3a679e),shoe=P(0xffffff,30),lip=P(0xc4545c),eye=P(0xffffff,50),iris=P(0x2f6fa8,60),belt=P(0x6a3f22);
const add=(g,geo,mat,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);g.add(o);return o},ball=(g,mat,x,y,z,r,a=1,b=1,c=1)=>{const o=add(g,new T.SphereGeometry(r,22,16),mat,x,y,z);o.scale.set(a,b,c);return o},cyl=(g,mat,y,r1,r2,h)=>add(g,new T.CylinderGeometry(r1,r2,h,18),mat,0,y,0),lathe=(g,mat,pts,from=0,len=Math.PI*2)=>{const o=add(g,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),36,from,len),mat);o.scale.z=.66;return o};
for(const o of[...m.g.children])if(!m.legs.includes(o)&&!m.arms.includes(o))m.g.remove(o);for(const l of[...m.legs,...m.arms])l.clear();
const u=new T.Group();m.g.add(u);lathe(u,top,[[.3,1.32],[.26,1.55],[.34,1.85],[.33,2.04],[.24,2.18],[.09,2.24]]);lathe(u,card,[[.32,1.32],[.28,1.55],[.36,1.85],[.355,2.05],[.26,2.19],[.12,2.24]],.45,Math.PI*2-.9);lathe(u,jean,[[.01,1.04],[.2,1.08],[.33,1.2],[.305,1.36]]);lathe(u,belt,[[.31,1.31],[.31,1.37]]);
cyl(u,skin,2.29,.085,.1,.18);ball(u,skin,0,2.56,0,.26,.95,1.12,.96);for(const e of[-1,1]){ball(u,eye,e*.09,2.59,.228,.044,1.2,.75,.5);ball(u,iris,e*.09,2.59,.252,.022,1,1,.5);ball(u,hair,e*.095,2.66,.238,.035,1.9,.28,.5);ball(u,hair,e*.22,2.45,-.04,.12,.8,2.3,1.3);ball(u,hair,e*.1,2.74,.12,.14,1.2,.6,1).rotation.z=-e*.4}
ball(u,skin,0,2.52,.255,.038,.85,1.2,1);ball(u,lip,0,2.43,.238,.038,1.7,.55,.6);ball(u,hair,0,2.69,-.06,.285,1.02,.85,1.02);ball(u,hair,0,2.4,-.15,.25,1.1,1.7,.65);
m.arms.forEach(a=>{ball(a,card,0,-.02,0,.11);cyl(a,card,-.26,.105,.085,.5);cyl(a,skin,-.68,.078,.055,.4);ball(a,skin,0,-.95,0,.075,.7,1.4,1)});
for(const l of m.legs){cyl(l,jean,-.27,.155,.115,.58);ball(l,jean,0,-.55,0,.115);cyl(l,jean,-.8,.115,.09,.54);ball(l,shoe,0,-1.09,.06,.11,1,.65,1.6)}}
/* nowe modele postaci: lista brył (E elipsoida, T walec, B klocek, H czasza, L profil, R obły klocek, Q obrócone pasmo) */
const shade=(c,k)=>tmpC.set(c).multiplyScalar(k).getStyle();
/* głowa z twarzą i włosami, wspólna dla przechodniów i bohatera w aucie */
function headList(o,P){const f=!!o.f,sk=o.skin,v=o.v??=Math.random()*4|0,h=o.hair,st=o.style,h2=shade(h,1.3),h3=shade(h,.72),
E=(c,x,y,z,a,b,d)=>P.push(['E',c,x,y,z,a,b,d,0]),B=(c,x,y,z,a,b,d,rz=0)=>P.push(['B',c,x,y,z,a,b,d,rz]),H=(c,x,y,z,a,b,d,tilt=0)=>P.push(['H',c,x,y,z,a,b,d,tilt]),
T=(c,x,y,z,rt,rb,hh,s=1)=>P.push(['T',c,x,y,z,rt,rb,hh,s]),Q=(c,x,y,z,a,b,d,rx=0,rz=0)=>P.push(['Q',c,x,y,z,a,b,d,rx,rz]),
L=(c,x,y,z,pts,sx,sz)=>P.push(['L',c,x,y,z,pts,sx,sz]);
T(sk,0,2.3,0,f?.085:.105,f?.1:.13,.22);
L(sk,0,2.59,0,f?[[0,-.27],[.06,-.265],[.12,-.235],[.185,-.16],[.23,-.06],[.25,.04],[.248,.13],[.22,.22],[.15,.28],[0,.3]]:[[0,-.28],[.1,-.27],[.17,-.23],[.215,-.15],[.24,-.05],[.252,.04],[.248,.13],[.22,.22],[.15,.28],[0,.3]],1,1.04);
E(sk,0,2.362,.115,f?.06:.085,.045,.07);
const iris=['#4a2c16','#2f6fa8','#4a7a4a','#2a1a10'][v],dk=shade(sk,.82),lip=f?'#b83e58':shade(sk,.74);
for(const s of[-1,1]){const x=s*.094;
E(sk,s*.253,2.575,-.01,.035,.078,.052);E(dk,s*.279,2.575,0,.012,.044,.028);E(sk,s*.265,2.515,0,.022,.028,.025);
E(dk,x,2.618,.232,.062,.044,.028);E('#f4efe8',x,2.615,.246,.043,.024,.022);E(iris,x,2.615,.265,.021,.022,.01);E('#0b0806',x,2.615,.273,.01,.011,.006);E('#ffffff',x+.008,2.622,.279,.005,.005,.003);
Q(sk,x,2.642,.253,.052,.016,.022,0,s*-.05);Q(sk,x,2.589,.246,.046,.011,.018);
Q(f?'#1a100c':h3,x,2.636,.268,.047,.006,.008,0,s*-.06);
Q(h,s*.068,2.678,.262,.045,f?.009:.015,.02,0,s*.12);Q(h,s*.133,2.682,.243,.04,f?.007:.012,.02,0,s*-.22);
}
E(sk,0,2.578,.262,.022,.072,.03);E(sk,0,2.522,.28,f?.028:.034,.029,.033);
for(const s of[-1,1]){E(sk,s*.033,2.515,.265,.022,.022,.022);E(shade(sk,.5),s*.02,2.498,.277,.009,.006,.01)}
for(const s of[-1,1])Q(lip,s*.027,2.459,.253,.038,f?.016:.011,.016,0,s*-.14);
E(shade(sk,.4),0,2.447,.256,.064,.004,.008);E(f?'#c9546c':shade(sk,.8),0,2.431,.249,.052,f?.019:.014,.02);
if(o.beard){const c=o.beard;E(c,0,2.385,.1,.17,.095,.165);for(const s of[-1,1]){Q(c,s*.17,2.45,.1,.075,.13,.09,0,s*.45);Q(c,s*.236,2.54,.04,.025,.085,.045);Q(c,s*.038,2.475,.268,.045,.014,.018,0,s*-.3)}}
if(st!='bald'&&st!='mohawk'){
 H(h,0,2.655,-.02,.272,.265,.29,-.42);E(h,0,2.805,.015,.228,.115,.245);E(h,0,2.6,-.085,.258,.235,.205);
 if(st!='afro'){for(let i=0;i<9;i++){const t=(i-4)/4;Q(i%3?h:h2,t*.16-.02,2.85-t*t*.07,.11-Math.abs(t)*.035,.07,.038,.155,.3,t*-.5+.18)}
  for(let i=0;i<7;i++){const t=(i-3)/3;Q(i%2?h3:h,t*.2,2.75-t*t*.05,-.255+t*t*.09,.05,.15,.045,.3,t*.3)}}
 for(const s of[-1,1]){Q(h,s*.245,2.69,.075,.035,.085,.09,0,s*.15);Q(h3,s*.248,2.6,.085,.017,.075,.03);Q(h,s*.24,2.7,-.09,.05,.13,.12)}
 if(st=='long'){E(h,0,2.46,-.17,.25,.3,.12);for(const s of[-1,1]){Q(h,s*.243,2.55,-.01,.058,.2,.11,0,s*.04);Q(h2,s*.265,2.34,-.02,.052,.19,.09,0,s*-.12);Q(h,s*.25,2.19,.005,.04,.13,.06,0,s*.2)}
  for(let i=0;i<7;i++){const x=(i-3)*.072;Q(i%3==1?h2:i%3?h3:h,x,2.34+Math.abs(x)*.3,-.24+x*x*1.2,.045,.27,.05,-.06,x*.3)}}
 if(st=='pony'){E(o.c2,0,2.73,-.28,.075,.055,.055);[[2.74,-.32,.09],[2.62,-.39,.1],[2.47,-.41,.085],[2.33,-.39,.062],[2.23,-.36,.038]].forEach(([y,z,r],i)=>{Q(i%2?h2:h,0,y,z,r,r*1.35,r*.85,.2,0);for(const s of[-1,1])Q(h3,s*r*.55,y-.02,z,r*.5,r*1.2,r*.6,.2,s*.15)})}
 if(st=='bun'){E(h,0,2.945,-.13,.12,.105,.12);for(let i=0;i<8;i++){const a=i*.785;E(i%2?h2:h3,Math.cos(a)*.085,2.945+Math.sin(a)*.04,-.13+Math.sin(a)*.085,.05,.045,.05)}}
 if(st=='afro'){E(h,0,2.8,-.08,.34,.28,.3);for(let i=0;i<70;i++){const y=1-i/69*1.45,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.4,x=Math.cos(a)*r*.34,z=Math.sin(a)*r*.31-.08,yy=2.8+y*.28;if(z>.12&&yy<2.8)continue;E(i%4?h:h2,x,yy,z,.075,.072,.075)}}
 if(st=='locks')for(const s of[-1,1])for(let i=0;i<6;i++){const x=s*(.255-i*i*.004),z=.09-i*.073;for(let k=0;k<5;k++)E(k%2?h:h3,x*(1+k*.03),2.66-k*.085-(i%2)*.02,z-k*.008,.033,.055,.033)}
}
if(st=='mohawk'){H(h3,0,2.655,-.02,.262,.248,.278,-.42);for(let i=0;i<9;i++){const a=.85-i*.34;Q(i%2?o.c:shade(o.c,1.25),0,2.62+Math.cos(a)*.31,Math.sin(a)*.3-.02,.035,.11,.05,a,0)}}
if(o.hat&&st!='afro'){if(o.hat=='cap'){H(o.c2,0,2.74,-.01,.288,.225,.308,-.1);E(o.c2,0,2.758,.3,.165,.018,.15);E(o.c,0,2.965,-.03,.028,.018,.028);T(shade(o.c2,.7),0,2.75,-.01,.292,.292,.028,1.07)}
if(o.hat=='beanie'){H(o.c2,0,2.72,-.02,.292,.31,.31,-.15);T('#f4f4f4',0,2.75,-.02,.285,.29,.07,1.06);E('#f4f4f4',0,3.04,-.06,.065,.065,.065)}
if(o.hat=='sun'){T('#f2d492',0,2.8,0,.5,.52,.035);H('#f2d492',0,2.81,0,.28,.24,.29);T(o.c,0,2.84,0,.275,.28,.06)}
if(o.hat=='cowboy'){T('#8a5a3b',0,2.82,0,.47,.49,.045);T('#8a5a3b',0,2.96,0,.22,.27,.26);T('#2a1c14',0,2.87,0,.272,.277,.06)}}
if(o.glasses){for(const s of[-1,1]){B('#101218',s*.1,2.617,.292,.135,.072,.012);B('#101218',s*.215,2.63,.15,.012,.014,.27)}B('#101218',0,2.64,.295,.07,.015,.012)}}
function npcParts(o){const f=!!o.f,fat=!!o.fat,sk=o.skin,v=o.v??=Math.random()*4|0,P=[],
E=(c,x,y,z,a,b,d,t=P)=>t.push(['E',c,x,y,z,a,b,d,0]),T=(c,x,y,z,rt,rb,h,s=1,t=P)=>t.push(['T',c,x,y,z,rt,rb,h,s]),B=(c,x,y,z,a,b,d,rz=0,t=P)=>t.push(['B',c,x,y,z,a,b,d,rz]),
L=(c,x,y,z,pts,sx=1,sz=1,t=P)=>t.push(['L',c,x,y,z,pts,sx,sz]),R=(c,x,y,z,a,b,d,t=P)=>t.push(['R',c,x,y,z,a,b,d]);
const bare=o.top=='bare'||o.top=='bikini',suit=o.top=='suit',hood=o.top=='tee'&&!o.plain&&!o.jacket&&v==2,top=o.jacket||(suit?'#2b3145':bare?sk:o.c),
legC=suit?'#2b3145':o.bottom=='jeans'?o.pants||'#31528c':o.c2,hips=o.top=='dress'||o.bottom=='bikini'||o.bottom=='trunks'?o.c:legC,
sw=f?.335:fat?.5:.45,ww=f?.215:fat?.47:.29,hw=f?.32:fat?.47:.31,d=fat?.8:.6,m=(sw+ww)/2;
/* tułów: jeden gładki profil od talii po kark */
const prof=[[ww,1.34],[ww*1.03,1.45],[m*.98,1.66],[sw*.94,1.84],[sw,2.0],[sw*.98,2.1],[sw*.82,2.18],[sw*.52,2.235],[.11,2.29]];
L(o.top=='tank'?o.c:top,0,0,0,prof,1,d);
L(hips,0,0,0,[[0,1.02],[hw*.7,1.04],[hw*.96,1.13],[hw,1.21],[ww*1.08,1.31],[ww*1.005,1.37]],1,d*1.04);
for(const s of[-1,1])E(hips,s*hw*.42,1.14,-hw*d*.5,hw*.46,.11,hw*.32);
if(f&&!suit)for(const s of[-1,1])E(o.top=='bikini'?o.c:o.top=='tank'?o.c:top,s*.095,1.88,m*d*.6,.13,.11,.085);
if(o.top=='bikini')B(o.c,0,1.9,0,sw*1.9,.07,sw*d*2.02);
if(o.top=='dress')L(o.c,0,0,0,[[.47,.7],[.43,.82],[.37,1.0],[hw*1.03,1.2],[ww*1.02,1.38]],1,.8);else if(o.bottom=='skirt')L(o.c2,0,0,0,[[.4,.86],[.38,.95],[hw*1.06,1.2],[ww*1.07,1.37]],1,.8);
const R_=y=>{let i=1;while(i<prof.length-1&&y>prof[i][1])i++;const[a,b]=prof[i-1],[c,e]=prof[i];return a+(c-a)*Math.max(0,Math.min(1,(y-b)/(e-b)))},Z=y=>R_(y)*d,band=(c,y,h)=>T(c,0,y,0,R_(y+h/2)*1.02,R_(y-h/2)*1.02,h,d),fz=Z(1.95);
if(o.jacket||suit){for(let i=0;i<6;i++){const y=1.55+i*.11;B('#f4f4f4',0,y,Z(y)-.012,.05+i*.022,.115,.035)}if(suit)for(let i=0;i<5;i++){const y=1.62+i*.11;B(o.c2,0,y,Z(y)-.006,.05,.115,.035)}
for(const s of[-1,1])E(suit?'#1b2030':o.jacket,s*.09,2.19,Z(2.16)-.01,.075,.04,.05)}
else if(!bare){E(o.c2,0,2.262,0,.135,.035,.12);
if(o.top=='tee'&&!o.plain){if(v==0){band(o.c2,1.66,.07);band(o.c2,1.84,.07)}else if(v==1)E(o.c2,0,1.86,Z(1.86)-.015,.11,.11,.022);else if(v==3)E(o.c2,-.14,1.96,Z(1.96)-.012,.055,.055,.02)}
if(o.top=='hawaii'){band(o.c2,1.5,.06);for(const s of[-1,1])E(o.c2,s*.1,2.19,Z(2.16)-.01,.09,.04,.05)}}
if(hood){E(o.c,0,2.22,-.17,.24,.1,.14);for(const s of[-1,1])T('#e8e8e8',s*.06,2.01,Z(2.01)+.006,.009,.009,.24);band(o.c,1.38,.08)}
if(o.belt&&o.top!='dress'){T('#2a1c14',0,1.36,0,ww*1.05,ww*1.05,.08,d);B('#e0b84a',0,1.36,ww*d*1.05+.01,.1,.08,.03)}
if(o.chain||o.neck)for(let i=-8;i<=8;i++){const t=Math.abs(i)/8,y=1.95+.29*t*t;E('#e8b923',i*.019,y,Z(y)+.012,.017,.017,.014)}
if(o.bag=='pack'){const bz=-sw*d-.12,pc=o.c2,pd=shade(pc,.75),dk='#22222a',zip='#c9ced6';
R(pc,0,1.82,bz,.25,.36,.15);R(pd,0,2.07,bz-.035,.225,.11,.14);R(pc,0,1.67,bz-.13,.19,.16,.075);R(dk,0,1.49,bz,.23,.05,.14);
B(zip,0,1.775,bz-.206,.27,.012,.012);B(zip,0,1.985,bz-.168,.3,.012,.012);B(zip,.12,1.75,bz-.212,.016,.055,.012);R(dk,0,1.675,bz-.206,.07,.035,.01);
for(const s of[-1,1]){R(pd,s*.255,1.66,bz,.06,.14,.1);T('#4cb8e0',s*.27,1.83,bz,.035,.04,.14);T(dk,s*.27,1.915,bz,.022,.022,.035);
const x=s*Math.min(.21,sw*.62),way=[[x,2.12,bz+.07],[x,2.235,-sw*d*.75],[x,2.27,0],[x,2.19,Z(2.19)+.008],[x,2.02,Z(2.02)+.012],[x,1.84,Z(1.84)+.012],[x*1.3,1.68,Z(1.68)*.86],[x*1.45,1.57,.02],[x,1.54,bz+.1]];
for(let i=1;i<way.length;i++)for(let k=0;k<5;k++){const t=k/5,[a,b,c]=way[i-1],[p,q,r]=way[i];E(dk,a+(p-a)*t,b+(q-b)*t,c+(r-c)*t,.034,.034,.019)}
B(zip,x,1.9,Z(1.9)+.028,.05,.028,.012)}
B(dk,0,1.96,Z(1.96)+.012,Math.min(.42,sw*1.24),.024,.012);T(dk,0,2.21,bz,.05,.05,.025,.4)}
headList(o,P);
/* nogi: udo, kolano, łydka, kostka */
const long=o.bottom=='jeans'||o.bottom=='pants'||suit,lc=long?legC:sk,lr=f?.14:fat?.19:.155,shoe=o.shoe||(suit?'#15151a':f?o.c:v%2?'#f4f4f4':'#23252e'),G=[],k=lr*(long?1.05:1);
L(lc,0,0,0,[[lr*.68,-.57],[lr*.7,-.5],[lr*.86,-.36],[lr,-.18],[lr*1.02,-.05],[lr*.9,.04],[0,.09]],1,1.04,G);
if(!long){E(lc,0,-.3,.022,lr*.74,.2,lr*.76,G);E(lc,0,-.535,.05,lr*.36,.06,lr*.3,G)}
E(lc,0,-.555,0,k*.67,k*.72,k*.69,G);
L(lc,0,0,0,long?[[lr*.54,-1.01],[lr*.56,-.94],[lr*.6,-.82],[lr*.74,-.68],[lr*.69,-.575]]:[[lr*.38,-1.02],[lr*.37,-.95],[lr*.47,-.85],[lr*.68,-.71],[lr*.7,-.64],[lr*.64,-.575]],1,1,G);
E(lc,0,-.715,-.028,lr*(long?.64:.66),.14,lr*.66,G);
if(o.bottom=='shorts'&&o.top!='dress')L(legC,0,0,0,[[lr*.92,-.4],[lr*1.04,-.22],[lr*1.1,-.04],[lr*.94,.05],[0,.1]],1,1.06,G);
if(!long&&o.bottom!='bikini')T('#f4f4f4',0,-.985,0,lr*.46,lr*.44,.09,1,G);
if(long)T(shade(lc,.8),0,-.99,0,lr*.58,lr*.58,.05,1,G);
R(shoe,0,-1.065,.065,.108,.07,.2,G);R(shoe,0,-1.02,-.005,.092,.075,.11,G);E(shoe,0,-1.07,.2,.1,.062,.09,G);R('#e9e9ee',0,-1.12,.07,.115,.03,.215,G);
if(!suit){for(const s of[-1,1])B(o.c2,s*.104,-1.055,.07,.012,.028,.17,0,G);for(let i=0;i<3;i++)B('#d8d8de',0,-.988-i*.012,.1+i*.035,.1,.01,.016,0,G)}
if(!f&&!long){const hc=tmpC.set(sk).lerp(new THREE.Color(o.hair),.65).getStyle(),top_=o.bottom=='shorts'?-.42:-.1;for(let i=0;i<170;i++){const y=-.96+Math.random()*(top_+.96),a=Math.random()*6.283,
rr=lr*(y>-.36?.93:y>-.5?.76:y>-.575?.68:y>-.82?.68:y>-.9?.46:.39),z0=y<-.62&&y>-.82&&Math.sin(a)<0?-.028*-Math.sin(a):0;
G.push(['W',hc,Math.cos(a)*rr,y,Math.sin(a)*rr*1.03+z0,.0017,.018+Math.random()*.016,Math.cos(a),Math.sin(a)])}}
/* ręce: bark, biceps, triceps, przedramię, dłoń */
const ar=f?.084:fat?.135:.108,mu=f?.6:1,long_=o.jacket||suit||hood,noSl=bare||o.top=='tank'||o.top=='dress',us=long_?top:sk,arm=s=>{const A=[];
E(long_?top:sk,-s*ar*.25,-.045,0,ar*1.08,ar*1.12,ar*1.02,A);
L(us,0,0,0,[[ar*.6,-.52],[ar*.74,-.43],[ar*.9,-.3],[ar*.93,-.2],[ar*.96,-.08],[ar*.75,.03],[0,.07]],1,1,A);
E(us,0,-.27,ar*.3*mu,ar*.76,.13,ar*(.62+.14*mu),A);E(us,0,-.21,-ar*.3*mu,ar*.72,.15,ar*.66,A);
if(!long_&&!noSl)L(o.c,0,0,0,[[ar*1.12,-.23],[ar*1.22,-.12],[ar*1.36,-.02],[ar*1.05,.075],[0,.115]],1,1.02,A);
E(us,0,-.51,0,ar*.66,ar*.72,ar*.66,A);
L(long_?top:sk,0,0,0,[[ar*.45,-.94],[ar*.47,-.88],[ar*.6,-.78],[ar*.82,-.65],[ar*.78,-.57],[ar*.64,-.5]],1,.94,A);
E(long_?top:sk,s*ar*.16,-.62,0,ar*.66,.1,ar*.74,A);
if(long_)T(o.jacket?'#f4f4f4':o.c2,0,-.92,0,ar*.56,ar*.56,.05,1,A);
E(sk,0,-.95,0,ar*.34,.06,ar*.46,A);R(sk,0,-1.008,0,ar*.34,.068,ar*.7,A);
for(let i=0;i<4;i++){const z=(i-1.5)*ar*.35,l=i==1||i==2?.096:.078,w=ar*(i==3?.15:.175),y=-1.064;
T(sk,0,y-l*.3,z,w,w*.92,l*.6,1,A);E(sk,0,y-l*.58,z,w*.93,w,w*.93,A);T(sk,-s*w*.45,y-l*.8,z,w*.9,w*.8,l*.45,1,A);E(sk,-s*w*.8,y-l,z,w*.8,w,w*.8,A)}
E(sk,-s*ar*.15,-.99,ar*.5,ar*.3,.05,ar*.32,A);T(sk,-s*ar*.22,-1.03,ar*.72,ar*.24,ar*.2,.08,1,A);E(sk,-s*ar*.25,-1.07,ar*.76,ar*.2,ar*.2,ar*.2,A);T(sk,-s*ar*.32,-1.093,ar*.76,ar*.19,ar*.15,.05,1,A);E(sk,-s*ar*.35,-1.118,ar*.76,ar*.15,ar*.17,ar*.15,A);
if(o.tattoo)B('#2f4146',0,-.68,ar*.82,ar,.16,.02,0,A);return A};
return{x:f?.15:.18,ax:sw+ar*.45,body:P,leg:G,arms:[arm(-1),arm(1)]}}
