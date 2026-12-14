const L=document.documentElement.lang,PHONE='+996706255258';
document.querySelectorAll('.lang a').forEach(a=>a.addEventListener('click',()=>localStorage.setItem('lang',a.getAttribute('href').split('/')[1])));
const nav=document.getElementById('nav');document.getElementById('bg').onclick=()=>nav.classList.toggle('open');
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
const hd=document.querySelector('header.site');const sc=()=>hd.classList.toggle('solid',scrollY>40);sc();addEventListener('scroll',sc,{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button,.mgrp').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.getElementById(b.dataset.t).classList.add('on')});
const f=document.getElementById('bk');if(f){const d=f.querySelector('[name=date]');d.min=new Date().toISOString().slice(0,10);
f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
const m=`Altyn Kumara — booking [${L}]\n${v.name}, ${v.phone}\n${v.date} ${v.time}, ${v.guests}\n${v.note||''}`;
open(`https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(m)}`,'_blank')}}
