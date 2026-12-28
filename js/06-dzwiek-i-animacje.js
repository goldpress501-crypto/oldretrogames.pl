const Ph=(c,sh=10)=>new THREE.MeshPhongMaterial({color:c,shininess:sh,specular:0x151515});
const shirtTex=new THREE.CanvasTexture(sc2);shirtTex.wrapS=shirtTex.wrapT=THREE.RepeatWrapping;shirtTex.repeat.set(3,1.4);
const shirt=new THREE.MeshPhongMaterial({map:shirtTex,shininess:6,specular:0x111111}),skin=Ph(0xeebb9a,14),jeans=Ph(0x31528c,6),hair=Ph(0x5b3c25,35),shoe=Ph(0xf4f4f4,30),lip=Ph(0xb0565a,25),eyeW=Ph(0xffffff,60),iris=Ph(0x4a7a5a,80),red=Ph(0xff4f87,30),collar=Ph(0xc42a5e,8),leather=Ph(0x2a1c14,30),gold=Ph(0xe0b84a,90);
function part(par,r,x,y,z,m,sx=1,sy=1,sz=1){const o=new THREE.Mesh(new THREE.SphereGeometry(r,22,16),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;par.add(o);return o}
function tube(par,a,b,len,m,y){const o=new THREE.Mesh(new THREE.CylinderGeometry(a,b,len,20),m);o.position.y=y;o.castShadow=true;par.add(o);return o}
/* gładka bryła obrotowa z profilu [promień, wysokość] */
function lathe(par,pts,m,sx=1,sz=1){const o=new THREE.Mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),28),m);o.scale.set(sx,1,sz);o.castShadow=true;par.add(o);return o}
/* but: podeszwa, cholewka, nosek i pasek */
function sneaker(par,y){part(par,.14,0,y-.055,.09,shoe,1.05,.3,1.75);part(par,.13,0,y,.04,red,1,.68,1.3);part(par,.11,0,y-.015,.21,shoe,1.05,.6,1.1);part(par,.09,0,y+.045,.11,shoe,1,.3,1.2)}
const nail=Ph(0xf2bfae,60);
/* jeden człon palca: lekko przewężony w środku, z miękkim stawem */
function bone(par,r0,r1,len){lathe(par,[[r1*.97,-len],[r1*.93,-len*.72],[(r0+r1)*.47,-len*.45],[r0*.99,-len*.14],[r0*.97,0]],skin);part(par,r0*.99,0,0,0,skin);part(par,r1*.97,0,-len,0,skin)}
function makeHand(side){const g=new THREE.Group(),J=[];
/* śródręcze, kłęby kciuka i małego palca, kostki */
lathe(g,[[0,-.16],[.05,-.156],[.076,-.13],[.078,-.09],[.065,-.042],[.047,0],[.04,.025],[0,.03]],skin,1,.42);
part(g,.034,side*.038,-.07,.012,skin,.9,1.6,.7).rotation.z=side*.35;part(g,.028,-side*.045,-.075,.01,skin,.85,1.9,.7);part(g,.04,0,-.12,.004,skin,1.55,.8,.55);
[[.052,.058,.04,.031,.0205],[.0175,.064,.046,.033,.021],[-.018,.06,.043,.032,.0205],[-.051,.048,.035,.028,.018]].forEach(([x,l1,l2,l3,r],i)=>{
part(g,r*.8,side*x,-.14,-.014,skin,1,1.2,.8);
const a=new THREE.Group();a.position.set(side*x,-.148+(i==3?.012:0),0);a.rotation.z=side*x*.22;g.add(a);bone(a,r,r*.93,l1);
const b=new THREE.Group();b.position.y=-l1;a.add(b);bone(b,r*.93,r*.84,l2);
const c=new THREE.Group();c.position.y=-l2;b.add(c);bone(c,r*.84,r*.72,l3);part(c,r*.55,0,-l3*.7,-r*.5,nail,1,1.5,.4);
J.push([a,.95],[b,1.1],[c,.75])});
const th=new THREE.Group();th.position.set(side*.052,-.042,.016);g.add(th);bone(th,.028,.0225,.066);
const tip=new THREE.Group();tip.position.y=-.066;th.add(tip);bone(tip,.0225,.018,.042);part(tip,.012,side*.012,-.03,-.008,nail,.6,1.4,1);
return{g,curl(c){J.forEach(([j,k])=>j.rotation.x=-c*k);th.rotation.set(-c*.6,0,side*(.55-c*.45));tip.rotation.set(-c*.45,0,-side*c*.4)}}}
function joint(par,x,y){const g=new THREE.Group();g.position.set(x,y,0);par.add(g);return g}
/* tułów, pasek, kołnierz i szyja */
lathe(body,[[.29,1.2],[.29,1.34],[.315,1.52],[.38,1.72],[.445,1.9],[.46,2.02],[.43,2.11],[.33,2.19],[.2,2.25],[.11,2.28]],shirt,1.18,.62);
for(const s of[-1,1]){part(body,.17,s*.17,1.93,.14,shirt,1.15,.78,.72);part(body,.14,s*.16,2.17,-.03,shirt,1.5,.55,.9)}
lathe(body,[[.01,1.02],[.25,1.06],[.31,1.14],[.305,1.24]],jeans,1.1,.66);
tube(body,.318,.318,.09,leather,1.22).scale.set(1.1,1,.67);box(.13,.085,.04,gold,0,1.22,.215,body);
tube(body,.115,.135,.24,skin,2.29);
for(const s of[-1,1]){const c=part(body,.085,s*.095,2.215,.13,collar,1.15,.22,.7);c.rotation.set(.55,s*.4,s*-.45)}
for(let i=0;i<4;i++)part(body,.022,0,2.02-i*.18,.29-i*.022,shoe,1,1,.5);
/* głowa */
const head=joint(body,0,2.62);
part(head,.3,0,.02,0,skin,.96,1.08,.98);part(head,.22,0,-.105,.045,skin,1.04,.84,1);
for(const s of[-1,1]){
part(head,.062,s*.108,.045,.258,eyeW,1.15,.72,.55);part(head,.031,s*.106,.043,.288,iris,1,1,.45);part(head,.016,s*.105,.043,.3,black,1,1,.4);part(head,.006,s*.095,.055,.308,eyeW);
part(head,.066,s*.108,.082,.245,skin,1.18,.2,.7);
const brow=part(head,.05,s*.115,.125,.268,hair,1.55,.26,.5);brow.rotation.z=s*-.1;
part(head,.072,s*.29,0,-.01,skin,.5,1.1,.85);part(head,.035,s*.312,0,.005,lip,.35,1.1,.8);}
part(head,.024,0,.012,.29,skin,.85,2.4,.9);part(head,.034,0,-.047,.3,skin,1,.8,.95);
for(const s of[-1,1]){part(head,.023,s*.033,-.053,.286,skin);part(head,.009,s*.02,-.07,.305,black,1,.6,.6);
const u=part(head,.04,s*.031,-.108,.284,lip,1.1,.3,.5);u.rotation.z=s*-.16;
part(head,.062,s*.108,.07,.258,skin,1.05,.24,.62);part(head,.05,s*.108,.066,.284,black,1.05,.09,.3).rotation.z=s*-.08;}
part(head,.052,0,-.138,.272,lip,1.3,.3,.55);part(head,.09,0,-.2,.17,skin,1.25,.75,1);
/* fryzura: czapa włosów, boki i zaczesana grzywka */
const hair0=head.children.length;const hairCap=new THREE.Mesh(new THREE.SphereGeometry(.325,28,18,0,Math.PI*2,0,Math.PI*.5),hair);hairCap.position.set(0,.085,-.025);hairCap.rotation.x=-.42;hairCap.scale.set(1.02,1.08,1.04);hairCap.castShadow=true;head.add(hairCap);
part(head,.27,0,.03,-.085,hair,1.08,1.02,.92);
const q=part(head,.19,.03,.3,.11,hair,1.32,.52,1.05);q.rotation.set(-.3,0,-.12);part(head,.13,-.11,.29,.14,hair,1.15,.55,1.1).rotation.set(-.3,0,.25);
for(const s of[-1,1])part(head,.05,s*.275,.075,.07,hair,.55,1.7,1);
for(let i=0;i<9;i++){const t=(i-4)/4;part(head,.06,t*.2+.02,.31-t*t*.1,.15-Math.abs(t)*.04,hair,.75,.6,2.1).rotation.set(-.25,t*.3-.35,-t*.55)}
for(let i=0;i<7;i++){const t=(i-3)/3;part(head,.075,t*.21,.1-t*t*.04,-.26+t*t*.08,hair,.7,1.9,.6).rotation.set(.3,0,t*.3)}
const legs=[-.19,.19].map(x=>{const s=Math.sign(x),hip=joint(body,x,1.15);part(hip,.168,0,0,0,jeans);part(hip,.16,0,-.01,-.09,jeans,1,.95,1);
lathe(hip,[[.108,-.57],[.112,-.48],[.14,-.34],[.168,-.16],[.172,-.04],[.15,.04]],jeans,1,1.04);
const knee=joint(hip,0,-.56);part(knee,.112,0,0,0,jeans);
lathe(knee,[[.09,-.47],[.093,-.4],[.102,-.3],[.125,-.17],[.122,-.08],[.11,.01]],jeans);part(knee,.098,0,-.15,-.038,jeans,1,1.5,1);tube(knee,.108,.11,.07,jeans,-.45);sneaker(knee,-.5);return{hip,knee}});
const arms=[-.53,.53].map(x=>{const s=Math.sign(x),sh=joint(body,x,2.02);sh.rotation.z=x*.15;part(sh,.14,-s*.02,-.02,0,shirt,1.02,1.15,1);tube(sh,.132,.116,.2,shirt,-.1);tube(sh,.119,.119,.026,shirt,-.2);
lathe(sh,[[.084,-.46],[.092,-.4],[.104,-.3],[.106,-.2],[.1,-.1]],skin);part(sh,.085,0,-.29,.033,skin,.95,1.55,1);part(sh,.078,0,-.24,-.038,skin,.95,1.8,1);
const el=joint(sh,0,-.45);part(el,.083,0,0,0,skin);lathe(el,[[.047,-.455],[.05,-.4],[.064,-.3],[.09,-.17],[.099,-.09],[.086,0]],skin,1,.93);part(el,.064,s*.022,-.12,0,skin,1,1.7,1.05);part(el,.05,-s*.025,-.14,.026,skin,1,1.8,1);
if(x>0){tube(el,.066,.063,.055,leather,-.37);part(el,.04,.064,-.37,0,gold,.4,1,1)}
const h=makeHand(x<0?1:-1);h.g.position.y=-.45;el.add(h.g);h.curl(.45);return{sh,el,h,c:.45}});
/* nogi do 1. osoby: skośne, od bioder za kamerą do butów przed nią, więc nic nie widać uciętego */
const fpLegs=new THREE.Group();man.add(fpLegs);const up3=new THREE.Vector3(0,1,0);
const fpL=[-.2,.2].map(x=>{const leg=new THREE.Mesh(new THREE.CylinderGeometry(.19,.11,1,14),jeans);fpLegs.add(leg);const foot=new THREE.Group();fpLegs.add(foot);
sneaker(foot,0);part(foot,.112,0,.07,-.02,jeans);return{x,leg,foot}});
function viewLegs(){fpL.forEach((l,i)=>{const p=walk+i*Math.PI,a=Math.max(amp,Math.abs(turn)*.4),f=l.foot.position;const rb=Math.max(0,Math.min(1,(amp-.6)/.4)),air=jy>0?1-Math.min(1,Math.abs(vy)/9):0;f.set(l.x,.12+Math.pow(Math.max(0,Math.cos(p)),1.3)*a*(.2+.2*rb)+air*(i?.45:.25),.3+Math.sin(p)*a*(.4+.18*rb)+air*(i?.22:.05));
const d=new THREE.Vector3(l.x*.9,1.15,-.75).sub(f).sub(up3.clone().multiplyScalar(.07));l.leg.scale.y=d.length();l.leg.position.copy(f).addScaledVector(d,.5);l.leg.position.y+=.07;l.leg.quaternion.setFromUnitVectors(up3,d.normalize())})}
const vm=new THREE.Group();cam.add(vm);sc.add(cam);
const vArms=[-1,1].map(sd=>{const g=new THREE.Group();vm.add(g);const arm=(a,b,len,m,z)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(a,b,len,14),m);o.rotation.x=-Math.PI/2;o.position.z=z;g.add(o)};const fa=lathe(g,[[0,-.31],[.096,-.31],[.115,-.2],[.108,-.09],[.082,.07],[.06,.21],[.053,.28],[.057,.33],[0,.34]],skin,1,.82);fa.scale.set(1.42,1,1.2);fa.rotation.x=-Math.PI/2;fa.position.z=.42;part(g,.085,-sd*.04,.015,.55,skin,1,.9,2.3);part(g,.072,sd*.04,-.014,.5,skin,1,.9,2.4);arm(.148,.175,.8,shirt,1.05);arm(.155,.155,.05,shirt,.68);part(g,.142,0,0,.7,shirt);
const h=makeHand(-sd);h.g.rotation.set(Math.PI/2+.45,-sd*.6,0);h.g.scale.set(1.85,1.65,1.95);h.g.position.z=.08;g.add(h.g);return{g,h,sd,c:.3}});
function viewArms(){const t=performance.now()/1000,u=punch>0?1-punch/.42:0,hit=u<.2?0:u<.45?(u-.2)/.25:u<.6?1:u>0?1-(u-.6)/.4:0,up=drag||guard>.2;
viewGun();if(weapon!='fist'){vArms.forEach(a=>a.g.visible=false);return}
vArms.forEach((a,i)=>{a.g.visible=true;const k=i==hand?hit:0,p=walk+i*Math.PI,rb=Math.max(0,Math.min(1,(amp-.6)/.4)),mv=Math.min(1,amp/.6),free_=up?.35:1,
sw=Math.sin(p)*mv*free_*(1-k),lift=Math.abs(Math.cos(walk))*mv*(.018+.03*rb),air=jy>0?Math.max(-.6,Math.min(1,vy/9)):0,dip=land>0?Math.sin(Math.PI*(1-land/.3))*.14:crouch>0?(1-crouch/.14)*.1:0;
a.c+=((up?1.5:.22+rb*.9)-a.c)*.25;a.h.curl(a.c);
a.g.position.set(a.sd*((up?.34:.48)-.26*k-.07*rb*free_),(up?-.33:-.5)+lift+sw*(.02+.07*rb)+Math.sin(t*2)*.008*(1-mv)+.14*k+(jy>0?.09+.07*air:0)-dip,-(up?.85:.8)-.55*k+sw*(.05+.16*rb));
a.g.rotation.set((up?.22:.3)+sw*(.06+.2*rb)+air*.22-dip*.6,a.sd*(.2-.05*k+.1*rb*free_),a.sd*sw*.05)})}
let speed=0,turn=0,lean=0,face=0,fp=false,pitch=0,amp=0,orbit=0,drag=false,jy=0,vy=0,crouch=0,land=0,punch=0,hand=0,guard=0;
const ease=x=>x*x*(3-2*x),P={};
function animate(moving,run,dt){amp+=((moving?(run?1:.6):0)-amp)*Math.min(1,dt*10);const t=performance.now()/1000;
/* docelowa poza: [biodro, kolano, bark x, bark z, łokieć] dla obu stron */
const rb=Math.max(0,Math.min(1,(amp-.6)/.4)),mv=Math.min(1,amp/.6),mixr=(a,b)=>a+(b-a)*rb;
const L=[0,1].map(i=>{const p=walk+i*Math.PI,sn=Math.sin(p),sw=Math.max(0,-Math.cos(p-.35*rb)),d=Math.atan2(Math.sin(p+.8),Math.cos(p+.8)),load=Math.exp(-d*d/.18);
return[(sn*mixr(.48,.88)-mixr(.04,.22))*mv,.05+(mixr(Math.pow(sw,1.4)*1.15,.28+sw*1.75)+load*mixr(.22,.3))*mv,-sn*mixr(.38,.95)*mv,(i?1:-1)*(.1+.04*rb),-.15-mv*mixr(.2+Math.max(0,sn)*.35,1.4+sn*.3)]});
let y=(mixr(Math.cos(2*walk)*.04,-Math.cos(2*walk)*.085)+.03)*mv+Math.sin(t*2)*.012*(1-mv),rx=mv*mixr(.06,.27),ry=Math.sin(walk)*mv*mixr(.09,.15);
guard=Math.max(0,guard-dt);
if(inBasket())guard=0;if(weapon=='fist'&&(drag||fp)&&!inBasket())guard=Math.max(guard,.15);if(weapon=='fist'&&guard>0&&jy==0){L.forEach((a,i)=>{a[2]=-.65;a[3]=(i?-1:1)*.12;a[4]=-2.25;if(!moving){a[0]=i?.22:-.38;a[1]=.42}});if(!moving)y-=.09;rx+=.08}
land=Math.max(0,land-dt);
const lu=1-land/.3,q=crouch>0?ease(1-crouch/.14):land>0?(lu<.3?ease(lu/.3):1-ease((lu-.3)/.7)):0;
if(q>0){y-=q*.34;rx+=q*.4;L.forEach(a=>{a[0]=-.85*q;a[1]=1.6*q;a[2]=crouch>0?.9*q:-.5*q;a[4]=-.3})}
if(jy>0){const up=Math.max(0,vy/9),down=Math.max(0,-vy/9),top=1-Math.min(1,Math.abs(vy)/9);y=0;rx=.1*up+.2*down;ry=0;
const fall=ease(down);
L.forEach((a,i)=>{a[0]=(i?-1.05:-.3)*top+(i?-.35:.18)*up+(i?-.45:-.2)*fall;a[1]=(i?1.55:1.05)*top+(i?.5:.12)*up+(i?.45:.25)*fall;a[2]=(i?-1.15:-.7)*up-(i?.35:.8)*top-.25*fall;a[3]=(i?1:-1)*(.2+.4*top+.6*fall);a[4]=-.5-.6*top-.2*fall})}
if(punch>0){punch-=dt;const u=1-Math.max(0,punch)/.42;if(u>=.4&&!punchDone){punchDone=true;punchHit()}
/* zamach, szybki wyprost, powrót do gardy */
const w=u<.2?ease(u/.2):u<.4?1-ease((u-.2)/.2):0,h=u<.2?0:u<.45?ease((u-.2)/.25):u<.6?1:1-ease((u-.6)/.4),a=L[hand],power=hand?1:.7;
a[2]=-.65-.9*h+.3*w;a[3]=(hand?-1:1)*(.12+.12*h);a[4]=-2.25+2.2*h;
ry=(hand?-1:1)*power*(.65*h-.25*w);rx+=.16*h;y-=.05*h;if(!moving){L[1-hand][0]=-.38-.15*h;L[hand][1]=.42+.2*h}}
if(useT>0){const a=L[0];a[2]=-.75;a[3]=.3;a[4]=-2.25}
const ta=jy==0&&crouch==0?Math.abs(turn)*(1-amp):0;
/* obrót w miejscu: przestępowanie z nogi na nogę, biodra i ręce idą za ruchem */
L.forEach((a,i)=>{const lift=Math.max(0,Math.sin(walk+i*Math.PI))*ta;a[0]-=lift*.5;a[1]+=lift*1.05;a[3]+=(i?1:-1)*.14*ta});y-=.03*ta;ry+=turn*.16;
/* dłonie: luźne przy chodzeniu, zaciśnięte w gardzie i przy ciosie */
arms.forEach((a,i)=>{a.c+=((guard>0||useT>0?1.5:.45+amp*.25)-a.c)*Math.min(1,dt*14);a.h.curl(a.c)});
const k=Math.min(1,dt*(punch>0?35:18)),mix=(n,v)=>P[n]=(P[n]||0)+(v-(P[n]||0))*k;
arms.forEach(a=>{a.sh.rotation.y=0;a.el.rotation.y=0;a.el.rotation.z=0});L.forEach((a,i)=>{const l=legs[i],r=arms[i];l.hip.rotation.x=mix('h'+i,a[0]);l.knee.rotation.x=mix('k'+i,a[1]);r.sh.rotation.x=mix('s'+i,a[2]);r.sh.rotation.z=mix('z'+i,a[3]);r.el.rotation.x=mix('e'+i,a[4])});
body.position.y=mix('y',y);body.rotation.x=mix('rx',rx);body.rotation.y=mix('ry',ry);head.rotation.y=-body.rotation.y*.8+turn*.55+Math.sin(t*.6)*.2*(1-amp)*(guard?0:1);holdGun(dt)}
let heading=0,drive=null,pos=new THREE.Vector3(0,0,4),dir=0,walk=0;
/* ---------- dźwięk i radio (muzyka generowana w przeglądarce) ---------- */
let AC=null,master,radioOut,noiseBuf;
function audio(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();master=AC.createGain();master.connect(AC.destination);radioOut=AC.createGain();radioOut.gain.value=0;radioOut.connect(master);
noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(AC.state=='suspended')AC.resume();master.gain.value=+$('vol').value/100*.6;hornLoad()}
function tone(f,t,len,type='sine',v=.2,out=master,to){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g);g.connect(out);o.start(t);o.stop(t+len+.02)}
function noise(t,len,hp,v,out=master){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random()*.4,len)}
function sfx(k){if(!AC)return;const t=AC.currentTime;
if(k=='glass'){noise(t,.45,2500,.7);for(let i=0;i<9;i++)tone(R(2200,6000),t+R(0,.3),.12,'triangle',.12)}
if(k=='door'){noise(t,.09,200,.35);tone(130,t,.16,'sine',.6,master,50)}
if(k=='click'){tone(1500,t,.05,'square',.15);tone(900,t+.05,.05,'square',.12)}
if(k=='bad'){tone(160,t,.2,'sawtooth',.2,master,90)}
if(k=='engine'){for(let i=0;i<7;i++)noise(t+i*.09,.06,100,.3);tone(45,t+.6,1,'sawtooth',.25,master,110)}
if(k=='crash'){noise(t,.25,300,.55);noise(t+.04,.3,3000,.3);tone(90,t,.25,'sawtooth',.35,master,35)}
if(k=='punch'){noise(t,.1,600,.4);tone(180,t,.1,'sine',.4,master,70)}}
const STATIONS=[{n:'ROCK FM',f:'91.3',g:'rock',bpm:132,ch:[[52,59,64],[55,62,67],[57,64,69],[50,57,62]],kick:[0,6,8,10],snare:[4,12],hat:2,bass:[0,2,4,6,8,10,12,14],w:'sawtooth',mel:[0,3,6,11],pow:1},
{n:'PHONK 666',f:'95.5',g:'phonk',bpm:128,ch:[[49,52,56],[49,52,56],[45,49,52],[47,50,54]],kick:[0,3,6,10],snare:[4,12],hat:1,bass:[0,3,6,10,13],w:'sawtooth',mel:[],cow:[0,3,6,8,11,14]},
{n:'CHILL FALA',f:'101.2',g:'chill',bpm:72,ch:[[50,53,57,60],[55,59,62,65],[48,52,55,59],[57,60,64,67]],kick:[0,10],snare:[12],hat:4,bass:[0,8],w:'sine',mel:[2,9,14]},
{n:'HIPHOP 104',f:'104.4',g:'hip-hop',bpm:90,ch:[[57,60,64,67],[50,53,57,60],[53,57,60,64],[52,55,59,62]],kick:[0,3,8,11],snare:[4,12],hat:2,bass:[0,3,8,11,14],w:'triangle',mel:[2,7,10]},
{n:'RAP CITY',f:'107.9',g:'rap',bpm:142,ch:[[48,51,55],[44,48,51],[46,50,53],[43,46,50]],kick:[0,7,10],snare:[8],hat:1,bass:[0,7,10],w:'sine',mel:[0,6,12],roll:1}],
/* piosenki w radiu: numer stacji -> lista */
SONGS={0:[new Audio('a/s51.mp3')],3:[new Audio('a/s52.mp3'),new Audio('a/s53.mp3')],1:[new Audio('a/s54.mp3')],2:[new Audio('a/s55.mp3')],4:[new Audio('a/s56.mp3'),new Audio('a/s57.mp3')]},SONGNR={0:0,1:0,2:0,3:0,4:0};
let station=-1,rNext=0,rStep=0,banner=0;
const hz=m=>440*Math.pow(2,(m-69)/12);
const TITLES={0:['Yung Adisz - Rekin biznesu'],3:['Yung Adisz - Kim ty kurwo jesteś','Yung Adisz - Kurwo'],1:['Yung Adisz - Klony'],2:['Yung Adisz - Za mało'],4:['Oszukaj przeznaczenie','Kraina Lodu']},songTitle=()=>TITLES[station]?TITLES[station][SONGNR[station]]:'';let shownSong='';
function drawScreen(){const x=rc.getContext('2d'),st=STATIONS[station],t=songTitle();x.setTransform(2,0,0,2,0,0);
x.fillStyle='#2b2f38';x.fillRect(0,0,256,128);x.fillStyle=st?'#06231c':'#101512';x.fillRect(6,6,244,92);x.textAlign='left';
x.fillStyle=st?'#7dffc4':'#3d5a4c';x.font='bold 11px monospace';x.fillText('FM STEREO',12,19);x.textAlign='right';x.fillText(st?st.n+'  '+st.f+' MHz':'OFF',244,19,160);x.textAlign='center';
x.fillStyle='#ffd23f';x.font='bold 11px sans-serif';x.fillText(st?'TERAZ GRA':'',128,35);
x.fillStyle='#fff';x.font='bold 21px sans-serif';x.fillText(st?(t||'Muzyka '+st.g):'Radio wyłączone',128,59,232);
x.strokeStyle='#4f8f78';x.lineWidth=1;for(let k=0;k<=40;k++){x.beginPath();x.moveTo(14+k*5.7,90);x.lineTo(14+k*5.7,k%5?84:78);x.stroke()}
if(st){x.fillStyle='#ff3b30';x.fillRect(14+Math.max(0,Math.min(1,(parseFloat(st.f)-87.5)/20.5))*228,70,3,24)}
for(let k=0;k<6;k++){x.fillStyle=k==station?'#ff4f87':'#8d929c';x.fillRect(8+k*41,103,35,19);x.fillStyle='#14161c';x.font='bold 12px sans-serif';x.fillText(k+1,25+k*41,117)}rtex.needsUpdate=true}
function tune(i){audio();station=STATIONS[i]?i:-1;banner=2;rStep=0;rNext=0;drawScreen();if(AC)sfx('click')}
drawScreen();
let songAn=null,synthAn=null;const eq=document.createElement('canvas');eq.width=520;eq.height=70;eq.style.cssText='position:fixed;left:50%;bottom:8px;transform:translateX(-50%);pointer-events:none;z-index:2;display:none';document.body.append(eq);
function eqDraw(song,on){eq.style.display=on?'block':'none';if(!on)return;
if(!songAn){songAn=AC.createAnalyser();synthAn=AC.createAnalyser();songAn.fftSize=synthAn.fftSize=256;songAn.connect(AC.destination);radioOut.connect(synthAn)}
if(song&&!song.routed&&AC.state=='running'&&/^(data|blob|https?):/.test(song.src)){AC.createMediaElementSource(song).connect(songAn);song.routed=true}
const an=song?songAn:synthAn,d=new Uint8Array(an.frequencyBinCount),c=eq.getContext('2d');an.getByteFrequencyData(d);c.clearRect(0,0,520,70);c.font='700 15px Rubik,sans-serif';c.fillStyle='#fff';c.shadowColor='#000';c.shadowBlur=4;c.fillText('Z −  🔊 '+Math.round(radioVol*100)+'%  + X',370,56);c.shadowBlur=0;
const beat=(d[1]+d[2]+d[3])/765;for(let i=0;i<36;i++){const k=i<18?17-i:i-18,v=d[1+k*3]/255,h=3+v*v*55*(.7+beat*.6);c.fillStyle='hsl('+(280-k*9)+',95%,'+(55+beat*20)+'%)';c.fillRect(i*10+2,66-h,6,h)}}
let radioVol=1;try{radioVol=+(localStorage.vtVol??1)}catch(e){}
addEventListener('keydown',e=>{const d=e.code=='KeyZ'?-.1:e.code=='KeyX'?.1:0;if(!d||!drive||paused)return;radioVol=Math.round(Math.max(0,Math.min(1,radioVol+d))*10)/10;try{localStorage.vtVol=radioVol}catch(x){}say('🔊 Radio: '+Math.round(radioVol*100)+'%',1.5)});
/* każda stacja ma własny „czas antenowy” liczony od uruchomienia gry */
const RADIO0=performance.now();
const RND={};function radioSync(st){const list=SONGS[st];if(!list)return;const now=performance.now(),any=()=>Math.random()*list.length|0;let s=RND[st]||(RND[st]={i:any(),t0:now});let a=list[s.i];
if(a.ended||(isFinite(a.duration)&&(now-s.t0)/1000>=a.duration)){a.pause();s.i=any();s.t0=now;a=list[s.i];a.currentTime=0}SONGNR[st]=s.i;const t=(now-s.t0)/1000;if(Math.abs(a.currentTime-t)>1.5&&!a.seeking)a.currentTime=t}
function radioTick(){const on=drive&&(!paused||mapOpen)&&station>=0;if(!AC)return;const list=on&&SONGS[station];let song=null;
if(list){radioSync(station);song=list[SONGNR[station]]}
for(const l of Object.values(SONGS))for(const x of l)if(x!==song&&!x.paused)x.pause();
if(shownSong!==station+songTitle()){shownSong=station+songTitle();drawScreen()}
if(song){song.volume=(adiszNow&&!adiszNow.paused&&!adiszNow.ended?.2:.7)*radioVol;if(song.paused)song.play().catch(()=>{})}
radioOut.gain.value=on&&!song?.7*radioVol:0;if(!MOB)eqDraw(song,on&&!paused);if(!on||song)return;const st=STATIONS[station],d=15/st.bpm;if(rNext<AC.currentTime)rNext=AC.currentTime+.05;
while(rNext<AC.currentTime+.25){const t=rNext,i=rStep%16,bar=(rStep/16|0),ch=st.ch[bar%4],o=radioOut;
if(st.kick.includes(i))tone(150,t,.18,'sine',.7,o,45);if(st.snare.includes(i))noise(t,.14,1400,.3,o);if(i%st.hat==0)noise(t,.035,7000,i%4==2?.2:.09,o);
if(st.pow&&i%2==0){tone(hz(ch[0]-12),t,d*1.7,'sawtooth',.07,o);tone(hz(ch[1]-12),t,d*1.7,'square',.045,o)}
if(st.cow&&st.cow.includes(i))tone(hz(ch[(i+bar)%3]+24),t,.1,'square',.08,o);if(st.roll&&i>=12)noise(t+d/2,.03,8000,.12,o);
if(st.bass.includes(i))tone(hz(ch[0]-24+(i%8==6?12:0)),t,d*1.6,st.w,.16,o);
if(i==0||i==8)ch.forEach(m=>tone(hz(m),t,d*7,'triangle',.07,o));
if(st.mel.includes(i))tone(hz(ch[(i+bar)%ch.length]+12+(bar%8>5?12:0)),t,d*2.2,st.w=='sawtooth'?'square':'triangle',.06,o);
rNext+=d;rStep++}}
