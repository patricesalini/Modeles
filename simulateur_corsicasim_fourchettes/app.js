// Application du simulateur CORSICASIM : leviers, calcul du modèle (runtime.js + model_data.js), tableaux et graphiques.
(function(){
'use strict';
const $=(s,r)=>(r||document).querySelector(s);
const NF={};
function fmt(x,d){
  if(x===null||x===undefined||!isFinite(x)) return '–';
  d=d||0; const k='d'+d; NF[k]=NF[k]||new Intl.NumberFormat('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  return NF[k].format(Math.abs(x)<Math.pow(10,-d)/2?0:x);
}
function sgn(x,d){ const s=fmt(x,d); return (x>0&&s!=='0'&&!s.startsWith('0,00'))?'+'+s:s; }
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const TABS=[
  {id:'accueil',l:'Accueil'},
  {id:'dsp',l:'Délégations de service public'},
  {id:'energie',l:'Énergie'},
  {id:'programmes',l:'Programmes et aides',tab:'prog'},
  {id:'carburants',l:'Carburants',tab:'carb'},
  {id:'comparaisons',l:'Comparaisons'},
  {id:'fourchettes',l:'Fourchettes de prévision',tab:'hypo'}
];
const YEARS=CFG.years, NY=YEARS.length;
const CTL={}; CFG.controls.forEach(c=>CTL[c.id]=c);
const OUTKEYS=Array.from(new Set(Object.values(CFG.out).flatMap(o=>[o.k,o.plus,o.minus].filter(Boolean))));

// ---------- état
const S={vals:{},tab:'accueil',ref:null,cur:null,curVals:null,kept:[],busy:false,dirty:false,keptN:0,cmpSel:{},rng:{migr:[2500,5400],deriv:[0,0.98],ue:[1,2]},band:null,bandBusy:0};
function resetVals(){ CFG.controls.forEach(c=>S.vals[c.id]=c.def); }
resetVals();
const isChanged=(c,v)=>Math.abs(v-c.def)>1e-9;
const nChanged=()=>CFG.controls.filter(c=>isChanged(c,S.vals[c.id])).length;

// ---------- calcul
function runScenario(vals){
  const ov={};
  for(const c of CFG.controls){ const v=vals[c.id]; if(c.always||isChanged(c,v)) ov[c.key]=v*c.mul; }
  const r=runModel(MODEL,{record:OUTKEYS,overrides:ov});
  const raw={};
  for(const k of OUTKEYS){
    raw[k]=YEARS.map(y=>{ const i=Math.min(Math.round((y-MODEL.t0)/MODEL.dt),r.rec[k].length-1); const a=r.rec[k][i]; return typeof a==='number'?a:Array.from(a).reduce((s,x)=>s+x,0); });
  }
  const res={};
  for(const id in CFG.out){ const o=CFG.out[id]; res[id]=raw[o.k].map((x,i)=>(o.neg?-1:1)*(x/o.div+(o.plus?raw[o.plus][i]/(o.plusdiv||o.div):0)-(o.minus?raw[o.minus][i]/o.div:0))); }
  return res;
}
function later(fn){ requestAnimationFrame(()=>setTimeout(fn,30)); }
function compute(){
  if(S.busy) return; S.busy=true; setBar();
  later(()=>{
    const t=performance.now(); const vals=Object.assign({},S.vals);
    try{ S.cur=runScenario(vals); S.curVals=vals; S.dirty=false; S.ms=Math.round(performance.now()-t); }
    catch(e){ console.error(e); S.err=String(e); }
    S.busy=false; setBar(); render(); save();
  });
}
function describe(vals){
  const ch=CFG.controls.filter(c=>isChanged(c,vals[c.id]));
  if(!ch.length) return 'aucun levier modifié';
  const f=c=>c.type==='toggle'?(vals[c.id]?c.label+' : oui':c.label+' : non'):short(c)+' '+fmt(vals[c.id],c.dig||0)+(c.unit?' '+c.unit:'');
  const t=ch.slice(0,3).map(f).join(' ; ');
  return t+(ch.length>3?' ; et '+(ch.length-3)+' autre'+(ch.length>4?'s':''):'');
}
function short(c){ return c.label.replace(/\s*\(.*\)/,'').replace(/^Réforme fiscale active.*/,'Réforme fiscale'); }

// ---------- barre d’action
function setBar(){
  const b=$('#bar'); const n=nChanged();
  const st=S.err?'Erreur : '+esc(S.err):(!S.ref?'Calcul de la référence…':(S.busy?'Calcul du modèle en cours…':(S.dirty?'Leviers modifiés : à recalculer':(S.cur?'Calculé en '+fmt((S.ms||0)/1000,1)+' s':'Référence calculée'))));
  b.innerHTML='<button class="primary" id="go"'+(S.busy||!S.ref?' disabled':'')+'>Calculer</button>'+
   '<span class="status'+(S.dirty&&!S.busy?' dirty':'')+'" role="status">'+st+'</span>'+
   '<span class="chip">'+n+' levier'+(n>1?'s':'')+' modifié'+(n>1?'s':'')+'</span>'+
   '<span class="spacer"></span>'+
   '<button id="keep"'+(S.kept.length>=3||!S.cur||S.dirty||!S.curVals||!CFG.controls.some(c=>isChanged(c,S.curVals[c.id]))?' disabled title="Calculez un scénario modifié pour le garder (3 au maximum)"':'')+'>Garder ce scénario ('+S.kept.length+'/3)</button>'+
   '<button id="reset">Rétablir les valeurs du modèle</button>';
  $('#go').onclick=compute;
  $('#keep').onclick=keepCurrent;
  $('#reset').onclick=()=>{ resetVals(); S.dirty=true; render(); setBar(); };
}
function keepCurrent(){
  if(S.kept.length>=3||!S.cur) return;
  const used=S.kept.map(k=>k.slot);
  const slot=[1,2,3].find(i=>!used.includes(i));
  S.kept.push({slot,name:'Scénario '+slot,vals:Object.assign({},S.curVals),res:S.cur});
  S.kept.sort((a,b)=>a.slot-b.slot);
  setBar(); render(); save();
}

// ---------- séries pour les graphiques
function scenarios(){
  const L=[{name:'Référence (valeurs du modèle)',col:'var(--c-ref)',dash:true,res:S.ref}];
  const curChanged=S.curVals&&CFG.controls.some(c=>isChanged(c,S.curVals[c.id]));
  if(S.cur&&curChanged&&!S.kept.some(k=>k.res===S.cur)) L.push({name:'Scénario courant',col:'var(--c-cur)',res:S.cur});
  for(const k of S.kept) L.push({name:k.name,col:'var(--c-k'+k.slot+')',res:k.res});
  return L.filter(s=>s.res);
}

// ---------- graphique en lignes (SVG)
function niceTicks(lo,hi,n){
  if(lo===hi){ const d=Math.abs(lo)||1; lo-=d*.05; hi+=d*.05; }
  const raw=(hi-lo)/n, p=Math.pow(10,Math.floor(Math.log10(raw))), f=raw/p;
  const st=(f<1.5?1:f<3?2:f<7?5:10)*p;
  const a=Math.floor(lo/st)*st, b=Math.ceil(hi/st)*st, t=[];
  for(let v=a;v<=b+st/2;v+=st) t.push(Math.round(v/st)*st);
  return t;
}
function chartBox(title,unit){
  const d=document.createElement('div'); d.className='chart';
  d.innerHTML='<h3><span>'+esc(title)+'</span><small>'+esc(unit||'')+'</small></h3><div class="plot"></div><div class="tip"></div>';
  return d;
}
function drawLines(box,spec){
  const plot=$('.plot',box), tip=$('.tip',box);
  const W=Math.max(300,box.clientWidth||360)-28, H=Math.round(Math.min(260,W*0.62)), m={l:56,r:12,t:10,b:24};
  const ser=spec.series, dig=spec.dig||0;
  let lo=Infinity,hi=-Infinity;
  const stacked=spec.stacked;
  if(stacked){ lo=0; for(let i=0;i<NY;i++){ let s=0; for(const q of ser) s+=q.v[i]; hi=Math.max(hi,s);} }
  else for(const q of ser) for(const x of q.v){ if(x<lo)lo=x; if(x>hi)hi=x; }
  if(spec.band){ for(const x of spec.band.lo) lo=Math.min(lo,x); for(const x of spec.band.hi) hi=Math.max(hi,x); }
  if(!isFinite(lo)){lo=0;hi=1;}
  const tk=niceTicks(lo,hi,5); const y0=tk[0], y1=tk[tk.length-1];
  const X=i=>m.l+(W-m.l-m.r)*i/(NY-1), Y=v=>m.t+(H-m.t-m.b)*(1-(v-y0)/((y1-y0)||1));
  let g='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(spec.title)+'">';
  g+='<g class="grid">'+tk.map(v=>'<line x1="'+m.l+'" x2="'+(W-m.r)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/>').join('')+'</g>';
  const stp=tk.length>1?tk[1]-tk[0]:1, tdig=Math.min(Math.max(dig,0),Math.max(0,-Math.floor(Math.log10(stp)+1e-9)));
  g+='<g class="axis">'+tk.map(v=>'<text x="'+(m.l-6)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+fmt(v,tdig)+'</text>').join('')+
     YEARS.map((y,i)=>y%5===0?'<text x="'+X(i)+'" y="'+(H-6)+'" text-anchor="middle">'+y+'</text>':'').join('')+'</g>';
  if(stacked){
    let base=new Array(NY).fill(0);
    ser.forEach(q=>{
      const top=q.v.map((x,i)=>base[i]+x);
      const rev=[]; for(let i=NY-1;i>=0;i--) rev.push(X(i)+','+Y(base[i]));
      const d='M'+top.map((v,i)=>X(i)+','+Y(v)).join('L')+'L'+rev.join('L')+'Z';
      g+='<path d="'+d+'" style="fill:'+q.col+';fill-opacity:.85;stroke:var(--panel);stroke-width:1"/>';
      base=top;
    });
  } else {
    if(spec.band) g+='<path d="M'+spec.band.hi.map((v,i)=>X(i)+','+Y(v)).join('L')+'L'+spec.band.lo.map((v,i)=>X(i)+','+Y(v)).reverse().join('L')+'Z" style="fill:var(--c-cur);fill-opacity:.2;stroke:none"/>';
    ser.forEach(q=>{
      g+='<polyline fill="none" style="stroke:'+q.col+';stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round'+(q.dash?';stroke-dasharray:6 4':'')+'" points="'+q.v.map((v,i)=>X(i)+','+Y(v)).join(' ')+'"/>';
    });
    // étiquette directe du dernier point
    const last=ser.map(q=>({q,y:Y(q.v[NY-1])})).sort((a,b)=>a.y-b.y);
    for(let i=1;i<last.length;i++) if(last[i].y-last[i-1].y<12) last[i].y=last[i-1].y+12;
    if(spec.endLabels!==false&&ser.length>1) last.forEach(o=>{ g+='<circle cx="'+X(NY-1)+'" cy="'+Y(o.q.v[NY-1])+'" r="3.5" style="fill:'+o.q.col+';stroke:var(--panel);stroke-width:1.5"/>'; });
  }
  g+='<line id="cx" x1="0" x2="0" y1="'+m.t+'" y2="'+(H-m.b)+'" style="stroke:var(--muted);stroke-width:1;visibility:hidden"/>';
  g+='<rect x="'+m.l+'" y="'+m.t+'" width="'+(W-m.l-m.r)+'" height="'+(H-m.t-m.b)+'" fill="transparent" id="hit"/></svg>';
  plot.innerHTML=g;
  let lg=$('.slg',box); if(lg) lg.remove();
  if(stacked){ lg=document.createElement('div'); lg.className='legend slg'; lg.innerHTML=ser.slice().reverse().map(q=>'<span><i style="border-color:'+q.col+'"></i>'+esc(q.name)+'</span>').join(''); box.appendChild(lg); }
  const svg=$('svg',plot), cx=$('#cx',plot), hit=$('#hit',plot);
  function move(ev){
    const r=svg.getBoundingClientRect(); const px=(ev.clientX-r.left)*(W/r.width);
    let i=Math.round((px-m.l)/((W-m.l-m.r)/(NY-1))); i=Math.max(0,Math.min(NY-1,i));
    cx.setAttribute('x1',X(i)); cx.setAttribute('x2',X(i)); cx.style.visibility='visible';
    tip.innerHTML='<b>'+YEARS[i]+'</b>'+ser.slice().reverse().map(q=>'<div><span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:'+q.col+';margin-right:6px"></i>'+esc(q.name)+'</span><span>'+fmt(q.v[i],dig)+'</span></div>').join('')+(spec.band?'<div><span>Haut</span><span>'+fmt(spec.band.hi[i],dig)+'</span></div><div><span>Bas</span><span>'+fmt(spec.band.lo[i],dig)+'</span></div>':'');
    tip.style.display='block';
    const bx=box.getBoundingClientRect(); let tx=ev.clientX-bx.left+14; if(tx+tip.offsetWidth>bx.width-4) tx=ev.clientX-bx.left-tip.offsetWidth-14;
    tip.style.left=Math.max(4,tx)+'px'; tip.style.top=(ev.clientY-bx.top-10)+'px';
  }
  hit.addEventListener('pointermove',move);
  hit.addEventListener('pointerleave',()=>{cx.style.visibility='hidden';tip.style.display='none';});
}
const redraw=[];
function addChart(parent,spec){
  const s0=spec(); const box=chartBox(s0.title,s0.unit); parent.appendChild(box);
  const fn=()=>drawLines(box,spec()); redraw.push(fn); return {box,fn};
}
function lineSpec(outId,title){
  const o=CFG.out[outId];
  return ()=>({title:title||o.l,unit:o.u,dig:o.dig,series:scenarios().map(s=>({name:s.name,col:s.col,dash:s.dash,v:s.res[outId]}))});
}
function chartsGrid(parent,list){
  const wrap=document.createElement('div'); wrap.className='charts'; parent.appendChild(wrap);
  list.forEach(id=>{ const c=addChart(wrap,lineSpec(id)); });
  return wrap;
}

// ---------- tableau des résultats clés
function kpiTable(ids,note){
  const sc=scenarios(); const cur=sc.filter(s=>s.name!==sc[0].name);
  const alt=sc.find(s=>s.res===S.cur&&s!==sc[0])||cur[0]||null; // scénario comparé = le courant, sinon le premier gardé
  const iy=y=>YEARS.indexOf(y);
  let h='<div class="panel scroll"><h3>Résultats clés'+(alt?' : '+esc(alt.name)+' comparé à la référence':'')+'</h3>';
  if(!alt) h+='<p class="check">Modifiez des leviers puis cliquez sur Calculer pour voir l’écart à la référence.</p>';
  h+='<table class="kpi"><thead><tr><th>Indicateur</th><th>Référence 2035</th>'+(alt?'<th>Scénario 2035</th><th>Écart</th>':'')+'<th>Référence 2045</th>'+(alt?'<th>Scénario 2045</th><th>Écart</th>':'')+'</tr></thead><tbody>';
  for(const id of ids){
    const o=CFG.out[id]; const r=S.ref[id];
    h+='<tr><td>'+esc(o.l)+' <span class="u">'+esc(o.u)+'</span></td>';
    for(const y of [2035,2045]){
      const i=iy(y);
      h+='<td>'+fmt(r[i],o.dig)+'</td>';
      if(alt){ const v=alt.res[id][i]; h+='<td>'+fmt(v,o.dig)+'</td><td class="d">'+sgn(v-r[i],o.dig)+'</td>'; }
    }
    h+='</tr>';
  }
  h+='</tbody></table>'+(note?'<p class="check">'+note+'</p>':'')+'</div>';
  const d=document.createElement('div'); d.innerHTML=h; return d.firstChild;
}

// ---------- panneau de leviers
const PRESETS={
  dsp:[{l:'Mesures aériennes dès 2026, tarif Orly à 100 €',set:{air_an:2026,t_orly:100}},{l:'Mesures maritimes dès 2026, subvention à 100 €/ml',set:{mer_an:2026,sub_fret:100}}],
  energie:[{l:'Pétrole à 150 $ le baril',set:{petrole:150}},{l:'Moitié du thermique de base remplacée',set:{therm_b:50}}],
  prog:[{l:'Programme de 100 M€/an payé par la Collectivité',set:{prog:100,cdc_pct:100}},{l:'Aide de 50 M€/an au tourisme',set:{a_tour:50}},{l:'Aide de 50 M€/an à l’agriculture, part cible à 10 %',set:{a_agri:50,cible:10}}],
  carb:[{l:'Sans réforme fiscale',set:{reforme:0}},{l:'Réduction d’accise portée à 30 €/MWh',set:{accise:30}}]
};
function controlsPanel(tab){
  const p=document.createElement('div'); p.className='panel controls';
  let h='<h3>Leviers</h3>';
  if(PRESETS[tab]) h+='<div class="presets" aria-label="Exemples de réglages">'+PRESETS[tab].map((x,i)=>'<button data-pre="'+i+'">'+esc(x.l)+'</button>').join('')+'</div><p class="check">Ces exemples s’ajoutent aux réglages en cours. Ils servent à essayer le simulateur, ils ne sont pas des recommandations.</p>';
  let last='';
  for(const c of CFG.controls.filter(c=>c.tab===tab)){
    if(c.grp!==last){ h+='<div class="grp">'+esc(c.grp)+'</div>'; last=c.grp; }
    const v=S.vals[c.id], ch=isChanged(c,v);
    if(c.type==='toggle'){
      h+='<div class="ctl'+(ch?' changed':'')+'"><div class="toggle"><input type="checkbox" id="c_'+c.id+'"'+(v?' checked':'')+'><label for="c_'+c.id+'">'+esc(c.label)+'</label></div><div class="sub"><span>Valeur du modèle : '+(c.def?'oui':'non')+'</span></div></div>';
    } else {
      h+='<div class="ctl'+(ch?' changed':'')+(c.hyp?' hyp':'')+'"><div class="row"><label for="c_'+c.id+'">'+esc(c.label)+'</label><span class="val" id="v_'+c.id+'">'+fmt(v,c.dig||0)+(c.unit?' '+esc(c.unit):'')+'</span></div>'+
        '<input type="range" id="c_'+c.id+'" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'">'+
        '<div class="sub"><span>Valeur du modèle : '+fmt(c.def,c.dig||0)+(c.unit?' '+esc(c.unit):'')+'</span><button class="link" data-rs="'+c.id+'"'+(ch?'':' hidden')+'>rétablir</button></div>'+(c.note?'<p class="note">'+esc(c.note)+'</p>':'')+'</div>';
    }
  }
  p.innerHTML=h;
  p.querySelectorAll('input[type=range]').forEach(el=>{
    const c=CTL[el.id.slice(2)]; el.value=S.vals[c.id];
    el.addEventListener('input',()=>onCtl(c,parseFloat(el.value),p));
  });
  p.querySelectorAll('input[type=checkbox]').forEach(el=>{
    const c=CTL[el.id.slice(2)]; el.addEventListener('change',()=>onCtl(c,el.checked?1:0,p));
  });
  p.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{ const c=CTL[b.dataset.rs]; S.vals[c.id]=c.def; S.dirty=true; render(); setBar(); });
  p.querySelectorAll('[data-pre]').forEach(b=>b.onclick=()=>{
    const set=PRESETS[tab][+b.dataset.pre].set; for(const k in set) S.vals[k]=set[k]; S.dirty=true; render(); compute();
  });
  return p;
}
function onCtl(c,v,p){
  S.vals[c.id]=v; S.dirty=true;
  const ctl=$('#c_'+c.id,p).closest('.ctl'); const ch=isChanged(c,v);
  ctl.classList.toggle('changed',ch);
  const ve=$('#v_'+c.id,p); if(ve) ve.textContent=fmt(v,c.dig||0)+(c.unit?' '+c.unit:'');
  const rs=ctl.querySelector('[data-rs]'); if(rs) rs.hidden=!ch;
  setBar();
}

// ---------- vues
const view=()=>$('#view');
function head(t,sub){ return '<h2>'+esc(t)+'</h2><p class="lead">'+sub+'</p>'; }
function legendHtml(){
  return '<div class="legend">'+scenarios().map(s=>'<span><i class="'+(s.dash?'dash':'')+'" style="border-color:'+s.col+'"></i>'+esc(s.name)+'</span>').join('')+'</div>';
}
function themeView(tab,title,sub,kpis,charts,extra,note){
  const v=view(); v.innerHTML=head(title,sub);
  const lay=document.createElement('div'); lay.className='layout'; v.appendChild(lay);
  lay.appendChild(controlsPanel(tab));
  const right=document.createElement('div'); lay.appendChild(right);
  if(extra) right.appendChild(extra());
  right.appendChild(kpiTable(kpis,note));
  const lg=document.createElement('div'); lg.innerHTML=legendHtml(); right.appendChild(lg.firstChild);
  return {right};
}
const VIEWS={};
VIEWS.accueil=function(){
  const v=view();
  const ex=[['dsp','Les délégations de service public','Tarifs résidents, subvention au fret, année d’application des mesures aériennes et maritimes. Résultats : passagers, coût annuel, valeur actuelle nette.'],
            ['energie','L’énergie','Prix du pétrole, baisse du thermique de base. Résultats : demande, mix de production, coût du kWh, dépense d’électricité.'],
            ['programmes','Les programmes et aides','Programme exceptionnel, aides par branche, impôts, taxe de séjour, financement par la Collectivité de Corse.'],
            ['carburants','Les carburants','TVA, accise, remboursement aux transporteurs. Résultats : prix à la pompe, consommation, gain des ménages.'],
            ['comparaisons','Les comparaisons','PIB, PIB par tête et déficit extérieur pour la référence et trois scénarios gardés, puis un graphique par thème.'],
            ['fourchettes','Les fourchettes de prévision','Ce que deviennent la population, le PIB et le déficit quand la migration, les transferts ou la croissance européenne s’écartent de l’hypothèse centrale.']];
  v.innerHTML=head('Un simulateur du modèle, pas un résumé du modèle','Chaque calcul relance les équations du modèle CORSICASIM (version 177) dans votre navigateur, de 2025 à 2045. Réglez des leviers dans un onglet, cliquez sur Calculer, puis gardez le scénario pour le comparer aux autres.')+
   '<div class="cards">'+ex.map(e=>'<a class="card" href="#'+e[0]+'"><h3>'+e[1]+'</h3><p>'+e[2]+'</p></a>').join('')+'</div>'+
   '<div class="panel"><h3>Ce qu’il faut savoir avant de lire les chiffres</h3><ul class="limits">'+
   '<li>La référence est le scénario de croissance endogène du modèle, tous leviers à leur valeur du modèle. Un scénario est lu par son écart à cette référence.</li>'+
   '<li>Le modèle a été porté en JavaScript. Les résultats affichés ont été comparés à ceux de l’évaluateur Python qui a servi à le mettre au point, pour la référence et pour un scénario combinant plusieurs leviers : l’écart relatif maximal est de l’ordre de 10<sup>-13</sup>. Ils n’ont pas été comparés à une exécution dans Stella.</li>'+
   '<li>La référence retient un solde migratoire de 4 000 personnes par an, réglable dans l’onglet Fourchettes de prévision. Elle diffère donc de la version 179 du modèle Stella, où il part de 4 583 et augmente avec la construction de logements.</li>'+
   '<li>Seuls les leviers utiles à ces thèmes sont proposés. Les autres paramètres restent à la valeur du modèle.</li>'+
   '<li>Le PIB des graphiques est la valeur ajoutée brute totale, comme dans les pages de comparaison du modèle. Le PIB par tête est celui du modèle : valeur ajoutée hors taxes divisée par la population. Les deux niveaux ne sont donc pas comparables entre eux.</li>'+
   '<li>Le déficit extérieur est l’opposé du solde de la balance des biens et services, vis-à-vis du reste du monde.</li>'+
   '<li>Les valeurs annuelles sont celles du 1<sup>er</sup> janvier. Les montants sont en euros constants de 2025.</li>'+
   '<li>Les leviers marqués « hypothèse » reposent sur une valeur non sourcée dans le modèle. Les exemples de réglages ne sont pas des préconisations.</li></ul></div>';
};
VIEWS.dsp=function(){
  const {right}=themeView('dsp','Les délégations de service public','Une délégation de service public confie à un opérateur la desserte aérienne ou maritime de la Corse, avec une compensation publique. Les mesures de la nouvelle délégation s’appliquent à partir de l’année choisie.',
    ['pax_air','pax_mer','cout_air','cout_mer','mob','van_air','van_mer','rat_air','rat_mer'],null,null,
    'Valeur actuelle nette : surplus des usagers et des acteurs moins coût de la compensation et coût des fonds publics, actualisés, effets propagés jusqu’en 2045. Pour la valeur actuelle nette, les valeurs de 2035 et 2045 sont cumulées depuis le début de la délégation. Le ratio avantages/coût compare les avantages chiffrés pour la Corse au coût engagé.');
  chartsGrid(right,['pax_air','pax_mer','cout_air','cout_mer','van_air','van_mer']);
};
VIEWS.energie=function(){
  const {right}=themeView('energie','L’énergie','Le prix du pétrole agit sur le coût de l’électricité thermique, sur le gazole et sur le transport. Le scénario B réduit la production thermique de base au profit des importations.',
    ['petrole','dem','kwh','edf','per'],null,null,
    'Le prix du pétrole retenu est le plus élevé entre la trajectoire de base du modèle et le plancher choisi.');
  const g=document.createElement('div'); g.className='charts'; right.appendChild(g);
  addChart(g,lineSpec('petrole')); addChart(g,lineSpec('kwh')); addChart(g,lineSpec('edf')); addChart(g,lineSpec('dem'));
  const mix=[['m_hyd','--m1'],['m_np','--m3'],['m_int','--m2'],['m_bio','--m4'],['m_fos','--m5'],['m_pte','--m6']];
  const box=addChart(g,()=>{ const s=scenarios(); const last=s[s.length-1];
    return {title:'Mix de production, '+(last.name==='Référence (valeurs du modèle)'?'référence':last.name.toLowerCase()),unit:'GWh',dig:0,stacked:true,series:mix.map(([id,c])=>({name:CFG.out[id].l,col:'var('+c+')',v:last.res[id]}))};});
  box.box.style.gridColumn='1 / -1';
};
VIEWS.programmes=function(){
  const {right}=themeView('prog','Les programmes et aides','Un programme exceptionnel et des aides par branche financent de l’investissement. La Collectivité de Corse peut en payer une part, par emprunt ou sur son épargne.',
    ['pib','inv','bfe','cdc_enc','cdc_tot','cdc_epn','cdc_prel','cdc_part','cdc_cap'],null,null,
    'Le besoin de financement externe est l’épargne venue de l’extérieur. Le modèle boucle son financement : l’écart de financement doit rester nul (voir ci-dessous).');
  chartsGrid(right,['pib','inv','bfe']);
  const fh=document.createElement('h3'); fh.textContent='Situation financière de la Collectivité de Corse'; fh.style.marginTop='24px'; right.appendChild(fh);
  const fp=document.createElement('p'); fp.className='check'; fp.textContent='Dette au 1er janvier 2026 : 1 169 M€, dont 68 M€ de capital sont remboursés par an (durée résiduelle moyenne 17,2 ans ; extinction supposée exponentielle) ; ses intérêts sont au taux moyen passé de 2,68 %. Les emprunts ordinaires (109 M€ par an inscrits en 2026, maintenus constants : hypothèse de projection) la renouvellent et portent le taux des nouveaux emprunts, réglé plus haut (2,83 % par défaut). L’épargne nette est l’épargne brute de 2025, ajustée à la population, diminuée du capital remboursé : l’épargne brute est déjà nette des intérêts. Les dépenses nouvelles sont celles des aides et du programme réglés plus haut : sans programme ni aide, elles sont nulles, comme la part de l’épargne absorbée.'; right.appendChild(fp);
  const fg=document.createElement('div'); fg.className='charts'; right.appendChild(fg);
  const dep=[['cdc_d1','--m1'],['cdc_d2','--m2'],['cdc_d3','--m5']];
  addChart(fg,()=>{ const s=scenarios(); const last=s[s.length-1];
    return {title:'Dépenses nouvelles de la Collectivité, '+(last.name.startsWith('Référence')?'référence':last.name.toLowerCase()),unit:'M€ par an',dig:1,stacked:true,series:dep.map(([id,c])=>({name:CFG.out[id].l,col:'var('+c+')',v:last.res[id]}))}; });
  const enc=[['cdc_e0','--m1'],['cdc_e1','--m2'],['cdc_e2','--m5']];
  addChart(fg,()=>{ const s=scenarios(); const last=s[s.length-1];
    return {title:'Encours de la dette, '+(last.name.startsWith('Référence')?'référence':last.name.toLowerCase()),unit:'M€',dig:0,stacked:true,series:enc.map(([id,c])=>({name:CFG.out[id].l,col:'var('+c+')',v:last.res[id]}))}; });
  addChart(fg,lineSpec('cdc_tot')); addChart(fg,lineSpec('cdc_part')); addChart(fg,lineSpec('cdc_cap'));
  const mx=Math.max(...scenarios().map(s=>Math.max(...s.res.ecart.map(Math.abs))));
  const p=document.createElement('p'); p.className='check'; p.innerHTML='Contrôle du modèle : écart de financement maximal sur 2025-2045, tous scénarios affichés : <b>'+fmt(mx,3)+' M€</b>.'; right.appendChild(p);
};
VIEWS.carburants=function(){
  const {right}=themeView('carb','Les carburants','Le prix du gazole à la pompe en Corse dépend du pétrole, de la TVA et de l’accise. La réforme fiscale aligne la TVA sur le continent à partir de la fin du taux réduit, avec une réduction d’accise.',
    ['pompe','prof','conso','evite','gain','camions'],null,
    ()=>{ const d=document.createElement('div'); d.className='panel'; d.style.marginBottom='16px';
      d.innerHTML='<h3>Prix du pétrole</h3><p class="check">Plancher réglé dans l’onglet Énergie : <b>'+fmt(S.vals.petrole,0)+' $ le baril</b> (valeur du modèle : 50 $, sans effet tant qu’il est sous la trajectoire de base). <a href="#energie">Modifier</a></p>'; return d; },
    'Le gain des ménages est égal à la perte de recettes de l’État sur les carburants. La consommation est exprimée en tonnes de gazole et de super après électrification des véhicules.');
  chartsGrid(right,['pompe','prof','conso','gain']);
};
// ---------- comparaisons
const THEMES=[
  {t:'Transport',opts:['pax_air','pax_mer','cout_air','cout_mer','van_air','van_mer','mob'],def:'pax_air'},
  {t:'Énergie',opts:['dem','kwh','edf','per','petrole'],def:'edf'},
  {t:'Programmes et aides',opts:['inv','bfe','cdc_tot','cdc_part','cdc_cap','cdc_prel','pop'],def:'inv'},
  {t:'Carburants',opts:['pompe','prof','conso','gain','camions'],def:'pompe'}
];
VIEWS.comparaisons=function(){
  const v=view();
  v.innerHTML=head('Comparaisons','La référence et jusqu’à trois scénarios gardés, sur les grands agrégats puis par thème. Réglez un scénario dans un autre onglet, calculez, puis gardez-le.');
  const top=document.createElement('div'); top.className='panel'; top.style.margin='14px 0';
  let h='<h3>Scénarios</h3><div class="keptlist">';
  h+='<div class="kept"><div><b>Référence</b><small>Valeurs du modèle, aucun levier modifié</small></div></div>';
  for(const k of S.kept) h+='<div class="kept"><div><span class="chip"><i style="background:var(--c-k'+k.slot+')"></i>'+esc(k.name)+'</span><small>'+esc(describe(k.vals))+'</small></div><div><button data-load="'+k.slot+'">Charger les leviers</button> <button data-del="'+k.slot+'">Supprimer</button></div></div>';
  if(!S.kept.length) h+='<p class="check">Aucun scénario gardé. Dans un onglet thématique, modifiez des leviers, cliquez sur Calculer puis sur « Garder ce scénario ».</p>';
  h+='</div>'; top.innerHTML=h; v.appendChild(top);
  top.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{ S.kept=S.kept.filter(k=>k.slot!==+b.dataset.del); setBar(); render(); save(); });
  top.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>{ const k=S.kept.find(k=>k.slot===+b.dataset.load); S.vals=Object.assign({},k.vals); S.dirty=true; setBar(); location.hash='#dsp'; });
  const lg=document.createElement('div'); lg.innerHTML=legendHtml(); v.appendChild(lg.firstChild);
  const g=document.createElement('div'); g.className='charts'; v.appendChild(g);
  addChart(g,lineSpec('pib','PIB (valeur ajoutée brute totale)'));
  addChart(g,lineSpec('pibt','PIB par tête'));
  addChart(g,lineSpec('def','Déficit extérieur des biens et services'));
  const h2=document.createElement('h2'); h2.textContent='Par thème'; h2.style.marginTop='24px'; v.appendChild(h2);
  const g2=document.createElement('div'); g2.className='charts two'; v.appendChild(g2);
  for(const th of THEMES){
    const sel=S.cmpSel[th.t]||th.def;
    const c=addChart(g2,()=>{ const id=S.cmpSel[th.t]||th.def; const o=CFG.out[id]; return {title:th.t+' : '+o.l,unit:o.u,dig:o.dig,series:scenarios().map(s=>({name:s.name,col:s.col,dash:s.dash,v:s.res[id]}))}; });
    const s=document.createElement('select'); s.setAttribute('aria-label','Indicateur du thème '+th.t);
    s.innerHTML=th.opts.map(id=>'<option value="'+id+'"'+(id===sel?' selected':'')+'>'+esc(CFG.out[id].l)+'</option>').join('');
    s.onchange=()=>{ S.cmpSel[th.t]=s.value; c.fn(); const t=$('h3 span',c.box); t.textContent=th.t+' : '+CFG.out[s.value].l; $('h3 small',c.box).textContent=CFG.out[s.value].u; };
    c.box.insertBefore(s,$('.plot',c.box));
  }
  // tableau des écarts
  const sc=scenarios(); const panel=document.createElement('div'); panel.className='panel scroll'; panel.style.marginTop='16px';
  const ids=['pib','pibt','def','pop','inv','pax_air','pax_mer','pompe','edf'];
  const i35=YEARS.indexOf(2035), i45=YEARS.indexOf(2045);
  let t='<h3>Écart à la référence</h3><table class="kpi"><thead><tr><th>Indicateur</th>'+sc.slice(1).map(s=>'<th>'+esc(s.name)+' 2035</th><th>'+esc(s.name)+' 2045</th>').join('')+'<th>Référence 2045</th></tr></thead><tbody>';
  for(const id of ids){ const o=CFG.out[id]; t+='<tr><td>'+esc(o.l)+' <span class="u">'+esc(o.u)+'</span></td>'+sc.slice(1).map(s=>'<td class="d">'+sgn(s.res[id][i35]-S.ref[id][i35],o.dig)+'</td><td class="d">'+sgn(s.res[id][i45]-S.ref[id][i45],o.dig)+'</td>').join('')+'<td>'+fmt(S.ref[id][i45],o.dig)+'</td></tr>'; }
  t+='</tbody></table>'; if(sc.length<2) t+='<p class="check">Le tableau se remplit dès qu’un scénario est calculé.</p>';
  panel.innerHTML=t; v.appendChild(panel);
};
// ---------- fourchettes de prévision : chaque hypothèse est portée à ses deux bornes, puis les écarts sont additionnés
const HYP=['migr','deriv','ue'];
const HN={migr:'Solde migratoire annuel',deriv:'Hausse réelle des transferts',ue:'Croissance européenne'};
const BIDS=['pop','pib','pibt','def'];
const bandKey=()=>JSON.stringify([S.vals,S.rng]);
function growth(a){ return 100*(Math.pow(a[NY-1]/a[0],1/(NY-1))-1); }
function computeBand(){
  if(S.bandBusy||S.busy||!S.ref) return;
  const key=bandKey(), vals=Object.assign({},S.vals), todo=[['c',0,vals]];
  for(const h of HYP) for(const j of [0,1]) todo.push([h,j,Object.assign({},vals,{[h]:S.rng[h][j]})]);
  const got={}; S.bandBusy=1; S.busy=true; let n=0; const bg=$('#bgo'); if(bg) bg.disabled=true; const total=todo.length; setBar(); note();
  function note(){ const e=$('#bandst'); if(e) e.textContent='Calcul '+Math.min(n+1,total)+' sur '+total+'…'; }
  function end(){ S.bandBusy=0; S.busy=false; setBar(); if(S.tab==='fourchettes') render(); }
  (function next(){
    const t=todo.shift();
    if(!t){
      const c=got.c[0], res={}, parts={};
      for(const id of BIDS){
        const lo=c[id].slice(), hi=c[id].slice();
        for(const h of HYP) for(let i=0;i<NY;i++){ const e=got[h].map(r=>r[id][i]-c[id][i]); lo[i]+=Math.min(0,e[0],e[1]); hi[i]+=Math.max(0,e[0],e[1]); }
        res[id]={c:c[id],lo,hi};
      }
      for(const h of HYP) parts[h]=got[h].map(r=>{ const o={}; for(const id of BIDS) o[id]=r[id][NY-1]-c[id][NY-1]; o.g=growth(r.pib)-growth(c.pib); return o; });
      const g={c:growth(c.pib),lo:growth(c.pib),hi:growth(c.pib)};
      for(const h of HYP){ const e=parts[h].map(o=>o.g); g.lo+=Math.min(0,...e); g.hi+=Math.max(0,...e); }
      S.band={key,res,parts,g,rng:JSON.parse(JSON.stringify(S.rng))}; end(); return;
    }
    later(()=>{ try{ (got[t[0]]=got[t[0]]||[])[t[1]]=runScenario(t[2]); n++; note(); next(); }catch(e){ console.error(e); S.err=String(e); end(); } });
  })();
}
VIEWS.fourchettes=function(){
  const v=view(); v.innerHTML=head('Fourchettes de prévision','La courbe est l’hypothèse centrale. La bande réunit les écarts les plus défavorables et les plus favorables de trois hypothèses incertaines, additionnés.');
  const lay=document.createElement('div'); lay.className='layout'; v.appendChild(lay);
  const left=controlsPanel('hypo'); lay.appendChild(left);
  const d=document.createElement('div');
  d.innerHTML='<div class="grp">Bornes de la fourchette</div><div class="rng"><span></span><span class="h">Basse</span><span class="h">Haute</span>'+HYP.map(h=>[0,1].map(j=>(j?'':'<span>'+HN[h]+' <span class="check">'+CTL[h].unit+'</span></span>')+'<input type="number" aria-label="'+HN[h]+', borne '+(j?'haute':'basse')+'" data-h="'+h+'" data-j="'+j+'" step="'+CTL[h].step+'" value="'+S.rng[h][j]+'">').join('')).join('')+'</div>'+
   '<p class="check">Migration : 2 500 et 5 400 par an redonnent à peu près les projections basse et haute de l’Insee pour 2045 (372 000 et 430 000 habitants). Les bornes des deux autres lignes sont des hypothèses de travail.</p><button class="primary" id="bgo"'+(S.busy?' disabled':'')+'>Calculer les fourchettes</button> <span class="check" id="bandst" role="status"></span>';
  left.appendChild(d);
  d.querySelectorAll('input').forEach(e=>e.onchange=()=>{ const x=parseFloat(e.value); if(isFinite(x)){ S.rng[e.dataset.h][+e.dataset.j]=x; stale(); } });
  $('#bgo',d).onclick=computeBand;
  function stale(){ if(S.band&&S.band.key!==bandKey()&&!S.bandBusy) $('#bandst',d).textContent='Réglages modifiés : à recalculer'; }
  const right=document.createElement('div'); lay.appendChild(right);
  const b=S.band;
  if(!b){ right.innerHTML='<div class="panel"><p class="check">Calcul des fourchettes en cours : sept passages du modèle, quelques secondes.</p></div>'; if(!S.bandBusy&&!S.err) later(computeBand); return; }
  stale();
  const cell=(r,i,o)=>'<td>'+fmt(r.lo[i],o.dig)+'</td><td><b>'+fmt(r.c[i],o.dig)+'</b></td><td>'+fmt(r.hi[i],o.dig)+'</td>';
  let h='<div class="panel scroll"><h3>Fourchettes à 2035 et 2045</h3><table class="kpi"><thead><tr><th>Indicateur</th><th>2035 bas</th><th>Central</th><th>Haut</th><th>2045 bas</th><th>Central</th><th>Haut</th></tr></thead><tbody>';
  for(const id of BIDS){ const o=CFG.out[id]; h+='<tr><td>'+esc(o.l)+' <span class="u">'+esc(o.u)+'</span></td>'+cell(b.res[id],YEARS.indexOf(2035),o)+cell(b.res[id],NY-1,o)+'</tr>'; }
  h+='<tr><td>Croissance moyenne du PIB, 2025-2045 <span class="u">% par an</span></td><td colspan="3"></td><td>'+fmt(b.g.lo,2)+'</td><td><b>'+fmt(b.g.c,2)+'</b></td><td>'+fmt(b.g.hi,2)+'</td></tr></tbody></table>'+
   '<p class="check">Ce n’est pas un intervalle de confiance : aucune probabilité n’est attachée aux bornes. « Bas » et « haut » se lisent ligne par ligne : la migration qui donne le PIB le plus haut donne aussi le PIB par tête le plus bas.</p></div>';
  right.innerHTML=h+'<div class="legend" style="margin-top:14px"><span><i style="border-color:var(--c-cur)"></i>Hypothèse centrale</span><span><b class="band-key"></b>Fourchette</span></div>';
  const g=document.createElement('div'); g.className='charts'; right.appendChild(g);
  for(const id of BIDS){ const o=CFG.out[id]; addChart(g,()=>({title:o.l,unit:o.u,dig:o.dig,band:b.res[id],series:[{name:'Central',col:'var(--c-cur)',v:b.res[id].c}]})); }
  let t='<h3>Ce qui fait la fourchette : écart au central en 2045</h3><table class="kpi"><thead><tr><th>Hypothèse</th><th>Borne</th><th>Population (milliers)</th><th>PIB (Md€)</th><th>PIB par tête (€)</th><th>Déficit (Md€)</th><th>Croissance (points)</th></tr></thead><tbody>';
  for(const q of HYP) for(const j of [0,1]){ const p=b.parts[q][j]; t+='<tr><td>'+(j?'':HN[q])+'</td><td>'+fmt(b.rng[q][j],CTL[q].dig||0)+'</td><td class="d">'+sgn(p.pop,1)+'</td><td class="d">'+sgn(p.pib,2)+'</td><td class="d">'+sgn(p.pibt,0)+'</td><td class="d">'+sgn(p.def,2)+'</td><td class="d">'+sgn(p.g,2)+'</td></tr>'; }
  const pn=document.createElement('div'); pn.className='panel scroll'; pn.style.marginTop='16px'; pn.innerHTML=t+'</tbody></table><p class="check">L’addition des écarts s’écarte de moins de 1 % d’un calcul où les trois hypothèses varient ensemble (contrôle fait aux bornes par défaut, en 2045).</p>'; right.appendChild(pn);
};
function render(){
  redraw.length=0;
  const nav=$('#tabs'); nav.innerHTML=TABS.map(t=>'<a href="#'+t.id+'"'+(t.id===S.tab?' aria-current="page"':'')+'>'+t.l+'</a>').join('');
  if(!S.ref){ view().innerHTML='<div class="boot">Calcul de la référence du modèle (une à deux secondes)…</div>'; return; }
  (VIEWS[S.tab]||VIEWS.accueil)();
  requestAnimationFrame(()=>redraw.forEach(f=>f()));
}
let rz; window.addEventListener('resize',()=>{ clearTimeout(rz); rz=setTimeout(()=>redraw.forEach(f=>f()),120); });
function route(){ const h=(location.hash||'#accueil').slice(1); S.tab=TABS.some(t=>t.id===h)?h:'accueil'; render(); window.scrollTo(0,0); }
window.addEventListener('hashchange',route);

// ---------- persistance légère (rechargement de la page par l’hébergeur)
function save(){ try{ window.claude&&window.claude.hot&&window.claude.hot.snapshot(()=>({vals:S.vals,kept:S.kept.map(k=>({slot:k.slot,vals:k.vals}))})); }catch(e){} }
function start(d){
  d=d||{};
  if(d.vals) for(const id in d.vals) if(CTL[id]) S.vals[id]=d.vals[id];
  setBar(); route();
  later(()=>{
    S.ref=runScenario(Object.fromEntries(CFG.controls.map(c=>[c.id,c.def]))); S.err=null; S.ms=null;
    S.cur=null; S.curVals=null; S.dirty=nChanged()>0; setBar(); render();
    const todo=(d.kept||[]).slice();
    (function next(){ const k=todo.shift(); if(!k){ save(); return; }
      later(()=>{ const vals=Object.assign(Object.fromEntries(CFG.controls.map(c=>[c.id,c.def])),k.vals); S.kept.push({slot:k.slot,name:'Scénario '+k.slot,vals,res:runScenario(vals)}); setBar(); if(S.tab==='comparaisons') render(); next(); }); })();
  });
}
window.addEventListener('DOMContentLoaded',()=>{
  const h=window.claude&&window.claude.hot;
  if(h&&h.ready) h.ready(start); else start({});
});
})();
