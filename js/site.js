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
const S=[[[0.05,"At what age"],[0.95,"did you stop dreaming","r"]],[[2.1,"When you were a kid"]],[[2.9,"you had big dreams","r"]],[[4.35,"And at some point"]],[[5.7,"somebody told you"]],[[7,"you were dreaming"],[8.6,"too big","r"]],[[9.45,"Be more realistic"]],[[10.9,"When did you let"],[11.7,"your circumstances"]],[[12.6,"dictate your future","r"]],[[13.7,"It is never too late"]],[[14.95,"to start dreaming"],[16.1,"big again","r"]],[[17.42,"I could teach you"],[18.47,"how to package"]],[[18.87,"your knowledge","r"]],[[20.27,"into a product"]],[[21.17,"that can make you"],[21.97,"a lot of money","r"]],[[22.77,"That’s what I do"]],[[23.77,"In the ₿2₿ Accelerator"]],[[24.77,"I teach people how to"],[25.57,"package their knowledge"]],[[27.17,"and turn it into"],[27.77,"digital products","r"]],[[28.57,"and services"],[29.87,"that generate income","r"]],[[30.77,"Once you create"],[31.77,"an offer","r"]],[[33.17,"what you want to do"]],[[34.67,"is validate it","r"]],[[35.37,"Test it with a small"],[36.77,"group of people"]],[[37.57,"Then you market it","r"]],[[38.57,"Get in front of as many"],[39.47,"people as possible"]],[[40.87,"Then use automation","r"]],[[42.77,"and the latest tools"]],[[43.67,"to automate"],[44.37,"that process"]],[[45.17,"so you’re not running"],[45.87,"around like a chicken"]],[[46.57,"with its head cut off","r"]],[[47.37,"In the Accelerator"],[48.57,"I show you how to"]],[[49.87,"identify a"],[50.77,"painful problem","r"]],[[51.97,"come up with a"],[52.37,"compelling solution","r"]],[[54.77,"validate quickly","r"]],[[56.37,"go to market"]],[[57.17,"in the most effective way"]],[[58.37,"and automate"],[59.07,"the entire process","r"]]];
const cast=$('.cast');if(cast){
 const v=$('video',cast),cv=$('canvas',cast),say=$('.say'),out=$('.say .broad'),hear=$('#hear'),hold=$('#hold');let cur=-1,held=calm,snd=false,done=false;
 function show(i){cur=i;out.innerHTML=S[i].map(l=>`<span class="${l[2]||''}">${l[1]}</span>`).join('');0}
 function words(){const t=v.currentTime;let i=0;while(i+1<S.length&&S[i+1][0][0]<=t)i++;if(i!==cur)show(i);[...out.children].forEach((e,n)=>e.classList.toggle('on',S[i][n][0]<=t+.03))}
 const tick=()=>{if(!done)words()};tick();['timeupdate','playing','seeked','loadeddata'].forEach(e=>v.addEventListener(e,tick));document.fonts.load('60px Wood').then(()=>{cur=-1;tick()});
 const label=()=>{hear.textContent=snd?(v.paused?'Keep talking':'Quiet'):'Hear me out';hold.textContent=held?'Play':'Pause'};
 const play=()=>v.play().then(()=>{held=false;label()}).catch(()=>{held=true;label()});
 hear.onclick=()=>{if(!snd){snd=true;done=false;v.muted=false;v.loop=false;v.currentTime=0;track('TurnedSoundOn');play()}else if(v.paused){play()}else{snd=false;v.muted=true;v.loop=true;label()}};
 cv.onclick=()=>hear.click();hold.onclick=()=>{if(v.paused)play();else{v.pause();held=true;label()}};
 v.onended=()=>{track('HeardTheWholeThing');done=true;cur=-1;out.innerHTML='<span class="on">Your move...</span>';0;snd=false;v.muted=true;v.loop=true;label();hear.textContent='Say it again';setTimeout(()=>{if(done&&!snd){done=false;play()}},6000)};
 new IntersectionObserver(e=>{const on=e[0].isIntersecting;vis=on;if(!on&&!v.paused){v.pause()}else if(on&&!held&&!done&&v.paused)play()},{threshold:.15}).observe(cast);let vis=true;
 /* One engraved line, spiralling out of his face. Its thickness is the picture. After Claude Mellan, 1649. */
 const g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)cast.classList.add('flat');else{
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision highp float;uniform sampler2D s;uniform vec2 R,F,V;uniform float D,t,U,q;
 void main(){vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/D,B=R/D;vec2 uv=(x-F)/V+vec2(.487,.355);
 vec3 c=texture2D(s,clamp(uv,0.,1.)).rgb;c=pow(c*1.1,vec3(1.04));float l=dot(c,vec3(.34,.52,.14));
 vec2 d=x-F;float r=length(d)+.001,a=atan(d.y,d.x)/6.28318;float f=abs(fract(r/q-a+t*.45)-.5)*2.;
 float w=.5+.5*sin((log(r/U)*2.2-a*2.+t*.09)*6.28318);
 vec2 e=smoothstep(vec2(0.),vec2(.16,.12)*B,x)*smoothstep(vec2(0.),vec2(.2,.2)*B,B-x);float edge=e.x*e.y;
 float far=1.-smoothstep(.40,.78,r/U);float tone=(pow(1.-clamp(l*1.25,0.,1.),1.6)*.86+.05)*far;tone=mix(tone,tone*.55+.16*w,smoothstep(.36,.62,r/U));tone*=edge;
 float aa=1.6/(q*D)+.05;float ink=smoothstep(tone+aa,tone-aa,f)*smoothstep(.0,.05,tone);
 vec3 paper=vec3(.894,.918,.859),green=vec3(.063,.161,.122);float red=smoothstep(.16,.34,c.r-max(c.g,c.b))*smoothstep(.46,.34,c.g/(c.r+.01))*smoothstep(.40,.34,uv.y);
 vec3 line=mix(paper,mix(green,vec3(.80,.09,.09),red),max(ink,red*.8*edge*step(r/U,.6)));
 vec2 h=(d-vec2(0.,-.035*U))/vec2(.84,1.12);float m=smoothstep(.215,.345,length(h)/U);gl_FragColor=vec4(mix(c,line,m),1.);}`));
 g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);
 g.bindTexture(g.TEXTURE_2D,g.createTexture());[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(z=>g.texParameteri(g.TEXTURE_2D,...z));g.texImage2D(g.TEXTURE_2D,0,g.RGB,1,1,0,g.RGB,g.UNSIGNED_BYTE,new Uint8Array([8,8,8]));
 const im=new Image;im.onload=()=>{g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);draw()};im.src=v.poster;
 const u=n=>g.getUniformLocation(p,n),Z={R:u('R'),F:u('F'),V:u('V'),D:u('D'),t:u('t'),U:u('U'),q:u('q')};let T=0,last=0,cap=1.6,slow=0,n0=0,fresh=true;const rvf='requestVideoFrameCallback' in v;if(rvf){const n=()=>{fresh=true;v.requestVideoFrameCallback(n)};v.requestVideoFrameCallback(n)}
 function size(){const D=Math.min(devicePixelRatio||1,cap),w=cast.clientWidth,h=cast.clientHeight;cv.width=w*D;cv.height=h*D;g.viewport(0,0,cv.width,cv.height);const tall=w<=480;
  const vh=h*(tall?1.24:1.2),vw=vh*16/9;g.uniform2f(Z.R,cv.width,cv.height);g.uniform1f(Z.D,D);g.uniform2f(Z.V,vw,vh);g.uniform2f(Z.F,w*.5,vh*(tall?.33:.335));g.uniform1f(Z.U,vh*(tall?.84:.82));g.uniform1f(Z.q,tall?3.6:5)}
 function draw(){g.uniform1f(Z.t,T);g.drawArrays(g.TRIANGLES,0,3)}
 function f(n){const dt=Math.min(60,n-last)/1000;last=n;if(vis&&!document.hidden){if(!calm&&!held)T+=dt;if(++n0>20&&cap>.8){slow=slow*.9+dt*.1;if(slow>.03){cap=Math.max(.8,cap-.3);slow=0;n0=0;size()}}if(v.readyState>1&&(!v.paused||v.currentTime>0)&&(fresh||!rvf)){fresh=false;g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,v)}draw();if(!done)words()}requestAnimationFrame(f)}
 size();addEventListener('resize',()=>{size();if(cur>=0)0});requestAnimationFrame(f);}
 label()}
document.fonts.ready.then(fitAll);document.fonts.load('60px Wood').then(fitAll);addEventListener('resize',fitAll);
/* quiet film loops */
const lo=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:'100px'});$$('video[data-loop]').forEach(v=>lo.observe(v));
/* The ballot, then the real calendar */
const vote=$('.vote');if(vote){const A={start:'We’ll find the problem people already pay for, and put your price on it.',stuck:'We’ll find the one thing holding the number down.',alone:'We’ll pick the first job to hand to technology.'};
 let w,open=false,seen=false;const warm=()=>w||(w=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://assets.calendly.com/assets/external/widget.js';s.onload=ok;s.onerror=no;document.head.append(s)}));
  const c=$('.cal'),when=$('.when'),help=$('#calhelp');
 function cal(k){when.hidden=false;$('h3',when).textContent=k?'Good pick. Now grab a time':'Grab a time';$('.when p').textContent=k?A[k]:'It’s just me and you. Free.';fitAll();when.scrollIntoView({block:'start'});
  load().catch(()=>{help.hidden=false});setTimeout(()=>{help.hidden=seen},4000)}
 /* the calendar opens itself, out of sight, while they read the ballot */
 const load=()=>warm().then(()=>{if(open)return;open=true;c.innerHTML='';Calendly.initInlineWidget({url:AB.calendly+'?hide_gdpr_banner=1&primary_color=c91d1c',parentElement:c,utm:{utmSource:'website',utmContent:'doors'}})});
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load().catch(()=>{});o.disconnect()}},{rootMargin:'600px'}).observe(vote);
 const P=$$('.pick',vote);P.forEach(b=>b.onclick=()=>{P.forEach(x=>x.setAttribute('aria-pressed',x===b));lead('PickedDoor',{answer:$('.t',b).textContent});setTimeout(()=>cal(b.dataset.k),calm?0:1300)});
 $('.skip').onclick=()=>cal('');
 addEventListener('message',e=>{if(e.origin!=='https://calendly.com')return;const n=e.data?.event;if(n==='calendly.event_type_viewed'){seen=true;help.hidden=true}if(n==='calendly.event_scheduled'){track('BookedCall');location.href='booked.html'}})}
$$('[data-sound]').forEach(b=>{const v=$(b.dataset.sound);b.onclick=()=>{if(v.muted){$$('video').forEach(o=>{if(o!==v)o.muted=true});$$('[data-sound]').forEach(o=>{if(o!==b)o.textContent='Turn me up'});v.muted=false;v.currentTime=0;v.play();b.textContent='Quiet'}else{v.muted=true;b.textContent='Turn me up'}}});
/* The gift */
$('#gift')?.addEventListener('submit',e=>{e.preventDefault();const f=e.target,m=f.elements.email.value.trim();if(!/^\S+@\S+\.\S{2,}$/.test(m)){$('.err',f).textContent='That email doesn’t look right. Check it and try again.';f.elements.email.focus();return}lead('TookGift',{email:m});f.innerHTML='<a class="btn" href="files/Armani-B2B-The-Next-Level-Has-A-System.pdf" target="_blank" rel="noopener">Open your guide</a>'});
const st=$('.stick');if(st){const hide=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?hide.add(e.target):hide.delete(e.target));st.classList.toggle('on',!hide.size)},{threshold:.08});$$('[data-nostick]').forEach(e=>io.observe(e))}
