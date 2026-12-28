// Évaluateur CORSICASIM en JavaScript (port de stella.py) : Euler, tableaux 1-D, SMTH1/3, DERIVN, DELAY, TREND, INIT, fonctions graphiques, convoyeurs.
const G={TIME:0,DT:1/48,STARTTIME:0,STOPTIME:0,PI:Math.PI};
const isN=x=>typeof x==='number';
function bin(a,b,f){
  if(isN(a)&&isN(b)) return f(a,b);
  const n=isN(a)?b.length:a.length, r=new Float64Array(n);
  if(isN(a)) for(let i=0;i<n;i++) r[i]=f(a,b[i]);
  else if(isN(b)) for(let i=0;i<n;i++) r[i]=f(a[i],b);
  else for(let i=0;i<n;i++) r[i]=f(a[i],b[i]);
  return r;
}
function un(a,f){ if(isN(a)) return f(a); const r=new Float64Array(a.length); for(let i=0;i<a.length;i++) r[i]=f(a[i]); return r; }
const ADD=(a,b)=>(isN(a)&&isN(b))?a+b:bin(a,b,(x,y)=>x+y);
const SUB=(a,b)=>(isN(a)&&isN(b))?a-b:bin(a,b,(x,y)=>x-y);
const MUL=(a,b)=>(isN(a)&&isN(b))?a*b:bin(a,b,(x,y)=>x*y);
let ZD=false;
const DIV=(a,b)=>(isN(a)&&isN(b))?(ZD&&b===0?0:a/b):bin(a,b,(x,y)=>(ZD&&y===0?0:x/y));
const POW=(a,b)=>bin(a,b,Math.pow);
const MOD=(a,b)=>bin(a,b,(x,y)=>{const r=x%y; return (r!==0&&((r<0)!==(y<0)))?r+y:r;});
const NEG=a=>un(a,x=>-x);
const EQ=(a,b)=>bin(a,b,(x,y)=>x===y?1:0), NE=(a,b)=>bin(a,b,(x,y)=>x!==y?1:0), LT=(a,b)=>bin(a,b,(x,y)=>x<y?1:0),
      GT=(a,b)=>bin(a,b,(x,y)=>x>y?1:0), LE=(a,b)=>bin(a,b,(x,y)=>x<=y?1:0), GE=(a,b)=>bin(a,b,(x,y)=>x>=y?1:0);
const LOR=(a,b)=>bin(a,b,(x,y)=>(x!==0||y!==0)?1:0), LAND=(a,b)=>bin(a,b,(x,y)=>(x!==0&&y!==0)?1:0), LNOT=a=>un(a,x=>x!==0?0:1);
function WHERE(c,a,b){
  if(isN(c)&&isN(a)&&isN(b)) return c!==0?a:b;
  let n=0; for(const x of [c,a,b]) if(!isN(x)) n=x.length;
  const r=new Float64Array(n);
  for(let i=0;i<n;i++){ const ci=isN(c)?c:c[i]; r[i]=ci!==0?(isN(a)?a:a[i]):(isN(b)?b:b[i]); }
  return r;
}
const mx=(x,y)=>(x!==x||y!==y)?NaN:(x>y?x:y), mn=(x,y)=>(x!==x||y!==y)?NaN:(x<y?x:y);
function MAXF(...a){ let r=a[0]; for(let i=1;i<a.length;i++) r=bin(r,a[i],mx); return r; }
function MINF(...a){ let r=a[0]; for(let i=1;i<a.length;i++) r=bin(r,a[i],mn); return r; }
const SUMF=a=>{ if(isN(a)) return a; let s=0; for(let i=0;i<a.length;i++) s+=a[i]; return s; };
const MEANF=a=>isN(a)?a:SUMF(a)/a.length;
const ABSF=a=>un(a,Math.abs), TRUNC=a=>un(a,Math.trunc), LNF=a=>un(a,Math.log), EXPF=a=>un(a,Math.exp), SQRTF=a=>un(a,Math.sqrt),
      LOG10F=a=>un(a,Math.log10), SINF=a=>un(a,Math.sin), COSF=a=>un(a,Math.cos), PCT=a=>MUL(a,100), STEPF=(h,s)=>(G.TIME>=s-1e-9?h:(isN(h)?0:new Float64Array(h.length)));
const rnd=x=>{ const r=Math.round(x); return (Math.abs(x%1)===0.5&&r%2!==0)?r-1:r; };
const RND=a=>un(a,rnd);
function PMT(rate,nper,pv,fv,typ){ if(Math.abs(rate)<1e-12) return pv/nper; return rate*pv/(1-Math.pow(1+rate,-nper)); }
const maxel=a=>{ if(isN(a)) return a; let m=-Infinity; for(let i=0;i<a.length;i++) if(a[i]>m) m=a[i]; return m; };
const cp=a=>isN(a)?a:Float64Array.from(a);
// ---- états des fonctions à mémoire
const ST={init:true,s:new Map(),pending:[]};
const KEY=(v,sid)=>sid+'|'+(v.__k===undefined?'':v.__k)+'|'+(v.__dim||'');
function SMTH(sid,n,v,inp,tm,init){
  const key=KEY(v,sid);
  if(!ST.s.has(key)){ const x0=init?init():inp(); const arr=[]; for(let i=0;i<n;i++) arr.push(cp(x0)); ST.s.set(key,arr); }
  const st=ST.s.get(key);
  if(!ST.init) ST.pending.push(['smth',key,n,inp,tm]);
  return st[st.length-1];
}
function DER(sid,v,x){
  const key=KEY(v,sid); x=cp(x); let prev=ST.s.get(key);
  if(prev===undefined){ ST.s.set(key,cp(x)); prev=x; }
  ST.pending.push(['der',key,cp(x)]);
  return ST.init?MUL(x,0):DIV(SUB(x,prev),G.DT);
}
function DLY(sid,v,x,d,init){
  const key=KEY(v,sid); x=cp(x);
  if(!ST.s.has(key)) ST.s.set(key,[]);
  const hist=ST.s.get(key);
  const n=Math.max(1,rnd(maxel(d)/G.DT));
  let out;
  if(hist.length>=n) out=hist[hist.length-n];
  else out=init!==null&&init!==undefined?cp(init):(hist.length?hist[0]:x);
  if(!ST.init) ST.pending.push(['delay',key,cp(x)]);
  return out;
}
function TRD(sid,v,x,T,init){
  const key=KEY(v,sid); x=cp(x);
  if(!ST.s.has(key)) ST.s.set(key,DIV(x,ADD(1,MUL(init,T))));
  const avg=ST.s.get(key);
  ST.pending.push(['trend',key,cp(x),T]);
  if(ZD&&avg===0) return 0;
  return DIV(SUB(DIV(x,avg),1),T);
}
function RAMPF(slope,start){ const st=(start===undefined?G.STARTTIME:start); return G.TIME>st+1e-9?MUL(slope,G.TIME-st):0; }
const SEED=12345;
function U01(sid,j){
  const step=Math.round((G.TIME-G.STARTTIME)/G.DT);
  let x=(Math.imul(sid,73856093)^Math.imul(step,19349663)^Math.imul(j,83492791)^SEED)>>>0;
  x=(x+0x6D2B79F5)>>>0; let t=x;
  t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61);
  return ((t^(t>>>14))>>>0)/4294967296;
}
function RANDOMF(sid,a,b){ return a+(b-a)*U01(sid,0); }
function NORMALF(sid,m,sd){ const u0=Math.max(U01(sid,0),1e-12), u1=U01(sid,1); return m+sd*Math.sqrt(-2*Math.log(u0))*Math.cos(2*Math.PI*u1); }
function POISSONF(sid,mean){
  if(!(mean>0)) return 0;
  if(mean>30){ const z=NORMALF(sid,0,1); return Math.max(0,rnd(mean+Math.sqrt(mean)*z)); }
  const L=Math.exp(-mean); let k=0,p=1;
  for(;;){ k++; p*=U01(sid,k+1); if(p<=L||k>=1000) return k-1; }
}
function MONTECARLOF(sid,p){ return U01(sid,0)*100<p*G.DT?1:0; }
function FCT(sid,v,x,T,h,init){ return MUL(x,ADD(1,MUL(TRD(sid,v,x,T,init),h))); }
function INITV(sid,v,thunk){
  const key=KEY(v,sid);
  if(ST.init||!ST.s.has(key)) ST.s.set(key,cp(thunk()));
  return ST.s.get(key);
}
let DIMS={}, ARRDIM={};
const ARRV=(v,key)=>(v.__d||v)[key];
const IDX=(v,key,el)=>(v.__d||v)[key][DIMS[ARRDIM[key]].indexOf(el)];
function interp(gf,x){
  const xs=gf[0],ys=gf[1],n=xs.length;
  const f=t=>{ if(t!==t) return NaN; if(t<=xs[0]) return ys[0]; if(t>=xs[n-1]) return ys[n-1];
    let lo=0,hi=n-1; while(hi-lo>1){const m=(lo+hi)>>1; if(xs[m]<=t) lo=m; else hi=m;}
    return ys[lo]+(ys[hi]-ys[lo])*(t-xs[lo])/(xs[hi]-xs[lo]); };
  return un(x,f);
}
// ---- modèle
function makeViews(M,d){
  // vue élément : lit les tableaux de même dimension à l'indice k
  const keysByDim={};
  for(const vr of M.vars) if(vr.dim) (keysByDim[vr.dim]=keysByDim[vr.dim]||[]).push(vr.k);
  const views={};
  for(const dim in keysByDim){ views[dim]=[];
    for(let k=0;k<M.dims[dim].length;k++){
      const w=Object.create(d); Object.defineProperty(w,'__d',{value:d}); w.__k=k; w.__dim=dim;
      for(const key of keysByDim[dim]) Object.defineProperty(w,key,{get(){const a=d[key]; return isN(a)?a:a[k];}});
      views[dim].push(w);
    }}
  return views;
}
function runModel(M,opts){
  const OVs=(opts&&opts.overrides)||{}, saved=[];
  for(const k of Object.keys(OVs)){ if(k.endsWith('#gf')){ const vr=M.vars.find(z=>z.k===k.slice(0,-3)); if(vr&&vr.gf){ saved.push([vr,vr.gf]); vr.gf=[vr.gf[0],OVs[k]]; } } }
  try{ return runModel0(M,opts); } finally { for(const [vr,g] of saved) vr.gf=g; }
}
function runModel0(M,opts){
  ZD=!!M.zd;
  opts=opts||{}; const OV=opts.overrides||{}; const record=opts.record||[];
  DIMS=M.dims; ARRDIM={}; for(const vr of M.vars) if(vr.dim) ARRDIM[vr.k]=vr.dim;
  const V=M.vars, byKey={}; V.forEach((vr,i)=>byKey[vr.k]=i);
  G.STARTTIME=M.t0; G.STOPTIME=M.t1; G.DT=M.dt; G.TIME=M.t0;
  ST.s=new Map(); ST.pending=[]; ST.init=true;
  const d={}; Object.defineProperty(d,'__d',{value:d,enumerable:false});
  const views=makeViews(M,d);
  const nd=vr=>vr.dim?M.dims[vr.dim].length:0;
  function evalVar(vr){
    const n=nd(vr);
    if(vr.src!==undefined) return d[vr.src];
    if(OV[vr.k]!==undefined && !vr.fe){ const x=OV[vr.k]; return n?new Float64Array(n).fill(x):x; }
    if(vr.fe){
      const out=new Float64Array(n); const els=M.dims[vr.dim];
      for(let i=0;i<n;i++){ const c=vr.fe[els[i]]; if(!c) continue; let x=c(views[vr.dim][i]);
        if(vr.gfe&&vr.gfe[els[i]]) x=interp(vr.gfe[els[i]],x); out[i]=isN(x)?x:x[0]; }
      return out;
    }
    if(!vr.f) return n?new Float64Array(n):0;
    let x=vr.f(d);
    if(vr.gf) x=interp(vr.gf,x);
    if(n){ if(isN(x)) return new Float64Array(n).fill(x); if(x.length===n) return Float64Array.from(x); const r=new Float64Array(n); r.fill(x[0]); return r; }
    return isN(x)?x:x[0];
  }
  // convoyeurs
  const conv={}, cflow={};
  for(const i of M.orderInit){ const vr=V[i]; const x=evalVar(vr); d[vr.k]=x;
    if(vr.kind==='stock'&&vr.conv!==null){ const q=Math.max(1,rnd(vr.conv/M.dt)); const tot=cp(x); conv[vr.k]=[];
      if(vr.ci){ const n=vr.ci.length; let s=0; for(let j=0;j<q;j++){ const b=vr.ci[Math.min(n-1,Math.floor(j*n/q))]*n/q; conv[vr.k].push(b); s+=b; } d[vr.k]=s; }
      else for(let j=0;j<q;j++) conv[vr.k].push(DIV(tot,q)); } }
  const lkflow={}, lkfrac={};
  for(const vr of V) if(vr.kind==='stock'&&vr.conv!==null&&vr.out.length){ cflow[V[vr.out[0]].k]=vr.k; for(let j=1;j<vr.out.length;j++) lkflow[V[vr.out[j]].k]=vr.k; }
  let nSteps=Math.round((M.t1-M.t0)/M.dt)+1; if(opts.tmax!=null) nSteps=Math.min(nSteps,Math.round((opts.tmax-M.t0)/M.dt)+1);
  const rec={}; for(const k of record) rec[k]=[]; const times=[];
  ST.init=false;
  const clipmap={}; for(const vr of V) if(vr.kind==='stock'&&vr.nn&&vr.conv===null) for(const f of vr.out) clipmap[V[f].k]=vr.k;
  const stocks=V.filter(vr=>vr.kind==='stock');
  for(let step=0;step<nSteps;step++){
    G.TIME=M.t0+step*M.dt; const used={};
    for(const i of M.orderRun){
      const vr=V[i]; let x=evalVar(vr);
      if(cflow[vr.k]!==undefined) x=DIV(conv[cflow[vr.k]][0],M.dt);
      if(lkflow[vr.k]!==undefined){ lkfrac[vr.k]=x; const cc=conv[lkflow[vr.k]]; let sr=0; for(let j=1;j<cc.length;j++) sr=ADD(sr,cc[j]); x=MUL(x,sr); }
      const sk=clipmap[vr.k];
      if(sk!==undefined){
        let cap=SUB(DIV(MAXF(d[sk],0),M.dt),used[sk]||0); cap=MAXF(cap,0);
        x=bin(x,cap,(a,c)=>a>c?c:a);
        used[sk]=ADD(used[sk]||0,MAXF(x,0));
      }
      if(vr.kind==='flow'&&vr.nn) x=MAXF(x,0);
      d[vr.k]=x;
    }
    times.push(G.TIME);
    for(const k of record) rec[k].push(cp(d[k]));
    const news=[];
    for(const vr of stocks){
      if(vr.conv!==null){
        let inflow=0; for(const f of vr.inf) inflow=ADD(inflow,d[V[f].k]);
        let frsum=0; for(let j=1;j<vr.out.length;j++) frsum=ADD(frsum,lkfrac[V[vr.out[j]].k]);
        const fac=bin(frsum,0,(a,c)=>Math.max(0,1-a*M.dt));
        conv[vr.k]=conv[vr.k].slice(1).map(b=>MUL(b,fac)); conv[vr.k].push(MUL(inflow,M.dt));
        let s=0; for(const b of conv[vr.k]) s=ADD(s,b); news.push([vr.k,s]);
      } else {
        let net=0; for(const f of vr.inf) net=ADD(net,d[V[f].k]); for(const f of vr.out) net=SUB(net,d[V[f].k]);
        let nv=ADD(d[vr.k],MUL(net,M.dt)); if(vr.nn) nv=MAXF(nv,0); news.push([vr.k,nv]);
      }
    }
    for(const p of ST.pending){
      if(p[0]==='smth'){ const [,key,n,inp,tm]=p; const st=ST.s.get(key); const x=inp(); const T=tm();
        if(n===1){ st[0]=ADD(st[0],DIV(MUL(SUB(x,st[0]),M.dt),MAXF(T,1e-12))); }
        else { const Tt=DIV(MAXF(T,1e-12),3); const a=st.map(cp);
          st[0]=ADD(a[0],DIV(MUL(SUB(x,a[0]),M.dt),Tt)); st[1]=ADD(a[1],DIV(MUL(SUB(a[0],a[1]),M.dt),Tt)); st[2]=ADD(a[2],DIV(MUL(SUB(a[1],a[2]),M.dt),Tt)); } }
      else if(p[0]==='der') ST.s.set(p[1],p[2]);
      else if(p[0]==='delay') ST.s.get(p[1]).push(p[2]);
      else if(p[0]==='trend'){ const [,key,x,T]=p; const avg=ST.s.get(key); ST.s.set(key,ADD(avg,DIV(MUL(SUB(x,avg),M.dt),T))); }
    }
    ST.pending=[];
    for(const [k,x] of news) d[k]=x;
  }
  return {times,rec};
}
if(typeof module!=='undefined') module.exports={runModel,G};
