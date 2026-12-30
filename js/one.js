const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const track=(n,d={})=>{(window.dataLayer=window.dataLayer||[]).push({event:n,...d});if(window.fbq)fbq('trackCustom',n,d)};
const keep=(k,v)=>{try{if(v!==undefined)localStorage.setItem('ab_'+k,v);return localStorage.getItem('ab_'+k)}catch(x){return null}};
const S=[[[0.1, "your"], [0.34, "safe"], [0.98, "job"], [1.63, "is"]], [[1.87, "one"], [2.19, "meeting"], [2.5, "away"], [2.92, "from"]], [[3.32, "not"], [3.89, "existing."]], [[4.68, "Layoffs"], [5.1, "don't"], [5.34, "care"], [5.66, "how"]], [[5.9, "good"], [6.15, "you"], [6.32, "are."]], [[6.65, "One"], [6.87, "income"], [7.68, "is"], [7.78, "a"]], [[7.86, "single"], [8.42, "point"], [8.89, "of"], [8.97, "failure."]], [[9.86, "Start"], [10.6, "a"], [10.68, "second"], [11.23, "one"]], [[11.64, "this"], [12.27, "year."]], [[12.67, "One"], [12.99, "income"], [13.64, "is"], [13.74, "a"]], [[13.9, "risk,"]], [[14.61, "not"], [14.96, "a"], [15.23, "plan."]], [[15.71, "Work"], [15.97, "for"], [16.18, "40"], [16.99, "years"]], [[17.33, "so"], [17.48, "you"], [17.58, "can"], [17.8, "finally"]], [[18.31, "live"], [18.55, "at"], [18.63, "65."]], [[19.37, "Who"], [19.54, "agreed"], [19.86, "to"], [19.96, "that?"]], [[20.62, "The"], [20.78, "default"], [21.33, "life"], [21.53, "sells"]], [[21.99, "you"], [22.16, "a"], [22.24, "future"], [22.62, "you"]], [[22.74, "might"], [22.9, "not"], [23.19, "even"], [23.43, "get."]], [[24.17, "Build"], [24.48, "the"], [24.72, "income"], [25.38, "that"]], [[25.54, "buys"], [25.87, "your"], [26.03, "time"], [26.43, "back."]], [[26.75, "Design"], [27.22, "a"], [27.24, "life"], [27.58, "you"]], [[27.96, "don't"], [28.37, "need"], [28.5, "a"], [28.53, "vacation"]], [[29.16, "from."]], [[29.82, "Don't"], [30.06, "wait"], [30.3, "40"], [30.86, "years"]], [[31.17, "to"], [31.25, "start"], [31.59, "living."]], [[31.93, "Start"], [32.3, "today."]]];
/* films play quietly while on screen; one at a time with sound */
const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.muted&&e.target.pause()),{rootMargin:'60px'});
$$('video').forEach(v=>seen.observe(v));
$$('.snd').forEach(b=>{const v=$('video',b.parentNode),off=b.textContent;b.onclick=()=>{if(v.muted){$$('.snd').forEach(o=>{if(o!==b&&o.on)o.click()});b.on=true;v.muted=false;v.currentTime=0;v.play();b.textContent='Mute';track('TurnedSoundOn')}else{b.on=false;v.muted=true;b.textContent=off}}});
const words=$('.words');if(words){const v=$('video',words.parentNode),go=()=>{let s='';for(const g of S)if(g[0][0]<=v.currentTime)s=g.map(l=>l[1]).join(' ');if(words.textContent!==s)words.textContent=s};v.addEventListener('timeupdate',go);go();/* sound on: the cover words step aside and I talk */v.addEventListener('volumechange',()=>words.closest('section').classList.toggle('loud',!v.muted))}
/* the real calendar, right on the page */
/* so every booking says where it came from: the ad or link they used, and the page they booked on */
const from=()=>{const q=new URLSearchParams(location.search);let a={};try{a=JSON.parse(sessionStorage.getItem('ab_from')||'{}');if(q.get('utm_source')){a={utmSource:q.get('utm_source')};if(q.get('utm_campaign'))a.utmCampaign=q.get('utm_campaign');sessionStorage.setItem('ab_from',JSON.stringify(a))}}catch(x){}return{utmSource:'work-page',...a,utmMedium:location.pathname.split('/').pop().replace(/^index|\.html$/g,'')||'home'}};from();
const cal=$('.cal');const openCal=()=>{const s=document.createElement('script');s.src='https://assets.calendly.com/assets/external/widget.js';
 s.onload=()=>Calendly.initInlineWidget({url:AB.calendly+'?hide_event_type_details=1&hide_gdpr_banner=1&background_color=fffdf7&primary_color=b8321f&text_color=1a1611',parentElement:cal,utm:from()});
 s.onerror=()=>{cal.innerHTML='<p style="padding:40px;text-align:center"><a href="'+AB.calendly+'">Open my calendar</a></p>'};document.head.append(s)};
if(cal){const near=new IntersectionObserver(e=>{if(e[0].isIntersecting){near.disconnect();openCal()}},{rootMargin:'1200px'});near.observe(cal);
 addEventListener('message',e=>{if(e.origin!=='https://calendly.com')return;const n=e.data?.event;if(n==='calendly.page_height'){const h=parseInt(e.data.payload.height);if(h>300){const was=cal.offsetHeight;cal.style.height=h+32+'px';if(Math.abs(was-h)>150&&cal.classList.contains('on')&&cal.getBoundingClientRect().top<-60)cal.scrollIntoView({block:'start'});/* each new step starts at its top */cal.classList.add('on')}}if(n==='calendly.event_scheduled'){track('BookedCall');keep('done',1);location.href='booked.html'}})}
/* the free guide: name, email and phone first */
const gf=$('#guideform');if(gf)gf.addEventListener('submit',async e=>{e.preventDefault();const f=gf.elements,err=$('.err',gf),v=k=>f[k].value.trim();
 const bad=!v('name')?['name','Put your name in.']:!/^\S+@\S+\.\S{2,}$/.test(v('email'))?['email','That email doesn’t look right.']:v('phone').replace(/\D/g,'').length<10?['phone','That phone number looks too short.']:0;
 ['name','email','phone'].forEach(k=>f[k].setAttribute('aria-invalid',bad&&bad[0]===k));if(bad){err.textContent=bad[1];f[bad[0]].focus();return}
 if(v('website'))return;const to=AB.leadEndpoint||(/(^|\.)armanib2b\.com$|\.netlify\.app$/.test(location.hostname)?'/':'');const b=$('button',gf);b.disabled=true;b.textContent='One second...';
 const d={'form-name':'guide',from:from().utmSource,name:v('name'),email:v('email'),phone:v('phone')};let saved=false;
 try{if(to)saved=(await fetch(to,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(d)})).ok}catch(x){}
 if(to&&!saved){err.textContent='That didn’t go through. Try again.';b.disabled=false;b.textContent='Send me the guide';return}
 if(saved)track('GotGuide');keep('done',1);const box=document.createElement('div');box.tabIndex=-1;box.innerHTML='<h2></h2><p class="sub">Your guide is ready.</p><a class="btn" href="files/Armani-B2B-The-Next-Level-Has-A-System.pdf" download>Download it now</a><p class="small"><a href="#book">Then pick a time with me</a></p>'+(saved?'':'<p class="err">Preview only: your info was not saved.</p>');
 $('h2',box).textContent='You got it, '+v('name').split(' ')[0];gf.parentNode.replaceWith(box);box.focus()});

/* sticky 1: the button follows you, and steps aside when the real one is on screen */
const bar=$('.stick');if(bar){const near=new Set,spots=$$('main .top .btn,main .lead .btn,.cal,#guide form,.end .btn');let past=false;
 const show=()=>{const on=past&&!near.size;bar.classList.toggle('on',on);bar.inert=!on;document.body.classList.toggle('booking',near.has(cal))};
 const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?near.add(e.target):near.delete(e.target));show()});spots.forEach(x=>io.observe(x));
 addEventListener('scroll',()=>{const p=scrollY>300;if(p!==past){past=p;show()}},{passive:true})}
/* sticky 2: turn me up and I keep talking in the corner while you scroll */
const film=$('.top .film,.lead .film');if(film){const fr=document.createElement('div');fr.className='fr';fr.append(...film.childNodes);film.append(fr);const v=$('video',fr),x=document.createElement('button');x.className='x';x.textContent='×';x.setAttribute('aria-label','Close video');fr.append(x);let gone=false;
 const set=()=>{const m=gone&&!v.muted;if(m&&!fr.classList.contains('mini'))film.style.height=film.offsetHeight+'px';fr.classList.toggle('mini',m);if(!m)film.style.height='';if(gone&&v.muted)v.pause()};
 new IntersectionObserver(e=>{gone=!e[0].isIntersecting;set()}).observe(film);v.addEventListener('volumechange',set);x.onclick=()=>{$('.snd',fr).click()}}
/* sticky 3: one tap, one answer, one next step */
const told=$('.told');$$('.pick button').forEach(b=>b.onclick=()=>{$$('.pick button').forEach(o=>o.setAttribute('aria-pressed',o===b));const d=b.dataset;told.innerHTML='<p class="sub"></p><a class="btn"></a><a class="alt"></a>';
 const [p,a,c]=told.children;p.textContent=d.t;a.textContent=d.l;a.href=d.u;c.textContent=d.a;c.href=d.b;if(/^http/.test(d.b)){c.target='_blank';c.rel='noopener'}told.classList.remove('in');void told.offsetWidth;told.classList.add('in');track('Picked',{answer:b.textContent})});
/* sticky 4: one offer on the way out. Once, and never if they already booked or got the guide */
const wait=$('.wait');if(wait&&wait.showModal){const t0=Date.now();let top=0,deep=false,was=scrollY,at=Date.now();
 const ask=()=>{if(keep('done')||keep('asked')||wait.open||Date.now()-t0<12000||$$('.snd').some(b=>b.on)||/INPUT|IFRAME/.test(document.activeElement.tagName))return;keep('asked',1);wait.showModal();track('LeavingOffer')};
 document.documentElement.addEventListener('mouseleave',e=>{if(e.clientY<=0)ask()});
 if(matchMedia('(pointer:coarse)').matches)addEventListener('scroll',()=>{const y=scrollY,n=Date.now();if(y>innerHeight*2.5)deep=true;if(n-at>250){if(deep&&was-y>innerHeight*.9)ask();was=y;at=n}},{passive:true});
 wait.addEventListener('click',e=>{if(e.target===wait||e.target.closest('a,.x'))wait.close()})}

/* turning a tablet or resizing: swap to the film made for that shape */
const hv=$('.top video');if(hv&&innerWidth>760)hv.poster='img/hero.jpg';if(hv)matchMedia('(max-width:760px)').addEventListener('change',()=>{const t=hv.currentTime,m=hv.muted;hv.load();hv.muted=m;hv.currentTime=t;hv.play().catch(()=>{})});
