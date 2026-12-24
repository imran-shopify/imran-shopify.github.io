// The day: scroll moves the clock from 05:30 to 22:15, the sky with it, and brings on the product made for each hour.
{
const day=$('.day'),view=$('.view'),cv=$('#gl'),bar=$('.bar'),root=document.documentElement,panels=[$('.open'),...$$('.panel:not(.open)')],digits=$$('.clock span');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
let gl=null;try{if(window.THREE)gl=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'})}catch(e){}
// sky top, middle, bottom, text, sun, minutes of the day
const hours=[['#8c9ce0','#f2b3b0','#ffd8b4','#171a33','#fff0d6',330],['#93a6e6','#f7bfb3','#ffe0bd','#171a33','#fff3dc',400],['#ffbf62','#ffd991','#fff0d0','#2b1a10','#fffaf0',435],['#3f9fe6','#8fcaf2','#e2f2f5','#0b2136','#ffffff',750],['#05071a','#171a4d','#5a3f8c','#eef0f8','#dfe4ff',1335]].map(h=>h.map(v=>typeof v==='string'?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)):v));
const rgb=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],t))).join()})`;
let W=0,H=0;
const paintSky=p=>{const k=Math.min(3,Math.floor(p)),t=p-k,a=hours[k],b=hours[k+1];['--s1','--s2','--s3','--c','--sun'].forEach((n,i)=>view.style.setProperty(n,rgb(a[i],b[i],i===3?ease(clamp((t-.35)/.3)):t)));
const over=day.getBoundingClientRect().bottom>70;root.style.setProperty('--c',over?view.style.getPropertyValue('--c'):'#171a33');bar.classList.toggle('solid',!over);
const m=Math.round(mix(a[5],b[5],t)),s=String(m/60|0).padStart(2,'0')+String(m%60).padStart(2,'0');digits.forEach((d,i)=>{if(d.textContent!==s[i])d.textContent=s[i]});view.style.setProperty('--k',clamp(p*2.2-.7)*(.95));
const arc=clamp(p/3.35),moon=clamp((p-3.4)/.6),size=$('.sun').offsetWidth;let x=mix(-.05,1.02,arc)*W,y=(.82-Math.sin(arc*Math.PI)*.72)*H;if(p>3.35){x=.76*W;y=mix(-.4,.2,ease(moon))*H}
$('.sun').style.transform=`translate(${x-size/2}px,${y-size/2}px) scale(${p>3.35?.42:mix(1,.62,Math.sin(arc*Math.PI))})`;$('.sun').classList.toggle('moon',p>3.35);
panels.forEach((e,i)=>{const o=clamp(1-Math.abs(p-i)*3.4);e.style.opacity=o;e.style.transform=`translateY(${(1-o)*24*(p>i?-1:1)}px)`;e.classList.toggle('on',o>.6);e.inert=o<.3})};
const raw=()=>clamp(-day.getBoundingClientRect().top/(day.offsetHeight-innerHeight))*4,hold=r=>{const k=Math.min(3,Math.floor(r));return k+ease(clamp((r-k-.22)/.56))};
const fonts=Promise.race([Promise.all(['300 90px Unbounded','500 40px Figtree'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});
if(!gl){root.classList.add('nogl');paintSky(0)}
else fonts.then(()=>{
const T=THREE,S=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,60);cam.position.z=11;gl.outputEncoding=T.sRGBEncoding;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=.92;
// Studio: soft boxes baked into a reflection map
const studio=dark=>{const E=new T.Scene();E.background=new T.Color(dark?'#1a1c3a':'#8e97b4');const box=(w,h,x,y,z,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
if(dark){box(3,9,-6,1,2,'#a9b8ff',7);box(1.4,9,6,1,1,'#ff9ad0',6);box(8,2,0,7,1,'#8f9fff',3)}else{box(4,10,-6,1,3,'#fff',3.6);box(1.6,10,6.5,0,2,'#fff1dc',3.6);box(9,3,0,8,0,'#fff',2.4);box(3,10,0,0,-8,'#fff',1.4);box(1.2,10,3,0,7,'#30364f',1)}
const g=new T.PMREMGenerator(gl),r=g.fromScene(E,.03).texture;g.dispose();return r};
const lightRoom=studio(false),darkRoom=studio(true);S.environment=lightRoom;
const key=new T.DirectionalLight('#fff',.75);key.position.set(-3,4,6);S.add(key);
const P=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.25,metalness:0,clearcoat:1,clearcoatRoughness:.12,...o});
const lathe=(pts,m,g,y=0)=>{const o=new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),96),m);o.position.y=y;g.add(o);return o};
const curve=(pts,n=60)=>new T.SplineCurve(pts.map(p=>new T.Vector2(...p))).getPoints(n).map(p=>[Math.max(0,p.x),p.y]);
// Straight wall with rounded shoulders: r radius, y0 to y1, corner sizes a (bottom) and b (top), n inner radius at the top
const body=(r,y0,y1,a,b,n)=>{const p=[[0,y0]];for(let i=0;i<=10;i++){const t=i/10*Math.PI/2;p.push([r-a+Math.sin(t)*a,y0+a-Math.cos(t)*a])}for(let i=0;i<=14;i++){const t=i/14*Math.PI/2;p.push([n+(r-n)*Math.cos(t),y1-b+Math.sin(t)*b])}return p};
const label=(g,r,h,y,name,kind,ink,turn=0)=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/(r*1.7));const x=c.getContext('2d');x.fillStyle=ink;x.textBaseline='top';x.textAlign='center';x.font='300 118px Unbounded, sans-serif';const L=name.split(' ');L.forEach((l,i)=>x.fillText(l,512,40+i*122));x.font='500 44px Figtree, sans-serif';x.fillText(kind,512,c.height-100);x.fillText('Halflight',512,c.height-160);
const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.CylinderGeometry(r,r,h,64,1,true,-.85+turn,1.7),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.6,depthWrite:false}));m.position.y=y;m.renderOrder=5;g.add(m)};
const silver=()=>P('#e9ebf2',{metalness:1,roughness:.16}),items=[];
{// First Water: pump bottle
const g=new T.Group(),m=P('#c3cbf2',{roughness:.36}),w=P('#ffffff',{roughness:.3});lathe(body(.62,-1.35,.62,.12,.3,.24),m,g);lathe([[0,.6],[.27,.6],[.27,.8],[0,.8]],silver(),g);lathe([[0,.8],[.09,.8],[.09,1],[0,1]],w,g);lathe(curve([[0,.98],[.2,.99],[.23,1.06],[.2,1.14],[0,1.16]]),w,g);
const n=new T.Mesh(new T.CapsuleGeometry(.075,.42,8,20),w);n.rotation.z=Math.PI/2-.12;n.position.set(.33,1.06,0);g.add(n);label(g,.625,1.25,-.42,'First Water','Gel cleanser 150 ml','#2c3568');items.push(g)}
{// Dawn Drops: glass dropper
const g=new T.Group(),glass=P('#e8791a',{transparent:true,opacity:.5,roughness:.03,side:T.DoubleSide,depthWrite:false});lathe(body(.5,-1.2,.35,.1,.3,.2),glass,g).renderOrder=3;lathe([[0,-1.12],[.43,-1.12],[.45,-1.05],[.45,-.12],[0,-.12]],P('#d95f06',{roughness:.1,transparent:true,opacity:.88,emissive:'#8a3000',emissiveIntensity:.3}),g).renderOrder=1;
lathe([[0,.33],[.25,.33],[.25,.66],[0,.66]],silver(),g);lathe(curve([[0,.64],[.17,.66],[.185,.9],[.17,1.12],[.09,1.24],[0,1.26]]),P('#fff4e4',{roughness:.45,clearcoat:.4}),g);const s=new T.Mesh(new T.CylinderGeometry(.045,.03,1.25,24),P('#fff',{transparent:true,opacity:.5,roughness:.05}));s.position.y=-.3;s.renderOrder=2;g.add(s);label(g,.507,.95,-.45,'Dawn Drops','Vitamin C 30 ml','#4a1c00',-.12);items.push(g)}
{// Noon Veil: tube, round at the cap and flat at the crimp
const g=new T.Group(),n=72,k=40,pos=[],ix=[],uv=[];for(let j=0;j<=k;j++){const t=j/k,y=-.95+t*2.2,f=ease(t),rx=mix(.46,.6,f),rz=mix(.46,.018,f);for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;pos.push(Math.sin(a)*rx,y,Math.cos(a)*rz);uv.push(i/n,t);if(i<n&&j<k){const q=j*(n+1)+i;ix.push(q,q+1,q+n+1,q+1,q+n+2,q+n+1)}}}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
const c=document.createElement('canvas');c.width=2048;c.height=1300;const x=c.getContext('2d');x.fillStyle='#fdfefe';x.fillRect(0,0,2048,1300);const sun=x.createLinearGradient(0,1300,0,500);sun.addColorStop(0,'#57b1ee');sun.addColorStop(1,'#57b1ee00');x.fillStyle=sun;x.fillRect(0,0,2048,1300);
// The seam of the wrap sits at the front, so the print is drawn once each side of it and meets there
const f=x;[0,2048].forEach(o=>{f.fillStyle='#0b2f52';f.font='300 104px Unbounded, sans-serif';f.textBaseline='top';f.textAlign='center';f.fillText('Noon',o,330);f.fillText('Veil',o,444);f.font='500 40px Figtree, sans-serif';f.fillText('Daily sunscreen',o,600);f.fillText('50 ml',o,650);f.fillText('Halflight',o,900)});
const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;g.add(new T.Mesh(geo,P('#fff',{map:t,roughness:.38,side:T.DoubleSide})));const cr=new T.Mesh(new T.BoxGeometry(1.2,.13,.036),P('#fff'));cr.position.y=1.3;g.add(cr);lathe([[0,-1.36],[.4,-1.36],[.44,-1.32],[.46,-.95],[0,-.95]],P('#2f95df',{roughness:.2}),g);items.push(g)}
{// Afterdark: heavy glass jar
const g=new T.Group();lathe(body(.95,-.72,.3,.16,.12,.8),P('#2a2c7a',{transparent:true,opacity:.62,roughness:.03,side:T.DoubleSide,depthWrite:false}),g).renderOrder=3;lathe([[0,-.52],[.7,-.52],[.76,-.44],[.76,.26],[0,.26]],P('#a99be8',{roughness:.5,emissive:'#3a2a7a',emissiveIntensity:.5}),g).renderOrder=1;
lathe([[0,.3],[.9,.3],[.93,.34],[.93,.7],[.89,.75],[0,.75]],P('#c9c4ff',{metalness:1,roughness:.18}),g);label(g,.957,.72,-.2,'Afterdark','Night cream 50 ml','#f3f1ff',-.34);items.push(g)}
items.forEach(g=>{g.children.forEach(m=>{m.frustumCulled=false});S.add(g)});
const row=[[.45,-.12,0,.82],[1.62,-.2,.5,.78],[2.62,-.02,-.3,.82],[3.72,-.5,.6,.7]];
const place=(p,time)=>{const tall=W<H,vh=2*11*Math.tan(14*Math.PI/180),vw=vh*W/H,h=ease(clamp(1-p)),sx=vw/9.8;
items.forEach((g,i)=>{const d=p-(i+1),a=-d*vw*.72,b=-d*d*1.5+(tall?.62:.42),sway=calm?0:Math.sin(time/1700+i*1.7);
const L=tall?[(i-1.62)*vw*.222,[.75,.6,.78,.42][i],0,.42]:[row[i][0]*sx,row[i][1],row[i][2],row[i][3]*Math.min(1,sx*1.02)],big=tall?Math.min(1,vw/2.9):1.22;
g.position.set(mix(a,L[0],h),mix(b,L[1],h)+sway*.045,mix(0,L[2],h));g.scale.setScalar(mix(big,L[3],h));g.rotation.set(mix(.1,.04,h),mix(d*-2.4,[-.35,.2,-.25,.3][i],h)+sway*.09+mx*.25,mix(d*.35-.06,0,h));g.visible=h>.01||Math.abs(d)<.98})};
let soft=1,slow=0,mx=0,cur=hold(raw()),last=0,seen=true;
const size=()=>{W=view.clientWidth;H=view.clientHeight;gl.setPixelRatio(Math.min(devicePixelRatio||1,W<700?1.6:1.5)*soft);gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();paintSky(cur)};
// Product pictures for the shop and bag are taken from the same models
const shoot=()=>{const put=(q,u)=>$$(q).forEach(i=>{i.src=u;i.hidden=false});gl.setPixelRatio(1);items.forEach(g=>g.visible=false);
items.forEach((g,i)=>{gl.setSize(700,840,false);cam.aspect=700/840;cam.updateProjectionMatrix();S.environment=i===3?darkRoom:lightRoom;g.visible=true;g.position.set(0,i===3?-.05:0,0);g.scale.setScalar(i===3?1.35:1.5);g.rotation.set(.08,-.12,0);gl.render(S,cam);const u=cv.toDataURL('image/webp',.9);shots[goods[i].id]=u;put(`[data-shot=${goods[i].id}]`,u);g.visible=false});
S.environment=lightRoom;gl.setSize(1400,900,false);cam.aspect=1400/900;cam.updateProjectionMatrix();items.forEach((g,i)=>{g.visible=true;g.position.set([-2.35,-.95,.55,2.25][i],[.08,-.02,.1,-.42][i],[0,.3,0,.5][i]);g.scale.setScalar(1.18);g.rotation.set(.05,[.3,.12,-.12,-.3][i],0)});gl.render(S,cam);shots.set=cv.toDataURL('image/webp',.9);$('#setimg').src=shots.set;paint()};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mx=e.clientX/innerWidth*2-1},{passive:true});addEventListener('resize',()=>{if(view.clientWidth!==W||Math.abs(view.clientHeight-H)>120)size()});
new IntersectionObserver(([e])=>{seen=e.isIntersecting}).observe(day);
const wide=$('.wide img');let room=null;
const tick=t=>{requestAnimationFrame(tick);if(document.hidden)return;const gap=t-last,dt=Math.min(60,gap);last=t;if(seen&&soft>.5&&gap<400){slow=gap>30?slow+1:Math.max(0,slow-1);if(slow>40){soft*=.75;slow=0;size()}}const r=wide.parentNode.getBoundingClientRect();if(!calm&&r.bottom>0&&r.top<innerHeight)wide.style.transform=`translateY(${(r.top/innerHeight*-9).toFixed(2)}%)`;
const top=day.getBoundingClientRect().bottom>70;if(!seen){if(top===bar.classList.contains('solid'))paintSky(cur);return}const was=cur;const g=hold(raw());cur=Math.abs(g-cur)<.0005?g:mix(cur,g,1-Math.exp(-dt/110));if(cur!==was||top===bar.classList.contains('solid'))paintSky(cur);const want=cur>3.45?darkRoom:lightRoom;if(want!==room){room=want;S.environment=want;key.color.set(want===darkRoom?'#aab4ff':'#ffffff');key.intensity=want===darkRoom?.6:.75}place(cur,t);gl.render(S,cam)};
shoot();size();requestAnimationFrame(tick);
});
}
