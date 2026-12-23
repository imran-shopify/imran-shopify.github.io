{
const top4=[['h_roa','RoamBox','One-product store with a how-it-works section and comparison table.','#c8f53c'],['dghero','Diesel Goonz Supply Co.','Apparel and accessories store with its own mobile hero.','#f4f1ea'],['h_kjv','KJV Word & Light Threads','Full redesign of a faith-based apparel store.','#ffc64a'],['h_cut','Cut and Thread','Dark, bold store for a gymwear brand.','#dcd6ff']];
const more=[['h_rou','Roufia Glamour','Premium fashion store built in French.'],['h_bed','Bedevia','Skincare store with before-and-after sections.'],['h_mou','Moulati','Moroccan-style womenswear, built in French.'],['h_rub','Ruba Hair','Store for a premium raw hair brand.'],['cthero',"Cindy's Tea Shop",'Herbal tea store with bundles and subscribe options.'],['h_inf','Infinite Financial Services','Brand site and package store for a credit repair business.'],['h_opt','Optimize Essentials','Storage cases for wellness supplies.'],['h_cal','Calmora Nest','Lifestyle and home store with several categories.']];
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('stack').innerHTML=top4.map(([i,n,t,c])=>`<article style="background:${c}"><div><h3>${n}</h3><p>${t}</p></div><img src="img/${i}.jpg" alt="${n} homepage" loading="lazy"></article>`).join('');
const shelf=$('shelf');shelf.innerHTML=more.map(([i,n,t])=>`<article><div><img src="img/${i}.jpg" alt="${n} homepage" loading="lazy"></div><h3>${n}</h3><p>${t}</p></article>`).join('');
const go=d=>shelf.scrollBy({left:d*(shelf.children[1].offsetLeft-shelf.children[0].offsetLeft),behavior:calm?'auto':'smooth'});
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
shelf.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}});
// Films play only while on screen, and stay paused once the visitor pauses them.
const stopped=new Set(calm?['film','meet']:[]);
const label=b=>{const s=stopped.has(b.dataset.for);b.textContent=(s?'Play':'Pause')+(b.dataset.for==='film'?' film':'')};
const seen=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>on&&!stopped.has(v.id)?v.play().catch(()=>{}):v.pause()),{threshold:.15});
document.querySelectorAll('video').forEach(v=>{if(stopped.has(v.id)){v.autoplay=false;v.pause()}seen.observe(v)});
document.querySelectorAll('.pause').forEach(b=>{label(b);b.onclick=()=>{const v=$(b.dataset.for);if(stopped.delete(v.id))v.play().catch(()=>{});else{stopped.add(v.id);v.pause()}label(b)}});
if(!calm){
// The film pulls back into a rounded frame as you scroll away from it.
const film=document.querySelector('.film'),lens=document.querySelector('.lens');let due=false;
const pull=()=>{due=false;lens.style.setProperty('--p',Math.max(0,Math.min(1,scrollY/(film.offsetHeight-innerHeight))).toFixed(4))};
addEventListener('scroll',()=>{if(!due){due=true;requestAnimationFrame(pull)}},{passive:true});pull();
const count=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;count.unobserve(e.target);const n=+e.target.dataset.n,s=performance.now(),f=t=>{const p=Math.max(0,Math.min(1,(t-s)/1200));e.target.textContent=Math.round(n*(1-(1-p)**3));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.5});
document.querySelectorAll('[data-n]').forEach(b=>count.observe(b))}
}
