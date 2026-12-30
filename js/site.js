const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const track=(n,d={})=>{(window.dataLayer=window.dataLayer||[]).push({event:n,...d});if(window.fbq)fbq('trackCustom',n,d)};
function lead(kind,d){track(kind);if(!AB.leadEndpoint)return;fetch(AB.leadEndpoint,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({kind,...d,page:location.pathname})}).catch(()=>{})}
/* Wood type: cut every line to the same width, then shrink the block if it is too tall */
function fit(b,maxH){const W=b.clientWidth;
  const max=+b.dataset.max||9e9,w=Math.min(W,max),L=[...b.children];L.forEach(l=>l.style.fontSize='100px');const s=L.map(l=>w/l.getBoundingClientRect().width*100);
  let h=s.reduce((a,x)=>a+x*.905,0),k=maxH&&h>maxH?maxH/h:1;L.forEach((l,i)=>l.style.fontSize=(s[i]*k-.3)+'px')}
const fitAll=()=>$$('.broad[data-fit]').forEach(b=>fit(b,b.dataset.h?innerHeight*b.dataset.h:0));
/* The broadcast: his words, set as posters, in time with his voice. r = red line */
const S=[[[.05,'Nobody forced you'],[1.2,'into the'],[1.6,'default life','r']],[[2.9,'You just never'],[3.55,'got told there was'],[4.4,'another option','r']],
[[5.4,'School. Job.'],[6.9,'Bills. Retired.'],[7.8,'Tired.','r']],[[8.35,'It’s not'],[8.8,'the law']],[[9.7,'It’s a'],[10,'default'],[10.4,'setting','r']],
[[10.98,'Defaults'],[11.6,'can be'],[12,'changed','r']],[[12.5,'That’s what'],[13.15,'we do here']],[[13.95,'We'],[14.2,'build','r']],
[[14.8,'You don’t have to'],[15.6,'live the life'],[16.1,'that you’ve been told','r']],[[17.1,'Hard work'],[17.95,'is overrated']],[[19,'Leverage'],[19.8,'isn’t','r']],
[[20.3,'Hard work'],[20.9,'tops out'],[21.5,'at your hours']],[[22.45,'Leverage'],[23.2,'doesn’t','r']],[[23.9,'Software','r'],[24.5,'Content. People.'],[25.5,'Capital']],
[[26.15,'Use your hard work'],[27.2,'to build the things'],[28.2,'that work'],[28.7,'without you','r']],[[29.8,'We take'],[30.4,'whatever idea'],[31.5,'that you have']],
[[32.25,'and we turn it into'],[33.2,'a tangible'],[34,'business model','r']],[[34.8,'within'],[35.15,'90 days','r']],[[35.8,'The idea'],[36.4,'is there']],[[36.9,'You just need'],[37.5,'the system','r']],
[[38.4,'And working with me'],[39,'for 90 days']],[[39.9,'I will help you'],[40.5,'package up'],[40.95,'all your knowledge']],[[41.6,'into a system'],[42.4,'that actually'],[43,'makes you money','r']]];
const cast=$('.cast');if(cast){
 const v=$('video',cast),cv=$('canvas',cast),say=$('.say'),out=$('.say .broad'),hear=$('#hear'),hold=$('#hold');let cur=-1,held=calm,snd=false,done=false;
 function show(i){cur=i;out.innerHTML=S[i].map(l=>`<span class="${l[2]||''}">${l[1]}</span>`).join('');fit(out,say.clientHeight)}
 function words(){const t=v.currentTime;let i=0;while(i+1<S.length&&S[i+1][0][0]<=t)i++;if(i!==cur)show(i);[...out.children].forEach((e,n)=>e.classList.toggle('on',!snd&&t<.05||S[i][n][0]<=t+.03))}
 const tick=()=>{if(!done)words()};tick();['timeupdate','playing','seeked','loadeddata'].forEach(e=>v.addEventListener(e,tick));document.fonts.load('60px Wood').then(()=>{cur=-1;tick()});
 const label=()=>{hear.textContent=snd?(v.paused?'Keep talking':'Quiet'):'Hear me out';hold.textContent=held?'Play':'Pause'};
 const play=()=>v.play().then(()=>{held=false;label()}).catch(()=>{held=true;label()});
 hear.onclick=()=>{if(!snd){snd=true;done=false;v.muted=false;v.loop=false;v.currentTime=0;track('TurnedSoundOn');play()}else if(v.paused){play()}else{snd=false;v.muted=true;v.loop=true;label()}};
 cv.onclick=()=>hear.click();hold.onclick=()=>{if(v.paused)play();else{v.pause();held=true;label()}};
 v.onended=()=>{track('HeardTheWholeThing');done=true;cur=-1;out.innerHTML='<span class="on">Your move...</span>';fit(out,say.clientHeight);snd=false;v.muted=true;v.loop=true;label();hear.textContent='Say it again';setTimeout(()=>{if(done&&!snd){done=false;play()}},6000)};
 new IntersectionObserver(e=>{const on=e[0].isIntersecting;vis=on;if(!on&&!v.paused){v.pause()}else if(on&&!held&&!done&&v.paused)play()},{threshold:.15}).observe(cast);let vis=true;
 /* One engraved line, spiralling out of his face. Its thickness is the picture. After Claude Mellan, 1649. */
 const g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)cast.classList.add('flat');else{
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision highp float;uniform sampler2D s;uniform vec2 R,F,V;uniform float D,t,U,q,tall;
 void main(){vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/D;vec2 uv=(x-F)/V+vec2(.256,.4);vec2 e=step(vec2(0.),uv)*step(uv,vec2(1.));float in_=e.x*e.y*smoothstep(1.,.86,uv.y)*smoothstep(1.,.9,uv.x);
 vec3 c=texture2D(s,clamp(uv,0.,1.)).rgb;float l=dot(c,vec3(.32,.54,.14));float warm=smoothstep(.02,.14,c.r-c.g);c=mix(vec3(l)*.8,c,warm);c=pow(c*1.12,vec3(1.1));l=dot(c,vec3(.36,.52,.12))*in_;float skin=smoothstep(.07,.2,c.r-c.g);float rig=smoothstep(.40,.43,uv.x)*smoothstep(.27,.22,uv.y);float leaf=smoothstep(.13,.09,uv.x)*smoothstep(.66,.6,uv.y);l*=skin*(1.-rig)*(1.-.85*leaf);
 vec2 d=x-F;float r=length(d)+.001,a=atan(d.y,d.x)/6.28318;float P=q;float f=abs(fract(r/P-a+t*.55)-.5)*2.;
 float arm=.5+.5*sin((log(r/U)*1.7-a+t*.11)*6.28318);arm=smoothstep(.25,.95,arm);
 float base=(.07+.36*arm)*smoothstep(.2,.62,r/U);float tone=clamp(max(pow(l,.75)*1.25,base),0.,.94);
 float aa=1.6/(P*D)+.05;float ink=smoothstep(tone+aa,tone-aa,f);
 vec3 red=vec3(.80,.06,.085);vec3 lc=mix(red*(.45+.55*arm),max(c*1.6,red*.5),smoothstep(.05,.2,l));
 vec2 h=(d-vec2(0.,-.03*U))/vec2(.86,1.12);float m=smoothstep(.24,.43,length(h)/U);vec3 o=mix(c*in_,lc*ink+vec3(.03,.027,.027),m);float quiet=tall>.5?smoothstep(.56,.66,gl_FragCoord.y<0.?0.:1.-gl_FragCoord.y/R.y):smoothstep(.45,.53,gl_FragCoord.x/R.x);o*=1.-.58*quiet;gl_FragColor=vec4(o,1.);}`));
 g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);
 g.bindTexture(g.TEXTURE_2D,g.createTexture());[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(z=>g.texParameteri(g.TEXTURE_2D,...z));g.texImage2D(g.TEXTURE_2D,0,g.RGB,1,1,0,g.RGB,g.UNSIGNED_BYTE,new Uint8Array([8,8,8]));
 const im=new Image;im.onload=()=>{g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);draw()};im.src=v.poster;
 const u=n=>g.getUniformLocation(p,n),Z={R:u('R'),F:u('F'),V:u('V'),D:u('D'),t:u('t'),U:u('U'),q:u('q'),tall:u('tall')};let T=0,last=0,cap=1.6,slow=0,n0=0,fresh=true;const rvf='requestVideoFrameCallback' in v;if(rvf){const n=()=>{fresh=true;v.requestVideoFrameCallback(n)};v.requestVideoFrameCallback(n)}
 function size(){const D=Math.min(devicePixelRatio||1,cap),w=cast.clientWidth,h=cast.clientHeight;cv.width=w*D;cv.height=h*D;g.viewport(0,0,cv.width,cv.height);const tall=w<=820;
  const vh=tall?Math.max(h*.62,w*1.05):Math.max(h*1.04,w*.5625),vw=vh*16/9;g.uniform2f(Z.R,cv.width,cv.height);g.uniform1f(Z.D,D);g.uniform2f(Z.V,vw,vh);g.uniform2f(Z.F,tall?w*.5:vw*.256,tall?vh*.4+34:vh*.4);g.uniform1f(Z.U,vh);g.uniform1f(Z.q,tall?5.5:7);g.uniform1f(Z.tall,tall?1:0)}
 function draw(){g.uniform1f(Z.t,T);g.drawArrays(g.TRIANGLES,0,3)}
 function f(n){const dt=Math.min(60,n-last)/1000;last=n;if(vis&&!document.hidden){if(!calm&&!held)T+=dt;if(++n0>20&&cap>.8){slow=slow*.9+dt*.1;if(slow>.03){cap=Math.max(.8,cap-.3);slow=0;n0=0;size()}}if(v.readyState>1&&(!v.paused||v.currentTime>0)&&(fresh||!rvf)){fresh=false;g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,v)}draw();if(!done)words()}requestAnimationFrame(f)}
 size();addEventListener('resize',()=>{size();if(cur>=0)fit(out,say.clientHeight)});requestAnimationFrame(f);}
 label()}
document.fonts.ready.then(fitAll);document.fonts.load('60px Wood').then(fitAll);addEventListener('resize',fitAll);
/* quiet film loops */
const lo=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:'100px'});$$('video[data-loop]').forEach(v=>lo.observe(v));
/* The ballot, then the real calendar */
const vote=$('.vote');if(vote){const A={busy:'Busy hides the real problem. We’ll find the one thing costing you the most.',liked:'Then it’s your offer, not you. We’ll fix the offer.',idea:'We’ll get you a yes before you build a thing.',secret:'The right people need to see you, and they need somewhere to go. We’ll map it.',stops:'We’ll pick the first job to hand to software.'};
 let w,open=false,seen=false;const warm=()=>w||(w=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://assets.calendly.com/assets/external/widget.js';s.onload=ok;s.onerror=no;document.head.append(s)}));
  const c=$('.cal'),when=$('.when'),help=$('#calhelp');
 function cal(k,txt){when.hidden=false;$('.when p').textContent=k?A[k]:'It’s just me and you. Free.';fitAll();when.scrollIntoView({block:'start'});
  load().catch(()=>{help.hidden=false});setTimeout(()=>{help.hidden=seen},4000)}
 /* the calendar opens itself, out of sight, while they read the ballot */
 const load=()=>warm().then(()=>{if(open)return;open=true;c.innerHTML='';Calendly.initInlineWidget({url:AB.calendly+'?hide_gdpr_banner=1&primary_color=d5141b',parentElement:c,utm:{utmSource:'website',utmContent:'ballot'}})});
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load().catch(()=>{});o.disconnect()}},{rootMargin:'600px'}).observe(vote);
 $$('.box',vote).forEach(b=>b.onclick=()=>{$$('.box',vote).forEach(x=>x.setAttribute('aria-pressed',x===b));vote.classList.add('marked');const k=b.dataset.k,t=b.innerText.trim();lead('MarkedBallot',{answer:t});setTimeout(()=>cal(k,t),calm?0:650)});
 $('.skip').onclick=()=>cal('','');
 addEventListener('message',e=>{if(e.origin!=='https://calendly.com')return;const n=e.data?.event;if(n==='calendly.event_type_viewed'){seen=true;help.hidden=true}if(n==='calendly.event_scheduled'){track('BookedCall');location.href='booked.html'}})}
/* The gift */
$('#gift')?.addEventListener('submit',e=>{e.preventDefault();const f=e.target,m=f.elements.email.value.trim();if(!/^\S+@\S+\.\S{2,}$/.test(m)){$('.err',f).textContent='That email doesn’t look right. Check it and try again.';f.elements.email.focus();return}lead('TookGift',{email:m});f.innerHTML='<a class="btn" href="files/Armani-B2B-The-Next-Level-Has-A-System.pdf" target="_blank" rel="noopener">Open your guide</a>'});
const st=$('.stick');if(st){const hide=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?hide.add(e.target):hide.delete(e.target));st.classList.toggle('on',!hide.size)},{threshold:.08});$$('[data-nostick]').forEach(e=>io.observe(e))}
