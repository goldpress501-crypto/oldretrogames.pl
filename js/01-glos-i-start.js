/* nagrany głos Yung Adisza */
const ADISZ=new Map([["Siema, ziomal! A u ciebie?", "a/s00.mp3"], ["A co się stało?", "a/s01.mp3"], ["Ja pierdolę…", "a/s02.mp3"], ["Jasne, ziomal.", "a/s03.mp3"], ["Dobra. Wskakuj do vana!", "a/s04.mp3"], ["Kasa do torby! Już!", "a/s05.mp3"], ["Kładź torbę na ladę i siadaj na ziemię!", "a/s06.mp3"], ["Okej, nara.", "a/s07.mp3"], ["Spoko, siema.", "a/s08.mp3"]].map(([t,d])=>[t,new Audio(d)]));
/* nagrany głos GottaStrala */
for(const[t,d]of [["Siema! Co tam u ciebie?", "a/s09.mp3"], ["Trochę lipa, kurwa…", "a/s10.mp3"], ["Jestem zadłużony. Potrzebuję około 400 dolarów, żeby oddać gangowi.", "a/s11.mp3"], ["Pomożesz mi okraść sklep?", "a/s12.mp3"], ["Trzymaj pistolet, może się przydać.", "a/s13.mp3"], ["Ręce do góry! To jest napad!", "a/s14.mp3"], ["Szybciej, wyjmuj!", "a/s15.mp3"], ["Alarm, kurwa! Gliny! Zdejmujemy ich!", "a/s16.mp3"], ["Czysto! Uciekamy!", "a/s17.mp3"], ["Uff… chyba ich zgubiliśmy.", "a/s18.mp3"], ["Odwieź mnie pod mój blok. Masz na GPS.", "a/s19.mp3"], ["Ja spadam na razie, zadzwonię do ciebie niedługo.", "a/s20.mp3"], ["Stary, spotkajmy się na przystani, mamy do pogadania.", "a/s21.mp3"]])ADISZ.set(t,new Audio(d));
/* nagrany głos GottaStrala: misja 2 i siedziba klanu */
for(const[t,d]of [["Stary, spotkajmy się na przystanku w centrum, mamy do pogadania.", "a/s22.mp3"], ["Porwali mojego kolegę, Gucci Mnicha! Podobno są gdzieś w Tomaszowie, obok twojego domu.", "a/s23.mp3"], ["Dobry plan, ziomal. Jedziemy do sklepu!", "a/s24.mp3"], ["No, ruszać się, nie mamy całego dnia.", "a/s25.mp3"], ["Spoko, ziomal.", "a/s26.mp3"], ["Ej, stwórzmy nasz klan!", "a/s27.mp3"], ["Yo, Adisz! Klan trzyma się mocno.", "a/s28.mp3"], ["Jak coś się będzie działo, dam ci znać.", "a/s29.mp3"], ["WIFI nie zostawia swoich.", "a/s30.mp3"]])ADISZ.set(t,new Audio(d));
/* nagrany głos kasjerki */
for(const[t,d]of [["O Boże! Nie strzelajcie!", "a/s31.mp3"], ["Dobrze, już pakuję…", "a/s32.mp3"], ["To już wszystko, przysięgam!", "a/s33.mp3"]])ADISZ.set(t,new Audio(d));
for(const[t,d]of [["Adisz, może kupimy kamizelki, chociaż te najtańsze?","a/s34.mp3"],["Dobra, jesteśmy w Szklanym Mieście.","a/s35.mp3"],["Adisz, chodź na górę i siadaj za biurkiem, szefie.","a/s36.mp3"],["To siedziba WIFI klanu.","a/s37.mp3"],["Tu rządzą Adisz, Gott i Gucci Mnich.","a/s38.mp3"],["Przyjeżdżaj tu po zadania. I nie tylko.","a/s39.mp3"]])ADISZ.set(t,new Audio(d));
const PAPIER=new Audio('a/s40.mp3');
const KNOCK=new Audio('a/s41.mp3');
let adiszNow=null;
ADISZ.set('Szybciej, idź!',new Audio('a/s42.mp3'));
function adiszStop(){if(adiszNow){adiszNow.pause();adiszNow=null}}
for(const[t,d]of [["Udało się!", "a/s43.mp3"], ["Może WIFI klan?", "a/s44.mp3"], ["Dajcie mi dwa dni. Coś załatwię.", "a/s45.mp3"], ["g:Kto tam?", "a/s46.mp3"], ["Właź, szefie!", "a/s47.mp3"], ["Siema, Adisz! Witaj w siedzibie WIFI klanu.", "a/s48.mp3"], ["Pełne kreski, ziomal.", "a/s49.mp3"], ["Jeszcze raz dzięki, że mnie wyciągnęliście.", "a/s50.mp3"]])ADISZ.set(t,new Audio(d));
function adisz(t){const a=ADISZ.get(t);if(!a)return null;adiszStop();if(window.speechSynthesis)speechSynthesis.cancel();adiszNow=a;a.currentTime=0;a.play().catch(()=>{});return a}

const D={};for(const l of `ViceTown|ViceTown|ViceTown
Graj|Play|Играть
Pauza|Pause|Пауза
Język|Language|Язык
Maks. FPS|Max FPS|Макс. FPS
Bez limitu|Unlimited|Без лимита
Jakość|Quality|Качество
Niska|Low|Низкое
Średnia|Medium|Среднее
Wysoka|High|Высокое
Pole widzenia|Field of view|Угол обзора
Pora dnia|Time of day|Время суток
Dzień|Day|День
Zachód słońca|Sunset|Закат
Noc|Night|Ночь
Głośność|Volume|Громкость
Ruch uliczny|Traffic|Трафик
Licznik FPS|FPS counter|Счётчик FPS
Wróć do gry|Resume|Вернуться в игру
WSAD lub strzałki: chodzenie względem kamery, postać sama się obraca (w aucie A i D skręcają). Mysz: rozglądanie o 360°. Spacja: skok, w aucie hamulec ręczny. Tab (przytrzymaj): wybór broni. Lewy przycisk: cios lub strzał (w broni automatycznej przytrzymaj). Prawy przycisk (przytrzymaj): celowanie. R: przeładuj. 1–7 lub rolka: zmiana broni. Shift: bieg. F: wsiądź, włam się, wyrzuć kierowcę lub wysiądź. Q: radio w aucie. Esc: mapa i GPS. I: ekwipunek. F przy kasie: zakupy. U sprzedawcy broni A i D przełączają broń na ścianie. Długo ostrzeliwane auto zapala się i wybucha. V: pierwsza osoba. Esc lub P: pauza.|WASD/arrows: move (A and D steer in a car). Mouse: look. Space: jump / horn in a car (handbrake: Shift). Hold Tab: weapons. Left click: punch or shoot. Right click: aim. R: reload. 1–7 or wheel: switch weapon. Shift: run. F: enter, break in, carjack, exit, shop. Q: radio. Esc: map and GPS. I: inventory. In the gun shop A and D browse. V: first person. Esc or P: pause.|WASD/стрелки: ходьба (в машине A и D — руль). Мышь: обзор. Пробел: прыжок / ручник. Tab (держать): оружие. ЛКМ: удар или выстрел. ПКМ: прицел. R: перезарядка. 1–7 или колесо: смена оружия. Shift: бег. F: сесть, взломать, угнать, выйти, купить. Q: радио. Esc: карта и GPS. I: инвентарь. У продавца оружия A и D листают. V: от первого лица. Esc или P: пауза.
Podejdź do dowolnego auta i naciśnij F. Zaparkowane są zamknięte.|Walk up to any car and press F. Parked cars are locked.|Подойди к любой машине и нажми F. Припаркованные заперты.
Naciśnij M, zaznacz cel na mapie i jedź za fioletową linią.|Press M, mark a target and follow the purple line.|Нажми M, отметь цель и следуй за фиолетовой линией.
Sklepy znajdziesz na mapie (M). Podejdź do lady i naciśnij F.|Shops are on the map (M). Go to the counter and press F.|Магазины есть на карте (M). Подойди к прилавку и нажми F.
Przeciągnij: przesuwanie · Kółko: przybliżanie · Kliknij: cel GPS · Prawy przycisk: usuń cel · T: widok 3D / z góry · Esc: zamknij|Drag: pan · Wheel: zoom · Click: GPS target · Right click: remove · T: 3D / top view · Esc: close|Тянуть: сдвиг · Колесо: масштаб · Клик: цель · ПКМ: убрать · T: 3D / сверху · Esc: закрыть
Spacja: przekręć zapadkę, gdy kreska jest na zielonym. F: odpuść.|Space: turn the pin when the line is on green. F: give up.|Пробел: поверни штифт, когда черта на зелёном. F: отмена.
Przesuń mysz w stronę broni i puść Tab (albo klawisze 1–7)|Point the mouse at a weapon and release Tab (or keys 1–7)|Наведи мышь на оружие и отпусти Tab (или 1–7)
Zamknij (Esc)|Close (Esc)|Закрыть (Esc)
Wróć (Esc)|Back (Esc)|Назад (Esc)
LEGENDA · kliknij = GPS|LEGEND · click = GPS|ЛЕГЕНДА · клик = GPS
Nóż|Knife|Нож
Cichy i tani. Leży na ladzie.|Quiet and cheap.|Тихий и дешёвый.
Pistolet 9 mm|9 mm pistol|Пистолет 9 мм
Celny i lekki. Dobry na start.|Accurate and light. Good starter.|Точный и лёгкий. Для начала.
Potężny huk i mocne kopnięcie.|Loud, with a strong kick.|Громкий, сильная отдача.
Pistolet maszynowy|Submachine gun|Пистолет-пулемёт
Seria za serią. Trzymaj lewy przycisk.|Full auto. Hold left click.|Очередями. Держи ЛКМ.
Strzelba|Shotgun|Дробовик
Dziewięć śrucin naraz. Z bliska niszczy auta.|Nine pellets. Wrecks cars up close.|Девять дробин. Вблизи крушит машины.
Karabin|Rifle|Винтовка
Mocny, celny i automatyczny.|Powerful, accurate, automatic.|Мощная, точная, автоматическая.
Pięści|Fists|Кулаки
Masz koszyk w ręce – nie możesz bić.|You are holding a basket – you can't hit.|В руке корзина – бить нельзя.
🚨 KRADZIEŻ! Wyszedłeś bez płacenia – goni cię policja!|🚨 THEFT! You left without paying – the police are after you!|🚨 КРАЖА! Ты ушёл не заплатив – за тобой гонится полиция!
w sklepie|in shop|в магазине
Wybijasz szybę…|Smashing the window…|Разбиваешь стекло…
Sięgasz do klamki…|Reaching for the handle…|Тянешься к ручке…
Wysiadka!|Get out!|Вылезай!
Znalazłeś kluczyk w schowku. Wkładasz go do stacyjki…|You found a spare key…|Ты нашёл запасной ключ…
Silnik odpalony!|Engine started!|Мотор заведён!
Wytrych: zapadka|Lockpick: pin|Отмычка: штифт
Kasjerka: „Dzień dobry! Co podać?”|Cashier: “Hi! What can I get you?”|Кассир: «Здравствуйте! Что вам?»
F — pogadaj ze sprzedawcą|F — talk to the seller|F — поговорить с продавцом
F — wyrzuć kierowcę i zabierz auto|F — carjack|F — угнать машину
F — włam się do auta|F — break into the car|F — взломать машину
F — wsiądź|F — get in|F — сесть
Q — radio · F — wysiądź|Q — radio · F — get out|Q — радио · F — выйти
Radio wyłączone|Radio off|Радио выключено
Papierosy|Cigarettes|Сигареты
Piwko|Beer|Пиво
Pączek|Donut|Пончик
Woda|Water|Вода
Kawa|Coffee|Кофе
Sok|Juice|Сок
Burger|Burger|Бургер
Hot dog|Hot dog|Хот-дог
Pizza|Pizza|Пицца
Cola|Cola|Кола
Koszula hawajska|Hawaiian shirt|Гавайская рубашка
Czarna koszulka|Black T-shirt|Чёрная футболка
Biała koszulka|White T-shirt|Белая футболка
Czerwona bluza|Red hoodie|Красное худи
Marynarka|Blazer|Пиджак
Niebieskie jeansy|Blue jeans|Синие джинсы
Czarne spodnie|Black pants|Чёрные брюки
Beżowe chinosy|Beige chinos|Бежевые чиносы
Bojówki moro|Camo cargos|Камуфляжные штаны
Różowe trampki|Pink sneakers|Розовые кеды
Czarne sneakersy|Black sneakers|Чёрные кроссовки
Złote sneakersy|Gold sneakers|Золотые кроссовки
Czapka z daszkiem|Cap|Кепка
Kapelusz|Hat|Шляпа
Okulary|Glasses|Очки
„Niestety, brakuje Panu pieniędzy.”|“Sorry, not enough money.”|«Увы, не хватает денег.»
masz:|owned:|есть:
Kup|Buy|Купить
„Proszę bardzo:|“Here you go:|«Пожалуйста:
Masz na sobie|You are wearing|На вас
Założone|Equipped|Надето
Założ|Wear|Надеть
Załóż|Wear|Надеть
Kup i załóż|Buy and wear|Купить и надеть
Ekwipunek|Inventory|Инвентарь
Energia|Energy|Энергия
Bieg ją zużywa, jedzenie i picie przywraca.|Running drains it, food and drinks restore it.|Бег тратит, еда и напитки восстанавливают.
Zapal|Smoke|Курить
Wypij|Drink|Выпить
Zjedz|Eat|Съесть
Broń biała|Melee|Холодное оружие
Naboje:|Ammo:|Патроны:
W ręce|In hand|В руке
Weź do ręki|Equip|Взять
Zdejmij|Take off|Снять
Żeby jeść i pić, wysiądź z auta.|Leave the car to eat or drink.|Выйди из машины, чтобы поесть.
Auto się pali, odsuń się!|The car is on fire, move!|Машина горит, отойди!
Brak amunicji. Kup w sklepie z bronią.|No ammo. Buy at the gun shop.|Нет патронов. Купи в оружейном.
W sklepie schowaj broń.|Put the weapon away in shops.|В магазине убери оружие.
Sprzedawca:|Seller:|Продавец:
Siema! W czym mogę pomóc?|Hey! How can I help?|Привет! Чем помочь?
Witam w Kalibrze. Czego szukasz?|Welcome to Caliber. Looking for something?|Добро пожаловать в «Калибр». Что ищешь?
Dobrze trafiłeś. Mam wszystko na ścianie.|Right place. It’s all on the wall.|Ты по адресу. Всё на стене.
Pokaż, co masz na ścianie|Show me the wall|Покажи, что на стене
Potrzebuję amunicji|I need ammo|Нужны патроны
Najpierw weź jakąś spluwę, potem pogadamy o nabojach.|Get a gun first, then ammo.|Сначала возьми ствол, потом патроны.
Na początek pistolet. Na auta strzelba albo karabin, kilka serii i lecą w powietrze.|Start with a pistol. For cars, a shotgun or rifle.|Для начала пистолет. Против машин дробовик или винтовка.
Coś jeszcze?|Anything else?|Что-то ещё?
Obrażenia|Damage|Урон
Szybkość|Speed|Скорость
Zasięg|Range|Дальность
Szybkostrzelność|Fire rate|Скорострельность
Celność|Accuracy|Точность
Magazynek|Magazine|Магазин
Masz już|Owned|Уже есть
Kupione|Bought|Куплено
Ten nóż już masz.|You already have that knife.|Этот нож уже есть.
To już twoje. Amunicja pod R.|Already yours. Ammo on R.|Уже твоё. Патроны на R.
Za mało kasy, kolego.|Not enough cash, pal.|Маловато денег, друг.
Dobry wybór.|Good choice.|Хороший выбор.
jest twój.|is yours.|теперь твой.
Na naboje też trzeba mieć.|Ammo costs money too.|На патроны тоже нужны деньги.
Proszę,|Here,|Держи,
Jesteś na miejscu!|You have arrived!|Ты на месте!
Tej broni jeszcze nie masz|You don’t have that weapon yet|Этого оружия пока нет
Radio jest w aucie|The radio is in the car|Радио в машине
Kliknij, aby złapać mysz|Click to capture the mouse|Кликни, чтобы захватить мышь
przeładowanie…|reloading…|перезарядка…
Pancerz|Armor|Броня
Jedzenie i napoje leczą, papierosy szkodzą.|Food and drinks heal, cigarettes hurt.|Еда и напитки лечат, сигареты вредят.
Masz fazę!|You are wasted!|Тебя развезло!
Zemdlałeś! Szpital:|You passed out! Hospital:|Ты потерял сознание! Больница:
naboi|rounds|патронов
W kaburze:|Holstered:|В кобуре:
W szafie|In wardrobe|В шкафу
Kamizelka lekka|Light vest|Лёгкий жилет
Kamizelka średnia|Medium vest|Средний жилет
Kamizelka ciężka|Heavy vest|Тяжёлый жилет
Wybierz|Choose|Выбрать
Klasyczna|Classic|Классика
Krótka|Short|Короткая
Długa|Long|Длинная
Kucyk|Ponytail|Хвост
Kok|Bun|Пучок
Łysa|Bald|Лысый
Brąz|Brown|Каштановый
Czarny|Black|Чёрный
Blond|Blonde|Блонд
Rudy|Ginger|Рыжий
Różowy|Pink|Розовый
Niebieski|Blue|Синий
Kamizelki|Vests|Бронежилеты
F — kamizelki|F — vests|F — жилеты
F — usiądź na fotelu|F — sit in the chair|F — сесть в кресло
Usiądź na fotelu.|Take a seat in the chair.|Садись в кресло.
Fryzjerka: „Co podać?”|Barber: “What will it be?”|Парикмахер: «Что делаем?»
Na jeża|Buzz cut|Ёжик
Zaczes do tyłu|Slicked back|Зачёс назад
Irokez|Mohawk|Ирокез
Czeska piłkarska|Mullet|Маллет
Męski kok|Man bun|Мужской пучок
Na łyso|Bald|Налысо
Wstań (Esc)|Stand up (Esc)|Встать (Esc)
F — warsztat|F — garage|F — мастерская
Warsztat|Garage|Мастерская
Mechanik: „Co robimy z autem?”|Mechanic: “What are we doing with the car?”|Механик: «Что делаем с машиной?»
Naprawa|Repair|Ремонт
Auto całe|No damage|Цела
Tuning silnika|Engine tuning|Тюнинг двигателя
Nowy lakier|New paint|Новая краска
Neon pod autem|Underglow|Неоновая подсветка
Spoiler|Spoiler|Спойлер`.split('\n')){const[p,e,r]=l.split('|');D[p.trim()]={en:e,ru:r}}
const RX=new RegExp('(?<!\\p{L})('+Object.keys(D).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?!\\p{L})','gu');
let LG='pl';const T=t=>LG=='pl'?t:t.replace(/\s+/g,' ').replace(RX,k=>D[k][LG]);
function trNode(n){if(n.nodeType==3){if(n.nodeValue!==n._out)n._pl=n.nodeValue;const v=T(n._pl);n._out=v;if(v!==n.nodeValue)n.nodeValue=v}else if(n.tagName!='SCRIPT'&&n.tagName!='STYLE'&&n.id!='lang'&&n.id!='llang')n.childNodes.forEach(trNode)}
new MutationObserver(m=>m.forEach(x=>x.type=='characterData'?trNode(x.target):x.addedNodes.forEach(trNode))).observe(document.body,{subtree:true,childList:true,characterData:true});
function setLang(l){LG=l;document.documentElement.lang=l;document.getElementById('feat').hidden=l!='pl';trNode(document.body)}
const $=id=>document.getElementById(id),R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
/* ekran ładowania: trzy rysowane ilustracje */
const ax=$('art').getContext('2d');
function rect(c,x,y,w,h){ax.fillStyle=c;ax.fillRect(x,y,w,h)}
function disc(c,x,y,r){ax.fillStyle=c;ax.beginPath();ax.arc(x,y,r,0,7);ax.fill()}
function palm(x,y,h){rect('#160f29',x-5,y-h,10,h);ax.strokeStyle='#160f29';ax.lineWidth=12;for(let i=0;i<6;i++){const a=i*1.05;ax.beginPath();ax.moveTo(x,y-h);ax.quadraticCurveTo(x+Math.cos(a)*50,y-h-50,x+Math.cos(a)*90,y-h+Math.sin(a)*30);ax.stroke()}}
const me=new Image();let cur=0;
const poly2=(c,p)=>{ax.fillStyle=c;ax.beginPath();p.forEach((q,i)=>i?ax.lineTo(...q):ax.moveTo(...q));ax.closePath();ax.fill();ax.strokeStyle='#0b0b12';ax.lineWidth=5;ax.stroke()};
const wheelA=(x,y,r)=>{disc('#0b0b12',x,y,r);disc('#c9ced6',x,y,r*.45)};
function artTitle(t){ax.font='italic 900 66px Impact,sans-serif';ax.lineJoin='round';ax.lineWidth=14;ax.strokeStyle='#0b0b12';const r=cur!=3,x=r?924:36,y=r?90:170;ax.textAlign=r?'right':'left';ax.strokeText(t,x,y);ax.fillStyle='#fff';ax.fillText(t,x,y);ax.textAlign='left'}
function art(n){cur=n;const [t,a,b]=[['POŚCIG','#3b1f73','#ff8a5c'],['5 GWIAZDEK','#04061a','#3d2a68'],['NAPAD','#0f5f4a','#d9f26b'],['SZEF MIASTA','#e0447a','#ffd23f'],['MOTORÓWKI','#1673c9','#9fe8ff'],['NOCNY RAJD','#1b0b3a','#ff4f87'],['PLAŻA','#ff6a3d','#ffe29a']][n];
const g=ax.createLinearGradient(0,0,0,540);g.addColorStop(0,a);g.addColorStop(1,b);rect(g,0,0,960,540);
if(n==3){for(let i=0;i<24;i+=2){const q=i*Math.PI/12;poly2('#ffffff33',[[700,270],[700+Math.cos(q)*900,270+Math.sin(q)*900],[700+Math.cos(q+.26)*900,270+Math.sin(q+.26)*900]])}
if(me.width){ax.save();ax.beginPath();ax.moveTo(470,0);ax.lineTo(960,0);ax.lineTo(960,540);ax.lineTo(400,540);ax.clip();ax.filter='saturate(1.35) contrast(1.15)';const k=Math.max(560/me.width,540/me.height);ax.drawImage(me,400,0,me.width*k,me.height*k);ax.restore();ax.filter='none';ax.strokeStyle='#0b0b12';ax.lineWidth=14;ax.beginPath();ax.moveTo(470,0);ax.lineTo(400,540);ax.stroke()}artTitle(t);return}
disc('#ffe9a8',720,170,n==1||n==5?40:95);for(let i=0;i<17;i++){const h=60+(i*73+n*41)%170;rect('#1a1033',i*60,360-h,52,h);for(let y=370-h;y<340;y+=22)for(let x=8;x<44;x+=14)if((x+y+i)%3)rect('#ffd23f',i*60+x,y,6,9)}
rect(n==4||n==6?'#1496bb':'#23262d',0,360,960,180);if(n!=4)for(let x=0;x<960;x+=120)rect('#ffd23f',x,475,60,8);palm(60,430,230);palm(905,420,270);
const car=(x,y,c)=>{poly2(c,[[x,y],[x+20,y-50],[x+110,y-60],[x+160,y-105],[x+290,y-105],[x+360,y-55],[x+430,y-45],[x+440,y]]);poly2('#8fe3ff',[[x+165,y-95],[x+220,y-95],[x+220,y-60],[x+130,y-60]]);poly2('#8fe3ff',[[x+235,y-95],[x+285,y-95],[x+335,y-60],[x+235,y-60]]);wheelA(x+95,y,42);wheelA(x+345,y,42)};
if(n==0){car(430,470,'#e63946');for(let i=0;i<5;i++)rect('#fff',150+i*30,380+i*20,200,6)}
if(n==1){poly2('#fff6c244',[[620,200],[420,540],[780,540]]);poly2('#1d4ed8',[[540,180],[600,135],[690,145],[720,180],[690,215],[580,215]]);rect('#0b0b12',440,170,110,14);rect('#0b0b12',480,112,330,8);rect('#0b0b12',640,112,10,30);car(180,490,'#f4f4f4');rect('#ff3b30',345,370,35,16);rect('#2f9bff',382,370,35,16)}
if(n==2){for(let i=0;i<60;i++){const x=(i*157)%900+20,y=130+(i*89)%360;ax.save();ax.translate(x,y);ax.rotate(i);rect('#0b0b12',-32,-17,64,34);rect('#5fd07a',-28,-13,56,26);disc('#d8f5c8',0,0,9);ax.restore()}car(260,490,'#20242b')}
if(n==4){for(const[x,y,c]of[[140,430,'#ffd23f'],[500,500,'#e63946']]){poly2(c,[[x,y-45],[x+260,y-55],[x+370,y-40],[x+300,y],[x+30,y]]);poly2('#fff',[[x+90,y-50],[x+130,y-90],[x+210,y-90],[x+200,y-52]]);for(let i=1;i<5;i++)rect('#fff',x-i*40,y-i*6,45,7)}}
if(n==5){car(90,450,'#22c1c3');car(480,510,'#b45cff')}
if(n==6){rect('#f2d492',0,430,960,110);for(const[x,c]of[[300,'#e63946'],[520,'#2a6fdb'],[730,'#2f9e54']]){rect('#0b0b12',x,400,6,100);poly2(c,[[x-80,420],[x,370],[x+86,420]])}}
artTitle(t)}
me.onload=()=>{if(cur==3)art(3)};me.src=IMG_ME;
const tips=['Podejdź do dowolnego auta i naciśnij F. Zaparkowane są zamknięte.','Naciśnij M, zaznacz cel na mapie i jedź za fioletową linią.','Sklepy znajdziesz na mapie (M). Podejdź do lady i naciśnij F.'];
let sh=-1,t0=performance.now(),ready=false;const LOAD=14000;
const lt=setInterval(()=>{let p=Math.min(100,(performance.now()-t0)/LOAD*100);if(!ready)p=Math.min(p,90);const n=Math.min(6,Math.floor(p/15));if(n!=sh){sh=n;art(n);const cv=$('art');cv.style.animation='none';cv.offsetWidth;cv.style.animation='';$('tip').textContent=tips[n%3]}$('bar').firstChild.style.width=p+'%';$('pct').textContent=Math.floor(p)+'%';if(p>=100){clearInterval(lt);$('start').hidden=false}},100);
/* świat */
const ren=new THREE.WebGLRenderer({antialias:!matchMedia('(pointer:coarse)').matches,powerPreference:'high-performance'});ren.domElement.id='g';const MOB=matchMedia('(pointer:coarse)').matches,lowM=()=>MOB&&document.getElementById('q').value=='0';document.body.prepend(ren.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,1,.2,1200);
const hemi=new THREE.HemisphereLight(0xffffff,0x555566,.7),sun=new THREE.DirectionalLight(0xffffff,.8);
sc.add(hemi,sun,sun.target);sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-80,right:80,top:80,bottom:-80,far:400});
const M=c=>new THREE.MeshLambertMaterial({color:c});
function box(w,h,d,m,x,y,z,par=sc){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;par.add(o);return o}
box(618,2,618,M(0x3b3d45),0,-1,0);box(21,2,618,M(0xf2d492),319.5,-1,0);box(60,2,646,M(0xf2d492),360,-1,0);box(9000,1,9000,M(0x1496bb),0,-1.2,0);for(const[w,d,x,z]of[[14,311,-316,-167.5],[14,311,-316,167.5],[639,14,10.5,-316],[417,14,-100.5,316],[201,14,229.5,316]])box(w,2,d,M(0xf2d492),x,-1.02,z);
const solids=[],winMats=[];
/* pakowanie wielu brył w jedną siatkę z kolorami wierzchołków: dużo szczegółów, mało rysowań */
const V3=THREE.Vector3,prep=g=>g.index?g.toNonIndexed():g;
const GEO={box:prep(new THREE.BoxGeometry(1,1,1)),ball:prep(new THREE.SphereGeometry(1,8,6)),half:prep(new THREE.SphereGeometry(1,10,4,0,Math.PI*2,0,Math.PI/2)),
cyl:prep(new THREE.CylinderGeometry(1,1,1,9)),taper:prep(new THREE.CylinderGeometry(.7,1,1,9)),cone:prep(new THREE.ConeGeometry(1,1,9)),blade:prep(new THREE.ConeGeometry(1,1,3,1,true)),dress:prep(new THREE.CylinderGeometry(.55,1,1,12,1,true)),ring:prep(new THREE.TorusGeometry(1,.14,5,14)),
jacket:prep(new THREE.CylinderGeometry(1,.7,1,24,1,true,.42,Math.PI*2-.84)),beard:prep(new THREE.SphereGeometry(1,20,10,Math.PI*.08,Math.PI*.84,Math.PI*.66,Math.PI*.34)),
sideL:prep(new THREE.SphereGeometry(1,4,8,Math.PI*.01,Math.PI*.13,Math.PI*.46,Math.PI*.24)),sideR:prep(new THREE.SphereGeometry(1,4,8,Math.PI*.86,Math.PI*.13,Math.PI*.46,Math.PI*.24))};
const VC=new THREE.MeshLambertMaterial({vertexColors:true}),VC2=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),NEON=new THREE.MeshBasicMaterial({vertexColors:true});
const tmpO=new THREE.Object3D(),tmpC=new THREE.Color(),tmpV=new V3(),tmpN=new THREE.Matrix3(),tmpM=new THREE.Matrix4();
class Bag{constructor(){this.p=[];this.n=[];this.c=[];this.base=new THREE.Matrix4()}
add(geo,color,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){tmpO.position.set(x,y,z);tmpO.scale.set(sx,sy,sz);tmpO.rotation.set(rx,ry,rz);tmpO.updateMatrix();tmpM.multiplyMatrices(this.base,tmpO.matrix);tmpN.getNormalMatrix(tmpM);tmpC.set(color);
const p=geo.attributes.position,n=geo.attributes.normal;for(let i=0;i<p.count;i++){tmpV.fromBufferAttribute(p,i).applyMatrix4(tmpM);this.p.push(tmpV.x,tmpV.y,tmpV.z);tmpV.fromBufferAttribute(n,i).applyMatrix3(tmpN).normalize();this.n.push(tmpV.x,tmpV.y,tmpV.z);this.c.push(tmpC.r,tmpC.g,tmpC.b)}return this}
box(c,x,y,z,w,h,d,ry=0){return this.add(GEO.box,c,x,y,z,w,h,d,0,ry,0)}
ball(c,x,y,z,r,sx=1,sy=1,sz=1){return this.add(GEO.ball,c,x,y,z,r*sx,r*sy,r*sz)}
cyl(c,x,y,z,r,h){return this.add(GEO.cyl,c,x,y,z,r,h,r)}
mesh(mat=VC,par=sc){if(!this.p.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.computeBoundingSphere();const o=new THREE.Mesh(g,mat);o.castShadow=o.receiveShadow=mat!==NEON;par.add(o);return o}}
const chunks=new Map(),deco=new THREE.Group();sc.add(deco);
function bag(x,z,mat=VC){const k=Math.floor(x/120)+','+Math.floor(z/120)+mat.uuid;let e=chunks.get(k);if(!e)chunks.set(k,e={b:new Bag(),mat});return e.b}
/* elewacje: siatka okien, pasy okien albo wysokie okna z łukiem */
function winTex(base,style){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),e=document.createElement('canvas');e.width=e.height=64;const y=e.getContext('2d');x.fillStyle=base;x.fillRect(0,0,64,64);y.fillRect(0,0,64,64);
for(let i=0;i<4;i++){const top=i*16+3;if(style==1){x.fillStyle='#fff';x.fillRect(0,top-2,64,2);x.fillStyle='#2f6f8f';x.fillRect(0,top,64,9);x.fillStyle='#dff';for(let j=0;j<8;j++)x.fillRect(j*8,top,1,9)}
for(let j=0;j<4;j++){const lit=Math.random()<.5;if(style==0){x.fillStyle='#fff';x.fillRect(j*16+2,top-1,12,12);x.fillStyle='#31597a';x.fillRect(j*16+3,top,10,10);x.fillStyle='#8fd3e8';x.fillRect(j*16+4,top+1,3,4)}
if(style==2){x.fillStyle='#fff';x.beginPath();x.arc(j*16+8,top+4,5,Math.PI,0);x.fill();x.fillRect(j*16+3,top+4,10,8);x.fillStyle='#274a6b';x.beginPath();x.arc(j*16+8,top+4,4,Math.PI,0);x.fill();x.fillRect(j*16+4,top+4,8,7)}
if(lit){y.fillStyle=pick(['#ffd98a','#ffb3d9','#a8f0ff']);y.fillRect(j*16+(style==1?1:4),top+1,style==1?14:8,style==1?8:9)}}}
const t=new THREE.CanvasTexture(c),u=new THREE.CanvasTexture(e);t.wrapS=t.wrapT=u.wrapS=u.wrapT=THREE.RepeatWrapping;const m=new THREE.MeshLambertMaterial({map:t,emissiveMap:u,emissive:0xffffff,emissiveIntensity:0});winMats.push(m);return m}
const pastel=['#f7a8c4','#7fd8d0','#ffe3a3','#c9b6f2','#fff3e6','#9fd0f5','#ffb38a','#b8f0c2'];
const walls=pastel.map((c,i)=>({c,m:winTex(c,i%3)})),roof=M(0x8a8590);
const tops=[];
/* sklepy: kwartał (i,j), róg (a,c), rodzaj */
const waterT=(()=>{const c=document.createElement('canvas');c.width=128;c.height=32;const g=c.getContext('2d');g.fillStyle='rgba(120,210,255,.75)';g.fillRect(0,0,128,32);for(let i=0;i<60;i++){g.fillStyle='rgba(255,255,255,'+(.3+Math.random()*.6)+')';g.fillRect(Math.random()*128,Math.random()*32,6+Math.random()*16,2)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,1);return t})(),waterM=new THREE.MeshBasicMaterial({map:waterT,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide});
const GARAGES=[{x:30,z:270,f:-1},{x:30,z:-270,f:1}];
const SALON={x:150,z:30,s:1,type:'salon',name:'SALON SAMOCHODOWY'};
const blds=[],SHOPS=[
{i:0,j:0,a:-10,c:-10,type:'food',name:'SEAGULL KIOSK',col:'#22c1c3'},
{i:-4,j:4,a:10,c:10,type:'food',name:'BETTY’S MARKET',col:'#ff8a3d'},
{i:3,j:-4,a:-10,c:10,type:'food',name:'WAVE MARKET',col:'#2a6fdb'},
{i:-1,j:0,a:10,c:-10,type:'gun',name:'CALIBER AMMO',col:'#4d5a3a'},
{i:3,j:2,a:10,c:10,type:'gun',name:'DOWNTOWN GUNS',col:'#4d5a3a'},
{i:-4,j:-2,a:-10,c:-10,type:'gun',name:'SWAMP ARMORY',col:'#4d5a3a'},
{i:1,j:4,a:-10,c:10,type:'gun',name:'OCEAN ARMS',col:'#4d5a3a'},
{i:0,j:1,a:-10,c:-10,type:'wear',name:'PALM BOUTIQUE',col:'#ff4f87'},
{i:-3,j:-1,a:10,c:10,type:'wear',name:'OCEAN FASHION',col:'#e83e8c'},
{i:4,j:-1,a:-10,c:-10,type:'wear',name:'SUNSET WEAR',col:'#d6336c'},
{i:1,j:-2,a:10,c:10,type:'hair',name:'BARBER BRICKELL',col:'#1098ad'},
{i:-2,j:3,a:-10,c:10,type:'hair',name:'HAIR SALON VICE',col:'#7b2cbf'}];
SHOPS.push({i:-10,j:0,a:10,c:-10,type:'gun',name:'BROŃ U PERŁY',col:'#6b5a3a'});
for(const s of SHOPS){s.s=Math.sign(s.c);s.x=s.i*60+30+s.a;s.z=s.j*60+30+s.c*1.1}
function inst(geo,m,list){const o=new THREE.InstancedMesh(geo,m,list.length),t=new THREE.Object3D();list.forEach((p,i)=>{t.position.set(p[0],p[1],p[2]);t.rotation.set(0,p[3]||0,0);t.scale.setScalar(p[4]||1);t.updateMatrix();o.setMatrixAt(i,t.matrix)});o.frustumCulled=false;sc.add(o);return o}
/* napisy i znaki rysowane na płótnie */
function paint(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,alphaTest:.3})}
const plane=(w,h,m,x,y,z,ry)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=ry;sc.add(o);return o};
const wallMats={},wins=[[],[]];
function facade(x,z,w,d,h,y0,col){const m=wallMats[col]||(wallMats[col]=new THREE.MeshLambertMaterial({color:col}));const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[m,m,roof,roof,m,m]);o.position.set(x,y0+h/2,z);o.castShadow=o.receiveShadow=true;sc.add(o);
for(let y=7.3;y<y0+h-1.2;y+=3.4){if(y<y0+1.2)continue;for(const[ry,len,off]of[[0,w,d/2],[Math.PI,w,d/2],[Math.PI/2,d,w/2],[-Math.PI/2,d,w/2]]){const n=Math.floor((len-1)/3);for(let i=0;i<n;i++){const u=(i-(n-1)/2)*3;wins[Math.random()<.4?1:0].push([x+Math.sin(ry)*off+Math.cos(ry)*u,y,z+Math.cos(ry)*off-Math.sin(ry)*u,ry])}}}}
function makeWindows(){const c=document.createElement('canvas');c.width=64;c.height=96;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,96);gr.addColorStop(0,'#9fd4f5');gr.addColorStop(1,'#1f4a6e');g.fillStyle=gr;g.fillRect(0,0,64,96);g.fillStyle='#ffffff55';g.beginPath();g.moveTo(8,96);g.lineTo(40,0);g.lineTo(54,0);g.lineTo(22,96);g.fill();g.fillStyle='#eef1f5';g.fillRect(30,0,4,96);g.fillRect(0,34,64,4);
const tex=new THREE.CanvasTexture(c),all=wins[0].concat(wins[1]),add=(geo,m,l)=>{const o=inst(geo,m,l);if(o){o.frustumCulled=false;o.castShadow=false;if(!o.parent)sc.add(o)}};
const frame=new THREE.MeshLambertMaterial({color:0xfbf7ef});add(new THREE.BoxGeometry(1.7,2.2,.14),frame,all);add(new THREE.BoxGeometry(2,.16,.4).translate(0,-1.16,.08),frame,all);
wins.forEach((l,i)=>{const m=new THREE.MeshLambertMaterial({map:tex,emissive:i?0xffc46b:0x000000,emissiveIntensity:[0,.35,1][+$('time').value]});if(i)winMats.push(m);add(new THREE.PlaneGeometry(1.45,1.95).translate(0,0,.09),m,l)})}
function textured(x,z,w,d,h,y0,m){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv;for(let i=0;i<uv.count;i++){const f=i/4|0;uv.setXY(i,uv.getX(i)*(f<2?d:w)/12,uv.getY(i)*h/12+y0/12)}
const o=new THREE.Mesh(g,[m,m,roof,roof,m,m]);o.position.set(x,y0+h/2,z);o.castShadow=o.receiveShadow=true;sc.add(o)}
function balconies(b,x,z,w,d,h){const floors=Math.min(8,Math.floor(h/3)-1),glassy=pick(['#ffffff','#d8f6ff','#ffe1ee']);
for(const s of[-1,1])for(let k=1;k<=floors;k++){const y=k*3+.45,bz=z+s*(d/2+.45),bw=w*.82;b.box('#f7f4ef',x,y,bz,bw,.16,.9);b.box(glassy,x,y+.95,z+s*(d/2+.86),bw,.08,.08);
for(let i=0;i<=4;i++)b.box('#cfd3dc',x-bw/2+i*bw/4,y+.5,z+s*(d/2+.86),.07,.9,.07);for(const e of[-1,1])b.box(glassy,x+e*bw/2,y+.95,bz,.08,.08,.9);
if(Math.random()<.18){b.cyl('#c96f4a',x+R(-bw/3,bw/3),y+.3,bz,.18,.4);b.ball('#3fae62',x+R(-bw/3,bw/3),y+.55,bz,.3)}}}
function building(x,z,w,d,h){const k=pick(walls),b=bag(x,z),type=Math.random(),H=h>26?h*.7:h;
const wc=pick(['#f4c7b8','#bfe3df','#f3e3b0','#d9cdf0','#f2f0ea','#c9d8ee','#e9b9a0']);facade(x,z,w,d,H,0,wc);let top=H,tw=w,td=d;
if(h>26){tw=w*.72;td=d*.72;facade(x,z,tw,td,h-H,H,wc);top=h;b.box('#fff',x,H+.2,z,w+.5,.4,d+.5);b.cyl('#d9dce6',x,top+4,z,.16,8);bag(x,z,NEON).ball('#ff3355',x,top+8,z,.35);
const n=bag(x,z,NEON),col=pick(['#ff4f87','#22e0e6','#b46bff']);for(const sx of[-1,1])for(const sz of[-1,1])n.box(col,x+sx*(tw/2+.05),H+(h-H)/2,z+sz*(td/2+.05),.18,h-H,.18)}
b.box('#fff',x,top+.25,z,tw+.5,.5,td+.5);
if(type<.65)balconies(b,x,z,w,d,H);
else if(type<.8){for(const s of[-1,1])for(const f of[-1,1])b.box('#fff',x+s*w*.28,(H+2.9)/2,z+f*(d/2+.07),.28,H-2.9,.14);b.box(pick(pastel),x,H+1.4,z,w*.3,2.2,d*.3)}
for(let y=5.6;y<H-1;y+=3.4){for(const e of[-1,1]){b.box('#fff6ea',x,y,z+e*(d/2+.2),w+.5,.14,.45);b.box('#fff6ea',x+e*(w/2+.2),y,z,.45,.14,d+.1)}}
{const t=pick(['#ff7a8a','#35c3c9','#ffd23f','#9b7bff']);for(const e of[-1,1]){b.box(t,x,3.5,z+e*(d/2+.1),w+.25,.35,.2);b.box(t,x+e*(w/2+.1),3.5,z,.2,.35,d);for(const k of[-.5,0,.5])b.box(t,x+k,H/2+3,z+e*(d/2+.25),.22,H-4,.3);b.box('#fff',x,H+1,z+e*(d/2-.2),w*.45,1.1,.3);b.box(t,x,H+1.75,z+e*(d/2-.2),w*.25,.45,.32)}
b.box('#aab0bd',x+w*.22,top+1,z-d*.18,1.6,1,1.2);b.box('#777f8f',x+w*.22,top+1.56,z-d*.18,1.2,.1,.8);b.cyl('#8a5a3b',x-w*.22,top+1.3,z+d*.15,.8,1.6);b.cyl('#555c68',x-w*.22,top+2.2,z+d*.15,.9,.2)}
entrances(b,x,z,w,d);tops.push([x+R(-2,2),top+1,z+R(-2,2),R(0,3)]);blds.push({x,z,w:w/2,d:d/2,h:top});solids.push({x,z,w:w/2,d:d/2,h:top})}
/* drzwi wejściowe z każdej strony: rama, skrzydła, klamki, daszek, schodek, lampka i domofon */
function entrances(b,x,z,w,d){const main=pick(['#7a4a2b','#1f5f73','#8c2f45','#2f3b55','#2e6b4a']),canopy=pick(['#ff4f87','#22c1c3','#ffd23f','#ffffff','#e6532e']),lit=bag(x,z,NEON);
[[0,1,d],[Math.PI,-1,d],[Math.PI/2,1,w],[-Math.PI/2,-1,w]].forEach(([ry,s,depth],i)=>{const along=i>1,off=depth/2;
const put=(B_,c,lx,y,out,ww,hh,dd)=>B_.box(c,x+(along?s*(off+out):lx),y,z+(along?lx:s*(off+out)),along?dd:ww,hh,along?ww:dd);
const dbl=i<2,dw=dbl?2.6:1.5;
put(b,'#f7f4ef',0,1.7,.04,dw+.4,3,.12);for(const e of dbl?[-1,1]:[0]){const lx=e*dw/4,lw=dbl?dw/2-.08:dw;put(b,main,lx,1.6,.12,lw,2.7,.1);put(b,'#bfeaff',lx,2.25,.19,lw*.6,.9,.05);put(b,'#2a2230',lx,.95,.18,lw*.6,.8,.04);put(b,'#e0b84a',dbl?e*.14:.5,1.55,.24,.09,.3,.08)}
put(b,canopy,0,3.4,.55,dw+1,.14,1.1);put(b,'#b9bec7',0,.36,.55,dw+.6,.14,1.1);put(lit,'#ffe9a8',0,3.27,.6,.5,.08,.3);put(b,'#2a2f3a',dw/2+.4,1.6,.1,.22,.36,.08);put(lit,'#7dff9b',dw/2+.4,1.68,.15,.06,.06,.03)})}
/* roślinność */
const frondGeo=(()=>{const g=new THREE.PlaneGeometry(1,1,8,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getX(i)+.5,v=p.getY(i),wid=Math.sin(Math.PI*Math.min(.96,t*.9+.08))*(1-(Math.round(t*8)%2)*.28);p.setXYZ(i,t,-t*t*.55+Math.sin(t*3)*.22-Math.abs(v)*.2*wid,v*wid)}g.computeVertexNormals();return prep(g)})();
function tree(x,z,h=R(8,12)){if(Math.abs(x+640)<22&&Math.abs(z+48)<19||Math.abs(x+563)<13&&z<-6&&z>-42)return;const b=bag(x,z),g=bag(x,z,VC2),lx=R(-1,1),lz=R(-1,1),n=7;let tx=x,tz=z;
for(let i=0;i<n;i++){const t=(i+.5)/n;tx=x+lx*t*t;tz=z+lz*t*t;b.add(GEO.taper,i%2?'#8a5a3b':'#a06d45',tx,t*h,tz,.42-t*.2,h/n*1.04,.42-t*.2,lz*t*.2,0,-lx*t*.2)}
const ex=x+lx,ez=z+lz;for(let i=0;i<9;i++){const a=i*.698+R(-.15,.15),len=R(3.6,4.8);g.add(frondGeo,i%2?'#1f8a4c':'#38b063',ex,h+R(-.1,.3),ez,len,len*R(.7,1.1),1.5,0,a,R(-.05,.3))}
for(let i=0;i<3;i++)b.ball('#7a4a22',ex+Math.cos(i*2.1)*.35,h-.25,ez+Math.sin(i*2.1)*.35,.27);solids.push({x,z,w:.4,d:.4})}
