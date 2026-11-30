
(()=>{
'use strict';
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const F=(n,d=0)=>n.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
const EUR=(n,d=0)=>F(n,d)+' €';
const PCT=(n,d=2)=>F(n,d)+' %';
const SIGN=s=>s.replace('-','−');
const RESETS=[];

/* ---------- overlays ---------- */
let active=null,lastFocus=null,popEl=null,popTrig=null;
const focusables=el=>$$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])',el).filter(x=>!x.closest('[hidden]'));
function openOv(el,trig){
  closePop();if(active)closeOv(true);
  lastFocus=trig||document.activeElement;el.hidden=false;
  requestAnimationFrame(()=>el.classList.add('open'));
  $('#deck').inert=true;$('#hud').inert=true;active=el;
  setTimeout(()=>{(el.querySelector('.x')||focusables(el)[0]).focus()},30);
}
function closeOv(quick){
  if(!active)return;const el=active;active=null;
  el.classList.remove('open');
  $('#deck').inert=false;$('#hud').inert=false;
  const done=()=>{if(!el.classList.contains('open'))el.hidden=true};
  quick||RM?done():setTimeout(done,320);
  if(!quick&&lastFocus&&lastFocus.focus)lastFocus.focus();
}
document.addEventListener('click',e=>{if(e.target.closest('[data-close]')&&active)closeOv()});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(popEl){const t=popTrig;closePop();t&&t.focus();return}if(active)closeOv()}
  if(e.key==='Tab'&&active){const f=focusables(active);if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});
function drawer(title,html,trig){$('#dTitle').textContent=title;$('#dBody').innerHTML=html;$('#drawerOv .drawer').scrollTop=0;openOv($('#drawerOv'),trig)}
function closePop(){if(popEl){popEl.remove();popTrig&&popTrig.setAttribute('aria-expanded','false');popEl=null}}
function popover(trig,html){
  if(popEl&&popTrig===trig){closePop();return}closePop();
  const d=document.createElement('div');d.className='pop';d.id='popx';d.setAttribute('role','region');d.setAttribute('aria-label','Erläuterung');d.innerHTML=html;
  document.body.appendChild(d);const r=trig.getBoundingClientRect(),w=d.offsetWidth;
  let l=Math.min(Math.max(12,r.left+scrollX-w/2+r.width/2),scrollX+innerWidth-w-12);
  d.style.left=l+'px';d.style.top=(r.bottom+scrollY+10)+'px';
  trig.setAttribute('aria-expanded','true');trig.setAttribute('aria-controls','popx');popEl=d;popTrig=trig;
}
document.addEventListener('pointerdown',e=>{if(popEl&&!popEl.contains(e.target)&&!popTrig.contains(e.target))closePop()});

/* ---------- sources ---------- */
const SRC=[
  {
    "k": "standort",
    "cat": "Standort",
    "items": [
      [
        "Wirtschaftsstandort Pforzheim",
        "Stadt Pforzheim · Wirtschaftsstruktur und regionale Lage.",
        "https://www.pforzheim.de/wirtschaft.html"
      ],
      [
        "Hochschule Pforzheim",
        "Offizielle Hochschulwebsite · Standort und Hochschulprofil.",
        "https://www.hs-pforzheim.de/hochschule"
      ]
    ]
  },
  {
    "k": "markt",
    "cat": "Kaufpreise Dillweißenstein",
    "items": [
      [
        "Eigene Recherche · Kundenangabe vom 30.11.2026",
        "2.913–3.186 €/m² für Wohnungen in Pforzheim-Dillweißenstein. Die zugrunde liegenden Einzelrecherchen wurden mit der Kundenkorrektur nicht mitgeliefert."
      ]
    ]
  },
  {
    "k": "miete",
    "cat": "Mietmarkt",
    "items": [
      [
        "Mietspiegel Pforzheim 2025 · Neufassung 17.04.2025",
        "Stadt Pforzheim · korrigierter Mietspiegel und ergänzende Erläuterungen.",
        "https://www.pforzheim.de/buerger/buergerservice/kommunale-statistikstelle/statistische-veroeffentlichungen/mietspiegel.html"
      ],
      [
        "Mietspiegel 2025 · Original-PDF",
        "Durchschnittliche Basismiete 8,58 €/m².",
        "https://www.pforzheim.de/fileadmin/user_upload/statistik/Mietspiegel_2025_Stadt_Pforzheim.pdf"
      ]
    ]
  },
  {
    "k": "stadt",
    "cat": "Stadtentwicklung",
    "items": [
      [
        "Wettbewerb Dillweißenstein",
        "Stadt Pforzheim · Umgestaltung Hirsauer Straße und Nagoldufer.",
        "https://www.pforzheim.de/stadt/bauen-stadtentwicklung/stadterneuerung/dillweissenstein/wettbewerb-dillweissenstein.html"
      ]
    ]
  },
  {
    "k": "eigen",
    "cat": "Objektdaten und Kundenkorrekturen",
    "items": [
      [
        "Aktualisierte Kaltmieten · 30.11.2026",
        "Nr. 150: 45.591 € pro Jahr. Nr. 152: 20.580 € pro Jahr. Gesamt: 66.171 € pro Jahr."
      ],
      [
        "Genehmigter Neubau",
        "Bezeichnung und Genehmigungsstatus gemäß Kundenkorrektur. Genehmigungsunterlagen sind Bestandteil der Objektprüfung."
      ],
      [
        "Flächenangaben",
        "Laut Exposé. Der verbleibende Flächenabgleich von 23,24 m² bei Nr. 150 wurde durch die Mietkorrektur nicht aufgelöst."
      ],
      [
        "Hochwassergebiet",
        "Kein Hochwassergebiet laut Eigentümerangabe."
      ]
    ]
  },
  {
    "k": "bilder",
    "cat": "Beispielbilder",
    "items": [
      [
        "Architektur-Beispiel · Berlin",
        "Unsplash · Beispielaufnahme, keine Abbildung der angebotenen Objekte.",
        "https://unsplash.com/photos/DoMEXHiQMZw"
      ],
      [
        "Architektur-Beispiel · Patrick Reichboth",
        "Unsplash · Beispielaufnahme, keine Abbildung der angebotenen Objekte.",
        "https://unsplash.com/photos/40INcz6nyB4"
      ]
    ]
  }
];
const sourceItem=i=>`${i[2]?`<a href="${i[2]}" target="_blank" rel="noopener noreferrer">${i[0]}</a>`:`<b>${i[0]}</b>`}<br>${i[1]}`;
const srcHtml=ks=>SRC.filter(s=>!ks||ks.includes(s.k)).map(s=>`<h4>${s.cat}</h4><ul>${s.items.map(i=>`<li>${sourceItem(i)}</li>`).join('')}</ul>`).join('');
$('#srcApp').innerHTML=SRC.map(s=>`<div><h3>${s.cat}</h3><ul>${s.items.map(i=>`<li>${sourceItem(i)}</li>`).join('')}</ul></div>`).join('');
const DR={
"sources":["Quellen und Annahmen",()=>srcHtml()],
"rent150":["Hirsauer Straße 150 · Mietdetails",()=>"<table><tr><td>Einheiten</td><td>5 Wohnungen + 1 Gewerbeeinheit</td></tr><tr><td>Jahreskaltmiete</td><td>45.591 €</td></tr><tr><td>Monatliche Kaltmiete</td><td>3.799,25 €</td></tr><tr><td>Angegebene Wohnfläche</td><td>338,12 m²</td></tr><tr><td>Angegebene Nutzfläche</td><td>145,48 m²</td></tr><tr><td>Flächenabgleich</td><td>23,24 m²</td></tr></table><p>Aktualisierte Kaltmiete laut Kundenangabe vom 30.11.2026. Die Gewerbeeinheit ist enthalten.</p><h4>Dachausbau</h4><p>52 m² Entwicklungsoption, separat zu kalkulieren.</p>"],
"contact":["Besichtigung anfragen",()=>"<p>Hirsauer Straße 150 und 152 · Pforzheim-Dillweißenstein</p><h4>Ihr Ansprechpartner</h4><p><strong>Max Mustermann</strong><br>Clever-Immo-Invest GmbH</p><p class=\"contact-email\">kontakt@clever-immo.example</p><div class=\"flag\"><strong>Musterkontakt</strong><br>Die echten Kontaktdaten folgen. Über diese Beispieladresse können noch keine Anfragen übermittelt werden.</div>"],
"documents":["Objektunterlagen anfragen",()=>"<p>Gerne stellen wir Ihnen Exposé, Mietübersicht und weitere Objektunterlagen zur Verfügung.</p><p>Hirsauer Straße 150 und 152 · Pforzheim-Dillweißenstein</p><h4>Ihr Ansprechpartner</h4><p><strong>Max Mustermann</strong><br>Clever-Immo-Invest GmbH</p><p class=\"contact-email\">kontakt@clever-immo.example</p><div class=\"flag\"><strong>Musterkontakt</strong><br>Die echten Kontaktdaten folgen. Über diese Beispieladresse können noch keine Anfragen übermittelt werden.</div>"]
};
const MATRIX=[
  [
    "Miet- und Flächenübersicht",
    "Jahreskaltmiete 66.171 €; Nr. 150: 45.591 €, Nr. 152: 20.580 €. Flächenabgleich Nr. 150: 23,24 m².",
    "Abgleich",
    "<p>Die Mietangaben wurden laut Kundenkorrektur aktualisiert. Die Flächenunterlagen sind separat abzugleichen.</p><ul><li>Aktuelle Mietübersicht und Mietverträge</li><li>Flächenaufstellung und gegebenenfalls Aufmaß</li></ul>"
  ],
  [
    "Gebäudezustand und Investitionsbedarf",
    "Baujahr 1953 (Nr. 150) und 1982 (Nr. 152); Erdgasheizung, Wärmeerzeuger Baujahr 2004 (Nr. 152).",
    "Prüfung",
    "<p>Gebäudeunterlagen, Energieausweise und Instandhaltungsplanung sind Grundlage der technischen Prüfung.</p><ul><li>Begehung</li><li>Dach, Fassade und Haustechnik</li></ul>"
  ],
  [
    "Genehmigungen und Grundstücksrechte",
    "Genehmigter Neubau laut Kundenangabe; Dachausbau 52 m² als separate Option; Grundstück Nr. 152: 483 m².",
    "Unterlagen",
    "<p>Genehmigter Neubau gemäß Kundenkorrektur.</p><ul><li>Genehmigungsunterlagen einsehen</li><li>Grundbuch und Grundstücksrechte abgleichen</li><li>Dachausbau separat betrachten</li></ul>"
  ],
  [
    "Projektkalkulation und Finanzierung",
    "Gesamtangebot 1.990.000 €, davon 1.040.000 € Bestand und 950.000 € genehmigter Neubau.",
    "Kalkulation",
    "<p>Bestand und Neubau werden als getrennte Bausteine kalkuliert.</p><ul><li>Bauausführung und Projektkosten</li><li>Finanzierung und Eigenkapital</li><li>Zusätzliche Erträge separat erfassen</li></ul>"
  ]
];
$('#matrix').insertAdjacentHTML('beforeend',MATRIX.map((m,i)=>`<div class="mrow"><h3>${m[0]}</h3><p>${m[1]}</p><span class="st">${m[2]}</span><button class="btn" data-mx="${i}" aria-haspopup="dialog">Details</button></div>`).join(''));
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-drawer],[data-src],[data-mx]');
  if(b){
    if(b.dataset.mx){const m=MATRIX[+b.dataset.mx];drawer(m[0],m[3],b);return}
    if(b.dataset.src){const k=b.dataset.src;const t={standort:'Quelle · Standort und Bevölkerung',markt:'Quelle · Immobilienmarkt',miete:'Quelle · Mietmarkt',stadt:'Quelle · Stadtentwicklung',eigen:'Methodik · Eigene Berechnungen'}[k];
      drawer(t,srcHtml([k])+(k!=='eigen'?'':'')+`<p style="margin-top:18px"><button class="btn" style="color:#172235" data-drawer="sources">Alle Quellen</button></p>`,b);return}
    const d=DR[b.dataset.drawer];if(d)drawer(d[0],d[1](),b);return}
  const g=e.target.closest('[data-go]');if(g)go($('#'+g.dataset.go));
});
/* ---------- navigation ---------- */
const slides=$$('.slide'),N=slides.length-1;let cur=0;
const go=el=>{if(!el)return;closePop();el.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};
const idx=()=>{const mid=innerHeight*.4;let c=0;slides.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<=mid)c=i});return c};
function upd(){
  cur=idx();$('#cnt').textContent=cur<N?String(cur+1).padStart(2,'0')+' / '+N:'Quellen';
  const m=document.documentElement.scrollHeight-innerHeight;$('#prog i').style.width=(m>0?scrollY/m*100:0)+'%';
}
let tick=false;addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{upd();par();tick=false})}},{passive:true});
$('#prev').onclick=()=>go(slides[Math.max(0,cur-1)]);$('#next').onclick=()=>go(slides[Math.min(slides.length-1,cur+1)]);
addEventListener('keydown',e=>{
  if(active||e.altKey||e.ctrlKey||e.metaKey)return;
  const t=e.target;if(t.matches&&t.matches('input,select,textarea,[role=tab],[role=radio],summary'))return;
  if(e.key==='ArrowRight'){e.preventDefault();$('#next').click()}
  else if(e.key==='ArrowLeft'){e.preventDefault();$('#prev').click()}
  else if(e.key==='Home'){e.preventDefault();go(slides[0])}
  else if(e.key==='End'){e.preventDefault();go(slides[slides.length-1])}
});
$('#ovList').innerHTML=slides.map((s,i)=>`<button data-i="${i}"><b>${i<N?String(i+1).padStart(2,'0'):'A'}</b><span>${s.dataset.title}</span></button>`).join('');
$('#ovBtn').onclick=e=>{$$('#ovList button').forEach((b,i)=>b.toggleAttribute('aria-current',i===cur));$$('#ovList button')[cur].setAttribute('aria-current','true');openOv($('#overviewOv'),e.currentTarget)};
$('#ovList').onclick=e=>{const b=e.target.closest('button');if(!b)return;closeOv(true);setTimeout(()=>{slides[+b.dataset.i].scrollIntoView({behavior:'auto',block:'start'});(lastFocus||document.body).focus&&0},0)};
$('#srcBtn').onclick=e=>drawer('Quellen und Annahmen',srcHtml(),e.currentTarget);
$('#rstBtn').onclick=()=>{RESETS.forEach(f=>f());closePop()};
const fs=$('#fsBtn');if(!document.documentElement.requestFullscreen)fs.hidden=true;
fs.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()};
document.addEventListener('fullscreenchange',()=>fs.textContent=document.fullscreenElement?'Vollbild beenden':'Vollbild');

/* ---------- reveal / count / parallax ---------- */
const FM={eur0:n=>EUR(n),eur2:n=>EUR(n,2),pct2:n=>PCT(n),num2:n=>F(n,2),int:n=>F(n)};
function countUp(el){
  const v=parseFloat(el.dataset.count),f=FM[el.dataset.fmt]||FM.int;
  if(RM){el.textContent=f(v);return}
  const t0=performance.now(),D=1100;
  (function s(t){const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);el.textContent=f(v*e);if(p<1)requestAnimationFrame(s);else el.textContent=f(v)})(t0);
}
const charts=[];
const io=new IntersectionObserver(es=>es.forEach(en=>{
  if(!en.isIntersecting)return;const s=en.target;if(s.classList.contains('in'))return;s.classList.add('in');
  $$('[data-count]',s).forEach(countUp);
  $$('.ch',s).forEach(c=>c.classList.add('drawn'));
}),{threshold:.18});
slides.forEach(s=>io.observe(s));
const art1=$('#s1 .art');
function par(){if(RM||!art1||innerWidth<860)return;const y=scrollY;if(y<innerHeight*1.2)art1.style.transform=`translateY(${y*.06}px)`}
/* magnetic */
if(!RM&&matchMedia('(hover:hover)').matches)$$('.mag').forEach(b=>{
  b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.2}px)`});
  b.addEventListener('pointerleave',()=>b.style.transform='');
});

/* s3 */
const SEG={
 '150':['Hirsauer Straße 150 · 700.000 €','Wohn- und Geschäftshaus, Baujahr 1953, 5 Wohnungen und 1 Gewerbeeinheit. Teil des Bestandskaufpreises von 1.040.000 €.'],
 '152':['Hirsauer Straße 152 · 340.000 €','Drei Wohnungen, Baujahr 1982, Jahreskaltmiete 20.580 €. Teil des Bestandskaufpreises von 1.040.000 €.'],
 'neu':['Genehmigter Neubau · 950.000 €','Genehmigter Neubau als separater Baustein im Gesamtangebot: 950.000 €. Bauausführung und Projektkosten werden gesondert kalkuliert.']};
function setSeg(k){$$('.seg').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.seg===k)));const d=SEG[k];$('#segDetail').innerHTML=`<h3>${d[0]}</h3><p class="lab" style="font-size:var(--t-body)">${d[1]}</p>`}
$$('.seg').forEach(b=>b.onclick=()=>setSeg(b.dataset.seg));setSeg('150');RESETS.push(()=>setSeg('150'));
/* s5 */
const FL={EG:'Erdgeschoss',OG:'Obergeschoss',DG:'Dachgeschoss'};
function setFl(k){$$('.floor').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.fl===k)));
  $('#flDetail').innerHTML=`<h3>${FL[k]} · eine von drei Wohnungen</h3><p class="lab" style="margin-top:6px">Einzelmiete je Geschoss: laut Mietaufstellung des Exposés, in diesem Datenstand nicht gesondert ausgewiesen.</p><div class="mt" style="margin-top:10px"><span>Gesamt, alle drei Wohnungen</span><b>20.580 € p. a.</b></div><div class="mt"><span>Monatlich</span><b>1.715 €</b></div><div class="mt"><span>Ø auf 168 m²</span><b>10,21 €/m² mtl.</b></div>`}
$$('.floor').forEach(b=>b.onclick=()=>setFl(b.dataset.fl));setFl('EG');RESETS.push(()=>setFl('EG'));
/* s9 */
const SPOT={
 obj:['Hirsauer Straße 150 / 152','Die beiden benachbarten Objekte im Stadtteil Dillweißenstein. Die Hirsauer Straße verbindet die Objekte mit der Infrastruktur des Stadtteils.'],
 lud:['Ludwigsplatz','Zentraler Stadtteilplatz als Orientierungspunkt im Umfeld.'],
 nag:['Nagold und Freiräume','Das Nagoldtal prägt das Umfeld mit Fluss und umliegenden Freiräumen. Das Grundstück liegt laut Eigentümerangabe nicht in einem Hochwassergebiet.'],
 sch:['Dillweißensteinschule','Schulstandort im Stadtteil, relevant für familiengeprägte Nachfrage.'],
 bus:['Örtlicher Nahverkehr','Anbindung an den lokalen Nahverkehr. Haltestellen und Takte sind im Einzelnen zu prüfen.'],
 bhf:['Bahnhof Pforzheim-Weißenstein','Schienenanbindung im Stadtteil. Entfernungen und Fahrzeiten sind nicht angegeben.'],
 svc:['Lokale Versorgung','Dienstleistungen und Nahversorgung im Stadtteil. Angebot und Entfernungen sind vor Ort zu prüfen.']};
function setSpot(k){$$('.hs').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.spot===k)));
  const d=SPOT[k];$('#spotDetail').innerHTML=k?`<h3>${d[0]}</h3><p class="lab" style="font-size:var(--t-body);margin-top:8px">${d[1]}</p>`:`<h3>Orte erkunden</h3><p class="lab" style="margin-top:8px">Wählen Sie einen Punkt auf der Skizze (1–6) für Hinweise zum Umfeld.</p>`}
$$('.hs').forEach(b=>b.onclick=()=>setSpot(b.dataset.spot));setSpot(null);RESETS.push(()=>setSpot(null));
/* s10 */
const tlb=$$('#timeline button');tlb.forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')==='true';tlb.forEach(x=>x.setAttribute('aria-expanded','false'));b.setAttribute('aria-expanded',String(!o))});
RESETS.push(()=>tlb.forEach((x,i)=>x.setAttribute('aria-expanded',String(i===0))));
/* s12 */
const FAC={Größe:'Kleinere Wohnungen erzielen oft höhere Quadratmetermieten als große. Die Größe bestimmt daher die Einordnung im Mietspiegel.',Alter:'Das Baujahr (hier 1953 bzw. 1982) beeinflusst die Einordnung in die Baualtersklasse des Mietspiegels.',Ausstattung:'Bad, Heizung, Böden und Küche bestimmen, ob eine Wohnung über oder unter dem Durchschnitt liegt.',Modernisierung:'Nachgewiesene Modernisierungen können die Einordnung verbessern. Sie sind je Wohnung zu belegen und nicht unterstellt.'};
$$('#factors button').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')==='true';$$('#factors button').forEach(x=>x.setAttribute('aria-pressed','false'));
  if(!on){b.setAttribute('aria-pressed','true');$('#facDetail').innerHTML=`<b style="font-family:var(--sans)">${b.dataset.f}</b><p class="lab" style="margin-top:4px">${FAC[b.dataset.f]}</p>`}else $('#facDetail').innerHTML='<span class="lab">Wählen Sie einen Faktor, um zu sehen, wie er die Vergleichsmiete beeinflusst.</span>'});
RESETS.push(()=>{$$('#factors button').forEach(x=>x.setAttribute('aria-pressed','false'));$('#facDetail').innerHTML='<span class="lab">Wählen Sie einen Faktor, um zu sehen, wie er die Vergleichsmiete beeinflusst.</span>'});
/* s16 art */
const ln=(d,c='')=>`<path class="ln ${c}" d="${d}"/>`;
function hs(x,b,w,h,r,o={}){let s=ln(`M${x} ${b}V${b-h}H${x+w}V${b}Z`,o.c)+ln(`M${x-6} ${b-h}L${x+w/2} ${b-h-r}L${x+w+6} ${b-h}`,o.c);
  const cols=o.cols||3,rows=o.rows||3,cw=w/(cols*2+1);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)s+=ln(`M${x+cw*(1+2*i)} ${b-h+14+j*(h-20)/rows}h${cw}v${(h-20)/rows-14}h${-cw}Z`);
  return s}
const ART={
 hold:`<svg viewBox="0 0 440 280">${ln('M10 250H430')+hs(50,250,150,130,60)+hs(230,250,150,110,50,{rows:2,cols:3})+ln('M60 262H190M240 262H370','g')}</svg>`,
 roof:`<svg viewBox="0 0 440 280">${ln('M10 250H430')+hs(110,250,200,150,60,{rows:3,cols:4})+ln('M140 100L220 52L300 100V70L270 52','dash fill')+ln('M150 96V70H200','dash')+`<text x="326" y="76" font-size="14" fill="currentColor" font-family="inherit">52 m² Option</text>`}</svg>`,
 site:`<svg viewBox="0 0 440 280">${ln('M10 250H430')+hs(30,250,130,120,50,{cols:2,rows:3})+hs(170,250,110,100,45,{cols:2,rows:2})+ln('M310 250V150H420V250','dash fill')+ln('M300 262H430','dash')+`<text x="318" y="198" font-size="14" fill="currentColor" font-family="inherit">Neubau</text><text x="318" y="216" font-size="12" fill="currentColor" font-family="inherit">genehmigt</text>`}</svg>`};
$$('[data-art]').forEach(e=>e.innerHTML=ART[e.dataset.art]);
$$('[data-art="roof"]').forEach(e=>{const s=$('svg',e);if(!s)return;});
/* tabs */
const tabs=$$('[role=tab]');
function selTab(i,f){tabs.forEach((t,k)=>{t.setAttribute('aria-selected',String(k===i));t.tabIndex=k===i?0:-1;$('#p'+k).hidden=k!==i});if(f)tabs[i].focus()}
tabs.forEach((t,i)=>{t.onclick=()=>selTab(i);t.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();selTab((i+1)%3,1)}else if(e.key==='ArrowLeft'){e.preventDefault();selTab((i+2)%3,1)}}});
RESETS.push(()=>selTab(0));

upd();
})();
