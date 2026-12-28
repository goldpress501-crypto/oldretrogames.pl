/* ---------- auta z ludźmi w środku ---------- */
const black=M(0x151515),colors=['#ff4f87','#22c1c3','#ffd23f','#f4f4f4','#7b2cbf','#e63946','#2a6fdb','#111319','#ff8a3d'];
const glassM=new THREE.MeshPhongMaterial({color:0x9be7ff,transparent:true,opacity:.28,shininess:90,depthWrite:false,side:THREE.DoubleSide});
function side(pts,w){const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.rotateY(-Math.PI/2);g.translate(w/2,0,0);return prep(g)}
const BODY={sedan:side([[-2.55,.55],[-2.62,1.2],[-2.3,1.42],[-1.45,1.45],[1.15,1.42],[2.45,1.18],[2.65,.9],[2.55,.55]],2.45),sport:side([[-2.5,.5],[-2.6,1.35],[-1.6,1.38],[1,1.28],[2.7,.85],[2.65,.5]],2.45),suv:side([[-2.5,.6],[-2.55,1.6],[1.3,1.6],[2.45,1.4],[2.6,.6]],2.5)};
const CAB={sedan:[[-1.55,1.42],[-1.05,2.38],[.5,2.38],[1.2,1.42]],sport:[[-1.6,1.36],[-.85,2.18],[.25,2.18],[1.1,1.27]],suv:[[-2.45,1.58],[-2.35,2.65],[.7,2.65],[1.4,1.58]],van:[[-3.95,1.58],[-3.85,2.78],[.7,2.78],[1.4,1.58]]};
const GLASS=Object.fromEntries(Object.keys(CAB).map(k=>[k,side(CAB[k],2.12)]));
/* osoba w fotelu: tułów, biodra, nogi na podłodze, ręce na kierownicy albo na kolanach */
function sitLegs(b,o){const pc=o.bottom=='jeans'||o.top=='suit'?'#31528c':o.skin,shin=o.bottom=='jeans'||o.top=='suit'?pc:o.skin;
for(const s of[-1,1]){b.add(GEO.cyl,pc,s*.19,1.21,.4,.15,.82,.15,Math.PI/2,0,0);b.ball(pc,s*.2,1.22,.8,.14);b.add(GEO.cyl,shin,s*.2,.95,.975,.11,.66,.11,-.58,0,0);b.box('#f4f4f4',s*.2,.64,1.24,.24,.14,.42)}}
function sitArms(b,o,wheel,only){const sl=o.top=='suit'?'#2b3145':['bare','bikini','tank','dress'].includes(o.top)?o.skin:o.c;
for(const s of only?[only]:[-1,1]){b.add(GEO.cyl,sl,s*.4,1.85,.22,.1,.62,.1,-.9,0,0);
if(wheel){b.add(GEO.cyl,o.skin,s*.33,1.7,.68,.075,.6,.075,-1.5,0,0);b.ball(o.skin,s*.3,1.68,.99,.09)}
else{b.add(GEO.cyl,o.skin,s*.33,1.52,.6,.075,.55,.075,-1.2,0,0);b.ball(o.skin,s*.28,1.43,.86,.09)}}}
function sit(b,o,x,z,y=0,wheel=true,arms=true,noHead=false){b.base.makeScale(.66,.66,.66).setPosition(x,.16+y,z);upper(b,{...o,top:o.top=='dress'?'tank':o.top,bag:0},noHead);sitLegs(b,o);if(arms)sitArms(b,o,wheel);
b.box('#15171c',0,1.75,.29,.11,1.15,.05,0);b.base.identity()}
const seatG=(o,x,y,wheel)=>{const b=new Bag();sit(b,o,x,-.35,y,wheel);const g=new THREE.Group();b.mesh(VC2,g);return g};
/* szyba: wielokąt z punktów [x,y,z] */
function pane(pts,par){const v=[];for(let i=1;i<pts.length-1;i++)v.push(...pts[0],...pts[i],...pts[i+1]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new THREE.Mesh(g,glassM);par.add(m);return m}
/* kabina: rz = tył, dr..df = drzwi, belt = dolna krawędź szyb */
const SPEC={sedan:{rz:-1.55,dr:-.9,df:.95,belt:1.42,y:0,front:[[.95,.5],[.95,1.43],[1.15,1.42],[2.45,1.18],[2.65,.9],[2.55,.5]],back:[[-2.55,.55],[-2.62,1.2],[-2.3,1.42],[-1.5,1.45],[-1.5,.55]]},
sport:{rz:-1.55,dr:-.9,df:.95,belt:1.34,y:0,front:[[.95,.5],[.95,1.3],[1,1.28],[2.7,.85],[2.65,.5]],back:[[-2.5,.5],[-2.6,1.35],[-1.6,1.38],[-1.5,1.36],[-1.5,.5]]},
suv:{rz:-2.35,dr:-.9,df:.95,belt:1.58,y:.17,front:[[.95,.6],[.95,1.58],[1.4,1.58],[2.45,1.4],[2.6,.6]],back:[[-2.5,.6],[-2.55,1.6],[-2.3,1.6],[-2.3,.6]]},
van:{rz:-3.95,dr:-.9,df:.95,belt:1.58,y:.17,front:[[.95,.6],[.95,1.58],[1.4,1.58],[2.45,1.4],[2.6,.6]],back:[[-4.05,.6],[-4.1,1.6],[-3.9,1.6],[-3.9,.6]]}};
for(const k in SPEC){const S=SPEC[k],W=k=='suv'||k=='van'?2.5:2.45;S.fg=side(S.front,W);S.bg=side(S.back,W)}
/* wnętrze: fotele, deska, zegary, konsola, pedały */
function interior(b,n,S){const y=S.y,dz=S.df-.3,dark='#181a22',[seat,stitch,wood,led]=pick([['#8a3b2e','#f2d3b0','#6b3f24','#ff4f87'],['#c9a77c','#5a3d28','#4a2c1a','#ffb347'],['#23252e','#e63946','#3a3f4a','#4cf0ff'],['#e8dfcc','#8a6a4a','#8a5a3b','#b45cff']]);
for(const x of[-.55,.55]){for(const e of[-.18,0,.18]){b.box(stitch,x+e,1.005+y,-.35,.018,.012,.66);b.add(GEO.box,stitch,x+e,1.33+y,-.668,.018,.74,.012,-.1,0,0)}b.box(stitch,x,1.95+y,-.765,.24,.02,.012);b.box('#c9ced6',x+(x>0?-.4:.4),1.02+y,-.55,.07,.12,.09);b.box('#d62828',x+(x>0?-.4:.4),1.09+y,-.55,.05,.03,.06)}
/* pas LED, drewno, nawiewy, schowek */
n.box(led,0,1.2+y,dz-.02,2.24,.018,.012);n.box(led,0,.66,dz-.2,2.1,.014,.03);
b.box(wood,-.62,1.31+y,dz-.012,.85,.11,.012);b.box('#c9ced6',-.62,1.26+y,dz-.025,.2,.025,.02);b.box('#111318',0,1.435+y,dz+.14,2.3,.03,.36);
for(const x of[-.95,-.12,.98]){b.add(GEO.ring,'#d9dce6',x,1.35+y,dz-.035,.085,.085,.08);}
/* uchwyty z kawą, pedały, kostki pod lusterkiem */
for(const x of[-.07,.07]){b.cyl('#111318',x,1.13+y,.52,.055,.04);b.cyl(x<0?'#f4f1ea':'#e63946',x,1.2+y,.52,.04,.13);b.cyl('#3a2418',x,1.27+y,.52,.043,.015)}
for(const[x,w]of[[.75,.1],[.55,.16],[.36,.16]])for(const k of[-.04,.04])b.box('#2a2f3a',x,.75+k,.6+k*.5,w,.02,.03);
for(const e of[-.06,.06]){b.box('#111318',e,1.95+y,S.df-.3,.006,.14,.006);b.box(e<0?'#ff4f87':'#f4f4f0',e,1.86+y,S.df-.3,.075,.075,.075)}
b.box('#20232b',0,.62,(S.rz+S.df)/2,2.3,.12,S.df-S.rz);
for(const x of[-.55,.55]){b.box('#111318',x,.69,.2,.8,.02,.9);b.box('#333845',x,.78+y/2,-.45,.5,.22+y,.5);b.box(seat,x,.93+y,-.35,.72,.14,.72);
b.add(GEO.box,seat,x,1.33+y,-.76,.72,.85,.16,-.1,0,0);for(const e of[-.34,.34]){b.add(GEO.box,'#8a5a3b',x+e,1.33+y,-.7,.1,.8,.14,-.1,0,0);b.box('#8e3b50',x+e,.99+y,-.35,.1,.1,.68)}
b.box('#888',x,1.81+y,-.83,.05,.14,.05);b.box(seat,x,1.95+y,-.84,.38,.22,.14)}
if(S.rz<-3){for(const e of[-1,1]){b.box(seat,e*.92,.92+y,-2.85,.42,.18,1.7);b.box(seat,e*1.1,1.28+y,-2.85,.1,.5,1.7)}b.box('#4a505c',0,.69,-2.7,1.3,.02,2.3)}
const rear=Math.max(S.rz+.22,-1.3);b.box(seat,0,.9+y,rear+.05,2,.2,.4);b.box(seat,0,1.2+y,rear-.14,2,.6,.12);
/* deska rozdzielcza */
b.box(dark,0,1.27+y,dz+.15,2.28,.3,.3);b.box('#7a4b35',0,1.27+y,dz-.005,2.26,.06,.02);
for(const x of[-.95,-.12,.98]){b.box('#090a0e',x,1.35+y,dz-.01,.2,.08,.02);for(const k of[-.02,.02])b.box('#8a909c',x,1.35+y+k,dz-.025,.18,.01,.01)}
b.box('#090a0e',.55,1.44+y,dz+.08,.52,.1,.2);
for(const x of[.43,.67]){}
b.box('#090a0e',-.55,1.2+y,dz-.01,.7,.02,.02);b.box('#d9dce6',-.55,1.25+y,dz-.02,.14,.03,.02);
b.box(dark,0,.9+y/2,.2,.26,.42+y,1.1);b.add(GEO.box,'#2a2f3a',0,1.17+y,-.15,.07,.07,.36,-.35,0,0);
b.add(GEO.cyl,'#2a2f3a',.55,1.22+y,dz-.14,.05,.34,.05,Math.PI/2-.2,0,0);b.add(GEO.cyl,'#b9bec7',.27,1.19+y,dz-.02,.055,.04,.055,Math.PI/2,0,0);
for(const[x,w]of[[.75,.09],[.55,.14],[.36,.14]])b.add(GEO.box,'#9aa0aa',x,.74,.62,w,.18,.04,.5,0,0);
b.box('#111',0,2.05+y,S.df-.25,.34,.11,.05);b.box('#9be7ff',0,2.05+y,S.df-.28,.3,.08,.01)}
const CARHP=420;
const PAINT={lambo:['#b6ff00','#ff7a00','#ffe100','#7b2cff'],maluch:['#d62828','#e8d9b5','#8ecae6','#f4a300'],classic:['#7fd1c1','#f28ca0','#efe6d2'],police:['#f2f4f8'],army:['#4d5a3a'],vento:['#c1121f','#0b3d91','#16161c'],tytan:['#f5f3ee','#14533a','#4c1d95']};
const SPEED={maluch:[11,4.5],classic:[14,6],taxi:[17,7],sedan:[19,8],suv:[20,8],army:[18,8],police:[26,13],cabrio:[23,10],sport:[25,11],lambo:[32,15],van:[20,8],vento:[29,13],tytan:[27,12]};let forceCol=null;
for(const k in SPEED){SPEED[k][0]*=1.35;SPEED[k][1]*=1.2}
let carPaint=null;function CARPAINT(){return carPaint||(carPaint=matchMedia('(pointer:coarse)').matches?new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}):new THREE.MeshPhongMaterial({vertexColors:true,side:THREE.DoubleSide,shininess:70,specular:0x777777}))}
function car(x,z,a,v,type=pick(['sedan','sport','suv','cabrio','taxi','lambo','lambo','maluch','maluch','classic','classic'])){const g=new THREE.Group(),b=new Bag(),taxi=type=='taxi',cab=type=='cabrio',shape={taxi:'sedan',cabrio:'sport',lambo:'sport',maluch:'sedan',classic:'sedan',police:'sedan',army:'suv',vento:'sedan',tytan:'suv'}[type]||type,c=forceCol?forceCol:PAINT[type]?pick(PAINT[type]):taxi?'#ffd23f':pick(colors),big=shape=='suv'||shape=='van',rearK=shape=='van'?-2.85:-1.65,W=big?1.25:1.22,S=SPEC[shape],y=S.y,L=S.df-S.dr,bot=big?.6:.52;
b.add(S.fg,c,0,0,0);b.add(S.bg,c,0,0,0);if(type=='vento'||type=='tytan'){for(const e of[-1,1]){b.box('#e0b84a',e*(W+.03),1.18,0,.03,.07,4.6);b.box('#e0b84a',e*.4,type=='vento'?1.62:1.66,1.95,.16,.03,1.1)}if(type=='vento'){b.box(c,0,1.92,-2.45,2.5,.09,.5);for(const e of[-.8,.8])b.box('#111318',e,1.66,-2.45,.1,.45,.25)}else b.box('#e0b84a',0,2.78,-.7,1.9,.12,.25)}b.box('#e8edf5',0,.62,2.66,2.5,.22,.18);b.box('#e8edf5',0,.62,shape=='van'?-4.12:-2.6,2.5,.22,.18);b.box('#222831',0,.98,2.66,1.1,.22,.08);
for(const i of[-W,W]){for(const k of[rearK,1.65]){const wg=new THREE.Group(),sp=new THREE.Group(),wb=new Bag(),o=Math.sign(i)*.23;wg.position.set(i,.55,k);wb.add(GEO.cyl,'#14161c',0,0,0,.55,.42,.55,0,0,Math.PI/2);wb.add(GEO.cyl,'#d9dce6',o,0,0,.3,.04,.3,0,0,Math.PI/2);for(let n=0;n<3;n++)wb.box('#3a3f4a',o*1.15,0,0,.02,.56,.07,0);wb.box('#3a3f4a',o*1.15,0,0,.02,.07,.56);wb.mesh(VC,sp);wg.add(sp);g.add(wg);(g.userData.wh||(g.userData.wh=[])).push({wg,sp,front:k>0})}}
for(const s of[-1,1]){b.box(c,s*(W-.06),(bot+S.belt)/2,(S.rz+S.dr)/2,.12,S.belt-bot,S.dr-S.rz+.06);b.box('#222831',s*(W-.06),bot+.04,(S.dr+S.df)/2,.14,.1,L)}
const n=new Bag();for(const i of[-.8,.8]){n.box('#fff3b0',i,.96,2.63,.5,.22,.1);n.box('#ff2233',i,1.05,shape=='van'?-4.12:-2.62,.55,.2,.1)}
const p=CAB[shape],top=p[1][1],yAt=(u,w,q)=>u[1]+(w[1]-u[1])*(q-u[0])/(w[0]-u[0]);
if(cab){b.box('#2a1c14',0,1.34,-1.5,2.2,.1,.3);for(const i of[-1.02,1.02])b.add(GEO.box,'#d9dce6',i,1.68,.8,.09,.95,.09,-.7,0,0);b.box('#d9dce6',0,2.02,.53,2.14,.08,.08)}
else{b.box(c,0,top+.04,(p[1][0]+p[2][0])/2,2.24,.12,p[2][0]-p[1][0]+.12);for(const i of[-1.08,1.08]){for(const[u,w]of[[p[0],p[1]],[p[3],p[2]]]){const dz=w[0]-u[0],dy=w[1]-u[1];b.add(GEO.box,c,i,(u[1]+w[1])/2,(u[0]+w[0])/2,.1,Math.hypot(dy,dz),.12,Math.atan2(dz,dy),0,0)}
b.box(c,i,(S.belt+top)/2,S.dr,.09,top-S.belt,.12);if(shape=='van')b.box(c,i,(S.belt+top)/2,-2.45,.09,top-S.belt,.14)}}
if(shape=='sport'&&!cab){b.box(c,0,1.72,-2.35,2.3,.09,.45);for(const i of[-.9,.9])b.box('#222',i,1.55,-2.35,.09,.32,.14)}
if(taxi){n.box('#fff',0,top+.28,-.3,.9,.3,.3);for(let k=-6;k<6;k++)for(const i of[-1.245,1.245])b.box(k%2?'#111':'#fff',i,1.0,k*.3+.15,.02,.14,.3)}
const both=(f)=>{for(const i of[-1,1])f(i)};
if(type=='lambo'){b.add(GEO.box,c,0,1.02,2.45,2.4,.12,.9,.22,0,0);b.box('#111',0,.5,2.8,2.7,.12,.3);b.box('#111',0,2.0,-2.55,2.6,.09,.6);both(i=>{b.box('#111',i*.9,1.6,-2.5,.1,.8,.2);b.box('#111',i*1.3,1,-.9,.06,.4,1)})}
if(type=='maluch'){both(i=>{b.ball('#fff8d0',i*.75,1,2.66,.2);b.box('#333',i*.9,top+.2,-.3,.07,.12,1.6)});for(let k=0;k<3;k++)b.box('#333',0,top+.28,-.9+k*.6,2,.05,.08);for(let k=0;k<5;k++)b.box('#222',0,1.15+k*.07,-2.66,1,.03,.04)}
if(type=='classic'){both(i=>{b.add(GEO.box,c,i*1.15,1.55,-2.4,.12,.45,1,-.35,0,0);b.box('#e8edf5',i*1.27,.95,0,.04,.09,5);b.ball('#e8edf5',i*.8,.95,2.68,.24)});for(let k=-4;k<5;k++)b.box('#e8edf5',k*.13,.82,2.72,.05,.28,.06)}
if(type=='police'){b.box('#14213d',0,1.02,0,2.62,.3,2);n.box('#ff2233',-.4,top+.25,-.3,.6,.22,.35);n.box('#2255ff',.4,top+.25,-.3,.6,.22,.35)}
if(shape!='van'){const D='#1b1e26',CH='#e8edf5',rz=-2.64;
b.box(D,0,.5,2.7,2.62,.2,.2);b.box(D,0,.5,rz,2.62,.2,.2);b.box(CH,0,.73,2.76,2.3,.04,.04);
b.box(D,0,.88,2.67,1.3,.3,.06);for(let k=0;k<3;k++)b.box(CH,0,.8+k*.08,2.71,1.2,.022,.02);b.ball(CH,0,.96,2.73,.07);
for(const i of[-1,1]){b.box(D,i*.8,.96,2.6,.62,.32,.06);b.box(CH,i*.8,1.13,2.64,.62,.035,.03);n.box('#dff4ff',i*.95,.53,2.81,.22,.08,.03);n.box('#ffb02e',i*1.17,.96,2.64,.09,.2,.06);
b.box(D,i*.8,1.05,rz-.01,.66,.3,.05);b.add(GEO.cyl,'#b9bec7',i*.65,.45,rz-.1,.09,.2,.09,Math.PI/2,0,0);
b.box(D,i*(W+.04),bot+.02,(S.dr+S.df)/2,.12,.13,L+.2);b.box(CH,i*(W+.1),bot+.08,(S.dr+S.df)/2,.02,.025,L+.1);
if(shape=='suv'&&!cab)b.box(D,i*.85,top+.18,(p[1][0]+p[2][0])/2,.08,.08,p[2][0]-p[1][0])}
b.box('#f4f4f0',0,.82,rz-.04,.7,.18,.02)}
const shell=b.mesh(VC2,g);n.mesh(NEON,g);if(shell&&shell.isMesh)shell.material=CARPAINT();
{const A=new THREE.TorusGeometry(.64,.085,8,20,Math.PI),R_=new THREE.TorusGeometry(.34,.035,8,24),am=new THREE.MeshPhongMaterial({color:0x101114,shininess:20}),cm=new THREE.MeshPhongMaterial({color:0xe6e9f0,shininess:120,specular:0xffffff});for(const i of[-W,W])for(const k of[rearK,1.65]){const q=new THREE.Mesh(A,am);q.position.set(i+Math.sign(i)*.03,.55,k);q.rotation.y=Math.PI/2;const r=new THREE.Mesh(R_,cm);r.position.set(i+Math.sign(i)*.25,.55,k);r.rotation.y=Math.PI/2;g.add(q,r);(g.userData.trim||(g.userData.trim=[])).push({q,r,k})}}
pane([[-1.06,p[3][1],p[3][0]],[1.06,p[3][1],p[3][0]],[1.06,p[2][1],p[2][0]],[-1.06,p[2][1],p[2][0]]],g);
if(!cab)pane([[-1.06,p[0][1],p[0][0]],[1.06,p[0][1],p[0][0]],[1.06,p[1][1],p[1][0]],[-1.06,p[1][1],p[1][0]]],g);
/* środek */
const inner=new THREE.Group(),ib=new Bag(),inn=new Bag();g.add(inner);interior(ib,inn,S);ib.mesh(VC2,inner);inn.mesh(NEON,inner);
const lever=new THREE.Group(),lb=new Bag();lb.add(GEO.cyl,'#d9dce6',0,1.2+y,.2,.025,.22,.025,.2,0,0);lb.ball('#111',0,1.32+y,.22,.07);lb.mesh(VC,lever);inner.add(lever);
const sw=new THREE.Group(),spin=new THREE.Group(),wb=new Bag();sw.position.set(.55,1.28+y,.33);sw.rotation.x=-.25;sw.add(spin);
wb.add(GEO.ring,'#15171c',0,0,0,.23,.23,.3);for(const r of[0,2.1,-2.1])wb.add(GEO.box,'#2a2f3a',Math.sin(r)*.1,-Math.cos(r)*.1,0,.04,.2,.03,0,0,r);wb.ball('#b9bec7',0,0,0,.06);wb.add(GEO.ring,'#8a5a3b',0,0,-.012,.205,.205,.12);wb.box('#e63946',0,.225,-.02,.035,.05,.04);wb.box('#111318',0,0,-.035,.13,.09,.04);wb.ball('#ff4f87',0,0,-.065,.025);wb.mesh(VC,spin);inner.add(sw);
const key=new THREE.Group(),kb=new Bag();kb.box('#e0b84a',0,0,-.05,.02,.035,.09);kb.add(GEO.ring,'#e0b84a',0,0,-.12,.04,.04,.06);kb.box('#ff4f87',0,-.09,-.13,.05,.08,.02);kb.mesh(NEON,key);key.position.set(.27,1.19+y,S.df-.33);key.visible=v>0;inner.add(key);
/* drzwi na zawiasach (+x to strona kierowcy) */
const doors=[1,-1].map(s=>{const d=new THREE.Group(),db=new Bag();d.position.set(s*(W-.06),0,S.df);g.add(d);
db.box(c,0,(bot+.08+S.belt)/2,-L/2,.12,S.belt-bot-.08,L-.03);db.box('#2b2f3a',-s*.07,(bot+S.belt)/2,-L/2,.03,S.belt-bot-.25,L-.2);db.box('#111318',-s*.13,1.12+y,-L/2,.12,.07,.6);
db.box('#e8edf5',s*.07,1.05,-L/2,.03,.08,L-.05);db.box('#d9dce6',s*.08,S.belt-.16,-L+.28,.04,.06,.22);db.box(c,s*.2,S.belt+.13,-.12,.28,.18,.14);db.box('#111318',-s*.12,1.02,-L*.52,.09,.07,L*.55);db.box('#8a5a3b',-s*.095,S.belt-.09,-L/2,.02,.06,L-.2);db.box('#ff4f87',-s*.1,S.belt-.15,-L/2,.012,.014,L-.25);db.box('#111318',-s*.095,.82,-.45,.015,.34,.34);db.add(GEO.ring,'#c9ced6',-s*.11,.82,-.45,.13,.13,.1,0,Math.PI/2,0);db.box('#d9dce6',-s*.13,1.12,-L*.3,.03,.04,.16);db.mesh(VC,d);
let glass=null;if(!cab){const X=s*1.1-d.position.x,P=(q,h)=>[X,h,q-S.df],pts=[P(S.dr,S.belt),P(S.df,S.belt)];
if(p[2][0]<S.df)pts.push(P(S.df,yAt(p[3],p[2],S.df)),P(p[2][0],top),P(S.dr,top));else pts.push(P(S.df,top),P(S.dr,top));glass=pane(pts,d)}
return{g:d,s,glass,a:0,to:0}});
if(!cab)for(const s of[-1,1]){const P=(q,h)=>[s*1.1,h,q],back=big?p[1][0]:Math.max(p[1][0],S.rz);
if(back<S.dr)pane([P(p[0][0],S.belt),P(S.dr,S.belt),P(S.dr,top),P(back,top)],g)}
let drvG=null,pasG=null,dl=null,pl=null;if(v>0){dl=look(false);drvG=seatG(dl,.55,y,true);g.add(drvG);if(Math.random()<.6){pl=look(false);pasG=seatG(pl,-.55,y,false);g.add(pasG)}}
g.position.set(x,0,z);g.rotation.y=a;if(type!='van')g.scale.set(1.12,1.05,1.03);if(type=='lambo')g.scale.set(1.2,.82,1.07);if(type=='maluch')g.scale.set(.96,1.02,.72);sc.add(g);return{g,a,v,col:c,type_:type,tune:0,top_:SPEED[type][0]*1.1,acc:SPEED[type][1],hp:CARHP,home:{x,z,a,v,type},shell,marks:[],ai:v>0,y,S,lever,inner,spin,key,doors,drvG,pasG,dl,pl,cab,locked:false,spare:false,broken:false}}
const cars=[car(7,8,0,0,'cabrio')];
for(let i=0;i<44;i++){const line=(i%10-5)*60,d=i%2?1:-1,s=R(-280,280);cars.push(i<22?car(line-4*d,s,d>0?0:Math.PI,R(6,10)):car(s,line+4*d,d*Math.PI/2,R(6,10)))}
/* zaparkowane i zamknięte; co trzecie ma zapasowy kluczyk w schowku */
{const used=new Set(),add=(x,z,a)=>{const c=car(x,z,a,0,pick(['sedan','sport','suv','taxi','lambo','maluch','maluch','classic']));c.locked=true;c.spare=Math.random()<.33;cars.push(c)};
add(6.6,30,0);used.add('0,0,0');
while(used.size<34){const i=(Math.random()*9|0)-4,k=(Math.random()*8|0)-4,o=Math.random()<.5,key=i+','+k+','+(o?0:1);if(used.has(key))continue;used.add(key);const d=Math.random()<.5?1:-1,l=i*60-6.6*d,t=k*60+30+R(-9,9);
o?add(l,t,d>0?0:Math.PI):add(t,i*60+6.6*d,d*Math.PI/2)}}
/* ty za kierownicą */
const ME={f:false,skin:'#d99a6c',hair:'#2c1a10',c:'#e63971',c2:'#22c1c3',style:'short',top:'hawaii',bottom:'jeans',hat:null,glasses:false,bag:0,neck:false,belt:true};
const meDrv=new THREE.Group(),meHead=new THREE.Group(),meArms=new THREE.Group(),meSpin=new THREE.Group(),meSpinR=new THREE.Group();
{const d=new Bag();sit(d,ME,.55,-.35,0,true,false,true);d.mesh(VC2,meDrv);const h=new Bag();h.base.makeScale(.66,.66,.66).setPosition(.55,.16,-.35);headParts(h,ME);h.mesh(VC2,meHead);
meArms.position.set(.55,1.28,.33);meDrv.add(meHead,meArms,meSpin,meSpinR)}
/* ekran radia na desce */
const rc=document.createElement('canvas');rc.width=512;rc.height=256;const rtex=new THREE.CanvasTexture(rc);
const GCAP=[.25,.45,.64,.82,1];let gear=1,manual=false,shiftT=1,gearFrom=1;
const lm=(geo,c,x,y,z,p=meDrv)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m},BX=(w,h,d)=>new THREE.BoxGeometry(w,h,d),CY=(r,h)=>new THREE.CylinderGeometry(r,r,h,14);
const screen=new THREE.Mesh(new THREE.PlaneGeometry(.4,.2),new THREE.MeshBasicMaterial({map:rtex}));screen.rotation.y=Math.PI;screen.position.set(.02,1.29,.59);meDrv.add(screen);
lm(BX(.56,.29,.08),0x15171d,.02,1.27,.65);lm(BX(.42,.22,.02),0xc9ced6,.02,1.29,.605);
for(const x of[-.225,.265]){lm(CY(.035,.05),0xc9ced6,x,1.29,.59).rotation.x=1.57;lm(BX(.008,.03,.01),0x14100c,x,1.305,.56)}
for(let k=0;k<5;k++)lm(BX(.045,.022,.02),k==2?0xff4f87:0x6b7280,-.09+k*.055,1.152,.6);
/* konsola, mieszek i lewarek */
lm(BX(.24,.16,.6),0x1c1f27,.05,.88,.18);lm(new THREE.ConeGeometry(.075,.09,12),0x0e0f13,.05,1,.16);
const gStick=new THREE.Group();gStick.position.set(.05,.97,.16);meDrv.add(gStick);lm(CY(.016,.18),0xc9ced6,0,.09,0,gStick);lm(new THREE.SphereGeometry(.045,14,10),0x22252d,0,.19,0,gStick);
/* dwie ręce kierowcy: bark, ramię, przedramię i dłoń; prawa schodzi na lewarek */
let drvArms=null;
function makeDrvArms(){const sleeve=new THREE.MeshLambertMaterial();return[1,-1].map(sd=>{const root=sd>0?meSpin:meSpinR,
seg=pts=>{const g=new THREE.Group(),o=lathe(g,pts,skin);root.add(g);return{g,o}},
up=seg([[0,-.02],[.075,0],[.078,.35],[.066,.7],[.054,1],[0,1.02]]),fore=seg([[0,-.02],[.055,0],[.068,.22],[.052,.6],[.034,1],[0,1.02]]),
sh=part(root,.088,0,0,0,sleeve),sl=new THREE.Mesh(new THREE.CylinderGeometry(.081,.087,1,16),sleeve),elb=part(root,.054,0,0,0,skin),h=makeHand(sd);root.add(sl,h.g);h.g.scale.setScalar(1.15);
return{sd,up,fore,sh,sl,elb,h,sleeve}})}
const drvLimb=(m,a,b,len=1)=>{const d=b.clone().sub(a),l=d.length();d.normalize();m.scale.y=l*len;m.position.copy(a);m.quaternion.setFromUnitVectors(new V3(0,1,0),d)};
const handQ=(fingers,palm)=>{const Y=fingers.clone().negate().normalize(),Z=palm.clone().addScaledVector(Y,-palm.dot(Y)).normalize();return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new V3().crossVectors(Y,Z),Y,Z))};
function driverArms(c,k,knob){if(!c||!c.spin)return;drvArms=drvArms||makeDrvArms();c.g.updateMatrixWorld(true);
const rim=c.spin.parent,W=meDrv.worldToLocal(c.spin.getWorldPosition(new V3())),off=W.clone().sub(new V3(.55,1.28,.33)),R_=Math.abs(off.y)>.4?.27:.222,
th=Math.max(-.85,Math.min(.85,c.spin.rotation.z)),at=a=>meDrv.worldToLocal(rim.localToWorld(new V3(Math.cos(a)*R_,Math.sin(a)*R_,-.015).add(c.spin.position)));
for(const q of drvArms){const{sd}=q,a=(sd>0?.2:Math.PI-.2)+th,grip=at(a),rad=grip.clone().sub(W).normalize(),fing=new V3(0,.12,1).addScaledVector(rad,-.25).normalize();
let wrist=grip.clone().addScaledVector(fing,-.11).addScaledVector(rad,.05),quat=handQ(fing,rad.clone().negate()),curl=1.15;
if(sd<0&&k>0){const w2=knob.clone().add(new V3(.015,.075,-.11));wrist.lerp(w2,k);quat.slerp(handQ(new V3(-.1,-.45,1),new V3(0,-1,0)),k);curl+=(.75-curl)*k}
const S=new V3(.55+sd*.25,1.5,-.31).add(off),U=.4,F=.37,t=wrist.clone().sub(S),d=Math.max(.2,Math.min(U+F-.005,t.length()));t.normalize();
const A=Math.acos(Math.max(-1,Math.min(1,(U*U+d*d-F*F)/(2*U*d)))),pole=new V3(sd*.7,-1,-.2);pole.addScaledVector(t,-pole.dot(t)).normalize();
const E=S.clone().addScaledVector(t,U*Math.cos(A)).addScaledVector(pole,U*Math.sin(A)),H=S.clone().addScaledVector(t,d);
drvLimb(q.up.g,S,E);drvLimb(q.fore.g,E,H);q.sh.position.copy(S);q.elb.position.copy(E);q.sleeve.color.set(ME.c);
const half=S.clone().lerp(E,ME.top=='suit'?1:.55);q.sl.position.copy(S).lerp(half,.5);q.sl.scale.y=S.distanceTo(half);q.sl.quaternion.setFromUnitVectors(new V3(0,1,0),half.clone().sub(S).normalize());
q.h.g.position.copy(H);q.h.g.quaternion.copy(quat);q.h.curl(curl)}}
const gbox=document.createElement('div');gbox.style.cssText='position:fixed;right:16px;bottom:90px;z-index:2;display:none;background:#14213de6;color:#fff;border-radius:12px;padding:8px 14px;font:700 26px sans-serif;text-align:center;pointer-events:none';document.body.appendChild(gbox);
const gpos=g=>g<0?[-.3,-.3]:[g<3?.3:g<5?0:-.3,g%2?.3:-.3];
function shift(g){g=Math.max(1,Math.min(5,g));if(g==gear)return;gearFrom=gear;gear=g;shiftT=0;audio();if(AC){noise(AC.currentTime+.18,.07,900,.3);tone(110,AC.currentTime+.3,.07,'square',.12,master,60)}}
function gearTick(c,dt){if(!manual){const r=c.v/c.top_;if(shiftT>=1){if(gear<5&&r>GCAP[gear-1]*.92)shift(gear+1);else if(gear>1&&r<GCAP[gear-2]*.7)shift(gear-1)}}
shiftT=Math.min(1,shiftT+dt/.7);const u=shiftT,m=ease(Math.max(0,Math.min(1,(u-.3)/.35))),back=c.v<-.5,a=gpos(gearFrom),b=gpos(back?-1:gear);
gStick.rotation.set(a[1]+(b[1]-a[1])*m,0,-(a[0]+(b[0]-a[0])*m));
const k=u>=1?0:u<.3?ease(u/.3):u<.7?1:ease((1-u)/.3);gStick.updateMatrix();driverArms(c,k,new V3(0,.19,0).applyMatrix4(gStick.matrix))}
const dc=document.createElement('canvas');dc.width=256;dc.height=104;const dtex=new THREE.CanvasTexture(dc),dm=new THREE.Mesh(new THREE.PlaneGeometry(.5,.2),new THREE.MeshBasicMaterial({map:dtex,transparent:true}));dm.rotation.y=Math.PI;dm.position.set(.55,1.45,.56);meDrv.add(dm);let dk=0;
function dashDraw(){const x=dc.getContext('2d'),v=Math.abs(drive.v),rpm=Math.min(1,.15+v/(drive.top_*GCAP[gear-1])*.75);x.clearRect(0,0,256,104);x.fillStyle='#07090f';x.fillRect(0,0,256,104);x.textAlign='center';
for(const[cx,k,col,t,u]of[[60,Math.min(1,v*3.6/240),'#4cf0ff',Math.round(v*3.6),'km/h'],[196,rpm,'#ff4f87',(rpm*7).toFixed(1),'x1000']]){x.lineWidth=7;x.strokeStyle='#2a3040';x.beginPath();x.arc(cx,54,42,2.36,7.07);x.stroke();x.strokeStyle=col;x.beginPath();x.arc(cx,54,42,2.36,2.36+4.71*k);x.stroke();const a=2.36+4.71*k;x.lineWidth=3;x.strokeStyle='#fff';x.beginPath();x.moveTo(cx+Math.cos(a)*24,54+Math.sin(a)*24);x.lineTo(cx+Math.cos(a)*38,54+Math.sin(a)*38);x.stroke();x.fillStyle='#fff';x.font='bold 22px sans-serif';x.fillText(t,cx,58);x.font='11px sans-serif';x.fillText(u,cx,76)}
x.fillStyle='#ffd23f';x.font='bold 34px sans-serif';x.fillText(drive.v<-.5?'R':gear,128,66);dtex.needsUpdate=true}
function gearHud(){if(drive&&dk++%5==0)dashDraw();gbox.style.display=drive&&!paused?'block':'none';if(drive)gbox.innerHTML=(drive.v<-.5?'R':gear)+'<div style="font-size:11px;opacity:.75">'+(manual?'RĘCZNA · G: auto':'AUTO')+' · , / .</div>'}
addEventListener('keydown',e=>{if(!drive||paused||panel||e.repeat||job)return;if(e.code=='Period'){manual=true;shift(gear+1)}else if(e.code=='Comma'){manual=true;shift(gear-1)}else if(e.code=='KeyG')manual=false});
/* auta AI: hamują płynnie, trzymają odstęp, ustępują na skrzyżowaniach; po zderzeniu jest wypadek */
const crashes=[];
const hazM=new THREE.MeshBasicMaterial({color:0xffa200}),hazG=new THREE.SphereGeometry(.2,8,6);
function gable(c,x,z){const h=new THREE.Shape();h.moveTo(-5,6.28);h.lineTo(5,6.28);h.lineTo(0,9.05);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(h,{depth:.2,bevelEnabled:false}),new THREE.MeshLambertMaterial({color:c}));m.rotation.y=Math.PI/2;m.position.set(x,0,z);m.castShadow=true;sc.add(m)}
/* 0 zielone, 1 żółte, 2 czerwone dla aut */
function zebra(){const t=performance.now()/1000%21;return t<12?0:t<14?1:2}
var heavy=[];
function traffic(dt){const P=drive?drive.g.position:pos;
for(const c of cars){if(!c.ai||!c.g.visible||c.wreck)continue;if(c.crash)continue;const v=c.g.position;
const ns=Math.abs(Math.cos(c.a))>.5,dx=Math.round(Math.sin(c.a)),dz=Math.round(Math.cos(c.a)),p=ns?v.z*dz:v.x*dx;
let gap=99;
/* stojące auto, wypadek albo wrak na pasie: omiń je bokiem */
const nx=dz,nz=-dx,off=c.off||0,mid=Math.round(((ns?v.x-nx*off:v.z-nz*off))/60)*60,toMid=Math.sign((mid-(ns?v.x-nx*off:v.z-nz*off))*(ns?nx:nz))||1;
const still=o=>o===drive?Math.abs(o.v)<1.5:!!(o.crash||o.wreck||(!o.ai&&!o.chase));
let tgt=0;if(!c.escape)for(const o of cars){if(o===c||!o.g.visible||Math.abs(o.g.position.x-v.x)>30||Math.abs(o.g.position.z-v.z)>30||!still(o))continue;const rx=o.g.position.x-v.x,rz=o.g.position.z-v.z,ahead=rx*dx+rz*dz;if(ahead<-7||ahead>20)continue;const L=rx*nx+rz*nz+off,m=L*toMid;
if(Math.abs(L)<2.5){let t=Math.max(4.4,m+3.6);if(t>7.5)t=-4.2;if(Math.abs(t)>Math.abs(tgt))tgt=t*toMid}}
if(tgt&&Math.abs(off)<.3&&!c.escape){if((c.cs??1)<.2)c.bt=(c.bt||0)+dt;if((c.bt||0)>3&&!c.honked){c.honked=true;hornAt(v.distanceTo(P))}if((c.bt||0)<5)tgt=0}else if(!tgt){c.bt=0;c.honked=false}
const dodging=tgt!=0&&Math.abs(off-tgt)<1.6;
const see=(x,z,width,back)=>{const rx=x-v.x,rz=z-v.z,ahead=rx*dx+rz*dz,lat=Math.abs(rx*dz-rz*dx);if(ahead>0&&ahead<26&&lat<width&&ahead-back<gap)gap=ahead-back};
if(!c.escape){for(const o of cars){if(o===c||!o.g.visible||o===drive||Math.abs(o.g.position.x-v.x)>30||Math.abs(o.g.position.z-v.z)>30||(dodging&&still(o)))continue;see(o.g.position.x,o.g.position.z,2.3,5.6)}
for(const h of heavy)for(const k of[-.33,0,.33])see(h.x+h.dx*h.len*k,h.z+h.dz*h.len*k,2.3,4.5);
if(!(drive&&dodging&&still(drive)))see(P.x,P.z,drive?2.5:2.2,drive?5.8:3.4);
const dist=Math.ceil((p+11)/60)*60-p,q=(p+dist)*(ns?dz:dx),other=Math.round((ns?v.x:v.z)/60),along=Math.round(q/60);
if(!ns&&Math.abs(v.z)<8&&zebra()==2){const d=(-620-v.x)*dx-6;if(d>-1.5&&d<30)gap=Math.min(gap,Math.max(0,d))}
if(hasLight(other,along)&&light[ns?0:1]!=2&&dist>11&&dist<34&&!tgt)gap=Math.min(gap,dist-12);
/* ktoś z boku jest już na skrzyżowaniu: poczekaj */
if(dist>7&&dist<17&&(c.wait||0)<6&&!tgt){const jx=ns?v.x:q*1,jz=ns?q:v.z;for(const o of cars){if(o===c||!o.g.visible||!(o.ai||o===drive)||Math.abs(Math.cos(o.a))>.5==ns)continue;if(Math.abs(o.g.position.x-jx)<8&&Math.abs(o.g.position.z-jz)<8&&Math.abs(o===drive?o.v:o.cs??1)>.15){gap=Math.min(gap,dist-9);break}}}}
/* płynny zjazd w bok i powrót na pas */
if(tgt||off){c.cs=Math.max(c.cs??1,tgt?.3:0);const step=Math.max(-4.5*dt,Math.min(4.5*dt,tgt-off));c.off=off+step;v.x+=nx*step;v.z+=nz*step;c.lean=Math.max(-.4,Math.min(.4,step/Math.max(dt,.001)*.09))}else c.lean=0;
const target=c.escape?1:Math.max(0,Math.min(1,gap/13));c.cs??=1;c.cs+=Math.max(-2.6*dt,Math.min(.6*dt,target-c.cs));
c.style??=R(.85,1.25);const want=c.v*1.3*c.cs*c.style,old=c.sp??want;c.sp=old+Math.max(-24*dt,Math.min(6*dt,want-old));let s=c.sp*dt;if(!c.escape&&s>Math.max(0,gap)){s=Math.max(s*.35,Math.max(0,gap))*(c.cs>.45?1:0);c.sp=s/Math.max(dt,.001)}
/* bezwładność: płynny skręt, skręcone koła, nurkowanie przy hamowaniu i przechył w zakręcie */
{const acc=(c.sp-old)/Math.max(dt,.001),cl=(a,m)=>Math.max(-m,Math.min(m,a));c.yaw??=c.g.rotation.y;const to=c.a+(c.lean||0),df=Math.atan2(Math.sin(to-c.yaw),Math.cos(to-c.yaw)),turn=df*Math.min(1,dt*5);c.yaw+=turn;const k=Math.min(1,dt*6),r=c.g.rotation;r.order='YXZ';r.y=c.yaw;r.x+=(cl(-acc*.0035,.05)-r.x)*k;r.z+=(cl(turn/Math.max(dt,.001)*c.sp*.004,.07)-r.z)*k;
for(const w of c.g.userData.wh||[])if(w.front)w.wg.rotation.y=cl(df*1.5,.5)}
if(c.cs<.08){c.wait=(c.wait||0)+dt;if(c.wait>12){c.cs=.3;c.wait=0}}else if(c.cs>.5)c.wait=0;
v.x+=dx*s;v.z+=dz*s;if(c.lim){const[lo,hi,mid]=c.lim,q=ns?v.z:v.x,dir=ns?dz:dx;if(mid==120&&hi==688&&ns&&dir>0){if(q>=686){v.z=686;c.off=0;c.a=-Math.PI/2;c.g.rotation.y=c.a;c.lim=[-262,112,690]}continue}if(mid==690&&hi==112&&!ns&&dir>0){if(q>=124){v.x=124;c.off=0;c.a=Math.PI;c.g.rotation.y=c.a;c.lim=[308,688,120]}continue}if((q>hi&&dir>0)||(q<lo&&dir<0)){if(c.off){v.x-=nx*c.off;v.z-=nz*c.off;c.off=0}c.a+=Math.PI;c.g.rotation.y=c.a;if(ns)v.x=2*mid-v.x;else v.z=2*mid-v.z}continue}if(Math.abs(v.x)>300)v.x=-Math.sign(v.x)*300;if(Math.abs(v.z)>300)v.z=-Math.sign(v.z)*300}
/* zderzenia między autami z ruchu */
for(let i=0;i<cars.length;i++){const a=cars[i];if(!a.ai||a===drive||!a.g.visible||a.wreck||a.crash||a.escape||(a.safe_>0&&(a.safe_-=dt)>0))continue;
for(let j=0;j<cars.length;j++){const o=cars[j];if(o===a||o===drive||!o.g.visible||o.wreck||o.escape||o.safe_>0||(!o.ai&&!o.crash))continue;const P1=a.g.position,P2=o.g.position;if(Math.abs(P1.x-P2.x)>6||Math.abs(P1.z-P2.z)>6)continue;
let hit=false;for(const u of[1.55,-1.55])for(const w of[1.55,-1.55])if(Math.hypot(P1.x+Math.sin(a.a)*u-P2.x-Math.sin(o.a)*w,P1.z+Math.cos(a.a)*u-P2.z-Math.cos(o.a)*w)<2.1)hit=true;
if(hit){const fx=Math.sin(a.a),fz=Math.cos(a.a),ahead=(P2.x-P1.x)*fx+(P2.z-P1.z)*fz,theirs=(P1.x-P2.x)*Math.sin(o.a)+(P1.z-P2.z)*Math.cos(o.a);
if(ahead>0&&(theirs<=0||j<i)){a.cs=0;a.wait=0;const step=Math.min(10*dt,ahead);P1.x-=fx*step;P1.z-=fz*step}}}}}
function accident(a,b){if(a===drive||b===drive){const o=a===drive?b:a;for(const[c,q]of[[drive,o],[o,drive]]){const[lx,lz]=hitDir(c,q.g.position.x-c.g.position.x,q.g.position.z-c.g.position.z),l=Math.hypot(lx,lz)||1;dent(c,lx/l,lz/l,2.5)}
if(o.drvG||o.ai){const t=pick(['Kurde, uważaj!','Kurczę, debilu, patrz jak jedziesz!','Fuck! Ślepy jesteś?','No nie, mój lakier!','Ej, baranie, uważaj trochę!']);say('Kierowca: „'+t+'”',2.5);if(window.speechSynthesis&&!speechSynthesis.speaking){const v=new SpeechSynthesisUtterance(t);v.lang='pl-PL';v.pitch=.7;v.rate=1.15;speechSynthesis.speak(v)}}return}
const fresh=[a,b].filter(c=>c!==drive&&!c.crash&&!c.wreck&&!(job&&job.car===c));if(!fresh.length)return;
const mid=a.g.position.clone().add(b.g.position).multiplyScalar(.5);
for(const[c,o]of[[a,b],[b,a]]){if(!c.cool||c!==drive){const[lx,lz]=hitDir(c,o.g.position.x-c.g.position.x,o.g.position.z-c.g.position.z),l=Math.hypot(lx,lz)||1;dent(c,lx/l,lz/l,14)}}
audio();if(AC&&Math.hypot(mid.x-pos.x,mid.z-pos.z)<90){sfx('crash');sfx('glass');tone_horn()}bits(mid.x,1.2,mid.z,sparkM,22);
if(Math.hypot(mid.x-pos.x,mid.z-pos.z)<60){say('💥 WYPADEK!',3);if(a===drive||b===drive)shake=Math.max(shake,1)}
for(const c of fresh){const r={c,t:0,ai:c.ai,man:null,haz:[]};c.crash=r;c.v=c.ai?c.v:0;
for(const[x,z]of[[-1.1,2.7],[1.1,2.7],[-1.1,-2.65],[1.1,-2.65]]){const m=new THREE.Mesh(hazG,hazM);m.position.set(x,1.1,z);c.g.add(m);r.haz.push(m)}
if(c.drvG&&c.dl){const w=spotOf(c,2.5,.2),m=person(c.dl);m.g.position.set(w.x,0,w.z);m.g.rotation.y=Math.atan2(mid.x-w.x,mid.z-w.z);sc.add(m.g);r.man=m;c.drvG.scale.setScalar(0)}
crashes.push(r)}}
function crashEnd(r){const c=r.c;r.haz.forEach(m=>c.g.remove(m));if(r.man)sc.remove(r.man.g);if(c.drvG)c.drvG.scale.setScalar(1);c.crash=null;crashes.splice(crashes.indexOf(r),1)}
function crashTick(dt){for(let i=crashes.length-1;i>=0;i--){const r=crashes[i],c=r.c,t=performance.now()/1000;r.t+=dt;
if(c===drive||(job&&job.car===c)||c.wreck||!cars.includes(c)){crashEnd(r);continue}
r.haz.forEach(m=>m.visible=t%.8<.4);
if(r.man){const a=r.man.arms;a[0].rotation.x=-1.7+Math.sin(t*9)*.7;a[1].rotation.x=r.t%5<2.5?-2.6+Math.sin(t*12)*.4:0}
const d=c.g.position.distanceTo(pos);
if(d<90&&(c.smk=(c.smk||0)-dt)<=0){c.smk=.2;const w=spotOf(c,R(-.4,.4),1.9),m=new THREE.Mesh(puffG,puffM);m.position.set(w.x,1.5,w.z);sc.add(m);puffs.push({m,t:0})}
if(r.t>16&&(d>45||r.t>45)){const driving=r.ai;crashEnd(r);
if(driving){const v=c.g.position,ns=Math.abs(Math.cos(c.a))>.5;for(let n=0;n<30;n++){const q=c.lim?R(c.lim[0]+10,c.lim[1]-10):R(-280,280),x=ns?v.x:q,z=ns?q:v.z;if(Math.hypot(x-pos.x,z-pos.z)>60&&cars.every(o=>o===c||Math.hypot(o.g.position.x-x,o.g.position.z-z)>12)){v.x=x;v.z=z;c.off=0;c.g.rotation.y=c.a;break}}c.cs=.2;c.wait=0;c.safe_=2}}}}
const man=new THREE.Group(),body=new THREE.Group();man.add(body);sc.add(man);
const sc2=document.createElement('canvas');sc2.width=sc2.height=64;{const c=sc2.getContext('2d');c.fillStyle='#e63971';c.fillRect(0,0,64,64);c.fillStyle='#fff';c.fillRect(0,20,64,5);c.fillStyle='#22c1c3';c.fillRect(0,28,64,8)}
