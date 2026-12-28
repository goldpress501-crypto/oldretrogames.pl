/* ---------- nowe ubrania: maski, kamizelki, bandany, koszule ---------- */
var exH,exB;
function makeBand(par,y,z,r,s,c){const T=makeBand.c||(makeBand.c={});let m=T[c];if(!m){const v=document.createElement('canvas');v.width=256;v.height=128;const q=v.getContext('2d');q.fillStyle=c;q.fillRect(0,0,256,128);q.strokeStyle=q.fillStyle='rgba(255,255,255,.85)';q.lineWidth=3;for(const h of[8,17]){q.beginPath();q.moveTo(0,h);q.lineTo(256,h);q.stroke()}for(let j=0;j<4;j++)for(let i=0;i<11;i++){const x=i*24+(j%2)*12,h=36+j*24;q.beginPath();q.arc(x,h,4.5,0,7);q.fill();q.beginPath();q.arc(x+4,h-5,5,1.6,4.2);q.stroke();for(const[a,b]of[[-9,5],[9,6],[0,11]]){q.beginPath();q.arc(x+a,h+b,1.4,0,7);q.fill()}}m=T[c]=new THREE.MeshPhongMaterial({map:new THREE.CanvasTexture(v),side:THREE.DoubleSide,shininess:4})}
const g=new THREE.Group(),C=32,R_=8,P=[],U=[],I=[];for(let j=0;j<=R_;j++)for(let i=0;i<=C;i++){const a=(i/C-.5)*3.5,v=j/R_,low=-.075-.21*Math.pow(Math.max(0,1-Math.abs(a)/1.45),1.2),nose=.085*Math.exp(-a*a*11)*Math.max(0,1-Math.abs(v-.22)*2.4),rr=r*(1.045-.07*v+nose)+Math.sin(a*11)*.006*v;P.push(Math.sin(a)*rr,.085+(low-.085)*v,Math.cos(a)*rr);U.push(i/C,1-v)}
for(let j=0;j<R_;j++)for(let i=0;i<C;i++){const k=j*(C+1)+i;I.push(k,k+C+1,k+1,k+1,k+C+1,k+C+2)}
const f=new THREE.BufferGeometry();f.setAttribute('position',new THREE.Float32BufferAttribute(P,3));f.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));f.setIndex(I);f.computeVertexNormals();g.add(new THREE.Mesh(f,m));
const add=(geo,x,h,d)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,h,d);g.add(o);return o};
add(new THREE.CylinderGeometry(r*1.035,r*1.03,.08,28,1,true,1.72,Math.PI*2-3.44),0,.045,0);add(new THREE.SphereGeometry(r*.16,12,8),0,.045,-r*1.07).scale.set(1.3,1,.8);
for(const e of[-1,1]){const t=add(new THREE.ConeGeometry(r*.17,.22,4),e*r*.22,-.07,-r*1.12);t.rotation.set(Math.PI+.25,0,-e*.45);t.scale.z=.3}
g.position.set(0,y,z);g.scale.setScalar(s);par.add(g);return g}
function dressExtra(o,t){
if(!exH){exH=new THREE.Group();exB=new THREE.Group();head.add(exH);body.add(exB)}
for(const g of[exH,exB]){g.traverse(m=>m.geometry&&m.geometry.dispose());g.clear()}
const M_=c=>new THREE.MeshPhongMaterial({color:c,side:THREE.DoubleSide,shininess:8});
const add=(g,geo,c,x,y,z,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(geo,M_(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);g.add(m);return m};
const ball=r=>new THREE.SphereGeometry(r,20,14),bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
if(o.vest){const c=WEAR[o.vest].c,v=add(exB,new THREE.LatheGeometry([[.36,1.3],[.35,1.56],[.43,1.86],[.43,2.06],[.3,2.2]].map(p=>new THREE.Vector2(p[0],p[1])),28,.3,Math.PI*2-.6),c,0,0,0,1.06,1,.8);
for(const e of[-1,1])add(exB,bx(.15,.11,.04),'#08090c',e*.22,1.58,.31)}
if(t.shirt){for(let k=0;k<5;k++)add(exB,ball(.018),'#c9ced6',0,1.45+k*.15,[.29,.28,.3,.34,.35][k]);for(const e of[-1,1])add(exB,bx(.14,.06,.04),t.c,e*.1,2.2,.2).rotation.z=e*.6}
if(o.chain){const m=add(exB,new THREE.TorusGeometry(.2,.022,8,36),'#e0b84a',0,2.06,.22,1,1.35,1);m.rotation.x=-.45}
if(o.mask=='kominiarka'){add(exH,ball(.31),'#14151a',0,.05,0,1.14,1.38,1.16);add(exH,bx(.34,.09,.03),'#eebb9a',0,.05,.352);for(const e of[-1,1])add(exH,ball(.028),'#10131a',e*.085,.05,.37)}
if(o.mask=='medyczna'){add(exH,bx(.32,.2,.05),'#8fd3ff',0,-.1,.31);for(const e of[-1,1])add(exH,bx(.02,.02,.34),'#ffffff',e*.24,-.04,.16).rotation.y=e*.35}
if(o.mask=='hokej'){add(exH,ball(.27),'#f1efe6',0,-.01,.13,1.02,1.2,.75);for(const e of[-1,1])add(exH,ball(.045),'#10131a',e*.1,.045,.325,1.2,.8,.4);for(let k=0;k<6;k++)add(exH,ball(.016),'#10131a',(k%3-1)*.07,-.11-(k/3|0)*.07,.32-(k/3|0)*.02);add(exH,bx(.05,.11,.02),'#c1121f',0,.18,.31)}
if(o.bandana)makeBand(exH,-.11,0,.31,1,WEAR[o.bandana].c).scale.z=1.08}
/* wieszaki w sklepach odzieżowych */
const RACKS=SHOPS.filter(S=>S.type=='wear').map(S=>{const x=S.x-3.4,z=S.z+S.s*.3,b=new Bag(),g=new THREE.Group(),y=.33;
for(const e of[-1,1]){b.cyl('#c9ced6',x+e*1.1,y+1.25,z,.05,2.5);b.box('#3a3f4a',x+e*1.1,y+.05,z,.12,.1,.9)}b.box('#c9ced6',x,y+2.5,z,2.3,.07,.07);
['#7b2cff','#f4f4f4','#1b1d22','#d62828','#5b8fd9','#ff7a1a','#2f8f4a'].forEach((c,i)=>{const q=x-.9+i*.3;b.box('#8a5a3b',q,y+2.36,z,.04,.06,.5);b.box(c,q,y+1.85,z,.13,.95,.6);b.box(c,q,y+2.14,z,.14,.34,.86)});
b.mesh(VC,g);sc.add(g);solids.push({x,z,w:1.2,d:.45,h:2.6});return{S,x,z}});
const nearRack=()=>!drive&&RACKS.find(r=>Math.hypot(pos.x-r.x,pos.z-r.z)<2.3);
/* przebieralnia */
const CATS=[['Koszulki',w=>w.slot=='top'&&!w.shirt&&w!==WEAR.hawaje&&w!==WEAR.marynarka],['Koszule',w=>w.slot=='top'&&(w.shirt||w===WEAR.hawaje||w===WEAR.marynarka)],['Spodnie',w=>w.slot=='legs'],['Kamizelki',w=>w.slot=='vest'],['Maski',w=>w.slot=='mask'],['Buty',w=>w.slot=='shoes'],['Akcesoria',w=>['bandana','hat','glasses','chain'].includes(w.slot)]];
let fit=null,fitR=null;
const fitEl=document.createElement('div');fitEl.style.cssText='position:fixed;inset:0;z-index:7;display:none;background:radial-gradient(circle at 35% 40%,#3b2c63,#0b1020 75%);color:#fff;font:600 15px Rubik,sans-serif;flex-wrap:wrap;overflow:auto';document.body.appendChild(fitEl);
fitEl.innerHTML='<div style="flex:1 1 320px;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:300px"><canvas style="width:min(100%,520px);height:min(70vh,620px);min-height:280px"></canvas><div>Yung Adisz i GottaStral · przeciągnij myszką, żeby obrócić</div></div><div style="flex:1 1 320px;padding:20px;box-sizing:border-box"><h2 style="margin:0 0 4px">👕 Wieszak</h2><div></div><p style="color:#ffd23f;min-height:36px"></p><div style="display:flex;flex-wrap:wrap;gap:6px"></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:12px 0;max-height:52vh;overflow:auto"></div><button style="padding:10px 18px;border:0;border-radius:8px;font:700 15px Rubik,sans-serif;cursor:pointer">Gotowe (Esc)</button></div>';
const[fitLeft,fitRight]=fitEl.children,fitCv=fitLeft.children[0],[,fitCash,fitSay,fitTabs,fitList,fitBtn]=fitRight.children;
let fitYaw=0,fitDrag=null;fitCv.onpointerdown=e=>{fitDrag=e.clientX;fitCv.setPointerCapture(e.pointerId)};fitCv.onpointerup=()=>fitDrag=null;fitCv.onpointermove=e=>{if(fitDrag!=null){fitYaw+=(e.clientX-fitDrag)*.012;fitDrag=e.clientX;fitShow()}};
function fitPose(){const me=man.clone(true);me.position.set(-.75,0,0);me.rotation.set(0,fitYaw,0);me.scale.setScalar(1);me.visible=true;
const b=me.children[man.children.indexOf(body)];b.visible=true;b.position.set(0,0,0);b.rotation.set(0,0,0);me.children[man.children.indexOf(fpLegs)].visible=false;
for(const{hip,knee}of legs){const c=b.children[body.children.indexOf(hip)];if(c){c.rotation.set(0,0,0);const k=c.children[hip.children.indexOf(knee)];if(k)k.rotation.set(0,0,0)}}
for(const{sh,el}of arms){const c=b.children[body.children.indexOf(sh)];if(c){c.rotation.set(0,0,sh.position.x*.15);const k=el&&c.children[sh.children.indexOf(el)];if(k)k.rotation.set(0,0,0)}}
const h=b.children[body.children.indexOf(head)];if(h){h.visible=true;h.rotation.set(0,0,0)}
const f=MS.fr.g.clone(true);f.position.set(.85,0,0);f.rotation.set(0,fitYaw,0);f.scale.setScalar(1);f.visible=true;
for(const l of[...MS.fr.legs,...MS.fr.arms]){const c=f.children[MS.fr.g.children.indexOf(l)];if(c)c.rotation.set(0,0,0)}
if(fit.gottBand)G2.bandana(f,2.47,0,.3);return[me,f]}
function fitShow(){if(!fit)return;if(!fitR){const r=new THREE.WebGLRenderer({canvas:fitCv,alpha:true,antialias:true}),scn=new THREE.Scene(),l=new THREE.DirectionalLight(0xffffff,.7),c=new THREE.PerspectiveCamera(34,1,.1,50);l.position.set(2,4,5);scn.add(new THREE.HemisphereLight(0xffffff,0x555a70,.95),l);c.position.set(0,1.9,7.2);c.lookAt(0,1.55,0);fitR={r,scn,c,g:new THREE.Group()};scn.add(fitR.g)}
const w=fitCv.clientWidth||400,h=fitCv.clientHeight||500,{r,scn,c,g}=fitR;r.setPixelRatio(Math.min(2,devicePixelRatio));r.setSize(w,h,false);c.aspect=w/h;c.fov=w/h<.8?44:34;c.updateProjectionMatrix();g.clear();g.add(...fitPose());r.render(scn,c)}
function fitPick(id){const w=WEAR[id],on=inv.on[w.slot]==id,own=inv.wear.includes(id);
if(fit.mission&&id=='bandana_f'){inv.on.mask=null;inv.on.bandana=id;fit.gottBand=true;dress();fit.picked=true;fitSay.textContent='Masz 2 fioletowe bandany (dla Ciebie i Gotta). Zapłać przy kasie obok.';fitFill();return}
if(!own){if(fit.ownedOnly)return;if(money<w.p){audio();sfx('bad');fitSay.textContent='Za mało pieniędzy.';return}money-=w.p;inv.wear.push(id);audio();sfx('click')}
if(on&&own&&!['top','legs','shoes'].includes(w.slot))inv.on[w.slot]=null;else inv.on[w.slot]=id;
if(w.slot=='mask'&&inv.on.mask)inv.on.bandana=null;if(w.slot=='bandana'&&inv.on.bandana)inv.on.mask=null;dress();save();fitFill()}
function fitFill(){fitCash.innerHTML='Konto: <b style="color:'+(money<0?'#ff6b6b':'#7dff9b')+'">'+(money<0?'-$'+-money:'$'+money)+'</b>';fitTabs.textContent='';fitList.textContent='';
const mk=(par,html,sel,fn)=>{const b=document.createElement('button');b.innerHTML=html;b.style.cssText='padding:9px 12px;border-radius:8px;cursor:pointer;color:#fff;font:600 14px Rubik,sans-serif;text-align:left;border:2px solid '+(sel?'#c76bff':'#ffffff22')+';background:'+(sel?'#7b2cff66':'#ffffff14');b.onclick=()=>{b.blur();fn()};par.appendChild(b)};
CATS.forEach(([n],i)=>mk(fitTabs,n,i==fit.cat,()=>{fit.cat=i;fitFill()}));
for(const id in WEAR){const w=WEAR[id],own=inv.wear.includes(id);if(!CATS[fit.cat][1](w)||(fit.ownedOnly&&!own))continue;const on=inv.on[w.slot]==id;
mk(fitList,'<span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:'+w.c+';border:1px solid #fff8;margin-right:6px"></span>'+w.n+'<br><small>'+(on?'✔ na sobie':own?'w szafie':'$'+w.p)+'</small>',on,()=>fitPick(id))}
fitShow()}
function openFit(o={}){fit={cat:o.mission?6:0,gottBand:!!MS.bandana,...o};fitYaw=0;paused=true;wheel(false);free();drag=trigger=false;for(const k in K)K[k]=false;fitEl.style.display='flex';fitSay.textContent=o.mission?'Wejdź w Akcesoria i wybierz fioletową bandanę.':'';fitFill()}
function closeFit(){if(!fit)return;const f=fit;fit=null;fitEl.style.display='none';paused=false;save();lock();if(f.done)f.done(!!f.picked)}
fitBtn.onclick=closeFit;
addEventListener('keydown',e=>{if(!fit)return;e.preventDefault();e.stopImmediatePropagation();if((e.code=='Escape'||e.code=='KeyF')&&!e.repeat)closeFit()},true);
function atCounter(){if(drive||(MS.st>=3.5&&MS.st<6))return null;const x=pos.x,z=pos.z;if((x>-656&&x<-648&&z>23&&z<28.5)||([-647,-633].some(k=>Math.abs(x-k)<2.6)&&z>18.5&&z<25))return MEGA;return SHOPS.find(S=>Math.abs(pos.x-S.x)<3.4&&Math.abs(pos.z-(S.z-S.s*1.1))<1.6)}
const tracers=[],tracerG=new THREE.BoxGeometry(.025,.025,1),tracerM=new THREE.MeshBasicMaterial({color:0xffe9a8,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});
/* ---------- trzymanie broni przez postać (ręce dopasowują się do chwytu) ---------- */
const rigs={},vrigs={},DOWN=new V3(0,-1,0);
let weapon='fist',trigger=false,reloadT=0,swingT=0,flashT=0,shotCd=0,recoil=0,bloom=0,shake=0,hitT=0,adsK=0,stance=0,stab=false;
const rigOf=id=>{if(!rigs[id]){rigs[id]=makeRig(id);body.add(rigs[id].g)}return rigs[id]};
const armed=()=>weapon!='fist'&&!job&&!drive&&useT<=0;
function ik(i,target,pole){const a=arms[i],S=a.sh.position,d=target.clone().sub(S),L=Math.max(.15,Math.min(.899,d.length()));d.normalize();
const al=Math.acos(L/.9),n=pole.clone().addScaledVector(d,-pole.dot(d)).normalize(),E=d.clone().multiplyScalar(.45*Math.cos(al)).addScaledVector(n,.45*Math.sin(al));
const u=E.clone().normalize(),f=d.clone().multiplyScalar(L).sub(E).normalize();a.sh.quaternion.setFromUnitVectors(DOWN,u);a.el.quaternion.setFromUnitVectors(DOWN,f.applyQuaternion(tq2.copy(a.sh.quaternion).invert()))}
function freeHands(){for(const k in rigs)rigs[k].g.visible=false;arms.forEach(a=>a.h.g.visible=true)}
function holdGun(dt){const on=armed();for(const k in rigs)rigs[k].g.visible=false;arms.forEach(a=>a.h.g.visible=true);
if(!on){stance=0;return}
const G=GUNS[weapon],rg=rigOf(weapon),up=!G.melee&&(drag||gunT>0||fp),two=!G.melee&&(up||G.two)&&reloadT<=0;
let y=0,p=0,yaw=0,pos_;
if(G.melee){const u=swingT>0?Math.sin((1-swingT/GUNS.noz.rate)*Math.PI):0;pos_=new V3(-.42+.22*u,1.7+.25*u,.45+.55*u);p=.55+.8*u;y=-.3*u}
else if(up){const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(-pitch-kick*.22,0,0,'YXZ'));pos_=new V3(G.two?.0:0,0,(G.two?.5:.86)-kick*.09).applyQuaternion(q).add(new V3(-.2,2.17,0));p=-pitch-kick*.22;y=G.two?-.65:-.12}
else if(G.two){pos_=new V3(-.3,1.7,.42);p=.38;yaw=.55;y=-.35}
else{const m=Math.min(1,amp/.6),run=Math.max(0,Math.min(1,(amp-.6)/.4)),sw=Math.sin(walk)*m,br=Math.sin(performance.now()/600)*.015*(1-m);pos_=new V3(-.6-.04*run,1.33+br+.16*run+Math.max(0,sw)*(.08+.2*run)-Math.abs(Math.cos(walk))*.04*m,.2+sw*(.22+.3*run));p=1.1-.25*run-sw*(.25+.45*run)}
if(reloadT>0){const u=Math.sin(Math.min(1,1-reloadT/G.reload)*Math.PI);p+=.55*u;pos_.y+=.06*u}
stance+=(y-stance)*Math.min(1,dt*14);body.rotation.y=stance+(G.melee||up?0:body.rotation.y*.4);head.rotation.y=-body.rotation.y;body.updateMatrix();
const inv_=body.quaternion.clone().invert(),sc_=1.7;rg.g.visible=true;rg.g.scale.setScalar(sc_);
rg.g.position.copy(pos_).sub(body.position).applyQuaternion(inv_);rg.g.quaternion.copy(inv_).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(p,yaw,0,'YXZ')));
const wr=rg.wr.clone().multiplyScalar(sc_).applyQuaternion(rg.g.quaternion).add(rg.g.position);ik(0,wr,new V3(-.7,-1,-.2));arms[0].h.g.visible=false;
rg.left.visible=two;if(two){const wl=rg.wl.clone().multiplyScalar(sc_).applyQuaternion(rg.g.quaternion).add(rg.g.position);ik(1,wl,new V3(.8,-1,0));arms[1].h.g.visible=false}
if(magPose(rg,G))ik(1,rg.mag.position.clone().multiplyScalar(sc_).applyQuaternion(rg.g.quaternion).add(rg.g.position),new V3(.8,-1,0));
rg.flash.visible=flashT>0}
function magPose(rg,G){const m=rg.mag;if(!G||G.melee)return false;const on=reloadT>0,shell=rg.id=='strzelba',u=on?1-reloadT/G.reload:0;m.position.copy(rg.home);
if(on){const k=shell?(u*4)%1:u<.4?u/.4:u<.55?1:Math.max(0,(.9-u)/.35);m.position.y-=(shell?1-k:k)*.28;m.visible=shell||u<.4||u>.55}else m.visible=!shell;return on}
/* widok z pierwszej osoby: broń w dłoniach przed kamerą */
const vmGun=new THREE.Group();vm.add(vmGun);
const vFore=[0,1].map(()=>{const g=new THREE.Group();const a=new THREE.Mesh(new THREE.CylinderGeometry(.04,.058,1,14),skin),s=new THREE.Mesh(new THREE.CylinderGeometry(.075,.105,1,14),shirt);g.add(a,s);vmGun.add(g);return{g,a,s}});
function limb(m,a,b){const d=b.clone().sub(a),l=d.length();m.position.copy(a).addScaledVector(d,.5);m.scale.y=l;m.quaternion.setFromUnitVectors(UP,d.normalize())}
function viewGun(){const on=weapon!='fist';vmGun.visible=on;for(const k in vrigs)vrigs[k].g.visible=false;if(!on)return;
const G=GUNS[weapon];let rg=vrigs[weapon];if(!rg){rg=vrigs[weapon]=makeRig(weapon);vmGun.add(rg.g)}rg.g.visible=true;
const sc_=1.15,t=performance.now()/1000,bob=(1-adsK*.85),a=G.melee?0:adsK;
const p=new V3(.25,-.25,-.78).lerp(new V3(0,-rg.sight*sc_-.004,-.66),a);
p.x+=Math.cos(walk*.5)*amp*.018*bob;p.y+=Math.sin(walk)*amp*.014*bob+Math.sin(t*2)*.004*bob;p.z+=kick*.09;p.y+=kick*.012;
let rx=kick*(G.two?.12:.22),ry=0,rz=0;
if(reloadT>0){const u=Math.sin(Math.min(1,1-reloadT/G.reload)*Math.PI);p.y-=.13*u;rz=.7*u;rx+=.35*u}
if(G.melee){const u=swingT>0?Math.sin((1-swingT/G.rate)*Math.PI):0;p.set(.27-.25*u,-.25+.06*u,-.55-.28*u);rx=-.45-.8*u;rz=.25+.5*u}
rg.g.position.copy(p);rg.g.scale.setScalar(sc_);rg.g.rotation.set(rx,Math.PI+ry,rz,'YXZ');if(G.melee)rg.g.rotation.set(rx,Math.PI,rz,'XYZ');
const two=!G.melee;rg.left.visible=two;if(magPose(rg,G))rg.left.position.copy(rg.mag.position).sub(rg.wl);else rg.left.position.set(0,0,0);rg.flash.visible=flashT>0;
[rg.wr,rg.wl].forEach((w,i)=>{const f=vFore[i];f.g.visible=i==0||two||(reloadT>0&&!G.melee);const from=w.clone().add(i?rg.left.position:tmpV.set(0,0,0)).multiplyScalar(sc_).applyQuaternion(rg.g.quaternion).add(rg.g.position);
if(i==1&&reloadT>0)from.set(p.x-.08,p.y-.16+Math.sin(reloadT*9)*.05,p.z+.08);const elbow=new V3(i?-.36:.42,-.62,-.12),mid=from.clone().lerp(elbow,.5);limb(f.a,from,mid);limb(f.s,mid,elbow.clone().lerp(from,-.25))})}
/* ---------- dźwięki strzałów ---------- */
let gunBus=null,verb=null,distC=null;
function bus(){if(gunBus)return;gunBus=AC.createGain();gunBus.gain.value=.9;const comp=AC.createDynamicsCompressor();comp.threshold.value=-12;comp.ratio.value=6;gunBus.connect(comp);comp.connect(master);
verb=AC.createConvolver();const n=AC.sampleRate*1.4|0,buf=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}verb.buffer=buf;const vg=AC.createGain();vg.gain.value=.35;verb.connect(vg);vg.connect(comp);
distC=new Float32Array(512);for(let i=0;i<512;i++){const x=i/255.5-1;distC[i]=Math.tanh(x*3.5)}}
function burst(t,len,f0,f1,v,type='lowpass',echo=0){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),w=AC.createWaveShaper();s.buffer=noiseBuf;s.loop=true;f.type=type;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+len);w.curve=distC;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(f);f.connect(w);w.connect(g);g.connect(gunBus);if(echo){const e=AC.createGain();e.gain.value=echo;g.connect(e);e.connect(verb)}s.start(t,Math.random()*.6);s.stop(t+len+.05)}
const SND={};{const off=new OfflineAudioContext(1,1,44100);for(const[k,v]of Object.entries(SND_B64))off.decodeAudioData(Uint8Array.from(atob(v),c=>c.charCodeAt(0)).buffer,b=>SND[k]=b,()=>{})}
function smp(k){if(!SND[k])return false;const q=AC.createBufferSource();q.buffer=SND[k];q.connect(gunBus);q.start();return true}
function snd(k,r=1){if(!AC||!SND[k])return false;bus();const q=AC.createBufferSource();q.buffer=SND[k];q.playbackRate.value=r;q.connect(gunBus);q.start();return true}
function gunSound(id){if(!AC)return;bus();if(id=='pistolet'&&smp('shot'))return;const t=AC.currentTime,[pw,len,br]=GUNS[id].snd,j=R(.93,1.07);
burst(t,.028,9000,3500,.9*pw,'highpass');burst(t,len*j,br*1.6*j,220,.85*pw,'lowpass',.8);burst(t+.008,len*1.7,900*j,90,.5*pw,'lowpass',.5);
tone(190*j,t,len*.8,'sine',.9*pw,gunBus,38);tone(95*j,t,len*1.3,'triangle',.45*pw,gunBus,30);
tone(2600,t+.05,.025,'square',.04,gunBus,1200);
if(id=='strzelba'){click_(t+.36,700);click_(t+.52,1100)}else if(id!='smg'&&id!='karabin'||Math.random()<.5){tone(R(5200,6800),t+R(.35,.55),.09,'triangle',.045,gunBus);tone(R(3900,4600),t+R(.55,.7),.07,'triangle',.03,gunBus)}}
function click_(t,f){noise(t,.04,f,.28,gunBus);tone(f*.6,t,.045,'square',.09,gunBus,f*.3)}
function boomSound(dist){if(!AC)return;bus();const t=AC.currentTime,v=Math.max(.15,1-dist/160);burst(t,.12,8000,2000,1.2*v,'lowpass',.6);burst(t,1.6,1800,60,1.3*v,'lowpass',1);burst(t+.12,2.2,500,40,.9*v,'lowpass',.6);tone(80,t,1.1,'sine',1.3*v,gunBus,24);for(let i=0;i<16;i++)noise(t+R(.15,1.8),.04,R(1500,5000),.2*v,gunBus)}
/* ---------- cząstki, ślady i światła ---------- */
const parts=[],holes=[],ballG=new THREE.SphereGeometry(1,8,6),holeG=new THREE.CircleGeometry(.07,8),holeM=new THREE.MeshBasicMaterial({color:0x0c0c0e,side:THREE.DoubleSide}),brassG=new THREE.CylinderGeometry(.025,.025,.09,6),brassM=new THREE.MeshPhongMaterial({color:0xe0b84a,shininess:80}),burntM=new THREE.MeshLambertMaterial({color:0x1d1a19,side:THREE.DoubleSide});
const mLight=new THREE.PointLight(0xffc060,0,14),xLight=new THREE.PointLight(0xff7a20,0,45);sc.add(mLight,xLight);
function puffFx(p,color,size,life,vx,vy,vz,glow){if(parts.length>260)return;const m=new THREE.Mesh(ballG,new THREE.MeshBasicMaterial({color,transparent:true,opacity:glow?1:.55,depthWrite:false,blending:glow?THREE.AdditiveBlending:THREE.NormalBlending}));m.position.copy(p);m.scale.setScalar(size);sc.add(m);parts.push({m,t:0,life,size,vx,vy,vz,glow,o:glow?1:.55})}
function partsTick(dt){for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.t+=dt;const u=q.t/q.life;if(u>=1){sc.remove(q.m);q.m.material.dispose();parts.splice(i,1);continue}q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;const d=Math.pow(.25,dt);q.vx*=d;q.vz*=d;q.vy=q.vy*d+dt*1.4;q.m.scale.setScalar(q.size*(1+u*(q.glow?1.3:2.4)));q.m.material.opacity=q.o*(1-u)}
xLight.intensity=Math.max(0,xLight.intensity-dt*7);mLight.intensity=flashT>0?2.6:0}
function hole(par,p,n){const m=new THREE.Mesh(holeG,holeM);m.position.copy(p).addScaledVector(n,.03);m.scale.setScalar(R(.7,1.3));m.lookAt(m.position.clone().add(n));par.add(m);return m}
