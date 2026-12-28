// Application générique de simulateur : onglets, curseurs, graphiques (référence en pointillé), repères chiffrés.
// Configuration : CFG (config.js) ; modèle : MODEL (model_data.js) ; calcul : runModel (runtime.js).
(function(){
'use strict';
const $=(s,r)=>(r||document).querySelector(s);
const NF={};
function fmt(x,d){
  if(x===null||x===undefined||!isFinite(x)) return '–';
  d=d||0; const k='d'+d; NF[k]=NF[k]||new Intl.NumberFormat('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:true});
  return NF[k].format(Math.abs(x)<Math.pow(10,-d)/2?0:x);
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PAL=['#0072B2','#D55E00','#009E73','#CC79A7','#E69F00','#56B4E9','#6b7885','#8c564b'];
const TABS=[{id:'accueil',label:'Accueil'}].concat(CFG.tabs.map(t=>({id:t.id,label:t.label})));
const CTL={}; CFG.controls.forEach(c=>CTL[c.id]=c);
const KEYS=Array.from(new Set([].concat(
  CFG.tabs.flatMap(t=>(t.charts||[]).flatMap(g=>g.series.map(s=>s.k))),
  (CFG.events||[]).map(e=>e.k),
  CFG.tabs.flatMap(t=>(t.tables||[]).flatMap(b=>b.cols.map(c=>c.k))))));
const S={vals:{},tab:'accueil',ref:null,cur:null,busy:false,dirty:false,ms:0,err:null};
function resetVals(){ CFG.controls.forEach(c=>S.vals[c.id]=c.def); }
resetVals();
const isChanged=(c,v)=>Math.abs(v-c.def)>1e-9;
const nChanged=()=>CFG.controls.filter(c=>isChanged(c,S.vals[c.id])).length;

function runScenario(vals){
  const ov={};
  for(const c of CFG.controls){ const v=vals[c.id]; if(!isChanged(c,v)) continue;
    if(c.gf) ov[c.key+'#gf']=c.gf.y.map((y,i)=>c.gf.x[i]>=c.gf.from?v*(c.mul||1):y); else ov[c.key]=v*(c.mul||1); }
  const r=runModel(MODEL,{record:KEYS,overrides:ov});
  const out={t:r.times};
  const DV=CFG.div||{};
  for(const k of KEYS){ const dv=DV[k]||1; out[k]=r.rec[k].map(a=>(typeof a==='number'?a:Array.from(a).reduce((s,x)=>s+x,0))/dv); }
  return out;
}
function diverges(o){ for(const k of KEYS){ for(const x of o[k]){ if(!isFinite(x)||Math.abs(x)>(CFG.maxabs||1e9)) return true; } } return false; }
const later=fn=>requestAnimationFrame(()=>setTimeout(fn,20));
let timer=null;
function compute(){
  if(S.busy) return; S.busy=true; setBar();
  later(()=>{
    const t=performance.now();
    try{
      if(!S.ref) S.ref=runScenario(Object.fromEntries(CFG.controls.map(c=>[c.id,c.def])));
      const nx=nChanged()?runScenario(Object.assign({},S.vals)):S.ref; S.dirty=false;
      if(nx!==S.ref&&diverges(nx)){ S.err='ce réglage fait diverger le calcul du modèle (valeurs aberrantes) ; les derniers résultats valides restent affichés'; }
      else { S.cur=nx; S.err=null; }
    }catch(e){ console.error(e); S.err=String(e); }
    S.ms=Math.round(performance.now()-t); S.busy=false; setBar(); refresh();
  });
}
function schedule(){
  S.dirty=true; setBar();
  if(CFG.auto!==false){ clearTimeout(timer); timer=setTimeout(compute,CFG.delay||160); }
}
function setBar(){
  const b=$('#bar'); if(!b) return;
  const n=nChanged();
  b.innerHTML='<button class="primary" id="run"'+(S.busy?' disabled':'')+'>'+(S.busy?'Calcul…':'Calculer')+'</button>'+
    '<span class="status'+(S.dirty?' dirty':'')+'">'+(S.err?'Erreur : '+esc(S.err):S.busy?'Simulation en cours':S.dirty?'Leviers modifiés : calculer':n?n+' levier'+(n>1?'s':'')+' modifié'+(n>1?'s':'')+' · '+S.ms+' ms':'Scénario de référence · '+S.ms+' ms')+'</span>'+
    '<span class="spacer"></span><button id="reset"'+(n?'':' disabled')+'>Revenir à la référence</button>';
  $('#run').onclick=()=>{ clearTimeout(timer); compute(); };
  $('#reset').onclick=()=>{ resetVals(); S.dirty=false; render(true); compute(); };
}

// ---------- graphiques
function niceTicks(lo,hi,n){
  if(lo===hi){ const d=Math.abs(lo)||1; lo-=d*.05; hi+=d*.05; }
  const raw=(hi-lo)/n, p=Math.pow(10,Math.floor(Math.log10(raw))), f=raw/p;
  const st=(f<1.5?1:f<3?2:f<7?5:10)*p;
  const a=Math.floor(lo/st+1e-9)*st, b=Math.ceil(hi/st-1e-9)*st, t=[];
  for(let v=a;v<=b+st/2;v+=st) t.push(Math.round(v/st)*st);
  return t;
}
const redraw=[];
function chart(parent,g){
  const box=document.createElement('div'); box.className='chart';
  box.innerHTML='<h3><span>'+esc(g.title)+'</span><small>'+esc(g.unit||'')+'</small></h3><div class="plot"></div><div class="tip"></div><div class="legend"></div>';
  parent.appendChild(box);
  const draw=()=>drawLines(box,g);
  redraw.push(draw);
}
function compact(v,d){ const a=Math.abs(v); if(a>=1e9) return fmt(v/1e9,a>=1e10?0:1)+' Md'; if(a>=1e6) return fmt(v/1e6,a>=1e7?0:1)+' M'; if(a>=1e4) return fmt(v/1e3,0)+' k'; return fmt(v,d); }
function drawLines(box,g){
  const plot=$('.plot',box), tip=$('.tip',box);
  const cur=S.cur, ref=S.ref; if(!cur) return;
  const t=cur.t, N=t.length, show=S.cur!==S.ref;
  const W=Math.max(300,box.clientWidth||360)-28, H=Math.round(Math.min(270,W*0.6)), m={l:54,r:12,t:10,b:24};
  const ser=g.series.map((s,i)=>({name:s.name,col:s.col||PAL[i%PAL.length],v:cur[s.k],r:ref[s.k]}));
  let lo=g.min!==undefined?g.min:Infinity, hi=g.max!==undefined?g.max:-Infinity;
  for(const q of ser){ for(const x of q.v){ if(isFinite(x)){ if(g.min===undefined&&x<lo)lo=x; if(g.max===undefined&&x>hi)hi=x; } }
    if(show) for(const x of q.r){ if(isFinite(x)){ if(g.min===undefined&&x<lo)lo=x; if(g.max===undefined&&x>hi)hi=x; } } }
  if(!isFinite(lo)){lo=0;hi=1;}
  if(g.zero!==false&&lo>0&&lo<hi*0.6) lo=0;
  const tk=niceTicks(lo,hi,5), y0=tk[0], y1=tk[tk.length-1];
  const t0=t[0], t1=t[N-1];
  const X=x=>m.l+(W-m.l-m.r)*(x-t0)/((t1-t0)||1), Y=v=>m.t+(H-m.t-m.b)*(1-(v-y0)/((y1-y0)||1));
  const dig=g.dig||0, stp=tk.length>1?tk[1]-tk[0]:1, tdig=Math.min(Math.max(dig,0),Math.max(0,-Math.floor(Math.log10(stp)+1e-9)));
  const xt=niceTicks(t0,t1,6).filter(v=>v>=t0-1e-9&&v<=t1+1e-9);
  let o='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(g.title)+'">';
  o+='<g class="grid">'+tk.map(v=>'<line x1="'+m.l+'" x2="'+(W-m.r)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/>').join('')+'</g>';
  o+='<g class="axis">'+tk.map(v=>'<text x="'+(m.l-6)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+(CFG.si?compact(v,tdig):fmt(v,tdig))+'</text>').join('')+
     xt.map(v=>'<text x="'+X(v)+'" y="'+(H-6)+'" text-anchor="middle">'+fmt(v,0).replace(/\s/g,'')+'</text>').join('')+'</g>';
  const stride=Math.max(1,Math.floor(N/420));
  const pts=(arr)=>{ let d=''; let pen=false; for(let i=0;i<N;i+=(i+stride>=N&&i<N-1?N-1-i:stride)){ const x=arr[i]; if(!isFinite(x)){pen=false;continue;} d+=(pen?'L':'M')+X(t[i]).toFixed(1)+','+Y(x).toFixed(1); pen=true; } return d; };
  if(show) ser.forEach(q=>{ o+='<path d="'+pts(q.r)+'" fill="none" style="stroke:'+q.col+';stroke-width:1.6;stroke-dasharray:4 4;opacity:.55"/>'; });
  ser.forEach(q=>{ o+='<path d="'+pts(q.v)+'" fill="none" style="stroke:'+q.col+';stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round"/>'; });
  o+='<line id="cx" x1="0" x2="0" y1="'+m.t+'" y2="'+(H-m.b)+'" style="stroke:var(--muted);stroke-width:1;visibility:hidden"/>';
  o+='<rect x="'+m.l+'" y="'+m.t+'" width="'+(W-m.l-m.r)+'" height="'+(H-m.t-m.b)+'" fill="transparent" id="hit"/></svg>';
  plot.innerHTML=o;
  $('.legend',box).innerHTML=ser.map(q=>'<span><i style="border-color:'+q.col+'"></i>'+esc(q.name)+'</span>').join('')+(show?'<span class="check">pointillé : référence</span>':'');
  const svg=$('svg',plot), cx=$('#cx',plot), hit=$('#hit',plot);
  function move(ev){
    const r=svg.getBoundingClientRect(), px=(ev.clientX-r.left)*(W/r.width);
    const tt=t0+(px-m.l)/(W-m.l-m.r)*(t1-t0); let i=Math.round((tt-t0)/((t1-t0)/(N-1))); i=Math.max(0,Math.min(N-1,i));
    cx.setAttribute('x1',X(t[i])); cx.setAttribute('x2',X(t[i])); cx.style.visibility='visible';
    tip.innerHTML='<b>'+fmt(t[i],t[i]%1?2:0).replace(/\s/g,'')+'</b>'+ser.map(q=>'<div><span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:'+q.col+';margin-right:6px"></i>'+esc(q.name)+'</span><span>'+fmt(q.v[i],dig)+(show?' <small style="color:var(--muted)">('+fmt(q.r[i],dig)+')</small>':'')+'</span></div>').join('');
    tip.style.display='block';
    const bx=box.getBoundingClientRect(); let tx=ev.clientX-bx.left+14; if(tx+tip.offsetWidth>bx.width-4) tx=ev.clientX-bx.left-tip.offsetWidth-14;
    tip.style.left=Math.max(4,tx)+'px'; tip.style.top=(ev.clientY-bx.top-10)+'px';
  }
  hit.addEventListener('pointermove',move);
  hit.addEventListener('pointerleave',()=>{cx.style.visibility='hidden';tip.style.display='none';});
}
let rz; window.addEventListener('resize',()=>{ clearTimeout(rz); rz=setTimeout(()=>redraw.forEach(f=>f()),120); });

// ---------- repères chiffrés
function evalEvent(e,res){
  const a=res[e.k], t=res.t; let v=null;
  if(e.mode==='first'){ for(let i=0;i<a.length;i++) if(a[i]>e.thr){ v=t[i]; break; } }
  else if(e.mode==='max') v=Math.max.apply(null,a);
  else if(e.mode==='tmax'){ let j=0; for(let i=1;i<a.length;i++) if(a[i]>a[j]) j=i; v=t[j]; }
  else if(e.mode==='min') v=Math.min.apply(null,a);
  else v=a[a.length-1];
  return v;
}
function eventsTable(parent,list){
  if(!list.length||!S.cur) return;
  const show=S.cur!==S.ref;
  const w=document.createElement('div'); w.className='panel scroll'; w.style.marginTop='16px';
  w.innerHTML='<table class="kpi"><thead><tr><th>Repère</th><th>Référence</th>'+(show?'<th>Scénario</th>':'')+'</tr></thead><tbody>'+
    list.map(e=>{ const f=v=>v===null?(e.none||'jamais'):fmt(v,e.dig===undefined?0:e.dig).replace(/(\d)\s(\d{3})/g,'$1 $2')+(e.unit?' <span class="u">'+esc(e.unit)+'</span>':'');
      const r=evalEvent(e,S.ref), c=evalEvent(e,S.cur); const fy=v=>(e.year&&v!==null)?String(Math.round(v)):f(v);
      return '<tr><td>'+esc(e.label)+'</td><td class="d">'+fy(r)+'</td>'+(show?'<td class="d">'+fy(c)+'</td>':'')+'</tr>'; }).join('')+'</tbody></table>';
  parent.appendChild(w);
}

function tableBlock(parent,tb){
  const cur=S.cur, ref=S.ref; if(!cur) return; const show=cur!==ref, t=cur.t;
  const idx=y=>{ let j=0,b=1e9; for(let i=0;i<t.length;i++){ const e=Math.abs(t[i]-y); if(e<b){b=e;j=i;} } return j; };
  const w=document.createElement('div'); w.className='panel scroll'; w.style.marginTop='16px';
  let h=(tb.title?'<h3 style="margin:0 0 8px">'+esc(tb.title)+'</h3>':'')+'<table class="kpi"><thead><tr><th>Année</th>'+tb.cols.map(c=>'<th>'+esc(c.label)+'</th>').join('')+'</tr></thead><tbody>';
  for(const y of tb.years){ const i=idx(y); h+='<tr><td>'+y+'</td>'+tb.cols.map(c=>'<td class="d">'+fmt(cur[c.k][i],c.dig||0)+(show?'<br><small style="color:var(--muted)">('+fmt(ref[c.k][i],c.dig||0)+')</small>':'')+'</td>').join('')+'</tr>'; }
  w.innerHTML=h+'</tbody></table>'+(show?'<p class="note">Entre parenthèses : scénario de référence.</p>':'');
  parent.appendChild(w);
}

// ---------- panneau de curseurs
function controlHtml(c){
  const v=S.vals[c.id];
  if(c.type==='toggle') return '<div class="ctl'+(isChanged(c,v)?' changed':'')+'" data-id="'+c.id+'"><label class="toggle"><input type="checkbox" '+(v?'checked':'')+'><span>'+esc(c.label)+(c.note?'<span class="note" style="display:block">'+esc(c.note)+'</span>':'')+'</span></label></div>';
  return '<div class="ctl'+(isChanged(c,v)?' changed':'')+'" data-id="'+c.id+'"><div class="row"><label>'+esc(c.label)+'</label><span class="val">'+fmt(v,c.dig||0)+(c.unit?' '+esc(c.unit):'')+'</span></div>'+
    '<input type="range" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+v+'" aria-label="'+esc(c.label)+'">'+
    '<div class="sub"><span>'+fmt(c.min,c.dig||0)+'</span><span>'+(isChanged(c,v)?'<button class="link" data-reset="'+c.id+'">référence : '+fmt(c.def,c.dig||0)+'</button>':'')+'</span><span>'+fmt(c.max,c.dig||0)+'</span></div>'+(c.note?'<p class="note">'+esc(c.note)+'</p>':'')+'</div>';
}
function controlsPanel(tab){
  const p=document.createElement('aside'); p.className='panel controls';
  let h='<h3>Leviers</h3>';
  (tab.groups||[]).forEach(g=>{ h+='<div class="grp">'+esc(g.title)+'</div>'+g.ids.map(id=>controlHtml(CTL[id])).join(''); });
  p.innerHTML=h;
  p.querySelectorAll('.ctl').forEach(el=>{
    const c=CTL[el.dataset.id];
    const inp=el.querySelector('input');
    inp.addEventListener('input',()=>{
      S.vals[c.id]=c.type==='toggle'?(inp.checked?1:0):parseFloat(inp.value);
      if(c.type!=='toggle'){ el.querySelector('.val').textContent=fmt(S.vals[c.id],c.dig||0)+(c.unit?' '+c.unit:''); }
      el.classList.toggle('changed',isChanged(c,S.vals[c.id])); schedule();
    });
    const rb=el.querySelector('[data-reset]'); if(rb) rb.onclick=()=>{ S.vals[c.id]=c.def; schedule(); render(true); };
  });
  return p;
}

// ---------- vues
const view=()=>$('#view');
function homeView(){
  const h=CFG.home, v=view(); v.innerHTML='';
  let x='<h2>'+esc(h.title)+'</h2>'+(h.lead?'<p class="lead">'+h.lead+'</p>':'')+(h.paras||[]).map(p=>'<p>'+p+'</p>').join('');
  if(h.hint) x+='<p><b>À essayer.</b> '+h.hint+'</p>';
  x+='<div class="cards">'+CFG.tabs.map(t=>'<a class="card" href="#'+t.id+'"><h3>'+esc(t.label)+'</h3><p>'+esc(t.card||'')+'</p></a>').join('')+'</div>';
  if(CFG.limits&&CFG.limits.length) x+='<h3>À savoir avant de lire les résultats</h3><ul class="limits">'+CFG.limits.map(l=>'<li>'+l+'</li>').join('')+'</ul>';
  v.innerHTML=x;
  const ev=document.createElement('div'); v.appendChild(ev);
  const t=document.createElement('h3'); t.textContent='Repères de la simulation'; t.style.marginTop='18px'; ev.appendChild(t);
  eventsTable(ev,CFG.events||[]);
  if(h.source){ const s=document.createElement('p'); s.className='check'; s.style.marginTop='16px'; s.innerHTML=h.source; v.appendChild(s); }
}
function fillResults(tab,res){
  redraw.length=0; res.innerHTML='';
  if(!S.cur){ res.innerHTML='<div class="boot">Calcul…</div>'; return; }
  const wrap=document.createElement('div'); wrap.className='charts'; res.appendChild(wrap);
  (tab.charts||[]).forEach(g=>chart(wrap,g));
  redraw.forEach(f=>f());
  if(tab.events) eventsTable(res,tab.events.map(i=>CFG.events[i]));
  (tab.tables||[]).forEach(b=>tableBlock(res,b));
  if(tab.note){ const n=document.createElement('p'); n.className='check'; n.style.marginTop='14px'; n.innerHTML=tab.note; res.appendChild(n); }
}
function tabView(tab){
  const v=view(); v.innerHTML='';
  const hd=document.createElement('div'); hd.innerHTML='<h2>'+esc(tab.label)+'</h2>'+(tab.lead?'<p class="lead">'+tab.lead+'</p>':''); v.appendChild(hd);
  const lay=document.createElement('div'); lay.className=tab.groups&&tab.groups.length?'layout':''; v.appendChild(lay);
  if(tab.groups&&tab.groups.length) lay.appendChild(controlsPanel(tab));
  const res=document.createElement('div'); res.style.minWidth='0'; lay.appendChild(res); S.resEl=res; S.resTab=tab;
  fillResults(tab,res);
}
function refresh(){ if(S.tab==='accueil') render(true); else if(S.resEl) fillResults(S.resTab,S.resEl); }
let lastRender=0;
function render(keepScroll){
  redraw.length=0; S.resEl=null;
  document.querySelectorAll('#tabs a').forEach(a=>{ if(a.dataset.id===S.tab) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  const y=window.scrollY;
  if(S.tab==='accueil') homeView(); else tabView(CFG.tabs.find(t=>t.id===S.tab));
  if(keepScroll) window.scrollTo(0,y);
}
function route(){ const h=(location.hash||'#accueil').slice(1); S.tab=TABS.some(t=>t.id===h)?h:'accueil'; render(); window.scrollTo(0,0); }
window.addEventListener('hashchange',route);
$('#tabs').innerHTML=TABS.map(t=>'<a href="#'+t.id+'" data-id="'+t.id+'">'+esc(t.label)+'</a>').join('');
setBar(); route(); compute();
})();
