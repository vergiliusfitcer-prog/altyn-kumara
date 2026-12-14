const PHONE='+996706255258',PHONE_FMT='+996 706 255 258',ADDR_Q='Altyn Kumara, Przhevalskogo 105A, Karakol';
const T={
ru:{n_home:'Главная',n_menu:'Меню',n_about:'О нас',n_gal:'Галерея',n_book:'Бронь',book:'Забронировать',call:'Позвонить',
h_eye:'Каракол · Иссык-Куль',h_t:'Золото <em>вечернего</em> огня',h_p:'Шашлык на углях, бешбармак и кухня Центральной Азии — в самом сердце Каракола. Для своих и для тех, кто приехал за горами.',
st1:'рейтинг Google',st2:'отзывов на картах',st3:'видов шашлыка',menu_see:'Смотреть меню',
w_eye:'Почему мы',w_t:'Вкус, ради которого <em>возвращаются</em>',
w1:'Огонь и угли',w1p:'Более 10 видов шашлыка, приготовленного на живом огне — главная гордость кухни.',
w2:'Национальная и европейская кухня',w2p:'Бешбармак, курдак, мати — и привычные салаты, десерты и свежее пиво.',
w3:'Для семьи и друзей',w3p:'Просторный зал, летняя веранда, детям рады. Бронь столика — в один клик.',
s_eye:'Фирменное',s_t:'Что заказать <em>в первую очередь</em>',
d1:'Шашлык с углей',d1p:'Баранина, говядина, курица, люля — на выбор, с луком и лепёшкой.',d2:'Бешбармак',d2p:'Классика кыргызского стола: мясо, домашняя лапша, бульон.',d3:'Курдак',d3p:'Жареное мясо с картофелем по-кыргызски, как дома.',d4:'Салат из древесных грибов и свёклы',d4p:'Свежий, яркий, лёгкий — любимый у гостей.',d5:'Мати',d5p:'Паровые лепёшки-пирожки с начинкой — местная особенность.',d6:'Десерты и напитки',d6p:'Домашние десерты, чай, вино, коктейли и разливное пиво.',
tag_hit:'хит',tag_nat:'нац. кухня',tag_sal:'салат',tag_drink:'бар',
t_eye:'Туристам',t_t:'Первый раз в <em>Караколе</em>?',t_p:'Мы в 5 минутах от центра, рядом с Пржевальского. Меню на русском и английском, помогаем выбрать блюда и подскажем маршрут: Ущелье Джеты-Огуз, Ак-Суу, Алтын-Арашан, Каракол ски.',
rev_eye:'Гости говорят',r1:'«Хорошее место для семьи, уютно, еда разнообразная и вкусная».',r2:'«Бешбармак приготовлен отлично, персонал внимательный».',r3:'«Быстрая подача, приятная веранда, порции большие».',
cta_t:'Накроем стол к <em>вашему</em> приходу',cta_p:'Напишите нам — подтвердим бронь в WhatsApp в течение нескольких минут.',
m_t:'Наше <em>меню</em>',m_p:'Основные позиции кухни. Актуальные цены и сезонные блюда уточняйте у официанта.',
c1:'Шашлык',c2:'Нац. кухня',c3:'Салаты',c4:'Десерты и напитки',
m_note:'Цены на сайте не указаны намеренно: будут добавлены владельцем после согласования.',
a_t:'История <em>«Золотого»</em> вечера',a_p1:'«Алтын Кумара» — «золотая ваза / золотой кубок». Так гость, пришедший с гор, должен чувствовать себя за нашим столом: сытым, согретым и желанным.',a_p2:'Мы работаем в Караколе на Пржевальского, 105А: для местных семей, свадеб и дней рождения, и для путешественников, которые идут к озеру и в горы.',
a_f1:'Живой огонь',a_f2:'Гостеприимство',a_f3:'Честные порции',
g_t:'<em>Атмосфера</em> и вкус',g_p:'Фотографии заведения. Сейчас здесь макеты — в финальной версии будут настоящие фото и видео из Instagram.',
b_t:'Бронь <em>столика</em>',b_p:'Заполните форму — откроется WhatsApp с готовым сообщением.',
f_name:'Имя',f_phone:'Телефон',f_date:'Дата',f_time:'Время',f_guests:'Гостей',f_note:'Пожелания',f_send:'Отправить в WhatsApp',
i_addr:'Адрес',i_addr_v:'ул. Пржевальского, 105А, Каракол',i_hours:'Часы',i_hours_v:'ежедневно 10:00 – 22:00',i_tel:'Телефон',i_pay:'Оплата',i_pay_v:'наличные / карта (уточняйте)',
foot:'Каракол, Кыргызстан'},
en:{n_home:'Home',n_menu:'Menu',n_about:'About',n_gal:'Gallery',n_book:'Book',book:'Book a table',call:'Call',
h_eye:'Karakol · Issyk-Kul',h_t:'The glow of <em>evening</em> fire',h_p:'Charcoal shashlik, beshbarmak and Central Asian comfort food in the heart of Karakol. For locals — and for anyone coming down from the mountains.',
st1:'Google rating',st2:'reviews on maps',st3:'kinds of shashlik',menu_see:'View menu',
w_eye:'Why us',w_t:'The taste people <em>come back</em> for',
w1:'Fire & charcoal',w1p:'10+ kinds of shashlik grilled over live coals — the heart of our kitchen.',
w2:'National & European',w2p:'Beshbarmak, kurdak, mati — plus familiar salads, desserts and draft beer.',
w3:'Families & friends',w3p:'A roomy hall, a summer terrace, kids welcome. Booking takes one tap.',
s_eye:'Signature',s_t:'What to order <em>first</em>',
d1:'Charcoal shashlik',d1p:'Lamb, beef, chicken or lyulya — served with onion and fresh flatbread.',d2:'Beshbarmak',d2p:'The classic Kyrgyz feast: tender meat, house-made noodles, broth.',d3:'Kurdak',d3p:'Pan-fried meat and potatoes, Kyrgyz home style.',d4:'Wood-ear mushroom & beet salad',d4p:'Fresh, bright and light — a guest favourite.',d5:'Mati',d5p:'Steamed stuffed buns, a local specialty.',d6:'Desserts & drinks',d6p:'House desserts, tea, wine, cocktails and draft beer.',
tag_hit:'bestseller',tag_nat:'national',tag_sal:'salad',tag_drink:'bar',
t_eye:'For travellers',t_t:'First time in <em>Karakol</em>?',t_p:'We are a short walk from the centre on Przhevalskogo. Menu in English and Russian, and we are happy to help you order and plan trips: Jeti-Ögüz, Ak-Suu, Altyn-Arashan and Karakol ski.',
rev_eye:'Guests say',r1:'“A good family place — cosy, with varied and tasty food.”',r2:'“The beshbarmak was excellent and the staff attentive.”',r3:'“Quick service, a lovely terrace, big portions.”',
cta_t:'We will set the table <em>for you</em>',cta_p:'Message us and we will confirm your booking on WhatsApp within minutes.',
m_t:'Our <em>menu</em>',m_p:'The core of our kitchen. Please ask your waiter for current prices and seasonal dishes.',
c1:'Shashlik',c2:'National',c3:'Salads',c4:'Desserts & drinks',
m_note:'Prices are intentionally left out and will be added by the owner.',
a_t:'The story of a <em>golden</em> evening',a_p1:'“Altyn Kumara” means “golden vessel”. It is how a guest coming down from the mountains should feel at our table: fed, warm and welcome.',a_p2:'We are on Przhevalskogo 105A in Karakol — for local families, weddings and birthdays, and for travellers heading to the lake and the peaks.',
a_f1:'Live fire',a_f2:'Hospitality',a_f3:'Honest portions',
g_t:'<em>Atmosphere</em> & taste',g_p:'Venue photos. These are placeholders for now — the final version will carry real photos and videos from Instagram.',
b_t:'Book a <em>table</em>',b_p:'Fill in the form — WhatsApp opens with the message ready to send.',
f_name:'Name',f_phone:'Phone',f_date:'Date',f_time:'Time',f_guests:'Guests',f_note:'Notes',f_send:'Send via WhatsApp',
i_addr:'Address',i_addr_v:'Przhevalskogo 105A, Karakol',i_hours:'Hours',i_hours_v:'daily 10:00 – 22:00',i_tel:'Phone',i_pay:'Payment',i_pay_v:'cash / card (please confirm)',
foot:'Karakol, Kyrgyzstan'}};
let L=localStorage.getItem('lang')||((navigator.language||'').startsWith('ru')?'ru':'en');
const pages=[['index.html','n_home'],['menu.html','n_menu'],['about.html','n_about'],['gallery.html','n_gal'],['contacts.html','n_book']];
const cur=location.pathname.split('/').pop()||'index.html';
const mark='<svg class="i" viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="#d9a441" stroke-width="1.5"><path d="M6 10h20l-3 14a4 4 0 0 1-4 3h-6a4 4 0 0 1-4-3zM11 10c0-4 2-5 5-7 3 2 5 3 5 7"/></svg>';
document.body.insertAdjacentHTML('afterbegin',`<header class="site"><div class="wrap"><a class="logo" href="index.html">${mark}<span>Altyn <b>Kumara</b></span></a>
<nav class="main" id="nav">${pages.map(p=>`<a href="${p[0]}" class="${cur===p[0]?'on':''}" data-i="${p[1]}"></a>`).join('')}</nav>
<div style="display:flex;gap:.7rem;align-items:center"><div class="lang"><button data-l="ru">RU</button><button data-l="en">EN</button></div><button class="burger" id="bg" aria-label="menu">☰</button></div></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer class="site"><div class="wrap"><div><div class="logo">Altyn <b>Kumara</b></div><p data-i="foot"></p></div><div><p>${PHONE_FMT}</p><p><a href="https://www.instagram.com/p/DV5jp6FjBN2/" target="_blank" rel="noopener">Instagram</a> · <a href="https://www.facebook.com/AltynKumara/" target="_blank" rel="noopener">Facebook</a></p></div></div></footer>
<div class="mbar"><a href="tel:${PHONE}" data-i="call"></a><a class="f" href="contacts.html" data-i="book"></a></div>`);
function apply(){document.documentElement.lang=L;document.querySelectorAll('[data-i]').forEach(e=>{e.innerHTML=T[L][e.dataset.i]||''});document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===L))}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{L=b.dataset.l;localStorage.setItem('lang',L);apply()});
apply();
const nav=document.getElementById('nav');document.getElementById('bg').onclick=()=>nav.classList.toggle('open');
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
const hd=document.querySelector('header.site');const sc=()=>hd.classList.toggle('solid',scrollY>40);sc();addEventListener('scroll',sc,{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button,.mgrp').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.getElementById(b.dataset.t).classList.add('on')});
const f=document.getElementById('bk');if(f){const d=f.querySelector('[name=date]');d.min=new Date().toISOString().slice(0,10);
f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
const m=`Altyn Kumara — ${L==='ru'?'бронь':'booking'}\n${v.name}, ${v.phone}\n${v.date} ${v.time}, ${v.guests}\n${v.note||''}`;
open(`https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(m)}`,'_blank')}}
