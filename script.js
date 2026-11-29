(()=>{
const CFG={phone:"0569028951",intl:"966569028951",fb:"https://www.facebook.com/share/17UzqgSwiu/",works:12};
const $=(s,e=document)=>e.querySelector(s);
const $$=(s,e=document)=>[...e.querySelectorAll(s)];
const P={
leaf:'<path d="M5 19C5 10 10 4 20 4c0 9-5 15-14 15z"/><path d="M5 19l9-9"/>',
grass:'<path d="M3 20h18"/><path d="M6 20c0-4 0-7-1-10M10 20c0-6 1-10 2-14 1 4 2 8 2 14M18 20c0-3-1-6-2-8"/>',
palm:'<path d="M12 21V10"/><path d="M12 10c-3-4-7-4-9-2 3 0 6 1 9 2zM12 10c3-4 7-4 9-2-3 0-6 1-9 2zM12 10c0-4 1-6 3-7-1 3-1 5-3 7zM12 10c0-4-1-6-3-7 1 3 1 5 3 7z"/>',
drop:'<path d="M12 2.7s6 6.3 6 10.8a6 6 0 01-12 0c0-4.5 6-10.8 6-10.8z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>',
sparkle:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
chat:'<path d="M21 12a8 8 0 01-11.6 7.1L3 21l1.9-5.4A8 8 0 1121 12z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1"/>',
glass:'<path d="M3 21V9l9-6 9 6v12z"/><path d="M3 14h18M12 9v12"/>',
shade:'<path d="M3 12a9 9 0 0118 0z"/><path d="M12 12v7a2 2 0 01-4 0"/>',
fence:'<path d="M4 21V6M9 21V6M14 21V6M19 21V6M2 10h20M2 17h20"/>',
pergola:'<path d="M2 6h20M4 6v15M20 6v15M7 6v4M12 6v4M17 6v4"/>',
tiles:'<path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>',
building:'<path d="M5 21V5h10v16M15 9h4v12M8 9h4M8 13h4M8 17h4"/>',
tree:'<path d="M12 21v-6"/><path d="M12 15c-4 0-6-3-6-6a6 6 0 0112 0c0 3-2 6-6 6z"/>',
gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l-3 6 6 12 6-12-3-6"/>'
};
const ic=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(P[n]||'')+'</svg>';
const tel='tel:+'+CFG.intl;
const wa='https://wa.me/'+CFG.intl;
const items=[['home','الرئيسية'],['about','من نحن'],['services','خدماتنا'],['works','أعمالنا'],['areas','مناطقنا'],['reviews','آراء العملاء'],['faq','أسئلة شائعة'],['contact','تواصل معنا']];
const svc=['تنسيق حدائق','غرف زجاجية','نوافير وشلالات','سواتر','مظلات','عشب صناعي','ثيل طبيعي','برجولات وجلسات خارجية','شبكات الري','زراعة النخيل والأشجار','إضاءة الحدائق','صيانة الحدائق والتقليم','تبليط وممرات','حدائق الأسطح والتراسات','الاستراحات والمزارع'];
const kw=['تنسيق حدائق جدة','غرف زجاجية','نوافير وشلالات','سواتر','مظلات','عشب صناعي','ثيل طبيعي','برجولات وجلسات','شبكات ري','زراعة نخيل','إضاءة حدائق','تبليط وممرات','حدائق أسطح','صيانة حدائق'];

const sprite=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#52e0d4"/><stop offset="1" stop-color="#0e9aa7"/></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9c6e"/><stop offset="1" stop-color="#ff7b5c"/></linearGradient></defs>
<symbol id="lg" viewBox="0 0 48 48"><path d="M13 5h22l11 14-22 25L2 19z" fill="url(#g1)"/><path d="M2 19h44M13 5l-4 14 15 25M35 5l4 14-15 25M18 5l6 14 6-14" stroke="#fff" stroke-opacity=".75" stroke-width="1.6" stroke-linejoin="round" fill="none"/><path d="M24 19l-6-14h12z" fill="url(#g2)" opacity=".9"/></symbol>
<symbol id="ph" viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"/></symbol>
<symbol id="wa" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></symbol></svg>`;
const header=`<header id="hd"><div class="hd-in">
<a class="brand" href="#home" aria-label="الفيروز لتنسيق الحدائق"><span class="logo"><svg viewBox="0 0 48 48"><use href="#lg"/></svg></span><span class="bt"><b>الفيروز</b><small>لتنسيق الحدائق • جدة</small></span></a>
<nav class="nav" id="nav" aria-label="القائمة الرئيسية">${items.map((i,k)=>`<a href="#${i[0]}"${k===0?' class="on"':''}>${i[1]}</a>`).join('')}</nav>
<a class="callbtn" href="${tel}" aria-label="اتصال"><svg viewBox="0 0 24 24"><use href="#ph"/></svg><span>${CFG.phone}</span></a>
<button class="burger" id="bg" aria-label="القائمة" aria-expanded="false"><span></span><span></span><span></span></button>
</div></header><div class="ov" id="ov"></div>`;
const footer=`<footer><div class="wrap">
<div class="ft-grid">
<div><div class="brand"><span class="logo"><svg viewBox="0 0 48 48"><use href="#lg"/></svg></span><span class="bt"><b>الفيروز</b><small>لتنسيق الحدائق • جدة</small></span></div><p class="fd">نقدم في جدة خدمات تنسيق الحدائق والغرف الزجاجية والنوافير والشلالات والسواتر والمظلات والعشب الصناعي والثيل الطبيعي والبرجولات وشبكات الري والإضاءة وصيانة الحدائق، بإتقان وتعامل راقٍ.</p></div>
<div><h4>روابط سريعة</h4><ul>${items.map(i=>`<li><a href="#${i[0]}">${i[1]}</a></li>`).join('')}</ul></div>
<div><h4>خدماتنا</h4><ul>${svc.map(s=>`<li><a href="#services">${s}</a></li>`).join('')}</ul></div>
<div><h4>بيانات التواصل</h4><ul><li><a class="ltr" href="${tel}">${CFG.phone}</a></li><li><a href="${wa}" target="_blank" rel="noopener">واتساب</a></li><li>جدة – المملكة العربية السعودية</li><li>الحمدانية • السلامة • الصفا • الأجاويد • السنابل • الأمير فواز • المروة</li></ul></div>
</div>
<p class="seo">تنسيق حدائق جدة • غرف زجاجية جدة • تركيب مظلات جدة • سواتر جدة • عشب صناعي جدة • نوافير وشلالات • ثيل طبيعي • برجولات وجلسات خارجية • شبكات ري • إضاءة حدائق • حدائق أسطح • تنسيق استراحات ومزارع • تنسيق حدائق حي الحمدانية والسلامة والصفا والأجاويد والسنابل والأمير فواز والمروة</p>
<div class="cp"><p>جميع الحقوق محفوظة © 2026 الفيروز لتنسيق الحدائق</p><p>تصميم وبرمجة <a href="${CFG.fb}" target="_blank" rel="noopener">GMTWeb</a></p></div>
</div></footer>
<div class="fl"><a class="fb wa" href="${wa}" target="_blank" rel="noopener" aria-label="واتساب"><svg viewBox="0 0 24 24"><use href="#wa"/></svg></a><a class="fb cl" href="${tel}" aria-label="اتصال"><svg viewBox="0 0 24 24"><use href="#ph"/></svg></a></div>`;
document.body.insertAdjacentHTML('afterbegin',sprite+header);
document.body.insertAdjacentHTML('beforeend',footer);

$('#trk').innerHTML=[...kw,...kw].map(k=>`<span>${k}</span>`).join('');
const mg=$('#mg');
if(mg){
const ph=[
'007_y','008_y','009_y','010_y','011_y','012_y','013_y','014_y','016_y','017_y',
'018_y (1)','018_y','019_y','020_y','021_y','022_y (1)','022_y','023_y','024_y','025_y',
'026_y','027_y','028_y','029_y','030_y','031_y','032_y','033_x','034_y','035_y',
'036_y','037_x','038_x','039_x','040_x','041_x','042_y','044_x','045_x','046_x',
'047_y','048_x'
];
const SHOW=11,STEP=12;
mg.insertAdjacentHTML('beforeend',ph.map((n,i)=>`<button class="mi gi${i<SHOW?' rev':' hid'}"${i<SHOW?' data-a="zoom" data-d="'+(i%3)+'"':''} aria-label="عرض الصورة"><img src="${encodeURI('images/photo_5789576715301491'+n+'.jpg')}" alt="من أعمال الفيروز لتنسيق الحدائق في جدة" loading="lazy"></button>`).join(''));
const more=$('#mgm');
const left=()=>$$('.gi.hid',mg);
const sync=()=>{if(!left().length)more.parentElement.style.display='none'};
more.addEventListener('click',()=>{
left().slice(0,STEP).forEach((el,k)=>{
el.classList.remove('hid');
el.classList.add('pop');
el.style.animationDelay=(k*0.05)+'s';
});
sync();
});
sync();
}

$$('.req').forEach(a=>{
a.href=wa+'?text='+encodeURIComponent('السلام عليكم، أريد الاستفسار عن خدمة '+a.dataset.s);
a.target='_blank';
a.rel='noopener';
});

$$('[data-ic]').forEach(e=>{e.innerHTML=ic(e.dataset.ic)});

const hd=$('#hd'),nav=$('#nav'),bg=$('#bg'),ov=$('#ov');
const links=$$('#nav a');
links.forEach((a,i)=>a.style.setProperty('--i',i));
const setMenu=o=>{
nav.classList.toggle('open',o);
ov.classList.toggle('show',o);
bg.classList.toggle('x',o);
bg.setAttribute('aria-expanded',String(o));
document.body.classList.toggle('lock',o);
};
bg.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
ov.addEventListener('click',()=>setMenu(false));
links.forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>1180)setMenu(false)});
const onScroll=()=>hd.classList.toggle('sc',scrollY>20);
onScroll();
addEventListener('scroll',onScroll,{passive:true});

const spy=new IntersectionObserver(es=>{
es.forEach(en=>{
if(en.isIntersecting){
const key=en.target.dataset.nav||en.target.id;
links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+key));
}
});
},{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(s=>spy.observe(s));

const rv=new IntersectionObserver(es=>{
es.forEach(en=>{
if(en.isIntersecting){
const t=en.target;
t.classList.add('in');
rv.unobserve(t);
setTimeout(()=>t.classList.remove('rev','in'),1900);
}
});
},{threshold:.1});
$$('.rev').forEach(el=>rv.observe(el));

$$('.fq-i button').forEach(b=>{
b.addEventListener('click',()=>{
const it=b.parentElement,p=b.nextElementSibling,open=it.classList.contains('open');
$$('.fq-i.open').forEach(o=>{
o.classList.remove('open');
o.lastElementChild.style.maxHeight=null;
o.firstElementChild.setAttribute('aria-expanded','false');
});
if(!open){
it.classList.add('open');
p.style.maxHeight=p.scrollHeight+'px';
b.setAttribute('aria-expanded','true');
}
});
});

const gi=$$('.gi');
if(gi.length){
const lb=document.createElement('div');
lb.className='lb';
lb.innerHTML='<button class="lc" aria-label="إغلاق">×</button><button class="ln" aria-label="التالي">‹</button><button class="lp" aria-label="السابق">›</button><img alt="">';
document.body.appendChild(lb);
let cur=0;
const show=i=>{
cur=(i+gi.length)%gi.length;
$('img',lb).src=gi[cur].querySelector('img').src;
lb.classList.add('show');
document.body.classList.add('lock');
};
const hide=()=>{
lb.classList.remove('show');
document.body.classList.remove('lock');
};
gi.forEach((g,i)=>g.addEventListener('click',()=>show(i)));
$('.lc',lb).addEventListener('click',hide);
$('.ln',lb).addEventListener('click',()=>show(cur+1));
$('.lp',lb).addEventListener('click',()=>show(cur-1));
lb.addEventListener('click',e=>{if(e.target===lb)hide()});
addEventListener('keydown',e=>{
if(!lb.classList.contains('show'))return;
if(e.key==='Escape')hide();
if(e.key==='ArrowLeft')show(cur+1);
if(e.key==='ArrowRight')show(cur-1);
});
}
})();