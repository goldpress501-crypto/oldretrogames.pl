/* ---------- pieniądze, ekwipunek, sklepy ---------- */
const BASKET=20,rob={state:0,t:0,cool:0,alarm:false,guards:[],q:null,bag:null,chase:[]};
let tripOn=0,money=100,hp=100,armor=0,eat=null,faza=false,gunT=0,kick=0,useT=0,drunk=0,smoke=0,panel=null;
const GOODS={
szlugi:{n:'Papierosy',i:'🚬',p:18},piwo:{n:'Piwko',i:'🍺',p:8,e:5},burger:{n:'Burger',i:'🍔',p:22,e:45},hotdog:{n:'Hot dog',i:'🌭',p:12,e:25},pizza:{n:'Pizza',i:'🍕',p:30,e:60},
paczek:{n:'Pączek',i:'🍩',p:5,e:12},woda:{n:'Woda',i:'💧',p:4,e:15},cola:{n:'Cola',i:'🥤',p:7,e:20},kawa:{n:'Kawa',i:'☕',p:10,e:30},sok:{n:'Sok',i:'🧃',p:6,e:18}};
const DEAL={x:-665,z:-51,s:-1,type:'weed',name:'DILER'},MEGA={x:-652,z:26,s:-1,type:'food',name:'MEGA PERŁA'},CLUB={x:-30,z:676,s:1,type:'club',name:'STRIPTIZ CLUB'};Object.assign(GOODS,{chleb:{n:'Chleb',i:'🍞',p:6,e:20},banan:{n:'Banan',i:'🍌',p:3,e:10},jablko:{n:'Jabłko',i:'🍎',p:2,e:8},chipsy:{n:'Chipsy',i:'🍟',p:7,e:14},czekolada:{n:'Czekolada',i:'🍫',p:6,e:15},ser:{n:'Ser',i:'🧀',p:11,e:22},lody:{n:'Lody',i:'🍦',p:8,e:16},kurczak:{n:'Kurczak',i:'🍗',p:24,e:50}});
let dog=0;const shelfAt=()=>{if(drive)return null;if(pos.z>24&&pos.z<44&&[-655,-645,-637,-629,-625].some(x=>Math.abs(pos.x-x)<2.8)&&!(pos.x<-648&&pos.z<31))return MEGA;return SHOPS.find(S=>S.type=='food'&&Math.abs(pos.x-S.x)>3.4&&Math.abs(pos.x-S.x)<5.7&&Math.abs(pos.z-(S.z-S.s*.2))<4.2)};
const MENU={'MEGA PERŁA':['chleb','ser','kurczak','burger','pizza','banan','jablko','chipsy','czekolada','paczek','lody','woda','cola','sok','kawa','piwo','szlugi'],'LODY PERŁA':['woda','cola','paczek','hotdog'],'SEAGULL KIOSK':['szlugi','piwo','hotdog','woda','cola','paczek'],'BETTY’S MARKET':['szlugi','piwo','paczek','burger','sok','kawa'],'WAVE MARKET':['piwo','szlugi','pizza','woda','sok','cola'],'NEON NIGHTS':['piwo','szlugi','burger','pizza','kawa','cola']};
Object.assign(GOODS,{zelki:{n:'Żelki',i:'🐻',p:5,e:10},paluszki:{n:'Paluszki',i:'🥨',p:4,e:9},platki:{n:'Płatki',i:'🥣',p:12,e:30},zupka:{n:'Zupka',i:'🍜',p:6,e:22},baton:{n:'Baton',i:'🍫',p:4,e:12},popcorn:{n:'Popcorn',i:'🍿',p:7,e:13},kanapka:{n:'Kanapka',i:'🥪',p:9,e:28},energetyk:{n:'Energetyk',i:'⚡',p:8,e:18},truskawki:{n:'Truskawki',i:'🍓',p:9,e:14},arbuz:{n:'Arbuz',i:'🍉',p:13,e:26},drozdzowka:{n:'Drożdżówka',i:'🥐',p:6,e:18},kabanos:{n:'Kabanosy',i:'🌭',p:11,e:24}});
for(const k in MENU)MENU[k].push(...(k=='MEGA PERŁA'?['zelki','paluszki','platki','zupka','baton','popcorn','kanapka','energetyk','truskawki','arbuz','drozdzowka','kabanos']:['zelki','baton','kanapka','energetyk','drozdzowka']));
/* koszyk = towar jeszcze NIEZAPŁACONY */
let cart={},cartShop=null;
const inBasket=()=>Object.values(cart).reduce((a,v)=>a+v,0),cartSum=()=>Object.entries(cart).reduce((a,[k,v])=>a+GOODS[k].p*v,0);
function toInv(){for(const k in cart)inv.items[k]=(inv.items[k]||0)+cart[k];cart={};cartShop=null;save()}
function payCart(who){snd('pack');let back=0;while(cartSum()>money){const k=Object.keys(cart).pop();if(--cart[k]<=0)delete cart[k];back++}
const n=inBasket(),sum=cartSum();if(!n){cartShop=null;say(who+': „Brakuje pieniędzy. Towar wraca na półkę.”',3);sfx('bad');return}money-=sum;toInv();audio();sfx('click');say(who+': „'+n+' szt. za $'+sum+'. Dziękuję!”'+(back?' Odłożono '+back+' szt. – brakło kasy.':'')+' Możesz wyjść.',4)}
const inStore=S=>S===MEGA?rob.inMega(pos):shopAt(pos)===S;
/* wyjście bez płacenia = kradzież */
function theftTick(){if(!cartShop||!inBasket()||inStore(cartShop))return;toInv();heat=Math.max(heat,3);calm=0;copT=0;audio();sfx('bad');say('🚨 KRADZIEŻ! Wyszedłeś bez płacenia – goni cię policja!',5)}
function shelfItem(Q){const list=MENU[Q.name].filter(i=>i!='hotdog'),lane=Q===MEGA?Math.round((pos.x+657)/4):pos.x>Q.x?7:2;return list[(Math.floor(pos.z/2.1)+lane*5+1000*list.length)%list.length]}
function takeItem(Q){const id=shelfItem(Q),g=GOODS[id];if(inBasket()>=BASKET){say('Koszyk pełny! Można mieć tylko '+BASKET+' produktów.',2.5);sfx('bad');return}if(money<cartSum()+g.p){say('Za mało pieniędzy na: '+g.n,2);sfx('bad');return}cart[id]=(cart[id]||0)+1;cartShop=Q;audio();sfx('click');say(g.i+' '+g.n+' do koszyka · do zapłaty w kasie: $'+cartSum(),2)}
const WEAR={
hawaje:{n:'Koszula hawajska',slot:'top',c:'#e63971',p:0},czarna:{n:'Czarna koszulka',slot:'top',c:'#1b1d22',p:90},biala:{n:'Biała koszulka',slot:'top',c:'#f4f4f4',p:80},bluza:{n:'Czerwona bluza',slot:'top',c:'#c1121f',p:160},marynarka:{n:'Marynarka',slot:'top',c:'#2b3145',p:420},
jeansy:{n:'Niebieskie jeansy',slot:'legs',c:'#31528c',p:0},czarne:{n:'Czarne spodnie',slot:'legs',c:'#1c1e26',p:150},bez:{n:'Beżowe chinosy',slot:'legs',c:'#c2a675',p:140},moro:{n:'Bojówki moro',slot:'legs',c:'#4d5a3a',p:180},
rozowe:{n:'Różowe trampki',slot:'shoes',c:'#ff4f87',p:0},czarneb:{n:'Czarne sneakersy',slot:'shoes',c:'#15171c',p:220},zlote:{n:'Złote sneakersy',slot:'shoes',c:'#e0b84a',p:600},
czapka:{n:'Czapka z daszkiem',slot:'hat',c:'#2a6fdb',p:60,i:'🧢'},kowboj:{n:'Kapelusz',slot:'hat',c:'#8a5a3b',p:130,i:'🤠'},okulary:{n:'Okulary',slot:'glasses',c:'#10131a',p:110,i:'🕶️'}};
Object.assign(WEAR,{
czerwonat:{n:'Czerwona koszulka',slot:'top',c:'#d62828',p:85},zielonat:{n:'Zielona koszulka',slot:'top',c:'#2f8f4a',p:85},
kbiala:{n:'Biała koszula',slot:'top',c:'#eef1f7',p:190,shirt:1},kniebieska:{n:'Niebieska koszula',slot:'top',c:'#5b8fd9',p:190,shirt:1},kczarna:{n:'Czarna koszula',slot:'top',c:'#22232b',p:210,shirt:1},
dres:{n:'Szare dresy',slot:'legs',c:'#8d939e',p:120},
kam_czarna:{n:'Czarna kamizelka',slot:'vest',c:'#17181d',p:240},kam_puch:{n:'Puchowa pomarańczowa',slot:'vest',c:'#ff7a1a',p:280},kam_moro:{n:'Kamizelka moro',slot:'vest',c:'#4d5a3a',p:260},
kominiarka:{n:'Kominiarka',slot:'mask',c:'#14151a',p:60},medyczna:{n:'Maseczka',slot:'mask',c:'#8fd3ff',p:10},hokej:{n:'Maska hokejowa',slot:'mask',c:'#f1efe6',p:90},
bandana_f:{n:'Fioletowa bandana',slot:'bandana',c:'#7b2cff',p:10},bandana_c:{n:'Czerwona bandana',slot:'bandana',c:'#d62828',p:10},bandana_k:{n:'Czarna bandana',slot:'bandana',c:'#17181d',p:10},bandana_n:{n:'Niebieska bandana',slot:'bandana',c:'#1d5fd6',p:10},
lancuch:{n:'Złoty łańcuch',slot:'chain',c:'#e0b84a',p:450}});
const inv={items:{},wear:['hawaje','jeansy','rozowe','biala','czarne'],on:{top:'biala',legs:'czarne',shoes:'rozowe',hat:null,glasses:null},guns:{},knife:false};
let savedAt=null,wiping=false;
try{const d=JSON.parse(localStorage.swInv2);savedAt=d;money=d.money;hp=d.hp??100;armor=d.armor??0;Object.assign(inv,d.inv);
/* stary zapis miał tylko jeden pistolet */
if(inv.gun){const n=inv.ammo||0;inv.guns.pistolet={mag:Math.min(12,n),res:Math.max(0,n-12)}}if('gun' in inv){money+=3000;delete inv.gun;delete inv.ammo}}catch(e){}
const myCars=[];
function keepCar(c){if(!c||c.big||c===MS.van||c.type_=='police'||c.type_=='army')return;const i=myCars.indexOf(c);if(i>=0)myCars.splice(i,1);myCars.push(c);if(myCars.length>8)myCars.shift()}
const carData=()=>myCars.filter(c=>!c.wreck&&!c.burning).map(c=>({t:c.type_,x:c.g.position.x,z:c.g.position.z,a:c.a,col:c.col,tune:c.tune||0,spoiler:c.spoiler,neon:c.neon,hp:c.hp,dmg:c.dmg||0,home:c.home}));
function save(){if(wiping)return false;try{if(drive)keepCar(drive);const P=drive?drive.g.position:pos;localStorage.swInv2=JSON.stringify({money,hp:hp>0?hp:100,armor,inv,x:P.x,z:P.z,face,weapon,story:MS.unlocked[1]?1:0,clan:MS.unlocked[2]?1:0,cars:carData(),phone:window.phoneData?window.phoneData():savedAt?.phone});return true}catch(e){return false}}
/* wygląd Yung Adisza: broda, grzywka, łańcuch, tatuaże, jasne szwy */
{const brd=Ph(0x653620,6),silver=Ph(0xdfe3ea,90);brd.side=THREE.DoubleSide;
const shell=(par,m,r,x,y,z,sx,sy,sz,p0,pl,t0,tl)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,28,14,Math.PI*p0,Math.PI*pl,Math.PI*t0,Math.PI*tl),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);par.add(o);return o};
shell(head,brd,.312,0,.02,0,.96,1.08,.98,.06,.88,.69,.31);shell(head,brd,.229,0,-.105,.045,1.04,.84,1,.04,.92,.66,.34);
for(const p0 of[.02,.85])shell(head,brd,.307,0,.02,0,.96,1.08,.98,p0,.13,.47,.25);
part(head,.026,0,-.098,.3,brd,3,.55,.7);
shell(head,hair,.318,0,.02,-.005,.99,1.1,1.02,.16,.68,.13,.18);
const pts=[[-.135,2.235],[-.105,2.12],[-.06,2.02],[0,1.97],[.06,2.02],[.105,2.12],[.135,2.235]].map(([x,y])=>{const R_=[[1.96,.45],[2.08,.43],[2.17,.34],[2.23,.2],[2.25,.11]];let k=0;while(k<3&&y>R_[k+1][0])k++;const[y0,r0]=R_[k],[y1,r1]=R_[k+1],r=r0+(r1-r0)*(y-y0)/(y1-y0);return new THREE.Vector3(x,y,Math.max(.64*Math.sqrt(Math.max(0,r*r-(x/1.22)**2)),.1)+.012)});
body.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.008,8),silver));
const tc=document.createElement('canvas');tc.width=256;tc.height=128;const c=tc.getContext('2d');c.strokeStyle=c.fillStyle='rgba(30,52,58,.82)';c.lineWidth=3;c.lineCap='round';
for(const[x,y,r]of[[34,44,20],[150,70,24],[222,40,14]]){for(let k=0;k<4;k++){c.beginPath();c.arc(x,y,Math.max(2,r-k*5),k*1.7,k*1.7+4.4);c.stroke()}for(const e of[-1,1]){c.beginPath();c.ellipse(x+e*r*1.25,y+r*.6,r*.6,r*.25,e*.7,0,7);c.fill()}}
for(const[x,y]of[[92,30],[104,86],[196,94],[60,100]]){c.beginPath();for(let k=0;k<11;k++){const q=k*Math.PI/5,d=k%2?4:11;c.lineTo(x+Math.sin(q)*d,y-Math.cos(q)*d)}c.fill()}
c.beginPath();c.moveTo(10,108);c.bezierCurveTo(70,60,120,130,250,80);c.stroke();
const ink=new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(tc),transparent:true,depthWrite:false});
arms.forEach(a=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(.0862,.0688,.26,24,1,true),ink);o.position.y=-.19;a.el.add(o)});
const rib=new THREE.Mesh(new THREE.TorusGeometry(.128,.018,8,32),collar);rib.rotation.x=Math.PI/2;rib.position.y=2.245;body.add(rib);
for(const x of[-1,1])box(.012,.2,.02,shoe,x*.2,1.12,.2,body)}
/* czapka i okulary na głowie */
const hatG=new THREE.Group(),glsG=new THREE.Group();head.add(hatG,glsG);
function dress(){const o=inv.on,t=WEAR[o.top],l=WEAR[o.legs],sh=WEAR[o.shoes];
for(const m of body.children)if((m.material===collar||m.material===shoe)&&m.geometry.type=='SphereGeometry')m.visible=o.top=='hawaje'||o.top=='marynarka';
shirt.map=o.top=='hawaje'?shirtTex:null;shirt.color.set(o.top=='hawaje'?'#ffffff':t.c);shirt.needsUpdate=true;collar.color.set(o.top=='hawaje'?'#c42a5e':t.c);jeans.color.set(l.c);red.color.set(sh.c);
for(const g of[hatG,glsG]){g.children.forEach(m=>m.geometry.dispose());g.clear()}
if(o.hat){const b=new Bag();if(o.hat=='czapka'){b.add(GEO.half,WEAR.czapka.c,0,.19,-.01,.345,.27,.35);b.box(WEAR.czapka.c,0,.2,.38,.36,.04,.26)}else{b.cyl('#8a5a3b',0,.27,0,.55,.05);b.add(GEO.taper,'#8a5a3b',0,.45,0,.31,.34,.31);b.cyl('#2a1c14',0,.32,0,.31,.06)}b.mesh(VC,hatG)}
if(o.glasses){const b=new Bag();for(const s of[-1,1]){b.box('#10131a',s*.11,.045,.32,.15,.09,.025);b.box('#10131a',s*.24,.055,.18,.02,.02,.28)}b.box('#10131a',0,.06,.325,.08,.02,.02);b.mesh(VC,glsG)}
/* ten sam strój za kierownicą */
ME.skin='#eebb9a';ME.hair='#5b3c25';ME.style='short';ME.beard='#6e3b22';ME.chain=1;ME.plain=1;ME.tattoo=1;ME.pants=l.c;ME.top=o.top=='hawaje'?'hawaii':o.top=='marynarka'||t.shirt?'suit':'tee';ME.c=t.c;ME.c2=l.c;ME.hat=o.hat=='czapka'?'cap':o.hat=='kowboj'?'cowboy':null;ME.glasses=!!o.glasses;
dressExtra(o,t);
for(const g of[meDrv,meHead])for(const m of[...g.children])if(m.isMesh&&m.material===VC2){g.remove(m);m.geometry.dispose()}
const d=new Bag();sit(d,ME,.55,-.35,0,true,false,true);d.mesh(VC2,meDrv);const hb=new Bag();hb.base.makeScale(.66,.66,.66).setPosition(.55,.16,-.35);headParts(hb,ME);hb.mesh(VC2,meHead);}
/* ikony: koszyk, koszulka, pistolet */
const BLIP={car:'#1d6fe0',salon:'#c99a00',home:'#000000',weed:'#3f9b35',club:'#b8337a',food:'#2fae5a',wear:'#e94f9b',gun:'#d63a3a',hair:'#1098ad',fix:'#ff8a1f'};
function glyph(c,type,x,y,r){c.save();c.translate(x,y);c.scale(r/12,r/12);c.fillStyle=c.strokeStyle='#fff';c.lineWidth=1.8;c.lineJoin=c.lineCap='round';c.beginPath();
if(type=='car'){c.moveTo(-9,4);c.lineTo(-9,0);c.lineTo(-5,-1);c.lineTo(-3,-6);c.lineTo(4,-6);c.lineTo(7,-1);c.lineTo(9,0);c.lineTo(9,4);c.closePath();c.fill();c.fillStyle='#10131a';for(const i of[-5,5]){c.beginPath();c.arc(i,4,2.6,0,7);c.fill()}}else if(type=='salon'){c.arc(-4,0,4,0,7);c.stroke();c.beginPath();c.moveTo(0,0);c.lineTo(9,0);c.moveTo(6,0);c.lineTo(6,4);c.moveTo(9,0);c.lineTo(9,4);c.stroke()}else if(type=='home'){[[-9,-1],[0,-9],[9,-1],[6,-1],[6,7],[-6,7],[-6,-1]].forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.fill()}else if(type=='weed'){for(const q of[-2.2,-1.1,0,1.1,2.2]){const L=q?Math.abs(q)>2?6:8:10;c.save();c.translate(0,3);c.rotate(q*.62);c.beginPath();c.ellipse(0,-L/2,1.7,L/2,0,0,7);c.fill();c.restore()}c.fillRect(-.8,3,1.6,5)}else if(type=='club'){c.moveTo(-8,-6);c.quadraticCurveTo(-2,2,8,3);c.lineTo(8,6);c.lineTo(1,6);c.lineTo(-4,0);c.lineTo(-5,7);c.lineTo(-7,7);c.closePath();c.fill()}else if(type=='fix'){c.lineWidth=3.5;c.moveTo(-6,6);c.lineTo(3,-3);c.stroke();c.beginPath();c.arc(4,-4,4,.3,4.4);c.stroke()}
else if(type=='hair'){c.arc(-4,5,3,0,7);c.stroke();c.beginPath();c.arc(4,5,3,0,7);c.stroke();c.beginPath();c.moveTo(-3,2);c.lineTo(5,-8);c.moveTo(3,2);c.lineTo(-5,-8);c.stroke()}
else if(type=='food'){c.moveTo(-8,-1);c.lineTo(8,-1);c.lineTo(5.5,7);c.lineTo(-5.5,7);c.closePath();c.fill();c.beginPath();c.moveTo(-4.5,-1);c.lineTo(-1,-7);c.moveTo(4.5,-1);c.lineTo(1,-7);c.stroke()}
else if(type=='wear'){[[-3,-7],[-9,-3],[-7,1],[-4.5,0],[-4.5,7],[4.5,7],[4.5,0],[7,1],[9,-3],[3,-7],[0,-4.5]].forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.fill()}
else{[[-8,-5],[8,-5],[8,-1],[-1,-1],[-2,7],[-7,7],[-5,-1],[-8,-1]].forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.fill();c.beginPath();c.arc(0,0,2.6,0,Math.PI);c.stroke()}c.restore()}
function blip(c,type,x,y,r){c.fillStyle=type=='home'?'#ffffff':'#10131a';c.beginPath();c.arc(x,y,r+2,0,7);c.fill();c.fillStyle=BLIP[type];c.beginPath();c.arc(x,y,r,0,7);c.fill();glyph(c,type,x,y,r*.85)}
const gunIcon=(()=>{const c=document.createElement('canvas');c.width=c.height=64;glyph(c.getContext('2d'),'gun',32,32,30);return'<img alt="" src="'+c.toDataURL()+'">'})();
/* obrazek każdej broni, zrobiony z jej modelu 3D */
const WICON={};try{const R_=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R_.setSize(192,128);
const S_=new THREE.Scene(),l=new THREE.DirectionalLight(0xffffff,.9);l.position.set(-2,3,1);S_.add(new THREE.HemisphereLight(0xffffff,0x667088,1.1),l);
for(const id of ORDER){const g=new THREE.Group();gunParts(id).bag.mesh(GM,g);if(id=='noz')g.rotation.x=1.15;S_.add(g);g.updateMatrixWorld(true);
const box=new THREE.Box3().setFromObject(g),c=box.getCenter(new V3()),d=box.getSize(new V3()),h=Math.max(d.z/2,d.y*.75)*1.12;
const cam_=new THREE.OrthographicCamera(-h,h,h/1.5,-h/1.5,.01,10);cam_.position.set(c.x-2,c.y+.3,c.z+.3);cam_.lookAt(c);R_.render(S_,cam_);
WICON[id]='<img alt="" style="width:90px;height:60px;filter:drop-shadow(0 0 2px #fff)" src="'+R_.domElement.toDataURL()+'">';S_.remove(g);g.traverse(o=>o.geometry&&o.geometry.dispose())}
R_.dispose();R_.forceContextLoss()}catch(e){}
/* okno sklepu i ekwipunku */
function openPanel(kind,shop){panel={kind,shop};paused=true;wheel(false);free();drag=false;for(const k in K)K[k]=false;$('panel').style.display='flex';fill()}
function closePanel(){panel=null;paused=false;$('panel').style.display='none';save();lock()}
function card(icon,name,sub,label,fn,off){const d=document.createElement('div');d.className='it';d.innerHTML='<i>'+icon+'</i><b>'+name+'</b><small>'+sub+'</small>';if(label){const b=document.createElement('button');b.textContent=label;b.disabled=!!off;b.onclick=()=>{fn();save();fill()};d.append(b)}$('pgrid').append(d)}
const swatch=c=>'<span style="background:'+c+'"></span>';
function pay(p){if(money<p){$('psay').textContent='„Niestety, brakuje Panu pieniędzy.”';sfx('bad');return false}money-=p;audio();sfx('click');return true}
function fill(){if(!panel)return;$('pgrid').textContent='';if(panel.kind=='salon'){window.salonFill();return}if(panel.kind=='bar'){$('ptitle').textContent='Bar';$('pcash').textContent='$'+money;$('psay').textContent='Barman: „Co podać? Im drożej, tym mocniej.”';
for(const[i,nm,p,d,h]of[['🍋','Lemoniada',5,0,8],['🍺','Piwo',10,20,5],['🍹','Mojito',25,30,8],['🥃','Whisky',50,45,8],['🍸','Tequila Sunrise',80,60,10],['🧪','Absynt „Czarna Perła”',150,90,10]])card(i,nm,'$'+p+' · moc '+(d?d+'/90':'0'),'Zamów',()=>{if(eat){$('psay').textContent='Barman: „Najpierw dopij.”';return}if(!pay(p))return;drunk=Math.min(90,drunk+d);hp=Math.min(100,hp+h);useT=4.4;startEat('piwo');say(i+' '+nm+(d>=45?' — ale mocne!':''),2.5);closePanel()},money<p);return}
if(panel.kind=='garage'){const c=drive;$('ptitle').textContent='Warsztat';$('pcash').textContent='$'+money;$('psay').textContent='Mechanik: „Co robimy z autem?”';if(window.JOB&&window.JOB.car===c){const q=document.createElement('button');q.textContent='💰 Sprzedaj furę — $400';q.style.cssText='padding:16px;border:0;border-radius:10px;font:700 18px Rubik,sans-serif;background:#7dff9b;color:#14213d;cursor:pointer';q.onclick=()=>window.sellCar();$('pgrid').appendChild(q)}
card('🔧','Naprawa','$1000',c.dmg||c.hp<CARHP?'Kup':'Auto całe',()=>{if(pay(1000))rebuild({})},!(c.dmg||c.hp<CARHP)||money<1000);
card('⚡','Tuning silnika','$5000 · '+c.tune+'/3',c.tune<3?'Kup':'Max',()=>{if(pay(5000))rebuild({tune:c.tune+1})},c.tune>=3||money<5000);
card('🎨','Nowy lakier','$2000','Kup',()=>{if(pay(2000))rebuild({col:pick(['#ff4f87','#22e0e6','#b6ff00','#ff7a00','#7b2cff','#111318','#f2f4f8','#d62828'])})},money<2000);
card('🏁','Spoiler','$3000',c.spoiler?'Założone':'Kup',()=>{if(pay(3000))rebuild({spoiler:true})},c.spoiler||money<3000);
card('💡','Neon pod autem','$4000',c.neon?'Założone':'Kup',()=>{if(pay(4000))rebuild({neon:true})},c.neon||money<4000);return}
if(panel.kind=='vest'){$('ptitle').textContent='Kamizelki';$('pcash').textContent='$'+money;$('psay').textContent='';for(const[n,a,p,c]of[['Kamizelka lekka',50,150,'#7cc4ff'],['Kamizelka średnia',75,300,'#2f9bff'],['Kamizelka ciężka',100,500,'#1c4fb0']])card('<svg width="44" height="44" viewBox="0 0 16 16"><path fill="'+c+'" d="M3 1h3l2 3 2-3h3v4l1 2v8H2V7l1-2z"/></svg>',n,'+'+a+' · $'+p,armor>=a?'Założone':'Kup',()=>{if(pay(p))armor=a},armor>=a||money<p);return}$('pcash').textContent='$'+money+'';const S=panel.shop;
if(panel.kind=='shop'){$('ptitle').textContent=S.name;
if(S.type=='food')for(const id of MENU[S.name].filter(i=>i!='hotdog')){const g=GOODS[id];card(g.i,g.n,'$'+g.p+' · masz: '+(inv.items[id]||0),'Kup',()=>{if(inBasket()>=BASKET){$('psay').textContent='„Koszyk pełny, maksymalnie '+BASKET+' produktów.”';return}if(pay(g.p)){inv.items[id]=(inv.items[id]||0)+1;$('psay').textContent='„Proszę bardzo: '+g.n+'.”'}},money<g.p)}
}
else{$('ptitle').textContent='Ekwipunek';$('psay').textContent='HP: '+Math.round(hp)+'. Jedzenie i napoje leczą, papierosy szkodzą.';
for(const id in inv.items){const g=GOODS[id];if(inv.items[id]>0)card(g.i,g.n,'× '+inv.items[id],id=='szlugi'?'Zapal':g.e>0&&['piwo','woda','cola','kawa','sok','energetyk'].includes(id)?'Wypij':'Zjedz',()=>consume(id),!!drive)}
for(const id of ORDER)if(owns(id))card(WICON[id]||gunIcon,GUNS[id].n,id=='noz'?'Broń biała':'Naboje: '+inv.guns[id].mag+' + '+inv.guns[id].res,weapon==id?'W ręce':'Weź do ręki',()=>equip(id),weapon==id);
card('👕','Szafa','Twoje ubrania','Przebierz się',()=>{closePanel();openFit({ownedOnly:true})},!!drive);
if(drive)$('psay').textContent+=' Żeby jeść i pić, wysiądź z auta.'}}
function consume(id){const g=GOODS[id];if(eat){say('Najpierw skończ to, co masz w ręce.',1.5);return}inv.items[id]--;hp=id=='szlugi'?Math.max(1,hp-10):Math.min(100,hp+(g.e||0));useT=4.4;startEat(id);audio();sfx('click');
if(id=='szlugi')smoke=8;if(id=='piwo')drunk=Math.min(90,drunk+25);say(g.i+' '+g.n,1.5);closePanel()}
$('pclose').onclick=e=>{e.target.blur();closePanel()};

