"use strict";

/* ---------- definición de las rutinas ---------- */
const P=["peso","reps"], R=["reps"], S=["seg"], D=["peso","metros"];
const RUTINAS={
  s1:{nombre:"Sesión 1",sub:"Inferior + Push",ejercicios:[
    {n:"Salto al cajón",o:"4×3",c:R,d:120,t:"Aterrizaje silencioso, no la altura"},
    {n:"Sentadilla goblet",o:"4×5-6",c:P,d:165,t:"Mancuerna pegada al pecho, talones en el suelo"},
    {n:"Peso muerto rumano",o:"4×5-6",c:P,d:150,t:"Bisagra de cadera, rodillas fijas"},
    {n:"Press inclinado mancuernas",o:"4×8-10",c:P,d:105},
    {n:"Press militar mancuernas",o:"3×8-10",c:P,d:90},
    {n:"Fondos",o:"3×máx",c:R,d:90},
    {n:"Tríceps en polea",o:"3×12-15",c:P,d:60},
    {n:"Pallof press",o:"3×10 c/lado",c:P,d:60,t:"El objetivo es no girar"}]},
  s2:{nombre:"Sesión 2",sub:"Inferior + Pull",ejercicios:[
    {n:"Sentadilla búlgara",o:"4×8-10 c/pierna",c:P,d:105,t:"Paso largo, empuje con el talón"},
    {n:"Puente glúteo 1 pierna",o:"3×10-12 c/lado",c:P,d:60,t:"Sin arquear la lumbar"},
    {n:"Jalón al pecho",o:"4×8-10",c:P,d:105},
    {n:"Remo bajo",o:"4×12-15",c:P,d:90},
    {n:"Rueda abdominal",o:"3×8-12",c:R,d:60,t:"Pelvis metida, costillas abajo"},
    {n:"Farmer's carry",o:"3×40 m",c:D,d:60,t:"Sin muñequeras"},
    {n:"Plancha lateral",o:"3×30-45 s c/lado",c:S,d:45},
    {n:"Sentadilla isométrica",o:"3×45 s",c:S,d:60,t:"Posición de ataque"}]},
  s1c:{nombre:"Sesión 1 corta",sub:"40 minutos",ejercicios:[
    {n:"Salto al cajón",o:"2×3",c:R,d:90},
    {n:"Sentadilla goblet",o:"3×5-6",c:P,d:150},
    {n:"Peso muerto rumano",o:"3×8-10",c:P,d:120},
    {n:"Press inclinado mancuernas",o:"3×8",c:P,d:90},
    {n:"Pallof press",o:"2×10 c/lado",c:P,d:45}]},
  s2c:{nombre:"Sesión 2 corta",sub:"40 minutos",ejercicios:[
    {n:"Sentadilla búlgara",o:"3×8-10 c/pierna",c:P,d:105},
    {n:"Jalón al pecho",o:"3×8-10",c:P,d:90},
    {n:"Remo bajo",o:"3×12",c:P,d:90},
    {n:"Rueda abdominal",o:"2×10",c:R,d:60}]},
  libre:{nombre:"Sesión libre",sub:"Sin rutina guardada",ejercicios:[]}
};
const SERIES=o=>{const m=String(o).match(/^(\d+)×/);return m?+m[1]:3};

/* ---------- objetivo y descanso de cada ejercicio ----------
   Las rutinas base traen series×reps (o) y descanso en segundos (d). Las copias
   y las rutinas propias antiguas guardaron solo «4×»: lo que falte se toma del
   mismo ejercicio en las rutinas base (primero las largas). Sin dato: 90 s. */
const DESCANSO_STD=90;
const BASE_EJ={};
["s1","s2","s1c","s2c"].forEach(k=>RUTINAS[k].ejercicios.forEach(e=>{ if(!BASE_EJ[e.n]) BASE_EJ[e.n]=e }));
const repsDe=o=>{const m=String(o||"").match(/×\s*(.+)$/); return m?m[1].trim():""};
function objetivoDe(e){
  const reps=repsDe(e.o)||(BASE_EJ[e.n]?repsDe(BASE_EJ[e.n].o):"");
  const n=/^\d+×/.test(String(e.o||""))?SERIES(e.o):(e.sets?e.sets.length:3);
  return reps?n+"×"+reps:n+" serie"+(n===1?"":"s");
}
const descansoDe=e=>e&&e.d>0?+e.d:(e&&BASE_EJ[e.n]&&BASE_EJ[e.n].d)||DESCANSO_STD;
const mmss=t=>{t=Math.max(0,Math.round(t)); return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
/* al guardar una rutina se conservan las reps del objetivo y el descanso */
const ejDeRutina=(e,n)=>{const r={n:e.n,o:n+"×"+repsDe(e.o),c:e.c||TIPO.p}; if(e.d>0) r.d=+e.d; return r};
const UNI={peso:"",reps:"reps",seg:"seg",metros:"m"};
const etiqueta=c=>c==="peso"?unidad:UNI[c];

/* dibujos esquemáticos, 48×48, originales */
const FIG={
"Salto al cajón":`<rect class="eq" x="27" y="29" width="17" height="15" rx="1"/><circle class="hd" cx="13" cy="11" r="3"/><path class="s" d="M13 14 L15 23M14 17 L7 13M15 23 L21 26 L19 32M15 23 L20 31"/><path class="gr" d="M20 17 q7 -6 12 -1"/>`,
"Sentadilla goblet":`<circle class="hd" cx="17" cy="9" r="3"/><path class="s" d="M17 12 L20 25M20 25 L31 27 L30 44M25 44 L35 44M17 14 L12 18 L14 22"/><rect class="eqf" x="13" y="15" width="9" height="8" rx="2"/>`,
"Peso muerto rumano":`<circle class="hd" cx="10" cy="14" r="3"/><path class="s" d="M13 15 L27 20M27 20 L30 31 L29 44M24 44 L34 44M21 18 L22 31"/><path class="eq" d="M15 32 L29 32"/>`,
"Press inclinado mancuernas":`<path class="gr" d="M11 40 L31 24"/><circle class="hd" cx="12" cy="24" r="3"/><path class="s" d="M15 26 L28 36 L23 44M17 27 L18 16M24 32 L25 20"/><path class="eq" d="M13 15 L23 15M20 19 L30 19"/>`,
"Press militar mancuernas":`<circle class="hd" cx="24" cy="16" r="3.2"/><path class="s" d="M24 19 L24 32M24 32 L19 44M24 32 L29 44M24 22 L17 20 L17 12M24 22 L31 20 L31 12"/><rect class="eqf" x="12" y="7" width="10" height="4.5" rx="1.5"/><rect class="eqf" x="26" y="7" width="10" height="4.5" rx="1.5"/>`,
"Fondos":`<path class="gr" d="M11 24 L11 44M37 24 L37 44"/><path class="eq" d="M8 23 L40 23"/><circle class="hd" cx="24" cy="15" r="3"/><path class="s" d="M24 18 L24 30M24 30 L20 38 L26 40M24 21 L15 23M24 21 L33 23"/>`,
"Tríceps en polea":`<path class="eq" d="M30 4 L30 21"/><circle class="hd" cx="17" cy="13" r="3"/><path class="s" d="M17 16 L19 29M19 29 L15 44M19 29 L24 44M19 19 L25 24 L29 21"/>`,
"Pallof press":`<path class="gr" d="M43 8 L43 32"/><path class="eq" d="M33 19 L43 19"/><circle class="hd" cx="21" cy="12" r="3"/><path class="s" d="M21 15 L21 29M21 29 L16 44M21 29 L26 44M21 19 L33 19"/>`,
"Sentadilla búlgara":`<rect class="gr" x="29" y="29" width="15" height="3" rx="1"/><circle class="hd" cx="16" cy="11" r="3"/><path class="s" d="M16 14 L17 26M17 26 L14 35 L14 44M10 44 L19 44M17 26 L27 31 L33 29"/>`,
"Puente glúteo 1 pierna":`<path class="gr" d="M4 44 L44 44"/><circle class="hd" cx="9" cy="37" r="3"/><path class="s" d="M12 36 L23 28M23 28 L27 37 L25 44M23 28 L37 23"/>`,
"Jalón al pecho":`<path class="eq" d="M13 7 L35 7"/><path class="gr" d="M24 7 L24 3M19 33 L35 33"/><circle class="hd" cx="23" cy="18" r="3"/><path class="s" d="M23 21 L24 32M23 23 L16 10M23 23 L31 10M24 32 L18 37 L18 44"/>`,
"Remo bajo":`<path class="gr" d="M38 14 L38 34"/><path class="eq" d="M26 24 L38 24"/><circle class="hd" cx="13" cy="16" r="3"/><path class="s" d="M13 19 L15 31M15 31 L29 33 L35 28M14 22 L26 24"/>`,
"Rueda abdominal":`<path class="gr" d="M4 44 L44 44"/><circle class="eq" cx="36" cy="38" r="6"/><circle class="hd" cx="11" cy="29" r="3"/><path class="s" d="M14 30 L24 34M24 34 L22 43M14 30 L30 36"/>`,
"Farmer's carry":`<circle class="hd" cx="24" cy="11" r="3.2"/><path class="s" d="M24 14 L24 28M24 28 L19 41M24 28 L29 41M24 17 L17 18 L17 28M24 17 L31 18 L31 28"/><rect class="eqf" x="12" y="28" width="10" height="4.5" rx="1.5"/><rect class="eqf" x="26" y="28" width="10" height="4.5" rx="1.5"/>`,
"Plancha lateral":`<path class="gr" d="M4 43 L44 43"/><circle class="hd" cx="11" cy="21" r="3"/><path class="s" d="M14 23 L39 39M14 23 L12 33 L9 43M16 19 L17 9"/>`,
"Sentadilla isométrica":`<path class="eq" d="M31 13 L40 13"/><circle class="hd" cx="17" cy="12" r="3"/><path class="s" d="M17 15 L22 26M22 26 L31 29 L29 43M25 43 L35 43M18 18 L25 21 L31 15"/>`,
"Dominadas":`<path class="eq" d="M10 7 L38 7"/><circle class="hd" cx="24" cy="18" r="3"/><path class="s" d="M24 21 L24 33M24 33 L20 43M24 33 L28 43M24 22 L17 9M24 22 L31 9"/>`,
"Colgado en barra":`<path class="eq" d="M10 7 L38 7"/><circle class="hd" cx="24" cy="17" r="3"/><path class="s" d="M24 20 L24 36M24 36 L21 44M24 36 L27 44M24 20 L21 9M24 20 L27 9"/>`,
"Press banca":`<rect class="gr" x="8" y="31" width="32" height="3" rx="1"/><circle class="hd" cx="12" cy="26" r="3"/><path class="s" d="M15 28 L30 30 L34 42M18 28 L18 19M28 29 L28 19"/><path class="eq" d="M12 17 L34 17"/>`,
"Remo con barra":`<circle class="hd" cx="11" cy="15" r="3"/><path class="s" d="M14 16 L28 21M28 21 L31 32 L30 44M25 44 L35 44M21 19 L21 27"/><path class="eq" d="M14 28 L28 28"/>`,
"Curl barra Z":`<circle class="hd" cx="24" cy="12" r="3.2"/><path class="s" d="M24 15 L24 31M24 31 L20 44M24 31 L28 44M24 18 L18 27 L20 21M24 18 L30 27 L28 21"/><path class="eq" d="M17 20 L31 20"/>`,
"Elevaciones laterales":`<circle class="hd" cx="24" cy="12" r="3.2"/><path class="s" d="M24 15 L24 31M24 31 L20 44M24 31 L28 44M24 18 L13 20M24 18 L35 20"/><rect class="eqf" x="5" y="18" width="9" height="4.5" rx="1.5"/><rect class="eqf" x="34" y="18" width="9" height="4.5" rx="1.5"/>`,
"Plancha frontal":`<path class="gr" d="M4 43 L44 43"/><circle class="hd" cx="11" cy="25" r="3"/><path class="s" d="M14 27 L39 38M14 27 L12 36 L8 43M39 38 L41 43M25 32 L23 43"/>`,
"Hip thrust":`<rect class="gr" x="4" y="26" width="13" height="3" rx="1"/><circle class="hd" cx="10" cy="22" r="3"/><path class="s" d="M13 24 L26 28M26 28 L33 37 L32 44M28 44 L38 44"/><path class="eq" d="M21 26 L31 26"/>`,
"Zancadas caminando":`<circle class="hd" cx="20" cy="10" r="3"/><path class="s" d="M20 13 L21 25M21 25 L32 31 L31 43M27 43 L37 43M21 25 L13 34 L10 43M7 43 L16 43"/>`,
"Prensa":`<path class="gr" d="M5 38 L22 38"/><circle class="hd" cx="10" cy="31" r="3"/><path class="s" d="M13 32 L24 34M24 34 L32 27 L38 31"/><path class="eq" d="M34 17 L44 33"/>`,
"Mariposa (pec deck)":`<path class="eq" d="M11 18 L11 32M37 18 L37 32"/><circle class="hd" cx="24" cy="11" r="3.4"/><path class="s" d="M24 15 L24 32M24 19 C18 19 15 22 15 26M24 19 C30 19 33 22 33 26"/><path class="gr" d="M14 38 L34 38"/>`,
"Mariposa inversa (pec deck)":`<path class="eq" d="M16 33 L32 33"/><circle class="hd" cx="24" cy="11" r="3.4"/><path class="s" d="M24 15 L24 30M24 19 C18 19 14 21 11 25M24 19 C30 19 34 21 37 25"/><path class="gr" d="M14 39 L34 39"/>`,
"Cruce de poleas":`<path class="eq" d="M7 8 L19 22M41 8 L29 22"/><circle class="hd" cx="24" cy="13" r="3.4"/><path class="s" d="M24 17 L24 31M24 20 L19 22M24 20 L29 22M24 31 L20 41M24 31 L28 41"/><path class="gr" d="M13 43 L35 43"/>`,
"Curl en polea baja":`<path class="gr" d="M7 42 L41 42"/><circle class="eqf" cx="12" cy="38" r="3"/><path class="eq" d="M12 35 L27 23"/><circle class="hd" cx="28" cy="11" r="3.4"/><path class="s" d="M28 15 L28 30M28 30 L24 42M28 30 L32 42M28 19 L24 25 L27 23"/>`,
"Flexión de cadera en polea":`<path class="gr" d="M6 42 L42 42"/><circle class="eqf" cx="10" cy="38" r="3"/><path class="eq" d="M10 35 L22 21"/><circle class="hd" cx="31" cy="11" r="3.4"/><path class="s" d="M31 15 L29 28M29 28 L33 42M29 28 L20 27 L22 21"/>`,
"_":`<circle class="eqf" cx="11" cy="24" r="5"/><circle class="eqf" cx="37" cy="24" r="5"/><path class="eq" d="M16 24 L32 24"/>`
};

/* biblioteca: p=peso+reps, r=reps, s=segundos, d=peso+metros */
const TIPO={p:P,r:R,s:S,d:D};
const BIBLIOTECA=[
["Piernas",[["Sentadilla goblet","p","Cuádriceps"],["Sentadilla trasera","p","Cuádriceps"],
  ["Sentadilla frontal","p","Cuádriceps"],["Prensa","p","Cuádriceps"],
  ["Sentadilla búlgara","p","Glúteos"],["Zancadas caminando","p","Cuádriceps"],
  ["Step-up al cajón","p","Glúteos"],["Peso muerto rumano","p","Isquios"],
  ["Peso muerto rumano a 1 pierna","p","Isquios"],["Hip thrust","p","Glúteos"],
  ["Puente glúteo 1 pierna","p","Glúteos"],["Extensión de cuádriceps","p","Cuádriceps"],
  ["Curl femoral","p","Isquios"],["Elevación de gemelos","p","Gemelos"],
  ["Salto al cajón","r","Cuádriceps"],["Sentadilla isométrica","s","Cuádriceps"],
  ["Sentadilla hack","p","Cuádriceps"],["Peso muerto convencional","p","Isquios"],
  ["Elevación de gemelos sentado","p","Gemelos"],["Abductores en máquina","p","Glúteos"],
  ["Aductores en máquina","p","Glúteos"],["Patada de glúteo en polea","p","Glúteos"],
  ["Flexión de cadera en polea","p","Cuádriceps"]]],
["Empuje",[["Press banca","p","Pecho"],["Press banca mancuernas","p","Pecho"],
  ["Press inclinado mancuernas","p","Pecho"],["Aperturas","p","Pecho"],
  ["Press militar mancuernas","p","Hombro"],["Press militar barra","p","Hombro"],
  ["Elevaciones laterales","p","Hombro"],["Fondos","r","Tríceps"],["Tríceps en polea","p","Tríceps"],
  ["Press francés","p","Tríceps"],["Extensión de tríceps sobre la cabeza","p","Tríceps"],
  ["Mariposa (pec deck)","p","Pecho"],["Cruce de poleas","p","Pecho"],
  ["Press de pecho en máquina","p","Pecho"],["Press de hombro en máquina","p","Hombro"],
  ["Flexiones de brazos","r","Pecho"],["Fondos en banco","r","Tríceps"]]],
["Tirón",[["Dominadas","r","Espalda"],["Jalón al pecho","p","Espalda"],["Jalón agarre neutro","p","Espalda"],
  ["Remo bajo","p","Espalda"],["Remo con barra","p","Espalda"],["Remo con mancuerna a 1 brazo","p","Espalda"],
  ["Remo en máquina","p","Espalda"],["Pull over en polea","p","Espalda"],["Face pull","p","Hombro"],
  ["Hombro trasero en polea","p","Hombro"],["Encogimientos de trapecio","p","Trapecio"],
  ["Curl barra Z","p","Bíceps"],["Curl martillo","p","Bíceps"],["Curl con mancuernas","p","Bíceps"],
  ["Mariposa inversa (pec deck)","p","Hombro"],["Curl en polea baja","p","Bíceps"],
  ["Curl predicador","p","Bíceps"],["Remo en T","p","Espalda"],["Dominadas asistidas","r","Espalda"]]],
["Core y agarre",[["Rueda abdominal","r","Core"],["Plancha frontal","s","Core"],["Plancha lateral","s","Core"],
  ["Pallof press","p","Core"],["Dead bug","r","Core"],["Bird dog","r","Core"],
  ["Elevación de piernas colgado","r","Core"],["Farmer's carry","d","Agarre"],
  ["Suitcase carry","d","Agarre"],["Colgado en barra","s","Agarre"],["Isométrico de cuello","s","Cuello"],
  ["Crunch en polea","p","Core"],["Giro ruso","p","Core"],
  ["Elevación de rodillas en paralelas","r","Core"]]]
];
const SECTORES=["Cuádriceps","Glúteos","Isquios","Gemelos","Pecho","Hombro","Tríceps","Espalda","Bíceps","Trapecio","Core","Agarre","Cuello"];
const sectorDe=n=>{const p=misEjercicios.find(e=>e.n===n); if(p) return p.m||"";
  for(const[,ls]of BIBLIOTECA){const h=ls.find(([x])=>x===n); if(h) return h[2]} return ""};

/* zona del cuerpo de una rutina, deducida de sus ejercicios */
const ZONA_DE={Cuádriceps:"Inferior",Glúteos:"Inferior",Isquios:"Inferior",Gemelos:"Inferior",
  Pecho:"Superior",Hombro:"Superior",Tríceps:"Superior",Espalda:"Superior",Bíceps:"Superior",Trapecio:"Superior",
  Core:"Core",Agarre:"Core",Cuello:"Core"};
const ZONAS=["Inferior","Superior","Core","Mixta","Sin ejercicios"];
function zonaRutina(r){
  const ejs=(r&&r.ejercicios)||[];
  if(!ejs.length) return "Sin ejercicios";
  const cuenta={};
  let clasificados=0;
  ejs.forEach(e=>{const z=ZONA_DE[sectorDe(e.n)]; if(z){cuenta[z]=(cuenta[z]||0)+1; clasificados++}});
  if(!clasificados) return "Mixta";
  const [zona,n]=Object.entries(cuenta).sort((a,b)=>b[1]-a[1])[0];
  return n/clasificados>=0.6 ? zona : "Mixta";          // una zona domina, o es mixta
}
const BASES=["s1","s2","s1c","s2c"];
const basesVisibles=()=>BASES.filter(k=>!basesOcultas.includes(k));
/* tus rutinas y las base se clasifican con el mismo criterio */
function todasLasRutinas(){
  return rutinasPropias.map(r=>({...r,clave:"c:"+r.id,base:false}))
    .concat(basesVisibles().map(k=>({...RUTINAS[k],id:k,clave:k,base:true})));
}
function porZona(lista){
  const g=new Map();
  lista.forEach(r=>{const z=zonaRutina(r); if(!g.has(z)) g.set(z,[]); g.get(z).push(r)});
  return ZONAS.filter(z=>g.has(z)).map(z=>({zona:z,items:g.get(z)}));
}
const normal=t=>String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");

/* una pista de técnica por ejercicio */
const TIP={
"Sentadilla goblet":"Mancuerna pegada al pecho, talones clavados en el suelo",
"Sentadilla trasera":"Rodillas hacia las puntas de los pies, pecho arriba",
"Sentadilla frontal":"Codos altos, torso vertical",
"Prensa":"No bloquees las rodillas arriba",
"Sentadilla búlgara":"Paso largo, empuja con el talón de adelante",
"Zancadas caminando":"Rodilla trasera casi al suelo, torso recto",
"Step-up al cajón":"Sube con el talón, sin impulsarte con la pierna de atrás",
"Peso muerto rumano":"Bisagra de cadera, rodillas con flexión fija",
"Peso muerto rumano a 1 pierna":"Cadera cuadrada, no la abras al bajar",
"Hip thrust":"Mentón al pecho, aprieta un segundo arriba",
"Puente glúteo 1 pierna":"Empuja con el talón, sin arquear la lumbar",
"Extensión de cuádriceps":"Baja controlado, no sueltes el peso",
"Curl femoral":"Cadera pegada al banco todo el recorrido",
"Elevación de gemelos":"Rango completo y pausa arriba",
"Salto al cajón":"Aterrizaje silencioso: importa cómo caes, no la altura",
"Sentadilla isométrica":"Posición de ataque: rodillas y codos flectados",
"Press banca":"Escápulas juntas y pies firmes en el suelo",
"Press banca mancuernas":"Baja hasta sentir el pecho, sin rebotar",
"Press inclinado mancuernas":"Codos a 45°, no completamente abiertos",
"Aperturas":"Codos levemente flectados y fijos todo el movimiento",
"Press militar mancuernas":"Costillas abajo, no arquees la espalda",
"Press militar barra":"Aprieta glúteos y pasa la barra cerca de la cara",
"Elevaciones laterales":"Liviano, sube solo hasta la altura del hombro",
"Fondos":"Hasta donde aguante la técnica, no al fallo total",
"Tríceps en polea":"Codos pegados al cuerpo, mueve solo el antebrazo",
"Press francés":"Codos quietos apuntando al techo",
"Extensión de tríceps sobre la cabeza":"Codos cerca de las orejas",
"Dominadas":"Pecho al frente, sin balanceo",
"Jalón al pecho":"Lleva los codos al bolsillo, no tires con los brazos",
"Jalón agarre neutro":"Baja los hombros antes de empezar a tirar",
"Remo bajo":"Pecho arriba, no redondees la espalda",
"Remo con barra":"Torso casi paralelo al suelo, barra al ombligo",
"Remo con mancuerna a 1 brazo":"Tira con el dorsal, sin girar el torso",
"Remo en máquina":"Aprieta las escápulas al final del recorrido",
"Pull over en polea":"Brazos casi rectos, el movimiento sale del dorsal",
"Face pull":"Manos a la altura de las orejas, peso liviano",
"Hombro trasero en polea":"Liviano, sin ayudarte con el trapecio",
"Encogimientos de trapecio":"Solo sube y baja, no gires los hombros",
"Curl barra Z":"Codos fijos al costado del cuerpo",
"Curl martillo":"Codo adelante y palmas enfrentadas",
"Curl con mancuernas":"Sin impulso de cadera",
"Rueda abdominal":"Pelvis metida y costillas abajo; para antes de arquearte",
"Plancha frontal":"Cadera en línea, no la dejes caer",
"Plancha lateral":"Codo bajo el hombro y cadera arriba",
"Pallof press":"El objetivo es no girar, no empujar",
"Dead bug":"Lumbar pegada al suelo todo el rato",
"Bird dog":"Sin rotar la cadera al estirar",
"Elevación de piernas colgado":"Sube con el abdomen, no con las piernas",
"Farmer's carry":"Sin muñequeras: el agarre es el punto",
"Suitcase carry":"No te inclines hacia el lado del peso",
"Colgado en barra":"Hombros activos y respira",
"Isométrico de cuello":"Presión suave, cuatro direcciones",
"Sentadilla hack":"Espalda pegada al respaldo, baja controlado",
"Peso muerto convencional":"Barra rozando las canillas, espalda neutra",
"Elevación de gemelos sentado":"Pausa arriba, baja hasta estirar del todo",
"Abductores en máquina":"Abre sin despegar la espalda del respaldo",
"Aductores en máquina":"Cierra controlado, sin golpear las placas",
"Patada de glúteo en polea":"Empuja con el talón, sin arquear la espalda",
"Flexión de cadera en polea":"Rodilla al pecho como en la pedaleada, torso firme",
"Mariposa (pec deck)":"Codos a la altura del pecho, junta sin golpear",
"Cruce de poleas":"Codos algo flexionados, cruza al frente y abre lento",
"Press de pecho en máquina":"Omóplatos apoyados, no bloquees los codos",
"Press de hombro en máquina":"Costillas abajo, sube sin encoger el cuello",
"Flexiones de brazos":"Cuerpo en tabla, codos a 45 grados",
"Fondos en banco":"Hombros abajo, baja hasta 90 grados de codo",
"Mariposa inversa (pec deck)":"Abre con los codos, aprieta entre los omóplatos",
"Curl en polea baja":"Codos pegados al cuerpo, sin balanceo",
"Curl predicador":"Apoya el tríceps, no extiendas del todo abajo",
"Remo en T":"Pecho apoyado, lleva los codos hacia atrás",
"Dominadas asistidas":"Hombros abajo antes de empezar a tirar",
"Crunch en polea":"Enrolla la columna, no tires con los brazos",
"Giro ruso":"Gira desde el tronco, pies y cadera firmes",
"Elevación de rodillas en paralelas":"Sube sin balancearte, baja lento"
};
const tip=n=>TIP[n]||"Controla la bajada y evita el impulso";
const figura=n=>`<span class="fig" aria-hidden="true"><svg viewBox="0 0 48 48"><g data-fit="${esc(n)}">${FIG[n]||FIG._}</g></svg></span>`;
/* centra cada dibujo dentro de su caja según su propio alto y ancho reales */
const FIT={};
function centrarFiguras(){
  document.querySelectorAll(".fig svg > g[data-fit]").forEach(g=>{
    const k=g.dataset.fit;
    if(FIT[k]){ g.setAttribute("transform",FIT[k]); return }
    let b; try{ b=g.getBBox() }catch(err){ return }
    if(!b||!b.width||!b.height) return;
    const tr="translate("+(24-(b.x+b.width/2)).toFixed(2)+" "+(24-(b.y+b.height/2)).toFixed(2)+")";
    FIT[k]=tr; g.setAttribute("transform",tr);
  });
}

/* ---------- estado ---------- */
let exportando=false, importando=false;
let versionNueva=false, versionApp="";   // ver «versión nueva» al final
let vista="inicio", sesion=null, historial=[], unidad="kg", detalle=null, claveVista=null, busqueda="", reordenar=false, rutinasPropias=[], panelRut=false, filtroSector="", modoEdicion=false, basesOcultas=[],
  misEjercicios=[], nuevoEj=null, gruposRut=[], zonasSel=new Set(),
  finArmado=false;

/* ---------- confirmaciones ----------
   Todo lo que borra o descarta pide confirmar en una franja en la barra de abajo,
   al alcance del pulgar, con dos botones claros. Se queda hasta que eliges: no se
   esfuma como un aviso. Tocar otra vez el mismo botón también confirma (el doble
   toque de siempre); cualquier otro toque, atrás o cambiar de pantalla la cancela. */
let confirma=null;      // {clave, texto (HTML ya escapado), si, no, accion, alNo, vista}
const armado=clave=>!!confirma&&confirma.clave===clave;
function confirmar(clave,o,accion){
  if(armado(clave)){ confirma=null; accion(); return }        // segundo toque en el mismo botón
  confirma=null;
  confirma={clave,texto:o.texto,si:o.si||"Sí",no:o.no||"Cancelar",alNo:o.alNo||null,accion,vista};
  render();
}
function pintarConfirma(bin){
  bin.innerHTML=`<div class="conf" role="alertdialog" aria-labelledby="confTxt" aria-live="assertive">
    <p id="confTxt">${confirma.texto}</p>
    <div class="fin-btns"><button class="btn ghost" id="confNo">${esc(confirma.no)}</button>
      <button class="btn" id="confSi">${esc(confirma.si)}</button></div></div>`;
}
const pl=(n,uno,varios)=>n+" "+(n===1?uno:varios);

/* ---------- almacenamiento: ver js/almacen.js (solo en el teléfono, sin nube) ---------- */

/* sesión en curso: se reescribe en cada cambio para que nada se pierda
   si el navegador descarta la pestaña o cierras la app a mitad del entrenamiento */
// solo escribe; nunca borra por sí sola, o al abrir la app sin sesión activa
// se perdería justo la que quedó a medias
const hayAvance=s=>!!s&&s.ejercicios.some(e=>e.sets.some(x=>
  x.ok||e.c.some(c=>x[c]!=null&&String(x[c]).trim()!=="")));
// una sesión empezada se guarda aunque todavía no tenga series anotadas:
// salir a mirar el historial o crear un ejercicio no debe perderla
const sesionViva=s=>!!s&&!s.editando&&!s.armando&&!!(s.ejercicios&&s.ejercicios.length);
function guardarCurso(voluntaria){
  if(sesionViva(sesion)) lsCurso({...sesion,salidaOk:!!voluntaria});
}
/* salir con Pausar o con la flecha es voluntario; cualquier otra interrupción
   (la pestaña que el teléfono descarta) se cuenta al volver a abrir */
function pausarSesion(){ guardarCurso(true) }
/* recargar a mano no es que la app se haya cerrado sola. Una pestaña que el
   teléfono descartó y se recarga sola trae document.wasDiscarded: esa sí cuenta */
function fueRecargaManual(){
  try{
    if(document.wasDiscarded) return false;
    const n=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];
    return !!n&&n.type==="reload";
  }catch(e){ return false }
}
function contarCorte(){
  const c=lsCurso();
  if(!c||!c.ejercicios||!c.ejercicios.length||c.salidaOk) return;
  if(fueRecargaManual()) return;
  c.cortes=(c.cortes||0)+1; c.salidaOk=true;
  lsCurso(c);
  lsCortes(lsCortes()+1);
}
const cortesTotal=()=>lsCortes();
function borrarCurso(){ lsCurso(null) }
function leerCurso(){
  try{
    const s=lsCurso();
    return s&&s.ejercicios&&s.ejercicios.length?s:null;
  }catch(e){return null}
}

async function guardarRutina(nombre,lista){
  const src=lista||(sesion?sesion.ejercicios:[]);     // una sesión en curso, o una ya guardada
  const r={id:"r"+Date.now(),nombre:nombre,ts:Date.now(),
    ejercicios:src.map(e=>ejDeRutina(e,(e.sets&&e.sets.length)||3))};
  rutinasPropias.unshift(r); rutinasPropias.forEach((x,i)=>{x.orden=i}); lsRut(rutinasPropias);
  avisar("Rutina «"+nombre+"» guardada");
}
/* el editor trabaja sobre una copia en memoria: nada se escribe hasta «Guardar».
   Una copia de una rutina base es un borrador (sesion.borrador) que no existe en
   tus rutinas hasta guardarlo; salir sin guardar no deja copias sobrantes */
const firmaEditor=s=>JSON.stringify([String(s.nombre||"").trim(),s.ejercicios.map(e=>e.n+"|"+e.sets.length)]);
function abrirEditor(id,borrador){
  const c=borrador||rutinasPropias.find(r=>r.id===id); if(!c) return;
  reordenar=false; panelRut=false; confirma=null;
  sesion={id:"e"+Date.now(),fecha:hoyISO(),ts:Date.now(),rutina:"c:"+c.id,nombre:c.nombre,
    sub:borrador?"Copia sin guardar":"Editando rutina",editando:c.id,borrador:!!borrador,
    ejercicios:c.ejercicios.map(e=>({...e,abierto:false,nota:"",
      sets:Array.from({length:SERIES(e.o)},()=>({ok:false}))}))};
  sesion.firma0=firmaEditor(sesion);
  vista="sesion"; render();
}
function copiarRutina(k){
  const r=RUTINAS[k]; if(!r) return;
  const nr={id:"r"+Date.now(),nombre:r.nombre+" (copia)",ts:Date.now(),
    ejercicios:r.ejercicios.map(e=>({n:e.n,o:e.o,c:e.c,d:e.d}))};
  abrirEditor(nr.id,nr);                         // borrador: se crea recién al tocar Guardar
}
/* hay algo que se perdería al salir del editor: cambios en nombre, ejercicios o series */
const editorConCambios=()=>!!sesion&&!!sesion.editando&&firmaEditor(sesion)!==sesion.firma0;
function salirEditor(){
  if(!sesion||!sesion.editando) return;
  const nom=String(sesion.nombre||"").trim()||"la rutina", copia=sesion.borrador;
  const salir=()=>{ sesion=null; reordenar=false; vista="rutinas"; render();
    if(copia) avisar("La copia no se guardó") };
  if(!editorConCambios()){ salir(); return }
  confirmar("salirEd",{texto:copia?`¿Salir sin guardar? La copia <b>${esc(nom)}</b> no queda en tus rutinas.`
      :`¿Salir sin guardar? Se pierden los cambios en <b>${esc(nom)}</b>.`,
    si:"Salir sin guardar",no:"Seguir editando"},salir);
}
async function guardarCambios(){
  const id=sesion.editando, i=rutinasPropias.findIndex(r=>r.id===id);
  if(i<0&&!sesion.borrador) return;
  const el=document.getElementById("rutNom");
  const nom=((el?el.value:sesion.nombre)||"").trim()||sesion.nombre||"Rutina";
  const ejercicios=sesion.ejercicios.map(e=>ejDeRutina(e,e.sets.length));
  const nueva=i<0;
  if(nueva){                                     // el borrador pasa a ser una rutina tuya, arriba de la lista
    rutinasPropias.unshift({id,nombre:nom,ts:Date.now(),ejercicios});
    rutinasPropias.forEach((x,k)=>{x.orden=k});
  } else rutinasPropias[i]={...rutinasPropias[i],nombre:nom,ejercicios};
  lsRut(rutinasPropias);
  if(!sesion.ejercicios.length){                 // rutina sin ejercicios: se guarda y sigues aquí
    sesion.nombre=nom; sesion.borrador=false; sesion.sub="Editando rutina"; sesion.firma0=firmaEditor(sesion); render();
    avisar("«"+nom+"» guardada. Agrega ejercicios cuando quieras"); return}
  const abrir=sesion.desdeSesion;
  sesion=null;
  if(abrir){ abrirSesion("c:"+id); avisar("«"+nom+"» lista para entrenar") }   // va directo a la rutina
  else { vista="rutinas"; render(); avisar(nueva?"«"+nom+"» guardada en tus rutinas":"Rutina actualizada") }
}
/* la sesión es una copia: si cambiaste ejercicios o series durante el entrenamiento,
   la rutina guardada no se entera salvo que lo pidas */
function rutinaDeSesion(){
  if(!sesion||sesion.editando) return null;
  const r=String(sesion.rutina||"");
  return r.indexOf("c:")===0 ? rutinasPropias.find(x=>x.id===r.slice(2))||null : null;
}
function rutinaDifiere(){
  const base=rutinaDeSesion(); if(!base) return false;
  const firma=l=>l.map(e=>e.n+"|"+(e.sets?e.sets.length:SERIES(e.o))).join(",");
  return firma(sesion.ejercicios)!==firma(base.ejercicios);
}
async function actualizarRutinaDesdeSesion(){
  const base=rutinaDeSesion(); if(!base) return;
  const i=rutinasPropias.findIndex(x=>x.id===base.id);
  const r={...base,ejercicios:sesion.ejercicios.map(e=>ejDeRutina(e,e.sets.length))};
  rutinasPropias[i]=r; lsRut(rutinasPropias);
  render(); avisar("«"+r.nombre+"» actualizada");
}
async function guardarOrdenRutinas(){
  rutinasPropias.forEach((r,i)=>{ r.orden=i });
  lsRut(rutinasPropias);
}
async function borrarRutina(id){
  rutinasPropias=rutinasPropias.filter(r=>r.id!==id); lsRut(rutinasPropias);
}

/* tema: oscuro salvo que hayas elegido Claro; se guarda en la configuración */
function aplicarTema(t){
  const claro=t==="light";
  document.documentElement.setAttribute("data-theme",claro?"light":"dark");
  const m=document.querySelector('meta[name="theme-color"]'); if(m) m.content=claro?"#eef1f7":"#050b18";
}
async function cargar(){
  aplicarTema(lsTema());
  historial=lsLeer(); rutinasPropias=lsRut();
  basesOcultas=lsBases(); misEjercicios=lsEjer();
  const u=lsUnidad(); if(u==="kg"||u==="lb") unidad=u;
}
async function guardarSesion(s){
  historial.unshift(s); lsGuardar(historial);          // sin tope: el historial nunca se recorta
}
async function borrarSesion(id){
  historial=historial.filter(s=>s.id!==id); lsGuardar(historial);
}
async function guardarConfig(){
  lsUnidad(unidad);
  lsBases(basesOcultas); lsEjer(misEjercicios);
}
const guardarUnidad=guardarConfig;
function ocultarBase(k){
  if(!basesOcultas.includes(k)) basesOcultas=basesOcultas.concat(k);
  guardarConfig();
}
function restaurarBases(){ basesOcultas=[]; guardarConfig(); }

/* ---------- utilidades ---------- */
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hoyISO=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function fechaCorta(iso){const[a,m,d]=iso.split("-");return d+"/"+m}
function fechaLarga(iso){const M=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
  const[a,m,d]=iso.split("-");return +d+" "+M[+m-1]}
function ultimaVez(nombre,excluirId){
  for(const s of historial){ if(s.id===excluirId) continue;
    const e=(s.ejercicios||[]).find(x=>x.n===nombre&&(x.sets||[]).some(hechoSet));
    if(e) return {fecha:s.fecha,sets:e.sets.filter(hechoSet)} }
  return null;
}
const hechoSet=s=>s&&s.ok;
/* números escritos a mano: acepta coma o punto decimal y deja solo dígitos y un punto.
   «22,5» queda «22.5», nunca «225» */
function limpiarNum(v){
  let t=String(v??"").replace(/,/g,".").replace(/[^\d.]/g,"");
  const k=t.indexOf(".");
  if(k>=0) t=t.slice(0,k+1)+t.slice(k+1).replace(/\./g,"");
  return t;
}
const numDe=v=>{const n=parseFloat(limpiarNum(v)); return isNaN(n)?null:n};
const lleno=v=>v!=null&&String(v).trim()!=="";
/* series de la sesión con datos escritos pero sin ✓: completas (se pueden marcar) y a medias */
function seriesSinMarcar(s){
  const completas=[], parciales=[];
  (s&&s.ejercicios||[]).forEach((e,i)=>e.sets.forEach((x,j)=>{
    if(x.ok) return;
    const n=e.c.filter(c=>lleno(x[c])).length;
    if(!n) return;
    (n===e.c.length&&e.c.every(c=>numDe(x[c])!=null)?completas:parciales).push({i,j});
  }));
  return {completas,parciales};
}
function listaSeries(ls){
  const por=new Map();
  ls.forEach(({i,j})=>{const n=sesion.ejercicios[i].n; if(!por.has(n)) por.set(n,[]); por.get(n).push(j+1)});
  return [...por].map(([n,js])=>n+" "+js.join(" y ")).join(" · ");
}
const LB=0.45359237;
const uniDe=s=>s&&s.u?s.u:unidad;
function convertir(v,desde){const kg=desde==="lb"?v*LB:v; return unidad==="kg"?kg:kg/LB}
/* un peso anotado en "desde", expresado en "hacia" (1 decimal). Si es la misma unidad, va tal cual */
function pesoEn(v,desde,hacia){
  if(desde===hacia) return v;
  const n=parseFloat(String(v).replace(",","."));
  if(isNaN(n)) return v;
  const r=desde==="lb"?n*LB:n/LB;
  return String(+r.toFixed(1));
}
/* unidad que manda en un ejercicio de la sesión: la de la primera serie sin marcar
   (si están todas marcadas, la de la última) */
function uniEj(e){
  const a=(e.sets||[]).find(x=>!x.ok)||(e.sets||[])[e.sets.length-1];
  return uniDe(a);
}
function resumenSets(sets){
  if(!sets||!sets.length) return "";
  const conPeso=sets.filter(s=>s.peso!=null&&s.peso!=="");
  const uns=[...new Set(conPeso.map(uniDe))];
  let out="";
  if(conPeso.length){
    const vals=[...new Set(conPeso.map(s=>uns.length>1?s.peso+" "+uniDe(s):String(s.peso)))];
    out=vals.join("/")+(uns.length===1?" "+uns[0]:"");
  }
  const reps=sets.map(s=>s.reps??s.seg??s.metros).filter(v=>v!=null&&v!=="");
  if(reps.length) out+=(out?" · ":"")+reps.join(", ");
  return out;
}
function avisar(t,ms){const el=document.getElementById("toast");el.textContent=t;el.classList.add("on");
  clearTimeout(avisar._t);avisar._t=setTimeout(()=>el.classList.remove("on"),ms||2200)}

/* ---------- vistas ---------- */
function render(){
  /* lo que estabas escribiendo sobrevive al redibujo: foco y cursor vuelven a su campo */
  let focoId="", selA=null, selB=null;
  try{const a=document.activeElement;
    if(a&&a.id&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA")){focoId=a.id; selA=a.selectionStart; selB=a.selectionEnd}
  }catch(err){}
  const app=document.getElementById("app"), barra=document.getElementById("barra"),
        bin=document.getElementById("barra-in"), tit=document.getElementById("htit"),
        sub=document.getElementById("hsub"), atras=document.getElementById("atras");
  atras.hidden = vista==="inicio";
  /* el botón de la cabecera dice con palabras lo que hace en cada pantalla */
  const bRut=document.getElementById("verRutinas");
  const rutSes=vista==="sesion"&&sesion&&!sesion.editando&&!reordenar?rutinaDeSesion():null;
  const editable=vista==="historial"||vista==="rutinas"||(vista==="biblioteca"&&!sesion&&misEjercicios.length);
  bRut.hidden=!(vista==="inicio"||rutSes||editable);
  bRut.classList.toggle("on",!!editable&&modoEdicion);
  bRut.textContent=vista==="inicio"?"Rutinas":editable&&modoEdicion?"Listo":"Editar";
  bRut.setAttribute("aria-label",
    vista==="inicio"?"Mis rutinas: crear, modificar y borrar"
    :rutSes?"Modificar la rutina "+rutSes.nombre
    :modoEdicion?"Listo: dejar de borrar"
    :vista==="historial"?"Editar: borrar sesiones guardadas"
    :vista==="rutinas"?"Editar: borrar rutinas"
    :"Editar: borrar ejercicios tuyos");
  if(vista!=="sesion") finArmado=false;
  /* una sesión que se está armando no se entrena sin pasar por «Entrenar»: si llegara
     a la pantalla de entrenamiento, nada de lo anotado se guardaría */
  if(vista==="sesion"&&sesion&&sesion.armando) vista="zonas";
  if(vista!=="historial"&&vista!=="rutinas"&&vista!=="biblioteca") modoEdicion=false;
  if(confirma&&(confirma.vista!==vista||finArmado||reordenar)) confirma=null;   // otra pantalla: la pregunta ya no vale
  if(vista!=="biblioteca"&&nuevoEj) nuevoEj=null;
  barra.hidden = true; bin.innerHTML="";

  const y=window.scrollY;
  if(vista==="inicio"){ tit.textContent="Pesas Enduro"; sub.textContent="Registro de gimnasio"; vInicio(app) }
  else if(vista==="sesion"){ tit.textContent=sesion.nombre;
    sub.textContent=reordenar?"Cambiando el orden":(sesion.sub||fechaLarga(sesion.fecha)); vSesion(app,bin); barra.hidden=false }
  else if(vista==="historial"){ tit.textContent="Historial";
    sub.textContent=modoEdicion?"Modificando: puedes borrar":pl(historial.length,"sesión","sesiones"); vHistorial(app) }
  else if(vista==="progreso"){ tit.textContent="Progresión"; sub.textContent="Lo mejor de cada sesión"; vProgreso(app) }
  else if(vista==="detalle"){ tit.textContent=fechaLarga(detalle.fecha); sub.textContent=detalle.nombre; vDetalle(app) }
  else if(vista==="biblioteca"){ tit.textContent="Biblioteca";
    sub.textContent=sesion?"Agregar a "+sesion.nombre:cuentaBiblioteca()+" ejercicios";
    vBiblioteca(app,bin); barra.hidden=false }
  else if(vista==="rutinas"){ tit.textContent="Mis rutinas";
    sub.textContent=modoEdicion?"Modificando: puedes borrar":pl(rutinasPropias.length,"guardada","guardadas"); vRutinas(app) }
  else if(vista==="zonas"){ tit.textContent="Crear rutina";
    sub.textContent=zonasSel.size?[...zonasSel].join(", "):"Elige qué vas a trabajar"; vZonas(app,bin); barra.hidden=false }
  if(confirma){ pintarConfirma(bin); barra.hidden=false }
  document.body.classList.toggle("con-conf",!!confirma);
  const clave=vista+(sesion?sesion.id:"")+(detalle?detalle.id:"");
  if(clave!==claveVista){ claveVista=clave; window.scrollTo(0,0) } else window.scrollTo(0,y);
  centrarFiguras();
  if(focoId){const n=document.getElementById(focoId);
    if(n&&n!==document.activeElement&&typeof n.focus==="function"){
      try{ n.focus({preventScroll:true}) }catch(err){ try{n.focus()}catch(e2){} }
      try{ if(selA!=null&&n.setSelectionRange) n.setSelectionRange(selA,selB) }catch(err){}
    }}
  guardarCurso();
  pintarDescanso(true);
  pantallaEncendida();
  if(typeof marcarHistorial==="function") marcarHistorial();
}

const nombreSugerido=()=>!sesion?"Mi rutina"
  :sesion.rutina.indexOf("c:")===0?sesion.nombre
  :sesion.rutina==="libre"?"Mi rutina":sesion.nombre+" (copia)";

function vRutinas(app){
  app.innerHTML=`<div class="pick" style="margin:14px 0 4px">
      <button class="pick-card" id="crearRutina" style="padding:15px"><h2 style="font-size:20px">+ Crear rutina</h2>
        <p>Elige por zona del cuerpo. Después la guardas o entrenas directo</p></button></div>`
    +(rutinasPropias.length
    ?(gruposRut=porZona(rutinasPropias)).map((g,gi)=>
      `<div class="sec-lbl">${esc(g.zona)} · arrastra desde ≡ para ordenarlas</div><div id="ror${gi}">`+g.items.map(r=>`
      <div class="reord" style="height:auto;padding:10px 13px 10px 4px;align-items:center;flex-wrap:wrap">
        <span class="grip" role="button" tabindex="0" aria-label="Mover ${esc(r.nombre)}"><i></i><i></i><i></i></span>
        <span class="nm" style="flex:1 1 ${modoEdicion?"36%":"55%"}">${esc(r.nombre)}
          <em>${pl(r.ejercicios.length,"ejercicio","ejercicios")}${r.ejercicios.length?" · "+esc(r.ejercicios.map(e=>e.n).slice(0,2).join(", "))+(r.ejercicios.length>2?"…":""):""}</em></span>
        <button class="mvx acc" data-editarRut="${esc(r.id)}">Modificar</button>
        ${modoEdicion?`<button class="mvx${armado("rut:"+r.id)?" peligro":""}" data-borrarRut="${esc(r.id)}">Borrar</button>`:""}
      </div>`).join("")+`</div>`).join("")
    :`<div class="vacio" style="margin-top:14px"><strong>Sin rutinas propias</strong>
       Crea una con «+ Crear rutina», o copia una base de abajo para modificarla.</div>`)
    +`<div class="sec-lbl">Rutinas base${basesVisibles().length?" · copiar para tener tu versión":""}</div>`
    +basesVisibles().map(k=>`
      <div class="reord" style="height:auto;padding:12px 13px;align-items:center;flex-wrap:wrap">
        <span class="nm" style="flex:1 1 55%">${esc(RUTINAS[k].nombre)}<em>${pl(RUTINAS[k].ejercicios.length,"ejercicio","ejercicios")} · ${esc(RUTINAS[k].sub)}</em></span>
        <button class="mvx acc" data-copiarRut="${k}">Copiar</button>
        ${modoEdicion?`<button class="mvx${armado("base:"+k)?" peligro":""}" data-ocultarbase="${k}">Borrar</button>`:""}
      </div>`).join("")
    +(basesVisibles().length?"":`<div class="vacio" style="margin-top:4px">Sacaste todas las rutinas base de la lista.</div>`)
    +(basesOcultas.length?`<p class="aviso"><button id="restaurarBases" class="mini"
        >Restaurar ${basesOcultas.length} rutina${basesOcultas.length===1?"":"s"} base</button></p>`
      :`<p class="aviso">Copiar crea una versión tuya que sí puedes cambiar. La base en sí nunca se modifica.</p>`)
    +`<div class="sec-lbl">Sesiones guardadas</div>
      <div class="reord" style="height:auto;padding:12px 13px;align-items:center">
        <span class="nm">Historial<em>${pl(historial.length,"sesión registrada","sesiones registradas")}</em></span>
        <button class="mvx acc" id="irSesiones">Ver y borrar</button>
      </div>`;
  gruposRut.forEach((g,gi)=>montarArrastre("ror"+gi,g.items,aplicarOrdenZonas));
}
function aplicarOrdenZonas(){
  rutinasPropias=gruposRut.flatMap(g=>g.items);     // el orden visible pasa a ser el guardado
  guardarOrdenRutinas();
}

/* la fecha en que se entrenó cada rutina por última vez (clave → {fecha, ts}) */
function ultimoUso(){
  const m=new Map();
  historial.forEach(x=>{ const k=x&&x.rutina; if(!k||k==="libre") return;
    const t=x.ts||Date.parse(x.fecha)||0, a=m.get(k);
    if(!a||t>a.ts) m.set(k,{fecha:x.fecha,ts:t}) });
  return m;
}
let usoRut=new Map();
function tarjetaRutina(r,grande){
  const u=usoRut.get(r.clave);
  return `<button class="pick-card${r.base&&!grande?" alt":""}" data-ir="${esc(r.clave)}">
    <h2 style="font-size:${grande?20:r.base?18:21}px">${esc(r.nombre)}</h2>
    <p>${pl(r.ejercicios.length,"ejercicio","ejercicios")}${u?" · última "+fechaCorta(u.fecha):r.base?" · "+esc(r.sub):""}</p></button>`;
}
function vInicio(app){
  const u=historial[0];
  /* arriba, las dos rutinas que usaste último (la más reciente primero): si alternas
     Sesión 1 y 2, la que toca hoy está a la vista. Abajo, tus rutinas por zona y
     las cuatro base juntas, en su orden */
  usoRut=ultimoUso();
  const todas=todasLasRutinas(), propias=todas.filter(r=>!r.base), bases=todas.filter(r=>r.base);
  const recientes=todas.filter(r=>usoRut.has(r.clave)&&r.ejercicios.length)
    .sort((a,b)=>usoRut.get(b.clave).ts-usoRut.get(a.clave).ts).slice(0,2);
  const c=leerCurso();
  const hechasC=c?c.ejercicios.reduce((a,e)=>a+(e.sets||[]).filter(hechoSet).length,0):0;
  const rp=c?null:estadoRespaldo();
  app.innerHTML=`
    ${versionNueva?`<div class="nueva" role="status"><span>Versión nueva lista. Se usa al reabrir la app.</span>
      <button id="reabrir" class="mini acc">Reabrir ahora</button></div>`:""}
    ${rp&&rp.toca?`<div class="sec-lbl">Respaldo</div>${botonRespaldo(rp)}`:""}
    ${c?`<div class="sec-lbl">Sesión sin terminar</div>
      <div class="pick"><button class="pick-card" id="retomar">
        <h2 style="font-size:21px">Continuar ${esc(c.nombre)}</h2>
        <p>${hechasC} serie${hechasC===1?"":"s"} marcada${hechasC===1?"":"s"} · ${c.fecha===hoyISO()?"hoy":fechaLarga(c.fecha)}${
          c.cortes?" · se cerró sola "+c.cortes+(c.cortes===1?" vez":" veces"):""}</p></button></div>
      <p class="aviso" style="margin:16px 0 0"><button id="descartarCurso" class="descartar${armado("desc")?" peligro":""}"
        aria-label="Descartar la sesión sin terminar">Descartar</button></p>`:""}
    <div class="pick" style="margin-top:14px">
      <button class="pick-card" id="crearRutina" style="padding:15px"><h2 style="font-size:20px">+ Crear rutina</h2>
        <p>Elige por zona del cuerpo. Después la guardas o entrenas directo</p></button>
    </div>
    ${recientes.length?`<div class="sec-lbl">Recientes</div>
      <div class="pick" style="grid-template-columns:${recientes.length>1?"1fr 1fr":"1fr"};margin-top:0">${recientes.map(r=>tarjetaRutina(r,true)).join("")}</div>`:""}
    ${porZona(propias).map(g=>`<div class="sec-lbl">${g.zona==="Sin ejercicios"?"Sin ejercicios":"Mis rutinas · "+esc(g.zona)}</div>
      <div class="pick">${g.items.map(r=>tarjetaRutina(r)).join("")}</div>`).join("")}
    ${bases.length?`<div class="sec-lbl">Rutinas base</div>
      <div class="pick" style="grid-template-columns:1fr 1fr">${bases.map(r=>tarjetaRutina(r)).join("")}</div>`:""}
    <div class="sec-lbl">Registro</div>
    ${historial.length?`
      <div class="pick" style="grid-template-columns:1fr 1fr">
        <button class="pick-card alt" data-ir="historial" style="padding:13px 14px"><h2 style="font-size:18px">Historial</h2><p>${pl(historial.length,"sesión","sesiones")} · última ${fechaCorta(u.fecha)}</p></button>
        <button class="pick-card alt" data-ir="progreso" style="padding:13px 14px"><h2 style="font-size:18px">Progresión</h2><p>Peso, reps y segundos</p></button>
      </div>
      `
    :`<div class="vacio"><strong>Sin sesiones todavía</strong>
        Elige una rutina arriba y marca cada serie con ✓.<br>Desde la segunda vez vas a ver aquí qué peso usaste la anterior.</div>
      ${botonImportar()}`}
    <div class="pick" style="grid-template-columns:1fr;margin-top:8px">
      <button class="pick-card alt" data-ir="biblioteca" style="padding:13px 14px">
        <h2 style="font-size:18px">Biblioteca</h2>
        <p>${cuentaBiblioteca()} ejercicios por sector, con su tip y tu último peso</p></button>
    </div>
    <p class="aviso">Unidad por defecto: <button id="uni" class="mini acc">${unidad}</button><br>
    Cada serie se puede cambiar por separado. Esta es la unidad de las series nuevas y la que usa la progresión.</p>
    ${cortesTotal()?`<p class="aviso" style="margin-top:10px">La app se cerró sola <b style="color:var(--accent)">${cortesTotal()}</b> ${
      cortesTotal()===1?"vez":"veces"} a mitad de una sesión.
      <button id="resetCortes" class="mini" style="margin-left:6px">Reiniciar</button></p>`:""}
    ${versionApp?`<p class="aviso" style="margin-top:10px">Versión ${esc(versionApp)}</p>`:""}`;
}

function vSesion(app,bin){
  if(reordenar){
    app.innerHTML=`<p class="aviso" style="margin:14px 0 12px">Arrastra desde ≡ para cambiar el orden.</p>
      <div id="ro">`+sesion.ejercicios.map((e,i)=>{
      const h=(e.sets||[]).filter(hechoSet).length;
      return `<div class="reord" data-ri="${i}">
        <span class="grip" role="button" tabindex="0" aria-label="Arrastrar ${esc(e.n)}"><i></i><i></i><i></i></span>
        <span class="nm">${esc(e.n)}<em>${pl(e.sets.length,"serie","series")}${h?" · "+h+" hecha"+(h>1?"s":""):""}</em></span>
      </div>`}).join("")+`</div>`;
    bin.innerHTML=`<button class="btn" id="finOrden">Listo</button>`;
    montarArrastre("ro",sesion.ejercicios);
    return;
  }
  const edit=!!sesion.editando;
  app.innerHTML=(edit
      ?`<div style="height:14px"></div>
         <input id="rutNom" data-nom="1" value="${esc(sesion.nombre)}" autocomplete="off" enterkeyhint="done" aria-label="Nombre de la rutina"
         style="width:100%;background:var(--surf2);border:1px solid var(--line);border-radius:var(--r2);color:var(--fg);
         padding:12px 13px;font-family:var(--f-disp);font-size:22px">
         <p style="font-size:11.5px;color:var(--muted);margin:6px 0 12px">Al terminar de escribir el nombre, la tecla de confirmar del teclado guarda la rutina.</p>`
      :"<div style='height:14px'></div>")
    +(edit&&!sesion.ejercicios.length
      ?`<div class="vacio"><strong>Sin ejercicios todavía</strong>Puedes guardarla solo con el nombre y agregarlos después, o agregarlos ahora con el botón de abajo.</div>`:"")
    +sesion.ejercicios.map((e,i)=>tarjetaEj(e,i)).join("")
    /* ⇅ va aquí abajo, al alcance del pulgar, y no en la cabecera */
    +(!edit&&sesion.ejercicios.length>1
      ?`<div class="dos"><button class="pick-card alt" id="addEj"><h2 style="font-size:17px">+ Ejercicio</h2></button>
         <button class="pick-card alt" id="ordenar" aria-label="Cambiar el orden de los ejercicios"><h2 style="font-size:17px">⇅ Orden</h2></button></div>`
      :`<button class="pick-card alt" id="addEj" style="margin-top:4px;padding:13px 14px;text-align:center"><h2 style="font-size:17px">+ Agregar ejercicio</h2></button>`)
    +(!edit&&sesion.rutina==="libre"
      ?`<button class="pick-card alt" id="guardarRut" style="margin-top:7px;padding:13px 14px;text-align:center"><h2 style="font-size:17px">Guardar como rutina</h2></button>`
      :"")
    +(!edit&&rutinaDifiere()
      ?`<button class="pick-card" id="actualizarRut" style="margin-top:7px;padding:13px 14px;text-align:center">
         <h2 style="font-size:17px">Actualizar «${esc(rutinaDeSesion().nombre)}»</h2>
         <p>Deja esta lista de ejercicios como la rutina para la próxima vez</p></button>`
      :"")
    +(panelRut?`<div class="prog" style="margin-top:8px">
      <h3 style="font-size:17px">Nombre de la rutina</h3>
      <div style="display:flex;gap:7px;margin-top:9px">
        <input id="rutN" value="${esc(nombreSugerido())}" autocomplete="off"
          style="flex:1;min-width:0;background:var(--surf2);border:1px solid var(--line);border-radius:var(--r2);color:var(--fg);padding:11px;font-family:var(--f-body);font-size:16px">
        <button class="btn" id="rutOk" style="flex:0 0 auto;padding:11px 16px;font-size:17px">Guardar</button></div>
      <p style="font-size:12px;color:var(--muted);margin:9px 0 0;line-height:1.45">Guarda los ${sesion.ejercicios.length} ejercicios en el orden actual con su número de series. No guarda pesos ni repeticiones.</p>
     </div>`:"");
  if(edit){ bin.innerHTML=`<button class="btn ghost" id="cancelar">Cancelar</button>
    <button class="btn" id="guardarCambios">${
      !sesion.ejercicios.length?"Guardar nombre"
      :sesion.borrador?"Guardar copia":sesion.desdeSesion?"Guardar y abrir":"Guardar cambios"}</button>`; return }
  const hechas=sesion.ejercicios.reduce((a,e)=>a+(e.sets||[]).filter(hechoSet).length,0);
  const {completas,parciales}=seriesSinMarcar(sesion);
  if(finArmado&&(completas.length||parciales.length)){
    const nc=completas.length, np=parciales.length;
    bin.innerHTML=`<div class="fin-conf" role="alertdialog" aria-labelledby="finTxt">
      <p id="finTxt">${nc?`<b>${nc} serie${nc===1?"":"s"} con datos sin ✓</b>: ${esc(listaSeries(completas))}.`:""}${
        np?`${nc?"<br>":""}<b>${np} serie${np===1?"":"s"} a medio anotar</b> (${esc(listaSeries(parciales))}) no se ${np===1?"guarda":"guardan"}.`:""}</p>
      <div class="fin-btns">
        <button class="btn ghost" id="finSin" ${hechas?"":"disabled"}>Terminar sin ${nc+np===1?"ella":"ellas"}</button>
        ${nc?`<button class="btn" id="finMarcar">Marcar y terminar</button>`:""}
      </div>
      <button class="btn ghost fin-volver" id="finVolver">Seguir entrenando</button></div>`;
    return;
  }
  finArmado=false;
  const total=hechas+completas.length;
  bin.innerHTML=`<button class="btn ghost" id="cancelar">Pausar</button>
    <button class="btn" id="terminar" ${total?"":"disabled"}>Terminar${hechas?" · "+hechas+" serie"+(hechas===1?"":"s"):""}</button>`;
}

/* arrastre de tarjetas: filas de alto fijo, el resto se corre para dejar el hueco */
function montarArrastre(contId,arr,alSoltar){
  const cont=document.getElementById(contId); if(!cont) return;
  const filas=[...cont.querySelectorAll(".reord")];
  if(!filas.length) return;
  const reubicar=(de,a)=>{const[m]=arr.splice(de,1);arr.splice(a,0,m); if(alSoltar) alSoltar()};
  // el alto de fila se mide al empezar a arrastrar, no al montar: así no depende
  // de que el navegador ya haya calculado el layout
  const paso=()=>{
    if(filas.length<2) return 61;
    const d=Math.round(filas[1].getBoundingClientRect().top-filas[0].getBoundingClientRect().top);
    return d>0?d:61;
  };
  let PASO=61;
  filas.forEach((f,i)=>{
    const grip=f.querySelector(".grip"); if(!grip) return;
    let activo=false, y0=0, destino=i;
    const mover=dy=>{
      f.style.transform="translateY("+dy+"px)";
      const n=Math.max(0,Math.min(filas.length-1,i+Math.round(dy/PASO)));
      if(n===destino) return;
      destino=n;
      filas.forEach((g,k)=>{
        if(g===f) return;
        let off=0;
        if(i<destino&&k>i&&k<=destino) off=-PASO;
        else if(i>destino&&k>=destino&&k<i) off=PASO;
        g.style.transform=off?"translateY("+off+"px)":"";
      });
    };
    grip.addEventListener("pointerdown",ev=>{
      if(ev.button>0) return;
      activo=true; destino=i; y0=ev.clientY; PASO=paso();
      f.classList.add("drag");
      try{grip.setPointerCapture(ev.pointerId)}catch(err){}
      ev.preventDefault();
    });
    grip.addEventListener("pointermove",ev=>{ if(activo) mover(ev.clientY-y0) });
    const soltar=()=>{
      if(!activo) return;
      activo=false; f.classList.remove("drag");
      filas.forEach(g=>{g.style.transform=""});
      if(destino!==i){ reubicar(i,destino); avisar("Movido a la posición "+(destino+1)) }
      render();
    };
    grip.addEventListener("pointerup",soltar);
    grip.addEventListener("pointercancel",soltar);
    grip.addEventListener("keydown",ev=>{
      const d=ev.key==="ArrowUp"?-1:ev.key==="ArrowDown"?1:0; if(!d) return;
      const k=i+d; if(k<0||k>=filas.length) return;
      ev.preventDefault();
      reubicar(i,k); render();
      const g=document.querySelectorAll("#"+contId+" .reord")[k]; if(g) g.querySelector(".grip").focus();
    });
  });
}

function tarjetaEj(e,i){
  if(sesion.editando) return `<div class="ej" data-ej="${i}">
    <div class="ej-cab">${figura(e.n)}
      <span class="ej-txt"><strong>${esc(e.n)}</strong>
        <span class="ej-meta">${esc(sectorDe(e.n)||"Ejercicio propio")} · ${esc(tip(e.n))}</span></span>
    </div>
    <div class="ej-cuerpo"><div class="serie-btns" style="padding-top:0;padding-bottom:11px">
      <button data-menos="${i}" ${e.sets.length<=1?"disabled":""}>− Serie</button>
      <span style="flex:1;text-align:center;font-family:var(--f-disp);font-size:17px;align-self:center">${pl(e.sets.length,"serie","series")}</span>
      <button data-mas="${i}" ${e.sets.length>=10?"disabled":""}>+ Serie</button>
      <button data-quita="${i}" style="flex:0 0 auto;padding:0 13px">Quitar</button>
    </div></div></div>`;
  const hechas=(e.sets||[]).filter(hechoSet).length, total=e.sets.length, listo=hechas>0&&hechas>=total;
  const prev=ultimaVez(e.n,sesion.id);
  return `<div class="ej ${listo?"listo":""}" data-ej="${i}">
    <div class="ej-cab" data-abrir="${i}">
      <button class="ej-tap" data-abrir="${i}">
        <span class="ej-n num">${listo?"✓":i+1}</span>
        <span class="ej-txt"><strong>${esc(e.n)}</strong>
          <span class="ej-plan num"><b>${esc(objetivoDe(e))}</b> · descanso ${mmss(descansoDe(e))}</span>
          ${prev?`<span class="ej-ult">Última vez <b>${esc(resumenSets(prev.sets))}</b> · ${fechaCorta(prev.fecha)}</span>`:""}</span>
      </button>
      ${e.c.includes("peso")?`<button class="uni-ej" data-uniej="${i}"
        aria-label="Unidad de ${esc(e.n)}: ${uniEj(e)}. Tocar para cambiar">${uniEj(e)}</button>`:""}
      ${figura(e.n)}
    </div>
    ${e.abierto?`<div class="ej-cuerpo">
      <p class="ej-tip">${esc(tip(e.n))}</p>
      <div class="prev-cab"><i></i><b style="width:calc(var(--pw) * ${e.c.length} + ${(e.c.length-1)*3}px)">Antes</b><i style="width:44px"></i><span>${
        e.c.map(c=>`<em>${c==="peso"?uniEj(e):etiqueta(c)}</em>`).join("")}</span><i style="width:48px"></i></div>
      ${e.sets.map((s,j)=>filaSerie(e,s,i,j)).join("")}
      <div class="serie-btns">
        <button data-menos="${i}" class="${armado("menos:"+i)?"peligro":""}" ${e.sets.length<=1?"disabled":""}>− Serie</button>
        <button data-mas="${i}" ${e.sets.length>=10?"disabled":""}>+ Serie</button>
        <button data-quitaSes="${i}" class="${armado("quita:"+i)?"peligro":""}" style="flex:0 0 auto;padding:0 13px">Quitar</button>
      </div>
      <textarea class="nota-ej" rows="1" data-nota="${i}" placeholder="Nota (opcional)">${esc(e.nota||"")}</textarea>
    </div>`:""}
  </div>`;
}

function filaSerie(e,s,i,j){
  const p=prevSet(e.n,j), etiq=etiqueta;
  const bloq=!s.ok&&j>0&&!e.sets[j-1].ok;              // la serie anterior sigue abierta
  return `<div class="serie ${s.ok?"hecha":""}${bloq?" bloq":""}" data-s="${i}-${j}">
    <span class="serie-n num">${j+1}</span>
    <div class="antes">${e.c.map(c=>{
      const crudo=p?p[c]:null, hay=crudo!=null&&crudo!=="";
      if(c==="peso"&&hay){               // el peso de antes, en la unidad que usas ahora
        const pu=uniDe(p), su=uniDe(s), conv=pu!==su, v=pesoEn(crudo,pu,su);
        return `<button class="prev num${conv?" conv":""}" data-usar="${i}|${j}|${c}" ${bloq?"disabled":""}
          aria-label="${bloq?"Cierra primero la serie "+j:"Usar "+esc(v)+" "+su+(conv?" ("+esc(crudo)+" "+pu+" la vez anterior)":" de la vez anterior")}"
          ><span>${esc(v)}</span><small>${conv?esc(crudo)+" "+pu:pu}</small></button>`}
      return `<button class="prev num" data-usar="${i}|${j}|${c}" ${hay&&!bloq?"":"disabled"}
        aria-label="${bloq?"Cierra primero la serie "+j:hay?"Usar "+esc(crudo)+" "+etiq(c)+" de la vez anterior":"Sin registro anterior de "+etiq(c)}"
        >${hay?esc(crudo):"–"}</button>`}).join("")}</div>
    ${j>0?(()=>{const a=e.sets[j-1], lleno=e.c.some(c=>a[c]!=null&&String(a[c]).trim()!=="");
      return `<button class="cop" data-copia="${i}|${j}" ${lleno&&!bloq&&!s.ok?"":"disabled"}
        aria-label="Repetir la serie ${j} de esta sesión">↑</button>`})()
      :`<span class="cop-hueco" aria-hidden="true"></span>`}
    <div class="ahora">${e.c.map(c=>{const otra=c==="peso"&&uniDe(s)!==uniEj(e);
      return `<div class="campo${otra?" otra":""}">
      <input type="text" inputmode="decimal" autocomplete="off" id="c-${i}-${j}-${c}" ${bloq?"disabled":""}
        data-in="${i}|${j}|${c}" value="${s[c]??""}" placeholder="–" aria-label="${c==="peso"?"peso en "+uniDe(s):etiq(c)}, serie ${j+1}">
      ${otra?`<span>${uniDe(s)}</span>`:""}</div>`}).join("")}</div>
    <button class="tick${!s.ok&&j>0&&!e.sets[j-1].ok?" bloq":""}${armado("tick:"+i+"|"+j)?" peligro":""}" data-ok="${i}|${j}"
      aria-label="Marcar serie ${j+1}">✓</button>
  </div>`;
}

/* ---------- recordatorio de respaldo ----------
   Los datos viven solo en el teléfono: si se pierde o se borra la app, lo único
   que queda es el último archivo exportado. Se cuenta qué sesiones no estaban en
   ese archivo y, si pasaron 14 días o más con sesiones nuevas, Inicio lo recuerda */
const DIAS_RESPALDO=14;
function estadoRespaldo(){
  const r=lsRespaldo(), ya=new Set(r?r.ids:[]);
  const pend=historial.filter(s=>!ya.has(String(s.id))).length;
  const dias=r?Math.max(0,Math.floor((inicioDia(Date.now())-inicioDia(r.ts))/864e5)):null;
  return {r,dias,pend,toca:pend>0&&(!r||dias>=DIAS_RESPALDO)};
}
const inicioDia=t=>{const d=new Date(t); d.setHours(0,0,0,0); return d.getTime()};
function textoRespaldo(e){
  const cuando=!e.r?"Aún no exportas desde este teléfono"
    :"Último respaldo "+(e.dias===0?"hoy":e.dias===1?"ayer":"hace "+e.dias+" días");
  return cuando+(e.pend?" · "+pl(e.pend,"sesión sin respaldar","sesiones sin respaldar"):e.r?" · todo respaldado":"");
}
function botonRespaldo(e){
  return `<button class="exportar" id="exportar" ${exportando?"disabled":""}>
    <span class="ico" aria-hidden="true">⤓</span>
    <span style="flex:1;min-width:0"><b>${exportando?"Preparando…":"Respaldar ahora"}</b>
      <em>${esc(textoRespaldo(e))}</em></span>
  </button>`;
}
function botonExportar(){
  const n=historial.length, e=estadoRespaldo();
  return `<p class="ult-resp${e.toca?" toca":""}">${esc(textoRespaldo(e))}</p>
  <button class="exportar" id="exportar" ${exportando?"disabled":""} style="margin-top:6px">
    <span class="ico" aria-hidden="true">⤓</span>
    <span style="flex:1;min-width:0"><b>${exportando?"Preparando…":"Exportar"}</b>
      <em>Respaldo JSON: ${n} sesi${n===1?"ón":"ones"}, ${rutinasPropias.length} rutina${rutinasPropias.length===1?"":"s"} y ${misEjercicios.length} ejercicio${misEjercicios.length===1?"":"s"} tuyos</em></span>
  </button>`+botonImportar();
}
function botonImportar(){
  return `<button class="exportar importar" id="importar" ${importando?"disabled":""}>
    <span class="ico" aria-hidden="true">⤒</span>
    <span style="flex:1;min-width:0"><b>${importando?"Importando…":"Importar"}</b>
      <em>Suma lo que falte desde un respaldo. No borra ni duplica nada</em></span>
  </button>`;
}
function vHistorial(app){
  if(!historial.length){app.innerHTML=botonExportar()+`<div style="height:10px"></div><div class="vacio"><strong>Nada registrado</strong>Las sesiones que termines aparecen aquí.</div>`;return}
  app.innerHTML=botonExportar()+`<div class="sec-lbl">Sesiones${modoEdicion?" · toca Borrar para eliminar":""}</div>`+historial.map(s=>{
    const n=(s.ejercicios||[]).reduce((a,e)=>a+(e.sets||[]).filter(hechoSet).length,0);
    const top=(s.ejercicios||[]).filter(e=>(e.sets||[]).some(hechoSet)).map(e=>e.n).slice(0,3).join(" · ");
    const arm=armado("ses:"+s.id);
    return `<div class="hist-fila">
      <button class="hist" data-ver="${esc(s.id)}">
        <div class="hist-f num">${fechaCorta(s.fecha)}</div>
        <div class="hist-d"><strong>${esc(s.nombre)}</strong><em>${pl(n,"serie","series")}${top?" · "+esc(top):""}</em></div></button>
      ${modoEdicion?`<button class="hist-x${arm?" peligro":""}" data-borrarses="${esc(s.id)}"
        aria-label="Borrar la sesión ${esc(s.nombre)} del ${fechaCorta(s.fecha)}">Borrar</button>`:""}
    </div>`;
  }).join("");
}

function vDetalle(app){
  const s=detalle;
  const hechos=(s.ejercicios||[]).filter(e=>(e.sets||[]).some(hechoSet));
  app.innerHTML=`<div class="sec-lbl">${esc(s.nombre)}</div>
    <table><thead><tr><th>Ejercicio</th><th style="text-align:right">Series</th></tr></thead><tbody>
    ${(s.ejercicios||[]).map((e,k)=>{ if(!(e.sets||[]).some(hechoSet)) return "";
      const hs=e.sets.filter(hechoSet), cp=hs.filter(x=>x.peso!=null&&x.peso!=="");
      const us=[...new Set(cp.map(uniDe))], arm=armado("uni:"+k);
      // corregir la unidad si quedó mal anotada: cambia la etiqueta, no el número
      const bt=us.length===1?`<button class="uni-ej uni-hist${arm?" peligro":""}" data-unihist="${k}"
        aria-label="Corregir unidad de ${esc(e.n)}: ${us[0]}">${us[0]}</button>`:"";
      return `<tr><td>${esc(e.n)}${e.nota?`<br><span style="color:var(--muted);font-size:11.5px">${esc(e.nota)}</span>`:""}</td>
      <td class="r num">${esc(resumenSets(hs))}${bt?"<br>"+bt:""}</td></tr>`}).join("")}
    </tbody></table>
    ${(s.ejercicios||[]).some(e=>(e.sets||[]).some(x=>x.ok&&x.peso!=null&&x.peso!==""))?
      `<p class="aviso" style="margin-top:8px">Si un peso quedó con la unidad equivocada, toca su unidad para corregirla. Cambia solo la etiqueta, no el número.</p>`:""}
    ${panelRut?`<div class="prog" style="margin-top:12px">
      <h3 style="font-size:17px">Guardar como rutina</h3>
      <div style="display:flex;gap:7px;margin-top:9px">
        <input id="rutN" value="${esc(s.nombre)}" autocomplete="off" enterkeyhint="done"
          style="flex:1;min-width:0;background:var(--surf2);border:1px solid var(--line);border-radius:var(--r2);color:var(--fg);padding:11px;font-family:var(--f-body);font-size:16px">
        <button class="btn" id="rutOk" style="flex:0 0 auto;padding:11px 16px;font-size:17px">Guardar</button></div>
      <p style="font-size:12px;color:var(--muted);margin:9px 0 0;line-height:1.45">Quedará en tus rutinas con ${hechos.length} ejercicio${hechos.length===1?"":"s"} y las series que marcaste.</p>
     </div>`:""}
    <p class="aviso" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
      ${hechos.length?`<button id="guardarRut" class="mini acc" style="${panelRut?"border-color:var(--accent);color:var(--accent)":""}">${panelRut?"Cancelar":"Guardar como rutina"}</button>`:""}
      <button id="borrar" class="descartar${armado("det")?" peligro":""}">Borrar esta sesión</button></p>`;
}

/* lo mejor de cada sesión por ejercicio. Con peso: el peso máximo (convertido a
   la unidad por defecto). Sin peso (fondos, salto, rueda, planchas, isométricas):
   el máximo de reps o de segundos. Un ejercicio que alguna vez llevó peso se
   sigue por el peso */
const MEDIDAS={peso:{u:()=>unidad,t:"peso"},reps:{u:()=>"reps",t:"reps"},seg:{u:()=>"s",t:"segundos"}};
function mejorDeSesion(sets){
  const max=vs=>{const v=vs.filter(x=>!isNaN(x)&&x>0); return v.length?Math.max(...v):null};
  const vacio=v=>v==null||String(v).trim()==="";
  return {
    peso:max(sets.filter(x=>!vacio(x.peso)).map(x=>convertir(+x.peso,uniDe(x)))),
    reps:max(sets.filter(x=>!vacio(x.reps)).map(x=>+x.reps)),
    seg:max(sets.filter(x=>!vacio(x.seg)).map(x=>+x.seg))
  };
}
function datosProgreso(){
  const mapa=new Map();
  [...historial].reverse().forEach(s=>(s.ejercicios||[]).forEach(e=>{
    const hs=(e.sets||[]).filter(hechoSet); if(!hs.length) return;
    const m=mejorDeSesion(hs); if(m.peso==null&&m.reps==null&&m.seg==null) return;
    if(!mapa.has(e.n)) mapa.set(e.n,[]);
    mapa.get(e.n).push({f:s.fecha,...m});
  }));
  return [...mapa.entries()].map(([n,ses])=>{
    const k=ses.some(p=>p.peso!=null)?"peso":ses.some(p=>p.reps!=null)?"reps":"seg";
    return {n,k,pts:ses.filter(p=>p[k]!=null).map(p=>({f:p.f,v:+p[k].toFixed(1)}))};
  }).sort((a,b)=>b.pts.length-a.pts.length);
}
function vProgreso(app){
  const items=datosProgreso();
  if(!items.length){app.innerHTML=`<div style="height:18px"></div><div class="vacio"><strong>Aún no hay progresión</strong>
    Necesitas al menos una sesión terminada con series marcadas. Con dos ya se dibuja la curva.</div>`;return}
  const tarjeta=({n,k,pts})=>{
    const u=MEDIDAS[k].u(), vals=pts.map(p=>p.v), ini=vals[0], fin=vals[vals.length-1], dif=fin-ini;
    const sg=dif>0?"up":"flat", txt=dif>0?"+"+(+dif.toFixed(1))+" "+u:(pts.length<2?"sin referencia":dif<0?(+dif.toFixed(1))+" "+u:"igual");
    return `<div class="prog">
      <h3><span>${esc(n)}</span><span class="delta ${sg} num">${fin} ${u}</span></h3>
      <h3 style="font-size:11.5px;font-family:var(--f-body);font-weight:400;color:var(--muted);margin-top:3px">
        <small>${k==="peso"?"":"máx. "+MEDIDAS[k].t+" · "}${pl(pts.length,"sesión","sesiones")} · desde ${fechaCorta(pts[0].f)}</small><small class="${sg}">${txt}</small></h3>
      ${pts.length>1?linea(vals,u):""}</div>`;
  };
  const conPeso=items.filter(x=>x.k==="peso"), sinPeso=items.filter(x=>x.k!=="peso");
  app.innerHTML=(conPeso.length?`<div class="sec-lbl">Peso máximo por sesión · todo en ${unidad}</div>`+conPeso.map(tarjeta).join(""):"")
    +(sinPeso.length?`<div class="sec-lbl">Sin peso · máximo de reps o segundos</div>`+sinPeso.map(tarjeta).join(""):"");
}

function linea(vals,u){
  const W=300,H=54,P=6, mn=Math.min(...vals), mx=Math.max(...vals), rg=(mx-mn)||1;
  const pt=i=>[P+(W-2*P)*(vals.length>1?i/(vals.length-1):.5), H-P-(H-2*P)*((vals[i]-mn)/rg)];
  const d=vals.map((v,i)=>{const[x,y]=pt(i);return (i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)}).join(" ");
  const[lx,ly]=pt(vals.length-1);
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Progresión: de ${mn} a ${mx}${u?" "+u:""}">
    <path d="${d} L ${lx} ${H-P} L ${P} ${H-P} Z" fill="var(--accent-soft)" stroke="none"></path>
    <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></path>
    <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.5" fill="var(--accent)"></circle></svg>`;
}

/* ---------- acciones ---------- */
function abrirSesion(k){
  const r=k.indexOf("c:")===0
    ? (()=>{const c=rutinasPropias.find(x=>x.id===k.slice(2));
        return c?{nombre:c.nombre,sub:c.ejercicios.length+" ejercicios",ejercicios:c.ejercicios}:null})()
    : RUTINAS[k];
  if(!r) return;
  // una rutina sin ejercicios no se puede entrenar: se abre para seguir armándola
  if(!r.ejercicios.length&&k.indexOf("c:")===0){
    abrirEditor(k.slice(2)); avisar("Agrega ejercicios para poder entrenarla"); return}
  reordenar=false; panelRut=false;
  if(k!=="libre") borrarCurso();          // armar una rutina no toca el entrenamiento en curso
  sesion={id:"s"+Date.now(),fecha:hoyISO(),ts:Date.now(),rutina:k,nombre:r.nombre,sub:r.sub,
    ejercicios:r.ejercicios.map((e,i)=>({...e,abierto:i===0,nota:"",
      sets:Array.from({length:SERIES(e.o)},()=>semilla(e))}))};
  // armando en el mapa: todavía no reemplaza la sesión que pudiera estar a medias
  if(k==="libre"){ sesion.armando=true; busqueda=""; zonasSel=new Set(); vista="zonas"; render(); return }
  vista="sesion"; render();
}
function prevSet(nombre,j){
  const prev=ultimaVez(nombre,sesion&&sesion.id);
  if(!prev||j>=prev.sets.length) return null;   // sin serie equivalente: queda vacía
  return prev.sets[j];
}
function semilla(e){
  const s={ok:false};
  if(e&&e.c.includes("peso")){
    const enCurso=e.sets&&[...e.sets].reverse().find(x=>x.u);     // sigue la unidad de la última serie del ejercicio
    if(enCurso) s.u=enCurso.u;
    else{
      const prev=ultimaVez(e.n,sesion&&sesion.id);
      const con=prev&&prev.sets.find(x=>x.u);
      s.u=con?con.u:unidad;
    }
  }
  return s;
}
function buscarCampos(n){
  const p=misEjercicios.find(e=>e.n===n); if(p) return TIPO[p.t]||P;
  for(const[,ls]of BIBLIOTECA){const h=ls.find(([x])=>x===n); if(h) return TIPO[h[1]]||P}
  for(const s of historial){const e=(s.ejercicios||[]).find(x=>x.n===n); if(e&&e.c) return e.c}
  return P;
}
function agregarEjercicio(nombre,campos){
  const clave=normal(nombre);
  if(sesion.ejercicios.some(x=>normal(x.n)===clave)){   // uno solo por rutina
    avisar(nombre+" ya está en la rutina"); return false}
  const e={n:nombre,c:campos||P,abierto:true,nota:"",sets:[]};
  e.sets=[semilla(e),semilla(e),semilla(e)];
  sesion.ejercicios.push(e);
  avisar(nombre+" agregado");
  return true;
}
/* ---------- mapa corporal ---------- */
/* dibujo esquemático propio: silueta en gris y encima las zonas tocables */
const sil=`<g fill="var(--sil)" stroke="none">
  <circle cx="100" cy="33" r="21"></circle>
  <rect x="90" y="48" width="20" height="18" rx="6"></rect>
  <rect x="66" y="60" width="68" height="134" rx="18"></rect>
  <rect x="74" y="184" width="52" height="42" rx="13"></rect>
  <rect x="44" y="72" width="22" height="84" rx="11"></rect>
  <rect x="134" y="72" width="22" height="84" rx="11"></rect>
  <rect x="38" y="150" width="20" height="66" rx="10"></rect>
  <rect x="142" y="150" width="20" height="66" rx="10"></rect>
  <rect x="75" y="216" width="24" height="98" rx="12"></rect>
  <rect x="101" y="216" width="24" height="98" rx="12"></rect>
  <rect x="78" y="310" width="20" height="86" rx="10"></rect>
  <rect x="102" y="310" width="20" height="86" rx="10"></rect>
</g>`;
const esp=(z,formas)=>`<g class="zn" data-zona="${z}" role="button" tabindex="0"
  aria-label="${z}" aria-pressed="${zonasSel.has(z)?"true":"false"}">${formas}</g>`;
const par=f=>f+`<g transform="translate(200,0) scale(-1,1)">${f}</g>`;
function cuerpoFrente(){
  return `<svg viewBox="0 0 200 406" class="mapa" aria-label="Vista de frente">${sil}
    ${esp("Cuello",`<rect x="90" y="49" width="20" height="16" rx="5"></rect>`)}
    ${esp("Hombro",par(`<ellipse cx="72" cy="80" rx="14" ry="12"></ellipse>`))}
    ${esp("Pecho",par(`<path d="M72 74 h21 a4 4 0 0 1 4 4 v28 a4 4 0 0 1-4 4 h-17 a8 8 0 0 1-8-8 v-24 a4 4 0 0 1 4-4z"></path>`))}
    ${esp("Core",`<rect x="84" y="116" width="32" height="64" rx="9"></rect>`)}
    ${esp("Bíceps",par(`<ellipse cx="55" cy="108" rx="9" ry="22"></ellipse>`))}
    ${esp("Agarre",par(`<ellipse cx="48" cy="180" rx="8" ry="24"></ellipse>`))}
    ${esp("Cuádriceps",par(`<rect x="78" y="226" width="19" height="78" rx="9"></rect>`))}
    ${esp("Gemelos",par(`<ellipse cx="88" cy="348" rx="8" ry="27"></ellipse>`))}
  </svg>`;
}
function cuerpoEspalda(){
  return `<svg viewBox="0 0 200 406" class="mapa" aria-label="Vista de espalda">${sil}
    ${esp("Cuello",`<rect x="90" y="49" width="20" height="16" rx="5"></rect>`)}
    ${esp("Trapecio",`<path d="M100 62 L128 84 L118 100 L82 100 L72 84 Z"></path>`)}
    ${esp("Espalda",`<path d="M82 104 L118 104 L112 152 L88 152 Z"></path>`)}
    ${esp("Hombro",par(`<ellipse cx="72" cy="80" rx="14" ry="12"></ellipse>`))}
    ${esp("Tríceps",par(`<ellipse cx="55" cy="112" rx="9" ry="22"></ellipse>`))}
    ${esp("Agarre",par(`<ellipse cx="48" cy="180" rx="8" ry="24"></ellipse>`))}
    ${esp("Glúteos",par(`<ellipse cx="88" cy="200" rx="14" ry="16"></ellipse>`))}
    ${esp("Isquios",par(`<rect x="78" y="226" width="19" height="78" rx="9"></rect>`))}
    ${esp("Gemelos",par(`<ellipse cx="88" cy="348" rx="8" ry="27"></ellipse>`))}
  </svg>`;
}

function vZonas(app,bin){
  const sel=[...zonasSel];
  const usados=new Set(sesion.ejercicios.map(e=>e.n));
  const reco=[];
  misEjercicios.forEach(e=>{ if(zonasSel.has(e.m)) reco.push([e.n,TIPO[e.t]||P,e.m]) });
  BIBLIOTECA.forEach(([,ls])=>ls.forEach(([n,t,m])=>{ if(zonasSel.has(m)) reco.push([n,TIPO[t]||P,m]) }));
  reco.sort((a,b)=>sel.indexOf(a[2])-sel.indexOf(b[2]));
  const enSesion=sesion.ejercicios.length;
  app.innerHTML=`<p class="aviso" style="margin:12px 0 4px">Toca las zonas que vas a trabajar hoy.</p>
    <div class="cuerpos">${cuerpoFrente()}${cuerpoEspalda()}</div>
    <div class="chips" style="margin:4px 0 0">
      ${SECTORES.map(z=>`<button class="chip ${zonasSel.has(z)?"on":""}" data-zona="${esc(z)}">${esc(z)}</button>`).join("")}
    </div>
    ${sel.length?`<div class="sec-lbl">${pl(reco.length,"ejercicio","ejercicios")} para ${esc(sel.join(", "))}</div>`
      +reco.map(([n,c,m])=>`<button class="ej" style="display:flex;align-items:center;gap:11px;width:100%;padding:10px 13px;text-align:left;margin-bottom:7px;${usados.has(n)?"opacity:.5":""}"
        data-add="${esc(n)}">${figura(n)}
        <span style="flex:1;min-width:0;font-size:14.5px;font-weight:500">${esc(n)}
          <span style="display:block;font-size:11.5px;color:var(--muted);font-weight:400;margin-top:3px"><b style="color:var(--accent);font-weight:600">${esc(m)}</b> · ${
            c===R?"repeticiones":c===S?"segundos":c===D?"peso y metros":"peso y repeticiones"}${usados.has(n)?" · agregado":""}</span></span>
        <span style="font-family:var(--f-disp);font-size:22px;color:var(--accent);flex:none">${usados.has(n)?"✓":"+"}</span></button>`).join("")
      :`<div class="vacio" style="margin-top:12px"><strong>Ninguna zona elegida</strong>Toca el cuerpo o una etiqueta y aquí aparecen los ejercicios que trabajan esa zona.</div>`}
    <button class="pick-card alt" id="addEj" style="margin-top:4px;padding:13px 14px;text-align:center"><h2 style="font-size:17px">Buscar en la biblioteca</h2></button>
    ${enSesion?`<div class="sec-lbl">Elegidos · ${enSesion} ejercicio${enSesion===1?"":"s"}</div>`
      +sesion.ejercicios.map((e,i)=>`<div class="reord" style="height:auto;padding:9px 11px 9px 7px;align-items:center">
        ${figura(e.n)}
        <span class="nm">${esc(e.n)}<em>${pl(e.sets.length,"serie","series")} · ${esc(sectorDe(e.n)||"Ejercicio propio")}</em></span>
        <button class="saca" data-saca="${i}" aria-label="Sacar ${esc(e.n)}">×</button>
      </div>`).join("")
      :""}
    ${panelRut?`<div class="prog" style="margin-top:8px">
      <h3 style="font-size:17px">Nombre de la rutina</h3>
      <div style="display:flex;gap:7px;margin-top:9px">
        <input id="rutN" value="${esc(nombreSugerido())}" autocomplete="off" enterkeyhint="done"
          style="flex:1;min-width:0;background:var(--surf2);border:1px solid var(--line);border-radius:var(--r2);color:var(--fg);padding:11px;font-family:var(--f-body);font-size:16px">
        <button class="btn" id="rutOk" style="flex:0 0 auto;padding:11px 16px;font-size:17px">Guardar</button></div>
      <p style="font-size:12px;color:var(--muted);margin:9px 0 0;line-height:1.45">${enSesion
        ?"Guarda estos "+enSesion+" ejercicios como rutina para repetirla cuando quieras."
        :"Puedes guardarla solo con el nombre y agregarle ejercicios después."}</p>
     </div>`:""}`;
  bin.innerHTML=`<button class="btn ghost" id="guardarRut">${panelRut?"Cancelar":"Guardar rutina"}</button>
    <button class="btn" id="volverSes" ${enSesion?"":"disabled"}>Entrenar${enSesion?" · "+enSesion:""}</button>`;
  centrarFiguras();
}

const cuentaBiblioteca=()=>BIBLIOTECA.reduce((t,[,ls])=>t+ls.length,0)+misEjercicios.length;
function vBiblioteca(app,bin){
  const mirando=!sesion;                      // abierta desde Inicio: solo consulta
  const q=normal(busqueda.trim());
  const tipoTxt=c=>c===R?"repeticiones":c===S?"segundos":c===D?"peso y metros":"peso y repeticiones";
  const enBase=n=>BIBLIOTECA.some(([,ls])=>ls.some(([x])=>x===n));
  const registrados=misEjercicios.map(e=>[e.n,TIPO[e.t]||P,e.m||""]);
  const deSesiones=[...new Set(historial.flatMap(s=>(s.ejercicios||[]).map(e=>e.n)))]
    .filter(n=>!enBase(n)&&!misEjercicios.some(e=>e.n===n))
    .map(n=>{const h=historial.find(s=>(s.ejercicios||[]).some(e=>e.n===n));
      const e=h&&h.ejercicios.find(x=>x.n===n);
      return [n,(e&&e.c)||P,""];});
  const propios=registrados.concat(deSesiones);
  const grupos=(propios.length?[["Tuyos",propios]]:[])
    .concat(BIBLIOTECA.map(([cat,ls])=>[cat,ls.map(([n,t,m])=>[n,TIPO[t]||P,m])]));
  const usados=new Set(mirando?[]:sesion.ejercicios.map(e=>e.n));
  const pasa=(n,m)=>(!q||normal(n).includes(q))&&(!filtroSector||m===filtroSector);
  const filtrados=grupos.map(([cat,ls])=>[cat,ls.filter(([n,,m])=>pasa(n,m))]).filter(([,ls])=>ls.length);
  const exacto=grupos.some(([,ls])=>ls.some(([n])=>normal(n)===q));
  const hay=new Set(BIBLIOTECA.flatMap(([,ls])=>ls.map(([,,m])=>m)));
  app.innerHTML=`<div style="height:12px"></div>
    <input id="busca" placeholder="Buscar ejercicio" value="${esc(busqueda)}" autocomplete="off"
      style="width:100%;background:var(--surf2);border:1px solid var(--line);border-radius:var(--r2);color:var(--fg);padding:12px 13px;font-family:var(--f-body);font-size:16px">
    <div class="chips">
      <button class="chip ${filtroSector?"":"on"}" data-sector="">Todo</button>
      ${SECTORES.filter(s=>hay.has(s)).map(s=>`<button class="chip ${filtroSector===s?"on":""}" data-sector="${esc(s)}">${esc(s)}</button>`).join("")}
    </div>
    ${nuevoEj?`<div class="prog" style="margin-top:8px">
      <h3 style="font-size:17px">Nuevo ejercicio</h3>
      <input id="nuevoNom" value="${esc(nuevoEj.n)}" placeholder="Nombre del ejercicio" autocomplete="off"
        style="width:100%;margin-top:9px;background:var(--surf2);border:1px solid var(--line);border-radius:var(--r2);color:var(--fg);padding:11px 12px;font-family:var(--f-body);font-size:16px">
      <p style="font-size:12px;color:var(--muted);margin:11px 0 7px">¿Qué parte del cuerpo trabaja?</p>
      <div class="chips" style="margin:0">
        ${SECTORES.map(s=>`<button class="chip ${nuevoEj.m===s?"on":""}" data-nsector="${esc(s)}">${esc(s)}</button>`).join("")}
      </div>
      <p style="font-size:12px;color:var(--muted);margin:11px 0 7px">¿Qué anotas en cada serie?</p>
      <div class="chips" style="margin:0">
        <button class="chip ${nuevoEj.t==="p"?"on":""}" data-ntipo="p">Peso y reps</button>
        <button class="chip ${nuevoEj.t==="r"?"on":""}" data-ntipo="r">Solo reps</button>
        <button class="chip ${nuevoEj.t==="s"?"on":""}" data-ntipo="s">Segundos</button>
        <button class="chip ${nuevoEj.t==="d"?"on":""}" data-ntipo="d">Peso y metros</button>
      </div>
      <div style="display:flex;gap:7px;margin-top:12px">
        <button class="btn" id="guardarEj" style="flex:1;padding:11px;font-size:17px">Guardar${mirando?"":" y agregar"}</button>
        <button id="cancelarEj" class="mini" style="flex:0 0 auto">Cancelar</button>
      </div></div>`
    :`<div style="display:flex;gap:7px;margin-top:8px">
      <button class="chip crea" id="nuevoEjercicio" style="flex:1;text-align:center"
        >＋ Nuevo ejercicio${q&&!exacto?` «${esc(busqueda.trim())}»`:""}</button>
     </div>`}
    ${filtrados.length?filtrados.map(([cat,ls])=>`<div class="sec-lbl">${esc(cat)}</div>`+
      ls.map(([n,c,m])=>{
        const u=mirando?ultimaVez(n):null;
        return `<${mirando?"div":"button"} class="ej" style="display:flex;align-items:center;gap:11px;width:100%;padding:10px 13px;text-align:left;margin-bottom:7px;${usados.has(n)?"opacity:.5":""}"
        ${mirando?"":`data-add="${esc(n)}"`}>${figura(n)}
        <span style="flex:1;min-width:0;font-size:14.5px;font-weight:500">${esc(n)}
          <span style="display:block;font-size:11.5px;color:var(--muted);font-weight:400;margin-top:3px">${
            m?`<b style="color:var(--accent);font-weight:600">${esc(m)}</b> · `:""}${tipoTxt(c)}${usados.has(n)?" · ya está en la sesión":""}</span>
          ${mirando?`<span style="display:block;font-size:11.5px;color:var(--muted);font-weight:400;margin-top:3px">${
            u?`Última vez <b style="color:var(--fg)">${esc(resumenSets(u.sets))}</b> · ${fechaCorta(u.fecha)}`:esc(tip(n))}</span>`:""}</span>
        ${mirando?(modoEdicion&&misEjercicios.some(x=>x.n===n)
            ?`<button class="mvx${armado("ej:"+n)?" peligro":""}" data-borrarej="${esc(n)}">Borrar</button>`:"")
          :`<span style="font-family:var(--f-disp);font-size:22px;color:var(--accent);flex:none">${usados.has(n)?"✓":"+"}</span>`}
        </${mirando?"div":"button"}>`}).join("")).join("")
      :`<div class="vacio" style="margin-top:14px"><strong>Sin resultados</strong>${
        filtroSector?"Prueba con otro sector o toca Todo."
        :mirando?"Los ejercicios propios aparecen aquí después de usarlos una vez."
        :"Escribe el nombre y créalo como ejercicio propio."}</div>`}
    ${mirando?`<p class="aviso">Para armar una rutina con estos ejercicios, usa <b>Crear rutina</b> en el inicio.${
      misEjercicios.length?" Los tuyos se borran con el botón de modificar, arriba.":""}</p>`:""}`;
  bin.innerHTML=`<button class="btn" id="volverSes">${mirando?"Volver":"Listo"}</button>`;
  const nn=document.getElementById("nuevoNom");
  if(nn) nn.oninput=()=>{ if(nuevoEj) nuevoEj.n=nn.value };
  const b=document.getElementById("busca");
  b.oninput=()=>{busqueda=b.value; const pos=b.selectionStart; vBiblioteca(app,bin);
    const nb=document.getElementById("busca"); nb.focus(); try{nb.setSelectionRange(pos,pos)}catch(err){}};
  centrarFiguras();
}
async function terminar(){
  const s={id:sesion.id,fecha:sesion.fecha,ts:sesion.ts,rutina:sesion.rutina,nombre:sesion.nombre,
    ejercicios:sesion.ejercicios.map(e=>({n:e.n,o:e.o,c:e.c,nota:e.nota||"",
      sets:e.sets.filter(hechoSet).map(x=>{const o={ok:true};
        e.c.forEach(c=>{if(lleno(x[c])) o[c]=limpiarNum(x[c])});
        if(o.peso!=null) o.u=uniDe(x);
        return o})}))
      .filter(e=>e.sets.length)};
  if(!s.ejercicios.length){avisar("No hay series marcadas");return}
  await guardarSesion(s); sesion=null; borrarCurso(); vista="inicio"; render();
  avisar("Sesión guardada");
}

/* empezar una sesión nueva descarta la que quedó a medias: pregunta antes de hacerlo.
   Si hay choque, «seguir» corre solo después de confirmar */
function chocaConCurso(k,nombre,seguir){
  const c=leerCurso();
  if(!c||(sesion&&c.id===sesion.id)) return false;
  const n=c.ejercicios.reduce((a,e)=>a+(e.sets||[]).filter(hechoSet).length,0);
  confirmar("choque:"+k,{texto:`Tienes <b>${esc(c.nombre)}</b> a medio hacer${n?" ("+pl(n,"serie marcada","series marcadas")+")":""}. Empezar ${esc(nombre)} la descarta.`,
    si:"Descartar y empezar",no:"Cancelar"},seguir);
  return true;
}

/* ---------- exportar respaldo ----------
   Solo lee lo que ya está en memoria y en el teléfono,
   así funciona igual sin señal. Formato versionado para importarlo en la PWA. */
function armarRespaldo(){
  const d=new Date(), dos=n=>String(n).padStart(2,"0");
  const local=hoyISO()+"T"+dos(d.getHours())+":"+dos(d.getMinutes());
  const copia=x=>JSON.parse(JSON.stringify(x??null));
  return {
    formato:"pesas-enduro-respaldo",
    version:1,
    app:"Pesas Enduro",
    exportado:d.toISOString(),
    exportadoLocal:local,
    origen:"solo-telefono",
    conteo:{sesiones:historial.length,rutinasPropias:rutinasPropias.length,ejerciciosPropios:misEjercicios.length},
    sesiones:copia(historial),
    rutinasPropias:copia(rutinasPropias),
    ejerciciosPropios:copia(misEjercicios),
    configuracion:{unidad:unidad,basesOcultas:copia(basesOcultas),cortes:cortesTotal(),tema:lsTema()||"dark"},
    sesionEnCurso:copia(leerCurso()),
    rutinasBase:BASES.concat("libre").map(k=>({id:k,nombre:RUTINAS[k].nombre,sub:RUTINAS[k].sub,oculta:basesOcultas.includes(k)})),
    leyenda:{
      campos:"peso y reps | reps | seg | peso y metros (c de cada ejercicio)",
      tipoEjercicioPropio:{p:"peso+reps",r:"reps",s:"segundos",d:"peso+metros"},
      u:"unidad del peso de cada serie (kg o lb)",
      o:"objetivo series×reps"
    }
  };
}
async function exportarRespaldo(){
  if(exportando) return;                         // dos toques seguidos no abren dos avisos
  exportando=true; if(vista==="historial"||vista==="inicio") render();
  const r=armarRespaldo();
  const nombre="pesas-enduro-respaldo-"+hoyISO()+".json";
  const texto=JSON.stringify(r,null,2);
  const fin=(msg,ok)=>{
    // anota qué sesiones quedaron en el archivo, para el recordatorio de Inicio
    if(ok) lsRespaldo({ts:Date.now(),ids:r.sesiones.map(s=>String(s.id))});
    exportando=false; if(vista==="historial"||vista==="inicio") render(); if(msg) avisar(msg)};
  const cuantas=r.conteo.sesiones+" sesi"+(r.conteo.sesiones===1?"ón":"ones");
  /* en iPhone la descarga falla con la app instalada: se abre el menú Compartir
     (Guardar en Archivos, AirDrop, correo…). En el resto, descarga directa. */
  const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  let archivo=null; try{ archivo=new File([texto],nombre,{type:"application/json"}) }catch(e){}
  if(ios&&archivo&&navigator.canShare&&navigator.share){
    try{
      if(navigator.canShare({files:[archivo]})){
        await navigator.share({files:[archivo],title:nombre});
        fin("Respaldo listo: "+cuantas,true); return}
    }catch(e){
      if(e&&e.name==="AbortError"){ fin("Exportación cancelada"); return}
      // si compartir falla por otra razón, se intenta la descarga
    }
  }
  try{
    const url=URL.createObjectURL(archivo||new Blob([texto],{type:"application/json"}));
    const a=document.createElement("a"); a.href=url; a.download=nombre;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    fin("Respaldo descargado: "+cuantas,true);
  }catch(e){ fin("No se pudo exportar en este navegador") }
}

/* ---------- importar respaldo ----------
   Lee un JSON exportado por la app (de la versión artifact o de esta) y suma
   lo que falte. No borra ni cambia nada de lo que ya tienes en el teléfono:
   una sesión que ya está (mismo id) se deja como está, así importar dos veces
   no duplica. Las rutinas base no se tocan. */
function elegirRespaldo(){
  if(importando) return;
  let inp=document.getElementById("archivoRespaldo");
  if(!inp){
    inp=document.createElement("input"); inp.type="file"; inp.id="archivoRespaldo";
    inp.accept="application/json,.json"; inp.hidden=true;
    inp.addEventListener("change",()=>{ const f=inp.files&&inp.files[0]; inp.value=""; if(f) importarRespaldo(f) });
    document.body.appendChild(inp);
  }
  inp.click();
}
async function importarRespaldo(archivo){
  if(importando) return;
  importando=true; if(vista==="historial"||vista==="inicio") render();
  let msg;
  try{
    let datos;
    try{ datos=JSON.parse(await archivo.text()) }catch(e){ throw new Error("formato") }
    const r=await Almacen.importar(datos);
    await cargar();
    const pl=(n,a,b)=>n+" "+(n===1?a:b);
    const partes=[];
    partes.push(r.nuevas?pl(r.nuevas,"sesión nueva","sesiones nuevas"):"ninguna sesión nueva");
    if(r.yaEstaban+r.distintas) partes.push(pl(r.yaEstaban+r.distintas,"ya estaba","ya estaban"));
    if(r.rutinas) partes.push(pl(r.rutinas,"rutina","rutinas"));
    if(r.ejercicios) partes.push(pl(r.ejercicios,"ejercicio","ejercicios"));
    if(r.curso) partes.push("1 sesión a medias");
    msg="Importado: "+partes.join(", ");
    if(r.invalidas) msg+=". "+pl(r.invalidas,"sesión ilegible omitida","sesiones ilegibles omitidas");
  }catch(e){
    msg=e&&e.message==="formato"?"Ese archivo no es un respaldo de Pesas Enduro"
      :e&&e.message==="version"?"Ese respaldo es de una versión más nueva de la app"
      :"No se pudo importar. No se cambió nada";
  }
  importando=false; render(); avisar(msg,5000);
}

/* ---------- navegación hacia atrás ---------- */
const puedeVolver=()=>!(vista==="inicio"&&!reordenar&&!confirma);
function irAtras(){
  if(!puedeVolver()) return false;
  if(confirma){ const c=confirma; confirma=null; render(); if(c.alNo) c.alNo(); return true}   // atrás = Cancelar
  if(reordenar){reordenar=false;render();return true}
  if(vista==="rutinas"){vista="inicio";render();return true}
  if(vista==="zonas"){ if(panelRut){panelRut=false;render();return true}
    const v=sesion&&sesion.desdeRutinas?"rutinas":"inicio"; sesion=null; vista=v; render(); return true}
  if(vista==="detalle"){vista="historial";render();return true}
  if(vista==="biblioteca"){
    if(!sesion) vista="inicio";                                // abierta solo para consultarla
    else if(sesion.editando) vista="sesion";                   // el editor acepta cero ejercicios
    else if(sesion.armando) vista="zonas";                     // armando la sesión libre: vuelve al mapa
    else if(!sesion.ejercicios.length){sesion=null;vista="inicio"}
    else vista="sesion";
    render(); return true}
  if(sesion&&sesion.editando){ salirEditor(); return true}     // con cambios, pregunta antes
  const g=sesionViva(sesion); if(g) pausarSesion(); sesion=null; vista="inicio"; render();
  if(g)avisar("Guardada: puedes continuarla desde Inicio");
  return true;
}

/* el gesto de atrás del sistema llega como un paso de historial: se guarda una
   entrada mientras haya dónde volver, y al consumirla se retrocede dentro de la app */
let marcaPropia=false;
function marcarHistorial(){
  if(!puedeVolver()||location.hash==="#nav") return;
  try{ marcaPropia=true; location.hash="nav"; setTimeout(()=>{marcaPropia=false},0) }catch(e){}
}
window.addEventListener("hashchange",()=>{
  if(marcaPropia||location.hash==="#nav") return;
  if(irAtras()) marcarHistorial();                              // sigue habiendo dónde volver
});

/* y el mismo gesto hecho dentro de la página: desde cualquier borde hacia el centro */
(function gestos(){
  let x0=0,y0=0,activo=false;
  addEventListener("touchstart",ev=>{
    if(ev.touches.length!==1||!puedeVolver()){activo=false;return}
    const t=ev.touches[0], a=ev.target;
    if(a.closest&&a.closest(".grip,input,textarea,.serie")){activo=false;return}
    x0=t.clientX; y0=t.clientY;
    activo = x0<=28 || x0>=innerWidth-28;                       // solo empezando en un borde
  },{passive:true});
  addEventListener("touchend",ev=>{
    if(!activo) return; activo=false;
    const t=ev.changedTouches[0], dx=t.clientX-x0, dy=t.clientY-y0;
    if(Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*0.6) return;  // tiene que ser claramente horizontal
    if((x0<=28&&dx>0)||(x0>=innerWidth-28&&dx<0)) irAtras();
  },{passive:true});
})();

/* ---------- eventos ---------- */
/* tocar kg/lb no debe bajar el teclado mientras anotas un peso */
document.addEventListener("pointerdown",ev=>{
  const b=ev.target.closest&&ev.target.closest("[data-uniej]");
  const a=document.activeElement;
  if(b&&a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA")) ev.preventDefault();
},{passive:false});

document.addEventListener("click",ev=>{
  if(!ev.target||!ev.target.closest) return;
  const t=ev.target.closest("[data-ir],[data-abrir],[data-ok],[data-ver],[data-usar],[data-uniej],[data-unihist],[data-copia],[data-borrarses],[data-saca],[data-mas],[data-menos],[data-add],[data-quita],[data-quitaSes],[data-sector],[data-nsector],[data-ntipo],[data-borrarej],[data-borrarRut],[data-editarRut],[data-copiarRut],[data-ocultarbase],[data-crear],[data-zona],#cancelar,#terminar,#addEj,#atras,#tema,#uni,#borrar,#volverSes,#ordenar,#finOrden,#confSi,#confNo,#guardarRut,#rutOk,#guardarCambios,#actualizarRut,#verRutinas,#crearRutina,#retomar,#restaurarBases,#irSesiones,#nuevoEjercicio,#guardarEj,#cancelarEj,#descartarCurso,#resetCortes,#exportar,#importar,#reabrir,#finSin,#finMarcar,#finVolver");
  if(!t) return;
  // cualquier otro toque cancela las confirmaciones pendientes de la sesión
  if(finArmado&&!["terminar","finSin","finMarcar","finVolver"].includes(t.id)) finArmado=false;
  if(t.id==="confSi"){ const c=confirma; confirma=null; if(c) c.accion(); else render(); return}
  if(t.id==="confNo"){ const c=confirma; confirma=null; render(); if(c&&c.alNo) c.alNo(); return}
  const habia=confirma;
  manejarClick(t);
  // el toque fue a otra cosa: la pregunta se cancela (si nadie redibujó, se quita la franja)
  if(habia&&confirma===habia){ confirma=null; render() }
});
function manejarClick(t){
  if(t.id==="tema"){ const nuevo=document.documentElement.getAttribute("data-theme")==="light"?"dark":"light";
    lsTema(nuevo); aplicarTema(nuevo); return}
  if(t.id==="uni"){unidad=unidad==="kg"?"lb":"kg";guardarUnidad();render();return}
  if(t.id==="verRutinas"){
    if(vista==="historial"||vista==="rutinas"||vista==="biblioteca"){   // modifica la pantalla abierta
      modoEdicion=!modoEdicion; render();
      avisar(modoEdicion
        ?(vista==="historial"?"Puedes borrar sesiones"
          :vista==="rutinas"?"Puedes borrar rutinas":"Puedes borrar los ejercicios que agregaste")
        :"Listo");
      return}
    if(vista==="sesion"){                           // dentro de una rutina propia: edita esa misma
      const r=rutinaDeSesion(); if(!r) return;
      if(sesion.ejercicios.some(e=>e.sets.some(hechoSet))){
        avisar("Termina o pausa la sesión primero"); return}
      pausarSesion();
      abrirEditor(r.id); sesion.desdeSesion=true; render(); return}
    sesion=null; reordenar=false; vista="rutinas"; render(); return}
  if(t.id==="crearRutina"){const d=vista==="rutinas"; abrirSesion("libre");
    if(d&&sesion) sesion.desdeRutinas=true;                    // atrás vuelve a Mis rutinas
    return}
  if(t.id==="retomar"){const c=leerCurso(); if(!c) return;
    sesion=c; reordenar=false; panelRut=false; vista="sesion"; render();
    avisar("Sesión recuperada"); return}
  if(t.id==="resetCortes"){lsCortes(0); render(); avisar("Contador reiniciado"); return}
  if(t.id==="descartarCurso"){const c=leerCurso(); if(!c) return;
    const n=c.ejercicios.reduce((a,e)=>a+(e.sets||[]).filter(hechoSet).length,0);
    confirmar("desc",{texto:`¿Descartar <b>${esc(c.nombre)}</b>?${n?" Se pierden "+pl(n,"serie marcada","series marcadas")+".":""} No se puede deshacer.`,
      si:"Descartar",no:"Conservar"},()=>{ borrarCurso(); render(); avisar("Sesión descartada") });
    return}
  if(t.id==="ordenar"){reordenar=!reordenar;render();return}
  if(t.id==="finOrden"){reordenar=false;render();return}
  if(t.id==="atras"){ irAtras(); return}
  if(t.id==="exportar"){ exportarRespaldo(); return}
  if(t.id==="importar"){ elegirRespaldo(); return}
  if(t.id==="reabrir"){ reabrirApp(); return}
  if(t.id==="volverSes"){
    if(!sesion){ vista="inicio"; render(); return}            // la biblioteca abierta para mirar
    if(!sesion.ejercicios.length&&!sesion.editando){avisar("Agrega al menos un ejercicio");return}
    const entrar=()=>{
      if(!sesion.editando&&(sesion.armando||vista==="zonas")){ borrarCurso(); delete sesion.armando }   // vas a entrenar lo recién armado
      vista="sesion"; render();
    };
    if(!sesion.editando&&(sesion.armando||vista==="zonas")&&chocaConCurso("libre","esta sesión libre",entrar)) return;
    entrar(); return}
  if(t.dataset.add){ agregarEjercicio(t.dataset.add, buscarCampos(t.dataset.add)); render(); return}
  if(t.id==="nuevoEjercicio"){ nuevoEj={n:busqueda.trim(),m:"",t:"p"}; render();
    const el=document.getElementById("nuevoNom"); if(el&&!nuevoEj.n) el.focus(); return}
  if(t.id==="cancelarEj"){ nuevoEj=null; render(); return}
  if(t.dataset.nsector){ if(nuevoEj){nuevoEj.m=nuevoEj.m===t.dataset.nsector?"":t.dataset.nsector; render()} return}
  if(t.dataset.ntipo){ if(nuevoEj){nuevoEj.t=t.dataset.ntipo; render()} return}
  if(t.id==="guardarEj"){
    const el=document.getElementById("nuevoNom"), n=((el?el.value:nuevoEj.n)||"").trim();
    if(!n){ avisar("Ponle un nombre"); if(el) el.focus(); return}
    if(!nuevoEj.m){ avisar("Elige qué parte del cuerpo trabaja"); return}
    const clave=normal(n);
    if(misEjercicios.some(e=>normal(e.n)===clave)||BIBLIOTECA.some(([,ls])=>ls.some(([x])=>normal(x)===clave))){
      avisar("«"+n+"» ya está en la biblioteca"); return}
    misEjercicios=misEjercicios.concat({n:n,t:nuevoEj.t||"p",m:nuevoEj.m});
    guardarConfig();
    const conSesion=!!sesion;
    nuevoEj=null; busqueda="";
    if(conSesion){ agregarEjercicio(n,TIPO[misEjercicios[misEjercicios.length-1].t]||P); vista=sesion.armando?"zonas":"sesion" }
    render(); avisar(conSesion?n+" creado y agregado":n+" quedó en la biblioteca"); return}
  if(t.dataset.borrarej){ const n=t.dataset.borrarej;
    confirmar("ej:"+n,{texto:`¿Borrar <b>${esc(n)}</b> de la biblioteca? Tus sesiones con ese ejercicio no cambian.`,si:"Borrar"},()=>{
      misEjercicios=misEjercicios.filter(e=>e.n!==n); guardarConfig(); render();
      avisar(n+" salió de la biblioteca") });
    return}
  if(t.dataset.ir){const k=t.dataset.ir;
    if(k==="historial"||k==="progreso"||k==="rutinas"||k==="biblioteca"){
      if(k==="biblioteca"){ sesion=null; busqueda=""; filtroSector="" }
      vista=k;
    } else {
      const nom=k.indexOf("c:")===0?((rutinasPropias.find(x=>x.id===k.slice(2))||{}).nombre||"esta rutina"):(RUTINAS[k]||{}).nombre;
      if(chocaConCurso(k,"«"+esc(nom)+"»",()=>abrirSesion(k))) return;
      abrirSesion(k); return }
    render();return}
  if(t.dataset.borrarrut){const id=t.dataset.borrarrut, r=rutinasPropias.find(x=>x.id===id); if(!r) return;
    confirmar("rut:"+id,{texto:`¿Borrar la rutina <b>${esc(r.nombre)}</b>? Tu historial no cambia.`,si:"Borrar"},()=>{
      borrarRutina(id).then(()=>{render();avisar("Rutina borrada")}) });
    return}
  if(t.dataset.ocultarbase){const k=t.dataset.ocultarbase;
    confirmar("base:"+k,{texto:`¿Sacar <b>${esc(RUTINAS[k].nombre)}</b> de la lista? La rutina base no se borra y puedes restaurarla.`,si:"Sacar"},()=>{
      ocultarBase(k); render(); avisar("«"+RUTINAS[k].nombre+"» fuera de la lista") });
    return}
  if(t.id==="restaurarBases"){restaurarBases(); render(); avisar("Rutinas base restauradas"); return}
  if(t.id==="irSesiones"){modoEdicion=true; vista="historial"; render(); return}
  if(t.dataset.editarrut){abrirEditor(t.dataset.editarrut); return}
  if(t.dataset.copiarrut){copiarRutina(t.dataset.copiarrut); return}
  if(t.id==="guardarCambios"){guardarCambios(); return}
  if(t.id==="actualizarRut"){actualizarRutinaDesdeSesion(); return}
  if(t.dataset.quitases!=null&&t.dataset.quitases!==""){const i=+t.dataset.quitases, e=sesion.ejercicios[i]; if(!e) return;
    const n=e.sets.filter(hechoSet).length;
    confirmar("quita:"+i,{texto:`¿Quitar <b>${esc(e.n)}</b> de esta sesión?${n?" Se pierden "+pl(n,"serie marcada","series marcadas")+".":""}`,si:"Quitar"},()=>{
      if(sesion.ejercicios[i]!==e) return;
      sesion.ejercicios.splice(i,1); render(); avisar(e.n+" quitado de esta sesión") });
    return}
  if(t.dataset.quita!=null&&t.dataset.quita!==""){const i=+t.dataset.quita;
    if(sesion.ejercicios.length<=1){avisar("La rutina necesita al menos un ejercicio");return}
    const [q]=sesion.ejercicios.splice(i,1); render(); avisar(q.n+" quitado"); return}
  if(t.dataset.sector!=null){filtroSector=t.dataset.sector; render(); return}
  if(t.dataset.zona){const z=t.dataset.zona;
    if(zonasSel.has(z)) zonasSel.delete(z); else zonasSel.add(z);
    render(); return}
  if(t.id==="guardarRut"){panelRut=!panelRut; render();
    const el=document.getElementById("rutN"); if(el){el.focus();el.select()} return}
  if(t.id==="rutOk"){const el=document.getElementById("rutN"), n=(el?el.value:"").trim();
    if(!n){if(el)el.focus();return}
    const desdeMapa=vista==="zonas";
    if(vista==="detalle"&&detalle){                      // una sesión ya terminada pasa a ser rutina
      const lista=(detalle.ejercicios||[]).filter(e=>(e.sets||[]).some(hechoSet))
        .map(e=>({n:e.n,c:e.c,sets:(e.sets||[]).filter(hechoSet)}));
      if(!lista.length){avisar("Esta sesión no tiene series marcadas"); return}
      guardarRutina(n,lista);
    } else guardarRutina(n);
    panelRut=false;
    if(desdeMapa){ vista=sesion&&sesion.desdeRutinas?"rutinas":"inicio"; sesion=null }
    render(); return}
  if(t.dataset.borrarses){const id=t.dataset.borrarses, s=historial.find(x=>x.id===id); if(!s) return;
    confirmar("ses:"+id,{texto:`¿Borrar <b>${esc(s.nombre)}</b> del ${fechaLarga(s.fecha)}? No se puede deshacer.`,si:"Borrar"},()=>{
      borrarSesion(id);
      if(detalle&&detalle.id===id) detalle=null;
      render(); avisar("Sesión borrada") });
    return}
  if(t.dataset.ver){detalle=historial.find(s=>s.id===t.dataset.ver);
    if(detalle){panelRut=false; vista="detalle"; render()} return}
  if(t.dataset.unihist!=null&&t.dataset.unihist!==""&&detalle){const k=+t.dataset.unihist, e=(detalle.ejercicios||[])[k];
    if(!e) return;
    const cp=e.sets.filter(x=>x.ok&&x.peso!=null&&x.peso!==""); if(!cp.length) return;
    const antes=uniDe(cp[0]), nueva=antes==="kg"?"lb":"kg";
    confirmar("uni:"+k,{texto:`¿<b>${esc(e.n)}</b> era en ${nueva}? Cambia solo la etiqueta: ${esc(cp[0].peso)} ${antes} pasa a ${esc(cp[0].peso)} ${nueva}.`,
      si:"Sí, era "+nueva,no:"Dejar en "+antes},()=>{
      cp.forEach(x=>{x.u=nueva});
      lsGuardar(historial); render(); avisar(e.n+": corregido a "+nueva) });
    return}
  if(t.id==="borrar"){const d=detalle; if(!d) return;
    confirmar("det",{texto:`¿Borrar <b>${esc(d.nombre)}</b> del ${fechaLarga(d.fecha)}? No se puede deshacer.`,si:"Borrar"},()=>{
      borrarSesion(d.id); detalle=null; vista="historial"; render(); avisar("Sesión borrada") });
    return}
  if(t.id==="cancelar"){
    if(sesion&&sesion.editando){ salirEditor(); return}
    const g=sesionViva(sesion);
    if(g) pausarSesion();
    sesion=null; vista="inicio"; render();
    if(g) avisar("Guardada: puedes continuarla desde Inicio"); return}
  if(t.id==="terminar"){
    const {completas,parciales}=seriesSinMarcar(sesion);
    if(completas.length||parciales.length){ finArmado=true; render(); return}   // no se pierde nada en silencio
    terminar(); return}
  if(t.id==="finVolver"){finArmado=false; render(); return}
  if(t.id==="finSin"){finArmado=false; terminar(); return}
  if(t.id==="finMarcar"){
    seriesSinMarcar(sesion).completas.forEach(({i,j})=>{sesion.ejercicios[i].sets[j].ok=true});
    finArmado=false; guardarCurso(); terminar(); return}
  if(t.id==="addEj"){busqueda="";vista="biblioteca";render();return}
  if(t.dataset.abrir!=null){const i=+t.dataset.abrir;
    sesion.ejercicios[i].abierto=!sesion.ejercicios[i].abierto; render();
    const el=document.querySelector(`[data-ej="${i}"]`); if(el&&sesion.ejercicios[i].abierto)
      el.scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
    return}
  if(t.dataset.usar){const[i,j,c]=t.dataset.usar.split("|"), e=sesion.ejercicios[+i];
    const pend=e.sets.findIndex((x,k)=>k<+j&&!x.ok);
    if(pend>=0){avisar("Cierra primero la serie "+(pend+1)); return}
    const p=prevSet(e.n,+j);
    if(p&&p[c]!=null&&p[c]!==""){ const d=e.sets[+j];
      if(c==="peso"){ if(!d.u) d.u=uniDe(p); d.peso=pesoEn(p.peso,uniDe(p),d.u) }   // convertido a la unidad de esta serie
      else d[c]=p[c] }
    render(); return}
  if(t.dataset.saca!=null&&t.dataset.saca!==""){const i=+t.dataset.saca;
    const [q]=sesion.ejercicios.splice(i,1); render(); avisar(q.n+" sacado"); return}
  if(t.dataset.copia){const[i,j]=t.dataset.copia.split("|").map(Number), e=sesion.ejercicios[i];
    const a=e.sets[j-1], d=e.sets[j];
    e.c.forEach(c=>{ if(a[c]!=null&&String(a[c]).trim()!=="") d[c]=a[c] });
    if(a.u) d.u=a.u;
    render(); return}
  if(t.dataset.uniej!=null&&t.dataset.uniej!==""){const i=+t.dataset.uniej, e=sesion.ejercicios[i];
    const abiertas=e.sets.filter(s=>!s.ok);
    if(!abiertas.length){avisar("Series cerradas. Reabre una para cambiar su unidad");return}
    const nueva=uniEj(e)==="kg"?"lb":"kg";
    abiertas.forEach(s=>{s.u=nueva});        // las series sin marcar de ESTE ejercicio; las marcadas quedan como se anotaron
    render(); avisar(e.n+" en "+nueva+(abiertas.length<e.sets.length?" desde la serie "+(e.sets.indexOf(abiertas[0])+1):"")); return}
  if(t.dataset.mas){const i=+t.dataset.mas, e=sesion.ejercicios[i];
    e.sets.push(semilla(e)); render(); return}
  if(t.dataset.menos){const i=+t.dataset.menos, e=sesion.ejercicios[i];
    if(e.sets.length<=1) return;
    const u=e.sets[e.sets.length-1];
    const conDatos=u.ok||e.c.some(c=>u[c]!=null&&String(u[c]).trim()!=="");
    if(!conDatos){ e.sets.pop(); render(); return}
    confirmar("menos:"+i,{texto:`¿Borrar la serie ${e.sets.length} de <b>${esc(e.n)}</b>? Tiene datos anotados${u.ok?" y está marcada":""}.`,si:"Borrar serie"},()=>{
      if(sesion.ejercicios[i]!==e||e.sets[e.sets.length-1]!==u) return;
      e.sets.pop(); render(); avisar("Serie borrada") });
    return}
  if(t.dataset.ok){const[i,j]=t.dataset.ok.split("|").map(Number), e=sesion.ejercicios[i], s=e.sets[j];
    if(!s.ok){
      const pend=e.sets.findIndex((x,k)=>k<j&&!x.ok);     // ninguna serie se salta
      if(pend>=0){
        avisar("Cierra primero la serie "+(pend+1));
        const f=e.c.find(c=>{const v=e.sets[pend][c];return v==null||String(v).trim()===""});
        const inp=document.getElementById("c-"+i+"-"+pend+"-"+(f||e.c[0])); if(inp) inp.focus();
        return}
      const falta=e.c.filter(c=>s[c]==null||String(s[c]).trim()===""||numDe(s[c])==null);
      if(falta.length){
        avisar("Falta "+falta.map(c=>etiqueta(c)||"el peso").join(" y "));
        const inp=document.getElementById("c-"+i+"-"+j+"-"+falta[0]); if(inp) inp.focus();
        return}
      e.c.forEach(c=>{ s[c]=limpiarNum(s[c]) });
      const marcar=()=>{ if(s.ok) return; s.ok=true; iniciarDescanso(e,j); render() };
      /* un peso más de 50% sobre la serie anterior o la vez anterior suele ser un error de tipeo */
      if(e.c.includes("peso")&&!armado("tick:"+i+"|"+j)){
        const v=numDe(s.peso), su=uniDe(s), refs=[];
        if(j>0&&lleno(e.sets[j-1].peso)) refs.push(numDe(pesoEn(e.sets[j-1].peso,uniDe(e.sets[j-1]),su)));
        const p=prevSet(e.n,j); if(p&&lleno(p.peso)) refs.push(numDe(pesoEn(p.peso,uniDe(p),su)));
        const ref=refs.filter(x=>x>0)[0];
        if(ref&&v>ref*1.5){
          const corregir=()=>{ const inp=document.getElementById("c-"+i+"-"+j+"-peso"); if(inp){ inp.focus(); try{inp.select()}catch(err){} } };
          confirmar("tick:"+i+"|"+j,{texto:`¿<b>${esc(s.peso)} ${su}</b> en ${esc(e.n)}? Antes fueron ${+ref.toFixed(1)} ${su}.`,
            si:"Sí, marcar",no:"Corregir",alNo:corregir},marcar);
          return}
      }
      if(armado("tick:"+i+"|"+j)) confirma=null;
      s.ok=true;
      iniciarDescanso(e,j);
    } else {
      e.sets.forEach((x,k)=>{ if(k>=j) x.ok=false });        // al reabrir una, se reabren las siguientes
      const dc=sesion.descanso;                               // el descanso de una serie reabierta ya no corre
      if(dc&&dc.n===e.n&&dc.j>=j) sesion.descanso=null;
    }
    render(); return}
}
/* la tecla «listo» del teclado guarda la rutina: así no hay que alcanzar
   el botón de abajo con el teclado abierto tapándolo */
document.addEventListener("keydown",ev=>{
  const z=ev.target&&ev.target.closest&&ev.target.closest("[data-zona]");
  if(z&&(ev.key==="Enter"||ev.key===" ")){ ev.preventDefault();
    const n=z.dataset.zona; if(zonasSel.has(n)) zonasSel.delete(n); else zonasSel.add(n);
    render(); return}
  if(ev.key==="Enter"&&ev.target&&ev.target.id==="rutN"){ ev.preventDefault(); ev.target.blur();
    const ok=document.getElementById("rutOk"); if(ok) ok.click(); return}
  if(ev.key!=="Enter"||!ev.target||ev.target.id!=="rutNom") return;
  ev.preventDefault(); ev.target.blur();
  if(sesion&&sesion.editando) guardarCambios();
});
document.addEventListener("input",ev=>{
  const el=ev.target;
  if(el.dataset.nom){ sesion.nombre=el.value; guardarCurso();
    if(confirma){ confirma=null; render() } return}                     // escribir cancela la pregunta   // el nombre vive en la sesión, no solo en el input
  if(el.dataset.in){const[i,j,c]=el.dataset.in.split("|");
    const v=limpiarNum(el.value);
    if(v!==el.value){                                         // coma a punto, sin letras: el cursor queda donde estaba
      let pos=null; try{ pos=limpiarNum(el.value.slice(0,el.selectionStart)).length }catch(e){}
      el.value=v; try{ if(pos!=null) el.setSelectionRange(pos,pos) }catch(e){}
    }
    sesion.ejercicios[+i].sets[+j][c]=v;
    if(finArmado||confirma){ finArmado=false; confirma=null; render() }   // cambió lo anotado: la pregunta ya no vale
    guardarCurso(); return}
  if(el.dataset.nota!=null){sesion.ejercicios[+el.dataset.nota].nota=el.value; guardarCurso()}
});

/* ---------- temporizador de descanso ----------
   Parte al marcar ✓ con el descanso del ejercicio. Guarda la hora de término
   (no una cuenta): así sigue bien aunque la app se recargue, se pause o el
   teléfono la deje en segundo plano. Vive en la sesión en curso, nunca en el historial. */
let descFin=null;                    // {n,j,hasta}: aviso de «terminó» que se muestra unos segundos
let audioCtx=null;
function iniciarDescanso(e,j){
  const total=descansoDe(e);
  sesion.descanso={n:e.n,j:j,total:total,fin:Date.now()+total*1000};
  descFin=null;
  if(!navigator.vibrate&&!audioCtx){            // sin vibración (iPhone): un pitido; el audio se habilita con este toque
    try{ const A=window.AudioContext||window.webkitAudioContext; if(A) audioCtx=new A() }catch(err){}
  }
  try{ if(audioCtx&&audioCtx.state==="suspended") audioCtx.resume() }catch(err){}
}
function avisarFinDescanso(){
  try{ if(navigator.vibrate&&navigator.vibrate([300,150,300,150,600])) return }catch(err){}
  try{
    if(!audioCtx) return;
    [0,0.35,0.7].forEach((t,k)=>{
      const o=audioCtx.createOscillator(), g=audioCtx.createGain(), t0=audioCtx.currentTime+t;
      o.frequency.value=k===2?1320:880; o.connect(g); g.connect(audioCtx.destination);
      g.gain.setValueAtTime(0.0001,t0); g.gain.exponentialRampToValueAtTime(0.4,t0+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+0.25); o.start(t0); o.stop(t0+0.3);
    });
  }catch(err){}
}
const descVisible=()=>sesionViva(sesion)&&(vista==="sesion"||vista==="biblioteca")&&!finArmado&&!confirma;
let descClave="";
function pintarDescanso(forzar){
  const caja=document.getElementById("descanso"); if(!caja) return;
  const d=sesion&&sesion.descanso, ahora=Date.now();
  if(d&&ahora>=d.fin){                                   // terminó
    const atraso=ahora-d.fin;
    sesion.descanso=null; guardarCurso();
    if(atraso<5*60*1000){                                // si volviste mucho después, no hay nada que avisar
      descFin={n:d.n,j:d.j,hasta:ahora+6000};
      if(atraso<4000&&document.visibilityState==="visible") avisarFinDescanso();
    }
  }
  if(descFin&&(ahora>=descFin.hasta||(sesion&&sesion.descanso))) descFin=null;
  const ver=descVisible()&&!!(sesion.descanso||descFin);
  caja.hidden=!ver; document.body.classList.toggle("con-desc",ver);
  if(!ver){ descClave=""; return }
  const dd=sesion.descanso;
  const clave=dd?"c|"+dd.n+"|"+dd.j:"f|"+descFin.n;
  if(clave!==descClave||forzar){
    descClave=clave;
    caja.className="descanso"+(dd?"":" fin");
    caja.innerHTML=dd
      ?`<div class="desc-in">
          <div class="desc-t"><span class="desc-lbl">Descanso · ${esc(dd.n)} · serie ${dd.j+1}</span>
            <span class="desc-num num" id="descNum" role="timer" aria-live="off"></span></div>
          <button class="desc-b" data-desc="-15" aria-label="Quitar 15 segundos">−15</button>
          <button class="desc-b" data-desc="15" aria-label="Sumar 15 segundos">+15</button>
          <button class="desc-b desc-x" data-desc="x">Saltar</button>
        </div><div class="desc-barra"><i id="descBarra"></i></div>`
      :`<div class="desc-in"><div class="desc-t"><span class="desc-lbl">Descanso terminado</span>
          <span class="desc-num num">A la serie</span></div>
          <button class="desc-b desc-x" data-desc="x">OK</button></div>`;
  }
  if(dd){
    const resta=(dd.fin-ahora)/1000;
    const n=document.getElementById("descNum"), b=document.getElementById("descBarra");
    if(n) n.textContent=mmss(Math.ceil(resta));
    if(b) b.style.width=Math.max(0,Math.min(100,resta/dd.total*100))+"%";
  }
}
document.getElementById("descanso").addEventListener("click",ev=>{
  const b=ev.target.closest&&ev.target.closest("[data-desc]"); if(!b||!sesion) return;
  const v=b.dataset.desc, d=sesion.descanso;
  if(v==="x"){ sesion.descanso=null; descFin=null }
  else if(d){
    d.fin+=(+v)*1000;
    d.total=Math.max(d.total,Math.ceil((d.fin-Date.now())/1000));
    if(d.fin<=Date.now()+1000){ sesion.descanso=null; descFin=null }   // restar hasta cero es saltarlo, sin alarma
  }
  guardarCurso(); pintarDescanso(true);
});
setInterval(()=>pintarDescanso(false),250);

/* pantalla encendida mientras hay una sesión abierta (si el navegador lo permite) */
let wakeLock=null, pidiendoLuz=false;
async function pantallaEncendida(){
  const quiere=sesionViva(sesion)&&document.visibilityState==="visible";
  if(!("wakeLock" in navigator)) return;
  if(quiere&&!wakeLock&&!pidiendoLuz){
    pidiendoLuz=true;
    try{
      wakeLock=await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release",()=>{ wakeLock=null });
    }catch(err){ wakeLock=null }
    pidiendoLuz=false;
    if(!sesionViva(sesion)) pantallaEncendida();          // se cerró la sesión mientras se pedía
  } else if(!quiere&&wakeLock){
    const w=wakeLock; wakeLock=null; try{ await w.release() }catch(err){}
  }
}
document.addEventListener("visibilitychange",()=>{ pintarDescanso(false); pantallaEncendida() });

/* ---------- arranque ---------- */
render();
pedirPersistencia();
(async()=>{
  await Almacen.listo;            // los datos vienen de IndexedDB: hay que esperar a que carguen
  contarCorte();
  await cargar();
  render();
})();

/* ---------- uso sin conexión ----------
   el service worker guarda la app completa en el teléfono la primera vez que se abre */
/* ---------- versión nueva ----------
   Al publicar un cambio, el teléfono lo baja solo cuando tiene señal. La app ya
   abierta sigue con la versión que cargó; la nueva se usa al reabrir. Inicio avisa
   «Versión nueva lista» en vez de cambiar sin decir nada. La primera instalación
   no avisa: ahí no había versión anterior */
function preguntarVersion(sw){
  if(!sw||!("MessageChannel" in self)) return;
  try{
    const ch=new MessageChannel();
    ch.port1.onmessage=ev=>{ if(typeof ev.data==="string"&&!versionApp){ versionApp=ev.data; if(vista==="inicio") render() } };
    sw.postMessage({tipo:"version"},[ch.port2]);   // un service worker antiguo no responde: no se muestra versión
  }catch(e){}
}
async function reabrirApp(){
  try{ await Almacen.vaciar() }catch(e){}         // lo pendiente queda escrito antes de recargar
  location.reload();
}
if("serviceWorker" in navigator&&location.protocol!=="file:"){
  const habia=!!navigator.serviceWorker.controller;
  preguntarVersion(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    if(!habia||versionNueva) return;
    versionNueva=true;
    if(vista==="inicio") render();
    else if(vista!=="sesion"&&!confirma) avisar("Versión nueva lista. Se usa al reabrir la app",4000);
  });
  addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js").then(reg=>{
      // la app instalada puede quedar abierta días: al volver a ella, si hay señal, busca cambios
      document.addEventListener("visibilitychange",()=>{
        if(document.visibilityState==="visible"&&navigator.onLine!==false) reg.update().catch(()=>{});
      });
    }).catch(()=>{});
  });
}
