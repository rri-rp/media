(() => {
'use strict';
const ravine='M536 -45 C539 68 492 117 467 188 S471 290 525 337 S569 412 524 477 S484 560 545 604 S600 680 591 762';
const orange='#db6138';
const gridRef = ['A','B','C','D','E','F','G','H','I','J','K'].map((key,i)=>'<text x="'+(102+99*i)+'" y="15">'+key+'</text>').join('');
const contourRef = Array.from({length:9},(_,i)=>'<text x="12" y="'+(63+71*i)+'">'+(i+1)+'</text>').join('');
const water='M620 -32 C607 64 577 126 558 190 S550 270 600 325 S639 404 597 465 S553 546 607 594 S661 672 645 751';
const western='M0 98L351 42 483 124 440 221 453 302 512 358 517 420 477 471 390 502 301 550 192 562 184 608 0 613Z';
const eastern='M1200 98L876 54 707 105 663 185 665 268 718 341 741 409 665 472 633 534 705 575 845 611 1200 601Z';
const esc = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const points = [
 {id:'campus',x:392,y:217,key:'01',name:'Outliers Campus',kind:'Training & orientation',desc:'The Outliers Campus and Simulation Complex is the institutional setting for First Day. Newtown is a constructed urban training scenario, not a name for either city.'},
 {id:'transit',x:611,y:359,key:'02',name:'Border Transit Corridor',kind:'Intercity mobility',desc:'A candidate alignment places the main road bridge and rail crossing near one another. Their exact positions and design are provisional.'},
 {id:'riverfront',x:803,y:505,key:'03',name:'City B Riverfront',kind:'Cooperative site',desc:'The City B Riverfront Cooperative Site is an established location. Its precise position in the river valley remains provisional.'}
];
function hatch(seed, step) {
 const x = (Math.sin((seed+1)*148.93)*9562)%1;
 return Math.abs(x)*step;
}
function blockscape(side) {
 let s='';
 const eastern = side==='b';
 const sectors=eastern ? [{x:844,y:180,r:15,w:430,h:272,k:0},{x:1024,y:431,r:-13,w:470,h:285,k:1},{x:775,y:462,r:28,w:198,h:242,k:2}]
 : [{x:253,y:178,r:-15,w:530,h:310,k:0},{x:192,y:444,r:12,w:540,h:260,k:1},{x:432,y:361,r:-29,w:188,h:245,k:2}];
 for (const {x,y,r,w,h,k} of sectors) {
   s += '<g transform="translate('+x+' '+y+') rotate('+r+')" >';
   for (let i=-w/2;i<w/2-16;i+=23) for(let j=-h/2;j<h/2-12;j+=22) {
     const t=(i+5)*(j+7)+k*124+(eastern?393:0);
     const isPark=hatch(t,1)<.11;
     s+='<rect x="'+(i+3)+'" y="'+(j+3)+'" width="17" height="16" rx=".9" fill="'+(isPark?'#bac2a9':'#c9c2af')+'"/>';
     if (!isPark) {
      const n=3+hatch(t,7);
      s+='<path d="M'+(i+5)+' '+(j+5)+'h'+n.toFixed(1)+'v5h-'+n.toFixed(1)+'z m'+(n+2).toFixed(1)+' 0h4v10h-4z m-'+(n+2).toFixed(1)+' 8h'+n.toFixed(1)+'v4h-'+n.toFixed(1)+'z" fill="#a59d88" opacity=".53"/>';
     }
   }
   let p='';
   for(let i=-w/2;i<w/2;i+=23) p+='M'+i+' '+(-h/2)+'v'+h;
   for(let j=-h/2;j<h/2;j+=22) p+='M'+(-w/2)+' '+j+'h'+w;
   s += '<path d="'+p+'" fill="none" stroke="#f5f0e3" stroke-width="2.2"/>';
   const boulevard='M'+(-w/2)+' -23H'+(w/2)+'M-13 '+(-h/2)+'V'+(h/2);
   s += '<path d="'+boulevard+'" fill="none" stroke="#867b63" stroke-width="3.8"/><path d="'+boulevard+'" fill="none" stroke="#fcf1d7" stroke-width="2.45"/>';
   s += '</g>';
 }
 return s;
}
function elevation() {
 let terrain='';
 for(let i=0;i<14;i++) {
   const o=i*10,y=i*7;
   terrain+= '<path d="M'+(-45-o)+' '+(115+y)+' C190 '+(-66+y)+' 362 '+(10+y)+' '+(430-o*.33)+' '+(64+y)+'S'+(485+o*.4)+' '+(110+y)+' 469 '+(170+y)+'" />';
   terrain+= '<path d="M'+(740+o*.58)+' '+(118+y)+' C935 '+(-163+y)+' 1086 '+(32+y)+' '+(1300+o)+' '+(142+y)+'" />';
   terrain+= '<path d="M'+(-45-o)+' '+(433+y*2)+' C119 '+(519+y*1.4)+' 247 '+(629+y*.5)+' 423 '+(587+y*.76)+'S488 '+(611+y)+' 533 '+(700+y)+'" />';
   terrain+= '<path d="M'+(694+o*.65)+' '+(629+y*.53)+' C847 '+(719+y*.72)+' 946 '+(483+y*1.38)+' '+(1250+o)+' '+(573+y*1.4)+'" />';
 }
 let slope='';
 for (let i=0;i<13;i++){
   const o=(i-5)*11;
   slope+='<path transform="translate('+o+' 0)" d="'+ravine+'"/>';
   slope+='<path transform="translate('+(o+175)+' -6)" d="'+ravine+'"/>';
 }
 return '<g fill="none" stroke="#858975" stroke-width=".9" opacity=".43">'+terrain+'</g><g fill="none" clip-path="url(#owa-cut)" stroke="#69765d" stroke-width="1" opacity=".65">'+slope+'</g>';
}
function mapMarkup() {
const roads='M-30 293L120 291Q151 291 213 270L325 217Q359 200 392 211L453 249M-35 405L124 386 205 361Q258 348 283 351L518 371 731 354Q772 350 800 321L885 252Q912 226 957 228L1226 238M12 546L185 471 272 468 380 438 492 411M14 117L144 125 302 91 416 139 453 201M380 438L344 504 342 599 356 734M-30 405L40 386 127 385 203 360 286 348M731 354L813 405 873 450 905 531 1028 579 1220 543M763 185L783 111 888 82 1053 104 1220 153M800 321L747 249 743 188 772 157M813 405L807 494 760 551 764 622 784 722M901 528L1004 485 1065 432 1208 406M886 254L1000 299 1087 306 1223 284';
const track='M-10 468L139 435 253 412 427 429 512 432 700 416 855 388 997 384 1215 353';
const parks='M300 116l62 17 22 39-43 19-56-21zm-191 323l46-27 52 35-7 43-94 26zm737-307l100-26 59 31-21 28-112 10zm104 319l73-39 101 7 32 32-53 35-114 4z';
return `<svg viewBox="0 0 1200 720" class="ow-atlas-map" role="img" aria-labelledby="owa-title owa-desc">
<title id="owa-title">Twin-City regional atlas</title><desc id="owa-desc">Provisional overhead survey. City A to the west and City B to the east sit across a steep, forested natural ravine. A main road bridge and a rail bridge make separate crossings. Contour lines continue around both cities.</desc>
<defs>
<pattern id="owa-grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M0 60V0H60" fill="none" stroke="#746c58" stroke-opacity=".2"/></pattern>
<pattern id="owa-forest" width="20" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><path d="M3 12l3-7 3 7zm8 7 4-10 4 10zm0-16 1-3 1 3z" fill="#6e7c61" fill-opacity=".55"/><circle cx="7" cy="17" r="1" fill="#7c886f"/></pattern>
<clipPath id="owa-cut"><path d="M466-10H724 C769 109 698 186 681 241 S750 348 722 420 663 533 705 584 728 669 722 734H503 C522 660 487 613 462 564S456 486 493 424 478 346 449 289 420 201 438 151 487 62 466-10z"/></clipPath>
<clipPath id="owa-west"><path d="${western}"/></clipPath><clipPath id="owa-east"><path d="${eastern}"/></clipPath>
</defs>
<path fill="#dfdac8" d="M0 0h1200v720H0z"/>
<path fill="#b9bea5" d="M0 16Q179 133 350 0ZM744 0q295 164 456 30V0ZM0 603q142-24 246 43t263 74H0zM713 720q79-160 228-94t259-13v107z"/>
<path fill="url(#owa-grid)" d="M0 0h1200v720H0z"/>
<g clip-path="url(#owa-cut)"><path fill="#adb997" d="M370 0h400v720H370z"/><path fill="url(#owa-forest)" d="M370 0h400v720H370z"/></g>
${elevation()}
<path fill="#d8d1bd" stroke="#aba68e" stroke-width="2.2" d="${western}"/>
<path fill="#d8d1bd" stroke="#aba68e" stroke-width="2.2" d="${eastern}"/>
<g clip-path="url(#owa-west)">${blockscape('a')}</g><g clip-path="url(#owa-east)">${blockscape('b')}</g>
<path fill="#a9af93" stroke="#f3ead6" stroke-width="2.1" d="${parks}"/><path fill="url(#owa-forest)" opacity=".55" d="${parks}"/>
<path d="${water}" fill="none" stroke="#7a9182" stroke-width="18"/>
<path d="${water}" fill="none" stroke="#9aafa1" stroke-width="12"/>
<path d="${water}" fill="none" stroke="#c1c9ac" stroke-width="1.3" opacity=".7"/>
<path d="${roads}" fill="none" stroke="#f9eed2" stroke-width="8" stroke-linejoin="round"/>
<path d="${roads}" fill="none" stroke="#625b4c" stroke-width="4.4" stroke-linejoin="round"/>
<path d="${roads}" fill="none" stroke="#e6c388" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M510 370L732 354" fill="none" stroke="#463c31" stroke-width="13"/>
<path d="M510 370L732 354" fill="none" stroke="${orange}" stroke-width="8"/><path d="M510 370L732 354" fill="none" stroke="#fff1db" stroke-dasharray="5 7" stroke-width="1.4"/>
<path d="${track}" fill="none" stroke="#f1e8cb" stroke-width="6.5"/>
<path d="${track}" fill="none" stroke="#4d665b" stroke-width="2.7" stroke-dasharray="8 4"/>
<path d="M514 432L704 415" fill="none" stroke="#4d665b" stroke-width="8" stroke-dasharray="2 6"/>
<g fill="none" opacity=".9" stroke="#665d4d" stroke-width="1"><rect x="21" y="21" width="1158" height="678"/><path d="M30 87h9m-9 60h9m-9 60h9m-9 60h9m-9 60h9m-9 60h9m-9 60h9m-9 60h9m-9 60h9m-9 60h9M1159 87h11m-11 60h11m-11 60h11m-11 60h11m-11 60h11m-11 60h11m-11 60h11m-11 60h11m-11 60h11m-11 60h11"/></g>
<g font-family="Arial, sans-serif" fill="#242820" paint-order="stroke" stroke="#e0dac7" stroke-width="4" stroke-linejoin="round">
<text x="202" y="326" font-size="43" font-weight="900" letter-spacing="8">CITY A</text><text x="900" y="351" font-size="43" font-weight="900" letter-spacing="8">CITY B</text>
<text x="553" y="101" font-size="18" font-weight="750" letter-spacing="3" transform="rotate(-13 553 101)">WOODED</text><text x="557" y="125" font-size="19" font-weight="750" letter-spacing="4" transform="rotate(-13 557 125)">RAVINE</text>
</g>
<g fill="#4a4539" font-family="monospace" font-size="10" font-weight="750" text-anchor="middle">${gridRef}${contourRef}</g>
<g font-family="monospace" font-size="13" font-weight="750" letter-spacing="1.3"><rect x="42" y="36" width="230" height="24" fill="#f5eedf" opacity=".94"/><path d="M42 36v24" stroke="${orange}" stroke-width="5"/><text fill="#383831" x="54" y="52">TWIN-CITY REGIONAL SURVEY</text><text fill="#3f422e" x="1069" y="679">NOT TO SCALE</text><text fill="#3f422e" x="1109" y="75">NORTH</text></g>
<g font-family="monospace" font-size="11" font-weight="750" letter-spacing="1" fill="#3f422e" paint-order="stroke" stroke="#dcd8c2" stroke-width="3" stroke-linejoin="round"><text x="662" y="338" transform="rotate(-5 662 338)">ROAD CROSSING</text><text x="560" y="455" transform="rotate(-4 560 455)">RAIL CROSSING</text></g>
<g fill="#363726" stroke="#363726"><path d="M1132 80v37M1132 84l-7 18 7-5 7 5z"/></g>
</svg>`;
}
function notes(p) {
return `<div class="ow-atlas-type"><span>FIELD INDEX / ${p.key}</span><span>${esc(p.kind)}</span></div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>`;
}
window.OutliersAtlas = function () {
 return `<div class="ow-atlas"><header class="ow-atlas-head"><p>WORLD <i aria-hidden="true"></i> REGIONAL ATLAS</p><h1>Across the ravine</h1><div><strong>Twin-City Region</strong>Two modern cities, a steep wooded valley, and the routes that connect them.<a class="ow-atlas-story-link" href="#first-day" data-story-jump>Read First Day</a></div></header>
<figure class="ow-atlas-figure"><div class="ow-atlas-frame">${mapMarkup()}
${points.map((p,i)=>`<button type="button" data-owa-point="${p.id}" class="ow-atlas-pin" style="--px:${(p.x/12).toFixed(2)}%;--py:${(p.y/7.2).toFixed(2)}%" aria-pressed="${i===0}" aria-label="${p.name} location, marker ${p.key}" aria-controls="owa-notes">${p.key}</button>`).join('')}
</div><figcaption><span><i></i> Major road</span><span><i></i> Road bridge</span><span><i></i> Rail corridor</span><span><i></i> Elevation</span><span>Provisional names and alignments</span></figcaption></figure>
<div class="ow-atlas-directory"><div class="ow-atlas-list" aria-label="Regional locations"><div class="ow-atlas-listhead">Regional locations</div>${points.map((p,i)=>`<button type="button" data-owa-point="${p.id}" aria-pressed="${i===0}" aria-controls="owa-notes"><b>${p.key}</b><span>${p.name}</span></button>`).join('')}</div><article id="owa-notes" class="ow-atlas-notes" aria-live="polite">${notes(points[0])}</article></div></div>`;
};
window.OutliersAtlasBind = function (root) {
 const atlas=root.matches('.ow-atlas')?root:root.querySelector('.ow-atlas');
 if (!atlas || atlas.dataset.bound) return;
 atlas.dataset.bound='1';
 atlas.addEventListener('click',e=>{
  const button=e.target.closest('[data-owa-point]');
  const p=points.find(entry=>entry.id===button?.dataset.owaPoint);
  if(!p)return;
  atlas.querySelectorAll('[data-owa-point]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.owaPoint===p.id)));
  atlas.querySelector('.ow-atlas-notes').innerHTML=notes(p);
 });
};
})();
