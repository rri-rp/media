'use strict';
const $ = id=>document.getElementById(id);
const roster = Array.isArray(window.ROSTER) ? window.ROSTER : [];
const imgSrc = id=>'assets/'+id+'.webp';
const pad = n=>String(n).padStart(2,'0');
const motion = {'kika':'arrive','rig':'scan','fuse':'flare','tensile':'land','protocol-support':'scan','protocol-siege':'land','saturn':'arc','hertz':'strobe','rook':'slide','bastion':'land','grit':'flare'};
const colors = {'kika':'#118684','rig':'#387c65','fuse':'#bd451b','tensile':'#606f77','protocol-support':'#2c786b','protocol-siege':'#963f34','saturn':'#755293','hertz':'#9a4e78','rook':'#666020','bastion':'#565c92','grit':'#8a4d39'};
const glyphs = {
 kika:'<ellipse cx="150" cy="150" rx="122" ry="77" transform="rotate(-30 150 150)"/><ellipse cx="150" cy="150" rx="138" ry="89" transform="rotate(-30 150 150)" stroke-dasharray="4 7"/><path d="M28 187q60-62 129-35t117-3M28 207q60-62 129-35t117-3"/>',
 rig:'<path d="M43 89V43h46m122 0h46v46m0 122v46h-46m-122 0H43v-46M62 118h176m-176 62h176" stroke-dasharray="8 4"/><path d="M22 147h256M22 153h256"/>',
 fuse:'<path d="M150 27l12 93 62-65-41 85 95-5-90 35 69 51-87-27 11 88-39-83-51 70 21-84-89 11 78-44-64-53 83 28z"/><circle cx="150" cy="150" r="120" stroke-dasharray="1 6"/>',
 tensile:'<path d="M32 204l36 23 18-151 25 158 40-186 27 182 38-156 13 126 29-23M27 224l30 23 185-1 33-21" />',
 'protocol-support':'<path d="M150 38l91 53v108l-91 55-91-55V91zM150 66l67 39v80l-67 41-67-41v-80z" stroke-dasharray="8 4"/><path d="M150 17v64m0 139v64M16 150h65m139 0h64"/>',
 'protocol-siege':'<path d="M43 87l107-63 107 63v126l-107 63-107-63zM56 106l94-55 94 55v88l-94 55-94-55zM61 150h178M150 61v178"/>',
 saturn:'<ellipse cx="150" cy="150" rx="132" ry="35" transform="rotate(-26 150 150)"/><ellipse cx="150" cy="150" rx="150" ry="48" transform="rotate(-26 150 150)" stroke-dasharray="6 5"/><circle cx="150" cy="150" r="95"/>',
 hertz:'<path d="M14 168h30l16-38 14 66 23-103 21 123 25-151 21 144 26-93 16 55 18-35 11 29h51M14 182h30l16-38 14 66 23-103 21 123 25-151 21 144 26-93 16 55 18-35 11 29h51" />',
 rook:'<path d="M34 210l104-128-4 46 130-49L155 208l4-54z"/><path d="M35 221l115-82M46 236l115-82M132 110l126-31" stroke-dasharray="6 3"/>',
 bastion:'<path d="M41 58l109-21 109 21v87c0 56-39 95-109 121-70-26-109-65-109-121zM62 77l88-19 88 19v62c0 48-29 80-88 105-59-25-88-57-88-105z"/>',
 grit:'<path d="M24 230l54-37-13-22 37-8 12-36 42 25 38-33 14 40 37 2-15 30 47 39M22 242h256M27 251h246" />'
};
function selectScreen(screen, scroll=true) {
 const pages = [...document.querySelectorAll('.screen')];
 if (!pages.some(p=>p.id===screen)) screen='roster';
 if (screen!=='studio') { const v=document.querySelector('video'); if(v&&!v.paused)v.pause(); }
 pages.forEach(p=>p.hidden=p.id!==screen);
 document.querySelectorAll('.site-header nav a').forEach(a=>a.dataset.screen===screen ? a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(scroll)window.scrollTo(0,0);
 document.dispatchEvent(new CustomEvent('outliers:tab',{detail:{tab:screen}}));
}
function image(img,id,alt) {
 img.alt=alt;
 img.classList.remove('failed');
 img.onerror=()=>{img.classList.add('failed');if(img.id==='hero')$('hero-fallback').hidden=false;};
 img.onload=()=>{if(img.id==='hero')$('hero-fallback').hidden=true;};
 if(img.getAttribute('src')!==imgSrc(id))img.src=imgSrc(id);
}
let heroRequest=0;
const readyArt=new Map();
const backdropNodes=[...document.querySelectorAll('.cinema-backdrop')];
let backdropActive=0, backdropRequest=0;
function showBackdrop(id){
 const request=++backdropRequest;
 const requested='assets/backdrops/'+id+'.svg';
 if(backdropNodes[backdropActive].getAttribute('src')===requested)return;
 const next=1-backdropActive, pre=new Image();
 pre.onload=()=>{
   if(request!==backdropRequest)return;
   backdropNodes[next].src=requested;
   backdropNodes[next].classList.add('shown');
   backdropNodes[backdropActive].classList.remove('shown');
   backdropActive=next;
 };
 pre.src=requested;
}

function loadArt(id){
 if(!readyArt.has(id)) readyArt.set(id,new Promise(resolve=>{
   const pre=new Image(); const fallback='assets/fallback/'+id+'.png';
   pre.onload=()=>resolve(pre.src);
   pre.onerror=()=>{if(pre.getAttribute('src')!==fallback){pre.src=fallback;}else{readyArt.delete(id);resolve(null);}};
   pre.src=imgSrc(id);
 }));
 return readyArt.get(id);
}
function showHero(id,alt){
 showBackdrop(id);
 const request=++heroRequest,hero=$('hero'),visual=$('visual');
 // Keep the previous decoded character visible until the replacement resource is available.
 loadArt(id).then(src=>{
   if(request!==heroRequest)return;
   if(!src){$('hero-fallback').textContent=alt+' could not load.';$('hero-fallback').hidden=false;hero.hidden=true;return;}
   $('hero-fallback').hidden=true;hero.hidden=false;hero.alt=alt;
   if(hero.src!==src) hero.src=src;
   restart(visual,'run');
 });
}
function restart(el,className) {el.classList.remove(className);void el.offsetWidth;el.classList.add(className);}
const unknown='Not listed in this prototype.';
const unknownAbility={name:'No public kit text',type:'Reference status',description:'Verified ability text is not available for this profile in this prototype.'};
let selected=0, abilities=[];
function selectAbility(n) {
 const a=abilities[n]??unknownAbility;
 $('ability-tabs').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 $('ability-type').textContent=a.type||'Ability';
 $('ability-name').textContent=a.name||'Ability';
 $('ability-description').textContent=a.description||unknown;
 $('ability-illustration').innerHTML=window.OutliersAbilityArt?.(roster[selected],a,n)||'';
 $('ability-icon').innerHTML=window.OutliersAbilityIcon?.(roster[selected],a,n)||'';
 restart($('ability-copy'),'pulse');
}
function select(n,scroll=false) {
 if(!roster.length)return;
 selected=(n+roster.length)%roster.length;
 const c=roster[selected], id=c.id, i=pad(selected+1);
 document.documentElement.style.setProperty('--theme',colors[id]||'#68715f');
 $('visual').dataset.motion=motion[id]||'arrive';
 $('visual-glyph').innerHTML='<g fill="none" stroke="currentColor" stroke-width="1.25">'+(glyphs[id]||glyphs.kika)+'</g>';

 $('visual-word').textContent=String(c.name).replace(/^Protocol.+/i,'Protocol');
 $('name').textContent=c.name;
 if(String(c.name).startsWith('Protocol — ')){const frame=document.createElement('small');frame.textContent=String(c.name).split(' — ')[1];$('name').replaceChildren('Protocol',frame);}
 $('name').classList.toggle('long',String(c.name).length>5);
 $('rank').textContent=c.rank||'';
 $('rank').hidden=!c.rank;
 $('role').textContent=c.role||'';
 $('role').hidden=!c.role;
 $('power').textContent=c.power||unknown;
 $('bio').textContent=c.bio||unknown;
 $('affiliation').textContent=c.affiliation?'AFFILIATION  /  '+c.affiliation:'';

 $('hero-fallback').hidden=true;
 showHero(id,c.name+' isolated character illustration');
 const rail=$('rail-list');
 rail.querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===selected));if(i===selected&&scroll&&rail.scrollWidth>rail.clientWidth){const rr=rail.getBoundingClientRect(),rb=b.getBoundingClientRect();if(rb.left<rr.left)rail.scrollLeft+=rb.left-rr.left;else if(rb.right>rr.right)rail.scrollLeft+=rb.right-rr.right;}});
 abilities=Array.isArray(c.abilities)&&c.abilities.length?c.abilities:[unknownAbility];
 const tabs=abilities.map((a,j)=>{
  const b=document.createElement('button');
  b.type='button';b.textContent=a.type==='Basic attack'?'B':a.type==='Ultimate'?'U':a.type==='Passive'?'P':String(a.type||'').match(/\d+/)?.[0]||pad(j+1);
  b.setAttribute('aria-label',a.name||('Ability '+(j+1)));b.title=a.name||'Ability';b.onclick=()=>selectAbility(j);return b;
 });
 $('ability-tabs').replaceChildren(...tabs);
 selectAbility(0);
 const s=$('stats');s.replaceChildren();
 if(typeof c.stats==='string'&&c.stats){const f=document.createElement('p');f.className='stats-note';f.textContent=(/\d/.test(c.stats)?'DRAFT TUNING / ':'')+c.stats;s.append(f);}
 if(c.stats&&typeof c.stats==='object'&&!Array.isArray(c.stats)){
  const dl=document.createElement('dl');
  Object.entries(c.stats).filter(([,v])=>typeof v==='string'||typeof v==='number').forEach(([k,v])=>{
   const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd);
  });
  if(dl.childElementCount)s.append(dl);
 }
}
roster.forEach((c,i)=>{
 const b=document.createElement('button');b.type='button';b.className='tile';b.setAttribute('aria-label',c.name);b.onclick=()=>select(i,true);
 const img=new Image();img.alt='';img.src='assets/'+c.id+'-portrait.webp';img.onerror=()=>{if(!img.classList.contains('full-body')){img.classList.add('full-body');image(img,c.id,'');}};const text=document.createElement('span');text.textContent=c.name;b.append(img,text);$('rail-list').append(b);
});
$('rail-count').textContent=roster.length+' ENTRIES';
$('prev').onclick=()=>select(selected-1,true);
$('next').onclick=()=>select(selected+1,true);
$('rail-list').addEventListener('keydown',e=>{
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();select(selected+(e.key==='ArrowLeft'?-1:1),true);$('rail-list').children[selected]?.focus({preventScroll:true});
});
$('ability-tabs').addEventListener('keydown',e=>{
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;const tabs=[...$('ability-tabs').children];const i=tabs.indexOf(e.target);if(i<0)return;e.preventDefault();const n=(i+tabs.length+(e.key==='ArrowLeft'?-1:1))%tabs.length;selectAbility(n);tabs[n].focus();
});
if(roster.length)select(0);else {$('name').textContent='Roster';$('bio').textContent='Character data could not be loaded.';$('prev').disabled=true;$('next').disabled=true;}

document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(!link||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;const id=link.getAttribute('href').slice(1);if(!['roster','world','studio'].includes(id))return;e.preventDefault();if(location.hash!=='#'+id)history.pushState(null,'','#'+id);selectScreen(id);});
window.addEventListener('popstate',()=>routeLocation());
window.addEventListener('hashchange',()=>routeLocation());
const worldRoot=$('world-root');
let museMounted=false;
function mountWorld(){
 if(museMounted)return;
 try{
   const world=window.OutliersWorld ?? window.OutliersWorldRevision;
   if(!world)return;
   museMounted=world.mount(worldRoot,{assetBase:'world/',setTab:selectScreen})!==false;
 }
 catch(error){console.error('World module did not mount:',error);}
}
if(!worldRoot.closest('section').hidden)mountWorld();
document.addEventListener('outliers:tab',e=>{if(e.detail.tab==='world')mountWorld();});
function routeLocation(scroll=true){
 const key=location.hash.slice(1);
 const story=key==='first-day';
 selectScreen(story?'world':key,scroll&&!story);
 if(story)requestAnimationFrame(()=>$('first-day')?.scrollIntoView());
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href="#first-day"]');
 if(!a||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 if(location.hash!=='#first-day')history.pushState(null,'','#first-day');
 routeLocation();
 const h=$('ow-story-title');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}
});
routeLocation(false);

