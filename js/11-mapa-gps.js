/* ---------- mapa i GPS ---------- */
let mapOpen=false,goalPt=null,route=null,routeLen=0,mx0=0,mz0=0,zoom=1,grab=null;
const bc=$('bigc'),bx=bc.getContext('2d');
/* najbliższy punkt na jezdni i dwa skrzyżowania na końcach tego odcinka */
/* GPS: graf dróg (siatka miasta + trasy) i Dijkstra – jedna trasa bez zawracania */
let roadG=null;
function buildRoads(){const seg=[];for(let k=-300;k<=300;k+=60)seg.push([k,-300,k,300],[-300,k,300,k]);for(const r of ROADS)seg.push(r);
const on=(s,x,z)=>x>=Math.min(s[0],s[2])-.5&&x<=Math.max(s[0],s[2])+.5&&z>=Math.min(s[1],s[3])-.5&&z<=Math.max(s[1],s[3])+.5;
const nodes=[],adj=[],ids={},edges=[],id=(x,z)=>{const k=Math.round(x)+','+Math.round(z);if(!(k in ids)){ids[k]=nodes.length;nodes.push([x,z]);adj.push([])}return ids[k]};
for(const a of seg){const vert=a[0]==a[2],pts=[[a[0],a[1]],[a[2],a[3]]];
for(const b of seg){if(b===a)continue;for(const[x,z]of[[b[0],b[1]],[b[2],b[3]]])if(on(a,x,z))pts.push([x,z]);
if((b[0]==b[2])!=vert){const x=vert?a[0]:b[0],z=vert?b[1]:a[1];if(on(a,x,z)&&on(b,x,z))pts.push([x,z])}}
pts.sort((p,q)=>vert?p[1]-q[1]:p[0]-q[0]);let prev=id(...pts[0]);
for(const q of pts){const n=id(...q);if(n==prev)continue;if(!adj[prev].some(e=>e[0]==n)){const d=Math.hypot(nodes[n][0]-nodes[prev][0],nodes[n][1]-nodes[prev][1]);adj[prev].push([n,d]);adj[n].push([prev,d]);edges.push([prev,n])}prev=n}}
return{nodes,adj,edges}}
function snapRoad(x,z){let best=null,bd=1e18;for(const[i,j]of roadG.edges){const a=roadG.nodes[i],b=roadG.nodes[j],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz))),px=a[0]+dx*t,pz=a[1]+dz*t,d=(x-px)**2+(z-pz)**2;if(d<bd){bd=d;best={p:[px,pz],i,j}}}return best}
const lenOf=r=>r.reduce((n,q,i)=>i?n+Math.hypot(q[0]-r[i-1][0],q[1]-r[i-1][1]):0,0);
function findRoute(){if(!goalPt){route=null;return}roadG??=buildRoads();
const{nodes,adj}=roadG,a=snapRoad(pos.x,pos.z),b=snapRoad(goalPt[0],goalPt[1]),gap=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
const dist=new Array(nodes.length).fill(1e9),from=new Array(nodes.length).fill(-1),done=new Uint8Array(nodes.length);
dist[a.i]=gap(a.p,nodes[a.i]);dist[a.j]=gap(a.p,nodes[a.j]);
for(;;){let u=-1;for(let k=0;k<nodes.length;k++)if(!done[k]&&dist[k]<1e9&&(u<0||dist[k]<dist[u]))u=k;if(u<0)break;done[u]=1;for(const[v,d]of adj[u])if(dist[u]+d<dist[v]){dist[v]=dist[u]+d;from[v]=u}}
const same=(a.i==b.i&&a.j==b.j)||(a.i==b.j&&a.j==b.i);let path;
if(same)path=[a.p,b.p];else{let u=dist[b.i]+gap(nodes[b.i],b.p)<=dist[b.j]+gap(nodes[b.j],b.p)?b.i:b.j;path=[b.p];for(;u>=0;u=from[u])path.unshift(nodes[u]);path.unshift(a.p)}
if(gap(b.p,goalPt)>4)path.push(goalPt.slice());
/* usuń powtórzone i współliniowe punkty */
const r=[];for(const q of path){const n=r.length;if(n&&gap(q,r[n-1])<.5)continue;if(n>1){const o=r[n-2],m=r[n-1],c=(m[0]-o[0])*(q[1]-o[1])-(m[1]-o[1])*(q[0]-o[0]),f=(m[0]-o[0])*(q[0]-m[0])+(m[1]-o[1])*(q[1]-m[1]);if(Math.abs(c)<.5&&f>0){r[n-1]=q;continue}}r.push(q)}
route=r;routeLen=lenOf(r)}
/* fioletowa linia na jezdni */
const gpsG=new THREE.BoxGeometry(1,.04,1),gpsM=new THREE.MeshBasicMaterial({color:0xc76bff,transparent:true,opacity:.6,depthWrite:false}),gps=[];
function drawRoute(){const n=route?route.length-1:0;for(let i=0;i<Math.max(n,gps.length);i++){let m=gps[i];if(i>=n){m.visible=false;continue}if(!m){m=gps[i]=new THREE.Mesh(gpsG,gpsM);sc.add(m)}
const a=route[i],b=route[i+1],dx=b[0]-a[0],dz=b[1]-a[1];m.visible=true;m.position.set((a[0]+b[0])/2,.09,(a[1]+b[1])/2);m.rotation.y=Math.atan2(dx,dz);m.scale.set(1.3,1,Math.hypot(dx,dz)+1.3)}}
function gpsTick(){if(!goalPt)return;if(Math.hypot(pos.x-goalPt[0],pos.z-goalPt[1])<12){setGoal(null);say('Jesteś na miejscu!');return}findRoute();drawRoute()}
function setGoal(q){goalPt=q;findRoute();drawRoute()}
/* mapa w stylu GTA: pochylona (3D) albo z góry; góra to +z, lewo to +x */
let tilt=true,legend=[];
const TH=.82,SN=()=>tilt?Math.sin(TH):0,CS=()=>tilt?Math.cos(TH):1;
const scaleK=()=>Math.min(bc.width,bc.height)/430*zoom,FL=()=>bc.height*1.5;
function toMap(x,z,y=0){const k=scaleK(),u=(mx0-x)*k;let v=(mz0-z)*k;const F=FL(),s=SN();if(s)v=Math.min(v,F*.75/s);const q=F/(F-v*s);return[bc.width/2+u*q,bc.height/2+(v*CS()-y*k*s)*q]}
function toWorld(a,b){const k=scaleK(),F=FL(),s=SN(),Y=b-bc.height/2,v=Y*F/Math.max(F*CS()+Y*s,F*.15),q=F/(F-v*s);return[mx0-(a-bc.width/2)/q/k,mz0-v/k]}
function poly(pts,fill,stroke){bx.beginPath();pts.forEach((p,i)=>bx[i?'lineTo':'moveTo'](p[0],p[1]));bx.closePath();bx.fillStyle=fill;bx.fill();if(stroke){bx.strokeStyle=stroke;bx.lineWidth=1;bx.stroke()}}
const flat=(c,x1,z1,x2,z2,st)=>poly([toMap(x1,z1),toMap(x2,z1),toMap(x2,z2),toMap(x1,z2)],c,st);
function solid3(x,z,w,d,h,top,front,sideC){const x1=x-w,x2=x+w,z1=z-d,z2=z+d;
if(tilt){const sx=x<mx0?x2:x1;/* boczna ściana od strony środka ekranu */
poly([toMap(sx,z1),toMap(sx,z2),toMap(sx,z2,h),toMap(sx,z1,h)],sideC);poly([toMap(x1,z1),toMap(x2,z1),toMap(x2,z1,h),toMap(x1,z1,h)],front)}
poly([toMap(x1,z1,h),toMap(x2,z1,h),toMap(x2,z2,h),toMap(x1,z2,h)],top,'#0d1016')}
function label(t,x1,z1,x2,z2){const a=toMap(x1,z1),b=toMap(x2,z2);let an=Math.atan2(b[1]-a[1],b[0]-a[0]);if(an>Math.PI/2+.01)an-=Math.PI;if(an<-Math.PI/2+.01)an+=Math.PI;
const m=toMap((x1+x2)/2,(z1+z2)/2);if(m[0]<-100||m[0]>bc.width+100||m[1]<-50||m[1]>bc.height+50)return;bx.save();bx.translate(m[0],m[1]);bx.rotate(an);bx.lineWidth=3;bx.strokeStyle='#20232b';bx.strokeText(t,0,0);bx.fillStyle='#f1efe6';bx.fillText(t,0,0);bx.restore()}
const door2=S=>[S.x,S.z+S.s*8];
function drawMap(){const k=scaleK(),W=bc.width,H=bc.height;
bx.fillStyle='#2f6f93';bx.fillRect(0,0,W,H);
flat('#6fa862',-309,-309,330,309);for(const t of TOWNS)flat('#6fa862',t.x-(t.w||80),t.z-(t.d||56),t.x+(t.w||80),t.z+(t.d||56));flat('#cdb98a',330,-323,390,323);for(const[a,b,c,d]of[[-323,-323,-309,-12],[-323,12,-309,323],[-309,-323,330,-309],[-309,309,108,323],[132,309,330,323]])flat('#cdb98a',a,b,c,d);for(const[x1,z1,x2,z2]of ROADS){const w=x1==120&&x2==120?9:6;flat('#e3e4e6',Math.min(x1,x2)-w,Math.min(z1,z2)-w,Math.max(x1,x2)+w,Math.max(z1,z2)+w)}
/* kwartały z chodnikami, parki */
for(let i=-5;i<5;i++)for(let j=-5;j<5;j++){const x=i*60+30,z=j*60+30,park=false;flat('#8b8d8a',x-22,z-22,x+22,z+22);flat(park?'#4f8a4a':'#676b66',x-19,z-19,x+19,z+19);
if(park){flat('#b9ad8c',x-2,z-19,x+2,z+19);const c=[];for(let a=0;a<12;a++)c.push(toMap(x+Math.cos(a*.524)*6,z+Math.sin(a*.524)*6));poly(c,'#4aa7d8')}}
/* jezdnie: ciemna obwódka, asfalt, linia środkowa */
const roads=(w,c)=>{for(let i=-5;i<=5;i++){const l=i*60;for(let a=-300;a<300;a+=60){flat(c,l-w,a-w,l+w,a+60+w);flat(c,a-w,l-w,a+60+w,l+w)}}};
roads(8,'#23262d');roads(6.6,'#b9bcc0');
bx.strokeStyle='#e8c65a';bx.lineWidth=Math.max(1,.35*k);bx.setLineDash([5*k,5*k]);bx.beginPath();for(let i=-5;i<=5;i++){bx.moveTo(...toMap(i*60,-300));for(let a=-240;a<=300;a+=60)bx.lineTo(...toMap(i*60,a));bx.moveTo(...toMap(-300,i*60));for(let a=-240;a<=300;a+=60)bx.lineTo(...toMap(a,i*60))}bx.stroke();bx.setLineDash([]);
for(const[x,z]of LONE)flat('#d9b98f',x-5,z-4,x+5,z+4);
/* trasa GPS leży na jezdni */
if(route){bx.lineJoin=bx.lineCap='round';for(const[c,w]of[['#3a1458',Math.max(8,7*k)],[(window.gpsY?'#ffd23f':'#b45cff'),Math.max(5,4.5*k)]]){bx.strokeStyle=c;bx.lineWidth=w;bx.beginPath();route.forEach((q,i)=>bx[i?'lineTo':'moveTo'](...toMap(q[0],q[1])));bx.stroke()}}
bx.font='600 '+Math.round(Math.max(10,Math.min(17,5*k)))+'px Rubik,sans-serif';bx.textAlign='center';bx.textBaseline='middle';
for(let i=0;i<11;i++){const l=(i-5)*60;for(let a=-270;a<300;a+=180){label(NS[i],l,a-20,l,a+20);label(EW[i],a+60-20,l,a+60+20,l)}}
/* bryły budynków, od najdalszych */
const list=blds.map(b=>({...b,t:b.h>26?'#7d828f':'#9a9a94',f:'#565a66',s:'#474b57'})).concat(CITYB,TOWNS.filter(t=>!t.city).flatMap(t=>[-45,45].flatMap(a=>[-30,30].map(c=>({x:t.x+a,z:t.z+c,w:18,d:12,h:8,t:'#c9a98f',f:'#6b5a55',s:'#584a47'})))),SHOPS.map(S=>({x:S.x,z:S.z,w:7,d:6,h:5,t:S.col,f:'#3b3f4a',s:'#31353f'}))).sort((a,b)=>b.z-a.z);
for(const b of list){const[a,c]=toMap(b.x,b.z);if(a<-150||a>W+150||c<-150||c>H+250)continue;solid3(b.x,b.z,b.w,b.d,b.h*.55,b.t,b.f,b.s)}
/* światła i auta */
const dot=(c,x,z,r)=>{const[a,b]=toMap(x,z);bx.fillStyle=c;bx.strokeStyle='#10131a';bx.lineWidth=1.5;bx.beginPath();bx.arc(a,b,r,0,7);bx.fill();bx.stroke()};
for(const c of cars)if(c.g.visible)dot(c.wreck?'#333':c.locked?'#c9b6f2':'#4cf0ff',c.g.position.x,c.g.position.z,Math.max(3,Math.min(6,1.4*k)));
for(const c of cars)if(c.g.visible&&!c.wreck&&(c===MS.van||c.type_=='vento'||c.type_=='tytan')){const[a,b]=toMap(c.g.position.x,c.g.position.z,4);blip(bx,'car',a,b,Math.max(9,Math.min(13,5*k)))}
/* sklepy */
const r=Math.max(10,Math.min(17,6*k));for(const S of SHOPS.concat([CLUB,MEGA,DEAL,SALON])){const[a,b]=toMap(S.x,S.z,4),y=b-r-7;bx.fillStyle='#10131a';bx.beginPath();bx.moveTo(a-6,y+r-1);bx.lineTo(a,b);bx.lineTo(a+6,y+r-1);bx.fill();blip(bx,S.type,a,y,r);if(zoom>=1){bx.font='600 12px Rubik,sans-serif';bx.textAlign='center';bx.lineWidth=4;bx.strokeStyle='#10131a';bx.strokeText(S.name,a,b+10);bx.fillStyle='#fff';bx.fillText(S.name,a,b+10)}}for(const t of TOWNS){const[a,b]=toMap(t.x,t.z,12);bx.font='700 14px Rubik,sans-serif';bx.textAlign='center';bx.lineWidth=4;bx.strokeStyle='#10131a';bx.strokeText(t.n,a,b);bx.fillStyle='#ffd23f';bx.fillText(t.n,a,b)}for(const G of GARAGES){const[a,b]=toMap(G.x,G.z,4);blip(bx,'fix',a,b,r)}{const[a,b]=toMap(-640,-48,4);blip(bx,'home',a,b,r)}if(MS.clanPos){const[a,b]=toMap(MS.clanPos[0],MS.clanPos[1],4);MS.blipW(bx,a,b,r);bx.font='700 13px Rubik,sans-serif';bx.textAlign='center';bx.fillStyle='#8fc0ff';bx.fillText('WIFI KLAN',a,b+r+18)}if(MS.st==0){const[a,b]=toMap(MS.FX,MS.FZ,4);MS.blip(bx,a,b,r)}if(MS.second){const[a,b]=toMap(...MS.second,4);MS.blip(bx,a,b,r)}if(MS.clanPos){const[a,b]=toMap(...MS.clanPos,4);MS.blipW(bx,a,b,r);bx.font='700 13px Rubik,sans-serif';bx.textAlign='center';bx.lineWidth=4;bx.strokeStyle='#10131a';bx.strokeText('WIFI KLAN',a,b+18);bx.fillStyle='#4cf0ff';bx.fillText('WIFI KLAN',a,b+18)}
if(goalPt){const[a,b]=toMap(goalPt[0],goalPt[1]);bx.fillStyle=(window.gpsY?'#ffd23f':'#b45cff');bx.strokeStyle='#fff';bx.lineWidth=2;bx.beginPath();bx.moveTo(a,b);bx.arc(a,b-18,9,2.3,.84);bx.closePath();bx.fill();bx.stroke();
bx.font='600 15px Rubik,sans-serif';bx.lineWidth=4;bx.strokeStyle='#14213d';bx.strokeText(Math.round(routeLen)+' m',a,b-40);bx.fillStyle='#fff';bx.fillText(Math.round(routeLen)+' m',a,b-40)}
/* strzałka gracza */
const h=drive?drive.a:face,p0=toMap(pos.x,pos.z),p1=toMap(pos.x+Math.sin(h)*5,pos.z+Math.cos(h)*5);bx.save();bx.translate(...p0);bx.rotate(Math.atan2(p1[0]-p0[0],-(p1[1]-p0[1])));bx.fillStyle='#fff';bx.strokeStyle='#10131a';bx.lineWidth=2.5;bx.beginPath();bx.moveTo(0,-15);bx.lineTo(10,11);bx.lineTo(0,5);bx.lineTo(-10,11);bx.closePath();bx.fill();bx.stroke();bx.restore();
{const[a,b]=toMap(HOSP.x,HOSP.z);bx.fillStyle='#fff';bx.fillRect(a-11,b-11,22,22);bx.fillStyle='#d81f2a';bx.fillRect(a-3,b-8,6,16);bx.fillRect(a-8,b-3,16,6)}
if(heat){const L=PSR.last,pt=(x,z,r,c)=>{bx.fillStyle=c;bx.beginPath();bx.arc(...toMap(x,z),r,0,7);bx.fill()},a=toMap(L.x,L.z),b=toMap(L.x+45,L.z);pt(L.x,L.z,Math.hypot(b[0]-a[0],b[1]-a[1]),'#e0303044');for(const c of copCars)if(!c.wreck&&!c.slumped&&c.g.visible)pt(c.g.position.x,c.g.position.z,6,'#3b7bff')}
/* legenda: kliknięcie ustawia GPS */
const rows=SHOPS.concat([CLUB,MEGA,DEAL,SALON]).map(S=>({S,t:S.name,type:S.type})).concat(TOWNS.map(t=>({town:t,t:t.n})),[{town:{x:-640,z:-32},t:'Dom Yung Adisza',type:'home'}]),lw=Math.min(230,W*.6),rh=Math.min(28,(H-130)/rows.length),x0=12,y0=64;legend=rows.map((o,i)=>({...o,x:x0,y:y0+34+i*rh,w:lw,h:rh}));
bx.fillStyle='#0d101ae6';bx.fillRect(x0,y0,lw,40+rows.length*rh);bx.textAlign='left';bx.fillStyle='#ffd23f';bx.font='600 15px Rubik,sans-serif';bx.fillText(T('LEGENDA · kliknij = GPS'),x0+10,y0+18);
bx.fillStyle='#fff';bx.font='600 13px Rubik,sans-serif';for(const o of legend){if(o.type)blip(bx,o.type,o.x+18,o.y+rh/2,Math.min(9,rh/2-2));bx.fillStyle='#fff';bx.fillText(o.t,o.x+36,o.y+rh/2,lw-44)}bx.textBaseline='alphabetic'}
function mapClick(a,b){const l=legend.find(o=>a>=o.x&&a<=o.x+o.w&&b>=o.y&&b<=o.y+o.h);if(l){const q=l.S||l.town;setGoal(l.S?door2(q):[q.x,q.z]);mx0=q.x;mz0=q.z;return}
const s=SHOPS.concat([CLUB,MEGA,DEAL,SALON]).find(S=>{const[x,y]=toMap(S.x,S.z,4);return Math.hypot(a-x,b-y+18)<22});if(s){setGoal(door2(s));return}
const[x,z]=toWorld(a,b);setGoal([Math.max(-760,Math.min(385,x)),Math.max(-1090,Math.min(1090,z))])}
function openMap(on){mapOpen=on;paused=on;$('big').style.display=on?'block':'none';grab=null;for(const k in K)K[k]=false;drag=false;
if(on){wheel(false);free();bc.width=innerWidth;bc.height=innerHeight;mx0=pos.x;mz0=pos.z;zoom=1;findRoute();drawMap()}else lock()}

$('bigx').onclick=e=>{e.target.blur();audio();closeMap()};
bc.onpointerdown=e=>{bc.setPointerCapture(e.pointerId);if(e.button==2){setGoal(null);drawMap();return}grab={x:e.clientX,y:e.clientY,mx:mx0,mz:mz0,moved:false}};
bc.onpointermove=e=>{if(!grab)return;const dx=e.clientX-grab.x,dy=e.clientY-grab.y;if(Math.hypot(dx,dy)>5)grab.moved=true;if(grab.moved){mx0=Math.max(-760,Math.min(390,grab.mx+dx/scaleK()));mz0=Math.max(-1100,Math.min(1100,grab.mz+dy/scaleK()/CS()));drawMap()}};
bc.onpointerup=e=>{if(grab&&!grab.moved){mapClick(e.clientX,e.clientY);drawMap()}grab=null};
bc.addEventListener('wheel',e=>{e.preventDefault();const before=toWorld(e.clientX,e.clientY);zoom=Math.max(.22,Math.min(4,zoom*(e.deltaY<0?1.2:1/1.2)));const after=toWorld(e.clientX,e.clientY);mx0+=before[0]-after[0];mz0+=before[1]-after[1];drawMap()},{passive:false});
addEventListener('resize',()=>{if(mapOpen){bc.width=innerWidth;bc.height=innerHeight;drawMap()}});
/* sterowanie i ustawienia */
const K={};let paused=true,started=false,cap=60;
let lockPause=0;
function closeMap(){if(window.barOn)toggle(false);else openMap(false)}
function lock(){const c=ren.domElement;try{const r=c.requestPointerLock();if(r)r.catch(()=>{})}catch(e){}}
function free(){document.body.classList.remove('play');if(document.pointerLockElement)document.exitPointerLock()}
let wx=0,wy=0,wsel=null,radioW=false;const RIDS=['r-1','r0','r1','r2','r3','r4'];
function radioWheel(){wheel(true);radioW=true;const ring=$('ring');ring.querySelectorAll('.w').forEach(e=>e.remove());RIDS.forEach((id,i)=>{const k=+id.slice(1),st=STATIONS[k],a=i/6*Math.PI*2-Math.PI/2,d=document.createElement('div');d.className='w'+(station==k?' on':'');d.dataset.id=id;d.style.translate=Math.cos(a)*190+'px '+Math.sin(a)*190+'px';
d.innerHTML='<span style="font-size:36px">'+(['🎸','😈','🌴','🎧','🎤'][k]||'🔇')+'</span><b>'+(st?st.n:'Wyłączone')+'</b><small>'+(st?st.g:'cisza')+'</small>';ring.prepend(d)});$('whint').textContent='Przesuń mysz na stację i puść Q'}
const isWheel=()=>$('wheel').style.display!='none';
function wheel(on){radioW=false;if(on){syncWheel();$('whint').textContent='Przesuń mysz w stronę broni i puść Tab (albo klawisze 1–7)'}$('wheel').style.display=on?'flex':'none';wx=wy=0;wsel=null;$('arrow').style.display='none';document.querySelectorAll('.w').forEach(b=>b.classList.remove('sel'));if(on)drag=false}
/* wybór ruchem myszy: kierunek od środka wskazuje pole */
const SLOTS=['fist',...ORDER];
const ICON={fist:'👊',noz:'🔪'};
function syncWheel(){const ring=$('ring');ring.querySelectorAll('.w').forEach(e=>e.remove());SLOTS.forEach((id,i)=>{const own=id=='fist'||owns(id),a=i/SLOTS.length*Math.PI*2-Math.PI/2,d=document.createElement('div');d.className='w'+(own?'':' lock')+(weapon==id?' on':'');d.dataset.id=id;d.style.translate=Math.cos(a)*190+'px '+Math.sin(a)*190+'px';
d.innerHTML='<span style="font-size:36px">'+(WICON[id]||ICON[id]||gunIcon)+'</span><b>'+(id=='fist'?'Pięści':GUNS[id].n)+'</b><small>'+(!own?'w sklepie':inv.guns[id]?inv.guns[id].mag+' + '+inv.guns[id].res:(i+1))+'</small>';ring.prepend(d)})}
function aimWheel(dx,dy){wx+=dx;wy+=dy;const l=Math.hypot(wx,wy);if(l>90){wx*=90/l;wy*=90/l}if(l<30)return;const L=radioW?RIDS:SLOTS,n=L.length,k=((Math.round((Math.atan2(wy,wx)+Math.PI/2)/(Math.PI*2)*n)%n)+n)%n;
wsel=L[k];$('arrow').style.display='block';$('arrow').style.transform='rotate('+Math.atan2(wy,wx)+'rad)';document.querySelectorAll('.w').forEach(b=>b.classList.toggle('sel',b.dataset.id==wsel))}
function pickWheel(){if(!isWheel())return;if(radioW){if(wsel)tune(+wsel.slice(1));wheel(false);return}if(wsel&&(wsel=='fist'||owns(wsel)))equip(wsel);else wheel(false)}
$('wheel').onmousedown=e=>{if(e.button==0)pickWheel()};
document.addEventListener('pointerlockchange',()=>{document.body.classList.toggle('play',!!document.pointerLockElement);if(!document.pointerLockElement&&started&&!paused){lockPause=performance.now();toggle(true)}});
function equip(id){if(id!=weapon){reloadT=0;trigger=false;bloom=0;swingT=0;gunT=0;audio();if(AC&&id!='fist'){bus();click_(AC.currentTime+.05,1300)}}weapon=id;wheel(false)}
function cycle(d){const own=SLOTS.filter(id=>id=='fist'||owns(id));equip(own[(own.indexOf(weapon)+d+own.length)%own.length])}
const STATS=Object.assign({cel:0,szyb:0,zwin:0,sila:0,auto:0,lot:0},(()=>{try{return JSON.parse(localStorage.swStats||'{}')}catch(e){return{}}})());
const SN_={cel:['🎯 Celność','trafiaj · mniejszy rozrzut'],szyb:['🏃 Szybkość','biegaj · szybszy sprint'],zwin:['🤸 Zwinność','skacz i przeładowuj · szybsze przeładowanie'],sila:['💪 Siła','bij · mocniejsze ciosy'],auto:['🚗 Prowadzenie auta','jeźdź · lepsze przyspieszenie i skręt, mniej obrażeń'],lot:['✈️ Pilotaż','w grze nie ma jeszcze samolotów']};
function lv(k){return STATS[k]/100}
function train(k,n){const was=STATS[k]|0;STATS[k]=Math.min(100,STATS[k]+n*(1-STATS[k]/130));if((STATS[k]|0)>was&&(STATS[k]|0)%5==0)say(SN_[k][0]+' '+(STATS[k]|0)+'/100',2)}
const ANIMS='chód,bieg,obrót w miejscu,skok,lądowanie,kucanie,garda,cios,jedzenie i picie,bieg z pistoletem,celowanie,przeładowanie,upadek po strzale,leżenie rannego,wsiadanie do auta,wysiadanie,drzwi auta,ręce na kierownicy,wyrzucenie kierowcy,ucieczka pasażerów,wsiadanie do autobusu,wysiadanie policjantów,przejęcie radiowozu,wypadek auta,wybuch,odpadające części,rozpadanie mebli,ręce do góry,pakowanie torby,zapinanie torby,drzwi sklepu,fryzjer,taniec'.split(',');
function menuTab(t){const big=$('big'),box=$('box');for(const b of $('tabs').children)b.classList.toggle('on',b.dataset.t==t);
if(t=='map'){openMap(true);$('menu').style.display='none';return}mapOpen=false;big.style.display='none';paused=true;$('menu').style.display='flex';let info=$('info');if(!info){info=document.createElement('div');info.id='info';box.append(info)}
for(const el of box.children){const mine=el.id=='info'?t=='stats'||t=='game':el.id=='replay'?t=='replay':el.tagName=='LABEL'?t=='set':el.tagName=='P'&&t=='game';if(el.dataset.d==null)el.dataset.d=el.style.display;el.style.display=mine?(el.id=='info'?'block':el.dataset.d):'none'}
if(t=='stats')info.innerHTML='<h2>Statystyki</h2>'+Object.keys(SN_).map(k=>'<b>'+SN_[k][0]+' '+(STATS[k]|0)+'/100</b><i><u style="width:'+STATS[k]+'%"></u></i><small>'+SN_[k][1]+'</small><br><br>').join('');
if(t=='game')info.innerHTML='<h2>Co jest w grze</h2><p>Animacje: <b>'+ANIMS.length+'</b></p><p>Do robienia:</p><ul><li>2 misje</li><li>napady na '+SHOPS.length+' sklepów i duży napad</li><li>ucieczka przed policją</li><li>jazda autami, autobusami i ciężarówkami, tuning</li><li>zakupy, broń, ubrania, fryzjer</li><li>bar, taniec, jedzenie</li></ul>'}
window.menuBar=on=>{window.barOn=on;$('tabs').style.display=on?'flex':'none';if(on&&!stFace){stFace=true;$('wallet').querySelector('img').src=faceOf(ME)}$('wallet').querySelector('span').textContent='$'+money;$('wallet').style.display=on?'flex':'none';if(!on){mapOpen=false;$('big').style.display='none';return}menuTab('map')};
for(const[t,n]of[['map','🗺 Mapa'],['set','⚙️ Ustawienia'],['replay','🎬 Powtórki misji'],['stats','📊 Statystyki'],['game','🎮 W grze']]){const b=document.createElement('button');b.textContent=n;b.dataset.t=t;b.onclick=()=>{b.blur();t=='x'?toggle(false):menuTab(t)};$('tabs').append(b)}
let stAir=false,stT=0,stFace=false;setInterval(()=>{const w=$('wallet'),menu=!!window.barOn&&paused;w.style.display=menu?'flex':'none';if(menu){if(!stFace){stFace=true;w.querySelector('img').src=faceOf(ME)}w.querySelector('span').textContent='$'+money}if(!started||paused||dying)return;
const air=!drive&&jy>0;if(air&&!stAir)train('zwin',.5);stAir=air;if(drive){if(Math.abs(drive.v)>8)train('auto',.08)}else if(speed>9)train('szyb',.1);if(++stT%20==0)try{localStorage.swStats=JSON.stringify(STATS)}catch(e){}},250);
function replayUI(){const box=$('replay'),mk=(tag,text,par,css)=>{const e=document.createElement(tag);e.textContent=text;e.style.cssText=css||'';par.appendChild(e);return e};
box.textContent='';box.style.cssText='margin:10px 0';mk('b','🎬 Powtórz misję',box);const row=mk('div','',box,'display:flex;gap:8px;flex-wrap:wrap;margin-top:6px'),busy=MS.replayBusy();
const btn=(text,off,fn,bg)=>{const b=mk('button',text,row,'flex:1;min-width:140px;padding:14px 10px;border:0;border-radius:10px;font:700 15px Rubik,sans-serif;background:'+(off?'#556':bg||'#ffd23f')+';color:'+(off?'#aab':'#14213d')+';cursor:'+(off?'default':'pointer'));b.type='button';b.disabled=off;b.onclick=()=>{b.blur();audio();fn()};return b};
for(const[n,name]of[[1,'Misja 1 — napad na sklep'],[2,'Misja 2 — Gucci i WIFI klan']]){const open=MS.unlocked[n];btn((open?'▶ ':'🔒 ')+name,!open||busy,()=>{toggle(false);MS.replay(n)})}
if(MS.rep)btn('⏹ Przerwij powtórkę',false,()=>{MS.replayStop();toggle(false)},'#e9ecf5');
mk('small',busy?'Najpierw skończ obecną misję.':'Misja odblokuje się po przejściu. Za powtórkę nie ma nagrody.',box,'display:block;opacity:.7;margin-top:6px')}
function toggle(on){if(!started||dying)return;wheel(false);paused=on;$('menu').style.display=on?'flex':'none';if(on)replayUI();on?free():lock();for(const k in K)K[k]=false;window.menuBar(on)}
addEventListener('keydown',e=>{if(barber){if(e.code=='Escape')endBarber();return}if(talk){shopKey(e);return}if(panel){if(['Escape','KeyI','KeyF'].includes(e.code)&&!e.repeat)closePanel();e.preventDefault();return}
if(e.code=='KeyI'){if(started&&!paused&&!job&&!e.repeat)openPanel('inv');return}
if(mapOpen&&e.code=='KeyT'){tilt=!tilt;drawMap();return}
if(mapOpen){if((e.code=='Escape'||e.code=='KeyP'||e.code=='KeyM')&&!e.repeat){if(performance.now()-lockPause<300)return;closeMap()}e.preventDefault();return}if(e.code=='Escape'||e.code=='KeyP'){if(!e.repeat&&performance.now()-lockPause>300)toggle(!paused);return}if(e.code=='Tab'){e.preventDefault();if(started&&!paused&&!e.repeat)wheel(true);return}if(paused)return;
if(started&&!MOB&&!document.pointerLockElement)lock();
if(e.code=='KeyV'&&!e.repeat){fp=!fp;return}
if(!job&&/^(Digit|Numpad)[1-7]$/.test(e.code)){const id=SLOTS[+e.code.slice(-1)-1];if(id=='fist'||owns(id))equip(id);else say('Tej broni jeszcze nie masz',1.5);return}
if(!job&&(!drive||drag)&&e.code=='KeyR'&&!e.repeat){reload();return}
if(job){e.preventDefault();const st=job.q[0];if(st.press&&st.on&&!e.repeat){if(e.code=='Space'||e.code=='KeyE')st.press();else if(e.code=='KeyF')st.cancel()}return}
if(e.code=='KeyQ'&&!e.repeat){if(drive)radioWheel();else say('Radio jest w aucie');return}
if(e.code=='Space'&&!e.repeat&&!MS.cut&&!drive&&jy==0&&crouch==0)crouch=.14;
if(/Arrow|Space/.test(e.code))e.preventDefault();K[e.code]=true;
if(e.code=='KeyF'&&!e.repeat)useF()});
addEventListener('keyup',e=>{if(e.code=='KeyQ'&&radioW){pickWheel();return}if(e.code=='Tab'){e.preventDefault();pickWheel();return}K[e.code]=false});
$('res').onclick=e=>{e.target.blur();audio();toggle(false)};
$('start').onclick=e=>{e.target.blur();audio();$('load').style.display='none';started=true;paused=false;lock()};
function size(){ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',size);
const ids=['fps','q','fov','time','traf','show','vol','lang'];
function apply(){setLang($('lang').value);$('llang').value=$('lang').value;cap=+$('fps').value;const q=+$('q').value,t=+$('time').value;
{const D=devicePixelRatio||1,F=1920/Math.max(innerWidth,innerHeight);ren.setPixelRatio([Math.min(D,1),Math.min(2,Math.max(F,Math.min(D,1.25))),Math.min(2.5,Math.max(F,D))][q])}ren.shadowMap.autoUpdate=false;ren.shadowMap.enabled=q==2;sun.castShadow=q==2;
sc.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.needsUpdate=true)});
const haze=[0xbfe8ff,0xf0909c,0x1c1a4a][t];paintSky(t);sc.background=new THREE.Color(haze);sc.fog=new THREE.Fog(haze,80,[220,420,800][q]);cam.far=[240,450,550][q];if(matchMedia('(pointer:coarse)').matches){ren.setPixelRatio(Math.min(devicePixelRatio,(MOB?[.55,1,1.4]:[.9,1.2,1.5])[q]));ren.shadowMap.enabled=false;sun.castShadow=false;sc.fog=new THREE.Fog(haze,MOB?35:45,(MOB?[90,160,220]:[120,160,220])[q]);cam.far=(MOB?[110,190,260]:[140,190,260])[q]}sun.shadow.bias=-.0006;sun.shadow.normalBias=.09;Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45});sun.shadow.camera.updateProjectionMatrix();
hemi.intensity=[.75,.6,.3][t];sun.intensity=[.8,.7,.15][t];sun.color.set([0xffffff,0xffb070,0x8899ff][t]);winMats.forEach(m=>m.emissiveIntensity=[0,.35,1][t]);
cars.slice(1).forEach((c,i)=>{if(c.ai)c.g.visible=$('traf').checked&&!(lowM()&&i%2==0&&!c.lim)});mLight.visible=xLight.visible=!lowM();cam.fov=+$('fov').value;size();if(master)master.gain.value=+$('vol').value/100*.6;
try{localStorage.sw=JSON.stringify(ids.map(i=>$(i).type=='checkbox'?$(i).checked:$(i).value))}catch(e){}}
try{if(MOB&&!localStorage.sw)$('q').value='0'}catch(e){}
try{const s=JSON.parse(localStorage.sw);ids.forEach((i,n)=>$(i)[$(i).type=='checkbox'?'checked':'value']=s[n]??$(i).value)}catch(e){}
ids.forEach(i=>$(i).onchange=apply);apply();$('llang').onchange=()=>{$('lang').value=$('llang').value;apply()};
/* strach, krzyk, jedzenie, faza, zdrowie */
function scream(f,delay,vol){if(!AC)return;const t=AC.currentTime+delay,d=R(.6,1),o=AC.createOscillator(),g=AC.createGain(),base=f?R(520,640):R(150,200);o.type='sawtooth';
o.frequency.setValueAtTime(base*.8,t);o.frequency.linearRampToValueAtTime(base*1.35,t+.15);o.frequency.exponentialRampToValueAtTime(base*.75,t+d);
const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=R(6,9);lg.gain.value=base*.04;l.connect(lg);lg.connect(o.frequency);
g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.06);g.gain.exponentialRampToValueAtTime(.001,t+d);
for(const hz of f?[950,1500,2900]:[650,1080,2400]){const b=AC.createBiquadFilter();b.type='bandpass';b.frequency.value=hz;b.Q.value=6;o.connect(b);b.connect(g)}
g.connect(master);o.start(t);l.start(t);o.stop(t+d);l.stop(t+d)}
function panic(){let n=0;for(const p of peds){const d=Math.hypot(p.g.position.x-pos.x,p.g.position.z-pos.z);if(d>45||p.down>0||p.cop)continue;if(!(p.fear>0)&&n<5)scream(p.f,n++*.12,.9*(1-d/55));p.fear=6}}
let dying=null;
const dov=document.createElement('div');dov.style.cssText='position:fixed;inset:0;z-index:99;display:none;place-content:center;text-align:center;font:900 min(18vw,120px) Impact,sans-serif;letter-spacing:6px';document.body.appendChild(dov);
function die(){if(dying)return;keepCar(drive);endEat();wheel(false);dying={t:performance.now(),woke:false,vis:[body,meHead,fpLegs,vm].map(o=>o.visible)};paused=true;trigger=false;for(const k in K)K[k]=false;dov.style.display='grid';audio();sfx('bad')}
function deathTick(){if(!dying)return;const t=(performance.now()-dying.t)/1000,c=ren.domElement.style;paused=true;
if(!dying.woke){const k=Math.min(1,t/1.8),P=drive?drive.g.position:pos;c.filter='grayscale('+k+') brightness('+(1-.35*k)+')';
if(!drive){man.visible=body.visible=meHead.visible=true;fpLegs.visible=vm.visible=false;man.position.set(pos.x,pos.y+.3*k,pos.z);man.rotation.set(-1.5*k*k,face,0,'YXZ')}
cam.position.set(P.x+3,P.y+3+2.5*k,P.z+4);cam.lookAt(P.x,P.y+.5,P.z)}
dov.style.background='rgba(0,0,0,'+Math.max(0,Math.min(1,t<5?t-2.8:6.2-t))+')';
const txt=dying.woke?'Budzisz się w szpitalu…':t>1?'WASTED':'';dov.textContent=txt;dov.style.color=dying.woke?'#fff':'#c8202a';dov.style.fontSize=dying.woke?'28px':'';
if(t>3&&MS.active()){dov.style.display='none';c.filter='';hp=100;armor=0;clearWanted();man.rotation.set(0,face,0);[body,meHead,fpLegs,vm].forEach((o,i)=>o.visible=dying.vis[i]);dying=null;MS.fail('Zginąłeś');return}
if(t>4&&!dying.woke){dying.woke=true;dying.fee=Math.max(0,Math.min(money,100));money-=dying.fee;hp=100;armor=0;drunk=0;
if(drive){drive.v=0;drive.g.remove(meDrv);drive=null;orbit=0;rest()}job=null;sitting=null;clearWanted();pos.set(HOSP.x,0,HOSP.z);face=0;man.position.copy(pos);man.rotation.set(0,face,0);man.scale.setScalar(1);man.visible=true;[body,meHead,fpLegs,vm].forEach((o,i)=>o.visible=dying.vis[i]);c.filter='';save()}
if(t>6.2){dov.style.display='none';say('Szpital: -$'+dying.fee,3);dying=null;paused=false}}
addEventListener('keydown',e=>{if(dying){e.preventDefault();e.stopImmediatePropagation()}},true);
function breakGlass(c){c.glassGone=c.broken=true;c.g.traverse(o=>{if(o.material===glassM)o.visible=false});sfx('glass')}
function hurt(n){if(dying)return;if(drive){n*=1-.3*lv('auto');if(!drive.glassGone&&(drive.shots=(drive.shots||0)+1)>2)breakGlass(drive);if(!drive.glassGone)n*=.3}if(hp<=n-armor)heat=0;const a=Math.min(armor,n);armor-=a;hp-=n-a;if(hp<=0){hp=0;die()}save()}
function foodModel(id){const g=new THREE.Group(),P=Math.PI,H=P/2;
const add=(geo,c,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,side:2}));o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o};
const cyl=(a,b,h,c,x,y,z,rx,ry,rz,n=20)=>add(new THREE.CylinderGeometry(a,b,h,n),c,x,y,z,rx,ry,rz),box=(w,h,d,c,x,y,z,rx,ry,rz)=>add(new THREE.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz);
const ball=(r,c,x,y,z,sx=1,sy=1,sz=1)=>add(new THREE.SphereGeometry(r,16,12),c,x,y,z).scale.set(sx,sy,sz);
/* wałek z zaokrąglonymi końcami, leży poziomo */
const roll=(r,l,c,x=0,y=0,z=0)=>{cyl(r,r,l,c,x,y,z,0,0,H);ball(r,c,x-l/2,y,z);ball(r,c,x+l/2,y,z)};
const tube=(pts,r,c)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new V3(...p))),32,r,10),c);
const many=(n,f)=>{for(let i=0;i<n;i++)f(i,i*2.4,Math.sqrt((i+.5)/n))};
switch(id){
case'hotdog':for(const e of[-1,1])roll(.055,.26,0xd9984a,0,-.02,e*.05);roll(.042,.36,0xb5462a,0,.035,0);
tube([...Array(11)].map((_,i)=>[-.17+i*.034,.082,i%2?.018:-.018]),.009,0xffd21f);break;
case'burger':ball(.17,0xd9984a,0,.06,0,1,.6,1);many(14,(i,a,r)=>ball(.009,0xfff1cf,Math.cos(a)*r*.11,.158-r*r*.04,Math.sin(a)*r*.11));
cyl(.18,.18,.025,0x5cb83a,0,.052,0,0,0,0,9);cyl(.165,.165,.02,0xd8342a,0,.032,0);box(.27,.015,.27,0xffc52e,0,.012,0,0,.5,0);cyl(.17,.17,.055,0x5a2d17,0,-.025,0);cyl(.17,.14,.06,0xd9984a,0,-.085,0);break;
case'pizza':cyl(.26,.26,.025,0xffc94a,0,0,0,H,0,0,3);tube([[-.23,-.13,0],[0,-.14,.01],[.23,-.13,0]],.035,0xc98a3c);
for(const[x,y]of[[0,.12],[-.06,-.01],[.07,-.05],[-.1,-.09]]){cyl(.035,.035,.012,0xb3261e,x,y,.018,H);ball(.01,0x3f8f3a,x+.04,y+.01,.018)}break;
case'kanapka':for(const e of[-1,1]){cyl(.2,.2,.04,0xe8c48a,0,e*.06,0,0,0,0,3);cyl(.205,.205,.008,0xa86a2e,0,e*.083,0,0,0,0,3)}
cyl(.21,.21,.018,0x5cb83a,0,.028,0,0,0,0,3);cyl(.19,.19,.022,0xe98a8a,0,.005,0,0,0,0,3);cyl(.2,.2,.015,0xffc52e,0,-.02,0,0,0,0,3);break;
case'paczek':add(new THREE.TorusGeometry(.11,.07,14,28),0xc8894a);add(new THREE.TorusGeometry(.11,.062,14,28),0xff6fa8,0,0,.022);
many(18,(i,a)=>box(.022,.006,.006,[0xffffff,0x4cc9f0,0xffd23f,0x7b2cbf][i%4],Math.cos(a)*(.09+i%3*.02),Math.sin(a)*(.09+i%3*.02),.085,0,0,a*3));break;
case'drozdzowka':cyl(.17,.19,.07,0xc98a3c,0,0,0,H);for(const r of[.05,.1,.15])add(new THREE.TorusGeometry(r,.014,8,28),0xfff1cf,0,0,.04);ball(.035,0x8a2a5a,0,0,.04,1,1,.5);break;
case'chleb':roll(.11,.2,0xb5742f);for(const x of[-.08,0,.08])box(.025,.02,.13,0xf0d29a,x,.105,0,0,.5,0);break;
case'banan':{const p=[[-.19,.07,0],[-.08,-.03,0],[.08,-.03,0],[.19,.07,0]];tube(p,.047,0xffd92e);ball(.047,0xffd92e,-.19,.07,0);ball(.047,0xffd92e,.19,.07,0);ball(.022,0x5a3a18,.225,.1,0);cyl(.012,.018,.06,0x6b7a22,-.22,.105,0,0,0,.8)}break;
case'jablko':ball(.14,0xd5222e,-.035,0,0,1,1.05,1);ball(.14,0xc81a28,.035,0,0,1,1.05,1);cyl(.008,.011,.09,0x5a3a18,0,.17,0,0,0,-.3);ball(.04,0x4caf50,.055,.18,0,1.3,.25,.7);break;
case'truskawki':for(const[x,y]of[[-.09,0],[.09,0],[0,.09]]){cyl(.065,.008,.13,0xe0262f,x,y,0);ball(.065,0xe0262f,x,y+.062,0,1,.55,1);cyl(.05,.015,.022,0x3f8f3a,x,y+.105,0,0,0,0,7);many(8,(i,a)=>ball(.006,0xffe27a,x+Math.cos(a)*.045,y+.05-i*.012,Math.sin(a)*.045))}break;
case'arbuz':add(new THREE.CircleGeometry(.23,24,P,P),0xf0384a,0,.09,.026);add(new THREE.TorusGeometry(.235,.027,8,30,P),0x2f8f3a,0,.09,.01,0,0,P);add(new THREE.TorusGeometry(.208,.012,8,30,P),0xe6f5c8,0,.09,.022,0,0,P);
many(9,(i)=>ball(.011,0x1b1010,-.14+i*.035,.02-(i%2)*.06,.035,.7,1.3,.5));break;
case'lody':cyl(.085,.008,.24,0xd9a45a,0,-.1,0,0,0,0,14);ball(.095,0xff8fc0,0,.05,0);ball(.078,0xfff1cf,0,.16,0);ball(.06,0x6b3a22,0,.245,0);ball(.02,0xd0102a,0,.31,0);break;
case'kurczak':ball(.12,0xc9762a,.05,0,0,1.3,1,.9);cyl(.028,.05,.12,0xb5651d,-.11,0,0,0,0,H);cyl(.018,.018,.1,0xfff4e0,-.2,0,0,0,0,H);for(const e of[-1,1])ball(.028,0xfff4e0,-.255,e*.022,0);break;
case'kabanos':for(const y of[-.035,.035])tube([[-.22,y,0],[0,y+.025,0],[.22,y,0]],.022,0x7a2a1a);break;
case'ser':cyl(.2,.2,.13,0xffc52e,0,0,0,0,0,0,3);for(const[x,y,z]of[[0,.066,.05],[-.06,.066,-.04],[.05,.066,-.05],[0,0,-.1]])ball(.028,0xd99a12,x,y,z,1,.5,1);break;
case'baton':box(.3,.075,.09,0x5a2d17);for(const x of[-.09,-.03,.03,.09])box(.02,.012,.095,0x7a4222,x,.042,0,0,.4,0);box(.14,.085,.1,0xd0102a,-.09,0,0);box(.03,.087,.102,0xffd23f,-.09,0,0);break;
case'czekolada':for(let x=0;x<3;x++)for(let y=0;y<4;y++)box(.072,.072,.03,0x5a2d17,-.08+x*.08,-.07+y*.08,0);box(.26,.15,.045,0x6a2fa0,0,-.1,0);box(.262,.025,.047,0xffd23f,0,-.07,0);break;
case'chipsy':case'zelki':case'paluszki':case'popcorn':{const c={chipsy:0xe63946,zelki:0x7b2cbf,paluszki:0x2a6fdb,popcorn:0xffffff}[id];
cyl(.12,.09,.24,c,0,-.05,0,0,0,0,id=='popcorn'?12:6);
if(id=='popcorn'){for(const a of[0,1.57,3.14,4.71])box(.045,.235,.012,0xd0102a,Math.sin(a)*.104,-.05,Math.cos(a)*.104,0,a,0);many(26,(i,a,r)=>ball(.035,i%3?0xfff3c4:0xffdd7a,Math.cos(a)*r*.09,.1-r*.02+(i%4)*.012,Math.sin(a)*r*.09))}
else if(id=='paluszki')many(14,(i,a,r)=>cyl(.009,.009,.2,0xb5742f,Math.cos(a)*r*.08,.13,Math.sin(a)*r*.08,Math.sin(a)*r*.25,0,-Math.cos(a)*r*.25,6));
else if(id=='chipsy'){box(.14,.07,.205,0xffd23f,0,-.05,0);many(9,(i,a,r)=>cyl(.05,.05,.006,0xf2c14e,Math.cos(a)*r*.07,.09+i*.008,Math.sin(a)*r*.07,i*.7,0,i*1.1))}
else many(16,(i,a,r)=>ball(.028,[0xff3b3b,0xffd23f,0x3fd05a,0xff8a1f][i%4],Math.cos(a)*r*.085,.085+(i%3)*.015,Math.sin(a)*r*.085,1,1.3,.8))}break;
case'platki':case'zupka':cyl(.16,.09,.13,id=='zupka'?0xd8342a:0x2a6fdb,0,-.04,0);cyl(.148,.148,.01,id=='zupka'?0xe8a532:0xf6f2e8,0,.028,0);
if(id=='zupka'){for(const z of[-.06,0,.06])tube([...Array(9)].map((_,i)=>[-.11+i*.027,.04,z+(i%2?.025:-.025)]),.008,0xffe9a0);box(.012,.012,.3,0x8a5a30,.07,.085,0,-.4)}
else{many(18,(i,a,r)=>ball(.022,0xe0a030,Math.cos(a)*r*.12,.04,Math.sin(a)*r*.12,1,.4,1));ball(.035,0xc9ced6,.1,.06,0,1,.4,1.3);cyl(.009,.009,.18,0xc9ced6,.16,.11,0,0,0,-1)}break;
case'szlugi':cyl(.018,.018,.22,0xffffff,0,0,0,0,0,H);cyl(.019,.019,.07,0xd99a52,.12,0,0,0,0,H);cyl(.019,.019,.015,0xff5a1f,-.117,0,0,0,0,H);break;
case'piwo':cyl(.07,.07,.22,0x8a4b12,0,-.05,0);cyl(.028,.07,.07,0x8a4b12,0,.095,0);cyl(.028,.028,.07,0x8a4b12,0,.165,0);cyl(.034,.034,.02,0xffd23f,0,.208,0);cyl(.072,.072,.09,0xf4efe6,0,-.05,0);cyl(.073,.073,.02,0x2f7a3a,0,-.05,0);break;
case'woda':case'cola':case'sok':{const c={woda:0x8fd8ff,cola:0x3a1408,sok:0xff9a1f}[id],l={woda:0x2a6fdb,cola:0xd0102a,sok:0x3f9a3a}[id];
cyl(.07,.07,.2,c,0,-.05,0);cyl(.03,.07,.08,c,0,.09,0);cyl(.03,.03,.04,c,0,.15,0);cyl(.035,.035,.03,l,0,.18,0);cyl(.073,.073,.09,l,0,-.05,0);cyl(.074,.074,.018,0xffffff,0,-.035,0)}break;
case'kawa':cyl(.085,.065,.2,0xf4efe6);cyl(.088,.08,.08,0x8a5a30,0,-.01,0);cyl(.092,.092,.025,0x2b1c14,0,.11,0);box(.04,.012,.03,0x14100c,0,.127,.05);break;
case'energetyk':cyl(.065,.065,.24,0x14213d);for(const y of[-.128,.128])cyl(.058,.058,.018,0xc9ced6,0,y,0);cyl(.067,.067,.05,0x4cf0ff,0,0,0);box(.03,.13,.01,0xffd23f,0,0,.068,0,0,-.5);break;
default:box(.22,.14,.14,0xd9a441)}
return g}
