// Shared by the concept stores: a working bag and small 3D helpers.
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const Kit={calm:matchMedia('(prefers-reduced-motion:reduce)').matches,clamp:(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix:(a,b,t)=>a+(b-a)*t,ease:t=>t*t*(3-2*t),
hex:h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),blend(a,b,t){a=Kit.hex(a);b=Kit.hex(b);return`rgb(${a.map((v,i)=>Math.round(Kit.mix(v,b[i],t))).join()})`},
through:e=>Kit.clamp(-e.getBoundingClientRect().top/(e.offsetHeight-innerHeight)),
// look(id, option) gives {name, price, note, img, g}
bag({key,look,empty,word='Bag'}){let b={};try{b=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
document.body.insertAdjacentHTML('beforeend',`<div class="k-veil"></div><aside class="k-bag" aria-label="${word}" aria-hidden="true" inert><div class="k-top"><h2>${word}</h2><button data-k="close">Close</button></div><ul class="k-lines"></ul><p class="k-sum"><span>Subtotal</span><b></b></p><button class="k-pay">Check out</button><p class="k-note" role="status"></p></aside>`);
const box=$('.k-bag'),esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);let from;
const open=on=>{document.body.classList.toggle('k-open',on);box.inert=!on;box.setAttribute('aria-hidden',!on);if(on){from=document.activeElement;$('button',box).focus()}else from?.focus({preventScroll:true})};
const paint=()=>{const ks=Object.keys(b).filter(k=>look(...JSON.parse(k)));let n=0,s=0;$('.k-lines').innerHTML=ks.map(k=>{const p=look(...JSON.parse(k));n+=b[k];s+=b[k]*p.price;return`<li><div class="k-th" style="--g:${p.g||''}">${p.img?`<img src="${p.img}" alt="">`:''}</div><div><b>${esc(p.name)}</b>${p.note?`<small>${esc(p.note)}</small>`:''}<span class="k-qty"><button data-k="less" data-key="${esc(k)}" aria-label="Remove one">-</button>${b[k]}<button data-k="more" data-key="${esc(k)}" aria-label="Add one">+</button></span></div><b>$${p.price*b[k]}</b></li>`}).join('')||`<li class="none">${empty}</li>`;
$('.k-sum b').textContent='$'+s;$('.k-pay').disabled=!n;$('.k-note').textContent='';$$('[data-count]').forEach(e=>e.textContent=n);try{localStorage.setItem(key,JSON.stringify(b))}catch(e){}};
document.addEventListener('click',e=>{if(e.target.closest('.k-veil'))return open(false);const t=e.target.closest('[data-k]');if(!t)return;const k=t.dataset.key;({open:()=>open(true),close:()=>open(false),more:()=>{b[k]++;paint()},less:()=>{if(--b[k]<1)delete b[k];paint()}})[t.dataset.k]?.()});
addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});$('.k-pay').onclick=()=>$('.k-note').textContent='Checkout is off in this concept store.';paint();
return{add(id,opt=''){const k=JSON.stringify([id,opt]);b[k]=(b[k]||0)+1;paint();open(true)},paint}},
// stage: renderer, camera and a loop that rests when out of view and lowers its resolution on slow devices
stage(cv,{fov=28,z=11,frame,watch}){let gl;try{gl=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'})}catch(e){document.documentElement.classList.add('nogl');return null}
const T=THREE,S=new T.Scene(),cam=new T.PerspectiveCamera(fov,1,.1,60);cam.position.z=z;gl.outputEncoding=T.sRGBEncoding;gl.toneMapping=T.ACESFilmicToneMapping;const o={gl,S,cam,W:0,H:0,mx:0,my:0};let soft=1,slow=0,last=0,seen=true;
const size=()=>{o.W=cv.clientWidth;o.H=cv.clientHeight;gl.setPixelRatio(Math.min(devicePixelRatio||1,o.W<700?1.6:1.5)*soft);gl.setSize(o.W,o.H,false);cam.aspect=o.W/o.H;cam.updateProjectionMatrix();o.vh=2*z*Math.tan(fov*Math.PI/360);o.vw=o.vh*cam.aspect};
addEventListener('resize',()=>{if(cv.clientWidth!==o.W||Math.abs(cv.clientHeight-o.H)>120)size()});addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){o.mx=e.clientX/innerWidth*2-1;o.my=e.clientY/innerHeight*2-1}},{passive:true});new IntersectionObserver(([e])=>seen=e.isIntersecting).observe(watch||cv);
const tick=t=>{requestAnimationFrame(tick);const gap=t-last;last=t;if(!seen||document.hidden||!o.W)return;if(soft>.5&&gap<400){slow=gap>30?slow+1:Math.max(0,slow-1);if(slow>40){soft*=.75;slow=0;size()}}frame(t,Math.min(60,gap),o);gl.render(S,cam)};
o.start=()=>{size();requestAnimationFrame(tick)};
o.shot=(w,h,set)=>{gl.setPixelRatio(1);gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();set();gl.render(S,cam);return cv.toDataURL('image/webp',.92)};
// boxes: [width, height, x, y, z, colour, strength]
o.room=(bg,boxes)=>{const E=new T.Scene();E.background=new T.Color(bg);boxes.forEach(([w,h,x,y,zz,c,i])=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,zz);m.lookAt(0,0,0);E.add(m)});const g=new T.PMREMGenerator(gl),r=g.fromScene(E,.015).texture;g.dispose();return r};return o},
phys:(c,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:.3,...o}),
lathe(pts,m,g,y=0,n=96){const o=new THREE.Mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),n),m);o.position.y=y;g.add(o);return o},
fonts:l=>Promise.race([Promise.all(l.map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,2500))]).catch(()=>{})};
