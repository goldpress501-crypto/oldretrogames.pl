/* salon samochodowy: 2 szybkie auta 4-osobowe */
{const OFFER=[{t:'vento',n:'Vento GT (sportowy sedan)',p:2500,dx:-9},{t:'tytan',n:'Tytan X (luksusowy SUV)',p:3200,dx:9}],{x,z}=SALON;
const slab=(col,w,h,d,px,py,pz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:col}));m.position.set(px,py,pz);sc.add(m)};
slab('#2b2f3a',34,.06,34,x,.33,z);slab('#e8edf5',20,5,7,x,2.8,z-13);slab('#7fd4ff',17,3,.2,x,2,z-9.4);
plane(16,2.4,paint(512,80,(g,w,h)=>{g.fillStyle='#10131a';g.fillRect(0,0,w,h);g.fillStyle='#ffd23f';g.font='700 40px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('SALON SAMOCHODOWY',w/2,h/2)}),x,6.6,z-9.4,0);
for(const o of OFFER){slab('#e0b84a',6,.3,8,x+o.dx,.45,z);const c=car(x+o.dx,z,0,0,o.t);c.g.position.y=.3}
const near=()=>!drive&&Math.hypot(pos.x-x,pos.z-z)<18;
window.salonUse=()=>{if(!near())return false;openPanel('salon');return true};
window.salonFill=()=>{$('ptitle').textContent='Salon samochodowy';$('pcash').textContent='$'+money;$('psay').textContent='„4 miejsca, szybsze od vana. Auto czeka przed salonem.”';
for(const o of OFFER){const have=myCars.some(c=>c.type_==o.t&&!c.wreck&&!c.burning);card('🚗',o.n,'$'+o.p,have?'Masz je':'Kup',()=>{if(!pay(o.p))return;const c=car(x+o.dx,z+13,0,0,o.t);cars.push(c);keepCar(c)},have)}};
let was=false;setInterval(()=>{if(!started||paused)return;const n=near();if(n&&!was)say('F — salon samochodowy',4);was=n},700)}
