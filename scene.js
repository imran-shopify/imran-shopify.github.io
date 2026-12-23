// The film: a street at night, a shop, and a walk through it past stores and customers. Scroll position drives the camera.
{
const film=document.querySelector('.walk'),cv=document.getElementById('scene'),caps=[...document.querySelectorAll('.cap')],bar=document.querySelector('.bar b');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let gl=null;
try{ if(window.THREE) gl=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'}) }catch(e){}
if(!gl||calm) document.documentElement.classList.add('nowalk');
else{
const T=THREE,S=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.05,140);
gl.outputEncoding=T.sRGBEncoding; gl.shadowMap.enabled=true; gl.shadowMap.type=T.PCFSoftShadowMap;
const M=(c,e)=>new T.MeshLambertMaterial({color:c,...(e?{emissive:e}:{})}),glow=c=>new T.MeshBasicMaterial({color:c});
const add=(g,m,x,y,z,p=S)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const box=(w,h,d,m,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p);
const cyl=(a,b,h,m,x,y,z,p,n=20)=>add(new T.CylinderGeometry(a,b,h,n),m,x,y,z,p);
const paint=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
const face='Archivo,Arial,sans-serif';
S.background=paint(16,512,(g,w,h)=>{const k=g.createLinearGradient(0,0,0,h);k.addColorStop(0,'#07080c');k.addColorStop(.45,'#141a2b');k.addColorStop(.66,'#2b3145');k.addColorStop(1,'#3a3c4a');g.fillStyle=k;g.fillRect(0,0,w,h)});
S.fog=new T.Fog('#1b2030',20,70);
S.add(new T.HemisphereLight('#aeb9d6','#2a2622',.62));
const sun=new T.DirectionalLight('#b9c8ff',.42);sun.position.set(-11,13,15);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-16,right:16,top:14,bottom:-8,near:1,far:50});sun.shadow.bias=-.002;S.add(sun);
const warm=new T.PointLight('#ffe0b8',.95,20,1.2);warm.position.set(0,3.6,-6.5);S.add(warm);const warm2=new T.PointLight('#ffe0b8',.7,16,1.2);warm2.position.set(0,3.6,-13.5);S.add(warm2);const spill=new T.PointLight('#ffd9a0',.9,11,1.5);spill.position.set(0,2.4,2.4);S.add(spill);

// Street
box(90,.1,9,M('#1d2027'),0,-.2,10); box(90,.24,5.4,M('#3a3d46'),0,-.13,2.7); box(90,.24,8,M('#30333b'),0,-.13,18.6);
for(let i=-10;i<11;i++) box(1.6,.02,.16,M('#8a8f9c'),i*3.4,-.14,10);
for(let i=-18;i<19;i++) box(.03,.01,5.2,M('#2b2e36'),i*1.6,0,2.7);
const block=(x,w,h,c,trim)=>{box(w,h,9,M(c),x,h/2,-4.6);box(w+.3,.35,9.3,M(trim),x,h+.1,-4.6);
 for(let r=0;r<Math.floor((h-3)/2.2);r++)for(let i=0;i<Math.floor(w/1.9);i++){const a=x-w/2+1.1+i*1.9,b=4.1+r*2.2,on=(r*3+i*5+w)%4<2;box(1.06,1.5,.1,M(trim),a,b,-.06);box(.84,1.28,.1,on?glow('#e8c98a'):M('#1a1d25'),a,b,-.01)}
 box(w-1,2.1,.1,M('#14161b'),x,1.35,-.05);box(w-.6,.5,.7,M(trim),x,2.75,.2)};
block(-9,9.6,8.6,'#3a3f4d','#5b6070');block(-18,8,11,'#4a4448','#2b2c33');block(9.2,10,10.6,'#434650','#666a78');block(19,9,7.6,'#35313a','#575a66');
for(let i=0;i<13;i++) box(5,9+(i*7%11),4,glow(i%2?'#1c2130':'#222838'),-38+i*6.4,5,-34);
const tree=(x,z,s)=>{cyl(.09,.14,2.2,M('#2b2622'),x,1.1,z);[[0,3,0,1.05],[.6,2.6,.2,.75],[-.6,2.7,-.1,.8]].forEach(q=>add(new T.IcosahedronGeometry(q[3]*s,1),M('#3f5a34'),x+q[0]*s,q[1],z+q[2]))};
tree(-6.6,4.2,1);tree(7.2,4.2,1.1);tree(15,4.2,1.2);tree(-14,4.2,1);
const lamp=x=>{cyl(.05,.09,4,M('#14161b'),x,2,4.7);box(.5,.08,.5,M('#14161b'),x,4.25,4.7);add(new T.SphereGeometry(.2,14,10),glow('#fff0c0'),x,4.05,4.7)};lamp(-4.9);lamp(5);lamp(12);
const bench=new T.Group();[0,.16,.32].forEach(z=>box(2,.06,.12,M('#5a4636'),0,.5,z,bench));[.72,.9].forEach(y=>box(2,.13,.05,M('#5a4636'),0,y,-.1,bench));[-.8,.8].forEach(x=>box(.08,.5,.4,M('#14161b'),x,.25,.15,bench));bench.position.set(5.6,0,1.1);S.add(bench);

// Shop front
const wine=M('#15171b'),cream=M('#f4f1ea'),brass=M('#c8f53c','#3c4a10'),hot=M('#f0a583');
box(.5,3.1,.5,wine,-3.95,1.55,0);box(.5,3.1,.5,wine,3.95,1.55,0);box(.22,3.1,.36,wine,-1.4,1.55,0);box(.22,3.1,.36,wine,1.4,1.55,0);
for(const x of[-2.6,2.6]){box(2.2,.55,.36,wine,x,.28,0);box(1.7,.05,.02,brass,x,.4,.19);box(1.7,.05,.02,brass,x,.16,.19);
 const g=add(new T.PlaneGeometry(2.2,2.5),new T.MeshLambertMaterial({color:'#ffe9cf',transparent:true,opacity:.16}),x,1.8,.02);g.castShadow=false}
box(8.4,1.5,.5,wine,0,3.85,0);box(8.8,.16,.8,brass,0,4.66,.08);box(8.4,4,9,M('#2b2e36'),0,6.7,-4.6);box(8.9,.4,9.5,wine,0,8.85,-4.6);
for(const x of[-2.7,0,2.7]){box(1.5,2.1,.12,wine,x,6.5,-.08);box(1.25,1.85,.12,glow('#ffdf9e'),x,6.5,-.04);box(.06,1.85,.14,wine,x,6.5,-.02);box(1.25,.06,.14,wine,x,6.7,-.02);box(1.8,.16,.4,cream,x,5.38,.1);
 for(let i=0;i<5;i++)add(new T.IcosahedronGeometry(.17,0),i%2?hot:M('#4c6a3d'),x-.6+i*.3,5.58,.16)}
const signTex=()=>paint(2048,300,(g,w,h)=>{g.fillStyle='#0b0c0e';g.fillRect(0,0,w,h);g.fillStyle='#f4f1ea';g.textAlign='center';g.textBaseline='middle';g.font='900 168px '+face;g.fillText('SYED IMRAN',w/2,122);g.font='700 58px '+face;g.fillStyle='#c8f53c';g.fillText('Shopify stores, built to order',w/2,246)});
const sign=add(new T.PlaneGeometry(7.4,1.08),new T.MeshBasicMaterial({map:signTex()}),0,3.98,.27);
const aw=new T.Group();for(let i=0;i<14;i++){const m=i%2?cream:hot;box(.6,.05,1.6,m,-3.9+i*.6,0,0,aw);const s=cyl(.3,.3,.05,m,-3.9+i*.6,-.05,.8,aw,18);s.rotation.x=Math.PI/2}aw.rotation.x=.42;aw.position.set(0,3.05,.95);S.add(aw);
const L=new T.Group(),R=new T.Group();for(const[g,s]of[[L,-1],[R,1]]){const p=new T.MeshLambertMaterial({color:'#ffe9cf',transparent:true,opacity:.2});box(1.24,2.8,.03,p,s*.64,1.5,0,g).castShadow=false;box(.08,3,.08,brass,s*.05,1.5,0,g);box(.08,3,.08,brass,s*1.24,1.5,0,g);box(1.26,.08,.08,brass,s*.64,2.96,0,g);box(1.26,.16,.08,brass,s*.64,.08,0,g);cyl(.025,.025,.7,wine,s*.16,1.4,.08,g);S.add(g)}
for(const x of[-1.95,1.95]){cyl(.3,.22,.5,cream,x,.25,.75);add(new T.IcosahedronGeometry(.42,1),M('#3f5a34'),x,.85,.75);add(new T.IcosahedronGeometry(.27,1),M('#4c6a3d'),x,1.32,.75)}
const ab=new T.Group();const board=paint(300,420,(g,w,h)=>{g.fillStyle='#0b0c0e';g.fillRect(0,0,w,h);g.fillStyle='#c8f53c';g.textAlign='center';g.font='900 88px '+face;g.fillText('Open',w/2,140);g.font='700 40px '+face;g.fillText('for agency',w/2,235);g.fillText('work',w/2,285)});
box(.74,1.04,.05,brass,0,.52,0,ab);add(new T.PlaneGeometry(.66,.94),new T.MeshBasicMaterial({map:board}),0,.53,.03,ab);ab.rotation.set(-.16,.32,0);ab.position.set(-3.3,0,2.2);S.add(ab);

// Inside
const wood=paint(512,512,(g,w)=>{for(let i=0;i<8;i++){g.fillStyle=['#4a3a2f','#44352b','#503f33','#3f3128'][i%4];g.fillRect(i*64,0,64,w);g.fillStyle='#2a201a';g.fillRect(i*64,0,2,w);g.fillRect(i*64,(i*151)%w,64,3)}});wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.repeat.set(3,6);
const fl=add(new T.PlaneGeometry(8.2,19),new T.MeshLambertMaterial({map:wood}),0,.012,-9.4);fl.rotation.x=-Math.PI/2;
box(.2,4.4,19,M('#2a2d35','#090a0d'),-4.1,2.2,-9.4);box(.2,4.4,19,M('#2a2d35','#090a0d'),4.1,2.2,-9.4);box(8.4,.2,19,M('#22242a','#0a0b0d'),0,4.3,-9.4);box(8.4,4.4,.2,M('#1b1d22','#08090b'),0,2.2,-18.6);
for(const x of[-4,4]){box(.06,.9,19,wine,x*.997,.45,-9.4)}
for(let i=0;i<5;i++){const z=-2.6-i*3.4;for(const x of[-1.6,1.6]){cyl(.012,.012,.7,wine,x,3.85,z);const s=cyl(.1,.34,.3,wine,x,3.45,z);s.castShadow=false;add(new T.SphereGeometry(.13,12,8),glow('#fff2c4'),x,3.32,z)}}
const ld=new T.TextureLoader(),pic=n=>{const t=ld.load('img/'+n+'.jpg',()=>dirty=true);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
const show=(n,w,h,x,y,z,ry,frame)=>{const g=new T.Group(),t=pic(n);box(w+.14,h+.14,.07,frame||wine,0,0,-.045,g);const p=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}),0,0,.005,g);p.castShadow=false;
 ld.load('img/'+n+'.jpg',q=>{const a=q.image.width/q.image.height,b=w/h;if(a>b){t.repeat.x=b/a;t.offset.x=(1-b/a)/2}else{t.repeat.y=a/b;t.offset.y=1-a/b}t.needsUpdate=true;dirty=true});
 g.position.set(x,y,z);g.rotation.y=ry;S.add(g);return g};
const people=[],at=new T.Vector3();
const person=(name,x,y,h,g)=>{const v=document.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,preload:'none',src:'video/'+name+'.mp4'});v.setAttribute('muted','');v.setAttribute('playsinline','');
 const t=new T.VideoTexture(v);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;
 // The clip carries colour in its top half and the cut-out shape in its bottom half.
 const m=new T.ShaderMaterial({uniforms:{t:{value:t},f:{value:1}},transparent:true,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;uniform float f;varying vec2 u;void main(){vec2 q=clamp(u,vec2(.004),vec2(.996));vec3 c=texture2D(t,vec2(q.x,.5+q.y*.5)).rgb;float a=texture2D(t,vec2(q.x,q.y*.5)).g;a=smoothstep(.12,.9,a);gl_FragColor=vec4(c*vec3(.93,.9,.87),a*f);}'});
 const o=new T.Mesh(new T.PlaneGeometry(1,1),m);o.visible=false;o.position.set(x,y+h/2,0);g.add(o);
 const p={v,o,m,g,on:false};v.addEventListener('loadeddata',()=>{const w=h*v.videoWidth/(v.videoHeight/2);o.scale.set(w,h,1);o.visible=true;dirty=true});people.push(p)};
// side: which end of the counter the customer stands at (1 is right, seen from the aisle)
const stand=(n,x,z,ry,side,who,y,h)=>{const d=new T.Group();d.position.set(x,0,z);d.rotation.y=ry;S.add(d);
 box(3.7,.09,.62,cream,0,1.0,.12,d);box(3.5,.96,.46,wine,0,.48,.1,d);box(3.5,.03,.02,brass,0,.86,.34,d);box(3.5,.03,.02,brass,0,.12,.34,d);
 const sx=-side*.68,g=show(n,2.2,1.38,0,0,0,0,wine);S.remove(g);g.position.set(sx,1.84,.06);d.add(g);const e=add(new T.PlaneGeometry(2.46,1.64),glow('#c8f53c'),sx,1.84,-.035,d);e.castShadow=false;
 person(who,side*1.27,y,h,d);people[people.length-1].o.position.z=-.12;return d};
let dirty=true;
stand('h_roa',-2.05,-5.6,.62,1,'customer-a',.95,1.38);
stand('dghero',2.05,-10,-.62,-1,'customer-b',.95,1.16);
stand('h_rou',-2.05,-14.1,.62,1,'customer-c',.93,1.34);
[['h_kjv',-3.96,-2.5,1],['h_cut',3.96,-3.2,-1],['cthero',3.96,-5.9,-1],['h_bed',-3.96,-9,1],['h_mou',3.96,-12.6,-1],['h_rub',-3.96,-15.4,1],['h_inf',3.96,-15.2,-1]].forEach(([n,x,z,s])=>show(n,1.9,1.2,x,2.15,z,s*Math.PI/2,brass));
// Counter and laptop
box(3.6,.95,.9,wine,0,.48,-16.6);box(3.8,.08,1.05,cream,0,.99,-16.6);for(let i=0;i<9;i++)box(.04,.8,.02,brass,-1.6+i*.4,.48,-16.14);
box(.95,.03,.62,M('#9a9da6'),0,1.05,-16.5);box(.8,.005,.3,M('#2b2e35'),0,1.07,-16.58);
const lap=new T.Group();box(.95,.62,.03,M('#15171b'),0,.31,-.02,lap);add(new T.PlaneGeometry(.89,.56),glow(new T.Color('#0b0c0e').convertSRGBToLinear()),0,.31,.002,lap);lap.position.set(0,1.06,-16.82);S.add(lap);
cyl(.09,.07,.16,cream,1,1.11,-16.5);cyl(.12,.1,.24,hot,-1.2,1.15,-16.6);add(new T.IcosahedronGeometry(.22,1),M('#3f5a34'),-1.2,1.42,-16.6);
const backTex=()=>paint(1500,225,(g,w,h)=>{g.fillStyle='#c8f53c';g.textAlign='center';g.textBaseline='middle';g.font='900 120px '+face;g.fillText('14 stores built',w/2,h/2)});
const back=add(new T.PlaneGeometry(6,.9),new T.MeshBasicMaterial({transparent:true,map:backTex()}),0,3,-18.48);back.castShadow=false;

document.fonts&&document.fonts.load('900 60px Archivo').then(()=>{sign.material.map=signTex();back.material.map=backTex();dirty=true}).catch(()=>{});

// Camera path: [progress, position, look at]
const K=[[0,[5.4,1.7,16],[-4.2,4.3,0]],[.11,[2.6,1.8,9.6],[0,3,0]],[.21,[0,1.7,4.2],[0,1.95,-4]],[.29,[.2,1.65,-.4],[-.7,1.65,-6]],[.38,[.75,1.62,-2.5],[-1.55,1.6,-5.8]],[.46,[.7,1.62,-2.9],[-1.45,1.6,-5.85]],[.54,[.35,1.65,-5.4],[1,1.6,-10]],[.61,[-.6,1.62,-6.95],[1.55,1.6,-10.2]],[.69,[-.55,1.62,-7.35],[1.45,1.6,-10.25]],[.77,[-.3,1.65,-9.6],[-.9,1.6,-14]],[.84,[.6,1.62,-11.1],[-1.55,1.6,-14.3]],[.92,[.55,1.62,-11.5],[-1.45,1.6,-14.35]],[1,[.25,1.7,-12.9],[.1,1.55,-17]]];
const v=a=>new T.Vector3(...a),P=new T.CatmullRomCurve3(K.map(k=>v(k[1])),false,'catmullrom',.35),Q=new T.CatmullRomCurve3(K.map(k=>v(k[2])),false,'catmullrom',.35);
const map=p=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;return(i+Math.min(1,Math.max(0,(p-K[i][0])/(K[i+1][0]-K[i][0]))))/(K.length-1)};
const fade=(p,a,b,c,d)=>Math.max(0,Math.min(1,(p-a)/(b-a),(d-p)/(d-c))),span=[[-1,-.5,.08,.15],[.33,.37,.46,.5],[.56,.6,.69,.73],[.79,.83,.92,.955]];
let paused=false,cur=0,W=0,H=0,mx=0,my=0,sx=0,sy=0;const look=new T.Vector3();
const goal=()=>calm?0:Math.max(0,Math.min(1,-film.getBoundingClientRect().top/(film.offsetHeight-innerHeight)));
const size=()=>{W=cv.clientWidth;H=cv.clientHeight;gl.setPixelRatio(Math.min(devicePixelRatio||1,W<700?1.5:1.25));gl.setSize(W,H,false);cam.aspect=W/H;cam.fov=50;back.scale.setScalar(W<H?.6:1);cam.updateProjectionMatrix();dirty=true};
new ResizeObserver(size).observe(cv);size();
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}},{passive:true});
const draw=p=>{P.getPoint(map(p),cam.position);Q.getPoint(map(p),look);if(W<H&&p<.24){const q=1-p/.24;cam.position.z+=3*q;look.x+=3.6*q;look.y+=1.2*q}const k=Math.max(0,1-p*1.02);cam.position.x+=sx*.5*k;cam.position.y-=sy*.25*k;if(W<H&&p>.3)look.x*=1.06;cam.lookAt(look);
 // Step past a customer without their picture filling the view
 people.forEach(q=>{q.o.getWorldPosition(at);q.m.uniforms.f.value=Math.max(0,Math.min(1,(at.distanceTo(cam.position)-1.1)/.7))});
 // Tall screens need a wider lens inside, then it closes in on the laptop
 if(W<H){const s=(a,b)=>{const x=Math.max(0,Math.min(1,(p-a)/(b-a)));return x*x*(3-2*x)};cam.fov=62+20*s(.22,.36);cam.updateProjectionMatrix()}
 const o=Math.max(0,Math.min(1,(p-.15)/.09))*1.12;L.position.x=-o;R.position.x=o;
 caps.forEach((c,i)=>{const f=fade(p,...span[i]);c.style.opacity=f;c.style.transform=`translateY(${(1-f)*(i?26:-30)}px)`});bar.style.transform=`scaleX(${p})`;
 gl.render(S,cam)};
let loaded=false;const wake=()=>{const inside=cur>.16&&!paused;if(cur>.12&&!loaded){loaded=true;people.forEach(p=>{p.v.preload='auto';p.v.load()})}people.forEach(p=>{const z=cam.position.z-p.g.position.z,on=inside&&z>-1&&z<8.5;if(on!==p.on){p.on=on;on?p.v.play().catch(()=>{}):p.v.pause()}});return people.some(p=>p.on)};
const btn=film.querySelector('[data-walk]');btn.onclick=()=>{paused=!paused;btn.textContent=paused?'Play people':'Pause people';wake()};
new IntersectionObserver(([e])=>{if(!e.isIntersecting)people.forEach(p=>{p.on=false;p.v.pause()})}).observe(film);
let last=0,n=0;cur=goal();
const tick=t=>{requestAnimationFrame(tick);const g=goal(),r=film.getBoundingClientRect();if(r.bottom<0||document.hidden)return;
 const dt=Math.min(.05,(t-last)/1000);last=t;const e=1-Math.exp(-dt*7);cur+=(g-cur)*e;if(!calm){sx+=(mx-sx)*e*.5;sy+=(my-sy)*e*.5}
 const moving=Math.abs(g-cur)>.00005||(Math.abs(mx-sx)+Math.abs(my-sy)>.002);
 if(n<3){n++;dirty=true}else gl.shadowMap.autoUpdate=false;
 const alive=wake();btn.hidden=!alive&&!paused;if(moving||dirty||alive){dirty=false;draw(cur)}};
requestAnimationFrame(tick);
window.__film={draw,info:()=>gl.info.render};
}
}
