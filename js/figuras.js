"use strict";
/* Figuras de la app (estilo Técnico), dibujos propios en SVG, sin conexión.
   - FIGURAS.ejercicio(nombre, músculo): figura de un ejercicio. Cada pose se arma
     con ángulos de cada tramo del cuerpo y se centra sola en una caja de 100×100.
     Lo que no tiene pose (ejercicios propios) usa una figura de pie con mancuernas;
     el músculo que trabaja va siempre en dorado.
   - FIGURAS.mapa("frente"|"espalda", zonasElegidas): mapa del cuerpo para elegir zonas. */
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
  const sho=[fr?[nk[0]-sw,nk[1]+3]:nk, fr?[nk[0]+sw,nk[1]+3]:nk];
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
const PISO=(y,x1=4,x2=96)=>({t:"piso",x1,x2,y});
const MANC=(h="hand0",a=0,l=6)=>({t:"manc",p:h,a,l});
const POSES={
/* Piernas */
"Sentadilla goblet":{hip:[44,60],t:-72,ua:[72,76],fa:[-78,-74],th:[4,10],sh:[106,102],ft:[0,0],eq:[MANC("hand0",90,5),PISO(89,30,86)]},
"Sentadilla trasera":{hip:[44,60],t:-62,ua:[150,150],fa:[-30,-30],th:[4,10],sh:[106,102],ft:[0,0],eq:[{t:"disco",p:"nk",dp:[-3,-2],r:9},PISO(89,26,86)]},
"Sentadilla frontal":{hip:[44,60],t:-76,ua:[20,26],fa:[-160,-154],th:[4,10],sh:[106,102],ft:[0,0],eq:[{t:"disco",p:"nk",dp:[5,-1],r:8},PISO(89,26,86)]},
"Prensa":{hip:[44,66],t:-150,h:-150,ua:[80,84],fa:[20,24],th:[-62,-58],sh:[8,12],ft:[-80,-76],
  eq:[{t:"placa",p:"ank0",dp:[3,-3],ang:-80,l:12},{t:"banco",a:"hip",da:[3,7],ang:-150,len:32},{t:"banco",a:"hip",da:[-4,7],b:"hip",db:[14,7]},{t:"linea",a:"hip",da:[5,7],db:[5,26],b:"hip"}]},
"Sentadilla búlgara":{hip:[52,58],t:-84,ua:[92,94],fa:[90,90],th:[20,110],sh:[95,200],ft:[0,180],eq:[MANC("hand0",0,6),{t:"banco",a:[10,75],b:[36,75],pata:[[23,75],[23,91]]},PISO(91,6,90)]},
"Zancadas caminando":{hip:[50,58],t:-88,ua:[92,94],fa:[90,90],th:[12,112],sh:[92,165],ft:[0,40],eq:[MANC("hand0",0,6),PISO(88,14,90)]},
"Step-up al cajón":{hip:[46,50],t:-82,ua:[92,94],fa:[90,90],th:[20,100],sh:[100,95],ft:[0,30],eq:[MANC("hand0",0,6),{t:"caja",x:52,y:80,w:30,h:16},PISO(96,20,92)]},
"Peso muerto rumano":{hip:[34,44],t:-26,h:-30,ua:[100,96],fa:[104,98],th:[74,78],sh:[96,94],ft:[0,0],eq:[{t:"disco",p:"hand0",r:9},PISO(92,18,80)]},
"Peso muerto rumano a 1 pierna":{hip:[50,52],t:-8,h:-10,ua:[92,90],fa:[90,90],th:[92,178],sh:[90,180],ft:[0,90],eq:[MANC("hand0",0,6),PISO(97,30,72)]},
"Hip thrust":{hip:[50,56],t:-172,h:-178,ua:[0,4],fa:[-10,-6],th:[10,14],sh:[95,92],ft:[0,0],eq:[{t:"disco",p:"hip",dp:[0,-9],r:7},{t:"banco",a:[6,58],b:[26,58],pata:[[16,58],[16,83]]},PISO(83,6,86)]},
"Puente glúteo 1 pierna":{hip:[50,64],t:160,h:180,ua:[10,12],fa:[0,0],th:[-10,-16],sh:[80,-16],ft:[0,-16],eq:[PISO(82,4,96)]},
"Extensión de cuádriceps":{hip:[42,60],t:-95,ua:[95,95],fa:[20,20],th:[0,4],sh:[4,8],ft:[-70,-70],eq:[{t:"banco",a:[30,66],b:[62,66]},{t:"banco",a:[32,66],ang:-96,len:26},{t:"rueda",p:"ank0",dp:[0,-5],r:4},{t:"linea",a:[46,66],b:[46,88]}]},
"Curl femoral":{hip:[50,54],t:180,h:180,ua:[100,100],fa:[80,80],th:[0,2],sh:[-110,-104],ft:[-20,-20],eq:[{t:"banco",a:[12,61],b:[76,61],pata:[[44,61],[44,84]]},{t:"rueda",p:"ank0",dp:[3,3],r:4}]},
"Elevación de gemelos":{hip:[50,52],t:-90,ua:[92,94],fa:[90,90],th:[90,90],sh:[90,90],ft:[55,55],eq:[MANC("hand0",0,6),{t:"rect",x:50,y:101,w:22,h:6,rx:1},PISO(107,30,80)]},
"Salto al cajón":{hip:[36,46],t:-70,ua:[-30,-24],fa:[-30,-20],th:[-10,-4],sh:[100,96],ft:[10,10],eq:[{t:"caja",x:50,y:72,w:32,h:26},PISO(98,8,92)]},
"Sentadilla isométrica":{hip:[40,50],t:-40,ua:[40,44],fa:[10,14],th:[50,56],sh:[110,104],ft:[0,0],eq:[{t:"barra",a:"hand0",da:[0,-4],b:"hand0",db:[0,4]},PISO(94,20,84)]},
"Sentadilla hack":{hip:[48,62],t:-64,ua:[70,74],fa:[-66,-62],th:[6,12],sh:[106,100],ft:[-6,-6],eq:[{t:"banco",a:"hip",da:[-6,5],ang:-64,len:36},{t:"placa",p:"ank0",dp:[3,3],ang:-8,l:12}]},
"Peso muerto convencional":{hip:[38,62],t:-30,ua:[92,92],fa:[90,90],th:[15,20],sh:[100,98],ft:[0,0],eq:[{t:"disco",p:"hand0",r:11},PISO(90,20,86)]},
"Elevación de gemelos sentado":{hip:[40,56],t:-92,ua:[60,64],fa:[0,4],th:[0,3],sh:[90,90],ft:[40,40],eq:[{t:"rect",x:56,y:48,w:16,h:5},{t:"banco",a:[26,62],b:[50,62],pata:[[38,62],[38,89]]},{t:"rect",x:60,y:83,w:18,h:6,rx:1},PISO(89,22,88)]},
"Abductores en máquina":{front:true,hip:[50,60],t:-90,sw:9,hw:6,ua:[100,80],fa:[60,120],th:[140,40],sh:[95,85],ft:[180,0],L:{th:15},eq:[{t:"rect",x:20,y:62,w:5,h:14},{t:"rect",x:75,y:62,w:5,h:14},{t:"banco",a:[30,62],b:[70,62]}]},
"Aductores en máquina":{front:true,hip:[50,60],t:-90,sw:9,hw:6,ua:[100,80],fa:[60,120],th:[140,40],sh:[95,85],ft:[180,0],L:{th:15},eq:[{t:"rect",x:32,y:62,w:5,h:14},{t:"rect",x:63,y:62,w:5,h:14},{t:"banco",a:[30,58],b:[70,58]}]},
"Patada de glúteo en polea":{hip:[54,50],t:-55,ua:[30,34],fa:[10,14],th:[160,92],sh:[160,90],ft:[90,0],eq:[{t:"linea",a:"ank0",b:[6,94]},{t:"linea",a:[4,40],b:[4,96]},PISO(96,4,80)]},
"Flexión de cadera en polea":{hip:[54,52],t:-92,ua:[95,96],fa:[60,60],th:[0,92],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"ank0",b:[8,94]},{t:"linea",a:[6,40],b:[6,96]},PISO(96,4,80)]},
/* Empuje */
"Press banca":{hip:[62,60],t:180,h:180,ua:[-90,-92],fa:[-90,-90],th:[4,6],sh:[95,95],ft:[0,0],eq:[{t:"disco",p:"hand0",r:8},{t:"banco",a:[16,66],b:[70,66],pata:[[44,66],[44,86]]},PISO(86,8,92)]},
"Press banca mancuernas":{hip:[62,60],t:180,h:180,ua:[-90,-92],fa:[-90,-90],th:[4,6],sh:[95,95],ft:[0,0],eq:[MANC("hand0",0,6),{t:"banco",a:[16,66],b:[70,66],pata:[[44,66],[44,86]]},PISO(86,8,92)]},
"Press inclinado mancuernas":{hip:[58,68],t:-146,h:-150,ua:[-84,-96],fa:[-90,-94],th:[-4,2],sh:[88,92],ft:[0,0],
  eq:[MANC("hand0",0,6),{t:"banco",a:[64,76],b:[28,52]},{t:"banco",a:[64,76],b:[86,76]},PISO(96,20,96),{t:"linea",a:[60,78],b:[60,96]}]},
"Aperturas":{front:true,hip:[50,66],t:-90,sw:9,hw:6,ua:[176,4],fa:[-166,-14],th:[100,80],sh:[90,90],ft:[180,0],L:{th:16},eq:[{t:"rect",x:39,y:24,w:22,h:46,rx:3},MANC("hand0",90,5),MANC("hand1",90,5)]},
"Press militar mancuernas":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[-160,-20],fa:[-95,-85],th:[95,85],sh:[90,90],ft:[180,0],eq:[MANC("hand0",0,5),MANC("hand1",0,5),PISO(100,26,74)]},
"Press militar barra":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[-165,-15],fa:[-92,-88],th:[95,85],sh:[90,90],ft:[180,0],eq:[{t:"barra",ab:"hands",x:10},PISO(100,26,74)]},
"Elevaciones laterales":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[176,4],fa:[180,0],th:[95,85],sh:[90,90],ft:[180,0],eq:[MANC("hand0",90,5),MANC("hand1",90,5),PISO(100,26,74)]},
"Fondos":{hip:[50,58],t:-84,ua:[118,120],fa:[66,68],th:[100,100],sh:[140,140],ft:[100,100],eq:[{t:"barra",a:"hand0",da:[-14,1],b:"hand0",db:[10,1]},{t:"banco",a:"hand0",da:[-10,1],b:"hand0",db:[-10,40]},{t:"banco",a:"hand0",da:[6,1],b:"hand0",db:[6,40]}]},
"Tríceps en polea":{hip:[46,58],t:-84,ua:[92,94],fa:[66,70],th:[90,94],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"hand0",b:[76,6]},{t:"linea",a:[80,4],b:[80,100]},PISO(100,30,84)]},
"Press francés":{hip:[62,60],t:180,h:180,ua:[-100,-102],fa:[170,172],th:[4,6],sh:[95,95],ft:[0,0],eq:[{t:"disco",p:"hand0",r:6},{t:"banco",a:[16,66],b:[70,66],pata:[[44,66],[44,86]]},PISO(86,8,92)]},
"Extensión de tríceps sobre la cabeza":{hip:[50,58],t:-90,ua:[-104,-100],fa:[140,138],th:[92,88],sh:[90,90],ft:[0,0],eq:[MANC("hand0",90,5),PISO(100,30,72)]},
"Mariposa (pec deck)":{front:true,hip:[50,62],t:-90,sw:9,hw:6,ua:[178,2],fa:[-90,-90],th:[100,80],sh:[90,90],ft:[180,0],L:{th:14},eq:[{t:"barra",a:"elb0",b:"hand0",db:[0,-4]},{t:"barra",a:"elb1",b:"hand1",db:[0,-4]},{t:"banco",a:[34,66],b:[66,66]}]},
"Cruce de poleas":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[118,62],fa:[66,114],th:[95,85],sh:[90,90],ft:[180,0],eq:[{t:"linea",a:"hand0",b:[6,4]},{t:"linea",a:"hand1",b:[94,4]},PISO(100,26,74)]},
"Press de pecho en máquina":{hip:[40,62],t:-95,ua:[8,10],fa:[0,0],th:[0,4],sh:[90,90],ft:[0,0],eq:[{t:"banco",a:[34,68],ang:-96,len:36},{t:"banco",a:[28,68],b:[58,68]},{t:"barra",a:"hand0",da:[2,-6],b:"hand0",db:[2,6]},{t:"linea",a:"hand0",da:[2,6],b:"hand0",db:[2,32]}]},
"Press de hombro en máquina":{hip:[44,64],t:-92,ua:[-80,-84],fa:[-92,-92],th:[0,4],sh:[90,90],ft:[0,0],eq:[{t:"banco",a:[38,70],ang:-94,len:40},{t:"banco",a:[32,70],b:[62,70]},{t:"barra",a:"hand0",da:[-5,0],b:"hand0",db:[5,0]}]},
"Flexiones de brazos":{hip:[46,58],t:-25,h:-25,ua:[95,97],fa:[90,90],th:[165,166],sh:[165,166],ft:[90,90],eq:[PISO(78,2,98)]},
"Fondos en banco":{hip:[52,62],t:-95,ua:[115,118],fa:[95,95],th:[4,6],sh:[12,14],ft:[-70,-70],eq:[{t:"banco",a:"hand0",da:[-20,2],b:"hand0",db:[3,2]},{t:"linea",a:"hand0",da:[-9,2],b:"hand0",db:[-9,24]}]},
/* Tirón */
"Dominadas":{front:true,hip:[50,64],t:-90,sw:9,hw:5,ua:[160,20],fa:[-80,-100],th:[95,85],sh:[100,80],ft:[90,90],eq:[{t:"barra",ab:"hands",x:10}]},
"Jalón al pecho":{front:true,hip:[50,66],t:-90,sw:9,hw:6,ua:[150,30],fa:[-104,-76],th:[100,80],sh:[90,90],ft:[180,0],L:{th:11},eq:[{t:"barra",ab:"hands",x:6},{t:"linea",ab:"cable",l:12}]},
"Jalón agarre neutro":{hip:[44,64],t:-100,ua:[112,116],fa:[-66,-62],th:[0,4],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"hand0",db:[4,-30],b:"hand0"},{t:"rect",x:56,y:54,w:16,h:5},{t:"banco",a:[30,70],b:[56,70]}]},
"Remo bajo":{hip:[30,62],t:-96,ua:[118,120],fa:[2,4],th:[-6,-2],sh:[12,14],ft:[-80,-80],eq:[{t:"linea",a:"hand0",b:"hand0",db:[40,0]},{t:"placa",p:"toe0",dp:[3,0],ang:-80,l:9},{t:"banco",a:[16,68],b:[44,68]}]},
"Remo con barra":{hip:[34,46],t:-30,h:-34,ua:[112,110],fa:[72,74],th:[74,78],sh:[100,98],ft:[0,0],eq:[{t:"disco",p:"hand0",r:8},PISO(94,18,80)]},
"Remo con mancuerna a 1 brazo":{hip:[36,52],t:-4,h:-6,ua:[120,90],fa:[80,90],th:[100,92],sh:[90,180],ft:[0,180],eq:[MANC("hand0",0,6),{t:"banco",a:[8,76],b:[76,76],pata:[[42,76],[42,96]]},PISO(96,4,96)]},
"Remo en máquina":{hip:[40,62],t:-86,ua:[160,162],fa:[0,2],th:[0,4],sh:[90,90],ft:[0,0],eq:[{t:"rect",x:56,y:36,w:6,h:20},{t:"barra",a:"hand0",da:[0,-6],b:"hand0",db:[0,6]},{t:"banco",a:[28,68],b:[54,68]}]},
"Pull over en polea":{hip:[42,56],t:-72,ua:[50,54],fa:[50,54],th:[86,90],sh:[92,92],ft:[0,0],eq:[{t:"barra",a:"hand0",da:[-1,-5],b:"hand0",db:[1,5]},{t:"linea",a:"hand0",b:[92,6]},PISO(100,28,96)]},
"Face pull":{hip:[46,58],t:-92,ua:[182,184],fa:[-30,-28],th:[90,94],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"hand0",b:[96,20]},PISO(100,26,96)]},
"Hombro trasero en polea":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[178,2],fa:[180,0],th:[95,85],sh:[90,90],ft:[180,0],eq:[{t:"linea",a:"hand0",b:[92,52]},{t:"linea",a:"hand1",b:[8,52]},PISO(100,26,74)]},
"Encogimientos de trapecio":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[96,84],fa:[92,88],th:[95,85],sh:[90,90],ft:[180,0],eq:[MANC("hand0",90,5),MANC("hand1",90,5),{t:"flecha",p:"sho0",dp:[-2,-8]},{t:"flecha",p:"sho1",dp:[2,-8]},PISO(100,26,74)]},
"Curl barra Z":{hip:[50,58],t:-90,ua:[92,90],fa:[-50,-48],th:[92,88],sh:[90,90],ft:[0,0],eq:[{t:"disco",p:"hand0",r:5},PISO(100,30,72)]},
"Curl martillo":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[94,86],fa:[-84,88],th:[95,85],sh:[90,90],ft:[180,0],eq:[MANC("hand0",90,5),MANC("hand1",90,5),PISO(100,26,74)]},
"Curl con mancuernas":{hip:[50,58],t:-90,ua:[92,90],fa:[-50,90],th:[92,88],sh:[90,90],ft:[0,0],eq:[MANC("hand0",0,5),PISO(100,30,72)]},
"Mariposa inversa (pec deck)":{front:true,hip:[50,62],t:-90,sw:9,hw:6,ua:[176,4],fa:[178,2],th:[100,80],sh:[90,90],ft:[180,0],L:{th:14},eq:[{t:"barra",a:"hand0",da:[0,-6],b:"hand0",db:[0,6]},{t:"barra",a:"hand1",da:[0,-6],b:"hand1",db:[0,6]},{t:"banco",a:[34,66],b:[66,66]}]},
"Curl en polea baja":{hip:[46,58],t:-90,ua:[92,90],fa:[-55,-50],th:[92,88],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"hand0",b:[88,98]},{t:"linea",a:[90,60],b:[90,100]},PISO(100,28,92)]},
"Curl predicador":{hip:[38,64],t:-88,ua:[50,52],fa:[-50,-48],th:[0,4],sh:[90,90],ft:[0,0],eq:[{t:"banco",a:"sho0",da:[2,6],ang:50,len:20},{t:"disco",p:"hand0",r:5},{t:"banco",a:[26,70],b:[52,70]}]},
"Remo en T":{hip:[34,46],t:-30,h:-34,ua:[104,104],fa:[80,82],th:[74,78],sh:[100,98],ft:[0,0],eq:[{t:"barra",a:"hand0",b:[4,94]},{t:"disco",p:"hand0",dp:[7,3],r:7},PISO(94,4,80)]},
"Dominadas asistidas":{hip:[48,62],t:-90,ua:[-80,-84],fa:[-98,-96],th:[80,84],sh:[170,172],ft:[180,180],eq:[{t:"barra",a:"hand0",da:[-6,0],b:"hand0",db:[6,0]},{t:"rect",x:26,y:86,w:30,h:5}]},
/* Core y agarre */
"Rueda abdominal":{hip:[40,56],t:-15,h:-15,ua:[60,62],fa:[60,62],th:[110,112],sh:[180,180],ft:[180,180],eq:[{t:"rueda",p:"hand0",r:6},PISO(80.5,4,96)]},
"Plancha frontal":{hip:[50,56],t:-6,h:-6,ua:[90,92],fa:[0,0],th:[176,176],sh:[176,176],ft:[90,90],eq:[PISO(70,2,98)]},
"Plancha lateral":{hip:[58,58],t:-168,h:-160,ua:[90,-96],fa:[180,-90],th:[13,13],sh:[13,13],ft:[103,103],eq:[PISO(79,4,98)]},
"Pallof press":{hip:[44,58],t:-90,ua:[0,2],fa:[0,2],th:[96,84],sh:[90,90],ft:[0,0],eq:[{t:"linea",a:"hand0",b:[90,30]},{t:"linea",a:[92,8],b:[92,100]},PISO(100,26,94)]},
"Dead bug":{hip:[56,70],t:180,h:180,ua:[-90,200],fa:[-90,190],th:[-90,-12],sh:[0,-12],ft:[-90,-90],eq:[PISO(77,4,96)]},
"Bird dog":{hip:[36,56],t:-4,h:-10,ua:[-6,90],fa:[-6,90],th:[90,182],sh:[180,182],ft:[180,180],eq:[PISO(78,4,98)]},
"Elevación de piernas colgado":{hip:[44,60],t:-90,ua:[-90,-88],fa:[-90,-90],th:[0,2],sh:[0,2],ft:[-70,-70],eq:[{t:"barra",a:"hand0",da:[-7,0],b:"hand0",db:[7,0]}]},
"Farmer's carry":{front:true,hip:[50,56],t:-90,sw:9,hw:5,ua:[104,76],fa:[96,84],th:[96,84],sh:[90,90],ft:[180,0],eq:[{t:"pesa",p:"hand0"},{t:"pesa",p:"hand1"},PISO(100,24,76)]},
"Suitcase carry":{front:true,hip:[50,56],t:-90,sw:9,hw:5,ua:[100,60],fa:[92,70],th:[96,84],sh:[90,90],ft:[180,0],eq:[{t:"pesa",p:"hand0"},PISO(100,24,76)]},
"Colgado en barra":{front:true,hip:[50,66],t:-90,sw:9,hw:5,ua:[-100,-80],fa:[-92,-88],th:[94,86],sh:[90,90],ft:[90,90],eq:[{t:"barra",ab:"hands",x:10}]},
"Isométrico de cuello":{hip:[50,58],t:-90,ua:[20,92],fa:[-120,90],th:[92,88],sh:[90,90],ft:[0,0],eq:[PISO(100,30,72)]},
"Crunch en polea":{hip:[40,54],t:-40,h:20,ua:[60,62],fa:[-120,-118],th:[90,92],sh:[180,180],ft:[180,180],eq:[{t:"linea",a:"hand0",b:[86,4]},PISO(80,4,90)]},
"Giro ruso":{hip:[50,66],t:-120,h:-110,ua:[50,54],fa:[-10,-6],th:[-35,-30],sh:[40,44],ft:[0,0],eq:[{t:"disco",p:"hand0",r:6},PISO(72,26,96)]},
"Elevación de rodillas en paralelas":{hip:[44,62],t:-90,ua:[90,90],fa:[0,0],th:[-10,-6],sh:[90,90],ft:[0,0],eq:[{t:"rect",x:42,y:48,w:22,h:4},{t:"banco",a:[38,30],b:[38,96]}]},
/* para ejercicios propios sin dibujo: de pie con mancuernas */
"_":{front:true,hip:[50,58],t:-90,sw:9,hw:5,ua:[98,82],fa:[92,88],th:[95,85],sh:[90,90],ft:[180,0],eq:[MANC("hand0",90,5),MANC("hand1",90,5),PISO(100,26,74)]}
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
    if(o.t==="placa"){ o.a=mv(o.p,o.ang,o.l); o.b=mv(o.p,o.ang+180,o.l); o.t="barra" }
    return o;
  });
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
  mapa:(vista,sel)=>mapa(vista,"tecnico",sel)
};
})();
