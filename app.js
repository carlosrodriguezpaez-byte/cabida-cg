// ---------- Norma cargada y verificada: Villavicencio, Acuerdo 287 de 2015 ----------
const SRC={c1:"https://appback.villavicencio.gov.co/download/77073",c2:"https://appback.villavicencio.gov.co/download/86957",
c3:"https://www.curadora2villavicencio.com/documentos/normatividad/circulares_interpretativas/CIRCULAR%20INTERPRETATIVA%20%20No.%20020%20-%20APLICABILIDAD%20INDICE%20OCUPACI%D1%80N%20TABLA%2044.pdf"};
const PACK={t37:{consolidacion_manzana:{ic:1.5,max:2,min:1},consolidacion_plataforma:{ic:1.5,max:5,min:1},consolidacion_altura:{ic:3.5,max:12,min:7}},
t44:{vivienda:[[500,.8],[5000,.7],[null,.6]],comercio:[[1000,.75],[5000,.65],[null,.6]],equipamiento:[[1000,.7],[5000,.6],[null,.5]]},
t45:[[3,1.5],[5,3.5],[10,5],[20,7],[null,10]],
t46:{vivienda_bifamiliar:{tipo:"patio",fijo:3},vivienda_multifamiliar:{tipo:"patio",frac:1/3,min:3},comercio:{tipo:"aislamiento",frac:1/3,min:3},equipamiento:{tipo:"aislamiento",frac:1/3,min:3}},
t47:[[5,0],[8,4.5],[12,5.5],[null,7]],vol:[[3,.5],[5,.6],[null,1]],
matriz:[["Índice de construcción","Tabla 37: 1,50 en Manzana (2 pisos) y Plataforma (5 pisos); 3,50 en Altura",SRC.c1],
["Índice de ocupación","Art. 329, Tabla 44, sobre área útil y según el uso principal",SRC.c3],
["Antejardín","Art. 331, Tabla 45: 1,50 m hasta 3 pisos; 3,50 m en 4 y 5; 5,00 m de 6 a 10",SRC.c2],
["Patio o aislamiento posterior","Art. 333, Tabla 46: lado mínimo 3,00 m o 1/3 de la altura",SRC.c1],
["Aislamiento lateral","Art. 334, Tabla 47: no se exige hasta 5 pisos; 4,50 m de 6 a 8",SRC.c2],
["Altura de piso","Art. 327: entre 2,50 y 3,50 m libres; altillos prohibidos",SRC.c2],
["Voladizos","Art. 335: 0,50 m hasta 3 pisos, solo sobre antejardín",SRC.c2]]};
const NOMBRE={bog_renov:"Renovación urbana, índice base",manual:"Norma ingresada",consolidacion_manzana:"Consolidación de Manzana",consolidacion_plataforma:"Consolidación de Plataforma",consolidacion_altura:"Consolidación en Altura"};
const H=3.1;
// ---------- Ciudades: ficha, fuentes y zonas calculables ----------
const U={bogDec:"https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=119582",bogCur:"https://curaduria3bogota.com/wp-content/uploads/2025/10/S25321489.pdf",
medGac:"https://www.medellin.gov.co/ndesarrollo/wp-content/uploads/Sist_Dist_Planeacion/Gaceta4267Acdo48-2014-POT.pdf",
ctgCir:"https://seguimientopot.cartagena.gov.co/sites/default/files/documentos/normativa/2025-06/CIRCULAR%20No.%204%20-%202003.pdf",vilCart:"https://www.curadora2villavicencio.com/cartografia.php"};
const BOG_POST=[[12,4],[18,5],[27,6],[36,8],[45,10],[54,12],[66,14],[75,16],[84,18],[null,20]];
const CIUDADES={
villavicencio:{re:/villavicencio/,nombre:"Villavicencio",instrumento:"Acuerdo 287 de 2015",como:"Tablas por tratamiento. Hay que ubicar el predio en el Plano 12A (Manzana, Plataforma o Altura).",url:U.vilCart,
  zonas:[["","No lo sé: evaluar Manzana y Plataforma"],["consolidacion_manzana","Consolidación de Manzana"],["consolidacion_plataforma","Consolidación de Plataforma"],["consolidacion_altura","Consolidación en Altura"]],matriz:()=>PACK.matriz.map(([a,b,u])=>({tema:a,dato:b,url:u,ok:true}))},
bogota:{re:/bogot/,nombre:"Bogotá",instrumento:"Decreto Distrital 555 de 2021 y su Anexo 5",como:"La norma sale de la UPL, el tratamiento y el área de actividad del predio. La altura la fija el mapa de cada UPL. Cargado y verificado: Renovación urbana con índice base. Para Consolidación u otro tratamiento ingrese los valores del concepto de norma de su curaduría.",url:U.bogDec,
  zonas:[["bog_renov","Renovación urbana, índice base 1,3"],["manual","Otro tratamiento: ingresar valores"]],
  matriz:()=>[["Índice de construcción","Base 1,3. Superarlo exige obligaciones urbanísticas y depende del sector"],["Antejardín","No se exige en Renovación urbana"],["Aislamiento posterior","Por altura: 4 m hasta 12 m; 5 m hasta 18 m; 6 m hasta 27 m; 8 m hasta 36 m. En esquineros se resuelve como patio"],["Aislamiento lateral","No se exige hasta 11,40 m de altura; por encima, 1/5 de la altura y mínimo 4 m"],["Voladizo","0,60 m sobre antejardín o control ambiental, en vías de más de 6 m"],["Altura libre de piso","Comercio y servicios: de 2,30 a 4,20 m"]].map(([a,b])=>({tema:a,dato:b,url:U.bogCur,ok:true}))},
medellin:{re:/medell/,nombre:"Medellín",instrumento:"Acuerdo 48 de 2014",como:"Cada predio pertenece a un polígono (código como Z5_CN3_32). La tabla del Artículo 280 le asigna densidad en viviendas por hectárea y un índice de construcción o una altura. El índice se calcula sobre área neta. Con el código del polígono, ingrese sus valores.",url:U.medGac,zonas:[["manual","Polígono del predio: ingresar valores"]],
  matriz:()=>[{tema:"Aprovechamientos",dato:"Artículo 280: densidad, índice de construcción y altura por polígono. No están cargados los valores de cada polígono",url:U.medGac,ok:true}]},
cartagena:{re:/cartagena/,nombre:"Cartagena",instrumento:"Decreto 0977 de 2001",como:"La norma depende de la zona del Plano de Usos: residencial RA, RB, RC o RD, y sus equivalentes comerciales y mixtos. El Cuadro 1 fija lote mínimo, índices, altura y aislamientos. Verificado: antejardines, parqueaderos y área mínima de vivienda. Los índices y alturas por zona hay que ingresarlos.",url:U.ctgCir,zonas:[["manual","Zona del predio: ingresar valores"]],
  matriz:()=>[["Antejardín RA","3 m"],["Antejardín RB","3 m sobre vías secundarias y 5 m sobre principales"],["Antejardín RC y RD","7 m sobre vías secundarias y 9 m sobre principales"],["Parqueaderos RB, RC y RD","1 por cada 100 m² construidos; visitantes 1 por cada 400 m²"],["Vivienda mínima","Unidad básica: RA 30 m², RB 40 m², RC 50 m², RD 60 m²"],["Frente a dos calles","Puede aumentar hasta 50 % el área máxima de construcción"]].map(([a,b])=>({tema:a,dato:b,url:U.ctgCir,ok:true}))},
cundinamarca:{re:/cundinamarca|\bchia\b|cajica|soacha|zipaquira|mosquera|funza|facatativa|fusagasuga|girardot|la calera|\bsopo\b|\bcota\b|tocancipa|\bmadrid\b/,nombre:"Cundinamarca",instrumento:"El plan de cada municipio",como:"Cundinamarca no tiene una norma única: cada municipio tiene su POT, PBOT o EOT, y varios están en revisión. Ingrese los valores del concepto de norma del municipio.",url:null,zonas:[["manual","Norma del municipio: ingresar valores"]],matriz:()=>[]},
florida:{re:/florida|miami|orlando|tampa|jacksonville|fort lauderdale|\bfl\b|usa|estados unidos/,nombre:"Florida",instrumento:"Zoning code de la ciudad o el condado",como:"En Estados Unidos la norma es el zoning district del lote. Define FAR (equivale al índice de construcción), lot coverage (índice de ocupación), setbacks (aislamientos), altura y densidad. Viene en pies: la aplicación trabaja en metros. Ingrese los valores ya convertidos a metros.",url:null,zonas:[["manual","Zoning district: ingresar valores"]],matriz:()=>[]}
};
const GEN={nombre:"",instrumento:"Sin norma cargada",como:"Esta ciudad no tiene norma cargada. Ingrese los valores de su concepto de norma.",url:null,zonas:[["manual","Norma del predio: ingresar valores"]],matriz:()=>[]};
const limpio=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
function ciudad(){const c=limpio($("ciu").value);for(const k in CIUDADES)if(CIUDADES[k].re.test(c))return CIUDADES[k];return GEN}
function normaBog(p,esq){const h=p*H;return{io:1,ic:1.3,antejardin:0,lateral:h<=11.4?0:Math.max(4,h/5),posterior_tipo:esq?"patio":"aislamiento",posterior_lado:tramo(BOG_POST,h),voladizo:.6}}

const tramo=(t,v)=>{for(const[l,r]of t)if(l===null||v<=l)return r};
const tramoA=(t,v)=>{for(const[l,r]of t)if(l===null||v<l)return r};
const f1=n=>n.toLocaleString("es-CO",{minimumFractionDigits:1,maximumFractionDigits:1});
const $=id=>document.getElementById(id);
const num=id=>{const v=parseFloat(String($(id).value).replace(",","."));return isFinite(v)?v:null};

function normaPack(mod,uso,util,p){
  const t=PACK.t37[mod],k=uso.startsWith("vivienda")?"vivienda":uso,po=PACK.t46[uso];
  return{io:tramoA(PACK.t44[k],util),ic:t.ic,antejardin:tramo(PACK.t45,p),lateral:mod==="consolidacion_manzana"?0:tramo(PACK.t47,p),
    posterior_tipo:po.tipo,posterior_lado:po.fijo||Math.max(po.min,p*H*po.frac),voladizo:tramo(PACK.vol,p)};
}
function evaluar(L,n,p,anteFijo){
  const util=L.area,ante=anteFijo??n.antejardin,lat=n.lateral;
  const ancho=L.esq?L.frente-ante-lat:L.frente-2*lat;
  let largo=L.fondo-ante,patio=0;
  if(n.posterior_tipo==="aislamiento")largo-=n.posterior_lado;else patio=n.posterior_lado**2;
  if(ancho<=0||largo<=0)return null;
  const env=Math.max(0,ancho*largo*util/(L.frente*L.fondo)-patio),topeIO=n.io*util,huella=Math.min(env,topeIO);
  const vol=ante>0&&p>1?n.voladizo*(ancho+(L.esq?largo:0))*(p-1):0;
  const bruto=huella*p+vol,topeIC=n.ic*util,total=Math.min(bruto,topeIC);
  const lim=bruto>topeIC+1e-6?"Índice de construcción":env<topeIO-1e-6?"Aislamientos y antejardín":"Índice de ocupación";
  return{p,ante,lat,post:n.posterior_lado,io:n.io,huella,total,lim,ancho,largo};
}
function correr(L,uso,mods,anteFijo,manual){
  const out={};
  for(const m of mods){
    const rows=[],lo=PACK.t37[m]?PACK.t37[m].min:1,hi=m==="manual"?manual.pisos_max:m==="bog_renov"?12:PACK.t37[m].max;
    for(let p=lo;p<=hi;p++){const n=m==="manual"?manual:m==="bog_renov"?normaBog(p,L.esq):normaPack(m,uso,L.area,p);const r=evaluar(L,n,p,m==="manual"?null:anteFijo);if(r)rows.push(r)}
    let best=null;for(const r of rows)if(!best||r.total>best.total+1e-6)best=r;
    out[m]={rows,best};
  }
  return out;
}

// ---------- Pintar ----------
function el(tag,txt,cls){const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e}
let ultimo={texto:""};
function filasNorma(){const c=ciudad();return $("mod").value==="manual"?[...notas,...c.matriz()]:c.matriz()}
function pintarFicha(){const c=ciudad(),f=$("ficha");f.replaceChildren();if(!$("ciu").value.trim()){f.append(el("p","Escriba la ciudad para ver la norma disponible. Hay norma cargada para Villavicencio y Bogotá, y guías para Medellín, Cartagena, Cundinamarca y Florida.","note"));return}const p=el("p",null,"note");p.append(el("b",(c.nombre?c.nombre+": ":"")+c.instrumento+". "),c.como);
  if(c.url){p.append(" ");const l=el("a","Ver fuente");l.href=c.url;l.target="_blank";l.rel="noopener";p.append(l)}f.append(p)}
function pintarCalculo(L,res){
  const tiles=$("tiles"),esc=$("esc");tiles.replaceChildren();esc.replaceChildren();
  const mods=Object.keys(res).filter(m=>res[m].best);
  if(!mods.length){tiles.append(el("p","Con estas medidas y aislamientos no queda huella construible. Revise frente, fondo y antejardín.","note"));$("plan").replaceChildren();return}
  let top=mods[0];for(const m of mods)if(res[m].best.total>res[top].best.total)top=m;
  const b=res[top].best;
  const t=(v,s)=>{const d=el("div",null,"tile");d.append(el("b",v),el("span",s));tiles.append(d)};
  t(f1(b.total)+" m²","máximo construible");t(String(b.p),"pisos que rinden");t(f1(b.huella)+" m²","huella en primer piso");t(f1(L.area-b.huella)+" m²","área libre");
  const lines=[`Máximo construible: ${f1(b.total)} m² en ${b.p} pisos (${NOMBRE[top]}). Huella ${f1(b.huella)} m². Limita: ${b.lim}.`];
  for(const m of mods){
    esc.append(el("p",NOMBRE[m],"note"));
    const tb=el("table"),hr=el("tr");["Pisos","Antejardín","Posterior","Huella m²","Construible m²","Qué limita"].forEach(h=>hr.append(el("th",h)));tb.append(hr);
    for(const r of res[m].rows){const tr=el("tr",null,r===res[m].best?"best":"");
      [r.p,f1(r.ante)+" m",f1(r.post)+" m",f1(r.huella),f1(r.total),r.lim].forEach((v,i)=>tr.append(el("td",String(v),i>0&&i<5?"num":"")));tb.append(tr);
      lines.push(`${NOMBRE[m]} · ${r.p} pisos: ${f1(r.total)} m² (${r.lim})`)}
    esc.append(tb);
  }
  // plano
  const W=240,s=Math.min((W-40)/L.frente,200/L.fondo),w=L.frente*s,h=L.fondo*s,x0=(W-w)/2,y0=14;
  const fw=b.ancho*s,fh=Math.min(b.largo,b.huella/b.ancho)*s,a=b.ante*s;
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox",`0 0 ${W} ${h+44}`);svg.setAttribute("role","img");svg.setAttribute("aria-label","Planta del lote con la huella máxima");
  const R=(x,y,ww,hh,fill,st,dash)=>{const r=document.createElementNS(ns,"rect");r.setAttribute("x",x);r.setAttribute("y",y);r.setAttribute("width",ww);r.setAttribute("height",hh);r.setAttribute("fill",fill);r.setAttribute("stroke",st);if(dash)r.setAttribute("stroke-dasharray","4 3");svg.append(r)};
  const T=(x,y,tx,an)=>{const e=document.createElementNS(ns,"text");e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("text-anchor",an||"middle");e.textContent=tx;svg.append(e)};
  R(x0,y0,w,h,"none","var(--ink)",true);R(x0+(L.esq?a:b.lat*s),y0+h-a-fh,fw,fh,"var(--accent)","var(--accent)");
  T(W/2,y0+h+16,`frente ${f1(L.frente)} m`);T(W/2,y0+h+32,"vía");T(x0-4,y0+h/2,`${f1(L.fondo)} m`,"end");
  $("plan").replaceChildren(svg);$("planNote").textContent="Línea punteada: lindero. Bloque naranja: huella máxima del escenario que más rinde.";
  // matriz
  const mat=$("mat"),tb=el("table"),hr=el("tr");["Tema","Qué dice","Estado"].forEach(h=>hr.append(el("th",h)));tb.append(hr);
  for(const f of filasNorma()){const tr=el("tr");tr.append(el("td",f.tema));const td=el("td",f.dato,"wrapc");
    if(f.url&&/^https:\/\//.test(f.url)){td.append(" ");const l=el("a",f.ok?"fuente oficial":"fuente");l.href=f.url;l.target="_blank";l.rel="noopener";td.append(l)}
    tr.append(td);const st=el("td"),e=f.ok?"Verificado":f.url?"Con fuente, sin validar":"Sin verificar";st.append(el("span",e,"tag"+(f.ok?" ok":f.url?" src":"")));tr.append(st);tb.append(tr);
    lines.push(`${f.tema}: ${f.dato} [${e}]`)}
  mat.replaceChildren(tb);
  ultimo.calc=lines;
}
// ---------- Flujo ----------
let notas=[],ciuActual=null;
function zonas(){const c=ciudad();if(c===ciuActual)return;ciuActual=c;const s=$("mod");s.replaceChildren();for(const[v,t]of c.zonas){const o=el("option",t);o.value=v;s.append(o)}notas=[];vista()}
function vista(){const sin=!$("ciu").value.trim(),man=$("mod").value==="manual";$("modL").hidden=sin;$("man").hidden=sin||!man;$("anteL").hidden=sin||man;pintarFicha()}
function leer(){return{area:num("area"),frente:num("frente"),fondo:num("fondo"),esq:$("esq").checked}}
function leerManual(){const io=num("m_io"),ic=num("m_ic"),p=num("m_pisos");if(!io||!ic||!p)return null;
  return{io:Math.min(1,io),ic,pisos_max:Math.min(40,Math.max(1,Math.round(p))),antejardin:num("m_ante")||0,lateral:num("m_lat")||0,posterior_tipo:$("uso").value.startsWith("vivienda")?"patio":"aislamiento",posterior_lado:num("m_post")||0,voladizo:0}}
function vacio(msg){$("tiles").replaceChildren(el("p",msg,"note"));["esc","plan","mat"].forEach(i=>$(i).replaceChildren());$("planNote").textContent="";
  const fl=filasNorma();if(fl.length){const tb=el("table");for(const f of fl){const tr=el("tr");tr.append(el("td",f.tema),el("td",f.dato,"wrapc"));tb.append(tr)}$("mat").append(tb)}}
function calcular(){
  zonas();vista();
  const L=leer(),uso=$("uso").value,m=$("mod").value;
  if(!$("ciu").value.trim()||!L.area||!L.frente||!L.fondo){vacio("Ingrese la ciudad y las medidas del lote, y pulse Calcular.");return null}
  let res;
  if(m==="manual"){const man=leerManual();if(!man){vacio("Falta la norma del predio. Ingrese índice de ocupación, índice de construcción y pisos máximos.");return null}res=correr(L,uso,["manual"],null,man)}
  else res=correr(L,uso,m?[m]:["consolidacion_manzana","consolidacion_plataforma"],num("ante"),null);
  pintarCalculo(L,res);return res;
}
function titulo(real){$("rt").textContent=[$("dir").value.trim(),$("ciu").value.trim()].filter(Boolean).join(", ")||"Nuevo estudio";if(!real){$("rtag").textContent="Sin calcular";$("rtag").className="tag"}else{const of=$("mod").value!=="manual";$("rtag").textContent=of?"Norma oficial cargada":"Norma ingresada: validar";$("rtag").className="tag"+(of?" ok":"")}}
$("f").addEventListener("submit",e=>{e.preventDefault();const r=calcular();titulo(!!r);$("status").textContent=r?"Cálculo actualizado.":"Faltan datos para calcular."});
$("ciu").addEventListener("change",()=>{zonas();vista()});
$("mod").addEventListener("change",vista);
$("copy").addEventListener("click",async()=>{
  const t=[$("rt").textContent,"",...(ultimo.calc||[]),"","Estudio informativo; no reemplaza el concepto de norma de la curaduría."].join("\n");
  try{await navigator.clipboard.writeText(t);$("copy").textContent="Informe copiado"}catch(_){$("copy").textContent="No se pudo copiar"}
  setTimeout(()=>$("copy").textContent="Copiar informe",2000);
});
calcular();
$("print").addEventListener("click",()=>window.print());
