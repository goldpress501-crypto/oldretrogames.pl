function deal(){if(job)return;const stick=new THREE.Group(),p=new THREE.Mesh(new THREE.CylinderGeometry(.035,.022,.34,8),new THREE.MeshLambertMaterial({color:0xe9dcb8})),tip=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),new THREE.MeshBasicMaterial({color:0xff6a1f}));p.rotation.x=Math.PI/2;tip.position.z=.18;stick.add(p,tip);let t=0;
job={car:null,q:[{d:2,start(){rest();say('Yung Adisz: „Zawsze mogę kupić zioło?”',2)}},{d:1.6,start(){say('Diler: „Ta, trzymaj.”',1.6)}},
{d:4,start(){money-=100;save();sc.add(stick);say('Odpalasz blanta…',2)},tick(u,dt){const h=.5+.5*Math.sin(u*Math.PI*4-1.5);arm(-.5-.9*h,-1.4-.9*h);const d=.4+(1-h)*.2;stick.position.set(pos.x+Math.sin(face)*d,1.9+h*.55,pos.z+Math.cos(face)*d);stick.rotation.y=face;tip.scale.setScalar(.8+h*.7);if((t-=dt)<0){t=.12;puffFx(new V3(stick.position.x,stick.position.y+.1,stick.position.z),0xdddddd,.08+(1-h)*.14,1,R(-.2,.2),.7,R(-.2,.2))}},end(){sc.remove(stick);rest();trip()}}]}}
/* kasjer w MEGA PERŁA */
{const q=person({...look(false),f:false,skin:'#f1c9a5',hair:'#4a2a14',style:'short',top:'tee',c:'#ffffff',c2:'#14213d',bottom:'jeans',hat:null,glasses:false,bag:0,neck:false,belt:false,v:9});
{const k=new Bag();k.box('#1f7a47',0,1.6,.285,.58,.78,.05);k.box('#1f7a47',0,1.12,.3,.66,.34,.05);for(const e of[-1,1]){k.box('#1f7a47',e*.2,2.1,.28,.07,.3,.04);k.ball('#8a1c1c',e*.08,2.14,.3,.07,1.2,.8,.5)}k.ball('#c1121f',0,2.14,.32,.045);
k.box('#e0b84a',-.15,1.86,.32,.2,.09,.02);k.box('#f4f4f4',0,1.12,.33,.4,.02,.02);
for(const e of[-2,-1,0,1,2])k.box('#8a2b2b',e*.035,2.43+e*e*.011,.292,.045,.026,.02);for(const e of[-1,1]){k.ball('#e79a8f',e*.17,2.49,.245,.05,1,.7,.4);k.ball('#fff',e*.1+.012,2.612,.3,.009)}
k.add(GEO.half,'#4a2a14',.04,2.8,.06,.24,.16,.24,-.25,0,-.15);k.mesh(VC,q.g)}sc.add(q.g);q.g.position.set(-652,.1,29.9);q.g.rotation.y=Math.PI;
const b=new Bag();b.box('#22252c',-650.3,1.85,28.7,.8,.3,.6);b.box('#22252c',-650.3,2.25,28.9,.7,.5,.1);b.box('#7dff9b',-650.3,2.25,28.83,.58,.38,.02);b.box('#555b66',-652,1.73,28.5,1.6,.05,.55);
b.box('#9aa0aa',-654,1,31.6,2,1.8,.8);for(let k=0;k<5;k++)b.add(GEO.cyl,'#a8321e',-654.6+k*.3,1.98,31.6,.08,.6,.08,1.571);for(let k=0;k<3;k++)product(b,[10,11,8][k],-649+k*.55,1.72,28.7);b.mesh(VC,sc);
const d=new Bag(),hd=new THREE.Group();d.add(GEO.cyl,'#d9984a',0,0,0,.11,.6,.11,0,0,1.571);d.add(GEO.cyl,'#a8321e',0,.09,0,.065,.74,.065,0,0,1.571);d.box('#ffd23f',0,.16,0,.55,.025,.03);d.mesh(VC,hd);hd.position.set(-652,1.86,28.5);sc.add(hd);
rob.q=q;let hi=false,up=false;setInterval(()=>{const sc_=rob.alarm||(rob.inMega(pos)&&!drive&&weapon!='fist');
for(const m of rob.staff||[])m.arms.forEach(a=>a.rotation.x=sc_?-2.8:0);
if(rob.state==1||rob.state==2)return;if(sc_){up=true;q.arms.forEach(a=>a.rotation.x=-2.8);return}if(up){up=false;q.arms.forEach(a=>a.rotation.x=0)}const near=Math.hypot(pos.x+652,pos.z-27)<6;hd.visible=dog==2&&near;if(paused)return;const t=performance.now()/1000,work=dog==1&&near;
q.g.rotation.y+=((work?0:Math.PI)-q.g.rotation.y)*.2;q.arms.forEach((a,i)=>a.rotation.x=work?-1.2+Math.sin(t*9+i*3)*.3:dog==2&&near?-.8:Math.sin(t*1.5+i)*.04);if(near&&!work&&dog!=2&&t%6<1.6){q.arms[1].rotation.x=-2.5;q.arms[1].rotation.z=.12+.45+Math.sin(t*11)*.3}else q.arms[1].rotation.z=.12;
if(near&&!hi&&!dog)say('Kasjer: „Dzień dobry! Miło Pana widzieć. Hot dog przy kasie (F), reszta na półkach.”',3.5);hi=near},50)}
/* dach MEGA PERŁY: obrys zgodny ze ścianami */
const megaRoof=new THREE.Group();{const P=[[-13,16],[13,16],[17,20],[17,41.5],[12.5,46],[-12.5,46],[-17,41.5],[-17,20]].map(([x,z])=>[x-640,z]),sh=new THREE.Shape();P.forEach(([x,z],i)=>sh[i?'lineTo':'moveTo'](x,-z));
const flat=(geo,mat,y)=>{const m=new THREE.Mesh(geo,mat);m.rotation.x=-Math.PI/2;m.position.y=y;megaRoof.add(m)};
flat(new THREE.ExtrudeGeometry(sh,{depth:.25,bevelEnabled:false}),new THREE.MeshLambertMaterial({color:0x9a968c}),6.02);flat(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:0xe6e1d3,side:THREE.DoubleSide}),5.99);
const b=new Bag(),n=new Bag();P.forEach(([x,z],i)=>{const[u,v]=P[(i+1)%P.length];b.add(GEO.box,'#2f7a4a',(x+u)/2,6.4,(z+v)/2,Math.hypot(u-x,v-z)+.4,.6,.5,0,-Math.atan2(v-z,u-x),0)});
for(let x=-649;x<=-631;x+=9)for(let z=23;z<=41;z+=6)n.box('#ffffff',x,5.95,z,3.2,.05,.8);b.mesh(VC,megaRoof);n.mesh(NEON,megaRoof);sc.add(megaRoof);megaRoof.traverse(o=>o.castShadow=false)}
setInterval(()=>{megaRoof.visible=fp||!!drive||!rob.inMega(pos)},100);
/* MEGA PERŁA: szklane drzwi, dekoracje i muzyczka */
{const b=new Bag(),n=new Bag();
const glass=new THREE.MeshPhongMaterial({color:0xbfeaff,transparent:true,opacity:.2,shininess:90,side:THREE.DoubleSide,depthWrite:false});
const pane_=(w,h,x,y,z,par=sc)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),glass);m.position.set(x,y,z);par.add(m)};
for(const e of[-1,1]){const cx=-640+e*5.65;pane_(6.7,3.7,cx,2.25,16);for(const k of[-3.35,-1.12,1.12,3.35])b.box('#2f3b46',cx+k,2.25,16,.12,3.9,.18);b.box('#2f3b46',cx,.35,16,6.8,.3,.22);b.box('#2f3b46',cx,4.15,16,6.8,.16,.2);solids.push({x:cx,z:16,w:3.38,d:.2})
b.box('#2f3b46',-640+e*2.3,2.25,16,.16,3.9,.26)}
n.box('#ffd23f',-640,4.22,15.82,4.7,.12,.06);
const leaves=[-1,1].map(e=>{const g=new THREE.Group(),d=new Bag();for(const x of[-1.08,1.08])d.box('#d9dce6',x,2.2,0,.1,3.7,.09);for(const y of[.42,1.9,4])d.box('#d9dce6',0,y,0,2.22,y==1.9?.07:.14,.09);d.box('#39404f',-e*.86,2.1,-.08,.07,.9,.07);d.mesh(VC,g);pane_(2.1,3.6,0,2.2,0,g);g.position.set(-640+e*1.12,0,16.14);sc.add(g);return g});
const door={x:-640,z:16,w:2.3,d:.2};solids.push(door);let open=0,was=false;
setInterval(()=>{if(paused)return;const v=drive?drive.g.position:pos,near=!drive&&Math.abs(v.x+640)<4.5&&Math.abs(v.z-16)<5;if(near!=was){was=near;if(audio(),AC){tone(near?660:880,AC.currentTime,.18,'sine',.12);tone(near?880:660,AC.currentTime+.16,.3,'sine',.12)}}
open=Math.max(0,Math.min(1,open+(near?.09:-.07)));leaves.forEach((g,i)=>g.position.x=-640+(i?1:-1)*(1.12+open*2.05));door.x=open>.55?1e6:-640},30);
/* znak, wycieraczka, donice, balony */
b.box('#8a1c1c',-640,.1,14.4,4.4,.05,1.7);b.box('#c9a54a',-640,.13,14.4,3.8,.02,1.2);
for(const e of[-1,1]){const x=-640+e*3.5;b.cyl('#b5623a',x,.6,14.7,.55,1);for(let i=0;i<14;i++)b.ball(['#2f9e54','#45b566','#ff6fb5','#ffd23f'][i%4],x+Math.cos(i*2.4)*.38,1.2+i*.07,14.7+Math.sin(i*2.4)*.38,i%4>1?.17:.33);
for(let k=0;k<4;k++){const bx=-640+e*(9.6+(k%2)*.5),y=4.6+k*.45;b.ball(['#ff4f87','#ffd23f','#4cf0ff','#7dff9b'][k],bx,y,15.4+(k%3)*.2,.4,1,1.2,1);b.box('#555b66',bx,y/2,15.4+(k%3)*.2,.025,y-.5,.025)}}
/* podłoga w kratkę */
for(let i=0;i<22;i++)for(let j=0;j<20;j++)b.box((i+j)%2?'#f4efe2':'#d8cdb4',-656.2+i*1.54,.085,16.8+j*1.49,1.54,.02,1.49);
/* girlandy i lampki */
[20,26,40].forEach((z,r)=>{for(let i=0;i<48;i++){const x=-656.4+i*.7,y=5.5-Math.sin((i%12)/11*Math.PI)*.55;b.add(GEO.cone,['#ff4f87','#ffd23f','#22c1c3','#7dff9b','#b45cff'][(i+r)%5],x,y-.2,z,.22,.42,.04,Math.PI,0,0);b.box('#39404f',x,y+.03,z,.72,.025,.025);if(i%2)n.ball(['#fff1c0','#ffc2dd','#c2f4ff'][i%3],x,y+.12,z,.09)}});
for(const x of[-650,-640,-630])for(const z of[23,32,41]){b.box('#2f3440',x,5.9,z,.04,.8,.04);b.add(GEO.cone,'#2f7a4a',x,5.45,z,.55,.35,.55);n.ball('#fff6d8',x,5.25,z,.2)}
const board=(t,x,y,z,w,h,bg,ry=Math.PI)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),paint(512,Math.round(512*h/w),(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle='#fff';c.lineWidth=10;c.strokeRect(10,10,W-20,H-20);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';const L=t.split('|');L.forEach((l,i)=>{c.font='900 '+Math.round(Math.min(H/(L.length+.7),90))+'px Impact,sans-serif';c.fillText(l,W/2,H*(i+1)/(L.length+1),W-50)})}));m.material.side=THREE.DoubleSide;m.position.set(x,y,z);m.rotation.y=ry;sc.add(m)};
board('PIECZYWO',-645,4.3,27.6,3.4,.8,'#c2703a');board('PRZEKĄSKI',-637,4.3,27.6,3.4,.8,'#c1121f');board('NAPOJE',-629,4.3,27.6,3.4,.8,'#1d4ed8');
board('WITAMY U|TOMASZA PERŁY',-640,3.9,45.55,9,2.2,'#14213d');board('🌭 HOT DOG|12 $',-649.6,3.9,45.55,5,2.2,'#a8321e');board('PROMOCJA!|2 + 1 GRATIS',-631,3.9,45.55,6,2.2,'#7b2cbf');
board('MEGA PERŁA  •  OTWARTE 24H',-640,5.25,15.6,16,1.4,'#14213d');
/* stoiska z owocami i wózki */
{const sg=new THREE.SphereGeometry(.18,20,14),M_=c=>new THREE.MeshPhongMaterial({color:c,shininess:35,specular:0x333333}),stem=M_(0x4a3216),leaf=M_(0x3f9b3a),box=(c,x,y,z,w,h,d)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M_(c));o.position.set(x,y,z);sc.add(o)};
for(const[z,c]of[[25.5,0xff8a12],[22,0xc81d25]]){const x=-627,m=M_(c);box(0x5a3a1e,x,.6,z,2.3,.8,1.5);
for(const h of[.35,.65,.95,1.22]){for(const e of[-1,1]){box(0xb9854e,x,h,z+e*.78,2.44,.2,.07);box(0xb9854e,x+e*1.2,h,z,.07,.2,1.5)}}for(const e of[-1,1])for(const f of[-1,1])box(0x8a5a30,x+e*1.2,.72,z+f*.78,.13,1.35,.13);
for(const[ny,nx,nz]of[[0,6,4],[1,5,3],[2,4,2]])for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const o=new THREE.Mesh(sg,m),px=x+(i-(nx-1)/2)*.36,py=1.2+ny*.25,pz=z+(j-(nz-1)/2)*.35;o.position.set(px,py,pz);o.scale.y=.93;sc.add(o);if(ny==2){box(0x4a3216,px,py+.18,pz,.025,.06,.025);const l=new THREE.Mesh(sg,leaf);l.position.set(px+.07,py+.18,pz);l.scale.set(.5,.08,.25);sc.add(l)}}}}
for(const z of[19,21.2]){b.box('#b9bec7',-655,.95,z,1,.55,1.5);b.box('#39404f',-655,.66,z,.9,.04,1.4);b.box('#e63946',-655,1.35,z-.82,1,.07,.07);for(const e of[-.4,.4])for(const d of[-.55,.55])b.ball('#222831',-655+e,.2,z+d,.12)}
solids.push({x:-627,z:22,w:1.2,d:.8},{x:-627,z:25.5,w:1.2,d:.8},{x:-655,z:20.1,w:.55,d:1.9});
/* głośniki i nutki */
for(const x of[-656.3,-623.7]){b.box('#14161c',x,4.6,22,.6,1,.8);n.ball('#4cf0ff',x+(x<-640?.34:-.34),4.6,22,.2,.3,1,1)}
b.mesh(VC,sc);n.mesh(NEON,sc);
const note=paint(64,64,c=>{c.fillStyle='#ffd23f';c.font='bold 56px sans-serif';c.textAlign='center';c.fillText('♪',32,52)});note.transparent=true;
const notes=[...Array(6)].map((_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.6,.6),note);sc.add(m);return m});
setInterval(()=>{const t=performance.now()/1000,on=Math.hypot(pos.x+640,pos.z-31)<30;notes.forEach((m,i)=>{m.visible=on;const u=(t*.35+i/6)%1;m.position.set((i%2?-623.9:-656.1)+Math.sin(u*9+i)*.3*(1),4.8+u*1.8,22+Math.sin(u*7)*.5);m.scale.setScalar(Math.sin(u*Math.PI));m.quaternion.copy(cam.quaternion)})},40)}
/* muzyczka w sklepach spożywczych */
{let next_=0,i=0;const CH=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],MEL=[0,null,1,2,null,1,0,null,2,null,1,null,2,1,0,null];
setInterval(()=>{if(!AC||!started||drive||(paused&&!panel))return;const sh=shopAt(pos),inside=(Math.abs(pos.x+640)<17&&pos.z>16&&pos.z<46)||(sh&&sh.type=='food');if(!inside){next_=0;return}
if(next_<AC.currentTime)next_=AC.currentTime+.05;while(next_<AC.currentTime+.25){const t=next_,k=i%16,c=CH[(i>>4)%4];if(k%8==0)tone(hz(c[0]-24),t,.45,'sine',.2);if(k%8==6)tone(hz(c[2]-24),t,.25,'sine',.13);
if(k%4==2)c.forEach(m=>tone(hz(m),t,.16,'triangle',.045));if(MEL[k]!=null)tone(hz(c[MEL[k]]+12+((i>>6)%2&&k>7?12:0)),t,.3,'triangle',.08);if(k%2==0)noise(t,.03,8000,k%4?.035:.06);next_+=.15;i++}},90)}

/* ładniejsze miasto Tomasza Perły */
{const b=new Bag(),n=new Bag();
/* bramy powitalne */
for(const x of[-692,-546]){for(const e of[-1,1]){b.cyl('#f4efe6',x,3.6,e*8.8,.55,7.2);b.ball('#fff6fb',x,7.9,e*8.8,.7);solids.push({x,z:e*8.8,w:.55,d:.55})}b.box('#14213d',x,7.1,0,.5,1.7,17);for(let z=-8;z<=8;z+=1)for(const y of[6.2,8])n.ball(z%2?'#ffd23f':'#ff4f87',x,y,z,.16);
for(const ry of[1,-1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(16,1.5),paint(1024,96,(c,W,H)=>{c.fillStyle='#14213d';c.fillRect(0,0,W,H);c.fillStyle='#ffd23f';c.font='900 62px Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('✨ MIASTO TOMASZA PERŁY ✨',W/2,H/2+3,W-30)}));m.position.set(x+ry*.27,7.1,0);m.rotation.y=ry*Math.PI/2;sc.add(m)}}
/* fontanna */
{const x=-652,z=-28;b.cyl('#d9d4c7',x,.06,z,7,.1);b.cyl('#c9c2b2',x,.45,z,4.2,.8);b.cyl('#4cc9f0',x,.87,z,3.7,.06);b.cyl('#d9d4c7',x,1.6,z,.55,1.6);b.cyl('#c9c2b2',x,2.45,z,1.6,.25);b.cyl('#4cc9f0',x,2.6,z,1.35,.06);b.cyl('#d9d4c7',x,3.1,z,.25,1);n.ball('#fff6fb',x,3.8,z,.45);solids.push({x,z,w:3.9,d:3.9});
const wm=new THREE.MeshBasicMaterial({color:0xbfefff,transparent:true,opacity:.85}),dg=new THREE.SphereGeometry(.12,6,4),drops=[...Array(70)].map((_,i)=>{const m=new THREE.Mesh(dg,wm);sc.add(m);return m});
setInterval(()=>{if(paused||Math.hypot(pos.x-x,pos.z-z)>110)return;const t=performance.now()/1000;drops.forEach((m,i)=>{const u=(t*.9+i*.137)%1,a=i*2.4,r=.2+u*(2+(i%3)*.5);m.position.set(x+Math.cos(a)*r,3.8+u*2.2-u*u*5.1,z+Math.sin(a)*r)})},33)}
/* pomnik perły w muszli */
{const x=-588,z=-27;b.cyl('#d9d4c7',x,.1,z,6,.15);b.box('#c9c2b2',x,.9,z,3.4,1.6,3.4);b.box('#e0b84a',x,1.0,z+1.72,2.4,.5,.05);for(let i=0;i<9;i++){const a=-1.4+i*.35;b.add(GEO.ball,i%2?'#ff9ec4':'#ffc2dd',x+Math.sin(a)*1.5,2.3+Math.cos(a)*1.5,z-.7,.45,1.6,.25,0,0,-a)}b.ball('#ff9ec4',x,1.9,z,1.7,1,.3,.9);n.ball('#fdf6ff',x,3.1,z,1.15);solids.push({x,z,w:1.8,d:1.8})}
/* rabaty, ławki i drzewka wzdłuż ulicy */
for(let x=-686;x<=-552;x+=12)for(const z of[-12,12]){if(z>0&&x>-662&&x<-586)continue;if(Math.abs(x+620)<9)continue;const px=x+4;b.box('#8a5a3b',px,.3,z+Math.sign(z)*1.6,3,.5,1);for(let i=0;i<14;i++)b.ball(['#ff6fb5','#ffd23f','#ffffff','#b45cff','#ff5d5d','#45b566','#45b566'][i%7],px-1.3+i*.2,.68+(i%2)*.1,z+Math.sign(z)*1.6+(i%3-1)*.25,.22)}
b.mesh(VC,sc);n.mesh(NEON,sc)}
/* MEGA PERŁA: kasy, klienci, ochrona */
{const b=new Bag(),n=new Bag();
/* główna lada */
b.box('#1f7a47',-652,.9,28.17,5.9,1.5,.08);n.box('#ffd23f',-652,1.5,28.11,5.9,.08,.03);b.box('#2b2f3a',-653.4,1.73,28.6,2.2,.06,.6);for(let k=0;k<10;k++)b.box('#4a5060',-654.4+k*.22,1.77,28.6,.04,.01,.56);
b.box('#cfd3dc',-650.3,2.0,28.95,.08,.5,.08);n.box('#4cc9f0',-650.3,2.3,28.55,.3,.18,.02);b.box('#222831',-649.4,1.88,28.35,.28,.3,.18);
/* dwie dodatkowe kasy przy wejściu */
[[-647,1],[-633,2]].forEach(([x,num])=>{b.box('#f4f4f4',x,.6,21.5,1.3,1.1,3.8);b.box('#1f7a47',x,.6,21.5,1.34,.5,3.82);b.box('#2b2f3a',x,1.18,21,.8,.06,2.4);for(let k=0;k<11;k++)b.box('#4a5060',x,1.22,19.9+k*.21,.76,.01,.04);
b.box('#b9bec7',x,1.2,22.7,.7,.1,.6);n.box('#ff3b3b',x,1.26,22.7,.45,.01,.05);b.box('#cfd3dc',x+.45,1.6,23.1,.08,.8,.08);b.box('#14161c',x+.45,2.1,23.1,.1,.55,.8);n.box('#4cc9f0',x+.39,2.1,23.1,.02,.44,.68);b.box('#222831',x-.5,1.35,22.4,.2,.3,.25);
b.box('#cfd3dc',x,2.2,23.35,.07,2,.07);n.ball(num==1?'#7dff9b':'#ffd23f',x,3.3,23.35,.24);for(const k of[0,1,2])b.box(['#d62828','#ffd23f','#2a6fdb'][k],x-.1+k*.12,1.35,20.3+k*.45,.3,.26,.24);
solids.push({x,z:21.5,w:.7,d:1.95,h:1.4});const c=person({...look(false),f:true,style:pick(['pony','bun']),top:'tee',c:'#2f9a5a',c2:'#ffffff',bottom:'jeans',hat:null,glasses:false,bag:0});dressCashier(c);rob.staff=(rob.staff||[]).concat(c);c.g.position.set(x+(num==1?-1.15:1.15),.1,22.5);c.g.rotation.y=num==1?Math.PI/2:-Math.PI/2;sc.add(c.g)});
b.mesh(VC,sc);n.mesh(NEON,sc);
const inMega=v=>Math.abs(v.x+640)<17&&v.z>16&&v.z<46;rob.inMega=inMega;
/* klienci chodzą między regałami, przy broni kucają z rękami w górze */
const PATHS=[[[-650,33],[-650,43]],[[-641,26],[-641,43.5]],[[-641,43.5],[-641,27]],[[-633,27],[-633,43.5]],[[-633,43],[-633,25]],[[-625.6,29],[-625.6,39]],[[-653.6,33],[-653.6,39]],[[-645,25],[-636,25]],[[-643,19],[-637,19]],[[-631,44.3],[-649,44.3]],[[-638,26.5],[-650,26.5]],[[-630.5,19],[-630.5,26]]];
PATHS.forEach((path,i)=>{const m=person(look(false));sc.add(m.g);const p=Object.assign(m,{bx:-640,z0:31,v:0,s:0,ox:0,oz:0,ph:R(0,6),u:Math.random(),way:1,wait:0,path,sp:R(1,1.9),f:false});
p.tick=(p,dt)=>{const g=p.g,[a,c]=p.path,L=Math.hypot(c[0]-a[0],c[1]-a[1]);g.rotation.order='YXZ';const scared=rob.alarm||(inMega(pos)&&!drive&&weapon!='fist');
let move=!scared&&(p.wait-=dt)<=0&&!(Math.hypot(g.position.x-pos.x,g.position.z-pos.z)<1.3);
if(move){p.u+=p.way*p.sp*dt/L;if(p.u>1||p.u<0){p.u=Math.max(0,Math.min(1,p.u));p.way*=-1;p.wait=R(1,4)}}
g.position.set(a[0]+(c[0]-a[0])*p.u,.1,a[1]+(c[1]-a[1])*p.u);g.scale.y=scared?.66:1;p.ph+=dt*(move?p.sp*2.6:1);const sw=move?Math.sin(p.ph)*.5:0;p.legs[0].rotation.x=sw;p.legs[1].rotation.x=-sw;
if(scared){p.arms.forEach(q=>q.rotation.x=-2.8+Math.sin(p.ph*9)*.06)}else{p.arms[0].rotation.x=p.wait>0&&i%2?-1.4:-sw*.7;p.arms[1].rotation.x=sw*.7}
g.rotation.set(0,move?Math.atan2((c[0]-a[0])*p.way,(c[1]-a[1])*p.way):scared?Math.atan2(pos.x-g.position.x,pos.z-g.position.z):i%2?Math.PI/2:-Math.PI/2,0)};peds.push(p)});
/* ochrona */
for(const[x,z]of[[-644,18.3],[-636,18.3],[-649.5,32.5]]){const m=person({...look(false),f:false,style:'short',top:'tee',c:'#171a22',c2:'#e0b84a',bottom:'pants',hat:'cap',glasses:true,bag:0,belt:true});const k=new Bag();k.box('#ffd23f',0,1.95,.29,.4,.13,.03);k.box('#14161c',0,1.95,.31,.3,.05,.01);k.mesh(VC,m.g);
const gun=new THREE.Mesh(new THREE.BoxGeometry(.1,.45,.14),new THREE.MeshLambertMaterial({color:0x111318}));gun.position.y=-.98;m.arms[1].add(gun);sc.add(m.g);m.g.position.set(x,.1,z);
const p=Object.assign(m,{bx:x,z0:z,v:0,s:0,ox:0,oz:0,ph:0,cd:1.2,f:false,guard:true});
p.tick=(p,dt)=>{const g=p.g,v=g.position;g.rotation.order='YXZ';g.scale.setScalar(1.08);v.y=.1;const dx=pos.x-v.x,dz=pos.z-v.z,d=Math.hypot(dx,dz)||1;p.cd-=dt;let move=false,aim=false;
if(rob.alarm&&!drive&&d<45){const from=new V3(v.x,2.2,v.z),to=new V3(pos.x,2+pos.y,pos.z).sub(from),len=to.length(),dr=to.normalize(),h=cast(from,dr,1,len),clear=!((h.wall||h.car)&&h.t<len-1);aim=true;
if(!clear||d>14){const ox=v.x,oz=v.z;v.x+=dx/d*3.5*dt;v.z+=dz/d*3.5*dt;collide(v,.45);if(!inMega(v)){v.x=ox;v.z=oz}move=true}
if(clear&&p.cd<=0){p.cd=R(.8,1.3);const t=new THREE.Mesh(tracerG,tracerM);t.position.copy(from).addScaledVector(dr,len*.5);t.scale.z=Math.min(len,14);t.lookAt(pos.x,2+pos.y,pos.z);sc.add(t);tracers.push({m:t,t:.06});audio();if(AC)gunSound('pistolet');if(Math.random()<.55)hurt(5)}}
else{const hx=p.bx-v.x,hz=p.z0-v.z,hd=Math.hypot(hx,hz);if(hd>.3){v.x+=hx/hd*2*dt;v.z+=hz/hd*2*dt;move=true}}
p.ph+=dt*9;const sw=move?Math.sin(p.ph)*.6:0;p.legs[0].rotation.x=sw;p.legs[1].rotation.x=-sw;p.arms[0].rotation.x=aim?-1.3:-sw;p.arms[1].rotation.x=aim?-1.57:sw;g.rotation.set(0,aim?Math.atan2(dx,dz):move?Math.atan2(p.bx-v.x,p.z0-v.z):Math.PI,0)};
peds.push(p);rob.guards.push(p)}
}
/* torba na łup */
const strap=new THREE.Group();{const k=new Bag(),D='#0b0c0f';for(const z of[-.29,.29])k.add(GEO.box,D,.07,1.81,z,1.12,.09,.035,0,0,-.837);k.box(D,-.3,2.23,0,.11,.05,.6);k.mesh(VC,strap);strap.visible=false;sc.add(strap)}
function wearStrap(){strap.visible=!fp&&!dying;strap.position.copy(pos);strap.rotation.y=face}
/* pakowanie jak w misji 1: sięga do kasetki, wyjmuje plik i wrzuca do torby */
function packPose(k,u,base,side,held,drop){const gi=side>0?0:1,ga=k.arms[gi],key=[[0,0,0,0,0],[.28,-.75,-1.05,-.3,.22],[.4,-.75,-1.15,-.3,.24],[.6,-.05,-2.25,-.1,0],[.72,.55,-1.05,.1,.1],[1,0,0,0,0]];
const j=Math.max(1,key.findIndex(q=>q[0]>=Math.min(1,u))),A=key[j-1],B=key[j],t=ease(Math.max(0,Math.min(1,(u-A[0])/(B[0]-A[0])))),mix=n=>A[n]+(B[n]-A[n])*t;
k.g.rotation.order='YXZ';k.g.rotation.set(mix(4),base+mix(1)*side,0);ga.rotation.set(mix(2),0,mix(3)*-side);k.arms[1-gi].rotation.set(-1.05,0,-.25*side);
if(u>=.34&&u<.68){if(!held.parent)ga.add(held)}else if(held.parent){if(u>=.68){k.g.updateMatrixWorld(true);drop(held.getWorldPosition(new V3()))}held.parent.remove(held)}}
const trash=o=>{sc.remove(o);o.traverse(m=>m.geometry&&m.geometry.dispose())};
function packRest(P){P.k.g.rotation.set(0,P.base,0);P.k.arms.forEach(a=>a.rotation.set(0,0,0))}
function packStart(k,bag,x,y,z,base,size,n){const K=MS.kit,side=base?-1:1,tray=K.tray.clone(),held=K.stack(),zip=K.zip.clone(),pull=K.pull.clone();
bag.position.set(x+.5,y,z);bag.scale.setScalar(size);bag.rotation.set(0,0,0);tray.position.set(x-.75,y-.25,z-side*.25);tray.visible=true;sc.add(tray);held.position.set(0,-1.06,.08);
zip.position.set(0,.715,-.08);pull.position.set(0,.77,-.08);zip.visible=pull.visible=false;bag.add(zip,pull);return{k,bag,base,side,tray,held,zip,pull,size,n,u:0,fly:[],full:0,sq:0,z:0}}
function packStep(P,dt){const b=P.bag;
for(let i=P.fly.length-1;i>=0;i--){const f=P.fly[i];f.u=Math.min(1,f.u+dt/.34);const u=f.u;f.m.position.lerpVectors(f.from,new V3(b.position.x,b.position.y+.22,b.position.z),u);f.m.position.y+=Math.sin(u*Math.PI)*.55;f.m.rotation.set(u*5,u*3,u*2);f.m.scale.setScalar(1-.3*u*u);
if(u>=1){trash(f.m);P.fly.splice(i,1);P.sq=1;P.full++;snd('pack')}}
P.sq=Math.max(0,P.sq-dt*4);const s=P.size+Math.min(.14,P.full*.035),w=Math.sin(P.sq*Math.PI)*.07;b.scale.set(s+w,s-w,s+w);
if(P.n>0){P.u+=dt/1.05;packPose(P.k,P.u,P.base,P.side,P.held,from=>{const m=MS.kit.stack();m.position.copy(from);sc.add(m);P.fly.push({m,from,u:0})});if(P.u>=1){P.u=0;if(!--P.n)packRest(P)}return false}
if(P.fly.length)return false;
if(!P.z){P.tray.visible=false;audio();snd('zip')}P.z=Math.min(1,P.z+dt/.7);P.zip.visible=P.pull.visible=true;P.zip.scale.x=Math.max(.01,P.z);P.zip.position.x=-.46+.46*P.z;P.pull.position.x=-.46+.92*P.z;
P.k.arms.forEach(a=>a.rotation.x=-1.25);return P.z>=1}
function packEnd(P){sc.remove(P.tray);if(P.held.parent)P.held.parent.remove(P.held);P.held.traverse(m=>m.geometry&&m.geometry.dispose());P.fly.forEach(f=>trash(f.m));P.fly=[];packRest(P)}
function lootBag(){const g=new THREE.Group(),b=new Bag(),C='#17181c',C2='#24262d',D='#07080a',h=new THREE.Group(),hb=new Bag();
b.box(C,0,-.06,0,1.06,1,.5);b.add(GEO.cyl,C,0,.44,0,.25,1.06,.25,0,0,Math.PI/2);b.box(C2,0,-.26,-.31,.8,.46,.12);b.box(D,0,-.08,-.38,.66,.035,.02);b.box('#b9bec7',.3,-.13,-.39,.05,.1,.02);b.box(D,0,-.58,0,1.08,.06,.52);
for(const e of[-.32,.32])b.box(D,e,-.04,.3,.15,.96,.08);for(const e of[-.17,.17])b.box(D,e,.73,.1,.05,.1,.07);b.box(D,0,.79,.1,.39,.05,.08);b.box(D,0,.695,-.08,.92,.02,.11);b.mesh(VC,g);
h.visible=false;g.add(h);g.userData.h=h;return g}
function robTick(dt){const q=rob.q,inside=!drive&&rob.inMega(pos),armed_=inside&&weapon!='fist';rob.cool=Math.max(0,rob.cool-dt);
if(armed_&&!rob.alarm&&rob.guards.some(p=>!(p.down>0))){rob.alarm=true;say('🚨 Ochrona: „Rzuć broń!”',2.5);if(!heat)crime(1)}
if(rob.alarm&&!rob.state&&Math.hypot(pos.x+640,pos.z-31)>45)rob.alarm=false;
const down=rob.guards.every(p=>p.down>0),dx=-652-pos.x,dz=29.9-pos.z,d=Math.hypot(dx,dz),looking=(dx*Math.sin(dir)+dz*Math.cos(dir))/(d||1)>.8;
if(down)for(const p of rob.guards)if(rob.state||rob.cool>0)p.down=Math.max(p.down,5);
if(!rob.state){if(rob.anim){packEnd(rob.anim);rob.anim=null}if(armed_&&down&&!rob.cool&&d<11){if(looking&&(drag||gunT>0)){rob.state=1;rob.t=0;rob.bag=lootBag();rob.anim=packStart(q,rob.bag,-652,2.05,28.7,Math.PI,.48,3);sc.add(rob.bag);say('Kasjer: „Spokojnie! Już pakuję!”',3)}else if(msgT<=0)say('🎯 Wyceluj w kasjera (przytrzymaj prawy przycisk myszy)',.6)}return}
rob.t+=dt;const t=rob.t,bag=rob.bag;
if(rob.anim&&rob.state!=1){packEnd(rob.anim);rob.anim=null}
if(rob.state==1){if(!armed_||d>15){rob.state=0;sc.remove(bag);rob.bag=null;say('Kasjer uciekł od kasy z torbą… spróbuj jeszcze raz.',2.5);return}
const packed=packStep(rob.anim,dt);
if((rob.note=(rob.note||0)-dt)<=0){rob.note=.18;audio();if(AC)tone(R(900,1500),AC.currentTime,.06,'triangle',.08)}
if(msgT<=0||Math.random()<.02)say('💰 Pakowanie… '+Math.min(100,t/4*100|0)+'%',.5);
if(packed){rob.state=2;rob.t=0;rob.from=bag.position.clone();say('Kasjer rzuca torbę!',1.5);audio();sfx('door')}return}
if(rob.state==2){const u=Math.min(1,t/.8);q.arms.forEach(a=>a.rotation.x=-2.6+u*2);bag.position.set(rob.from.x+(pos.x-rob.from.x)*u,rob.from.y+(1.4-rob.from.y)*u+Math.sin(u*Math.PI)*2.2,rob.from.z+(pos.z-rob.from.z)*u);bag.rotation.x=u*6.28;
if(u>=1){rob.state=3;MEGA.closed=180;bag.rotation.set(0,0,0);bag.scale.setScalar(.52);const got=680+(Math.random()*5|0)*10;money+=got;save();heat=18;calm=0;copT=0;say('🤑 +$'+got+'! ★★★★ Uciekaj! Policja i wojsko!',5);sfx('click');startChase()}return}
/* uciekasz z torbą na plecach */
bag.visible=!drive;{const sn=Math.sin(face),cs=Math.cos(face);bag.position.set(pos.x-sn*.34+cs*.44,pos.y+1.35,pos.z-cs*.34-sn*.44)}bag.rotation.set(0,face+.8,.2);if(!drive)wearStrap();
if(!heat){sc.remove(bag);rob.bag=null;rob.state=0;rob.alarm=false;rob.cool=90;say('Zgubiłeś pościg. Łup jest Twój!',4)}}
/* radiowozy i wozy wojskowe, które naprawdę gonią */
function startChase(){for(const type of['police','army','police','army','police']){const c=car(pos.x,pos.z+400,0,1,type);c.ai=false;c.chase=true;c.v=0;cars.push(c);rob.chase.push(c);respot(c)}}
function respot(c){for(let i=0;i<40;i++){const a=R(0,6.28),r=R(40,75),q={x:pos.x+Math.sin(a)*r,y:0,z:pos.z+Math.cos(a)*r};if(!collide(q,2)&&onLand(q.x,q.z)){c.g.position.set(q.x,0,q.z);c.a=Math.atan2(pos.x-q.x,pos.z-q.z);c.v=8;c.stuck=0;return}}c.g.position.set(pos.x+45,0,0)}
function chaseTick(dt){if(!rob.chase.length)return;const P=drive?drive.g.position:pos;
for(let i=rob.chase.length-1;i>=0;i--){const c=rob.chase[i],v=c.g.position;
if(c===drive||(job&&job.car===c)){rob.chase.splice(i,1);continue}
if(!heat){if(v.distanceTo(pos)>20){sc.remove(c.g);const k=cars.indexOf(c);if(k>=0)cars.splice(k,1);rob.chase.splice(i,1)}continue}
if(c.wreck)continue;if(!PSR.on||PSR.wait>0){c.g.visible=false;c.held=true;continue}if(c.held){c.held=false;respot(c);c.g.position.x+=(c.g.position.x-pos.x)*.6;c.g.position.z+=(c.g.position.z-pos.z)*.6}c.g.visible=true;const see=sees(v),T_=see?P:PSR.last,dx=T_.x-v.x,dz=T_.z-v.z,d=Math.hypot(dx,dz);if(Math.hypot(P.x-v.x,P.z-v.z)>160){respot(c);continue}
const want=d>(drive?14:9)?Math.min(23,7+d*.55):0,diff=Math.atan2(Math.sin(Math.atan2(dx,dz)-c.a),Math.cos(Math.atan2(dx,dz)-c.a));c.v+=Math.max(-30*dt,Math.min(14*dt,want-c.v));c.a+=Math.max(-1.4*dt,Math.min(1.4*dt,diff))*Math.min(1,c.v/6);
const nx=v.x+Math.sin(c.a)*c.v*dt,nz=v.z+Math.cos(c.a)*c.v*dt,q={x:nx,y:0,z:nz};if(collide(q,1.4)){c.a+=(i%2?1:-1)*2.5*dt;c.v*=Math.pow(.25,dt);c.stuck=(c.stuck||0)+dt}else c.stuck=Math.max(0,(c.stuck||0)-dt);
v.x=q.x;v.z=q.z;c.g.rotation.y=c.a;if(c.stuck>2)respot(c);
for(const o of rob.chase)if(o!==c){const ex=v.x-o.g.position.x,ez=v.z-o.g.position.z,e=Math.hypot(ex,ez);if(e<4&&e>0){v.x+=ex/e*(4-e)*.5;v.z+=ez/e*(4-e)*.5}}
if(drive&&d<3.8){v.x-=dx/(d||1)*(3.8-d);v.z-=dz/(d||1)*(3.8-d);if(c.v>8){dent(drive,.3,-1,10);drive.v*=.75;shake=Math.max(shake,.7);c.v*=.4}}}}
/* koszyk w ręce */
const basket=new THREE.Group(),basketItems=new THREE.Group();sc.add(basket);{const b=new Bag(),R1='#d6202f',R2='#f0454f',D='#23262d';
b.box(R1,0,0,0,.66,.04,.44);
for(const e of[-1,1]){for(let i=0;i<9;i++)b.box(R1,-.32+i*.08,.16,e*.235,.028,.3,.025);for(let i=1;i<5;i++)b.box(R1,e*.345,.16,-.23+i*.092,.025,.3,.028);
b.box(R2,0,.17,e*.237,.69,.028,.028);b.box(R2,e*.347,.17,0,.028,.028,.46);b.box(R2,0,.325,e*.25,.74,.05,.05);b.box(R2,e*.37,.325,0,.05,.05,.54);
for(const f of[-1,1])b.box(R2,e*.34,.16,f*.23,.045,.33,.045);
b.box(D,e*.36,.5,0,.03,.34,.035)}
b.box(D,0,.67,0,.75,.035,.035);b.cyl('#0f1115',0,.67,0,.038,.24,0,0,Math.PI/2);b.mesh(VC,basket);basket.add(basketItems)}
let basketKey='';
function basketModel(b,id,i){const x=-.23+(i%4)*.153,z=-.125+((i/4|0)%3)*.125,y=.2+(i/12|0)*.13,t=(i%3-1)*.25;
const can=(c,h,r)=>{b.cyl(c,x,y,z,r,h);b.cyl('#dfe3ea',x,y+h/2+.008,z,r*.8,.016);b.cyl('#fff',x,y,z,r*1.03,h*.3)};
const bottle=c=>{b.cyl(c,x,y,z,.052,.24);b.cyl(c,x,y+.15,z,.024,.07);b.cyl('#fff',x,y+.19,z,.028,.022);b.cyl('#f4efe6',x,y,z,.054,.08)};
const pack=(c,w,h,d)=>{b.box(c,x,y,z,w,h,d,t);b.box('#fff',x,y+h*.12,z,w*1.02,h*.28,d*1.02,t)};
if(id=='banan')for(let k=-2;k<=2;k++)b.ball('#ffd83a',x+k*.028,y+.07+k*k*.008,z,.033);
else if(id=='jablko'){b.ball('#d62839',x,y+.04,z,.07);b.cyl('#4a2e16',x,y+.12,z,.008,.04)}
else if(id=='arbuz'){b.ball('#2f8f3a',x,y+.05,z,.11);b.ball('#1f6a2a',x,y+.07,z,.095)}
else if(id=='truskawki'){pack('#e8e8e8',.13,.07,.1);for(let k=0;k<4;k++)b.ball('#e01e37',x-.04+k*.027,y+.06,z+(k%2-.5)*.04,.025)}
else if(id=='chleb'){for(let k=-1;k<=1;k++)b.ball('#c98a3f',x+k*.045,y+.05,z,.065);for(let k=-1;k<=1;k++)b.box('#e8b96f',x+k*.045,y+.115,z,.012,.012,.09,.5)}
else if(id=='ser'){pack('#ffcf33',.13,.09,.11);b.ball('#e0a500',x-.03,y+.02,z+.056,.014)}
else if(['piwo','woda','sok','energetyk'].includes(id))bottle({piwo:'#8a4b12',woda:'#6ec6ff',sok:'#ff9f1c',energetyk:'#80d818'}[id]);
else if(id=='cola')can('#c1121f',.17,.052);else if(id=='kawa')can('#7a4a22',.13,.055);else if(id=='zupka')can('#f77f00',.12,.065);
else if(id=='paczek'){b.ball('#d9963c',x,y+.04,z,.07);b.ball('#ff7ab8',x,y+.085,z,.048)}
else pack({szlugi:'#f4f4f4',burger:'#d9963c',hotdog:'#d9963c',pizza:'#e63946',chipsy:'#ffd23f',czekolada:'#5a3420',baton:'#7b2cbf',lody:'#4cc9f0',kurczak:'#c8772e',zelki:'#ff4f87',paluszki:'#2a6fdb',platki:'#3fae62',popcorn:'#e63946',kanapka:'#e9c46a',drozdzowka:'#d9963c',kabanos:'#8d2f23'}[id]||'#3fae62',.12,.19,.085)}
/* ręka trzymająca koszyk w pierwszej osobie */
function basketTick(){const n=inBasket(),on=!drive&&!job&&weapon=='fist'&&n>0&&!rob.bag&&inStore(cartShop);basket.visible=!!on;if(!on)return;
const key=JSON.stringify(cart);if(key!=basketKey){basketKey=key;basketItems.children.forEach(m=>m.geometry.dispose());basketItems.clear();const b=new Bag(),list=[];for(const k in cart)for(let i=0;i<cart[k];i++)list.push(k);list.slice(0,BASKET).forEach((id,i)=>basketModel(b,id,i));b.mesh(VC,basketItems)}
if(fp){if(basket.parent!==cam)cam.add(basket);const bob=Math.sin(walk)*amp*.018,sw=Math.sin(walk*.5)*amp*.022;
basket.scale.setScalar(.72);basket.position.set(.44+sw,-.84+bob,-1.45);basket.rotation.set(.3,-.42,sw);
vArms[0].g.visible=false;const a=vArms[1];a.g.visible=true;a.h.curl(1.5);a.g.scale.setScalar(.72);basket.updateMatrix();a.g.position.set(0,.67,0).applyMatrix4(basket.matrix);a.g.position.x+=.03;a.g.position.z+=.04;a.g.rotation.set(.45,.5,0)}
else{if(basket.parent!==sc)sc.add(basket);basket.scale.setScalar(1);basket.position.set(pos.x-Math.cos(face)*.78+Math.sin(face)*.15,pos.y+.85,pos.z+Math.sin(face)*.78+Math.cos(face)*.15);basket.rotation.set(0,face+Math.PI/2,0)}}
/* druga strona Perły */
{const b=new Bag(),n=new Bag();for(const[x,z]of[[-690,22],[-672,22],[-690,46],[-672,46],[-610,24],[-590,24],[-610,48],[-590,48],[-570,48],[-548,40]]){const c=pick(['#ffb6a3','#a8e6cf','#ffd97d','#b5c7ff','#e8b4f0']);
b.box(c,x,2.6,z,10,5,8);for(const e of[-1,1])b.add(GEO.box,'#8a5a42',x,6,z+e*2.2,11,.3,5,e*.5);b.box('#5a3a28',x,1.5,z-4.05,1.6,2.6,.15);for(const e of[-3,3]){n.box('#ffe6a8',x+e,3,z-4.05,1.8,1.4,.1);b.box('#6b5a45',x+e,3,z-4.14,.12,1.4,.06)}b.box('#70747c',x+3,7,z+1,1,2,1);solids.push({x,z,w:5,d:4,h:6})}
for(const[x,k]of[[-611,[3,4]],[-597,[0,1]]]){b.box('#8a5a30',x,.9,13,6,1,1.6);for(let i=0;i<8;i++)product(b,k[i%2],x-2.5+i*.7,1.4,13);for(const e of[-2.9,2.9])b.cyl('#6b4a2e',x+e,2,13.6,.1,3.4);b.box(k[0]?'#e63946':'#22c1c3',x,3.8,13,6.6,.2,2.6)}
b.mesh(VC,sc);n.mesh(NEON,sc);}
makeWindows();hairDo();
/* pętla */
const onLand=(x,z)=>x>=-310&&x<=392&&Math.abs(z)<=310||x>=328&&x<=392&&Math.abs(z)<=323||x>=-323&&x<=330&&Math.abs(z)<=323&&(x<-309&&Math.abs(z)>12||Math.abs(z)>309&&!(z>0&&Math.abs(x-120)<12))||TOWNS.some(t=>Math.abs(x-t.x)<(t.w||80)+7&&Math.abs(z-t.z)<(t.d||56)+7)||ROADS.some(([a,c,d,e])=>x>=Math.min(a,d)-(a==d?9:0)&&x<=Math.max(a,d)+(a==d?9:0)&&z>=Math.min(c,e)-(c==e?6.5:0)&&z<=Math.max(c,e)+(c==e?6.5:0));
{const b=new Bag(),B=(c,x,y,z,w,h,d)=>b.box(c,x,y,z,w,h,d);
for(const e of[-300,300]){for(let a=-294;a<294;a+=6){if(Math.abs(a-Math.round(a/60)*60)<9)continue;for(const o of[-7.6,7.6]){B('#f7f7f2',e+o,.05,a,.25,.03,6);B('#f7f7f2',a,.05,e+o,6,.03,.25)}for(const o of[-.3,.3]){B('#ffd23f',e+o,.055,a,.16,.03,6);B('#ffd23f',a,.055,e+o,6,.03,.16)}}
for(let a=-270;a<300;a+=60){const x=e+Math.sign(e)*10;b.cyl('#232a33',x,2.6,a,.1,5.2);b.ball('#fff1c0',x,5.3,a,.35)}
for(const d of[1,-1]){const c=car(e-4*d,d*97,d>0?0:Math.PI,9),h=car(d*83,e+4*d,d*Math.PI/2,9);c.lim=[-292,292,e];h.lim=[-292,292,e];for(const q of[c,h]){if(q.home)q.home.lim=q.lim;q.ai=true;cars.push(q)}}}
const wet=(x,z)=>!onLand(x,z),near=(x,z,r)=>[[r,0],[-r,0],[0,r],[0,-r]].some(([u,v])=>onLand(x+u,z+v));let rocks=0,ships=0;const fish=[],fm=new THREE.MeshLambertMaterial({color:0xff9f43}),fg=new THREE.ConeGeometry(.45,1.6,8);
for(let i=0;i<9000&&ships<34;i++){const x=R(-820,820),z=R(-1150,1150);if(!wet(x,z))continue;if(near(x,z,7))continue;else if(ships<34&&!near(x,z,25)){ships++;const c=pick(['#d62828','#1d7ac1','#2f9e54','#ff8a3d']);B('#f4f4f4',x,.6,z,4,1.4,11);B(c,x,1.4,z,4.2,.3,11.2);B('#f4f4f4',x,2.4,z-2,2.6,1.8,3.4);b.cyl('#ddd',x,5,z+2,.15,7);B('#fff',x,5.6,z+3.6,.08,4,3);
if(fish.length<14){const m=new THREE.Mesh(fg,fm);sc.add(m);fish.push({m,x:x+9,z,o:R(0,6)})}}}
b.mesh(VC,sc);(function swim(n){requestAnimationFrame(swim);for(const f of fish){const a=(n/700+f.o)%6.28;f.m.position.set(f.x+Math.cos(a)*3,Math.sin(a)*2.2-.4,f.z);f.m.rotation.z=a+Math.PI}})(0)}
