const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const put=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}},get=k=>{try{return sessionStorage.getItem(k)||''}catch{return ''}};
const track=(n,d={})=>{(window.dataLayer=window.dataLayer||[]).push({event:n,...d});if(window.fbq)fbq('trackCustom',n,d)};
function lead(kind,d){track(kind);if(!AB.leadEndpoint)return Promise.resolve();
  return fetch(AB.leadEndpoint,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({kind,...d,page:location.pathname})}).catch(()=>{})}
// The spiral. It always falls toward the centre, and scrolling pulls you in faster.
(function(){const c=$('#spiral');if(!c)return;const g=c.getContext('webgl',{antialias:false});if(!g){c.style.background='radial-gradient(#6d0d12,#0b0304)';return}
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision highp float;uniform vec2 r;uniform float t,cy;void main(){vec2 p=(gl_FragCoord.xy-r*vec2(.5,cy))/min(r.x,r.y);float d=length(p)+1e-4;float a=atan(p.y,p.x);
 float s=sin(a*2.+log(d)*8.5+t);float w=.05+.02/d*.4;float k=smoothstep(-w,w,s);vec3 A=vec3(.045,.012,.016),B=vec3(.43,.048,.066);vec3 c=mix(A,B,k);
 c*=.86+.14*sin(log(d)*17.+t*2.);c*=smoothstep(1.35,.15,d*.8);c+=vec3(.16,.05,.02)*exp(-d*3.2);gl_FragColor=vec4(c,1.);}`));
 g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);
 const u=n=>g.getUniformLocation(p,n),R=u('r'),T=u('t'),C=u('cy');let t=0,last=0,y=scrollY,cy=.5;
 const size=()=>{const q=Math.min(devicePixelRatio||1,1.5)*.75;c.width=innerWidth*q;c.height=innerHeight*q;g.viewport(0,0,c.width,c.height)};size();addEventListener('resize',size);
 const w=$('.wheel');function f(n){const dt=Math.min(50,n-last)/1000;last=n;const v=Math.min(Math.abs(scrollY-y)*.0025,.07);y=scrollY;if(!still)t+=dt*.95+v;
  if(w){const b=w.getBoundingClientRect(),q=1-(b.top+b.height/2)/innerHeight;cy=q>1.1||q<0?.5:q}g.uniform2f(R,c.width,c.height);g.uniform1f(T,t);g.uniform1f(C,cy);g.drawArrays(g.TRIANGLES,0,3);if(!document.hidden)requestAnimationFrame(f)}
 requestAnimationFrame(f);document.addEventListener('visibilitychange',()=>{if(!document.hidden)requestAnimationFrame(f)})})();
// Motion switch
const loops=$$('video[data-loop]');const setStill=v=>{still=v;document.body.classList.toggle('still',v);loops.forEach(e=>v?e.pause():near.has(e)&&e.play().catch(()=>{}));const b=$('#motion');if(b)b.textContent=v?'Start motion':'Stop motion'};
const near=new Set();const vo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){near.add(e.target);if(!still)e.target.play().catch(()=>{})}else{near.delete(e.target);e.target.pause()}}),{rootMargin:'150px'});
loops.forEach(v=>vo.observe(v));setStill(still);$('#motion')?.addEventListener('click',()=>setStill(!still));
// The hum: two low notes a few beats apart, only when asked for
let ac,out;const hum=on=>{if(!ac){ac=new (window.AudioContext||webkitAudioContext)();out=ac.createGain();out.gain.value=0;out.connect(ac.destination);[[73.4,.5],[77.9,.5],[110,.22],[146.8,.1]].forEach(([f,v])=>{const o=ac.createOscillator(),k=ac.createGain();o.frequency.value=f;k.gain.value=v;o.connect(k).connect(out);o.start()});const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=.12;lg.gain.value=.03;l.connect(lg).connect(out.gain);l.start()}ac.resume();out.gain.linearRampToValueAtTime(on?.13:0,ac.currentTime+1.2);if(!on)setTimeout(()=>{if(!humOn)ac.suspend()},1400)};
let humOn=false;$('#sound')?.addEventListener('click',e=>{humOn=!humOn;hum(humOn);e.target.textContent=humOn?'Sound off':'Sound on'});
// The film
const film=$('#film');if(film){const v=$('video',film);$$('[data-film]').forEach(b=>b.addEventListener('click',()=>{if(humOn)$('#sound').click();v.src=AB.vsl;film.showModal();v.play().catch(()=>{});track('PlayedFilm')}));film.addEventListener('close',()=>v.pause());v.addEventListener('ended',()=>track('FinishedFilm'))}
// Pick your poster
const D=$('#diag');function pick(k){const p=PICKS[k];put('pick',k);$('h2',D).innerHTML=p.h;$('.say',D).textContent=p.p;$('.law',D).innerHTML=`<small>LAW Nº ${p.n}</small>${p.l}`;D.showModal();D.scrollTop=0;said();track('PickedPoster',{poster:k})}
$$('[data-pick]').forEach(b=>b.addEventListener('click',()=>pick(b.dataset.pick)));
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));
function said(){const s=$('.said'),k=get('pick');if(s){s.hidden=!k;if(k)s.textContent='You said: “'+PICKS[k].me+'”'}}if(window.PICKS)said();
// Booking: details first, then the real calendar on the same page
const bf=$('#bookform');if(bf){bf.addEventListener('submit',e=>{e.preventDefault();const n=bf.elements.name.value.trim(),m=bf.elements.email.value.trim(),er=$('.err',bf);
  if(!n||!/^\S+@\S+\.\S{2,}$/.test(m)){er.textContent=n?'That email doesn’t look right. Check it and try again.':'Add your name so I know who I’m talking to.';bf.elements[n?'email':'name'].focus();return}
  er.textContent='';const k=get('pick'),me=k?PICKS[k].me:'';lead('StartedBooking',{name:n,email:m,answer:me});calendar(n,m,me)});
 let w;const warm=()=>w||(w=new Promise((ok,no)=>{const l=document.createElement('link');l.rel='prefetch';l.href=AB.calendly;document.head.append(l);const s=document.createElement('script');s.src='https://assets.calendly.com/assets/external/widget.js';s.onload=ok;s.onerror=no;document.head.append(s)}));
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){warm().catch(()=>{});o.disconnect()}},{rootMargin:'900px'}).observe(bf);bf.addEventListener('focusin',()=>warm().catch(()=>{}),{once:true});
 let seen=false;addEventListener('message',e=>{if(e.origin==='https://calendly.com'&&e.data?.event==='calendly.event_type_viewed'){seen=true;$('#calhelp').hidden=true}});
 function calendar(name,email,me){bf.hidden=true;const c=$('.cal');c.hidden=false;const direct=()=>{c.innerHTML=`<p style="padding:40px 20px">The calendar didn’t load here. <a href="${AB.calendly}" target="_blank" rel="noopener">Open my calendar</a></p>`};
  const go=()=>{c.innerHTML='';Calendly.initInlineWidget({url:AB.calendly+'?hide_gdpr_banner=1&primary_color=b3160f',parentElement:c,prefill:{name,email,customAnswers:{a1:me?'What’s holding me back: '+me:''}},utm:{utmSource:'website',utmContent:get('pick')||'direct'}})};warm().then(go,direct);c.scrollIntoView();setTimeout(()=>{if(!seen)$('#calhelp').hidden=false},9000)}
 addEventListener('message',e=>{if(e.origin==='https://calendly.com'&&e.data?.event==='calendly.event_scheduled'){track('BookedCall');location.href='booked.html'}})}
// The gift
$('#giftform')?.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,m=f.elements.email.value.trim();if(!/^\S+@\S+\.\S{2,}$/.test(m)){$('.err',f).textContent='That email doesn’t look right. Check it and try again.';f.elements.email.focus();return}
 lead('TookGift',{email:m});f.innerHTML='<p><b>It’s yours.</b></p><a class="btn" href="files/Armani-B2B-The-Next-Level-Has-A-System.pdf" target="_blank" rel="noopener">Open the guide</a>'});
// Sticky booking bar: shows after the first screen, hides at the calendar
const st=$('.stick');if(st){const hide=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?hide.add(e.target):hide.delete(e.target));st.classList.toggle('on',!hide.size)},{threshold:.12});$$('[data-nostick]').forEach(e=>io.observe(e))}
