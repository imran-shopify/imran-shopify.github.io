{
// Stores: [picture name in img/, store name, one line, card colour]
const top4=[['h_roa','RoamBox','One-product store with a how-it-works section and comparison table.','#6b2608'],['dghero','Diesel Goonz Supply Co.','Apparel and accessories store with its own mobile hero.','#2c3038'],['h_kjv','KJV Word & Light Threads','Full redesign of a faith-based apparel store.','#142f7a'],['h_cut','Cut and Thread','Dark, bold store for a gymwear brand.','#3d3830']];
const more=[['h_rou','Roufia Glamour','Premium fashion store built in French.'],['h_bed','Bedevia','Skincare store with before-and-after sections.'],['h_mou','Moulati','Moroccan-style womenswear, built in French.'],['h_rub','Ruba Hair','Store for a premium raw hair brand.'],['cthero',"Cindy's Tea Shop",'Herbal tea store with bundles and subscribe options.'],['h_inf','Infinite Financial Services','Brand site and package store for a credit repair business.'],['h_opt','Optimize Essentials','Storage cases for wellness supplies.'],['h_cal','Calmora Nest','Lifestyle and home store with several categories.']];

const $=i=>document.getElementById(i),all=(q,r=document)=>[...r.querySelectorAll(q)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

$('stack').innerHTML=top4.map(([i,n,t,c])=>`<article style="background:${c}"><div><h3>${n}</h3><p>${t}</p></div><img src="img/${i}.jpg" alt="${n} homepage" loading="lazy"></article>`).join('');
$('shelf').innerHTML=more.map(([i,n,t])=>`<article><div><img src="img/${i}.jpg" alt="${n} homepage" loading="lazy"></div><h3>${n}</h3><p>${t}</p></article>`).join('');
const names=[...top4,...more].map(s=>s[1]);$('rowa').textContent=names.slice(0,6).join('   /   ');$('rowb').textContent=names.slice(6).join('   /   ');

// Films play only while on screen, and stay paused once the visitor pauses them.
const stopped=new Set(calm?['film','meet']:[]);
const label=b=>{b.textContent=(stopped.has(b.dataset.for)?'Play':'Pause')+(b.dataset.for==='film'?' film':'')};
const seen=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>on&&!stopped.has(v.id)?v.play().catch(()=>{}):v.pause()),{threshold:.15});
all('video').forEach(v=>{if(stopped.has(v.id)){v.autoplay=false;v.pause()}seen.observe(v)});
all('.pause[data-for]').forEach(b=>{label(b);b.onclick=()=>{const v=$(b.dataset.for);if(stopped.delete(v.id))v.play().catch(()=>{});else{stopped.add(v.id);v.pause()}label(b)}});

// Services open one at a time.
const jobs=all('.jobs li'),open=n=>jobs.forEach((l,i)=>{const on=i===n;l.classList.toggle('open',on);l.querySelector('button').setAttribute('aria-expanded',on)});
jobs.forEach((l,i)=>l.querySelector('button').onclick=()=>open(l.classList.contains('open')?-1:i));open(0);

// Clocks for the places most agencies work from.
const zones=[['Me, in Pakistan','Asia/Karachi'],['London','Europe/London'],['New York','America/New_York'],['Sydney','Australia/Sydney']];
$('clocks').innerHTML=zones.map(([n],i)=>`<div${i?'':' class="mine"'}><dt>${n}</dt><dd></dd></div>`).join('');
const hands=all('#clocks dd'),fmt=zones.map(z=>new Intl.DateTimeFormat('en-US',{timeZone:z[1],hour:'numeric',minute:'2-digit'}));
const time=()=>{const d=new Date();hands.forEach((h,i)=>h.textContent=fmt[i].format(d))};time();setInterval(time,5000);

// Code on the left, the matching piece of the real RoamBox homepage on the right: [x, y, width, height] in % of the picture.
const lines=[['<section class="roambox-hero">'],["  {% render 'announcement' %}",[0,0,100,3.7]],["  {% render 'header' %}",[0,3.7,100,10.7]],['  {{ section.settings.photo'],['     | image_url: width: 1800'],['     | image_tag }}',[42.5,14.4,57.5,76.1]],['  <h1>{{ section.settings.title }}</h1>',[0,14.4,42.5,39.1]],['  <p>{{ section.settings.text }}</p>',[0,53.5,42.5,8.5]],['  {% for block in section.blocks %}'],["    {% render 'feature', b: block %}",[0,62,42.5,28.5]],['  {% endfor %}'],["  {% render 'audience-bar' %}",[0,90.5,100,9.5]],['</section>']];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const paint=s=>esc(s).replace(/('[^']*'|"[^"]*")|(\{%|%\}|\{\{|\}\}|&lt;\/?[a-z0-9]+|&gt;)/g,(m,a)=>a?`<q>${m}</q>`:`<em>${m}</em>`);
$('code').innerHTML=lines.map(l=>`<span><b>${paint(l[0])}</b></span>`).join('');
$('shop').innerHTML=lines.filter(l=>l[1]).map(([,[x,y,w,h]])=>`<i style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;--bw:${1e4/w}%;--bh:${1e4/h}%;--bx:${w<100?x/(100-w)*100:0}%;--by:${y/(100-h)*100}%"></i>`).join('')+'<img src="img/h_roa.jpg" alt="">';
const rows=all('#code span'),bits=all('#shop i');let owner=0;const piece=lines.map(l=>l[1]?bits[owner++]:null),total=lines.reduce((n,l)=>n+l[0].length,0);
const write=p=>{let left=Math.round(total*p);lines.forEach(([t],i)=>{const n=clamp(left,0,t.length);rows[i].style.setProperty('--n',n+'ch');rows[i].classList.toggle('on',n>0&&n<t.length);if(piece[i])piece[i].classList.toggle('in',n>=t.length);left-=t.length});$('shop').classList.toggle('done',p>=1)};

if(calm){$('shop').classList.add('done');root.classList.add('flat')}
else{
// Headlines rise word by word.
all('.rise').forEach(h=>{const words=h.textContent.split(' ');h.setAttribute('aria-label',h.textContent);h.innerHTML=words.map((w,i)=>`<span class="w" aria-hidden="true"><b style="--i:${i}">${w}</b></span>`).join(' ');h.classList.add('wait')});
const lift=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');lift.unobserve(e.target)}}),{threshold:.2});
all('main .rise').forEach(h=>lift.observe(h));

// Counters roll like an odometer.
all('[data-n]').forEach(b=>{const n=b.dataset.n;b.setAttribute('role','img');b.setAttribute('aria-label',n);b.innerHTML=[...n].map((d,i)=>`<span style="--d:${d};--i:${i}">${[...'0123456789'].map(x=>`<i>${x}</i>`).join('')}</span>`).join('');b.classList.add('wait')});
const roll=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');roll.unobserve(e.target)}}),{threshold:.4});
all('[data-n]').forEach(b=>roll.observe(b));

// The statement lights up as it is read.
const say=document.querySelector('.words');say.innerHTML=say.textContent.split(' ').map(w=>`<i>${w}</i>`).join(' ');const lit=all('i',say);

// Everything tied to scrolling, worked out once per frame.
const film=document.querySelector('.film'),lens=document.querySelector('.lens'),cards=all('#stack article'),build=$('build'),wall=$('wall'),shelf=$('shelf'),room=$('room'),steps=$('steps'),dots=all('li',steps),band=document.querySelector('.names'),pics=all('img',shelf);
const through=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))},near=el=>{const r=el.getBoundingClientRect();return r.bottom>-200&&r.top<innerHeight+200};
let slide=0;
const size=()=>{root.classList.toggle('flat',innerWidth<=860);shelf.style.transform='';slide=0;if(innerWidth>860){slide=Math.max(0,shelf.scrollWidth-innerWidth);wall.style.height=innerHeight+slide+'px'}else wall.style.height='';draw()};
const draw=()=>{
 if(film&&near(film))lens.style.setProperty('--p',through(film).toFixed(4));
 if(near(band)){const r=band.getBoundingClientRect(),p=(innerHeight-r.top)/(innerHeight+r.height),a=$('rowa'),b=$('rowb');a.style.transform=`translateX(${-p*Math.max(0,a.offsetWidth-innerWidth*.7)}px)`;b.style.transform=`translateX(${-(1-p)*Math.max(0,b.offsetWidth-innerWidth*.7)}px)`}
 if(near(say)){const r=say.getBoundingClientRect(),p=clamp((innerHeight*.82-r.top)/(r.height+innerHeight*.32));lit.forEach((w,i)=>w.style.setProperty('--o',clamp(p*lit.length*1.08-i,.2,1).toFixed(2)))}
 if(near(build))write(clamp(through(build)*1.22-.04));
 cards.forEach((c,i)=>{const next=cards[i+1];if(next&&near(c)){const r=next.getBoundingClientRect();c.style.setProperty('--p',clamp(1-(r.top-92)/(innerHeight*.75)).toFixed(3))}});
 if(slide&&near(wall)){const p=through(wall);shelf.style.transform=`translateX(${-p*slide}px)`;pics.forEach((im,i)=>im.style.setProperty('--s',clamp(p*1.6-i*.08).toFixed(3)))}
 if(near(room)){const p=through(room);room.style.setProperty('--k',(1-clamp(p/.55)).toFixed(3));room.style.setProperty('--t',clamp((p-.5)/.25).toFixed(3))}
 if(near(steps)){const r=steps.getBoundingClientRect(),p=clamp((innerHeight*.62-r.top)/(r.height-60));steps.style.setProperty('--p',p.toFixed(3));dots.forEach(d=>d.classList.toggle('lit',d.offsetTop<=p*(r.height-60)))}
};
let due=false;addEventListener('scroll',()=>{if(!due){due=true;requestAnimationFrame(()=>{due=false;draw()})}},{passive:true});
addEventListener('resize',size);addEventListener('load',size);size();

// Light that follows the mouse, tilting screens, and a button that leans towards the pointer.
if(mouse){const glow=$('glow');addEventListener('pointermove',e=>{glow.style.opacity=1;glow.style.transform=`translate(${e.clientX}px,${e.clientY}px)`},{passive:true});
 cards.forEach(c=>{const im=c.querySelector('img');c.onpointermove=e=>{const r=c.getBoundingClientRect();im.style.setProperty('--rx',(((e.clientX-r.left)/r.width-.5)*9).toFixed(2));im.style.setProperty('--ry',((.5-(e.clientY-r.top)/r.height)*7).toFixed(2))};c.onpointerleave=()=>{im.style.setProperty('--rx',0);im.style.setProperty('--ry',0)}});
 const pull=$('pull');pull.style.transition='transform .25s ease-out,background .2s';pull.onpointermove=e=>{const r=pull.getBoundingClientRect();pull.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`};pull.onpointerleave=()=>pull.style.transform=''}
}

// Dots that can take the shape of any drawing.
const tones=['#c8f53c','#f4f1ea','#f4f1ea','#f0a583'];
const shape=(w,h,n,art)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle=g.strokeStyle='#fff';art(g,w,h);const d=g.getImageData(0,0,w,h).data,spots=[],gap=Math.max(2,Math.round(Math.sqrt(w*h/60000)));for(let y=0;y<h;y+=gap)for(let x=0;x<w;x+=gap)if(d[(y*w+x)*4+3]>120)spots.push([x,y]);for(let i=spots.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[spots[i],spots[j]]=[spots[j],spots[i]]}return spots.length?Array.from({length:n},(_,i)=>spots[i%spots.length]):[]};
const fit=c=>{const s=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;c.width=w*s;c.height=h*s;const g=c.getContext('2d');g.setTransform(s,0,0,s,0,0);return[g,w,h]};
const type=(g,t,w,h,most,font)=>{let z=most;do g.font=font(z);while(g.measureText(t).width>w&&(z-=4)>12);g.textAlign='center';g.textBaseline='middle';return z};
const heavy=z=>`900 ${z}px Archivo, Impact, sans-serif`;

// Footer: the name in dots, which scatter from the pointer.
const sign=$('sign');let spots=[],pen,W,H,px=-999,py=-999,live=false,held=0;
const lay=()=>{[pen,W,H]=fit(sign);const n=innerWidth<700?1900:6000;const to=shape(Math.round(W),Math.round(H),n,(g,w,h)=>{type(g,'IMRAN',w*.96,h,h*1.12,heavy);g.fillText('IMRAN',w/2,h*.54)});spots=to.map(([x,y],i)=>{const o=spots[i];return{x:o?o.x:Math.random()*W,y:o?o.y:Math.random()*H,tx:x,ty:y,vx:0,vy:0,c:i%4}});if(calm){spots.forEach(s=>{s.x=s.tx;s.y=s.ty});dab()}};
const dab=()=>{pen.clearRect(0,0,W,H);const r=innerWidth<700?1.7:2.4;for(let k=0;k<4;k++){pen.fillStyle=tones[k];for(const s of spots)if(s.c===k)pen.fillRect(s.x,s.y,r,r)}};
const move=()=>{if(!live)return;for(const s of spots){const dx=s.x-px,dy=s.y-py,q=dx*dx+dy*dy;if(q<8100){const d=Math.sqrt(q)||1,f=(90-d)*.05;s.vx+=dx/d*f;s.vy+=dy/d*f}s.vx=(s.vx+(s.tx-s.x)*.045)*.82;s.vy=(s.vy+(s.ty-s.y)*.045)*.82;s.x+=s.vx;s.y+=s.vy}dab();requestAnimationFrame(move)};
const ready=Promise.race([document.fonts?document.fonts.load('900 100px Archivo'):0,new Promise(r=>setTimeout(r,900))]).catch(()=>{});
ready.then(()=>{lay();let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth!==wide){wide=innerWidth;clearTimeout(held);held=setTimeout(lay,200)}});
if(!calm){new IntersectionObserver(([e])=>{const was=live;live=e.isIntersecting;if(live&&!was)move()}).observe(sign);
sign.onpointermove=e=>{const r=sign.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top};sign.onpointerleave=()=>{px=py=-999}}});

// Opening: dots spell Liquid code, turn into a store page, then clear to show the film. Once per visit.
const heads=document.querySelectorAll('header .rise'),show=()=>heads.forEach(h=>h.classList.remove('wait'));let been=true;try{been=true||!!sessionStorage.getItem('seen');sessionStorage.setItem('seen',1)}catch(e){}
if(calm||been||scrollY>50||location.hash)show();
else{
const box=document.createElement('div');box.id='intro';box.innerHTML='<canvas aria-hidden="true"></canvas><button>Skip</button>';document.body.append(box);
let over=false;const end=()=>{if(over)return;over=true;box.classList.add('off');show();setTimeout(()=>box.remove(),750)};
box.querySelector('button').onclick=end;addEventListener('wheel',end,{once:true,passive:true});addEventListener('touchmove',end,{once:true,passive:true});addEventListener('keydown',end,{once:true});setTimeout(end,4600);
ready.then(()=>{if(over)return;const[g,w,h]=fit(box.querySelector('canvas')),n=w<700?1500:3600,r=w<700?1.8:2.5;
const code=shape(w|0,h|0,n,(g,w,h)=>{type(g,'{% section %}',w*.8,h,170,z=>`600 ${z}px "JetBrains Mono", Consolas, monospace`);g.fillText('{% section %}',w/2,h/2)});
const page=shape(w|0,h|0,n,(g,w,h)=>{const W=Math.min(w*.84,h*1.15,860),H=W*.64,x=(w-W)/2,y=(h-H)/2,b=(a,c,d,e)=>g.fillRect(x+W*a,y+H*c,W*d,H*e);g.lineWidth=5;g.strokeRect(x,y,W,H);b(0,.09,1,.008);b(.03,.035,.12,.025);b(.7,.035,.06,.02);b(.79,.035,.06,.02);b(.88,.035,.06,.02);b(.05,.2,.34,.06);b(.05,.3,.26,.06);b(.05,.41,.3,.014);b(.05,.445,.24,.014);b(.05,.5,.13,.06);g.strokeRect(x+W*.5,y+H*.17,W*.45,H*.42);for(let i=0;i<4;i++){g.strokeRect(x+W*(.05+i*.23),y+H*.67,W*.2,H*.19);b(.05+i*.23,.89,.13,.018)}});
if(!code.length||!page.length)return end();
const p=code.map((c,i)=>{const a=Math.random()*6.283,d=Math.max(w,h)*(.35+Math.random()*.5);return{sx:w/2+Math.cos(a)*d,sy:h/2+Math.sin(a)*d,a:c,b:page[i],l:Math.random()*.35,k:i%4,o:a}});
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,part=(t,a,b,l)=>ease(clamp(((t-a)/(b-a)-l)/(1-.35)));let t0;
const go=now=>{t0=t0??now;const t=(now-t0)/1000;g.clearRect(0,0,w,h);
for(let k=0;k<4;k++){g.fillStyle=tones[k];for(const s of p)if(s.k===k){const u=part(t,0,1.1,s.l),v=part(t,1.45,2.45,s.l),z=clamp((t-2.9)/.8)**2*Math.max(w,h);g.fillRect(s.sx+(s.a[0]-s.sx)*u+(s.b[0]-s.a[0])*v+Math.cos(s.o)*z,s.sy+(s.a[1]-s.sy)*u+(s.b[1]-s.a[1])*v+Math.sin(s.o)*z,r,r)}}
if(t>3)end();if(t<3.9&&box.isConnected)requestAnimationFrame(go)};requestAnimationFrame(go)})}
}
