const {clamp,mix,ease}=Kit;
const metals={yellow:['Yellow gold','#f0bd62',0],rose:['Rose gold','#ee9f84',0],plat:['Platinum','#e6e8ee',220]},stones={diamond:['Diamond','#ffffff',0],emerald:['Emerald','#0fa968',-120],sapphire:['Sapphire','#2456e0',-80]};
const styles={solitaire:['Solitaire',780,'One stone, held high.'],trilogy:['Trilogy',1180,'Past, present, what comes next.'],eternity:['Eternity',980,'Stones all the way round.']},shots={};
let pick={style:'solitaire',metal:'yellow',stone:'diamond',words:''},ring;
const cost=o=>styles[o.style][1]+metals[o.metal][2]+stones[o.stone][2];
const bag=Kit.bag({key:'vesper',empty:'Nothing here yet. Start with a metal.',look:(id,o)=>{if(!styles[id]||!o)return;const p=JSON.parse(o);return{name:styles[id][0],price:cost(p),note:`${metals[p.metal][0]}, ${stones[p.stone][0].toLowerCase()}, size ${p.size}${p.words?`, "${p.words}"`:''}`,img:shots[id],g:'#3b0a1a'}}});
const btns=(box,list,key)=>{$(box).innerHTML=Object.entries(list).map(([k,v])=>`<button data-v="${k}" style="--s:${v[1]}"><i></i>${v[0]}</button>`).join('');$(box).onclick=e=>{const b=e.target.closest('button');if(b){pick[key]=b.dataset.v;sync()}}};
btns('#metal',metals,'metal');btns('#stone',stones,'stone');
$('#trio').innerHTML=Object.entries(styles).map(([k,v])=>`<button data-style="${k}"><figure><img data-shot="${k}" alt="${v[0]} ring"></figure><h3>${v[0]}</h3><p><span>${v[2]}</span><span>$${v[1]}</span></p><u>Make it yours</u></button>`).join('');
$('#trio').onclick=e=>{const b=e.target.closest('button');if(b){pick.style=b.dataset.style;sync();$('#make').scrollIntoView()}};
const words=$('#words');let typing=0;words.oninput=()=>{pick.words=words.value;typing=1;sync()};words.onfocus=()=>typing=1;words.onblur=()=>typing=0;
const sync=()=>{const full=pick.style==='eternity';words.disabled=full;words.placeholder=full?'No room: stones all the way round':'Try a name or a date';$('#left').textContent=full?'':`${20-pick.words.length} letters left`;$('#name').textContent=styles[pick.style][0];$('#lm').textContent=metals[pick.metal][0];$('#ls').textContent=stones[pick.stone][0];$('#price').textContent='$'+cost(pick);$$('#metal button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===pick.metal));$$('#stone button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===pick.stone));ring?.(pick)};
$('#add').onclick=()=>bag.add(pick.style,JSON.stringify({style:pick.style,metal:pick.metal,stone:pick.stone,size:$('#size').value,words:pick.style==='eternity'?'':pick.words.trim()}));sync();
const bar=$('.bar');addEventListener('scroll',()=>{const y=40,light=$('.more').getBoundingClientRect();bar.classList.toggle('dark',light.top<y&&light.bottom>y)},{passive:true});
Kit.fonts(['400 60px "Bodoni Moda"']).then(()=>{if(!window.THREE)return document.documentElement.classList.add('nogl');
const T=THREE,head=$('.stick h1');let yaw=0,tilt=0,look=0;
const st=Kit.stage($('canvas'),{fov:26,z:9,watch:$('.show'),frame(t,dt,o){const r=$('#make').getBoundingClientRect(),h=innerHeight,p=ease(clamp(1-r.top/h)),tall=o.W<o.H,k=1-Math.exp(-dt/220);
look=mix(look,typing&&pick.style!=='eternity'?1:0,k);if(!Kit.calm)yaw+=dt*.00042*(1-look);yaw=mix(yaw,Math.round(yaw/(Math.PI*2))*Math.PI*2,look*k*1.6);
gold.roughness=mix(.13,.36,look);head.style.opacity=clamp(1-p*1.8);turn.rotation.set(o.my*.08*(1-look),yaw+o.mx*.25,0);hold.rotation.x=mix(mix(1.2,1.32,p),.38,look);
const s=tall?Math.min(1,o.vw/2.7):1;turn.position.set(tall?0:mix(0,-o.vw*.2,p),tall?mix(.1,o.vh*.24,p):mix(-.18,-.12,p),0);turn.scale.setScalar(mix(tall?s*.95:1.28,tall?s*.7:1.18,p)*mix(1,1.12,look))}});
if(!st)return;const {S}=st;st.gl.toneMappingExposure=1.05;
S.environment=st.room('#2a0c14',[[2,8,-5,1,3,'#fff',9],[.7,8,4,2,4,'#ffe7dc',12],[6,1.2,0,6,1,'#fff',8],[1,5,6,-1,-2,'#ff9fae',7],[3,3,-3,-5,2,'#ffc9b8',2],[.5,.5,1,3,6,'#fff',26],[.4,.4,-2,4,5,'#fff',26],[.4,.4,3,-1,6,'#fff',18],[2,5,0,0,-7,'#fff',3],[7,2.4,0,.6,8,'#ffe9e2',1.5]]);
const l=new T.DirectionalLight('#fff',.7);l.position.set(2,5,5);S.add(l);
const turn=new T.Group(),hold=new T.Group();turn.add(hold);S.add(turn);
const gold=new T.MeshStandardMaterial({metalness:1,roughness:.13}),gemIn=new T.MeshStandardMaterial({metalness:1,roughness:0,flatShading:true,side:T.BackSide}),gemOut=new T.MeshPhysicalMaterial({metalness:.15,roughness:0,flatShading:true,transparent:true,opacity:.46,clearcoat:1});
// Brilliant cut, table up along +y
const cutGeo=(()=>{const v=[],q=(a,b,c)=>v.push(...a,...b,...c),ring=(r,y,n,o)=>[...Array(n)].map((_,i)=>{const a=(i+o)/n*Math.PI*2;return[Math.cos(a)*r,y,Math.sin(a)*r]}),n=8,t=ring(.56,.34,n,0),m=ring(.82,.2,n,.5),g=ring(1,.04,16,0),g2=ring(1,-.02,16,0),l=ring(.52,-.44,n,.5),c=[0,-.86,0];
for(let i=0;i<n;i++){const j=(i+1)%n,a=i*2,b=(i*2+1)%16,d=(i*2+2)%16;q([0,.34,0],t[j],t[i]);q(t[i],t[j],m[i]);q(m[i],t[j],m[j]);q(t[j],m[j],m[i]);q(m[i],g[b],g[a]);q(m[i],g[d],g[b]);q(t[j],g[d],m[i]);q(t[i],m[i],g[a]);
for(const[x,y]of[[a,b],[b,d]]){q(g[x],g[y],g2[x]);q(g[y],g2[y],g2[x])}q(g2[a],g2[b],l[i]);q(g2[b],g2[d],l[i]);q(g2[d],l[j],l[i]);q(l[i],l[j],c)}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals();return geo})();
gemIn.side=gemOut.side=T.DoubleSide;
const gem=(g,a,r,rad,claws=true)=>{const u=new T.Group(),i=new T.Mesh(cutGeo,gemIn),o=new T.Mesh(cutGeo,gemOut);i.scale.setScalar(.93);o.renderOrder=2;const c=new T.Group();c.add(i,o);c.scale.setScalar(r);c.position.y=r*.86;u.add(c);
if(claws){for(let k=0;k<4;k++){const b=(k+.5)*Math.PI/2,m=new T.Mesh(new T.CapsuleGeometry(r*.085,r*1.15,6,12),gold);m.position.set(Math.cos(b)*r*.72,r*.42,Math.sin(b)*r*.72);m.rotation.set(Math.sin(b)*.5,0,-Math.cos(b)*.5);u.add(m)}const h=new T.Mesh(new T.TorusGeometry(r*.55,r*.06,10,40),gold);h.rotation.x=Math.PI/2;h.position.y=r*.2;u.add(h)}
u.position.set(Math.sin(a)*rad,0,-Math.cos(a)*rad);u.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.sin(a),0,-Math.cos(a)));g.add(u)};
const R=1,made={};const band=(g,w,th)=>{const p=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,x=Math.cos(a),y=Math.sin(a);p.push([R+Math.sign(x)*Math.abs(x)**(x>0?.55:.9)*th,Math.sign(y)*Math.abs(y)**.6*w])}Kit.lathe(p,gold,g,0,160)};
{const g=new T.Group();band(g,.105,.055);gem(g,0,.36,1.06);made.solitaire=g}{const g=new T.Group();band(g,.105,.055);gem(g,0,.31,1.06);gem(g,.46,.21,1.05);gem(g,-.46,.21,1.05);made.trilogy=g}{const g=new T.Group();band(g,.12,.04);for(let i=0;i<26;i++)gem(g,i/26*Math.PI*2,.112,1.0,false);for(const y of[-.12,.12]){const m=new T.Mesh(new T.TorusGeometry(1.045,.026,12,160),gold);m.rotation.x=Math.PI/2;m.position.y=y;g.add(m)}made.eternity=g}
const c=document.createElement('canvas');c.width=2048;c.height=150;const x=c.getContext('2d'),tex=new T.CanvasTexture(c);tex.anisotropy=8;const eng=new T.Mesh(new T.CylinderGeometry(R+.0565,R+.0565,.15,120,1,true,-1.05,2.1),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,color:'#2c0a08'}));eng.renderOrder=1;hold.add(eng);Object.values(made).forEach(g=>hold.add(g));
ring=p=>{gold.color.set(metals[p.metal][1]);const s=stones[p.stone][1],white=p.stone==='diamond';gemIn.color.set(s);gemOut.color.set(white?'#eef4ff':s);gemOut.opacity=white?.4:.62;Object.entries(made).forEach(([k,g])=>g.visible=k===p.style);eng.visible=p.style!=='eternity';x.clearRect(0,0,2048,150);x.fillStyle='#fff';x.font='italic 500 112px "Bodoni Moda", serif';x.textAlign='center';x.textBaseline='middle';x.fillText(p.words,1024,72,1960);tex.needsUpdate=true};
const keep={...pick};Object.keys(styles).forEach((k,i)=>{shots[k]=st.shot(760,860,()=>{ring({...keep,style:k,metal:['yellow','plat','rose'][i],stone:['diamond','sapphire','diamond'][i],words:''});turn.position.set(0,-.2,0);turn.scale.setScalar(1.12);turn.rotation.set(0,[.55,-.5,.7][i],0);hold.rotation.x=1.15});$$(`[data-shot=${k}]`).forEach(m=>m.src=shots[k])});
bag.paint();sync();st.start()});
