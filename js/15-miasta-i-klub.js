/* dwa duże miasta */
const CITYB=[],balloons=[];let SLOT=null;
/* Szklane Miasto: trawa, drzewa, latarnie i bogatsze wieżowce */
function cityGreen(b,n,x,z){for(const e of[-1,1]){b.box('#4f9e43',x+e*13,.32,z,3.4,.06,29);b.box('#4f9e43',x,.32,z+e*13,22.6,.06,3.4);b.box('#e8eef2',x+e*14.85,.36,z,.3,.14,30)}
for(let i=0;i<90;i++){const s=i%4,u=-14+(i*7.31)%28,v=12+(i*1.73)%2.4,px=x+(s<2?u:(s==2?v:-v)),pz=z+(s<2?(s?v:-v):u);
b.add(GEO.cone,['#3f8f38','#62b64b','#7cc95a'][i%3],px,.6,pz,.16,.55+(i%3)*.15,.16);if(i%9==0)b.ball(['#ff6fb5','#ffd23f','#ffffff','#b45cff'][(i/9|0)%4],px,.95,pz,.2)}
for(const[ex,ez]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const tx=x+ex*12.6,tz=z+ez*12.6,pink=(ex+ez+Math.round(x/40))%3==0,c=pink?['#ff9ec4','#ffc2da','#ff7fb0']:['#2f7a3a','#45b566','#57a64a'];
b.cyl('#c9ced6',tx,.55,tz,1.15,.45);b.cyl('#6b4a2e',tx,2,tz,.26,3.2);for(const e of[-1,1])b.box('#6b4a2e',tx+e*.5,3.2,tz,.16,1.5,.16);
b.ball(c[0],tx,4.6,tz,1.5);for(let k=0;k<6;k++)b.ball(c[k%3],tx+Math.cos(k*1.05)*1.15,4+(k%3)*.55,tz+Math.sin(k*1.05)*1.15,.95)}
for(const e of[-1,1]){cityLamp(b,n,x+e*13.9,z,-e)}}
function cityLamp(b,n,x,z,d){b.cyl('#20262f',x,.6,z,.28,.6);b.cyl('#2f3844',x,3.4,z,.11,6);b.box('#2f3844',x+d*.8,6.35,z,1.7,.12,.12);b.box('#2f3844',x+d*1.6,6.25,z,.8,.22,.45);n.box('#fff2b0',x+d*1.6,6.1,z,.65,.08,.35);n.add(GEO.ring,'#4cf0ff',x,1.4,z,.17,.17,1,1.571)}
function cityTower(b,n,x,z,k,H,l){const lit=(i)=>['#8fd8ff','#bfe9ff','#5fa8d8','#ffe6a8'][i%4],PI=Math.PI;let top=H;
if(k==0){for(let y=0;y<H;y+=4)for(let s=0;s<4;s++){const a=y*.035+s*PI/2,sx=Math.sin(a),sz=Math.cos(a);for(let q=-4.5;q<=4.5;q+=3)n.box(lit((y/4|0)*3+s+(q+4.5)/3*5),x+sx*7.04+sz*q,y+2,z+sz*7.04-sx*q,2.2,2.2,.06,a)}}
else if(k==1){top=35;for(let q=0;q<5;q++){const s=20-q*3.4;for(const e of[-1,1])for(let u=-s/2+1.2;u<s/2;u+=2.4){n.box(lit(q+Math.round(u*3)+50),x+u,q*7+3.5,z+e*(s/2+.04),1.5,5,.06);n.box(lit(q+Math.round(u*5)+50),x+e*(s/2+.04),q*7+3.5,z+u,.06,5,1.5)}}}
else if(k==2){top=H+6;for(let i=0;i<16;i++){const a=i/16*PI*2;b.box('#e8eef2',x+Math.cos(a)*8.05,H/2,z+Math.sin(a)*8.05,.28,H,.28,-a)}}
else if(k==3){for(const e of[-5,5])for(const u of[-3.55,3.55])for(const v of[-5.05,5.05])b.box('#e8eef2',x+e+u,H/2,z+v,.35,H,.35);for(const e of[-5,5])n.box(l,x+e,H+.15,z,7.1,.3,10.1)}
else{top=42;for(let u=-8;u<=8;u+=3.2)for(const e of[-1,1]){b.box('#e8eef2',x+u,13,z+e*8.1,.22,26,.22);b.box('#e8eef2',x+e*8.1,13,z+u,.22,26,.22)}}
if(k!=1){b.box('#e8eef2',x,4.4,z,17.4,.5,17.4);n.box(l,x,4.05,z,17.5,.16,17.5);for(const e of[-1,1]){for(let u=-6;u<=6;u+=4){n.box('#ffe6a8',x+u,2.2,z+e*8.25,3.2,3,.08);n.box('#bfe9ff',x+e*8.25,2.2,z+u,.08,3,3.2)}for(let u=-8;u<=8;u+=4){b.box('#2b3145',x+u,2.2,z+e*8.3,.35,3.8,.35);b.box('#2b3145',x+e*8.3,2.2,z+u,.35,3.8,.35)}
b.box('#14213d',x,1.7,z+e*8.4,2.4,3,.2);b.box(l,x,3.6,z+e*9.2,4.6,.2,1.8)}}
if(k==0||k==3){b.box('#39404f',x+(k==3?5:0),top+.7,z,4,1.4,4)}b.cyl('#c9ced6',x+(k==3?-5:0),top+3,z,.14,6);n.ball('#ff3b3b',x+(k==3?-5:0),top+6.2,z,.35)}
for(const t of TOWNS.filter(t=>t.city)){const N=t.city==1,xs=N?9:5;let id=0;
for(let i=0;i<xs;i++)for(const dz of N?[-108,-68,-28,28,68,108]:[-108,-68,-28,28,68,108]){const x=t.x+(i-(xs-1)/2)*40,z=t.z+dz,b=new Bag(),n=new Bag(),k=(id++*7)%5;let w=16,H;
const l=pick(['#4cf0ff','#ff4fd8','#ffd23f','#7dff9b']);b.box('#b9bcc0',x,.15,z,30,.3,30);if(N&&!(dz==-28&&(i==5||i==6)))cityGreen(b,n,x,z);if(N&&dz==-28&&(i==5||i==6)){if(i==6)bigClub();continue}
if(!N&&i==2&&dz==-28){H=30;w=10;b.box('#b5563b',x,15,z,10,30,10);b.add(GEO.cone,'#2f6f62',x,36,z,8,12,8,0,.785);for(const e of[-1,1]){n.add(GEO.ball,'#fff7d6',x,25,z+e*5.1,3,3,.2);b.box('#222',x,26,z+e*5.4,.3,2.4,.1);b.box('#222',x+.8,25,z+e*5.4,1.6,.3,.1)}}
else if(N){const g=pick(['#1f4e79','#27364f','#2a7f8f','#4b3f72']);
if(k==0){H=R(36,56);for(let y=0;y<H;y+=4){b.box(g,x,y+2,z,14,3.6,14,y*.035);n.box(l,x,y+3.9,z,14.2,.2,14.2,y*.035)}}
else if(k==1){H=34;for(let q=0;q<5;q++){const s=20-q*3.4;b.box(q%2?'#e8eef2':g,x,q*7+3.5,z,s,7,s);n.box(l,x,q*7+7.1,z,s+.2,.25,s+.2)}}
else if(k==2){H=R(28,42);b.cyl(g,x,H/2,z,8,H);for(let y=3;y<H;y+=5)n.add(GEO.ring,l,x,y,z,8.1,8.1,1.5,1.571);b.add(GEO.half,'#e8eef2',x,H,z,8,6,8)}
else if(k==3){H=40;for(const e of[-5,5]){b.box(g,x+e,H/2,z,7,H,10);for(let y=3;y<H;y+=3)n.box(l,x+e,y,z,5,.8,10.1)}b.box('#e8eef2',x,28,z,6,3,5)}
else{H=26;b.box(g,x,13,z,16,26,16);for(let y=3;y<26;y+=4)n.box('#bfe9ff',x,y,z,16.1,1.6,16.1);b.add(GEO.cone,'#e8eef2',x,34,z,4,16,4)}}
else{H=R(10,18);const c=pick(['#b5563b','#d98e4a','#e3c16f','#8f4a5c','#5f8a8b','#c96f5a']),f=dz<0?1:-1;b.box(c,x,H/2,z,16,H,13);for(const e of[-1,1])b.add(GEO.box,'#6b2f2a',x,H+2,z+e*3.4,17,.5,8.4,e*.55);
for(let y=5;y<H-1;y+=4)for(let q=-5;q<=5;q+=3.4){b.box('#fff3e6',x+q,y,z+f*6.55,2,2.6,.1);n.box(Math.random()<.5?'#ffd98a':'#6fa8c9',x+q,y,z+f*6.63,1.5,2.1,.05)}
b.box('#3a2a22',x,1.6,z+f*6.55,2.4,3.2,.15);for(let q=-7;q<7;q+=2)b.box(q%4?'#fff':'#c2253d',x+q+1,3.6,z+f*7.5,2,.2,2.2);b.box('#8a4a3a',x+5,H+4,z,1.4,3,1.4)}
if(N)cityTower(b,n,x,z,k,H,l);else for(const e of[-13,13]){b.cyl('#39404f',x+e,2.5,z,.12,5);n.ball('#ffd98a',x+e,5.1,z,.4);b.ball('#3f9144',x+e,1.2,z+9,1.4)}
const tg=new THREE.Group();b.mesh(VC,tg);n.mesh(NEON,tg);sc.add(tg);solids.push({x,z,w:w/2,d:N?w/2:6.5,h:H});if(N&&i==4&&dz==28)SLOT={x,z,g:tg,solid:solids[solids.length-1]};CITYB.push({x,z,w:w/2,d:N?w/2:6.5,h:Math.min(H,30),t:N?'#7fa8c9':'#c96f5a',f:'#565a66',s:'#474b57'});
ped(look(false),{cx:x,cz:z,s:R(0,159),v:R(1.6,3.2)*(id%2?1:-1)})}}
/* balony nad miastami */
for(const[x,y,z,c]of[[-90,75,690,'#ff4f87'],[0,70,0,'#22c1c3']]){const b=new Bag(),g=new THREE.Group();b.ball(c,0,0,0,7,1,1.2,1);b.add(GEO.ring,'#fff',0,0,0,7.05,7.05,4,1.571);b.box('#8a5a3b',0,-11,0,2.4,2,2.4);for(const e of[-1,1])b.box('#333',e,-8.5,0,.1,4,.1);b.mesh(VC,g);g.position.set(x,y,z);sc.add(g);balloons.push({g,x,y,z})}
setInterval(()=>{if(paused)return;const t=performance.now()/1000;balloons.forEach((q,i)=>q.g.position.set(q.x+Math.sin(t*.07+i)*40,q.y+Math.sin(t*.4+i)*3,q.z+Math.cos(t*.07+i)*40))},33);
/* pojedyncze domy i drzewa poza miastami */
const LONE=[];
{const cells=new Map(),cell=(x,z)=>{const k=Math.floor(x/300)+','+Math.floor(z/300);let b=cells.get(k);if(!b)cells.set(k,b=new Bag());return b},used=[];
const free=(x,z,r)=>!(x>-320&&x<320&&Math.abs(z)<320)&&!ROADS.some(([a,c,d,e])=>x>Math.min(a,d)-r-8&&x<Math.max(a,d)+r+8&&z>Math.min(c,e)-r-8&&z<Math.max(c,e)+r+8)&&!TOWNS.some(t=>Math.abs(x-t.x)<(t.w||80)+r&&Math.abs(z-t.z)<(t.d||56)+r)&&!used.some(u=>Math.hypot(u[0]-x,u[1]-z)<u[2]+r);
for(let i=0;i<0;i++){const rd=ROADS[i%ROADS.length],u=Math.random(),v=rd[0]==rd[2],off=R(24,48)*(Math.random()<.5?1:-1),x=rd[0]+(rd[2]-rd[0])*u+(v?off:0),z=rd[1]+(rd[3]-rd[1])*u+(v?0:off);
if(x<-545||x>310||Math.abs(z)>1080||!free(x,z,9))continue;used.push([x,z,11]);LONE.push([x,z]);const b=cell(x,z),c=pick(['#f4d6a0','#e8f1f2','#f2a7a0','#a9d6c5','#c7b8ea','#d9c2a3']),roofC=pick(['#a8432f','#355c7d','#4b6b45','#6b4a5e']),w=R(7,10),k=Math.random()*3|0;
if(k==0){b.box(c,x,2,z,w,4,8);b.add(GEO.cone,roofC,x,5.5,z,w*.75,3,6.2,0,Math.PI/4)}else if(k==1){b.box(c,x,2,z,w,4,8);b.box('#fff3e6',x-1,5.5,z,w*.6,3,6);b.box(roofC,x-1,7.2,z,w*.65,.4,6.6)}else{b.box(c,x,1.7,z,w,3.4,7);for(const e of[-1,1])b.add(GEO.box,roofC,x,4.6,z+e*2,w+1,.3,4.8,e*.55)}
b.box('#5a3a28',x,1.2,z+4.05,1.4,2.4,.15);for(const e of[-1,1])b.box('#bfe9ff',x+e*w*.3,2.3,z+4.05,1.4,1.2,.12);
for(let q=-6;q<=6;q+=2)b.box('#f4f4f4',x+q,.6,z+8,.2,1.2,.2);b.box('#f4f4f4',x,.9,z+8,12,.15,.1);solids.push({x,z,w:w/2,d:4,h:5})}
let n=0;for(let i=0;i<0;i++){const x=R(-550,318),z=R(-1085,1085);if(!free(x,z,3))continue;used.push([x,z,3]);n++;const b=cell(x,z),h=R(3,6),g=pick(['#2f7a3a','#3f9144','#57a64a','#6fae3f']);b.cyl('#6b4a2e',x,h/2,z,.35,h);
if(n%3==0)b.add(GEO.cone,g,x,h+2,z,2.2,5,2.2);else{b.ball(g,x,h+1,z,R(1.6,2.7));b.ball(g,x+1,h+.3,z+.6,1.4)}solids.push({x,z,w:.4,d:.4,h})}
for(const b of cells.values())b.mesh(VC,sc)}
/* auta na nowych drogach: zawracają na końcach */
for(const[x1,z1,x2,z2]of ROADS){const v=x1==x2,lo=Math.min(v?z1:x1,v?z2:x2)+8,hi=Math.max(v?z1:x1,v?z2:x2)-8,mid=v?x1:z1,N=v?8:z1==0?3:Math.max(2,(hi-lo)/110|0);
for(let i=0;i<N;i++){const d=i%2?1:-1,p=lo+(hi-lo)*(i+.5)/N,c=v?car(mid-4*d,p,d>0?0:Math.PI,R(8,13)):car(p,mid+4*d,d*Math.PI/2,R(7,10));c.lim=[lo,hi,mid];if(c.home)c.home.lim=c.lim;cars.push(c);if(!c.ai)c.ai=true}}
{const b=new Bag();for(const[x1,z1,x2,z2]of ROADS){if(z1==0&&z2==0)continue;const v=x1==x2,lo=Math.min(v?z1:x1,v?z2:x2),hi=Math.max(v?z1:x1,v?z2:x2),m=v?x1:z1,P=(a,o)=>v?[m+o,a]:[a,m+o],free=(x,z)=>!solids.some(q=>Math.abs(x-q.x)<q.w+1&&Math.abs(z-q.z)<q.d+1)&&!ROADS.some(r=>x>Math.min(r[0],r[2])-8.5&&x<Math.max(r[0],r[2])+8.5&&z>Math.min(r[1],r[3])-8.5&&z<Math.max(r[1],r[3])+8.5),box=(c,a,o,y,along,h,w)=>{const[x,z]=P(a,o);b.box(c,x,y,z,v?w:along,h,v?along:w)};
for(let a=lo+4;a<hi;a+=7)box('#f7f7f2',a,0,.09,3,.02,.3);
for(let a=lo+12,i=0;a<hi-10;a+=18,i++){const e=i%2?1:-1,[x,z]=P(a,e*9.6);if(!free(x,z))continue;b.cyl('#232a33',x,2.6,z,.1,5.2);b.ball('#fff1c0',x,5.3,z,.35);const[u,w]=P(a+6,-e*10.8);if(i%3==0&&free(u,w))bench(u,w,v?e*Math.PI/2:e>0?0:Math.PI);else if(free(u,w)){b.box('#8a5a3b',u,.3,w,1.2,.6,1.2);for(let k=0;k<4;k++)b.ball(['#ff6fb5','#ffd23f','#3fae62','#b45cff'][k],u+Math.cos(k*1.6)*.35,.75,w+Math.sin(k*1.6)*.35,.25)}}
for(let i=0;i<Math.min(8,(hi-lo)/50|0);i++){const e=i%2?1:-1,o=e*8.6,a0=lo+(hi-lo)*(i+.5)/8,m_=person(look(false)),p=Object.assign(m_,{a:a0,d:e,ph:R(0,6),ox:0,oz:0,s:0,v:R(1.3,2.4),bx:P(a0,o)[0],z0:P(a0,o)[1]});sc.add(p.g);p.tick=(p,dt)=>{p.a+=p.d*p.v*dt;if(p.a>hi-10||p.a<lo+10)p.d*=-1;const[x,z]=P(p.a,o);p.bx=x;p.z0=z;p.g.position.set(x,.2,z);p.g.rotation.y=v?(p.d>0?0:Math.PI):p.d*Math.PI/2;p.ph+=p.v*dt*3;p.legs.forEach((l,k)=>l.rotation.x=Math.sin(p.ph+k*Math.PI)*.5)};peds.push(p)}}b.mesh(VC,sc)}
{const b=new Bag(),C=['#ff4f87','#22c1c3','#ffd23f','#7b2cff','#ff8a3d'];
for(let z=-300,i=0;z<=300;z+=17,i++){const c=C[i%5],x=i%2?344:376;b.cyl('#eee',x,1.6,z,.08,3.2);b.add(GEO.cone,c,x,3.3,z,2.2,.9,2.2);b.box(c,x+2,.45,z,2.4,.2,1);b.box('#fff',x-2,.2,z+1,1.2,.08,2.4);
if(i%4==1){const u=355;b.cyl('#8a5a3b',u,3,z,.3,6);for(let k=0;k<6;k++)b.box('#2f9e54',u+Math.cos(k*1.05)*1.4,6,z+Math.sin(k*1.05)*1.4,1.8,.14,1.8)}
if(i%9==4){b.box('#a9713f',384,1.2,z+7,4,2.4,5);b.box(c,384,3.6,z+7,5.4,.4,6.4);for(const e of[-2.6,2.6])b.cyl('#fff',381.6,2.4,z+7+e,.12,2.4)}
if(i%9==7){for(const e of[-4,4])b.cyl('#ddd',366,1.4,z+e,.1,2.8);b.box('#fff',366,2.2,z,.05,.9,8);b.ball('#fff',369,.35,z+2,.35)}}
for(let z=-320,i=0;z<=320;z+=40,i++){if(z>10&&z<100)continue;const x=415+(i*37)%70,c=C[i%5];b.box('#f4f4f4',x,.5,z,3,1,8);b.box(c,x,1.2,z-1,2.2,.6,3);b.cyl('#ddd',x,4,z+1,.1,6);b.box('#fff',x,4.5,z+2.2,.06,3.6,2.4);b.ball('#ff5d5d',402,.4,z+18,.5)}
for(const[x,z]of[[470,-220],[520,-40],[480,180],[540,300]]){b.cyl('#e9d29a',x,.3,z,14,.8);for(const e of[-4,3]){b.cyl('#8a5a3b',x+e,4,z+e,.5,8);for(let k=0;k<6;k++)b.box('#2f9e54',x+e+Math.cos(k*1.05)*2.2,8,z+e+Math.sin(k*1.05)*2.2,3,.2,3)}}b.mesh(VC,sc)}
let lastTown=null;setInterval(()=>{if(!started||paused)return;const t=TOWNS.find(t=>Math.abs(pos.x-t.x)<(t.w||85)&&Math.abs(pos.z-t.z)<(t.d||60))||null;if(t&&t!==lastTown)say('📍 '+t.n,4);lastTown=t},700);
/* ładniejsza Perła, diler, klub */
/* ucieczka z klubu: 0 wszyscy w środku, 1 uciekają i czekają na zewnątrz, 2 wracają */
let clubEmpty=false;
function clubFlee(list){let st=0,calm=0,run=[];
const start=()=>{run=list().map(({m,hide},i)=>{if(hide)hide.visible=false;const g=m.g,x=g.position.x,z=g.position.z,j=((i*7)%5-2)*.6,side=i%2?1:-1,P=[[x,z]];
if(x<-49)P.push([-53,671],[-40,673]);else if(z<658)P.push([x<-30?-37:-23,656]);
P.push([-30+j,673],[-30+j,682],[-30+side*(14+(i*11)%22),686+i%3]);return{m,P,i:1,v:8+(i*3)%4}})};
return(dt,scared,armed)=>{
if(scared&&st!=1){if(st==0)start();st=1;calm=0}
else if(st==1){calm=armed?0:calm+dt;if(calm>8){st=2;for(const r of run)r.i=Math.min(r.i,r.P.length-1)}}
clubEmpty=st!=0;if(!st)return false;
let home=true;const T=performance.now()/1000;
run.forEach((r,n)=>{const g=r.m.g,out=st==1,k=out?Math.min(r.i,r.P.length-1):Math.max(r.i-1,0),[tx,tz]=r.P[k],dx=tx-g.position.x,dz=tz-g.position.z,d=Math.hypot(dx,dz),move=d>.1;
if(move){const s=Math.min(d,(out?r.v:4)*dt);g.position.x+=dx/d*s;g.position.z+=dz/d*s;g.rotation.set(0,Math.atan2(dx,dz),0)}
else if(out&&r.i<r.P.length)r.i++;else if(!out&&r.i>0)r.i--;
if(out||r.i>0||move)home=false;
g.position.y=0;g.visible=!(out&&r.i>=r.P.length);
const w=move?Math.sin(T*(out?14:8)+n)*.8:0;r.m.legs.forEach((l,q)=>l.rotation.x=q?-w:w);r.m.arms.forEach((a,q)=>a.rotation.x=out?-2.7+w*.3*(q?-1:1):(q?w:-w))});
if(!out_()&&home){st=0;clubEmpty=false;for(const r of run){r.m.g.position.x=r.P[0][0];r.m.g.position.z=r.P[0][1];r.m.g.visible=true}return false}
return true;function out_(){return st==1}}}
let tripT=0;const inClub=()=>!drive&&((pos.x+30)/30)**2+((pos.z-661)/17)**2<1;
let dance=0,dp=null;const onFloor=()=>!drive&&!job&&Math.abs(pos.x+30)<13&&pos.z>659&&pos.z<674;
function danceTick(){if(!dance)return;if(!onFloor()||Math.hypot(pos.x-dp.x,pos.z-dp.z)>.25){dance=0;body.position.y=0;body.rotation.set(0,0,0);return}freeHands();const t=performance.now()/1000*6.4,s=Math.sin(t),c=Math.cos(t);
legs.forEach((l,i)=>{const e=i?1:-1;l.hip.rotation.x=dance==3?-Math.max(0,e*s)*1.1:e*s*.25;l.knee.rotation.x=dance==3?Math.max(0,e*s)*1.5:Math.abs(s)*.5});
arms.forEach((a,i)=>{const e=i?1:-1;if(dance==1)a.sh.rotation.set(-2.6+e*s*.4,0,e*.35);else if(dance==2)a.sh.rotation.set(-1.3,0,e*(.6+s*.6));else a.sh.rotation.set(e*s*1.4-.4,0,e*.2);a.el.rotation.x=-.7-.5*c*e});
body.position.y=Math.abs(s)*.14;body.rotation.y=dance==2?t*.5:Math.sin(t/2)*.5;
if(!fp)return;vm.visible=true;vmGun.visible=false;cam.position.y+=Math.abs(s)*.07;cam.rotation.z+=s*.025;
vArms.forEach(a=>{const e=a.sd;a.g.visible=true;a.h.curl(.2);if(dance==1){a.g.position.set(e*.4+s*.14,-.14+e*s*.1,-.8);a.g.rotation.set(.85,e*.25+s*.3,0)}else if(dance==2){a.g.position.set(e*(.4+s*.22),-.3+c*.08,-.85);a.g.rotation.set(.35,-e*s*.6,0)}else{a.g.position.set(e*.4,-.32+e*s*.24,-.8-e*c*.14);a.g.rotation.set(.35+e*s*.45,e*.2,0)}});
fpL.forEach((l,i)=>{const k=Math.max(0,(i?1:-1)*s),f=l.foot.position;f.set(l.x*(1+k*(dance==2?1.6:.4)),.12+k*(dance==3?.6:.3),.35+k*(dance==3?.55:.2));
const d=new THREE.Vector3(l.x*.9,1.15,-.75).sub(f).sub(up3.clone().multiplyScalar(.07));l.leg.scale.y=d.length();l.leg.position.copy(f).addScaledVector(d,.5);l.leg.position.y+=.07;l.leg.quaternion.setFromUnitVectors(up3,d.normalize())})}
const atBar=()=>!drive&&Math.abs(pos.x+48)<2.8&&Math.abs(pos.z-662)<10;
let clubFp=null;
function clubView(){if(inClub()){if(clubFp===null)clubFp=fp;fp=true}else if(clubFp!==null){fp=clubFp;clubFp=null}}
function clubCam(){if(!inClub()||fp)return;cam.position.set(Math.max(-56,Math.min(-4,pos.x-Math.sin(dir)*7)),7.6,Math.max(648,Math.min(676,pos.z-Math.cos(dir)*7)));cam.lookAt(pos.x,1.8,pos.z)}
let tripBox=null;
function tripEnd(){clearInterval(tripT);if(tripBox)tripBox.remove();tripBox=null;tripOn=0;ren.domElement.style.filter=ren.domElement.style.transform=''}
function trip(){audio();tripEnd();smoke=10;shake=1.2;say('Zapalasz… O KURDE, ALE MOCNE! 🌿🤯',4);const DUR=20,start=performance.now(),o=tripBox=document.createElement('div');o.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden';document.body.appendChild(o);
const tint=document.createElement('div');tint.style.cssText='position:absolute;inset:-10%;mix-blend-mode:overlay';o.appendChild(tint);
const txt=document.createElement('div');txt.style.cssText='position:absolute;left:0;right:0;top:22%;text-align:center;font:900 44px Impact,sans-serif;color:#fff;text-shadow:0 0 18px #ff4fd8,0 0 40px #4cf0ff';o.appendChild(txt);
const em=[...Array(32)].map(()=>{const e=document.createElement('div');e.textContent=pick(['🌈','✨','🍕','🦄','🛸','🌀','🍩','👁️','🐸','🌿']);e.style.cssText='position:absolute;font-size:'+(30+Math.random()*60|0)+'px';o.appendChild(e);return[e,R(0,100),R(0,100),R(0,6),R(.4,1.6)]});
let msgs_=-1;tripOn=1;
tripT=setInterval(()=>{const t=(performance.now()-start)/1000,k=Math.max(0,Math.min(1,t*1.5,(DUR-t)/4));tripOn=Math.max(.01,k);
ren.domElement.style.filter=`hue-rotate(${Math.sin(t*.9)*180*k}deg) saturate(${1+3*k}) contrast(${1+.3*k}) blur(${(.6+Math.abs(Math.sin(t*1.6))*3)*k}px) drop-shadow(${Math.sin(t*2.1)*34*k}px ${Math.cos(t*1.7)*14*k}px 0 rgba(255,60,220,.45))`;
ren.domElement.style.transform=`scale(${1+(.18+.1*Math.sin(t*2.4))*k}) rotate(${Math.sin(t*1.1)*9*k}deg) skew(${Math.sin(t*1.9)*5*k}deg,${Math.cos(t*1.4)*3*k}deg)`;
tint.style.background=`radial-gradient(circle at ${50+Math.sin(t)*30}% ${50+Math.cos(t*1.3)*25}%,hsla(${t*60%360},100%,60%,${.55*k}),hsla(${(t*60+140)%360},100%,45%,${.45*k}) 60%,hsla(${(t*60+260)%360},100%,25%,${.6*k}))`;
const m=Math.floor(t/3);if(m!=msgs_){msgs_=m;txt.textContent=['ALE FAZA…','CZEMU ULICA SIĘ RUSZA?','JESTEM PERŁĄ 🦪','GASTRO!!! 🍕','KOSMOS… 🛸','PAŁY?! …a nie, to palma','już… prawie… schodzi'][m]||''}txt.style.opacity=k*(1-(t%3)/3);txt.style.transform=`scale(${1+.25*Math.sin(t*3)}) rotate(${Math.sin(t*2)*6}deg)`;
for(const[e,x,y,p,v]of em){e.style.left=x+Math.sin(t*v+p)*14+'%';e.style.top=y+Math.cos(t*1.4*v+p)*14+'%';e.style.opacity=k;e.style.transform=`rotate(${t*90*v}deg)`}
if(!paused&&AC){if(Math.random()<.2){const f=pick([220,277,330,440,554,660]);for(let q=0;q<4;q++)tone(f,AC.currentTime+q*.22,.6,'sine',.09/(q+1),master,f*(q%2?1.06:.94))}if(Math.floor(t*30)%27==0){tone(70,AC.currentTime,.14,'sine',.6,master,35);tone(62,AC.currentTime+.2,.14,'sine',.45,master,32)}}
if(t>=DUR){tripEnd();say('Ufff… zeszło.',3)}},33)}
let beat=0;setInterval(()=>{if(paused||!AC||!inClub())return;const t=AC.currentTime,i=beat++%64,q=i%16,k=i>>4,root=[110,87.3,130.8,98][k],ch=[[440,523,659],[349,440,523],[523,659,784],[392,494,587]][k];
if(q%4==0)tone(130,t,.18,'sine',.55,master,42);if(q%8==4)noise(t,.14,1800,.22,master);if(q%4==2)noise(t,.09,8000,.14,master);else if(q%2)noise(t,.03,9000,.06,master);
if(q%2==0)tone(q%4?root*2:root,t,.2,'sawtooth',.09,master);if(q==2||q==6||q==11)for(const f of ch)tone(f,t,.22,'triangle',.07,master);
const m=[0,-1,1,-1,2,-1,1,0,-1,2,-1,1,0,-1,2,-1][q];if(m>=0&&beat%128>63)tone(ch[m]*2,t,.16,'square',.035,master)},122);
function bigClub(){const b=new Bag(),n=new Bag(),G=new THREE.Group(),x=-30,z=661,W='#f3e9f7',P='#5b1a6e',PI=Math.PI;sc.add(G);
const solid=(a,c,w,d,h)=>solids.push({x:a,z:c,w:w/2,d:d/2,h}),E=(a,k=1)=>[x+30*k*Math.cos(a),z+17*k*Math.sin(a)];
b.cyl('#cfd4da',x,.08,z,1,.1);b.add(GEO.cyl,'#160a20',x,.17,z,30,.08,17);
/* owalne ściany z kolumnami i oknami */
for(let i=0;i<48;i++){const a=i/48*PI*2,[x1,z1]=E(a),[x2,z2]=E(a+PI/24);if(Math.abs(a+PI/48-PI/2)<.14)continue;const mx=(x1+x2)/2,mz=(z1+z2)/2,L=Math.hypot(x2-x1,z2-z1),r=-Math.atan2(z2-z1,x2-x1);
b.box(P,mx,.6,mz,L+.1,1.2,1,r);b.box(i%2?W:'#e4cdee',mx,3.6,mz,L+.1,5,.6,r);b.box(P,mx,6.3,mz,L+.3,.45,1.2,r);n.box(i%2?'#ff4fd8':'#4cf0ff',mx,6.62,mz,L+.1,.14,1,r);if(i%2)n.box('#ffb3ec',mx,3.6,mz,L*.55,2.6,.72,r);
b.cyl(W,x1,3.3,z1,.45,6.6);b.cyl('#c9a54a',x1,6.8,z1,.6,.4);for(let k=0;k<3;k++){const u=k/3;solid(x1+(x2-x1)*u,z1+(z2-z1)*u,1.4,1.4,6)}}
/* wejście: daszek, czerwony dywan, słupki, palmy */
b.box(P,x,5.6,680,13,.5,5);b.box('#c9a54a',x,5.95,680,13.4,.2,5.4);n.box('#ffd23f',x,5.35,682.5,13,.15,.15);b.box('#b3122e',x,.22,679.5,5,.06,7);
for(const e of[-1,1]){b.cyl(W,x+e*5.8,2.8,682,.4,5.6);solid(x+e*5.8,682,.8,.8,5);for(const q of[678,680,682]){b.cyl('#c9a54a',x+e*2.9,.7,q,.09,1.2);b.ball('#c9a54a',x+e*2.9,1.35,q,.2)}b.box('#b3122e',x+e*2.9,1.15,680,.08,.12,4);
b.cyl('#8a5a3b',x+e*9,2.5,680.5,.3,5);for(let q=0;q<6;q++)b.add(GEO.blade,'#2f9e54',x+e*9+Math.cos(q)*1.5,5,680.5+Math.sin(q)*1.5,.6,3,.2,Math.sin(q)*1.4,0,-Math.cos(q)*1.4)}
/* zaplecze tylko dla personelu */
b.box('#2a1033',x,2.5,646.5,12,5,5);n.box('#ff4fd8',x,5.05,646.5,12.1,.12,5.1);b.box('#0c0610',x,1.9,649.02,2.4,3.6,.05);solid(x,646.5,12,5,5);
/* okrągła scena */
b.cyl('#4a1650',x,.4,655,3.6,.8);n.add(GEO.ring,'#ffd23f',x,.82,655,3.6,3.6,2,1.571);solid(x,655,5.6,5.6,.8);
/* bar */
b.box('#6b3a2a',-50,.85,662,1.6,1.7,14);b.box('#e8ecf4',-50,1.75,662,2,.12,14.4);n.box('#4cf0ff',-49.15,1,662,.08,.2,14);solid(-50,662,1.6,14,1.8);
for(const y of[1.6,2.8,4]){b.box('#3a1650',-56,y,662,1,.12,13);for(let q=-6;q<=6;q++)n.box(pick(['#7dff9b','#ffd23f','#ff4f87','#4cf0ff']),-56,y+.45,662+q,.3,.75,.3)}
for(let q=-6;q<=6;q+=3){b.cyl('#c9a54a',-47.6,.6,662+q,.12,1.2);b.cyl('#c2253d',-47.6,1.25,662+q,.55,.2)}
for(const c of[655,661,667]){b.cyl('#8a1c5c',-7,.7,c,1.6,.9);b.box('#8a1c5c',-5.8,1.6,c,.7,1.8,3.2);b.cyl('#e8ecf4',-10,1,c,1,.12);b.cyl('#39404f',-10,.5,c,.12,1);solid(-7,c,3,3,1.5)}
b.mesh(VC,sc);n.mesh(NEON,sc);CITYB.push({x,z,w:30,d:17,h:6,t:'#b8337a',f:'#565a66',s:'#474b57'});
const mat=c=>new THREE.MeshBasicMaterial({color:c}),add=(geo,m,a,y,c)=>{const o=new THREE.Mesh(geo,m);o.position.set(a,y,c);G.add(o);return o};
const dome=new THREE.Mesh(new THREE.SphereGeometry(1,40,12,0,PI*2,0,PI/2),new THREE.MeshLambertMaterial({color:'#7a2a92'}));dome.scale.set(30.5,8,17.5);dome.position.set(x,6.5,z);sc.add(dome);
const sign=paint(256,72,(g,w,h)=>{g.fillStyle='#14213d';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='bold 22px sans-serif';g.textAlign='center';g.fillText('TYLKO PERSONEL',w/2,44)});add(new THREE.PlaneGeometry(4,1.1),sign.isMaterial?sign:new THREE.MeshBasicMaterial({map:sign}),x,4.4,649.1);
const door=new THREE.Group();door.position.set(x-1.2,0,649.12);G.add(door);const leaf=new THREE.Mesh(new THREE.BoxGeometry(2.4,3.6,.12),mat('#c9a54a'));leaf.position.set(1.2,1.9,0);door.add(leaf);
const tiles=[];for(let i=0;i<6;i++)for(let j=0;j<4;j++)tiles.push({i,j,m:add(new THREE.BoxGeometry(3.7,.08,3.2),mat('#ff4fd8'),x-10+i*4,.24,661+j*3.5)});
const ball=add(new THREE.IcosahedronGeometry(1.5,1),new THREE.MeshBasicMaterial({color:'#e8f4ff',wireframe:true}),x,9,666);
const beams=[...Array(6)].map((_,i)=>{const geo=new THREE.ConeGeometry(2,9,12,1,true);geo.translate(0,-4.5,0);return add(geo,new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}),x-20+i*8,10,664)});
const man_=(f,top,bottom,c,o0={})=>{const o=Object.assign(look(false),{f,top,bottom,c,c2:c,hat:null,bag:0,glasses:false},f?{style:'long'}:{},o0),m=person(o);G.add(m.g);return m};
add(new THREE.CylinderGeometry(.11,.11,7.6,10),mat('#e8ecf4'),x,4.6,655);
/* trzy pracownice (dorosłe): jedna na rurze, dwie chodzą po sali, zmiany przez zaplecze */
const girls=['#ff2d95','#22c1c3','#ffd23f'].map((c,i)=>{const o={skin:pick(SKINS),hair:pick(HAIRS),style:['long','pony','bun'][i]};return{bik:man_(true,'bikini','bikini',c,o),dr:man_(true,'dress','skirt',c,o),a:i*2.1,px:x+(i-1)*9,pz:668}});
let on=0,next=1,phase=0,pt=0,last=performance.now()/1000,open=0;
const walk=(q,tx,tz,dt,m)=>{const dx=tx-q.px,dz=tz-q.pz,d=Math.hypot(dx,dz),k=Math.min(d,3.2*dt);if(d>.05){q.px+=dx/d*k;q.pz+=dz/d*k;m.g.rotation.set(0,Math.atan2(dx,dz),0)}const s=d>.05?Math.sin(performance.now()/130)*.55:0;m.g.position.set(q.px,0,q.pz);m.legs.forEach((l,i)=>l.rotation.x=i?s:-s);m.arms.forEach((a,i)=>a.rotation.x=i?-s:s);return d<.1};
/* figury na rurze: [promień, wysokość, obrót, pochylenie, ręka L, ręka P, noga L, noga P] */
const MOVES=[t=>[.8,.9+Math.sin(t)*.2,t*2.4,.25,-2.9,-.3,-.9,.5],t=>[.45,1.2+(Math.sin(t*.8)+1)*1.5,t*1.3,0,-2.8,-2.4,-1.5,-.4],t=>[.5,5,t*1.8,PI,-2.9,-2.9,-.7,.7],t=>[.95,.8,t*2,-.4,-2.5,-.2,-.2,-1.3],t=>[1.3,.8+Math.abs(Math.sin(t*3))*.15,Math.sin(t)*.8,Math.sin(t*3)*.12,-2.6+Math.sin(t*3)*.4,-2.6-Math.sin(t*3)*.4,Math.sin(t*3)*.3,-Math.sin(t*3)*.3]];
const PZ=[.8,.9,0,0,0,0,0,0];
const guests=[];for(let i=0;i<10;i++){const f=i%2==0,m=man_(f,f?'tank':pick(['tee','suit','hawaii']),f?'skirt':'jeans',pick(CLOTH));m.g.position.set(x-11+(i%5)*5.3+R(-1,1),0,663+(i/5|0)*6+R(-1,1));guests.push({m,ph:R(0,6),r:R(0,6.3)})}
const barman=man_(false,'suit','jeans','#111318');barman.g.position.set(-53,0,662);barman.g.rotation.y=PI/2;
const col=new THREE.Color();
const flee=clubFlee(()=>[{m:barman},...guests.map(q=>({m:q.m})),...girls.map(q=>({m:q.dr,hide:q.bik.g}))]);
/* ładniejszy klub: loże VIP, DJ, dywany, złoto i neony */
{const d=new Bag(),l=new Bag();
for(const[rx,rz,c]of[[9,7,'#2a0d3f'],[8.2,6.3,'#4a1466']])d.add(GEO.cyl,c,x,.19+(rx<9?.01:0),655,rx,.02,rz);
for(const[cx,cz,face]of[[-46,672,1],[-14,672,1],[-16,649.5,-1]]){
d.box('#7b1148',cx,.75,cz+face*1.7,6.4,.9,1.4);d.box('#9c1a5e',cx,1.9,cz+face*2.3,6.4,2,.45);
for(const e of[-1,1]){d.box('#7b1148',cx+e*3,.75,cz+face*.4,1.1,.9,2);d.box('#c9a54a',cx+e*3,1.28,cz+face*.4,1.2,.12,2.1)}
for(let q=-2;q<=2;q++)d.ball('#c9a54a',cx+q*1.2,2.2,cz+face*2.05,.09);
d.cyl('#c9a54a',cx,.55,cz-face*.3,.14,1);d.cyl('#1a0b24',cx,1.1,cz-face*.3,1.2,.1);l.ball('#ffd98a',cx,1.55,cz-face*.3,.22);
for(const e of[-.6,.6]){d.cyl('#cfe9ff',cx+e,1.35,cz-face*.3,.11,.4)}
l.box('#ff4fd8',cx,3,cz+face*2.35,6.4,.1,.1);solid(cx,cz+face*1.7,6.4,1.6,2)}
/* stanowisko DJ-a */
d.box('#14081f',-44,.9,649.6,6,1.6,1.6);l.box('#4cf0ff',-44,1,650.45,5.6,.12,.06);l.box('#ff4fd8',-44,1.4,650.45,5.6,.12,.06);
for(const e of[-1.5,1.5]){d.cyl('#2b2f3a',-44+e,1.76,649.6,.75,.1);l.add(GEO.ring,'#ffd23f',-44+e,1.83,649.6,.55,.55,1,1.571)}
for(const e of[-4,4]){d.box('#0c0610',-44+e,2,649.3,1.6,3.8,1.4);for(const y of[1.1,2.8]){l.add(GEO.ring,'#b45cff',-44+e,y,650.05,.55,.55,1.4)}}
for(let q=0;q<12;q++)l.box(['#ff4fd8','#4cf0ff','#ffd23f','#7dff9b'][q%4],-46.5+q*.45,2.9+[0,.5,.2,.8,.3,.6][q%6]/2,648.9,.3,1+[0,.5,.2,.8,.3,.6][q%6],.1);
solid(-44,649.5,9.6,1.8,4);
/* złote donice z palmami */
for(const[px,pz]of[[-38,675],[-22,675],[-53,652],[-53,672],[-9,650.5]]){d.cyl('#c9a54a',px,.7,pz,.55,1.3);d.cyl('#6b4a2e',px,2,pz,.12,1.6);for(let q=0;q<7;q++){const a=q*.9;d.ball(q%2?'#2f9e54':'#45b566',px+Math.cos(a)*.6,2.9+(q%3)*.2,pz+Math.sin(a)*.6,.5,1.2,.45,1.2)}solid(px,pz,1,1,3)}
/* żarówki wokół ścian na zewnątrz i neonowy napis nad wejściem */
for(let i=0;i<120;i++){const a=i/120*PI*2;if(Math.abs(a-PI/2)<.16)continue;const[u,v]=E(a,1.025);l.ball(['#ffd23f','#ff4fd8','#4cf0ff'][i%3],u,5.7,v,.17)}
d.mesh(VC,G);l.mesh(NEON,G)}
{const s=paint(512,96,(g,w,h)=>{g.font='900 62px Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff4fd8';g.shadowBlur=22;g.fillStyle='#fff';g.fillText('★ STRIPTIZ CLUB ★',w/2,h/2,w-30)});const m=new THREE.Mesh(new THREE.PlaneGeometry(12,2.3),s);m.position.set(x,7.3,682.7);sc.add(m)}
/* wnętrze: wystrój widoczny zawsze */
{const d=new Bag(),l=new Bag();
for(const[k,c]of[[.92,'#ff4fd8'],[.78,'#4cf0ff'],[.64,'#ffd23f']])for(let i=0;i<64;i++){const a=i/64*PI*2,[x1,z1]=E(a,k),[x2,z2]=E(a+PI/32,k);l.box(c,(x1+x2)/2,.23,(z1+z2)/2,Math.hypot(x2-x1,z2-z1),.03,.12,-Math.atan2(z2-z1,x2-x1))}
for(let i=1;i<48;i+=4){const a=i/48*PI*2+PI/48,[wx,wz]=E(a,.965);if(Math.abs(a-PI/2)<.45||Math.abs(a-PI*1.5)<.3)continue;const[x1,z1]=E(a-.02),[x2,z2]=E(a+.02),r=-Math.atan2(z2-z1,x2-x1);d.box('#c9a54a',wx,3.6,wz,2.1,3,.1,r);d.box('#3a0f4a',wx,3.6,wz,1.8,2.7,.16,r);l.box(i%8==1?'#ff4fd8':'#4cf0ff',wx,3.6,wz,.25,1.9,.22,r);l.ball('#fff2c0',wx,5.5,wz,.28)}
for(const e of[-1,1])for(let k=0;k<7;k++){d.box(k%2?'#9c1048':'#c2185b',x+e*(6.6+k*.8),3.2,646.6+k*.12,.8,6.2,.5);d.box('#c9a54a',x+e*(6.6+k*.8),6.4,646.6+k*.12,.85,.3,.6)}
for(const c of[655,661,667]){l.cyl('#ffd98a',-10,1.45,c,.22,.3);d.cyl('#e8ecf4',-10.4,1.3,c+.4,.09,.35)}
d.box(P,x,6,z+16.9,12,1.4,.6);l.box('#ffd23f',x,5.3,z+16.6,12,.12,.1);
d.mesh(VC,G);l.mesh(NEON,G)}
const bs=paint(256,96,(g,w,h)=>{g.font='900 70px Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff4fd8';g.shadowBlur=18;g.fillStyle='#fff';g.fillText('BAR',w/2,h/2)});const bm=add(new THREE.PlaneGeometry(5,1.9),bs,-55.2,5.4,662);bm.rotation.y=PI/2;
/* sufit: tylko w pierwszej osobie */
const ceil=new THREE.Group();G.add(ceil);
const vault=new THREE.Mesh(new THREE.SphereGeometry(1,48,16,0,PI*2,0,PI/2),new THREE.MeshBasicMaterial({color:'#1b0830',side:THREE.BackSide}));vault.scale.set(30.2,8,17.2);vault.position.set(x,6.5,z);ceil.add(vault);
{const l=new Bag(),Y=(u,v)=>6.45+8*Math.sqrt(Math.max(0,1-u*u-v*v));
for(let i=0;i<12;i++){const a=i/12*PI*2;for(let k=.08;k<1;k+=.035){const u=Math.cos(a)*k,v=Math.sin(a)*k;l.ball(i%2?'#ff4fd8':'#4cf0ff',x+u*29.8,Y(u,v)-.1,z+v*16.9,.16)}}
for(let i=0;i<260;i++){const a=R(0,PI*2),k=Math.sqrt(R(.02,.95)),u=Math.cos(a)*k,v=Math.sin(a)*k;l.ball(pick(['#fff','#fff2c0','#d6c4ff']),x+u*29.8,Y(u,v)-.08,z+v*16.9,R(.05,.12))}
for(const[r,y,c]of[[5,11.6,'#ffd23f'],[3.4,10.8,'#ff4fd8'],[1.8,10,'#4cf0ff']]){l.add(GEO.ring,c,x,y,655,r,r,3,1.571);for(let i=0;i<14;i++){const a=i/14*PI*2;l.ball('#fff2c0',x+Math.cos(a)*r,y-.45,655+Math.sin(a)*r,.18)}}
l.cyl('#e8ecf4',x,11.4,655,.11,6);l.cyl('#c9a54a',x,11.5,666,.05,4);l.mesh(NEON,ceil)}
setInterval(()=>{const now=performance.now()/1000,dt=Math.min(.1,now-last);last=now;const near=Math.hypot(cam.position.x-x,cam.position.z-z)<110;G.visible=near;dome.visible=true;if(!near||paused)return;const t=now,st=t*2|0;pt+=dt;
for(const q of tiles)q.m.material.color.setHSL(((q.i*5+q.j*3+st*7)%12)/12,.9,(q.i+q.j+st)%2?.55:.25);
ball.rotation.y=t;ceil.visible=inClub();beams.forEach((o,i)=>{o.rotation.set(Math.sin(t*1.3+i)*.6,0,Math.cos(t+i*1.7)*.7);o.material.color.copy(col.setHSL((t*.2+i/6)%1,1,.6))});
const scared=inClub()&&weapon!='fist';if(scared&&!barman.was&&AC)for(let i=0;i<4;i++)scream(i<3,i*.15,.5);barman.was=scared;
if(flee(dt,scared,weapon!='fist'))return;
if(phase==0&&pt>35){phase=1;pt=0}
girls.forEach((q,i)=>{let m=q.dr,hide=false;
if(i==on&&phase<2){m=q.bik;if(phase==0){const v=MOVES[(pt/7|0)%5](t),k=Math.min(1,dt*5);for(let j=0;j<8;j++)PZ[j]+=j==2?0:(v[j]-PZ[j])*k;PZ[2]=v[2];const[r,y,an,tilt,al,ar,ll,lr]=PZ,g=m.g;q.px=x+Math.sin(an)*r;q.pz=655+Math.cos(an)*r;g.position.set(q.px,y,q.pz);g.rotation.set(0,an+PI,tilt,'YXZ');m.arms[0].rotation.x=al;m.arms[1].rotation.x=ar;m.legs[0].rotation.x=ll;m.legs[1].rotation.x=lr}
else if(walk(q,x,649.3,dt,m)){phase=2;pt=0}}
else if(i==on){hide=true}
else if(i==next&&phase>=2){if(phase==2){if(walk(q,x,649.3,dt,m)){phase=3;pt=0}}else if(phase==3){hide=true;if(pt>3){phase=4;q.px=x;q.pz=649.3}}else{m=q.bik;if(walk(q,x,654.2,dt,m)){on=next;next=(next+1)%3;if(next==on)next=(next+1)%3;phase=0;pt=0}}}
else{q.a+=dt*.14*(i%2?1:-1);walk(q,x+Math.cos(q.a)*19,z+2+Math.sin(q.a)*11,dt,m)}
q.bik.g.visible=!hide&&m==q.bik;q.dr.g.visible=!hide&&m==q.dr});
open+=((girls.some(q=>(q.bik.g.visible||q.dr.g.visible)&&Math.hypot(q.px-x,q.pz-649.3)<2)?1:0)-open)*Math.min(1,dt*6);door.rotation.y=-open*1.7;
guests.forEach((q,i)=>{if(i>=3){q.a??=i*.9;q.a+=dt*.13*(i%2?1:-1);q.px=q.m.g.position.x;q.pz=q.m.g.position.z;walk(q,x+Math.cos(q.a)*16,668+Math.sin(q.a)*6,dt,q.m);return}const s=Math.sin(t*6.4+q.ph),g=q.m.g;g.position.y=Math.abs(s)*.22;g.rotation.y=q.r+Math.sin(t+q.ph)*.8;q.m.arms.forEach((a,k)=>a.rotation.x=i%3?-.6+s*(k?.6:-.6):-2.7+s*.3);q.m.legs.forEach((l,k)=>l.rotation.x=(k?s:-s)*.25)});
barman.arms[0].rotation.x=-1+Math.sin(t*5)*.4;
barman.g.position.y=0;barman.g.rotation.set(0,PI/2,0);barman.arms[1].rotation.x=0},33)}
{const b=new Bag(),n=new Bag(),tufts=[];
for(const e of[-1,1]){b.box('#c4c6ca',-618,.2,e*8.6,164,.26,4);b.box('#eef0f2',-618,.25,e*6.5,164,.3,.35)}
b.box('#5f9a48',-620,.02,-36,168,.1,50);for(const x of[-690,-665,-640,-600,-575,-550])b.box('#c4c6ca',x,.1,-24,2.4,.12,27);
for(let x=-690;x<=-550;x+=35)for(const z of[-10.5,10.5]){const k='#232a33';b.cyl(k,x,.25,z,.32,.5);b.cyl(k,x,.65,z,.2,.35);b.cyl(k,x,2.8,z,.09,4.2);for(const y of[1,4.6])b.cyl('#c9a54a',x,y,z,.14,.09);
b.cyl(k,x,4.95,z,.24,.1);n.box('#ffe9b0',x,5.3,z,.36,.55,.36);for(const a of[-.2,.2])for(const c of[-.2,.2])b.box(k,x+a,5.3,z+c,.05,.62,.05);b.add(GEO.cone,k,x,5.85,z,.46,.45,.46,0,Math.PI/4);b.cyl('#c9a54a',x,6.12,z,.05,.2);solids.push({x,z,w:.2,d:.2,h:6})}
for(let i=0;i<0;i++){const x=R(-705,-535),z=R(-61,-12);if(Math.abs(x+620)<7&&z>-31&&z<-17)continue;tufts.push([x,.07,z,R(0,6),R(.6,1.3)]);if(i%9==0)b.ball(pick(['#ff6fb5','#ffd23f','#fff','#b45cff']),x+.6,.3,z,.22)}
for(let x=-702;x<=-540;x+=13)for(const z of[-57,57]){if(z<0&&Math.abs(x+646)<19)continue;const h=R(3,5);b.cyl('#6b4a2e',x+6,h/2,z,.3,h);b.ball(pick(['#2f7a3a','#57a64a']),x+6,h+1,z,R(1.5,2.3));solids.push({x:x+6,z,w:.35,d:.35,h})}
for(let x=-690;x<=-550;x+=20){const t=new Bag();t.base.makeTranslation(x+7,0,-12);benchParts(t);t.mesh(VC,sc);benches.push({x:x+7,z:-12,ry:0});b.cyl('#2f4a3a',x+10,.55,-12,.36,1);b.cyl('#1f2329',x+10,1.1,-12,.4,.1)}
b.mesh(VC,sc);n.mesh(NEON,sc);inst(tuftGeo,VC2,tufts);

for(const x of[-685,-560]){const c=car(x,-16,Math.PI/2,0,pick(['maluch','classic','sedan']));c.locked=true;cars.push(c)}
for(let i=0;i<1;i++){const d=i%2?1:-1,c=car(-520+i*45,4*d,d*Math.PI/2,R(7,10));c.lim=[-692,-308,0];c.home.lim=c.lim;cars.push(c)}
const q=person({...look(false),f:false,top:'tee',c:'#23262f',c2:'#101115',bottom:'jeans',skin:'#17181c',hair:'#111111',style:'bald',hat:0,bag:0});sc.add(q.g);q.g.position.set(DEAL.x,.1,DEAL.z+.05);q.g.rotation.set(-.1,Math.PI,0,'YXZ');
{const k=new Bag();k.add(GEO.half,'#b3122e',0,2.8,0,.33,.3,.34);k.box('#8a0f24',0,2.8,0,.66,.1,.68);
k.box('#f4f4f0',0,1.72,.285,.2,.8,.02);for(const e of[-1,1]){k.box('#3b2418',e*.21,1.7,.3,.22,.92,.05);k.box('#5a3a28',e*.13,2.05,.33,.1,.3,.03,e*.3);k.box('#c9ced6',e*.11,1.6,.335,.015,.6,.01);k.box('#3b2418',e*.22,1.45,.34,.16,.03,.02)}
for(let i=-4;i<=4;i++)k.ball('#ffd23f',i*.035,1.86+i*i*.017,.34,.028);k.ball('#ffd23f',0,1.8,.345,.06,1,1,.4);k.box('#111111',0,1.22,.29,.6,.09,.04);k.box('#ffd23f',0,1.22,.32,.12,.09,.02);for(const e of[-.17,.17]){k.box('#f4f4f4',e,.13,.1,.26,.18,.48);k.box('#b3122e',e,.1,.1,.27,.05,.49)}k.box('#d9a67e',0,2.7,.3,.36,.11,.04);for(const e of[-.09,.09])k.box('#111111',e,2.7,.33,.07,.05,.02);k.mesh(VC2,q.g);
const w=new Bag(),Z=-48.3;w.box('#9c4f3d',DEAL.x,3,Z,9,6,4);for(let y=.6;y<6;y+=.6)w.box('#c9a08a',DEAL.x,y,Z,9.04,.05,4.04);w.box('#3b3d45',DEAL.x,6.2,Z,9.5,.4,4.5);for(const e of[-2.6,0,2.6])w.box('#24323f',DEAL.x+e,3.6,Z+2.05,1.5,1.6,.1);w.mesh(VC,sc);solids.push({x:DEAL.x,z:Z,w:4.5,d:2,h:6})}}
