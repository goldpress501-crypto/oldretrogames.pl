/* ---------- budynki sklepów z kasjerkami ---------- */
{const SM=new THREE.MeshLambertMaterial({vertexColors:true,emissive:0x1c1a20});
/* produkty na półkach: 0 chleb, 1 ser, 2 kurczak, 3 jabłka, 4 banany, 5 chipsy, 6 czekolada, 7 woda, 8 cola, 9 sok, 10 kawa, 11 puszki, 12 mleko, 13 pizza */
function product(b,k,x,y,z){k%=14;const bottle=(c,cap,lab)=>{for(const d of[-.13,.13]){b.cyl(c,x,y+.24,z+d,.1,.48);b.cyl(lab,x,y+.23,z+d,.105,.16);b.cyl(c,x,y+.54,z+d,.04,.14);b.cyl(cap,x,y+.63,z+d,.05,.05)}};
if(k==0){b.ball('#c98a3d',x,y+.14,z,.2,1,.75,1.35);for(const d of[-.1,0,.1])b.box('#f0d29a',x,y+.29,z+d,.22,.02,.04)}
else if(k==1){b.add(GEO.cyl,'#ffcf3f',x,y+.12,z,.24,.22,.24);b.box('#fff',x,y+.12,z,.5,.08,.08)}
else if(k==2){b.box('#f4f4f4',x,y+.04,z,.55,.07,.45);b.ball('#d98a4a',x,y+.18,z,.17,1.2,.85,1);for(const d of[-.14,.14])b.ball('#c9762f',x+.16,y+.14,z+d,.08,1.5,.8,.8)}
else if(k==3){for(const[dx,dz,dy]of[[-.12,-.11,0],[.12,-.1,0],[0,.12,0],[0,0,.17]]){b.ball(dy?'#7fbf3f':'#d62828',x+dx,y+.11+dy,z+dz,.11);b.box('#5a3a1a',x+dx,y+.23+dy,z+dz,.015,.06,.015)}}
else if(k==4){for(let i=0;i<4;i++)for(let j=0;j<3;j++)b.ball('#ffdd33',x-.17+i*.11,y+.08+(j==1?0:.04),z-.14+j*.14,.075,.6,.7,1.15);b.box('#6b5a1a',x,y+.14,z-.24,.3,.05,.05)}
else if(k==5){const c=pick(['#e63946','#2a6fdb','#3fae62']);b.box(c,x,y+.3,z,.28,.52,.4);b.box('#ddd',x,y+.58,z,.08,.05,.4);b.ball('#ffd23f',x,y+.3,z,.13,1.2,1,1.4)}
else if(k==6){for(let i=0;i<3;i++){b.box(i%2?'#7b2cbf':'#8a1c1c',x,y+.05+i*.09,z,.3,.08,.46);b.box('#e8c65a',x,y+.05+i*.09,z,.31,.085,.07)}}
else if(k==7)bottle('#9fdcff','#2a6fdb','#fff');else if(k==8)bottle('#3a1208','#e63946','#e63946');else if(k==9){for(const d of[-.13,.13]){b.box('#ff9a1f',x,y+.27,z+d,.2,.54,.22);b.ball('#fff3a0',x,y+.3,z+d,.08,1.4,1,1);b.box('#fff',x,y+.57,z+d,.08,.06,.08)}}
else if(k==10){b.box('#4a2a18',x,y+.26,z,.26,.5,.36);b.box('#f4efe6',x,y+.26,z,.27,.18,.3);b.box('#e8c65a',x,y+.52,z,.1,.04,.36)}
else if(k==11){for(const d of[-.13,.13])for(const h of[0,1]){const c=h?'#3fae62':'#c1121f';b.cyl(c,x,y+.12+h*.23,z+d,.1,.2);b.cyl('#cfd3dc',x,y+.23+h*.23,z+d,.102,.02);b.cyl('#fff',x,y+.12+h*.23,z+d,.104,.07)}}
else if(k==12){for(const d of[-.13,.13]){b.box('#fff',x,y+.24,z+d,.2,.48,.22);b.box('#2a6fdb',x,y+.2,z+d,.21,.16,.23);b.add(GEO.cone,'#fff',x,y+.55,z+d,.15,.14,.15,0,.785)}}
else{for(let i=0;i<3;i++){b.box(i%2?'#c1121f':'#f4e3b0',x,y+.05+i*.1,z,.5,.09,.5);b.cyl('#e8a33d',x,y+.1+i*.1,z,.15,.01)}}}
/* graniastosłup z dowolnego wielokąta wypukłego [x,z] */
function prism(pts,y0,y1){const p=[],nr=[],N=pts.length,cx=pts.reduce((a,q)=>a+q[0],0)/N,cz=pts.reduce((a,q)=>a+q[1],0)/N;
const tri=(a,b,c,n)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];if((uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2]<0)[b,c]=[c,b];p.push(...a,...b,...c);nr.push(...n,...n,...n)};
for(let i=0;i<N;i++){const a=pts[i],c=pts[(i+1)%N];let nx=c[1]-a[1],nz=a[0]-c[0];const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;if(nx*((a[0]+c[0])/2-cx)+nz*((a[1]+c[1])/2-cz)<0){nx=-nx;nz=-nz}
tri([a[0],y0,a[1]],[c[0],y0,c[1]],[c[0],y1,c[1]],[nx,0,nz]);tri([a[0],y0,a[1]],[c[0],y1,c[1]],[a[0],y1,a[1]],[nx,0,nz]);tri([cx,y1,cz],[a[0],y1,a[1]],[c[0],y1,c[1]],[0,1,0]);tri([cx,y0,cz],[a[0],y0,a[1]],[c[0],y0,c[1]],[0,-1,0])}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));return g}
/* ściana po skosie razem z kolizją */
var VESTS=[{n:'Kamizelka lekka',d:'Cienka, miękka. Mieści się pod kurtką.',a:50,p:150,c:'#3b4352'},{n:'Kamizelka taktyczna',d:'Nosidło z płytą i trzema ładownicami.',a:75,p:300,c:'#8a7452'},{n:'Kamizelka ciężka',d:'Grube płyty, kołnierz i ochraniacze boków.',a:100,p:500,c:'#48543a'}];
function vestModel(c,lv){const g=new THREE.Group(),mat=k=>new THREE.MeshLambertMaterial({color:new THREE.Color(c).multiplyScalar(k)});
const add=(geo,k,x,y,z)=>{const m=new THREE.Mesh(geo,mat(k));m.position.set(x,y,z);g.add(m);return m},box=(w,h,d,k,x,y,z)=>add(new THREE.BoxGeometry(w,h,d),k,x,y,z);
const sh=new THREE.Shape();sh.moveTo(-.25,-.38);sh.lineTo(.25,-.38);sh.lineTo(.27,.04);sh.quadraticCurveTo(.17,.1,.2,.38);sh.lineTo(.1,.4);sh.quadraticCurveTo(0,.14,-.1,.4);sh.lineTo(-.2,.38);sh.quadraticCurveTo(-.17,.1,-.27,.04);sh.closePath();
add(new THREE.ExtrudeGeometry(sh,{depth:.08+lv*.02,bevelEnabled:true,bevelSize:.02,bevelThickness:.025,bevelSegments:3}),1,0,0,-.05);const f=.06+lv*.02;
for(const e of[-1,1]){box(.075,.05,.13,.6,e*.15,.4,0);box(.07,.2,.1,.75,e*.28,-.22,-.01)}
box(.5,.07,.02,.55,0,-.34,f);for(let r=0;r<2+(lv>0);r++)box(.36,.025,.012,.65,0,.06-r*.06,f);
if(lv)for(const x of[-.13,0,.13]){box(.11,.15,.06,.85,x,-.18,f+.025);box(.115,.04,.07,.6,x,-.095,f+.03)}
else for(const x of[-.11,.11])box(.16,.1,.025,.85,x,-.17,f);
if(lv==2){box(.2,.07,.06,.7,0,.2,.02);for(const e of[-1,1])box(.06,.22,.16,.8,e*.3,-.17,0)}
box(.14,.05,.015,1.7,0,.12,f);return g}

function slant(b,c,x1,z1,x2,z2,h,t){const L=Math.hypot(x2-x1,z2-z1);b.box(c,(x1+x2)/2,h/2,(z1+z2)/2,L+t*.5,h,t,Math.atan2(z1-z2,x2-x1));const n=Math.ceil(L/.7);for(let i=0;i<=n;i++)solids.push({x:x1+(x2-x1)*i/n,z:z1+(z2-z1)*i/n,w:.38,d:.38,h})}
for(const S of SHOPS){const{x,z,s,col,type}=S,b=new Bag(),n=new Bag(),Z=l=>z+s*l;
const k_=SHOPS.filter(q=>q.type==type).indexOf(S)%(type=='gun'?4:type=='hair'?2:3),[WC,F1,F2,TR]=[['#f4efe6','#e9e2d4','#b9c4cc','#c9a54a'],['#cfe8e3','#8a5a3b','#a06c45','#e0b84a'],['#d8ccb4','#8f8778','#7d766a','#6b5a44'],['#3d3560','#1d1a2b','#d9d4f0','#ff4f87']][(k_+{food:0,wear:1,hair:3,gun:2}[type])%4],poor=WC=='#d8ccb4';
const wall=(lx,lz,w,d,c=WC)=>{b.box(c,x+lx,2.5,Z(lz),w,5,d);solids.push({x:x+lx,z:Z(lz),w:w/2,d:d/2})};
const cut=type!='gun';if(cut){wall(0,-5.7,9.2,.8);wall(-6.6,0,.8,7.4);wall(6.6,0,.8,7.4);for(const e of[-1,1])for(const f of[-1,1])slant(b,f>0?col:WC,x+e*6.6,Z(f*3.7),x+e*4.6,Z(f*5.7),5,.8)}else{wall(0,-5.7,14,.8);wall(-6.6,0,.8,10.6);wall(6.6,0,.8,10.6)}
for(const e of[-1,1]){const wx=cut?3.4:4.6,ww=cut?1.8:3.8;wall(e*wx,5.7,cut?2.4:4.8,.8,col);b.box('#bfeaff',x+e*wx,2.3,Z(6.12),ww,2.6,.06);for(const k of[-ww/2,0,ww/2])b.box('#ffffff',x+e*wx+k,2.3,Z(6.16),.12,2.7,.06);
if(cut){b.cyl('#f4efe6',x+e*4.65,2.9,Z(5.85),.42,5.8);b.ball(col,x+e*4.65,6,Z(5.85),.55)}}
/* półokrągły szczyt nad wejściem */
{const arc=[];for(let i=0;i<=14;i++){const a=i*Math.PI/14;arc.push([Math.cos(a)*4.4,Math.sin(a)*2.5])}for(let i=0;i<14;i++){const[ax,ay]=arc[i],[bx2,by]=arc[i+1];b.box(col,x+(ax+bx2)/2,5.3+(ay+by)/4,Z(5.6),Math.abs(ax-bx2)+.02,(ay+by)/2,.35);n.ball('#fff1c0',x+ax,5.4+ay,Z(5.82),.11)}}
b.box(col,x,4.5,Z(5.7),4.4,1,.8);const oct=(w,d,c)=>[[x-w+c,z-d],[x+w-c,z-d],[x+w,z-d+c],[x+w,z+d-c],[x+w-c,z+d],[x-w+c,z+d],[x-w,z+d-c],[x-w,z-d+c]];
if(cut){b.add(prism(oct(6.3,5.7,1.9),.3,.36),'#d9c9a8',0,0,0);b.add(prism(oct(7.2,6.2,2.5),5,5.4),'#4a4656',0,0,0)}else{b.box('#d9c9a8',x,.33,z,12.6,.06,11.4);b.box('#4a4656',x,5.2,z,14.4,.4,12.4)}
for(let k=0;k<(cut?10:14);k++){const ax=x-(cut?4.5:6.5)+k,c=k%2?'#ffffff':col;b.box(c,ax,3.9,Z(6.8),1,.12,1.5);b.add(GEO.cyl,c,ax,3.86,Z(7.55),.5,.06,.3,Math.PI/2,0,0)}
for(const lx of[-3,3])n.box('#fff6d8',x+lx,4.95,z,.4,.08,7);n.box(col,x,5.45,Z(6.25),cut?9.4:14.4,.14,.14);
if(type!='gun'){if(k_%2)for(let i=0;i<12;i++)b.box(i%2?F1:F2,x-5.77+i*1.05,.37,z,1.02,.02,10.6);else for(let i=0;i<12;i++)for(let j=0;j<10;j++)b.box((i+j)%2?F1:F2,x-5.77+i*1.05,.37,Z(-4.8+j*1.06),1.03,.02,1.04)}
for(const e of[-1,1]){b.box(TR,x+e*6.17,4.6,z,.06,.18,10.6);b.box(TR,x+e*6.17,.55,z,.06,.35,10.6);
if(!poor){b.cyl('#b5623a',x+e*5.3,.72,Z(4.7),.38,.7);for(let i=0;i<9;i++)b.ball(i%2?'#2f9e54':'#45b566',x+e*5.3+Math.cos(i*2.3)*.3,1.2+i*.12,Z(4.7)+Math.sin(i*2.3)*.3,.26)}
else{b.box('#a9865a',x+e*5.2,.75,Z(4.5),.9,.75,.8);b.box('#bd9a6b',x+e*5.25,1.35,Z(4.55),.65,.5,.6)}}
for(let i=0;i<3;i++){const lx=(i-1)*3.4;if(k_%2){b.cyl('#222831',x+lx,4.6,Z(1.6),.02,.8);n.ball('#fff1c0',x+lx,4.15,Z(1.6),.22)}else{b.box(TR,x+lx,4.86,z,.25,.2,10.6)}
const pc=['#ff4f87','#22c1c3','#ffd23f'][(i+k_)%3];b.box('#222831',x+lx*.9,3.9,Z(-5.27),1.3,.95,.05);b.box(pc,x+lx*.9,3.9,Z(-5.23),1.15,.8,.03);b.ball('#fff6d8',x+lx*.9+.2,4,Z(-5.2),.22,1,1,.2)}
if(k_==0)b.box(col,x,.39,Z(1.8),4,.02,2.4);if(poor)for(let i=0;i<14;i++)b.box('#6f675a',x+R(-4.5,4.5),.385,Z(R(-1,4.5)),R(.2,.8),.012,R(.1,.5));
/* szyld na dachu: inny dla każdego sklepu */
if(k_==0){b.cyl('#cfd3dc',x,6.3,Z(2),.12,2);n.ball(col,x,7.8,Z(2),.8)}else if(k_==1)for(let i=0;i<3;i++)b.box(i%2?'#ffffff':col,x,5.6+i*.45,Z(4.6),8-i*2.4,.45,1);else if(k_==2){b.cyl('#8a5a3b',x-4,6.4,Z(-2),1,2);b.cyl('#555c68',x-4,7.5,Z(-2),1.15,.2)}else for(const e of[-1,0,1]){b.box('#222831',x+e*3,6.2,Z(4.5),.3,1.6,.3);n.box(col,x+e*3,7.2,Z(4.5),.55,.55,.55)}
/* fotele fryzjerskie, lustra, kamizelki */
if(type=='hair'){const cx=x-s*3.6,face_=s>0?-Math.PI/2:Math.PI/2;for(const lz of[-.6,2.6]){const q=Z(lz);b.cyl('#cfd3dc',cx,.6,q,.14,.5);b.cyl('#555c68',cx,.42,q,.55,.08);b.box(col,cx,.92,q,1,.18,1);b.box(col,cx+s*.52,1.55,q,.16,1.15,1);for(const e of[-.55,.55])b.box('#222831',cx,1.25,q+e,.85,.1,.14);
b.box(TR,x-s*6.14,2.6,q,.08,2.6,1.9);n.box('#cfefff',x-s*6.08,2.6,q,.05,2.35,1.65);b.box('#8a5a3b',x-s*5.85,1.2,q,.6,.12,1.9);for(let i=0;i<4;i++)b.cyl(pick(CLOTH),x-s*5.85,1.48,q-.6+i*.4,.09,.4)}
S.chair={x:cx,z:Z(-.6),ry:face_};const st=person({...look(false),f:true,style:'bun',top:'tee',c:'#222831',c2:col,bottom:'jeans',hat:null,bag:0});S.stylist=st;st.g.position.set(cx+s*.95,.33,Z(-.6)+.35);st.g.rotation.y=face_;sc.add(st.g);S.stylist=st}
if(type=='gun'){const vx=x+s*6.12;b.box('#22261f',vx,2.6,Z(-.2),.1,3.4,6.4);b.box('#c9a54a',vx-s*.03,4.35,Z(-.2),.12,.1,6.5);
S.vests=VESTS.map((V,i)=>{const g=vestModel(V.c,i);g.position.set(vx-s*.16,2.55,Z(-2.2+i*1.9));g.rotation.y=s>0?-Math.PI/2:Math.PI/2;sc.add(g);b.box('#c9a54a',vx-s*.1,3.18,Z(-2.2+i*1.9),.14,.05,.3);return g});S.vest={x:x+s*4.9,z:Z(-.2)}}
/* lada, kasa i mata dla klienta */
b.box('#8a5a3b',x,.95,Z(-2.6),6,1.3,1);b.box('#f2e3c6',x,1.66,Z(-2.6),6.3,.12,1.25);solids.push({x,z:Z(-2.6),w:3.15,d:.65});
if(type!='gun'){for(const e of[-1,1]){b.cyl('#8a5a3b',x+e*3,.95,Z(-2.6),.52,1.3);b.cyl('#f2e3c6',x+e*3,1.66,Z(-2.6),.64,.12)}
b.box('#2b2f3a',x-.6,1.74,Z(-2.5),2,.05,.6);for(let k=0;k<9;k++)b.box('#454b5a',x-1.5+k*.22,1.77,Z(-2.5),.04,.01,.56);b.box('#b9bec7',x+.6,1.76,Z(-2.5),.45,.08,.5);n.box('#ff3b3b',x+.6,1.81,Z(-2.5),.3,.01,.04);
b.box('#222831',x+2.5,1.86,Z(-2.2),.26,.28,.16);n.box('#7dff9b',x+2.5,1.93,Z(-2.11),.18,.1,.02);b.box('#cfd3dc',x+1.7,2.12,Z(-2.75),.08,.5,.08);b.box('#14161c',x+1.7,2.5,Z(-2.75),.95,.6,.08);n.box('#4cc9f0',x+1.7,2.5,Z(-2.69),.82,.48,.02);
n.box(col,x,1.55,Z(-2.07),5.9,.07,.04);for(const k of[-2,-1,0,1,2])b.box('#f2e3c6',x+k*1.1,.95,Z(-2.08),.8,.9,.03)}
b.box('#222831',x+1.7,1.92,Z(-2.6),.8,.4,.6);n.box('#7dff9b',x+1.7,2.16,Z(-2.3),.5,.22,.05);b.box(col,x,.37,Z(-1),2.4,.03,1.2);
/* regały z towarem */
const P=new Packs();
for(const e of[-1,1]){if((type=='gun'&&e==s)||(type=='hair'&&e==-s))continue;for(const y of(k_%2?[1.1,2.4]:[.9,1.9,2.9])){b.box(k_==3?'#2a2f3a':'#9a7b5a',x+e*5.75,y,Z(-.2),.9,.1,8);
if(type=='food'){stock(P,b,x+e*5.75,y+.05,z-4.1,z+3.7,-e,(k_+e+1+(y*3|0))%7);continue}
for(let lz=-3.8;lz<3.6;lz+=.62){const c=pick(CLOTH),px=x+e*5.75,pz=Z(lz);
if(type=='hair'){b.cyl(c,px,y+.3,pz,.11,.5);b.cyl('#222',px,y+.6,pz,.05,.1)}
else if(type=='wear'){b.box(c,px,y+.16,pz,.55,.2,.5);b.box('#ffffff',px,y+.3,pz,.5,.08,.45)}
else if(Math.random()<.5){b.box('#4d5a3a',px,y+.22,pz,.55,.34,.45);b.box('#e0b84a',px,y+.42,pz,.4,.05,.3)}else{b.box('#2a2f3a',px,y+.2,pz,.5,.3,.5);b.box('#e63946',px,y+.37,pz,.3,.05,.52)}}}
solids.push({x:x+e*5.75,z:Z(-.2),w:.45,d:4})}
if(type=='food'){b.box('#e8edf5',x-3.9,1.9,Z(-4.8),2.2,3.2,.9);for(const y of[1,2,3])for(let k=0;k<5;k++)n.box(pick(['#ffd23f','#3fae62','#e63946','#4cc9f0']),x-4.7+k*.4,y,Z(-4.32),.22,.55,.04)}
if(type=='food'){for(let i=0;i<22;i++){const lx=-6+i*.57,y=4.55-Math.sin((i%11)/10*Math.PI)*.35;b.add(GEO.cone,['#ff4f87','#ffd23f','#22c1c3','#7dff9b'][i%4],x+lx,y-.15,Z(2.9),.17,.32,.04,Math.PI,0,0);n.ball(['#fff1c0','#ffb3d1'][i%2],x+lx,y+.05,Z(3.1),.07)}
for(const e of[-1,1]){solids.push({x:x+e*3.9,z:Z(3.4),w:.75,d:.5});b.box('#8a5a3b',x+e*3.9,.75,Z(3.4),1.5,.75,1);for(let k=0;k<12;k++)b.ball(e<0?['#d62828','#7fbf3f'][k%2]:'#ff9a1f',x+e*3.9-.5+(k%4)*.33,1.22+(k%3==1?.08:0),Z(3.4)-.28+(k/4|0)*.28,.17)}
b.cyl('#222831',x-2.4,1.95,Z(-2.6),.16,.45);b.cyl('#ff4f87',x-2.4,2.24,Z(-2.6),.18,.1);for(let k=0;k<9;k++)b.ball(['#ff4f87','#ffd23f','#4cf0ff'][k%3],x-1.5+(k%3)*.18,1.8+(k/3|0)*.14,Z(-2.5),.09)}
if(type=='wear')for(const lx of[-3.8,3.8]){b.cyl('#cfd3dc',x+lx,1.1,Z(2),.06,1.6);b.ball('#e0ac69',x+lx,2.75,Z(2),.24);b.add(GEO.taper,pick(CLOTH),x+lx,2.1,Z(2),.45,.9,.3,Math.PI,0,0)}
if(type=='gun')gunShop(S,b,n,x,Z,s);
/* zaplecze */
if(type!='gun'){b.box('#6b4226',x+3.9,1.8,Z(-5.27),1.7,3,.08);b.box('#e0b84a',x+3.35,1.7,Z(-5.2),.1,.3,.08);n.box('#7dff9b',x+3.9,3.55,Z(-5.26),1,.28,.05)}
const group=new THREE.Group();sc.add(group);b.mesh(SM,group);n.mesh(NEON,group);if(P.p.length)P.mesh(group);
const sign=paint(512,96,(c,w,h)=>{c.fillStyle='#14213d';c.fillRect(0,0,w,h);c.strokeStyle=col;c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#fff';c.font='bold 46px Impact,sans-serif';c.textAlign='center';c.fillText(S.name,w/2,66,w-40)});
plane(8,1.5,sign,x,6.15,Z(6.3),s>0?0:Math.PI);
const o=look(false);Object.assign(o,{f:true,style:pick(['long','pony','bun']),top:'tee',c:col,c2:'#ffffff',bottom:'jeans',hat:null,bag:0});
if(type=='gun')Object.assign(o,{f:false,style:'short',hair:'#3b2314',top:'tee',c:'#4d5a3a',c2:'#222831',hat:'cap',glasses:false,neck:false,belt:true});const k=person(o);k.g.position.set(x,.33,Z(-4));k.g.rotation.y=s>0?0:Math.PI;sc.add(k.g);if(type!='gun')dressCashier(k);S.keeper=k;{const p=k.g.position;Object.assign(k,{keeper:S,bx:p.x,z0:p.z,cx:p.x,cz:p.z,v:0,s:0,ox:0,oz:0,ph:0,t:0,temp:false,tick(){}});KEEPERS.push(k)}S.group=group;
/* otwierane drzwi wejściowe */
S.doors=[-1,1].map(e=>{const g=new THREE.Group(),db=new Bag();g.position.set(x+e*2.2,0,Z(5.7));for(const y of[.45,3.85])db.box(col,-e*1.09,y,0,2.14,.18,.14);for(const lx of[.08,2.1])db.box(col,-e*lx,2.15,0,.16,3.4,.14);db.box('#e0b84a',-e*1.9,2,0,.09,.8,.3);db.mesh(VC,g);
const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.9,3.2),new THREE.MeshBasicMaterial({color:0x9be7ff,transparent:true,opacity:.25,side:THREE.DoubleSide,depthWrite:false}));gl.position.set(-e*1.09,2.15,0);g.add(gl);sc.add(g);return g});
if(type=='gun'){const t=new Bag();t.add(GEO.ball,'#3b2314',0,2.4,.19,.2,.14,.13);t.box('#3b2314',0,2.47,.29,.2,.04,.04);for(const e of[-1,1])t.box('#2c3424',e*.22,1.78,.27,.24,.7,.07);t.box('#e0b84a',-.22,1.95,.32,.1,.08,.02);t.mesh(VC,k.g)}}
/* sklep z bronią: ceglana fasada, gablota, ściana z bronią i nóż na ladzie */
function gunShop(S,b,n,x,Z,s){const dk='#2b2f26';
for(const e of[-1,1]){for(let r=0;r<10;r++)for(let k=0;k<5;k++){const lx=e*(2.45+k*.95+(r%2)*.2);if(Math.abs(lx)<6.9&&(r<2||r>7))b.box([['#9a4a35','#853c2c'],['#6d7480','#565d68'],['#6f7a4a','#5c663c'],['#c9a27a','#b58d66']][S.i<-3?1:S.i<0?0:S.i<2?3:2][(r+k)%3?0:1],x+lx,.25+r*.5,Z(6.14),.88,.42,.08)}
for(let k=0;k<7;k++)b.box('#1d2026',x+e*(2.9+k*.56),2.3,Z(6.22),.07,2.8,.05);b.box('#1d2026',x+e*4.6,1.05,Z(6.22),3.9,.09,.06);
b.box('#d9d4c7',x+e*2.4,2.3,Z(6.2),.32,4.4,.3);n.box('#ff8a1f',x+e*2.4,3.4,Z(6.4),.18,.36,.1);
for(let k=0;k<3;k++)b.box(k%2?'#8d8262':'#a89c78',x+e*(3.4+k*.9),.45,Z(6.75),.85,.4,.5);b.cyl('#4d5a3a',x+e*6.5,.9,Z(6.9),.45,1.3);b.cyl('#222831',x+e*6.5,1.57,Z(6.9),.47,.08);
/* dach: attyka i klimatyzatory */
b.box('#853c2c',x+e*6.9,5.75,Z(0),.4,.7,12.4);b.box('#b9bec7',x+e*4,5.8,Z(-2),1.8,.8,1.6);b.box('#222831',x+e*4,6.23,Z(-2),1.2,.08,1)}
b.box('#853c2c',x,5.75,Z(-6),14.2,.7,.4);b.box('#1d2026',x+6.2,4.6,Z(6.5),.3,.25,.5);
/* podłoga w kafle i dywanik */
for(let i=0;i<12;i++)for(let j=0;j<11;j++)b.box((i+j)%2?'#3a3f36':'#4a5044',x-5.77+i*1.05,.37,Z(-5.2+j*1.03),1.03,.02,1.01);
/* tablica na ścianie */
b.box(dk,x,2.95,Z(-5.29),10.4,3.3,.06);for(const y of[1.3,4.62])b.box('#c9a54a',x,y,Z(-5.25),10.5,.08,.06);for(const lx of[-5.2,5.2])b.box('#c9a54a',x+lx,2.95,Z(-5.25),.08,3.3,.06);
for(let i=-6;i<=6;i++)for(let j=0;j<4;j++)b.box('#14161c',x+i*.8,1.7+j*.82,Z(-5.25),.06,.06,.02);
for(const lx of[-3.5,0,3.5]){b.box('#14161c',x+lx,4.82,Z(-4.6),.9,.14,.3);n.box('#fff1c0',x+lx,4.73,Z(-4.6),.75,.05,.2)}
/* gablota w ladzie */
for(const lx of[-2,0,.1]){n.box('#4cc9f0',x+lx*1,1.45,Z(-2.08),1.5,.03,.03);b.box('#10131a',x+lx,1.05,Z(-2.08),1.6,.75,.04);for(let k=0;k<4;k++)b.box(k%2?'#e0b84a':'#d9dce6',x+lx-.55+k*.37,.85+(k%2)*.3,Z(-2.04),.26,.1,.05)}
/* skrzynki z amunicją i tarcze strzeleckie */
for(const[lx,lz,y]of[[-4.4,2.6,.65],[-4.4,3.6,.65],[-4.4,3.1,1.2],[4.6,3.2,.65]]){b.box('#4d5a3a',x+lx,y,Z(lz),1,.55,.85);b.box('#e0b84a',x+lx,y,Z(lz)+.44*s,.6,.14,.02)}
for(const e of[-1,1]){if(e==s)continue;const px=x+e*6.17;b.box('#f3eee6',px,3.9,Z(2.8),.05,1.4,1.1);[[.46,'#14161c'],[.3,'#f3eee6'],[.16,'#e63946']].forEach(([r,c],i)=>b.add(GEO.cyl,c,px-e*(.04+i*.012),3.9,Z(2.8),r,.02,r,0,0,Math.PI/2))}
const glowM=new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.28,depthWrite:false});
S.wall=[['noz',1.3,1.75],['pistolet',-3.5,3.75],['magnum',-.9,3.75],['smg',2.1,3.75],['strzelba',-2.3,2.45],['karabin',1.8,2.45]].map(([id,lx,y])=>{const g=new THREE.Group(),p=gunParts(id),knife=id=='noz',sz=knife?1.9:GUNS[id].two?2.1:2.4;
const m=p.bag.mesh(GM,g);m.position.z=knife?0:-(p.muz-.2)/2;const holder=new THREE.Group();holder.add(g);g.scale.setScalar(sz);if(knife)g.rotation.z=s*Math.PI/2;else g.rotation.y=s*Math.PI/2;
holder.position.set(x+s*lx,y,Z(knife?-2.35:-5.12));sc.add(holder);
const glow=new THREE.Mesh(new THREE.PlaneGeometry(knife?1.2:GUNS[id].two?2.7:1.7,knife?.6:.9),glowM);if(knife){glow.rotation.x=-Math.PI/2;glow.position.set(x+s*lx,1.74,Z(-2.4))}else glow.position.set(x+s*lx,y,Z(-5.2)),glow.rotation.y=s>0?0:Math.PI;glow.visible=false;sc.add(glow);
if(!knife)for(const e of[-.3,.3])b.box('#c9a54a',x+s*lx+e,y-(GUNS[id].two?.14:.22),Z(-5.18),.08,.08,.22);
return{id,lx,y,g:holder,glow}});b.box('#6b1f2a',x+s*1.3,1.73,Z(-2.4),1.1,.02,.5)}}
const shopAt=v=>SHOPS.find(S=>Math.abs(v.x-S.x)<6.6&&Math.abs(v.z-S.z)<5.9);
/* trawa i gotowe dekoracje */
const tuftGeo=(()=>{const b=new Bag();for(let i=0;i<5;i++){const a=i*1.26;b.add(GEO.blade,i%2?'#4aa84f':'#6cc75a',Math.cos(a)*.16,.34,Math.sin(a)*.16,.05,.7,.05,Math.sin(a)*.35,0,-Math.cos(a)*.35)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));return g})();
{const G=new Map();for(const p of tufts){const k=Math.floor(p[0]/120)+','+Math.floor(p[2]/120);if(!G.has(k))G.set(k,[]);G.get(k).push(p)}
for(const list of G.values()){const c=new V3();list.forEach(p=>c.add(tmpV.set(p[0],p[1],p[2])));c.divideScalar(list.length);const geo=tuftGeo.clone();geo.boundingSphere=new THREE.Sphere(c,110);const o=inst(geo,VC,list);o.frustumCulled=true}}
for(const{b,mat}of chunks.values())b.mesh(mat,deco);chunks.clear();
/* niebo o zmiennych kolorach */
const sky=new THREE.Mesh(new THREE.SphereGeometry(200,24,16),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-1;sky.frustumCulled=false;sc.add(sky);
sky.geometry.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(sky.geometry.attributes.position.count*3),3));
function paintSky(t){const[a,b,c]=[['#2f86e0','#8fd3ff','#d9f4ff'],['#3b1f73','#e65a9d','#ffb27a'],['#04061a','#141845','#3d2a68']][t].map(v=>new THREE.Color(v)),p=sky.geometry.attributes.position,col=sky.geometry.attributes.color;
for(let i=0;i<p.count;i++){const y=Math.max(0,p.getY(i)/200),k=y<.2?c.clone().lerp(b,y/.2):b.clone().lerp(a,Math.min(1,(y-.2)/.5));col.setXYZ(i,k.r,k.g,k.b)}col.needsUpdate=true}
