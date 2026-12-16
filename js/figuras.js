"use strict";
/* Figuras de la app (estilo Técnico), dibujos propios en SVG, sin conexión.
   - FIGURAS.ejercicio(nombre, músculo): figura de un ejercicio. Cada pose se arma
     con ángulos de cada tramo del cuerpo y se centra sola en una caja de 100×100.
     Lo que no tiene pose (ejercicios propios) usa una figura de pie con mancuernas;
     el músculo que trabaja va siempre en dorado.
   - FIGURAS.mapa("frente"|"espalda", zonasElegidas): mapa del cuerpo para elegir zonas.
   - FIGURAS.mini("frente"|"espalda", {músculo: 1|2}, etiqueta): mini mapa para mirar (2 = lleno, 1 = a medias). */
const FIGURAS=(()=>{
/* Poses propias, dibujadas por cinemática simple.
   Cada pose da ángulos absolutos de cada tramo (0° = derecha, 90° = abajo).
   Se dibujan en una caja de 100×100 y se centran solos. */
const L0={tr:30,nk:9,ua:16,fa:14,th:22,sh:21,ft:8};
const rad=a=>a*Math.PI/180;
const mv=(p,a,l)=>[p[0]+Math.cos(rad(a))*l,p[1]+Math.sin(rad(a))*l];
const f1=n=>+n.toFixed(1);

/* arma las articulaciones de una pose */
function armar(P){
  const L=Object.assign({},L0,P.L||{});
  const hip=P.hip, t=P.t??-90;
  const nk=mv(hip,t,L.tr), hd=mv(nk,P.h??t,L.nk), mid=mv(hip,t,L.tr*.5);
  const fr=!!P.front, sw=P.sw??8, hw=P.hw??5;
  const sc=mv(nk,t+180,P.so??3);          /* de lado, el hombro queda un poco bajo la base del cuello */
  const sho=[fr?[nk[0]-sw,nk[1]+3]:sc, fr?[nk[0]+sw,nk[1]+3]:sc];
  const hp=[fr?[hip[0]-hw,hip[1]]:hip, fr?[hip[0]+hw,hip[1]]:hip];
  const J={hip,nk,hd,mid,fr,sho,hp,ua:[],fa:[],th:[],sh:[],ft:[]};
  for(const i of [0,1]){            // 0 = lado cercano, 1 = lado lejano
    const el=mv(sho[i],P.ua[i],L.ua), ha=mv(el,P.fa[i],L.fa);
    const kn=mv(hp[i],P.th[i],L.th), an=mv(kn,P.sh[i],L.sh);
    const to=mv(an,(P.ft||[0,0])[i],L.ft);
    J.ua[i]=[sho[i],el]; J.fa[i]=[el,ha]; J.th[i]=[hp[i],kn]; J.sh[i]=[kn,an]; J.ft[i]=[an,to];
  }
  J.hand=[J.fa[0][1],J.fa[1][1]]; J.knee=[J.th[0][1],J.th[1][1]]; J.ank=[J.sh[0][1],J.sh[1][1]];
  J.elb=[J.ua[0][1],J.ua[1][1]];
  return J;
}

/* músculo → partes que se pintan en dorado */
const RESALTA={
  "Cuádriceps":["th"],"Isquios":["th"],"Glúteos":["gl"],"Gemelos":["sh"],
  "Pecho":["ch"],"Espalda":["ch"],"Trapecio":["ch"],"Hombro":["sd"],
  "Tríceps":["ua"],"Bíceps":["ua"],"Core":["ab"],"Agarre":["fa"],"Cuello":["nkp"]
};

/* cápsula cónica: dos círculos unidos por sus tangentes */
function cap(a,r1,b,r2){
  const dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy);
  if(d<=Math.abs(r1-r2)+.01){ const c=r1>r2?a:b, r=Math.max(r1,r2);
    return `M${f1(c[0]-r)} ${f1(c[1])}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z` }
  const th=Math.atan2(dy,dx), al=Math.acos((r1-r2)/d);
  const P=(c,r,g)=>[c[0]+r*Math.cos(g),c[1]+r*Math.sin(g)];
  const a1=P(a,r1,th+al), b1=P(b,r2,th+al), b2=P(b,r2,th-al), a2=P(a,r1,th-al);
  const lb=2*al>Math.PI?1:0, la=2*al>Math.PI?0:1;
  return `M${f1(a1[0])} ${f1(a1[1])}L${f1(b1[0])} ${f1(b1[1])}A${r2} ${r2} 0 ${lb} 0 ${f1(b2[0])} ${f1(b2[1])}L${f1(a2[0])} ${f1(a2[1])}A${r1} ${r1} 0 ${la} 0 ${f1(a1[0])} ${f1(a1[1])}z`;
}
const ln=(a,b)=>`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`;

/* implementos (se dibujan con la clase .eq) */
const EQ={
  pata:(J,o)=>`<path class="q-l" d="${ln(o.a,o.b)}"/>`,
  piso:(J,o)=>`<path class="q-l" d="M${o.x1} ${o.y}H${o.x2}"/>`,
  linea:(J,o)=>`<path class="q-c" d="${ln(o.a,o.b)}"/>`,
  banco:(J,o)=>`<path class="q-b" d="${ln(o.a,o.b)}"/>`+(o.pata?`<path class="q-l" d="${ln(o.pata[0],o.pata[1])}"/>`:""),
  caja:(J,o)=>`<rect class="q-f" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="1.5"/>`,
  disco:(J,o)=>`<circle class="q-f" cx="${f1(o.p[0])}" cy="${f1(o.p[1])}" r="${o.r||8}"/><circle class="q-h" cx="${f1(o.p[0])}" cy="${f1(o.p[1])}" r="1.8"/>`,
  barra:(J,o)=>`<path class="q-b" d="${ln(o.a,o.b)}"/>`,
  manc:(J,o)=>{ /* mancuerna: centro p, ángulo a */
    const a=o.a||0, h=o.l||6, p=o.p, e1=mv(p,a,h), e2=mv(p,a+180,h);
    return `<path class="q-b" d="${ln(e1,e2)}"/>`+[e1,e2].map(e=>`<path class="q-w" d="${ln(mv(e,a+90,4),mv(e,a-90,4))}"/>`).join("");
  },
  pesa:(J,o)=>{const p=o.p; /* pesa rusa colgando de p */
    return `<path class="q-c" d="M${f1(p[0]-3.5)} ${f1(p[1]+4)}V${f1(p[1]+1)}a3.5 3.5 0 0 1 7 0V${f1(p[1]+4)}"/><circle class="q-f" cx="${f1(p[0])}" cy="${f1(p[1]+9)}" r="6.5"/>`},
  rueda:(J,o)=>`<circle class="q-f" cx="${f1(o.p[0])}" cy="${f1(o.p[1])}" r="${o.r||6}"/>`,
  flecha:(J,o)=>`<path class="q-c" d="M${f1(o.p[0]-3.5)} ${f1(o.p[1]+2.5)}l3.5 -3.5l3.5 3.5"/>`,
  rect:(J,o)=>`<rect class="q-f" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="${o.rx??2}"/>`
};

/* ---- tres maneras de dibujar la misma pose ---- */
const GROSOR={tr:[8,7],ch:[8.4,7],ab:[7,6.4],ua:[4.4,3.6],fa:[3.6,2.8],th:[6.2,4.6],sh:[4.6,3],ft:[2.6,2.2],nkp:[3,3]};
function partes(J,P){
  /* lista de tramos en orden de dibujo: lejano, cuerpo, cercano */
  const out=[];
  const lado=(i,lej)=>{
    out.push({k:"th",s:J.th[i],lej},{k:"sh",s:J.sh[i],lej},{k:"ft",s:J.ft[i],lej});
  };
  const brazo=(i,lej)=>{ out.push({k:"ua",s:J.ua[i],lej},{k:"fa",s:J.fa[i],lej}) };
  const far=J.fr?false:true;
  lado(1,far); brazo(1,far);
  out.push({k:"ab",s:[J.hip,J.mid]},{k:"ch",s:[J.mid,J.nk]});
  if(J.fr) out.push({k:"ch",s:[J.sho[0],J.sho[1]],bar:1},{k:"ab",s:[J.hp[0],J.hp[1]],bar:1});
  lado(0,false); brazo(0,false);
  return out;
}
function marca(k,m){ const r=RESALTA[m]||[]; return r.includes(k) }

const ESTILOS={ /* estilo Técnico: líneas finas, articulaciones marcadas, músculo en dorado */
  /* líneas finas con articulaciones marcadas; el músculo, relleno dorado */
  tecnico(J,P){
    const m=P.m; let s="", hi="";
    const pz=partes(J,P);
    for(const p of pz){
      if(marca(p.k,m)){ const g=GROSOR[p.k]; hi+=`<path class="t-m" d="${cap(p.s[0],g[0]*.6,p.s[1],g[1]*.6)}"/>` }
    }
    if(marca("gl",m)) hi+=`<circle class="t-m" cx="${f1(J.hip[0])}" cy="${f1(J.hip[1])}" r="5.4"/>`;
    if(marca("sd",m)) J.sho.forEach((q,i)=>{ if(i===0||J.fr) hi+=`<circle class="t-m" cx="${f1(q[0])}" cy="${f1(q[1])}" r="4.4"/>`});
    for(const p of pz) s+=`<path class="${p.lej?"t-l":"t-c"}" d="${ln(p.s[0],p.s[1])}"/>`;
    /* articulaciones */
    const pts=J.fr?[...J.sho,...J.hp,...J.elb,...J.knee]:[J.nk,J.hip,J.elb[0],J.knee[0],J.hand[0]];
    s+=pts.map(q=>`<circle class="t-j" cx="${f1(q[0])}" cy="${f1(q[1])}" r="1.9"/>`).join("");
    if(marca("nkp",m)) hi+=`<path class="t-m" d="${cap(J.nk,3.2,J.hd,3.2)}"/>`;
    s+=`<circle class="t-h" cx="${f1(J.hd[0])}" cy="${f1(J.hd[1])}" r="6"/>`;
    return hi+s;
  }
};

/* caja: junta las coordenadas para centrar y escalar */
function caja(J,P){
  const xs=[],ys=[];
  const add=(p,r=0)=>{xs.push(p[0]-r,p[0]+r);ys.push(p[1]-r,p[1]+r)};
  ["ua","fa","th","sh","ft"].forEach(k=>J[k].forEach(s=>{add(s[0],4);add(s[1],4)}));
  add(J.hd,7); add(J.hip,5); add(J.nk,5);
  (P.eq||[]).forEach(o=>{
    if(o.a&&o.b){add(o.a,2);add(o.b,2)}
    if(o.p) add(o.p,(o.r||8)+(o.t==="pesa"?8:0));
    if(o.t==="piso"){add([o.x1,o.y]);add([o.x2,o.y])}
    if(o.x!=null&&o.w!=null){add([o.x,o.y]);add([o.x+o.w,o.y+o.h])}
  });
  return {x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)};
}

function dibujar(P,estilo){
  const J=armar(P);
  const b=caja(J,P), w=b.x1-b.x0, h=b.y1-b.y0;
  const k=Math.min(1.35,90/Math.max(w,h)), cx=(b.x0+b.x1)/2, cy=(b.y0+b.y1)/2;
  const tf=`translate(50 50) scale(${f1(k*100)/100}) translate(${f1(-cx)} ${f1(-cy)})`;
  const eq=(P.eq||[]).map(o=>EQ[o.t](J,o)).join("");
  return `<svg viewBox="0 0 100 100" class="fg fg-${estilo}"><g transform="${tf}">${eq}${ESTILOS[estilo](J,P)}</g></svg>`;
}

/* ---------- poses ---------- */
/* ángulos: ua/fa/th/sh/ft = [cercano, lejano]. hip = posición de la cadera. */
const PISO=(y,x1,x2)=>({t:"piso",x1,x2,y});
const MANC=(h="hand0",a=0,l=6)=>({t:"manc",p:h,a,l});
/* mancuerna vista de punta (agarre prono o supino visto de lado): se ve el disco */
const PUNTA=(h="hand0")=>({t:"disco",p:h,r:4.6});
const POSES={
/* Piernas */
"Sentadilla goblet":{hip:[44,60],t:-72,ua:[72,76],fa:[-78,-74],th:[4,10],sh:[106,102],ft:[0,0],eq:[MANC("hand0",90,5),PISO()]},
"Sentadilla trasera":{hip:[44,60],t:-62,ua:[150,150],fa:[-30,-30],th:[4,10],sh:[106,102],ft:[0,0],eq:[{t:"disco",p:"nk",dp:[-3,-2],r:9},PISO()]},
"Sentadilla frontal":{hip:[44,60],t:-76,ua:[20,26],fa:[-160,-154],th:[4,10],sh:[106,102],ft:[0,0],eq:[{t:"disco",p:"nk",dp:[5,-1],r:8},PISO()]},
"Prensa":{hip:[44,66],t:-150,h:-150,ua:[80,84],fa:[20,24],th:[-62,-58],sh:[8,12],ft:[-80,-76],eq:[{t:"placa",p:"ank0",dp:[3,-3],ang:-80,l:12},{t:"paralela",a:"hip",b:"nk",lado:-1,ext:[6,2]},{t:"banco",a:"hip",da:[-6,4.5],b:"hip",db:[10,4.5]},{t:"poste",p:"hip",dp:[2,4.5]},PISO()],suelo:86},
"Sentadilla búlgara":{hip:[52,58],t:-84,ua:[92,94],fa:[90,90],th:[20,110],sh:[95,200],ft:[0,180],eq:[MANC("hand0",0,6),{t:"banco",a:"toe1",da:[-6,2.6],b:"ank1",db:[6,2.6]},{t:"poste",p:"ank1",dp:[-2,2.6]},PISO()]},
"Zancadas caminando":{hip:[50,58],t:-88,ua:[92,94],fa:[90,90],th:[12,112],sh:[92,165],ft:[0,10],eq:[MANC("hand0",0,6),PISO()]},
"Step-up al cajón":{hip:[46,50],t:-82,ua:[92,94],fa:[90,90],th:[20,100],sh:[100,95],ft:[0,0],eq:[MANC("hand0",0,6),{t:"caja",p:"ank0",dp:[-6,2.6],w:28},PISO()]},
"Peso muerto rumano":{hip:[34,44],t:-26,h:-30,ua:[100,96],fa:[104,98],th:[74,78],sh:[96,94],ft:[0,0],eq:[{t:"disco",p:"hand0",r:9},PISO()]},
"Peso muerto rumano a 1 pierna":{hip:[50,52],t:-8,h:-10,ua:[92,90],fa:[90,90],th:[92,178],sh:[90,180],ft:[0,90],eq:[MANC("hand0",0,6),PISO()]},
"Hip thrust":{hip:[50,56],t:-172,h:-178,ua:[0,4],fa:[-10,-6],th:[10,14],sh:[95,92],ft:[0,0],eq:[{t:"disco",p:"hip",dp:[0,-9],r:7},{t:"banco",a:"nk",da:[-10,4.5],b:"nk",db:[6,4.5]},{t:"poste",p:"nk",dp:[-2,4.5]},PISO()]},
"Puente glúteo 1 pierna":{hip:[50,60],t:160,h:-172,ua:[5,7],fa:[0,0],th:[-20,-20],sh:[95,-20],ft:[0,-20],eq:[PISO()]},
"Extensión de cuádriceps":{hip:[42,60],t:-95,ua:[95,95],fa:[20,20],th:[0,4],sh:[4,8],ft:[-70,-70],suelo:88,eq:[{t:"banco",a:"hip",da:[-8,4.5],b:"knee0",db:[0,4.5]},{t:"paralela",a:"hip",b:"nk",lado:-1,ext:[4,-6]},{t:"rueda",p:"ank0",dp:[0,-5],r:4},{t:"poste",p:"hip",dp:[4,4.5]},PISO()]},
"Curl femoral":{hip:[50,54],t:180,h:180,ua:[120,122],fa:[90,90],th:[0,2],sh:[-110,-104],ft:[-20,-20],suelo:82,eq:[{t:"paralela",a:"hip",b:"nk",lado:-1,ext:[18,4]},{t:"rueda",p:"ank0",dp:[3,3],r:4},{t:"poste",p:"hip",dp:[-4,4.5]},PISO()]},
"Elevación de gemelos":{hip:[50,52],t:-90,ua:[92,94],fa:[90,90],th:[90,90],sh:[90,90],ft:[55,55],suelo:110,eq:[MANC("hand0",0,6),{t:"caja",p:"toe0",dp:[-8,2.6],w:16},PISO()]},
"Salto al cajón":{hip:[36,46],t:-70,ua:[-30,-24],fa:[-30,-20],th:[-10,-4],sh:[100,96],ft:[10,10],suelo:98,eq:[{t:"caja",x:50,y:72,w:32,h:26},PISO()]},
"Sentadilla isométrica":{hip:[40,50],t:-40,ua:[40,44],fa:[10,14],th:[50,56],sh:[110,104],ft:[0,0],eq:[{t:"barra",a:"hand0",da:[0,-4],b:"hand0",db:[0,4]},PISO()]},
"Sentadilla hack":{hip:[48,62],t:-64,ua:[70,74],fa:[-66,-62],th:[6,12],sh:[106,100],ft:[-6,-6],eq:[{t:"banco",a:"hip",da:[-6,5],ang:-64,len:36},{t:"placa",p:"ank0",dp:[3,3],ang:-8,l:12}]},
"Peso muerto convencional":{hip:[38,62],t:-30,ua:[92,92],fa:[90,90],th:[15,20],sh:[100,98],ft:[0,0],eq:[{t:"disco",p:"hand0",r:12.5},PISO()]},
"Elevación de gemelos sentado":{hip:[40,56],t:-92,ua:[60,64],fa:[0,4],th:[0,3],sh:[90,90],ft:[40,40],suelo:91,eq:[{t:"rect",x:55,y:47,w:16,h:5},{t:"banco",a:"hip",da:[-10,4.5],b:"hip",db:[10,4.5]},{t:"poste",p:"hip",dp:[0,4.5]},{t:"caja",p:"toe0",dp:[-6,2.6],w:14},PISO()]},
"Abductores en máquina":{front:true,hip:[50,60],t:-90,sw:9,hw:6,ua:[100,80],fa:[60,120],th:[140,40],sh:[95,85],ft:[180,0],L:{th:15},eq:[{t:"rect",x:20,y:62,w:5,h:14},{t:"rect",x:75,y:62,w:5,h:14},{t:"banco",a:[30,62],b:[70,62]}]},
"Aductores en máquina":{front:true,hip:[50,60],t:-90,sw:9,hw:6,ua:[100,80],fa:[60,120],th:[140,40],sh:[95,85],ft:[180,0],L:{th:15},eq:[{t:"rect",x:32,y:62,w:5,h:14},{t:"rect",x:63,y:62,w:5,h:14},{t:"banco",a:[30,58],b:[70,58]}]},
"Patada de glúteo en polea":{hip:[50,50],t:-50,ua:[30,34],fa:[10,14],th:[160,92],sh:[160,90],ft:[90,0],eq:[{t:"poste",p:"hand0",dp:[3,-14]},{t:"linea",a:"ank0",b:"hand0",db:[3,0],bsuelo:true},PISO()]},
"Flexión de cadera en polea":{hip:[54,52],t:-92,ua:[95,96],fa:[60,60],th:[0,92],sh:[90,90],ft:[0,0],eq:[{t:"poste",p:[8,40]},{t:"linea",a:"ank0",b:[8,0],bsuelo:true},PISO()]},
/* Empuje */
"Press banca":{hip:[62,60],t:180,h:180,so:5,ua:[-90,-92],fa:[-90,-90],th:[4,6],sh:[95,95],ft:[0,0],eq:[{t:"disco",p:"hand0",r:8},{t:"paralela",a:"hip",b:"nk",lado:-1,ext:[8,12]},{t:"poste",p:"mid",dp:[0,4.5]},PISO()]},
"Press banca mancuernas":{hip:[62,60],t:180,h:180,so:5,ua:[-90,-92],fa:[-90,-90],th:[4,6],sh:[95,95],ft:[0,0],eq:[PUNTA(),{t:"paralela",a:"hip",b:"nk",lado:-1,ext:[8,12]},{t:"poste",p:"mid",dp:[0,4.5]},PISO()]},
"Press inclinado mancuernas":{hip:[56,66],t:-140,h:-140,so:6,ua:[-90,-92],fa:[-90,-90],th:[-6,0],sh:[92,94],ft:[0,0],eq:[PUNTA(),{t:"paralela",a:"hip",b:"nk",lado:-1,ext:[2,14]},{t:"banco",a:"hip",da:[-4,4.5],b:"hip",db:[16,4.5]},{t:"poste",p:"hip",dp:[6,4.5]},PISO()]},
"Press banca inclinada":{hip:[56,66],t:-140,h:-140,so:6,ua:[-90,-92],fa:[-90,-90],th:[-6,0],sh:[92,94],ft:[0,0],eq:[{t:"disco",p:"hand0",r:8},{t:"paralela",a:"hip",b:"nk",lado:-1,ext:[2,14]},{t:"banco",a:"hip",da:[-4,4.5],b:"hip",db:[16,4.5]},{t:"poste",p:"hip",dp:[6,4.5]},PISO()]},
"Cruce poleas pecho alto":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[105,75],fa:[-40,-140],th:[95,85],sh:[90,90],ft:[180,0],eq:[{t:"linea",a:"hand0",b:[6,0],bsuelo:true},{t:"linea",a:"hand1",b:[94,0],bsuelo:true},PISO()]},
"Aperturas":{front:true,hip:[50,66],t:-90,sw:9,hw:6,ua:[176,4],fa:[-166,-14],th:[100,80],sh:[90,90],ft:[180,0],L:{th:16},eq:[{t:"rect",x:39,y:24,w:22,h:46,rx:3},MANC("hand0",90,5),MANC("hand1",90,5)]},
"Press militar mancuernas":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[-160,-20],fa:[-95,-85],th:[95,85],sh:[90,90],ft:[180,0],eq:[MANC("hand0",0,5),MANC("hand1",0,5),PISO()]},
"Press militar barra":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[-165,-15],fa:[-92,-88],th:[95,85],sh:[90,90],ft:[180,0],eq:[{t:"barra",ab:"hands",x:10},PISO()]},
"Elevaciones laterales":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[176,4],fa:[180,0],th:[95,85],sh:[90,90],ft:[180,0],eq:[MANC("hand0",90,5),MANC("hand1",90,5),PISO()]},
"Fondos":{hip:[50,60],t:-76,h:-80,ua:[166,168],fa:[78,80],th:[96,98],sh:[160,160],ft:[100,100],eq:[{t:"barra",a:"hand0",da:[-16,1],b:"hand0",db:[10,1]},{t:"banco",a:"hand0",da:[-12,1],b:"hand0",db:[-12,32]},{t:"banco",a:"hand0",da:[6,1],b:"hand0",db:[6,32]}]},
"Tríceps en polea":{hip:[46,58],t:-84,ua:[92,94],fa:[66,70],th:[90,94],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"hand0",b:[76,6]},{t:"poste",p:[80,4]},PISO()]},
"Press francés":{hip:[62,60],t:180,h:180,ua:[-100,-102],fa:[170,172],th:[4,6],sh:[95,95],ft:[0,0],eq:[{t:"disco",p:"hand0",r:6},{t:"paralela",a:"hip",b:"nk",lado:-1,ext:[8,4]},{t:"poste",p:"mid",dp:[0,4.5]},PISO()]},
"Extensión de tríceps sobre la cabeza":{hip:[50,58],t:-90,ua:[-104,-100],fa:[140,138],th:[92,88],sh:[90,90],ft:[0,0],eq:[MANC("hand0",90,5),PISO()]},
"Mariposa (pec deck)":{front:true,hip:[50,62],t:-90,sw:9,hw:6,ua:[178,2],fa:[-90,-90],th:[100,80],sh:[90,90],ft:[180,0],L:{th:14},eq:[{t:"barra",a:"elb0",b:"hand0",db:[0,-4]},{t:"barra",a:"elb1",b:"hand1",db:[0,-4]},{t:"banco",a:[34,66],b:[66,66]}]},
"Cruce de poleas":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[118,62],fa:[66,114],th:[95,85],sh:[90,90],ft:[180,0],eq:[{t:"linea",a:"hand0",b:[6,4]},{t:"linea",a:"hand1",b:[94,4]},PISO()]},
"Press de pecho en máquina":{hip:[40,62],t:-95,ua:[8,10],fa:[0,0],th:[0,4],sh:[90,90],ft:[0,0],eq:[{t:"paralela",a:"hip",b:"nk",lado:-1,ext:[4,4]},{t:"banco",a:"hip",da:[-8,4.5],b:"hip",db:[14,4.5]},{t:"poste",p:"hip",dp:[2,4.5]},{t:"barra",a:"hand0",da:[2,-6],b:"hand0",db:[2,6]},{t:"poste",p:"hand0",dp:[2,6]},PISO()]},
"Press de hombro en máquina":{hip:[44,64],t:-92,ua:[-80,-84],fa:[-92,-92],th:[0,4],sh:[90,90],ft:[0,0],eq:[{t:"paralela",a:"hip",b:"nk",lado:-1,ext:[4,8]},{t:"banco",a:"hip",da:[-8,4.5],b:"hip",db:[14,4.5]},{t:"poste",p:"hip",dp:[2,4.5]},{t:"barra",a:"hand0",da:[-5,0],b:"hand0",db:[5,0]},PISO()]},
"Flexiones de brazos":{hip:[46,58],t:-20,h:-20,ua:[95,97],fa:[90,90],th:[165,166],sh:[165,166],ft:[90,90],eq:[PISO()]},
"Fondos en banco":{hip:[54,64],t:-95,ua:[150,152],fa:[92,92],th:[4,6],sh:[8,10],ft:[-80,-80],eq:[{t:"banco",a:"hand0",da:[-16,2.6],b:"hand0",db:[4,2.6]},{t:"poste",p:"hand0",dp:[-6,2.6]},PISO()]},
/* Tirón */
"Dominadas":{front:true,hip:[50,64],t:-90,sw:9,hw:5,ua:[160,20],fa:[-80,-100],th:[95,85],sh:[100,80],ft:[90,90],eq:[{t:"barra",ab:"hands",x:10}]},
"Jalón al pecho":{front:true,hip:[50,66],t:-90,sw:9,hw:6,ua:[150,30],fa:[-104,-76],th:[100,80],sh:[90,90],ft:[180,0],L:{th:11},eq:[{t:"barra",ab:"hands",x:6},{t:"linea",ab:"cable",l:12}]},
"Jalón agarre neutro":{hip:[44,64],t:-100,ua:[112,116],fa:[-66,-62],th:[0,4],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"hand0",db:[4,-30],b:"hand0"},{t:"rect",x:58,y:55,w:14,h:4},{t:"banco",a:"hip",da:[-10,4.5],b:"hip",db:[10,4.5]},{t:"poste",p:"hip",dp:[0,4.5]},PISO()]},
"Remo bajo":{hip:[30,62],t:-96,ua:[118,120],fa:[2,4],th:[-6,-2],sh:[12,14],ft:[-80,-80],suelo:76,eq:[{t:"linea",a:"hand0",b:"hand0",db:[40,0]},{t:"placa",p:"toe0",dp:[3,0],ang:-80,l:9},{t:"banco",a:"hip",da:[-10,4.5],b:"hip",db:[18,4.5]},{t:"poste",p:"hip",dp:[0,4.5]},PISO()]},
"Remo con barra":{hip:[34,46],t:-30,h:-34,ua:[112,110],fa:[72,74],th:[74,78],sh:[100,98],ft:[0,0],eq:[{t:"disco",p:"hand0",r:8},PISO()]},
"Remo con mancuerna a 1 brazo":{hip:[36,56],t:-12,h:-12,ua:[120,90],fa:[80,90],th:[100,90],sh:[90,180],ft:[0,180],eq:[MANC("hand0",0,6),{t:"banco",a:"toe1",da:[-2,2.6],b:"hand1",db:[4,2.6]},{t:"poste",p:"knee1",dp:[8,2.6]},PISO()]},
"Remo en máquina":{hip:[40,62],t:-86,ua:[160,162],fa:[0,2],th:[0,4],sh:[90,90],ft:[0,0],eq:[{t:"rect",x:54,y:36,w:5,h:18},{t:"barra",a:"hand0",da:[0,-6],b:"hand0",db:[0,6]},{t:"banco",a:"hip",da:[-10,4.5],b:"hip",db:[12,4.5]},{t:"poste",p:"hip",dp:[0,4.5]},PISO()]},
"Pull over en polea":{hip:[42,56],t:-72,ua:[50,54],fa:[50,54],th:[86,90],sh:[92,92],ft:[0,0],eq:[{t:"barra",a:"hand0",da:[-1,-5],b:"hand0",db:[1,5]},{t:"linea",a:"hand0",b:[92,6]},PISO()]},
"Face pull":{hip:[46,58],t:-92,ua:[182,184],fa:[-30,-28],th:[90,94],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"hand0",b:[96,20]},PISO()]},
"Hombro trasero en polea":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[178,2],fa:[180,0],th:[95,85],sh:[90,90],ft:[180,0],eq:[{t:"linea",a:"hand0",b:[92,52]},{t:"linea",a:"hand1",b:[8,52]},PISO()]},
"Encogimientos de trapecio":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[96,84],fa:[92,88],th:[95,85],sh:[90,90],ft:[180,0],eq:[MANC("hand0",90,5),MANC("hand1",90,5),{t:"flecha",p:"sho0",dp:[-2,-8]},{t:"flecha",p:"sho1",dp:[2,-8]},PISO()]},
"Curl barra Z":{hip:[50,58],t:-90,ua:[92,90],fa:[-50,-48],th:[92,88],sh:[90,90],ft:[0,0],eq:[{t:"disco",p:"hand0",r:5},PISO()]},
"Curl martillo":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[94,86],fa:[-84,88],th:[95,85],sh:[90,90],ft:[180,0],eq:[MANC("hand0",90,5),MANC("hand1",90,5),PISO()]},
"Curl con mancuernas":{hip:[50,58],t:-90,ua:[92,90],fa:[-50,90],th:[92,88],sh:[90,90],ft:[0,0],eq:[PUNTA(),PISO()]},
"Mariposa inversa (pec deck)":{front:true,hip:[50,62],t:-90,sw:9,hw:6,ua:[176,4],fa:[178,2],th:[100,80],sh:[90,90],ft:[180,0],L:{th:14},eq:[{t:"barra",a:"hand0",da:[0,-6],b:"hand0",db:[0,6]},{t:"barra",a:"hand1",da:[0,-6],b:"hand1",db:[0,6]},{t:"banco",a:[34,66],b:[66,66]}]},
"Curl en polea baja":{hip:[46,58],t:-90,ua:[92,90],fa:[-55,-50],th:[92,88],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"hand0",b:[88,0],bsuelo:true},{t:"poste",p:[90,60]},PISO()]},
"Curl predicador":{hip:[38,64],t:-88,ua:[50,52],fa:[-50,-48],th:[0,4],sh:[90,90],ft:[0,0],eq:[{t:"paralela",a:"sho0",b:"elb0",lado:1,off:3.5,ext:[-2,3]},{t:"poste",p:"elb0",dp:[2,4]},{t:"disco",p:"hand0",r:5},{t:"banco",a:"hip",da:[-10,4.5],b:"hip",db:[10,4.5]},{t:"poste",p:"hip",dp:[-2,4.5]},PISO()]},
"Remo en T":{hip:[34,46],t:-30,h:-34,ua:[104,104],fa:[80,82],th:[74,78],sh:[100,98],ft:[0,0],eq:[{t:"barra",a:"hand0",b:[4,94]},{t:"disco",p:"hand0",dp:[7,3],r:7},PISO()]},
"Dominadas asistidas":{hip:[48,62],t:-90,ua:[-80,-84],fa:[-98,-96],th:[80,84],sh:[170,172],ft:[180,180],eq:[{t:"barra",a:"hand0",da:[-6,0],b:"hand0",db:[6,0]},{t:"banco",a:"knee0",da:[3,4],b:"ank0",db:[-3,4]}]},
/* Core y agarre */
"Rueda abdominal":{hip:[40,56],t:-15,h:-15,ua:[60,62],fa:[60,62],th:[110,112],sh:[180,180],ft:[180,180],eq:[{t:"rueda",p:"hand0",r:6},PISO()]},
"Plancha frontal":{hip:[50,56],t:-8,h:-8,ua:[90,92],fa:[0,0],th:[172,172],sh:[172,172],ft:[90,90],eq:[PISO()]},
"Plancha lateral":{hip:[58,58],t:-168,h:-160,ua:[90,-96],fa:[180,-90],th:[13,13],sh:[13,13],ft:[13,13],eq:[PISO()]},
"Pallof press":{hip:[44,58],t:-90,ua:[0,2],fa:[0,2],th:[96,84],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"hand0",b:[90,30]},{t:"poste",p:[92,8]},PISO()]},
"Dead bug":{hip:[56,70],t:180,h:180,ua:[-90,200],fa:[-90,190],th:[-90,-12],sh:[0,-12],ft:[-90,-90],eq:[PISO()]},
"Bird dog":{hip:[36,56],t:-16,h:-16,ua:[-6,90],fa:[-6,90],th:[90,182],sh:[180,182],ft:[180,180],eq:[PISO()]},
"Elevación de piernas colgado":{hip:[44,60],t:-90,ua:[-90,-88],fa:[-90,-90],th:[0,2],sh:[0,2],ft:[-70,-70],eq:[{t:"barra",a:"hand0",da:[-7,0],b:"hand0",db:[7,0]}]},
"Farmer's carry":{front:true,hip:[50,56],t:-90,sw:9,hw:5,ua:[104,76],fa:[96,84],th:[96,84],sh:[90,90],ft:[180,0],eq:[{t:"pesa",p:"hand0"},{t:"pesa",p:"hand1"},PISO()]},
"Suitcase carry":{front:true,hip:[50,56],t:-90,sw:9,hw:5,ua:[100,60],fa:[92,70],th:[96,84],sh:[90,90],ft:[180,0],eq:[{t:"pesa",p:"hand0"},PISO()]},
"Colgado en barra":{front:true,hip:[50,66],t:-90,sw:9,hw:5,ua:[-100,-80],fa:[-92,-88],th:[94,86],sh:[90,90],ft:[90,90],eq:[{t:"barra",ab:"hands",x:10}]},
"Isométrico de cuello":{hip:[50,58],t:-90,ua:[20,92],fa:[-120,90],th:[92,88],sh:[90,90],ft:[0,0],eq:[PISO()]},
"Crunch en polea":{hip:[40,54],t:-40,h:20,ua:[60,62],fa:[-120,-118],th:[90,92],sh:[180,180],ft:[180,180],eq:[{t:"linea",a:"hand0",b:[86,4]},PISO()]},
"Giro ruso":{hip:[50,66],t:-120,h:-110,ua:[50,54],fa:[-10,-6],th:[-35,-30],sh:[40,44],ft:[0,0],eq:[{t:"disco",p:"hand0",r:6},PISO()]},
"Elevación de rodillas en paralelas":{hip:[44,62],t:-90,ua:[90,90],fa:[0,0],th:[-10,-6],sh:[90,90],ft:[0,0],eq:[{t:"rect",x:42,y:48,w:22,h:4},{t:"banco",a:[38,30],b:[38,96]}]},
"Espalda baja":{hip:[50,52],t:-40,h:-40,ua:[70,74],fa:[-150,-146],th:[128,130],sh:[128,130],ft:[60,60],eq:[{t:"paralela",a:"hip",b:"knee0",lado:-1,off:4.5,ext:[4,-10]},{t:"rueda",p:"ank0",dp:[-3,-3],r:3.2},{t:"paralela",a:"hip",b:"ank0",lado:-1,off:10,ext:[-4,4]},{t:"poste",p:"hip",dp:[6,8]},PISO()]},
/* para ejercicios propios sin dibujo: de pie con mancuernas */
"_":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[98,82],fa:[92,88],th:[95,85],sh:[90,90],ft:[180,0],eq:[MANC("hand0",90,5),MANC("hand1",90,5),PISO()]}
};
/* resuelve puntos con nombre ("hand0", "ank1", "hip"...) y desplazamientos (da, db, dp) */
function punto(J,v,d){
  let p=v;
  if(typeof v==="string"){
    const m=v.match(/^([a-z]+)(\d?)$/), k=m[1], i=+(m[2]||0);
    const T={hand:J.hand,elb:J.elb,knee:J.knee,ank:J.ank,sho:J.sho,toe:J.ft.map(f=>f[1]),hp:J.hp};
    p=T[k]?T[k][i]:J[k];
  }
  return d?[p[0]+d[0],p[1]+d[1]]:p;
}
function prep(P){
  const J=armar(P);
  P=Object.assign({},P);
  /* suelo: justo bajo el punto más bajo del cuerpo, salvo que la pose lo fije */
  /* (las extremidades tocan con su punta; tronco y cabeza, con la espalda o el costado) */
  const cuerpo=[...J.ank,...J.ft.map(f=>f[1]),...J.knee,...J.hand,...J.elb];
  const suelo=P.suelo??Math.max(...cuerpo.map(q=>q[1]+2.6),...[J.hip,J.nk,J.hd].map(q=>q[1]+4.5));
  cuerpo.push(J.hip,J.nk,J.hd);
  const xs=cuerpo.map(q=>q[0]);
  P.eq=(P.eq||[]).map(o=>{
    o=Object.assign({},o);
    if(o.p!=null) o.p=punto(J,o.p,o.dp);
    if(o.ab==="hands"){ const [a,b]=J.hand; o.a=[a[0]-(o.x||0),a[1]]; o.b=[b[0]+(o.x||0),b[1]] }
    else if(o.ab==="cable"){ const [a,b]=J.hand, c=[(a[0]+b[0])/2,(a[1]+b[1])/2]; o.a=c; o.b=[c[0],c[1]-(o.l||20)] }
    else{
      if(o.a!=null) o.a=punto(J,o.a,o.da);
      if(o.b!=null) o.b=punto(J,o.b,o.db);
      else if(o.a&&o.ang!=null) o.b=mv(o.a,o.ang,o.len);
    }
    if(o.bsuelo) o.b=[o.b[0],suelo-2.5];
    if(o.t==="placa"){ o.a=mv(o.p,o.ang,o.l); o.b=mv(o.p,o.ang+180,o.l); o.t="barra" }
    /* línea paralela a un tramo del cuerpo (respaldo, banco, apoyo): lado ±1, separación off, alargue ext */
    if(o.t==="paralela"){
      const d=Math.hypot(o.b[0]-o.a[0],o.b[1]-o.a[1]), v=[(o.b[0]-o.a[0])/d,(o.b[1]-o.a[1])/d];
      const n=[-v[1]*(o.lado||1),v[0]*(o.lado||1)], off=o.off??4.5, e=o.ext||[0,0];
      o.a=[o.a[0]+n[0]*off-v[0]*e[0],o.a[1]+n[1]*off-v[1]*e[0]];
      o.b=[o.b[0]+n[0]*off+v[0]*e[1],o.b[1]+n[1]*off+v[1]*e[1]];
      o.t="banco";
    }
    /* pata hasta el suelo */
    if(o.t==="poste"){ o.a=o.p; o.b=[o.p[0],suelo]; delete o.p; o.t="pata" }
    /* caja apoyada en el suelo, con la tapa en p */
    if(o.t==="caja"&&o.p){ o.x=f1(o.p[0]); o.y=f1(o.p[1]); o.h=f1(suelo-o.p[1]); delete o.p }
    return o;
  });
  /* el suelo cubre el cuerpo y los implementos que lo tocan */
  P.eq.forEach(o=>{ if(o.t==="pata") xs.push(o.a[0]); if(o.t==="caja") xs.push(o.x,o.x+o.w) });
  P.eq.forEach(o=>{ if(o.t==="piso"){ o.y=f1(o.y??suelo); o.x1=f1(o.x1??Math.min(...xs)-6); o.x2=f1(o.x2??Math.max(...xs)+6) } });
  return P;
}

/* Mapa del cuerpo: silueta y músculos propios, mitad izquierda reflejada. viewBox 0 0 200 420 */
const espejo=f=>f+`<g transform="translate(200,0) scale(-1,1)">${f}</g>`;
/* contorno de media silueta (de la nuca a la entrepierna, por fuera) */
const MEDIA=`M100 4 C88 4 82 14 82 28 C82 38 86 45 90 48 L90 54 C84 58 76 59 68 61 C58 64 53 72 52 84
 C50 98 48 110 47 124 C45 136 41 150 39 166 C38 178 37 188 36 196 C34 204 33 212 37 214 C41 215 43 208 44 202
 C45 196 47 188 49 180 C53 166 57 150 59 136 C61 124 63 112 65 102 C66 116 68 130 70 146 C71 160 70 172 69 184
 C67 200 66 220 67 240 C68 258 71 274 73 288 C72 306 71 324 74 344 C76 360 78 376 78 390 C77 398 74 404 76 408
 C82 411 92 411 96 407 C97 398 95 388 95 376 C95 356 97 336 97 318 C97 306 96 296 96 286 C97 266 98 246 99 228
 C99 222 100 218 100 218 Z`;
const M2=`transform="translate(200,0) scale(-1,1)"`;
/* el borde se dibuja ancho y después el relleno encima: queda solo el contorno exterior, sin costura al centro */
const SIL=`<path class="m-bor" d="${MEDIA}"/><path class="m-bor" ${M2} d="${MEDIA}"/><path class="m-sil" d="${MEDIA}"/><path class="m-sil" ${M2} d="${MEDIA}"/>`;

/* músculos de frente (mitad izquierda; los centrales van una sola vez) */
const FRENTE={
  "Cuello":{c:`<path d="M91 50 C95 54 105 54 109 50 L110 60 C104 63 96 63 90 60 Z"/>`},
  "Hombro":{m:`<path d="M68 63 C59 66 55 73 54 84 C54 92 56 98 58 101 C62 92 68 84 76 78 C78 70 75 64 68 63 Z"/>`},
  "Pecho":{m:`<path d="M79 66 C86 65 93 66 98 68 L98 98 C90 103 80 102 74 97 C70 92 70 84 74 78 C75 72 76 68 79 66 Z"/>`},
  "Bíceps":{m:`<path d="M57 105 C53 114 51 124 51 132 C54 135 58 135 60 132 C62 122 64 112 64 102 C61 102 59 103 57 105 Z"/>`},
  "Agarre":{m:`<path d="M49 140 C45 152 42 166 40 180 C42 183 45 183 47 181 C51 168 55 154 58 140 C55 138 52 138 49 140 Z"/>`},
  "Core":{m:`<path d="M72 104 C76 106 80 108 82 112 L84 160 C81 168 77 172 73 172 C72 156 72 140 71 124 C71 116 71 108 72 104 Z"/>`,
          c:`<path d="M87 104 C94 106 106 106 113 104 L114 158 C112 172 106 182 100 186 C94 182 88 172 86 158 Z"/>`},
  "Cuádriceps":{m:`<path d="M73 196 C78 192 88 196 94 206 C97 222 97 248 95 270 C94 278 90 282 85 282 C80 282 76 278 75 270 C71 250 70 222 73 196 Z"/>`},
  "Gemelos":{m:`<path d="M76 304 C79 298 84 298 86 304 C88 318 88 336 85 352 C83 356 79 356 78 352 C75 336 74 318 76 304 Z"/>`}
};
const ESPALDA={
  "Cuello":{c:`<path d="M91 48 C95 52 105 52 109 48 L110 58 C104 60 96 60 90 58 Z"/>`},
  "Trapecio":{c:`<path d="M100 54 C108 58 118 60 128 64 C122 70 114 76 107 84 L102.5 112 L100 116 L97.5 112 L93 84 C86 76 78 70 72 64 C82 60 92 58 100 54 Z"/>`},
  "Hombro":{m:`<path d="M68 63 C59 66 55 73 54 84 C54 92 56 98 58 101 C62 92 68 84 73 80 C72 72 72 66 68 63 Z"/>`},
  "Espalda":{m:`<path d="M75 76 C80 76 86 80 89 86 L94 116 L93 146 C88 152 82 156 76 158 C73 140 71 120 70 102 C70 90 72 82 75 76 Z"/>`,
             c:`<path d="M97 120 L100 124 L103 120 L106 150 C104 160 102 166 100 168 C98 166 96 160 94 150 Z"/>`},
  "Tríceps":{m:`<path d="M57 104 C53 114 51 124 51 132 C54 135 58 135 60 132 C62 122 64 112 65 102 C62 101 59 102 57 104 Z"/>`},
  "Agarre":{m:`<path d="M49 140 C45 152 42 166 40 180 C42 183 45 183 47 181 C51 168 55 154 58 140 C55 138 52 138 49 140 Z"/>`},
  "Glúteos":{m:`<path d="M74 176 C82 172 92 174 98 180 L98 210 C92 216 82 218 75 212 C70 204 70 188 74 176 Z"/>`},
  "Isquios":{m:`<path d="M74 220 C80 218 90 220 95 224 C97 240 96 258 94 274 C92 280 88 282 84 282 C80 282 77 278 76 272 C72 256 71 236 74 220 Z"/>`},
  "Gemelos":{m:`<path d="M75 296 C78 290 84 290 88 294 C93 302 94 318 90 332 C88 340 84 344 81 344 C77 342 75 334 74 324 C73 314 73 304 75 296 Z"/>`}
};
/* detalles de dibujo (no se tocan): líneas del abdomen y división del pecho */
const DET_F=`<path class="m-det" d="M100 106 V182 M88 122 H112 M87 140 H113 M87 158 H113"/>`;
const DET_E=`<path class="m-det" d="M100 60 V116"/>`;

function mapa(vista,estilo,sel){
  const Z=vista==="frente"?FRENTE:ESPALDA;
  let s="";
  for(const z in Z){
    const o=Z[z]; const on=sel.has(z);
    s+=`<g class="zn" data-zona="${z}" role="button" tabindex="0" aria-label="${z}" aria-pressed="${on}">${o.m?espejo(o.m):""}${o.c||""}</g>`;
  }
  return `<svg viewBox="0 0 200 420" class="mapa mapa-${estilo}" aria-label="Vista de ${vista==="frente"?"frente":"espalda"}">${SIL}${s}${vista==="frente"?DET_F:DET_E}</svg>`;
}

/* mini mapa (solo para mirar, no se toca): músculo con nivel 2 lleno, nivel 1 a medias */
function mini(vista,niveles,etiqueta){
  const Z=vista==="frente"?FRENTE:ESPALDA;
  let s="";
  for(const z in Z){
    const o=Z[z], n=niveles[z]||0;
    s+=`<g class="mz${n>=2?" l2":n?" l1":""}">${o.m?espejo(o.m):""}${o.c||""}</g>`;
  }
  return `<svg viewBox="0 0 200 420" class="mapa-mini" ${etiqueta?`role="img" aria-label="${etiqueta}"`:`aria-hidden="true"`}>${SIL}${s}</svg>`;
}

const cache=new Map();
return {
  tiene:n=>Object.prototype.hasOwnProperty.call(POSES,n),
  ejercicio(n,m){
    const k=n+"|"+(m||"");
    if(!cache.has(k)){
      const base=Object.prototype.hasOwnProperty.call(POSES,n)?POSES[n]:POSES._;
      cache.set(k,dibujar(prep(Object.assign({},base,{m:m||""})),"tecnico"));
    }
    return cache.get(k);
  },
  mapa:(vista,sel)=>mapa(vista,"tecnico",sel),
  mini,
  zonas:vista=>Object.keys(vista==="frente"?FRENTE:ESPALDA)
};
})();
