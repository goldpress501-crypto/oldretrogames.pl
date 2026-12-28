/* miejscowości i autostrada */
const TOWNS=[{n:'BIEGUNKA TOMASZA PERŁY',x:-620,z:0,k:0},{n:'FLAMINGOWO',x:10,z:520,k:1},{n:'NEONOWY PORT',x:-230,z:870,k:2},{n:'MANGROWCE',x:-120,z:-520,k:3},{n:'BURSZTYNOWE TARASY',x:240,z:-870,k:0},{n:'SŁONECZNA OSADA',x:220,z:700,k:3},{n:'KOKOSOWO',x:-420,z:520,k:1},{n:'PALMOWY ZAKĄTEK',x:220,z:-370,k:1},{n:'KORALOWA WIOSKA',x:20,z:-700,k:2},{n:'CICHA LAGUNA',x:-420,z:-760,k:3},{n:'SZKLANE MIASTO',x:-90,z:690,city:1,w:190,d:120},{n:'CEGLANY GRÓD',x:-440,z:300,city:2,w:110,d:125}];
TOWNS.splice(0,TOWNS.length,...TOWNS.filter((t,i)=>i==0||t.n=='SZKLANE MIASTO'));
const ROADS=[[120,300,120,696],[-300,0,-700,0],...TOWNS.slice(1).map(t=>t.city?[120,t.z,t.x-t.w+10,t.z]:[120,t.z,t.x-(t.x<120?90:-90),t.z])];
{const b=new Bag(),n=new Bag(),solid=(x,z,w,d,h)=>solids.push({x,z,w:w/2,d:d/2,h});
for(const[x1,z1,x2,z2]of ROADS){const v=x1==x2,L=Math.hypot(x2-x1,z2-z1),x=(x1+x2)/2,z=(z1+z2)/2,hw=x1==120&&v;
b.box('#3b3d45',x,.02,z,v?(hw?18:12):L,.05,v?L:12);for(let k=-L/2+6;k<L/2;k+=12)b.box('#ffe066',x+(v?0:k),.06,z+(v?k:0),v?.3:5,.02,v?5:.3);
if(hw)for(const e of[-1,1]){b.box('#f4f4f4',x+e*8.4,.06,z,.25,.02,L);for(let k=-L/2+20;k<L/2;k+=55){const zz=z+k;continue;b.cyl('#8a5a3b',x+e*13,4,zz,.35,8);for(let q=0;q<5;q++)b.add(GEO.blade,'#2f8f4a',x+e*13+Math.cos(q*1.26)*1.6,7.9,zz+Math.sin(q*1.26)*1.6,.7,3.4,.2,Math.sin(q*1.26)*1.5,0,-Math.cos(q*1.26)*1.5)}}}
const col=['#f7a8c4','#7fd8d0','#ffe3a3','#c9b6f2','#ffb38a','#9fd0f5'];
const village=(t,x,z,dx,dz)=>{const a=Math.abs(dx),far=Math.abs(dz)>30;
if(far&&a==45){for(let k=-5;k<=5;k+=2)b.box('#7a5a35',x,.08,z+k,16,.12,1);for(let k=-5;k<=5;k+=2)for(let q=-7;q<=7;q+=2)b.ball(dz<0?'#e8c547':'#5fae3f',x+q,.5,z+k,.5,1,1.4,1);return}
if(dx==-70&&dz==-44){b.add(GEO.taper,'#e8dcc0',x,6,z,4,12,4);b.add(GEO.cone,'#8a3b2b',x,13.5,z,4,3,4);for(let q=0;q<4;q++){const r=q*1.571+.5;b.add(GEO.box,'#f4f0e0',x+Math.cos(r)*4,11+Math.sin(r)*4,z+4.2,8,1.1,.2,0,0,r)}solid(x,z,7,7,12);return}
if(dx==70&&dz==44){b.box('#e8e2d0',x,4,z,9,8,13);b.box('#e8e2d0',x,8,z-5,4.5,16,4.5);b.add(GEO.cone,'#6b3a2a',x,19,z-5,3.6,6,3.6,0,.785);b.box('#d9a520',x,23,z-5,.3,2,.3);b.box('#d9a520',x,23.3,z-5,1.2,.3,.3);solid(x,z,9,13,8);return}
const red=a==20&&far,c=red?'#a8432f':pick(['#f2ead8','#d9b98f','#c9d9b0']),f=dz<0?1:-1;b.box(c,x,2,z,9,4,7);for(const e of[-1,1])b.add(GEO.box,red?'#5a3a28':'#b8933f',x,5,z+e*2,10.4,.5,5,e*.6);b.box('#7a4a2b',x,1.3,z+f*3.55,1.6,2.6,.15);for(const e of[-3,3]){n.box('#ffe6a8',x+e,2.2,z+f*3.55,1.4,1.2,.1);b.ball('#e6c25a',x+e*1.8,.8,z+f*6,1,1.2,.8,1)}for(let q=-6;q<=6;q+=2)b.box('#8a6a45',x+q,.6,z+f*8,.25,1.2,.25);solid(x,z,9,7,6)};
for(const t of TOWNS){for(const dx of[-70,-45,-20,20,45,70])for(const dz of[-44,-20,20,44]){const x=t.x+dx,z=t.z+dz,c=pick(col),h=R(5,9);if(t.city)continue;if(t.z<-300){village(t,x,z,dx,dz);continue}if(t===TOWNS[0]&&dx===-20&&dz<0)continue;if(t===TOWNS[0]){const c=pick(['#f7a8c4','#8fdcd4','#ffe3a3','#c9b6f2','#ffb38a','#9fd0f5']);if(dz<-30){b.box(c,x,3.3,z,12,6,10);{const h=new THREE.Shape();h.moveTo(-6,6.25);h.lineTo(6,6.25);h.lineTo(0,9.15);const q=new THREE.ExtrudeGeometry(h,{depth:13,bevelEnabled:false});b.add(q,'#8a5a42',x-6.5,0,z,1,1,1,0,Math.PI/2,0);q.dispose();b.box('#5a3a28',x,9.15,z,13.1,.16,.4)}for(const e of[-6.52,6.32])gable(c,x+e,z);b.box('#fff',x,3.4,z+6,12,.25,2.4);for(const a of[-5.5,0,5.5])b.cyl('#fff',x+a,1.7,z+6.9,.18,3.4);b.box('#5a3a28',x,1.5,z+5.05,1.8,3,.15);for(const a of[-3.6,3.6])for(const y of[2,5]){n.box('#ffe6a8',x+a,y,z+5.05,2,1.5,.1);b.box('#6b5a45',x+a,y-.95,z+5.3,2.2,.35,.5)}solid(x,z,12,10,9)}continue}
if(t.k==0){for(let i=0;i<3;i++)b.box(i%2?'#fff3e6':c,x,i*3+1.5,z,13-i*3,3,12-i*3);n.box('#ffd98a',x,1.8,z+(dz<0?6.05:-6.05),7,1.2,.1);solid(x,z,13,12,9)}
else if(t.k==1){b.cyl(c,x,h/2,z,5.5,h);b.add(GEO.half,'#fff3e6',x,h,z,5.8,3.6,5.8);n.add(GEO.ring,'#ff4f87',x,h*.6,z,5.7,5.7,3,Math.PI/2);solid(x,z,10,10,h)}
else if(t.k==2){const H=R(10,22);b.box('#27364f',x,H/2,z,10,H,10);for(let y=2;y<H;y+=4)n.box(y%8<4?'#4cf0ff':'#b45cff',x,y,z,10.1,.35,10.1);solid(x,z,10,10,H)}
else{for(const a of[-4,4])for(const d of[-4,4])b.cyl('#6b4a2e',x+a,1.5,z+d,.4,3);b.box(c,x,5,z,11,4,10);b.add(GEO.cone,'#c0643a',x,8.5,z,8.5,3,8,0,Math.PI/4);solid(x,z,9,9,9)}}
b.box('#39404f',t.x,3,t.z+9,.4,6,.4);const m=new THREE.Mesh(new THREE.PlaneGeometry(22,4),paint(512,96,(c,w,h)=>{c.fillStyle='#14213d';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 40px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t.n,w/2,h/2,w-16)}));m.material.side=THREE.DoubleSide;m.position.set(t.x,8,t.z+9);sc.add(m);
if(!t.city)for(const e of[-1,1])for(const d of t===TOWNS[0]?[]:[-1,1])for(let k=0;k<2;k++)ped(look(false),{cx:t.x+e*32,cz:t.z+d*32,s:R(0,159),v:R(1.6,3.2)*(k?1:-1)})}
/* ---------- gra 2D na konsoli: wyścig w ruchu ulicznym ---------- */
function raceGame(mirror){const wrap=document.createElement('div');wrap.style.cssText='position:fixed;inset:0;display:none;place-content:center;justify-items:center;gap:10px;background:#05060fb0;z-index:6;color:#fff;font:600 14px Rubik,sans-serif;text-align:center';
const c=document.createElement('canvas');c.width=640;c.height=400;c.style.cssText='width:min(92vw,128vh,900px);border:14px solid #0c0d10;border-radius:16px;box-shadow:0 0 50px #4cc9f066';
const tip=document.createElement('div');tip.textContent='A / D lub ← → : skręt · W / S lub ↑ ↓ : gaz i hamulec · Enter: od nowa · Esc / F: odłóż pada';wrap.append(c,tip);document.body.appendChild(wrap);
const g=c.getContext('2d'),keys={},L=170,R_=470,LANES=[208,283,358,433];let on=false,done=null,s=null,best=0,last=0,frame=0;
const reset=()=>s={x:283,v:260,road:0,cars:[],coins:[],gap:60,free:1,ct:1,life:3,score:0,hurt:0,over:false};
const car=(x,y,col,me)=>{g.fillStyle='#10131a';for(const e of[-22,17])for(const f of[-28,14])g.fillRect(x+e,y+f,5,16);g.fillStyle=col;g.fillRect(x-19,y-36,38,72);g.fillStyle='#14213d';g.fillRect(x-14,y-(me?14:-2),28,17);g.fillStyle=me?'#fff7c2':'#ff3b3b';for(const e of[-14,7])g.fillRect(x+e,y+(me?-36:-36),7,5)};
function update(dt){if(s.over)return;const k=(a,b)=>keys[a]||keys[b];
s.v=Math.max(140,Math.min(430,s.v+((k('KeyW','ArrowUp')?220:0)-(k('KeyS','ArrowDown')?320:0)+8)*dt));
s.x=Math.max(L+22,Math.min(R_-22,s.x+((k('KeyD','ArrowRight')?1:0)-(k('KeyA','ArrowLeft')?1:0))*300*dt));
s.road=(s.road+s.v*dt)%60;s.score+=s.v*dt/20;s.hurt=Math.max(0,s.hurt-dt);
if((s.gap-=(s.v-110)*dt)<=0){s.gap=250;const f=s.free=Math.max(0,Math.min(3,s.free+(Math.random()*3|0)-1)),o=[0,1,2,3].filter(i=>i!=f).sort(()=>Math.random()-.5).slice(0,s.score>1500?2:1);
for(const i of o)s.cars.push({x:LANES[i],y:-50,v:110,c:['#ffd23f','#4cf0ff','#7dff9b','#b45cff','#ffffff'][Math.random()*5|0]})}
if((s.ct-=dt)<=0){s.ct=1.4;s.coins.push({x:LANES[Math.random()*4|0],y:-20})}
for(const q of s.cars){q.y+=(s.v-q.v)*dt;if(!s.hurt&&Math.abs(q.x-s.x)<36&&Math.abs(q.y-330)<68){s.life--;s.hurt=1.4;s.v=160;q.y=999;sfx('crash');if(s.life<=0){s.over=true;best=Math.max(best,s.score|0)}}}
for(const q of s.coins){q.y+=s.v*dt;if(Math.abs(q.x-s.x)<32&&Math.abs(q.y-330)<46){s.score+=50;q.y=999;sfx('click')}}
s.cars=s.cars.filter(q=>q.y<460);s.coins=s.coins.filter(q=>q.y<430)}
function draw(){g.fillStyle='#2f8f4a';g.fillRect(0,0,640,400);for(let y=-60;y<460;y+=60){const yy=y+s.road;g.fillStyle='#57a64a';g.fillRect(0,yy,640,30);for(const x of[70,570]){g.fillStyle='#1f6b3a';g.beginPath();g.arc(x+(y%120?28:-28),yy,19,0,7);g.fill()}}
g.fillStyle='#3a3f4a';g.fillRect(L,0,R_-L,400);for(let y=-60;y<460;y+=30){g.fillStyle=(y/30&1)?'#fff':'#e4572e';for(const x of[L-10,R_])g.fillRect(x,y+s.road,10,30)}
g.fillStyle='#fff';for(const x of[245,320,395])for(let y=-60;y<460;y+=60)g.fillRect(x-3,y+s.road,6,32);
for(const q of s.coins){g.fillStyle='#ffd23f';g.beginPath();g.arc(q.x,q.y,11,0,7);g.fill();g.fillStyle='#8a6d10';g.fillRect(q.x-2,q.y-6,4,12)}
for(const q of s.cars)car(q.x,q.y,q.c);if(!s.hurt||(s.hurt*10|0)%2)car(s.x,330,'#ff4f87',true);
g.textAlign='left';g.font='700 20px Impact,sans-serif';g.fillStyle='#fff';g.fillText('WYNIK '+(s.score|0),14,28);g.fillText('REKORD '+best,14,54);g.fillText((s.v*.45|0)+' km/h',14,386);g.fillText('❤'.repeat(Math.max(0,s.life)),540,28);
if(s.over){g.fillStyle='#05060fcc';g.fillRect(0,120,640,160);g.textAlign='center';g.fillStyle='#ffd23f';g.font='900 56px Impact,sans-serif';g.fillText('KRAKSA!',320,190);g.fillStyle='#fff';g.font='700 22px Impact,sans-serif';g.fillText('Wynik '+(s.score|0)+' · Enter: jeszcze raz',320,240)}}
function loop(now){if(!on)return;update(Math.min(.05,(now-last)/1000||0));last=now;draw();if(++frame%3==0)mirror(c);requestAnimationFrame(loop)}
function close(){if(!on)return;on=false;wrap.style.display='none';paused=false;for(const k in keys)delete keys[k];lock();const d=done;done=null;if(d)d()}
addEventListener('keydown',e=>{if(!on)return;e.preventDefault();e.stopImmediatePropagation();if(e.code=='Escape'||e.code=='KeyF'){if(!e.repeat)close();return}if(e.code=='Enter'&&s.over)reset();keys[e.code]=true},true);
addEventListener('keyup',e=>{if(!on)return;e.stopImmediatePropagation();keys[e.code]=false},true);
return{close,open(cb){done=cb;on=true;reset();paused=true;free();for(const k in K)K[k]=false;wrap.style.display='grid';last=performance.now();requestAnimationFrame(loop)}}}
/* ---------- dom Yung Adisza: duży, 2 piętra, dach, konsola z grą, łóżko ---------- */
{const X=-640,Z=-48,S=1.8,FV=1.35,H2=3.3,H=H2*S,g0=new THREE.Group(),g1=new THREE.Group(),roof=new THREE.Group();sc.add(g0,g1,roof);
const b0=new Bag(),b1=new Bag(),br=new Bag(),n0=new Bag(),n1=new Bag();
/* box: bryła domu (skala S we wszystkich osiach); fb: meble (szerokie jak dom, wysokość dopasowana do postaci) */
const box=(b,c,u,y,v,w,h,d)=>b.box(c,X+u*S,y*S,Z+v*S,w*S,h*S,d*S);
let base=0;const fb=(b,c,u,y,v,w,h,d)=>b.box(c,X+u*S,base+y*FV,Z+v*S,w*S,h*FV,d*S);
const fball=(b,c,u,y,v,r,sy=1)=>b.ball(c,X+u*S,base+y*FV,Z+v*S,r*S,1,sy,1);
const cols=[],col=(u,v,w,d,floor=null,h=H)=>{const s={x:X+u*S,z:Z+v*S,w:w*S/2,d:d*S/2,h};solids.push(s);cols.push({s,floor,w:w*S/2,d:d*S/2});return s};
const WALL='#f8f8f6',TRIM='#ffffff',WOOD='#b9824f',DARK='#3b2a22',BRICK='#a8533a';
const wall=(b,n,ax,p,a,z,y0,holes)=>{const put=(c,s,y,len,h,t=.25,off=0)=>ax=='x'?box(b,c,s,y,p+off,len,h,t):box(b,c,p+off,y,s,t,h,len);let s=a;
for(const[m,w,door]of holes){const l=m-w/2;if(l>s)put(WALL,(s+l)/2,y0+H2/2,l-s,H2);s=m+w/2;
if(door){put(WALL,m,y0+3.05,w,.5);for(const k of[l-.08,s+.08])for(const e of[-.15,.15])put(TRIM,k,y0+1.4,.16,2.8,.08,e);continue}
put(WALL,m,y0+.5,w,1);put(WALL,m,y0+2.9,w,.8);
for(const e of[-.14,.14]){put(TRIM,m,y0+.98,w+.3,.12,.14,e);put(TRIM,m,y0+2.53,w+.3,.14,.08,e);for(const k of[l,m,s])put(TRIM,k,y0+1.75,.08,1.5,.08,e);put(TRIM,m,y0+1.85,w,.05,.06,e)}}
if(z>s)put(WALL,(s+z)/2,y0+H2/2,z-s,H2)};
/* podłogi i ściany */
const planks=(b,y,u0,u1,v0,v1)=>{for(let i=0,u=u0;u<u1-.01;i++,u+=.6){const w=Math.min(.6,u1-u);for(let j=0,v=v0-(i*.9)%2.4;v<v1;j++,v+=2.4){const a=Math.max(v0,v),z=Math.min(v1,v+2.4);if(z-a>.05)box(b,['#b77f4b','#c8915a','#a9713f','#bd8751'][(i*3+j)%4],u+w/2,y,(a+z)/2,w-.025,.012,z-a-.025)}}};
box(b0,'#6e4a2c',0,.04,0,16,.06,13);planks(b0,.074,-8,8,-6.5,6.5);planks(b1,H2+.006,-8,5.4,-6.5,6.5);
box(b1,WOOD,-1.3,H2-.08,0,13.4,.16,13);box(b1,WOOD,6.7,H2-.08,-5,2.6,.16,3);
const front=[[-5,2.4],[0,2.4,true],[5,2.4]];
wall(b0,n0,'x',6.5,-8.12,8.12,0,[front[0],front[1]]);wall(b1,n1,'x',6.5,-8.12,8.12,H2,[[0,2.4]]);
for(const[b,n,y]of[[b0,n0,0],[b1,n1,H2]]){wall(b,n,'x',-6.5,-8.12,8.12,y,[]);wall(b,n,'z',-8,-6.5,6.5,y,[[4,2]]);wall(b,n,'z',8,-6.5,6.5,y,y?[[0,2]]:[])}
col(-4.6,6.5,6.8,.3);col(4.6,6.5,6.8,.3);col(0,-6.5,16.3,.3);col(-8,0,.3,13);col(8,0,.3,13);
/* cegła, gzymsy, narożniki, okiennice i skrzynki z kwiatami */
for(const u of[-4.68,4.68]){box(b0,'#eeeeea',u,.35,6.68,6.95,.7,.1);for(let k=0;k<14;k++)box(b0,'#d8d8d3',u-3.2+k*.5,.35,6.74,.04,.7,.02)}
box(b1,TRIM,0,H2,6.68,16.6,.25,.16);box(b1,TRIM,0,H2,-6.68,16.6,.25,.16);box(br,TRIM,0,2*H2-.05,0,16.7,.2,13.6);
for(const u of[-8.08,8.08])for(const v of[-6.58,6.58]){box(b0,TRIM,u,H2/2,v,.3,H2,.3);box(b1,TRIM,u,H2*1.5,v,.3,H2,.3)}
for(const[b,y,us]of[[b0,0,[-5]],[b1,H2,[0]]])for(const u of us){for(const e of[-1,1]){box(b,'#1f5f73',u+e*1.55,y+1.75,6.68,.55,1.65,.08);for(let k=0;k<5;k++)box(b,'#2b7a90',u+e*1.55,y+1.15+k*.3,6.73,.45,.08,.03)}
box(b,'#8a5a3b',u,y+.78,6.85,2.5,.25,.35);for(let k=0;k<9;k++)b.ball(['#ff6fb5','#ffd23f','#ff5d5d','#2f9e54'][k%4],X+(u-1.1+k*.27)*S,(y+1)*S,Z+6.88*S,.24)}
/* schody i poręcz */
for(let i=0;i<22;i++){const v=3.34-i*7/22,h=(i+1)*H2/22;box(b0,i%2?'#a8713f':WOOD,6.65,h/2,v,2.4,h,7/22)}
for(let i=0;i<=10;i++){const v=3.5-i*.7,y=i*H2/10;box(b0,DARK,5.42,y+.45,v,.07,.9,.07)}
for(let i=0;i<22;i++)box(b0,DARK,5.42,(i+.5)*H2/22+.9,3.34-i*7/22,.1,.09,7/22+.03);
for(let v=-3.5;v<=6.4;v+=.6)box(b1,DARK,5.42,H2+.45,v,.07,.9,.07);box(b1,DARK,5.42,H2+.9,1.5,.11,.09,10);
col(5.42,0,.14,7);col(5.42,-5,.14,3,0);col(5.42,5,.14,3,1);
/* ---------- parter ---------- */
base=0;
fb(b0,'#2e8c8c',-4.9,.07,1,4.6,.03,4.6);fb(b0,'#e8f4f2',-4.9,.09,1,3.8,.02,3.8);
fb(b0,'#f4f4f4',-7.45,.42,1,.8,.55,3.4);for(const v of[-.45,2.45]){fb(b0,DARK,-7.45,.1,v,.6,.2,.12)}for(const v of[0,1,2])fb(b0,'#b9824f',-7.04,.42,v,.03,.42,.92);
fb(b0,'#08090c',-7.76,1.85,1,.08,1.72,2.98);fb(b0,'#3a3f4a',-7.73,.96,1,.1,.05,3);fb(b0,'#17181d',-7.35,.78,1.6,.3,.14,1.3);fb(n0,'#4cc9f0',-7.19,.78,1.6,.02,.03,1.1);
fb(b0,'#ffffff',-7.3,.73,.1,.42,.05,.8);fb(b0,'#0c0d10',-7.3,.8,.1,.38,.09,.72);fb(b0,'#ffffff',-7.3,.87,.1,.42,.05,.8);fb(n0,'#2f7dff',-7.08,.8,.1,.02,.03,.66);
for(const v of[-1.15,3.15]){fb(b0,'#1b1d24',-7.45,.9,v,.5,1.8,.55);for(const[y,r]of[[.55,.2],[1.15,.16],[1.55,.08]]){b0.add(GEO.ball,'#9aa3b2',X-7.19*S,y*FV,Z+v*S,.05,r*S,r*S);b0.add(GEO.ball,'#050608',X-7.17*S,y*FV,Z+v*S,.05,r*.65*S,r*.65*S)}fb(n0,'#b45cff',-7.19,.05,v,.02,.05,.5)}
/* kanapa (niska, żeby dało się na niej usiąść) i fotel */
fb(b0,'#37474f',-3.05,.3,1,1.2,.3,3.6);for(const v of[-.2,1,2.2]){fb(b0,'#546e7a',-3.1,.54,v,1.05,.2,1.16);fb(b0,'#607d8b',-2.67,.98,v,.28,.68,1.14)}fb(b0,'#37474f',-2.45,.8,1,.22,1.1,3.6);
for(const v of[-.98,2.98]){fb(b0,'#455a64',-3.05,.6,v,1.25,.6,.34);b0.add(GEO.ball,'#546e7a',X-3.05*S,.92*FV,Z+v*S,.64*S,.12*FV,.2*S)}for(const u of[-3.55,-2.45])for(const v of[-.9,2.9])fb(b0,'#c9a15a',u,.08,v,.1,.16,.1);
for(const[v,c]of[[-.45,'#ffd23f'],[2.45,'#e4572e']])b0.add(GEO.ball,c,X-2.9*S,.95*FV,Z+v*S,.14*S,.3*FV,.34*S);
fb(b0,'#2b7a90',-4.7,.37,3.7,1.3,.34,1.1);fb(b0,'#348ea6',-4.7,.6,3.65,1.05,.16,.95);fb(b0,'#2b7a90',-4.7,.95,4.2,1.45,.9,.28);for(const e of[-.66,.66])fb(b0,'#226273',-4.7+e,.62,3.75,.22,.5,1.15);for(const e of[-.55,.55])for(const d of[3.3,4.15])fb(b0,DARK,-4.7+e,.1,d,.1,.2,.1);
fb(b0,WOOD,-4.9,.55,1,1,.12,1.7);for(const v of[.35,1.65])fb(b0,DARK,-4.9,.27,v,.7,.45,.12);
fb(b0,'#e8ecf4',-4.9,.68,.7,.2,.16,.2);fb(b0,'#ff4f87',-4.8,.63,1.4,.4,.05,.55);
col(-7.45,1,.8,3.4,0);col(-2.95,1,1.3,3.9,0);col(-4.7,3.9,1.5,1.2,0);col(-4.9,1,1,1.7,0);
/* kuchnia z wyspą i jadalnia */
fb(b0,'#f4f4f4',-4.6,.65,-5.95,5.2,1.3,.9);fb(b0,'#3a3f4a',-4.6,1.35,-5.95,5.3,.1,1);fb(b0,'#17181d',-5.6,1.42,-5.95,1,.03,.7);fb(b0,'#cfd6de',-3.4,1.42,-5.95,.9,.05,.6);
for(let u=-6.5;u<=-2.5;u+=1.3){fb(b0,'#22c1c3',u,2.75,-6.2,1.2,.9,.5);fb(b0,DARK,u,.7,-5.47,.04,1,.03)}
fb(b0,'#dfe6ee',-1.2,1.3,-5.9,1.2,2.6,1);fb(b0,'#7d8794',-.75,1.5,-5.37,.07,.9,.07);
fb(b0,WOOD,1.7,1,-3.2,2.6,.12,1.5);for(const u of[.6,2.8])for(const v of[-3.8,-2.6])fb(b0,DARK,u,.47,v,.12,.94,.12);
for(const e of[-1,1])for(const u of[1,2.4]){const v=-3.2+e*1.2;fb(b0,WOOD,u,.62,v,.72,.08,.68);fb(b0,'#22c1c3',u,.69,v,.64,.07,.6);for(const a of[-.3,.3]){for(const d of[-.27,.27])fb(b0,DARK,u+a,.3,v+d,.08,.6,.08);fb(b0,DARK,u+a,1.05,v+e*.3,.08,.85,.08)}for(const y of[1.05,1.38])fb(b0,WOOD,u,y,v+e*.3,.68,.17,.07)}
fb(b0,'#ffffff',1.7,1.09,-3.2,.5,.05,.5);for(let k=0;k<3;k++)fball(b0,['#ff5d5d','#ffd23f','#7fbf3a'][k],1.55+k*.15,1.18,-3.2,.1);
col(-3.4,-5.95,7.8,1,0);col(1.7,-3.2,2.6,1.5,0);
/* regał i pianino */
fb(b0,DARK,4.3,1.4,-6.1,1.9,2.8,.5);for(let k=0;k<3;k++)for(let q=0;q<9;q++)fb(b0,['#c2253d','#1f5f73','#ffd23f','#45b566','#8e5bd0'][(q+k*2)%5],3.55+q*.18,.6+k*.8,-5.84,.14,.55,.08);
col(4.3,-6.1,1.9,.6,0);
/* ---------- piętro: sypialnia, biurko, wanna ---------- */
base=H;
fb(b1,'#8e5bd0',-4.5,.02,-2.6,5,.03,5.2);
fb(b1,DARK,-5,.3,-3.6,3.2,.45,4.2);fb(b1,'#ffffff',-5,.62,-3.6,3,.3,4);fb(b1,'#3d6fd9',-5,.8,-2.9,3.1,.14,2.7);
for(const u of[-5.75,-4.25])fb(b1,'#fff4c9',u,.88,-5.1,1.1,.22,.7);fb(b1,DARK,-5,1.2,-5.85,3.4,1.8,.2);
for(const u of[-7.15,-2.85]){fb(b1,WOOD,u,.45,-5.7,.8,.9,.8);fb(b1,DARK,u,1,-5.7,.08,.2,.08);fball(n1,'#ffd98a',u,1.3,-5.7,.2)}
fb(b1,WOOD,.6,1.5,-6,2.8,3,.8);fb(b1,DARK,.6,1.5,-5.58,.04,2.8,.03);for(const u of[.45,.75])fb(b1,'#e0b84a',u,1.5,-5.56,.05,.4,.05);
fb(b1,WOOD,-7.3,1.1,.6,.9,.12,2.4);for(const v of[-.45,1.65])fb(b1,DARK,-7.3,.52,v,.7,1.05,.1);fb(b1,'#0c0d10',-7.55,1.8,.6,.08,1,1.3);fb(n1,'#4cc9f0',-7.5,1.8,.6,.02,.8,1.15);
fb(b1,'#17181d',-7.3,1.2,.05,.35,.04,.9);fb(n1,'#ff4f87',-7.3,1.23,.05,.28,.02,.8);fb(b1,'#17181d',-7.25,1.21,1.05,.22,.08,.16);
fb(b1,'#15171d',-7.35,1.6,1.55,.55,.9,.35);for(let k=0;k<3;k++)b1.add(GEO.ball,['#4cf0ff','#b45cff','#ff4f87'][k],X-7.07*S,H+(1.35+k*.26)*FV,Z+1.55*S,.04,.1*S,.1*S);
fb(b1,'#17181d',-6.2,.65,.6,.75,.14,.75);fb(b1,'#c2253d',-6.2,.75,.6,.68,.08,.68);fb(b1,'#17181d',-5.82,1.35,.6,.16,1.3,.75);fb(b1,'#c2253d',-5.91,1.35,.6,.04,1.2,.25);fb(b1,'#8a93a3',-6.2,.35,.6,.12,.5,.12);fb(b1,'#17181d',-6.2,.08,.6,.8,.08,.14);fb(b1,'#17181d',-6.2,.08,.6,.14,.08,.8);
/* mikrofon studyjny */
fb(b1,'#8e1f3a',-2.6,.05,2.6,2,.03,1.8);b1.cyl('#17181d',X-2.6*S,H+.12,Z+2.6*S,.55,.1);b1.cyl('#8a93a3',X-2.6*S,H+1.5,Z+2.6*S,.06,2.8);b1.add(GEO.ball,'#c9ced6',X-2.6*S,H+3.05,Z+2.6*S,.22,.34,.22);b1.add(GEO.ball,'#17181d',X-2.6*S,H+3.05,Z+2.45*S,.34,.34,.04);
fb(b1,'#ffffff',2.6,.24,4.6,2.8,.12,1.4);for(const d of[-.72,.72]){fb(b1,'#ffffff',2.6,.6,4.6+d,3,.7,.16);fb(b1,'#e9eef3',2.6,.98,4.6+d,3.15,.08,.24)}for(const a of[-1.45,1.45]){fb(b1,'#ffffff',2.6+a,.6,4.6,.16,.7,1.6);fb(b1,'#e9eef3',2.6+a,.98,4.6,.24,.08,1.6)}
for(const a of[-1.25,1.25])for(const d of[-.55,.55])fball(b1,'#d9b45a',2.6+a,.1,4.6+d,.1);fb(b1,'#c9ced6',4.22,.95,4.6,.08,1.2,.08);fb(b1,'#c9ced6',4,1.55,4.6,.5,.07,.08);
col(-5,-3.6,3.3,4.3,1);col(-7.15,-5.7,.8,.8,1);col(-2.85,-5.7,.8,.8,1);col(.6,-6,2.8,.9,1);col(-7.3,.6,.9,2.4,1);col(2.6,4.6,3,1.6,1);
/* rośliny, obrazy, lampy sufitowe */
for(const[b,n,y]of[[b0,n0,0],[b1,n1,H]]){base=y;for(const[u,c]of(y?[[-1.8,'#ff4f87'],[3.7,'#4cc9f0']]:[[.9,'#ff4f87'],[2.7,'#4cc9f0']])){fb(b,DARK,u,2.3,-6.33,1.2,1.1,.06);fb(b,c,u,2.3,-6.28,1,.9,.03)}
for(const[u,v]of[[-3.5,0],[2,1.5]]){n.cyl('#ffe6a8',X+u*S,y+H-.55,Z+v*S,.8,.14);b.cyl(DARK,X+u*S,y+H-.4,Z+v*S,.05,.3)}}
base=0;
/* dach z dachówką, lukarny, komin */
{const s=new THREE.Shape();s.moveTo(-7.3,0);s.lineTo(7.3,0);s.lineTo(0,3.6);const q=new THREE.ExtrudeGeometry(s,{depth:17,bevelEnabled:false});br.add(q,'#b8472f',X-8.5*S,2*H,Z,S,S,S,0,Math.PI/2,0);q.dispose()}
const ang=Math.atan2(3.6,7.3);for(const e of[-1,1])for(let k=0;k<11;k++){const t=k/11;br.add(GEO.box,k%2?'#a63d28':'#c9573b',X,2*H+(3.6*t+.07)*S,Z+e*7.3*(1-t)*S,17.1*S,.1*S,.5*S,e*ang,0,0)}
box(br,'#7a2d1e',0,2*H2+3.68,0,17.2,.22,.5);
for(const e of[-8.53,8.53]){br.cyl('#ffd98a',X+e*S,2*H+1.4*S,Z,.1,.1);br.add(GEO.ball,TRIM,X+e*S,2*H+1.3*S,Z,.12,1.3,1.3);br.add(GEO.ball,'#7fc8e8',X+e*(S+.02),2*H+1.3*S,Z,.1,1,1)}
box(br,BRICK,4.8,2*H2+2.9,-2,1.1,2.8,1.1);box(br,DARK,4.8,2*H2+4.35,-2,1.35,.18,1.35);
/* ganek, schodek, latarenki, ścieżka, ogródek */
box(b0,'#b8472f',0,3.3,7.4,5,.2,1.9);box(b0,TRIM,0,3.17,7.4,5.1,.08,1.95);for(const u of[-2.2,2.2]){box(b0,TRIM,u,1.55,8.15,.22,3.1,.22);box(b0,TRIM,u,.15,8.15,.4,.3,.4);col(u,8.15,.22,.22)}
for(const u of[-1.7,1.7]){box(b0,DARK,u,2.3,6.72,.2,.5,.1);box(n0,'#ffe6a8',u,2.3,6.82,.18,.32,.12)}
box(b0,'#d9d4c7',0,.04,8.1,3,.04,3.2);
for(const e of[-1,1]){for(let u=2.8;u<8;u+=.6){b0.ball(u%1.2<.6?'#2f8f4a':'#45b566',X+e*u*S,.6,Z+7.25*S,.75);b0.ball(['#ff6fb5','#ffd23f','#ffffff'][Math.round(u*3)%3],X+e*u*S,1.3,Z+7.45*S,.28)}
for(let u=2.6;u<=8.1;u+=.45)b0.box(TRIM,X+e*u*S,.7,Z+8.35*S,.22,1.4,.18);b0.box(TRIM,X+e*5.35*S,1,Z+8.35*S,5.6*S,.16,.12)}
for(const[b,g]of[[b0,g0],[b1,g1],[br,roof]])b.mesh(VC,g);n0.mesh(NEON,g0);n1.mesh(NEON,g1);
for(const g of[g1,roof])g.traverse(o=>{o.castShadow=false});
const sign=new THREE.Mesh(new THREE.PlaneGeometry(6,1),paint(384,64,c=>{c.fillStyle='#14213d';c.fillRect(0,0,384,64);c.fillStyle='#ffd23f';c.font='700 34px Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('DOM YUNG ADISZA',192,34)}));sign.position.set(X,6.75,Z+8.4*S);g0.add(sign);
/* drzwi */
const door=new THREE.Group(),w=new Bag();door.position.set(X-1.2*S,0,Z+6.5*S);w.box('#1f5f73',1.18*S,1.4*S,0,2.36*S,2.8*S,.22);for(const y of[.75,1.95])w.box('#2b7a90',1.18*S,y*S,0,1.6*S,.8*S,.28);for(const e of[-.2,.2])w.ball('#e0b84a',2.05*S,2.1,e,.14);w.mesh(VC,door);g0.add(door);
const doorS=col(0,6.5,2.4,.25,0);
/* telewizor */
const tvc=document.createElement('canvas');tvc.width=320;tvc.height=200;const tx=tvc.getContext('2d'),tex=new THREE.CanvasTexture(tvc);
const screen_=new THREE.Mesh(new THREE.PlaneGeometry(2.85*S,1.6*FV),new THREE.MeshBasicMaterial({map:tex}));screen_.position.set(X-7.67*S+.05,1.85*FV,Z+S);screen_.rotation.y=Math.PI/2;screen_.visible=false;g0.add(screen_);
/* pad w rękach */
const pad=new THREE.Group();{const p=new Bag();p.box('#1b1e27',0,0,0,.52,.13,.24);for(const e of[-1,1])p.ball('#1b1e27',e*.25,-.03,-.04,.13);for(const e of[-1,1])p.cyl('#4cc9f0',e*.1,.09,0,.04,.05);p.ball('#ff4f87',.22,.09,.02,.035);p.mesh(VC,pad)}pad.position.set(0,1.62,.62);pad.rotation.x=-.5;pad.visible=false;body.add(pad);
const wm=new THREE.MeshBasicMaterial({color:'#4cc3f0',transparent:true,opacity:.7}),water=new THREE.Mesh(new THREE.BoxGeometry(2.76*S,1,1.3*S),wm),stream=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,1,8),wm);water.visible=stream.visible=false;g1.add(water,stream);
let fill=0,want=0;
const bath=dt=>{const old=fill;fill=want?Math.min(1,fill+dt/6):Math.max(0,fill-dt/4);const h=.62*FV*fill,y0=H+.3*FV;water.visible=fill>0;water.scale.y=Math.max(.01,h);water.position.set(X+2.6*S,y0+h/2,Z+4.6*S);
stream.visible=want&&fill<1;const top=H+1.52*FV;stream.scale.y=top-y0-h;stream.position.set(X+3.8*S,(top+y0+h)/2,Z+4.6*S);if(want&&old<1&&fill==1)say('Wanna pełna 🛁',2)};
const LINES=['Yo, yo, Yung Adisz na majku!','Ela, dance, rusz się, dawaj!','GottaStral wbija, cała chata skacze','Biały dom, nowy bit, sąsiad płacze','Yo, ela dance, ręce w górę','Wifi mocne, a ja płynę jak po chmurze'];
let rap=null;const sub=document.createElement('div');sub.style.cssText='position:fixed;left:50%;top:18%;transform:translateX(-50%);display:none;padding:10px 18px;border-radius:12px;background:#14213ddd;color:#ffd23f;font:700 22px Rubik,sans-serif;text-align:center;max-width:90vw;z-index:4';document.body.appendChild(sub);
const stopRap=()=>{if(!rap)return;clearInterval(rap.id);rap.ac.close();window.speechSynthesis&&speechSynthesis.cancel();rap=null;sub.style.display='none';body.position.y=0;rest()};
const startRap=()=>{const ac=new(window.AudioContext||window.webkitAudioContext)();let n=0;
const hit=(f,d,v,type)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f/3,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)};
const step=()=>{const k=n%8;if(k==0||k==3||k==4)hit(150,.3,.5,'sine');if(k==2||k==6)hit(900,.1,.15,'square');hit(7000,.03,.04,'square');if(n%16==0){const l=LINES[n/16%LINES.length];sub.textContent='🎤 '+l;if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(l);u.lang='pl-PL';u.rate=1.25;u.pitch=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}}n++};
rap={ac,id:setInterval(step,170),x:pos.x,z:pos.z};sub.style.display='block';step()};
let lvl=0,open=false,sleep=0,mine=null,playing=false;
const fade=document.createElement('div');fade.style.cssText='position:fixed;inset:0;background:#05060f;opacity:0;pointer-events:none;transition:opacity .8s;z-index:5';document.body.appendChild(fade);
const U=()=>pos.x-X,V=()=>pos.z-Z,inside=()=>Math.abs(U())<8*S&&Math.abs(V())<6.5*S;
const height=(u,v)=>u>5.42*S&&Math.abs(v)<3.5*S?H*(3.5*S-v)/(7*S):lvl*H;
const spot=()=>{if(drive||job)return null;const u=U()/S,v=V()/S;
if(lvl==0&&Math.abs(u)<2&&Math.abs(v-6.5)<1.7)return'door';
if(lvl==0&&u<-1.2&&u>-7.6&&v>-2.5&&v<4.5&&inside())return'tv';
if(lvl==1&&Math.hypot(u+5,v+3.6)<3.4&&inside())return'bed';
if(lvl==1&&Math.hypot(u+2.6,v-2.6)<1.5)return'mic';if(lvl==1&&Math.hypot(u-2.6,v-4.6)<2.4)return'bath';return null};
/* ---------- granie na konsoli: podejście, włączenie, pad, kanapa ---------- */
const place=(dy=0)=>{man.position.set(pos.x,dy,pos.z);man.rotation.set(0,face,0)};
const hold=(k=1)=>{arms.forEach((a,i)=>{const e=i?1:-1;a.sh.rotation.set(-.55*k,0,e*.15-e*.32*k);a.el.rotation.set(-1.15*k,0,0);a.h.curl(.45+.7*k);a.h.g.visible=true})};
const go=(u,v,carry)=>({tick(k,dt){const s=job.q[0],dx=X+u*S-pos.x,dz=Z+v*S-pos.z,d=Math.hypot(dx,dz),m=Math.min(d,6*dt);
if(d<.1||s.t>3){pos.x=X+u*S;pos.z=Z+v*S;s.done=true}else{pos.x+=dx/d*m;pos.z+=dz/d*m;face=Math.atan2(dx,dz);walk+=m*1.1;animate(true,false,dt)}if(carry)hold();place()}});
const reach=(t,fn)=>{let done=false;return{d:t,start(){rest();face=-Math.PI/2},tick(u){const k=Math.sin(Math.PI*u);body.position.y=-.55*k;body.rotation.x=.42*k;
legs.forEach(l=>{l.hip.rotation.x=-.75*k;l.knee.rotation.x=1.35*k});const a=arms[1];a.sh.rotation.x=-1.35*k;a.el.rotation.x=-.15;a.h.curl(u>.5?1.1:.1);if(u>.5&&!done){done=true;fn()}place()},end(){rest()}}};
const sitting_=up=>({d:.8,tick(u){const k=ease(up?1-u:u);face=-Math.PI/2;sitPose(k);hold();body.rotation.x=-.12*k;place(-.25*k)}});
const play=()=>{mine={car:null,q:[go(-6.35,.3),reach(1.2,()=>{screen_.visible=true;sfx('click');idle();say('Konsola włączona 🎮',2)}),reach(1,()=>{pad.visible=true;sfx('click')}),
go(-4.2,-1,true),go(-3.6,-.3,true),go(-3.05,1,true),sitting_(false),
{d:0,start(){sitPose(1);hold();place(-.25);playing=true;game.open(()=>{const s=job&&job.q[0];if(s)s.done=true;playing=false})},tick(){sitPose(1);hold();place(-.25)}},
sitting_(true),{d:.1,start(){pad.visible=false;screen_.visible=false;rest();pos.x=X-3.9*S;pos.z=Z-1.6*S;place()}}]};job=mine};
const idle=()=>{tx.fillStyle='#14213d';tx.fillRect(0,0,320,200);tx.fillStyle='#ffd23f';tx.textAlign='center';tx.font='700 34px Impact,sans-serif';tx.fillText('PERŁA STATION',160,110);tex.needsUpdate=true};
const game=raceGame(c=>{tx.drawImage(c,0,0,320,200);tex.needsUpdate=true});
DOM={near:(x,z)=>Math.abs(x-X)<9*S&&z-Z>-7.5*S&&z-Z<9.5*S,
ground:(x,z)=>{const u=x-X,v=z-Z;return Math.abs(u)<8*S&&Math.abs(v)<6.5*S?height(u,v):null},
hint:()=>({door:open?'F — zamknij drzwi':'F — otwórz drzwi',tv:'F — zagraj na konsoli',bed:'F — prześpij się',mic:rap?'F — skończ rapować':'F — rapuj do mikrofonu',bath:want?'F — spuść wodę':'F — nalej wody'})[spot()]||'',
use:()=>{const k=spot();if(!k)return false;audio();
if(k=='door'){if(open&&Math.abs(V()-6.5*S)<1&&Math.abs(U())<3){say('Odsuń się od drzwi.',1.5);return true}open=!open;snd(open?'dopen':'cclose',open?1:.7)||sfx('door')}
else if(k=='tv'){rest();play()}
else if(k=='mic'){rap?stopRap():startRap()}
else if(k=='bath'){want=want?0:1;sfx('click')}
else if(!sleep){sleep=2.2;fade.style.opacity=1}return true},
tick:dt=>{const u=U(),v=V(),inn=!drive&&inside();
bath(dt);if(rap){if(!inn||dying||Math.hypot(pos.x-rap.x,pos.z-rap.z)>3)stopRap();else{const T=performance.now()/108,a=arms[1],o=arms[0];body.position.y=Math.abs(Math.sin(T))*.14;
a.sh.rotation.set(-1.05,0,-.35);a.el.rotation.set(-1.7,0,0);a.h.curl(1.1);a.h.g.visible=true;o.sh.rotation.set(-.9-.6*Math.sin(T),0,-.35);o.el.rotation.set(-.8-.4*Math.cos(T),0,0);o.h.curl(.2);o.h.g.visible=true}}
if(mine&&job!==mine){mine=null;pad.visible=false;screen_.visible=false;if(playing){playing=false;game.close()}}
if(!inn)lvl=0;else if(u>5.42*S){if(v<=-3.5*S)lvl=1;else if(v>=3.5*S)lvl=0}
for(const c of cols){const on=(c.floor===null||c.floor===lvl)&&!(c.s===doorS&&open);c.s.w=on?c.w:-99;c.s.d=on?c.d:-99}
door.rotation.y+=((open?1.65:0)-door.rotation.y)*Math.min(1,dt*9);
if(sleep>0){sleep-=dt;if(sleep<=0){sleep=0;fade.style.opacity=0;hp=100;save();say('Wyspany! Zdrowie pełne.',3)}}
if(drive||barber||talk||dying||MS.cut)return;
if(mine){cam.position.set(X-1.1*S,4.6,Z+4.2*S);cam.lookAt(X-4.8*S,1.4,Z+.4*S);return}
if(!inn){/* na zewnątrz kamera nie wchodzi w ściany domu */
if(!fp&&Math.abs(cam.position.y)<2*H){let k=1;while(k>.15&&Math.abs(pos.x+(cam.position.x-pos.x)*k-X)<8.3*S&&Math.abs(pos.z+(cam.position.z-pos.z)*k-Z)<6.8*S)k-=.05;if(k<1){cam.position.x=pos.x+(cam.position.x-pos.x)*k;cam.position.z=pos.z+(cam.position.z-pos.z)*k;cam.lookAt(pos.x,2.6,pos.z)}}return}
const h=height(u,v);if(fp){cam.position.y+=h;return}
const cl=(a,m)=>Math.max(-m,Math.min(m,a));
cam.position.set(X+cl(u-Math.sin(dir)*7,7.55*S),h+4.8+pos.y,Z+cl(v-Math.cos(dir)*7,6.1*S));cam.lookAt(pos.x+Math.sin(dir)*.5,h+1.9+pos.y,pos.z+Math.cos(dir)*.5)}};
}
for(let i=0;i<20;i++)ped(look(false),{walk:[-696,-544,(i%2?1:-1)*(8+(i%4)*.8)],s:R(0,300),v:R(1.3,2.6),bx:-620,z0:9});
for(let z=-1070;z<1080;z+=30)if(0){b.cyl('#8a5a3b',335,4,z,.35,8);b.ball('#2f8f4a',335,8.5,z,2.4,1,.5,1)}
/* wyspy, mosty, market i klub */
for(const t of TOWNS)b.box(t===TOWNS[0]?'#b3a07e':'#5c9a55',t.x,-.55,t.z,2*(t.w||80)+14,1,2*(t.d||56)+14);
for(const[x1,z1,x2,z2]of ROADS){const v=x1==x2,L=Math.hypot(x2-x1,z2-z1),x=(x1+x2)/2,z=(z1+z2)/2,w=v?20:14;b.box('#9a9ea6',x,-.42,z,v?w:L,.8,v?L:w);
for(let k=-L/2;k<L/2;k+=10){const px=x+(v?0:k+5),pz=z+(v?k+5:0);if(Math.abs(px)<312&&Math.abs(pz)<312||TOWNS.some(t=>Math.abs(px-t.x)<(t.w||80)+7&&Math.abs(pz-t.z)<(t.d||56)+7))continue;for(const e of[-1,1]){const rx=px+(v?e*w/2:0),rz=pz+(v?0:e*w/2);if(ROADS.some(([a,c,d,g])=>!(a==x1&&c==z1&&d==x2&&g==z2)&&rx>Math.min(a,d)-11&&rx<Math.max(a,d)+11&&rz>Math.min(c,g)-11&&rz<Math.max(c,g)+11))continue;b.box('#d8dce2',rx,1,rz,v?.3:10,.25,v?10:.3);b.box('#d8dce2',rx,.5,rz,.3,1,.3)}b.box('#70747c',px,-2,pz,3,3,3)}}
for(const[x,z,v]of[[-370,0,0],[-480,0,0],[120,390,1],[120,600,1]])for(const e of[-1,1]){const tx=x+(v?e*11:0),tz=z+(v?0:e*8);b.box('#c2453d',tx,11,tz,1.4,22,1.4);for(const d of[-1,1])b.add(GEO.box,'#c2453d',tx+(v?0:d*14),11.5,tz+(v?d*14:0),v?.25:35,.25,v?35:.25,v?d*.66:0,0,v?0:-d*.66)}
/* most do Szklanego Miasta: ciągłe barierki */
for(const[x,a,z2]of[[110.2,324,682.5],[129.8,324,697.3]]){const L=z2-a,z=(a+z2)/2;b.box('#d8dce2',x,1.05,z,.35,.25,L);b.box('#d8dce2',x,.5,z,.25,.18,L);for(let q=a;q<=z2;q+=6)b.box('#c2453d',x,.6,q,.45,1.2,.45);solids.push({x,z,w:.3,d:L/2,h:1.2})}
b.box('#9a9ea6',118.5,-.43,690,23,.8,14);b.box('#d8dce2',118.6,1.05,697.3,22.8,.25,.35);for(let q=108;q<=130;q+=4)b.box('#c2453d',q,.6,697.3,.45,1.2,.45);solids.push({x:118.6,z:697.3,w:11.4,d:.3,h:1.2});
/* wielki market */
{const MP=new Packs();const wall=(x,z,w,d,h=6)=>{b.box('#d9d2bd',x,h/2,z,w,h,d);solid(x,z,w,d,h)};
b.box('#cfcabb',-640,.06,31,34,.06,30);wall(-640,46,25,.6);wall(-657,30.75,.6,21.5);wall(-623,30.75,.6,21.5);wall(-651,16,4,.6);wall(-629,16,4,.6);b.box('#2f7a4a',-640,5.2,16,26,1.7,.7);
for(const e of[-1,1]){const X=d=>-640+e*d;slant(b,'#d9d2bd',X(17),20,X(13),16,6,.6);slant(b,'#d9d2bd',X(17),41.5,X(12.5),46,6,.6);
b.cyl('#f4efe6',X(13),3.2,16,.7,6.4)}
wall(-652,28.7,6,1,1.7);b.box('#333',-650,2,28.7,1,.6,.6);
for(const x of[-645,-637,-629]){wall(x,35,.15,15,3.3);for(const y of[1,2,3]){b.box('#f2e3c6',x,y,35,1.4,.1,15);const set=x==-645?[0,1,2]:x==-637?[3,4,6]:[7,8,9];for(const e of[-1,1]){if(y==2||(y==1&&e>0))stock(MP,b,x+e*.3,y+.05,27.7,42.4,e,(x+700+y*3+e)%11);else for(let z=28.2;z<42.3;z+=.62)product(b,set[y-1],x+e*.4,y+.05,z)}}}
for(const[x,face]of[[-656.2,1],[-623.8,-1]])for(const y of[.6,1.7,2.8]){b.box('#f2e3c6',x,y-.05,31.5,1,.1,17);stock(MP,b,x,y,23.2,40,face,(y*5|0)+(face>0?2:9))}
MP.mesh()}
b.mesh(VC,sc);n.mesh(NEON,sc)}
{const sg=(t,x,y,z,w,ry,bg)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/5),paint(512,102,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='bold 54px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,H/2,W-20)}));m.position.set(x,y,z);m.rotation.y=ry;sc.add(m)};sg('👠 STRIPTIZ CLUB',-30,7.2,682.4,13,0,'#8a1c5c')}
