// ---------- Boceto volumétrico, programa estimado y ubicación ----------
const MAPA_EMBED=true;
function boceto(L,b,uso){
  const F=L.frente,D=L.fondo,w=b.ancho,d=Math.min(b.largo,b.huella/b.ancho),x0=L.esq?b.ante:b.lat,x1=x0+w,y2=D-b.ante,y1=y2-d,Z=b.p*H,V=Math.max(3,Math.min(F,D)*.3);
  const P=(x,y,z)=>[(x-y)*.866,(x+y)*.5-z],pts=[],items=[],ns="http://www.w3.org/2000/svg";
  const poly=(a,fill,op,stroke,dash)=>{const q=a.map(c=>P(c[0],c[1],c[2]));pts.push(...q);items.push({t:"polygon",q,fill,op,stroke,dash})};
  const seg=(a,c)=>items.push({t:"line",q:[P(a[0],a[1],a[2]),P(c[0],c[1],c[2])]});
  const txt=(c,s,anchor,dx,dy)=>{const p=P(c[0],c[1],c[2]);items.push({t:"text",q:[p],s,anchor,dx:dx||0,dy:dy||0})};
  poly([[0,D,0],[F,D,0],[F,D+V,0],[0,D+V,0]],"var(--line)",1);
  if(L.esq)poly([[-V,0,0],[0,0,0],[0,D+V,0],[-V,D+V,0]],"var(--line)",1);
  poly([[0,0,0],[F,0,0],[F,D,0],[0,D,0]],"var(--card)",1,"var(--ink)",true);
  poly([[x0,y1,0],[x1,y1,0],[x1,y2,0],[x0,y2,0]],"var(--mute)",.25);
  const com=uso==="comercio";
  for(let k=0;k<b.p;k++){const z0=k*H,z1=z0+H,c=com&&k===0?"var(--accent)":"var(--mute)";
    const fr=[[x0,y2,z0],[x1,y2,z0],[x1,y2,z1],[x0,y2,z1]],la=[[x1,y1,z0],[x1,y2,z0],[x1,y2,z1],[x1,y1,z1]];
    poly(fr,"var(--card)",1);poly(fr,c,com&&k===0?.9:.55,"var(--ink)");poly(la,"var(--card)",1);poly(la,c,com&&k===0?.7:.38,"var(--ink)")}
  poly([[x0,y1,Z],[x1,y1,Z],[x1,y2,Z],[x0,y2,Z]],"var(--card)",1,"var(--ink)");
  txt([F,D+V,0],"vía · frente "+f1(F)+" m","middle",0,1.5);
  txt([x1,y1,Z],b.p+(b.p===1?" piso":" pisos")+" · "+f1(Z)+" m","start",.6,0);
  txt([F,0,0],"fondo "+f1(D)+" m","start",.6,1.3);
  let xa=1e9,xb=-1e9,ya=1e9,yb=-1e9;for(const p of pts){xa=Math.min(xa,p[0]);xb=Math.max(xb,p[0]);ya=Math.min(ya,p[1]);yb=Math.max(yb,p[1])}
  const span=Math.max(xb-xa,yb-ya),fs=span/26,pad=fs*1.5,sw=span/260;
  const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox",[xa-pad,ya-pad,xb-xa+pad*2+fs*10,yb-ya+pad*2+fs*2].map(v=>v.toFixed(2)).join(" "));
  svg.setAttribute("role","img");svg.setAttribute("aria-label","Boceto volumétrico del lote con el volumen máximo de "+b.p+" pisos");
  for(const it of items){const e=document.createElementNS(ns,it.t);
    if(it.t==="polygon"){e.setAttribute("points",it.q.map(c=>c[0].toFixed(2)+","+c[1].toFixed(2)).join(" "));e.style.fill=it.fill;e.style.fillOpacity=it.op;e.style.stroke=it.stroke||"none";e.style.strokeWidth=sw;e.style.strokeLinejoin="round";if(it.dash)e.style.strokeDasharray=(sw*5)+" "+(sw*4)}
    else if(it.t==="text"){e.setAttribute("x",(it.q[0][0]+it.dx*fs).toFixed(2));e.setAttribute("y",(it.q[0][1]+it.dy*fs).toFixed(2));e.setAttribute("text-anchor",it.anchor);e.style.fontSize=fs.toFixed(2)+"px";e.textContent=it.s}
    svg.append(e)}
  $("boceto").replaceChildren(svg);
}
function programa(b,uso){
  const util=.85,piso=b.total/b.p,r=n=>Math.max(1,Math.round(n)),out=[];
  if(uso==="comercio"){const nl=r(piso*util/45);out.push("Piso 1: "+nl+(nl===1?" local":" locales")+" de unos "+f1(piso*util/nl)+" m²");
    if(b.p>1){const a=(b.total-piso)*util,na=r(a/60);out.push((b.p===2?"Piso 2: ":"Pisos 2 a "+b.p+": ")+na+(na===1?" apartamento":" apartamentos")+" de unos "+f1(a/na)+" m²")}}
  else if(uso==="vivienda_multifamiliar"){const a=b.total*util,na=r(a/60);out.push(na+(na===1?" apartamento":" apartamentos")+" de unos "+f1(a/na)+" m² en "+b.p+(b.p===1?" piso":" pisos"))}
  else if(uso==="vivienda_bifamiliar"){out.push("1 vivienda de unos "+f1(b.total*util)+" m², o 2 de unos "+f1(b.total*util/2)+" m²")}
  else{const nh=r(b.total*.65/25);out.push("Unos "+f1(b.total*util)+" m² útiles en "+b.p+(b.p===1?" piso":" pisos"));out.push("Si es hotel: cerca de "+nh+" habitaciones de 25 m²")}
  out.push("Área vendible o útil estimada: "+f1(b.total*util)+" m² (85 % de lo construible)");
  return out;
}
function ubicar(){
  const ciu=$("ciu").value.trim(),q=[$("dir").value.trim(),ciu].filter(Boolean).join(", "),c=$("mapaCard");
  if(!ciu){c.hidden=true;return}
  const u=encodeURIComponent(q);$("mapaLink").href="https://www.google.com/maps/search/?api=1&query="+u;
  const m=$("mapa");
  if(MAPA_EMBED&&m.dataset.q!==q){const f=document.createElement("iframe");f.src="https://www.google.com/maps?q="+u+"&z=17&output=embed";f.title="Mapa de "+q;f.loading="lazy";m.replaceChildren(f);m.dataset.q=q}
  c.hidden=false;
}
const _pintarCalculo=pintarCalculo,_vacio=vacio,_calcular=calcular;
pintarCalculo=function(L,res){
  _pintarCalculo(L,res);
  const ms=Object.keys(res).filter(m=>res[m].best);if(!ms.length){$("bocetoCard").hidden=true;return}
  let t=ms[0];for(const m of ms)if(res[m].best.total>res[t].best.total)t=m;
  const b=res[t].best,uso=$("uso").value,pr=programa(b,uso),ul=$("prog");
  boceto(L,b,uso);ul.replaceChildren();for(const s of pr)ul.append(el("li",s));
  $("bocetoCard").hidden=false;if(ultimo.calc)ultimo.calc.push("","Programa estimado:",...pr.map(s=>" - "+s));
};
vacio=function(m){_vacio(m);$("bocetoCard").hidden=true};
calcular=function(){const r=_calcular();ubicar();return r};
