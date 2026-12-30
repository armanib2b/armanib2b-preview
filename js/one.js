const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const track=(n,d={})=>{(window.dataLayer=window.dataLayer||[]).push({event:n,...d});if(window.fbq)fbq('trackCustom',n,d)};
const keep=(k,v)=>{try{if(v!==undefined)localStorage.setItem('ab_'+k,v);return localStorage.getItem('ab_'+k)}catch(x){return null}};
const S=[[[0.05,"At what age"],[0.95,"did you stop dreaming","r"]],[[2.1,"When you were a kid"]],[[2.9,"you had big dreams","r"]],[[4.35,"And at some point"]],[[5.7,"somebody told you"]],[[7,"you were dreaming"],[8.6,"too big","r"]],[[9.45,"Be more realistic"]],[[10.9,"When did you let"],[11.7,"your circumstances"]],[[12.6,"dictate your future","r"]],[[13.7,"It is never too late"]],[[14.95,"to start dreaming"],[16.1,"big again","r"]],[[17.42,"I could teach you"],[18.47,"how to package"]],[[18.87,"your knowledge","r"]],[[20.27,"into a product"]],[[21.17,"that can make you"],[21.97,"a lot of money","r"]],[[22.77,"That’s what I do"]],[[23.77,"In the ₿2₿ Accelerator"]],[[24.77,"I teach people how to"],[25.57,"package their knowledge"]],[[27.17,"and turn it into"],[27.77,"digital products","r"]],[[28.57,"and services"],[29.87,"that generate income","r"]],[[30.77,"Once you create"],[31.77,"an offer","r"]],[[33.17,"what you want to do"]],[[34.67,"is validate it","r"]],[[35.37,"Test it with a small"],[36.77,"group of people"]],[[37.57,"Then you market it","r"]],[[38.57,"Get in front of as many"],[39.47,"people as possible"]],[[40.87,"Then use automation","r"]],[[42.77,"and the latest tools"]],[[43.67,"to automate"],[44.37,"that process"]],[[45.17,"so you’re not running"],[45.87,"around like a chicken"]],[[46.57,"with its head cut off","r"]],[[47.37,"In the Accelerator"],[48.57,"I show you how to"]],[[49.87,"identify a"],[50.77,"painful problem","r"]],[[51.97,"come up with a"],[52.37,"compelling solution","r"]],[[54.77,"validate quickly","r"]],[[56.37,"go to market"]],[[57.17,"in the most effective way"]],[[58.37,"and automate"],[59.07,"the entire process","r"]]];
/* films play quietly while on screen; one at a time with sound */
const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.muted&&e.target.pause()),{rootMargin:'60px'});
$$('video').forEach(v=>seen.observe(v));
$$('.snd').forEach(b=>{const v=$('video',b.parentNode),off=b.textContent;b.onclick=()=>{if(v.muted){$$('.snd').forEach(o=>{if(o!==b&&o.on)o.click()});b.on=true;v.muted=false;v.currentTime=0;v.play();b.textContent='Mute';track('TurnedSoundOn')}else{b.on=false;v.muted=true;b.textContent=off}}});
const words=$('.words');if(words){const v=$('video',words.parentNode),go=()=>{let s='';for(const g of S)if(g[0][0]<=v.currentTime)s=g.map(l=>l[1]).join(' ');if(words.textContent!==s)words.textContent=s};v.addEventListener('timeupdate',go);go()}
/* the real calendar, right on the page */
/* so every booking says where it came from: the ad or link they used, and the page they booked on */
const from=()=>{const q=new URLSearchParams(location.search);let a={};try{a=JSON.parse(sessionStorage.getItem('ab_from')||'{}');if(q.get('utm_source')){a={utmSource:q.get('utm_source')};if(q.get('utm_campaign'))a.utmCampaign=q.get('utm_campaign');sessionStorage.setItem('ab_from',JSON.stringify(a))}}catch(x){}return{utmSource:'work-page',...a,utmMedium:location.pathname.split('/').pop().replace(/^index|\.html$/g,'')||'home'}};from();
const cal=$('.cal');const openCal=()=>{const s=document.createElement('script');s.src='https://assets.calendly.com/assets/external/widget.js';
 s.onload=()=>Calendly.initInlineWidget({url:AB.calendly+'?hide_event_type_details=1&hide_gdpr_banner=1&primary_color=22306b&text_color=22306b',parentElement:cal,utm:from()});
 s.onerror=()=>{cal.innerHTML='<p style="padding:40px;text-align:center"><a href="'+AB.calendly+'">Open my calendar</a></p>'};document.head.append(s)};
if(cal){const near=new IntersectionObserver(e=>{if(e[0].isIntersecting){near.disconnect();openCal()}},{rootMargin:'1200px'});near.observe(cal);
 addEventListener('message',e=>{if(e.origin!=='https://calendly.com')return;const n=e.data?.event;if(n==='calendly.page_height'){const h=parseInt(e.data.payload.height);if(h>300){const was=cal.offsetHeight;cal.style.height=h+'px';if(Math.abs(was-h)>150&&cal.classList.contains('on')&&cal.getBoundingClientRect().top<-60)cal.scrollIntoView({block:'start'});/* each new step starts at its top */cal.classList.add('on')}}if(n==='calendly.event_scheduled'){track('BookedCall');keep('done',1);location.href='booked.html'}})}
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
