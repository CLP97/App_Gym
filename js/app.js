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

/* biblioteca: la lista vive en js/biblioteca.js (fácil de revisar y editar) */
const TIPO={p:P,r:R,s:S,d:D};
const CAMPOS={"peso+reps":"p","reps":"r","segundos":"s","peso+metros":"d"};
const BIBLIOTECA=[];   // [[grupo, [[nombre, tipo, músculo], ...]], ...]
BIBLIOTECA_LISTA.forEach(e=>{
  let g=BIBLIOTECA.find(x=>x[0]===e.grupo); if(!g){ g=[e.grupo,[]]; BIBLIOTECA.push(g) }
  g[1].push([e.nombre,CAMPOS[e.campos]||"p",e.musculo]);
});
const SECTORES=["Cuádriceps","Glúteos","Isquios","Gemelos","Pecho","Hombro","Tríceps","Espalda","Bíceps","Trapecio","Core","Agarre","Cuello"];
/* la biblioteca manda: si un ejercicio propio pasó a la biblioteca, se usa la de la biblioteca */
const enBiblioteca=n=>BIBLIOTECA_LISTA.some(e=>normal(e.nombre)===normal(n));
const sectorDe=n=>{for(const[,ls]of BIBLIOTECA){const h=ls.find(([x])=>x===n); if(h) return h[2]}
  const p=misEjercicios.find(e=>e.n===n); return p?p.m||"":""};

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

/* una pista de técnica por ejercicio (js/biblioteca.js) */
const TIP={}; BIBLIOTECA_LISTA.forEach(e=>{ if(e.pista) TIP[e.nombre]=e.pista });
const tip=n=>TIP[n]||"Controla la bajada y evita el impulso";
/* figura del ejercicio (js/figuras.js): el músculo que trabaja va en dorado.
   Si el ejercicio no tiene pose propia, usa el «dibujo» que le diste (biblioteca o ejercicio
   propio) o, si no, el ejercicio de la biblioteca más parecido por nombre y músculo. */
const raiz=w=>w.slice(0,5);
const palabras=n=>normal(n).replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2&&!["con","del","las","los","una"].includes(w)).map(raiz);
const CON_POSE=BIBLIOTECA_LISTA.filter(e=>FIGURAS.tiene(e.nombre));
const DF={}; CON_POSE.forEach(e=>new Set(palabras(e.nombre)).forEach(w=>{DF[w]=(DF[w]||0)+1}));
/* figura de muestra por músculo, cuando el nombre no se parece a nada */
const REPRESENTA={"Cuádriceps":"Sentadilla goblet","Glúteos":"Hip thrust","Isquios":"Peso muerto rumano",
  "Gemelos":"Elevación de gemelos","Pecho":"Press banca","Hombro":"Press militar mancuernas","Tríceps":"Tríceps en polea",
  "Espalda":"Remo con barra","Bíceps":"Curl barra Z","Trapecio":"Encogimientos de trapecio","Core":"Plancha frontal",
  "Agarre":"Farmer's carry","Cuello":"Isométrico de cuello"};
function candidatos(n,m){
  const ws=new Set(palabras(n||""));
  if(!m) m=SECTORES.find(z=>ws.has(raiz(normal(z))))||"";     // «Espalda baja» → Espalda
  const ls=CON_POSE.map(e=>{
    let p=0; new Set(palabras(e.nombre)).forEach(w=>{ if(ws.has(w)) p+=1/DF[w] });
    return [e.nombre,p,e.musculo===m];
  }).filter(([,p,mismo])=>p>0&&(mismo||!m)).sort((a,b)=>b[1]-a[1]).map(([x])=>x);
  /* luego los demás del mismo músculo, empezando por el de muestra */
  const resto=m?[REPRESENTA[m]].concat(CON_POSE.filter(e=>e.musculo===m).map(e=>e.nombre)):[];
  return [...new Set(ls.concat(resto).filter(Boolean))];
}
function figuraDe(n){
  if(FIGURAS.tiene(n)) return n;
  const b=BIBLIOTECA_LISTA.find(e=>e.nombre===n); if(b&&b.dibujo&&FIGURAS.tiene(b.dibujo)) return b.dibujo;
  const p=misEjercicios.find(e=>e.n===n); if(!b&&p&&p.f&&FIGURAS.tiene(p.f)) return p.f;
  return candidatos(n,sectorDe(n))[0]||"_";
}
const figura=n=>`<span class="fig" aria-hidden="true">${FIGURAS.ejercicio(figuraDe(n),sectorDe(n))}</span>`;
/* fila para elegir el dibujo: los más parecidos primero */
const elegirDibujo=(n,m,actual,attr)=>{
  const ls=[...new Set([actual].concat(candidatos(n,m)).filter(Boolean))].slice(0,8);
  return `<div class="dibujos">${ls.map(x=>`<button class="dib${x===actual?" on":""}" ${attr}="${esc(x)}" aria-label="Dibujo de ${esc(x)}">${FIGURAS.ejercicio(x,m)}</button>`).join("")}</div>`;
};

/* ---------- estado ---------- */
let exportando=false, importando=false;
let versionNueva=false, versionApp="";   // ver «versión nueva» al final
let vista="inicio", sesion=null, historial=[], unidad="kg", detalle=null, claveVista=null, busqueda="", reordenar=false, rutinasPropias=[], panelRut=false, filtroSector="", modoEdicion=false, basesOcultas=[],
  misEjercicios=[], nuevoEj=null, editFig=null, gruposRut=[], zonasSel=new Set(),
  finArmado=false, elegirSel=null, elegida=null, rutMenu=null,
  elegirTab="rut", crearZonas=[], crearEjs=[], fichaEj=null, fichaDesde=null;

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
  const volver=sesion.desdeElegir?"elegir":"rutinas";
  const salir=()=>{ sesion=null; reordenar=false; vista=volver; render();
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
  const abrir=sesion.desdeSesion, volver=sesion.desdeElegir?"elegir":"rutinas";
  sesion=null;
  if(abrir){ abrirSesion("c:"+id); avisar("«"+nom+"» lista para entrenar") }   // va directo a la rutina
  else { vista=volver; render(); avisar(nueva?"«"+nom+"» guardada en tus rutinas":"Rutina actualizada") }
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
/* rutinas nuevas que trae la app: entran una sola vez como rutinas tuyas (se pueden editar
   o eliminar con ⋯ y no vuelven a aparecer). Cada una con 1 o 2 sectores, sin mezclar
   empuje y tirón. No tocan las rutinas base ni el historial. */
const SEMILLAS=[{marca:"rutinas-2026-12",rutinas:[
  {id:"rs-piernas",nombre:"Piernas · Cuádriceps y Glúteos",ejercicios:[
    {n:"Sentadilla trasera",o:"4×5-6",c:P,d:165},
    {n:"Zancadas caminando",o:"3×8-10 c/pierna",c:P,d:90},
    {n:"Step-up al cajón",o:"3×8 c/pierna",c:P,d:90},
    {n:"Hip thrust",o:"4×8-10",c:P,d:120},
    {n:"Extensión de cuádriceps",o:"3×12-15",c:P,d:60}]},
  {id:"rs-empuje",nombre:"Empuje · Pecho y Hombro",ejercicios:[
    {n:"Press banca",o:"4×6-8",c:P,d:150},
    {n:"Press militar barra",o:"4×6-8",c:P,d:120},
    {n:"Press banca mancuernas",o:"3×8-10",c:P,d:90},
    {n:"Elevaciones laterales",o:"3×12-15",c:P,d:60},
    {n:"Flexiones de brazos",o:"2×máx",c:R,d:60}]},
  {id:"rs-tiron",nombre:"Tirón · Espalda y Bíceps",ejercicios:[
    {n:"Dominadas",o:"4×máx",c:R,d:120},
    {n:"Remo con barra",o:"4×6-8",c:P,d:120},
    {n:"Remo con mancuerna a 1 brazo",o:"3×8-10",c:P,d:90},
    {n:"Curl martillo",o:"3×10-12",c:P,d:60},
    {n:"Curl barra Z",o:"3×8-10",c:P,d:60}]}]}];
function sembrarRutinas(){
  const hechas=lsSemillas(); let cambio=false;
  SEMILLAS.forEach(g=>{ if(hechas.includes(g.marca)) return;
    g.rutinas.forEach(r=>{ if(!rutinasPropias.some(x=>x.id===r.id)){
      rutinasPropias.push({...r,ts:Date.now(),ejercicios:r.ejercicios.map(e=>({...e}))}); cambio=true } });
    hechas.push(g.marca) });
  if(cambio){ rutinasPropias.forEach((x,i)=>{x.orden=i}); lsRut(rutinasPropias) }
  if(hechas.length!==lsSemillas().length) lsSemillas(hechas);
}
async function cargar(){
  aplicarTema(lsTema());
  historial=lsLeer(); rutinasPropias=lsRut();
  basesOcultas=lsBases(); misEjercicios=lsEjer();
  const u=lsUnidad(); if(u==="kg"||u==="lb") unidad=u;
  sembrarRutinas();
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
  /* Exportar vive solo en el Historial, discreto arriba a la derecha */
  const bExp=document.getElementById("exportar");
  bExp.hidden=vista!=="historial"||!historial.length;
  bExp.disabled=exportando;
  bExp.lastChild.textContent=exportando?"Preparando…":"Exportar";
  document.getElementById("tema").hidden=vista==="historial"||vista==="elegir"||vista==="ficha";   // ahí el espacio es para el título y sus botones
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
  if(vista!=="inicio") recoPos=0;
  if(vista!=="elegir"||elegirTab!=="rut") rutMenu=null;                // al volver a Inicio parte en la recomendada
  /* una sesión que se está armando no se entrena sin pasar por «Entrenar»: si llegara
     a la pantalla de entrenamiento, nada de lo anotado se guardaría */
  if(vista==="sesion"&&sesion&&sesion.armando) vista="zonas";
  if(vista!=="historial"&&vista!=="rutinas"&&vista!=="biblioteca") modoEdicion=false;
  if(confirma&&(confirma.vista!==vista||finArmado||reordenar)) confirma=null;   // otra pantalla: la pregunta ya no vale
  if(vista!=="biblioteca"&&nuevoEj) nuevoEj=null;
  barra.hidden = true; bin.innerHTML="";

  const y=window.scrollY;
  if(vista==="inicio"){ tit.textContent="RYM"; sub.textContent=subInicio(); vInicio(app) }
  else if(vista==="elegir"){ tit.textContent="Elegir entrenamiento";
    sub.textContent=elegirTab==="crear"?(crearEjs.length?pl(crearEjs.length,"ejercicio elegido","ejercicios elegidos"):"Arma una rutina nueva"):pl(rutinasPropias.length+basesVisibles().length,"rutina","rutinas");
    vElegir(app,bin); barra.hidden=false }
  else if(vista==="ficha"){ const d=datosFicha(fichaEj); tit.textContent=fichaEj; sub.textContent=d.grupo+" · "+d.campos; vFicha(app,bin); barra.hidden=false }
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
  document.body.classList.toggle("en-inicio",vista==="inicio");
  const clave=vista+(vista==="elegir"?elegirTab:"")+(vista==="ficha"?fichaEj:"")+(sesion?sesion.id:"")+(detalle?detalle.id:"");
  if(clave!==claveVista){ claveVista=clave; window.scrollTo(0,0) } else window.scrollTo(0,y);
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
/* ---------- plan de la semana (js/plan.js): qué te conviene hoy ----------
   Objetivo fijo: las series de Sesión 1 + Sesión 2 por sector (55). Solo lee el historial. */
const DIAS=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const MESES=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const SESIONES_SEMANA=2;
const CORTA_DE={s1:"s1c",s2:"s2c"};
function objetivoSemana(){
  const o={};
  ["s1","s2"].forEach(k=>{const s=PLAN.sectoresRutina(RUTINAS[k].ejercicios,sectorDe);
    for(const n in s) o[n]=(o[n]||0)+s[n]});
  return o;
}
function datosPlan(){
  const ahora=Date.now(), obj=objetivoSemana(), h=PLAN.hecho(historial,sectorDe,ahora);
  usoRut=ultimoUso();
  const rutinas=todasLasRutinas().filter(r=>r.ejercicios.length).map(r=>({...r,
    s:PLAN.sectoresRutina(r.ejercicios,sectorDe),uso:(usoRut.get(r.clave)||{}).ts||0}));
  return {ahora,obj,...h,pend:PLAN.pendientes(obj,h.semana,SECTORES),recientes:PLAN.recientesDe(h.ultimo,ahora),rutinas};
}
/* «Sesión 2 · Inferior + Pull»: las base largas llevan su descripción */
const nombreLargo=r=>r.base&&CORTA_DE[r.clave]?r.nombre+" · "+r.sub:r.nombre;
/* «hoy», «ayer» o «jue 10 dic» */
function cuandoFue(t,may){
  const d=Math.round((inicioDia(Date.now())-inicioDia(t))/864e5);
  const x=d<=0?"hoy":d===1?"ayer":DIAS[new Date(t).getDay()].slice(0,3)+" "+new Date(t).getDate()+" "+MESES[new Date(t).getMonth()];
  return may?x[0].toUpperCase()+x.slice(1):x;
}
function subInicio(){
  const h=PLAN.hecho(historial,sectorDe,Date.now());
  return "Semana: "+h.sesiones+" de "+SESIONES_SEMANA+" sesiones";
}
/* mini mapa de una rutina: 4 o más series lleno, menos a medias */
function nivelesDe(s){const n={}; for(const m in s) n[m]=s[m]>=4?2:1; return n}
function miniMapas(s){
  const n=nivelesDe(s);
  return ["frente","espalda"].map(v=>FIGURAS.mini(v,n,"Músculos de "+v+": "+(listaY(FIGURAS.zonas(v).filter(z=>n[z]))||"ninguno"))).join("");
}
/* duración aproximada: series × (descanso + 45 s) + medio minuto por ejercicio, a 5 min */
function minutosDe(ejs){
  const t=ejs.reduce((a,e)=>a+SERIES(e.o)*(descansoDe(e)+45)+30,0);
  return Math.max(5,Math.round(t/300)*5);
}
const objCorto=e=>objetivoDe(e).replace(/ c\/pierna/," c/p").replace(/ c\/lado/," c/l");
const seriesHechas=s=>(s.ejercicios||[]).reduce((a,e)=>a+(e.sets||[]).filter(hechoSet).length,0);
/* la que te conviene hoy: la que cubre más series pendientes (las cortas van en «Corta 40 min») */
/* y las siguientes en el mismo orden: las que cubren pendientes y después el resto (la más antigua primero) */
function recomendadas(p){
  const largas=p.rutinas.filter(r=>!(r.clave==="s1c"&&p.rutinas.some(x=>x.clave==="s1"))&&!(r.clave==="s2c"&&p.rutinas.some(x=>x.clave==="s2")));
  const rk=PLAN.ranking(largas,p.pend,p.obj,p.semana,p.recientes);
  const resto=PLAN.ranking(largas,[],p.obj,p.semana,p.recientes).filter(x=>!rk.some(y=>y.r.clave===x.r.clave)).map(x=>({...x,cubre:0}));
  return rk.concat(resto);
}
const recomendada=p=>(recomendadas(p)[0]||{}).r||null;
let recoPos=0;                       // a qué tarjeta deslizaste: sobrevive a un redibujo de Inicio
const RECO_MAX=5;                    // la recomendada y 4 más, en círculo

const ICONO={
  historial:`<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>`,
  progreso:`<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path d="M3 20h18M6 16l4-5 3 3 5-7"/></svg>`,
  biblioteca:`<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12"/></svg>`,
  persona:`<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="5" r="2.5"/><path d="M12 8v7M7 11h10M12 15l-3 6M12 15l3 6"/></svg>`
};

function vInicio(app){
  /* una sola pantalla, sin scroll: la rutina que te conviene, otra opción, las últimas y los accesos */
  const p=datosPlan(), opciones=recomendadas(p).slice(0,RECO_MAX);
  const c=leerCurso();
  const hechasC=c?seriesHechas(c):0;
  const rp=c?null:estadoRespaldo();
  /* últimas dos rutinas entrenadas (la más reciente primero), con las series de esa vez */
  const ultSes=new Map();
  historial.forEach(x=>{const k=x&&x.rutina; if(!k||k==="libre") return;
    const t=x.ts||Date.parse(x.fecha)||0, a=ultSes.get(k); if(!a||t>a.t) ultSes.set(k,{t,s:x})});
  const ultimas=todasLasRutinas().filter(x=>ultSes.has(x.clave)&&x.ejercicios.length)
    .sort((a,b)=>ultSes.get(b.clave).t-ultSes.get(a.clave).t).slice(0,2);
  app.innerHTML=`
    ${versionNueva?`<div class="nueva" role="status"><span>Versión nueva lista. Se usa al reabrir la app.</span>
      <button id="reabrir" class="mini acc">Reabrir ahora</button></div>`:""}
    ${c?`<div class="curso">
      <button class="curso-go" id="retomar"><b>Continuar ${esc(c.nombre)}</b>
        <em>${pl(hechasC,"serie marcada","series marcadas")} · ${c.fecha===hoyISO()?"hoy":fechaLarga(c.fecha)}${
          c.cortes?" · se cerró sola "+c.cortes+(c.cortes===1?" vez":" veces"):""}</em></button>
      <button id="descartarCurso" class="descartar${armado("desc")?" peligro":""}" aria-label="Descartar la sesión sin terminar">Descartar</button></div>`:""}
    ${opciones.length?`<div class="reco-car" id="recoCar" role="group" aria-roledescription="carrusel" aria-label="Rutinas: desliza para ver otras">
      ${opciones.map((x,i)=>tarjetaReco(x,i,opciones.length,p,!!c)).join("")}
      </div>`
    :`<div class="vacio" style="margin-top:14px"><strong>Sin rutinas</strong>Crea una en Rutinas o restaura las rutinas base.</div>`}
    <button class="ir-elegir" id="irElegir">${ICONO.persona}<span>Elegir otra rutina o sectores</span><i aria-hidden="true">›</i></button>
    ${ultimas.length?`<h3 class="lbl-ini">Últimas rutinas</h3>
      <div class="ultimas">${ultimas.map(x=>{const u=ultSes.get(x.clave);
        return `<button class="ult" data-ir="${esc(x.clave)}"><b>${esc(x.nombre)}${x.base&&CORTA_DE[x.clave]?`<br><span>${esc(x.sub)}</span>`:""}</b>
          <em>${cuandoFue(u.t,true)} · ${pl(seriesHechas(u.s),"serie","series")}</em></button>`}).join("")}</div>`:""}
    <div class="accesos">
      <button data-ir="historial">${ICONO.historial}Historial</button>
      <button data-ir="progreso">${ICONO.progreso}Progresión</button>
      <button data-ir="biblioteca">${ICONO.biblioteca}Biblioteca</button>
    </div>
    ${rp&&rp.toca?`<button class="resp-link" data-ir="historial">${esc(textoRespaldo(rp))} · respaldar en Historial ›</button>`:""}
    <p class="pie">${versionApp?"Versión "+esc(versionApp)+" · ":""}datos solo en este teléfono</p>`;
  montarCarrusel();
}

/* una tarjeta del carrusel de Inicio: la primera es la recomendada; deslizando a la izquierda, las otras */
function tarjetaReco(x,i,total,p,compacta){
  const r=x.r, ejs=r.ejercicios, verEjs=ejs.length>8?ejs.slice(0,7):ejs;
  const corta=CORTA_DE[r.clave]&&RUTINAS[CORTA_DE[r.clave]]&&!basesOcultas.includes(CORTA_DE[r.clave])?CORTA_DE[r.clave]:null;
  const k=i===0?(p.pend.length?"Te conviene hoy":"Semana cumplida · si vas igual")
    :x.cubre?"Otra opción · cubre "+pl(x.cubre,"serie pendiente","series pendientes"):"Otra opción";
  return `<section class="reco${i?" otra":""}" aria-label="${esc(k)}: ${esc(r.nombre)}">
      <p class="reco-k">${esc(k)}</p>
      ${total>1?`<button class="reco-sig" data-reco="${i+1}" aria-label="Siguiente rutina">${i+1}/${total} ›</button>`:""}
      <div class="reco-top">
        <h2>${esc(r.nombre)}${r.base&&r.sub?`<br>${esc(r.sub)}`:""}</h2>
        <div class="reco-map">${miniMapas(r.s)}</div>
      </div>
      <div class="reco-ls">
        <p>${pl(ejs.length,"ejercicio","ejercicios")} · unos ${minutosDe(ejs)} min</p>
        ${compacta?"":`<ol>${verEjs.map(e=>`<li><span>${esc(e.n)}</span><b>${esc(objCorto(e))}</b></li>`).join("")}${
          ejs.length>verEjs.length?`<li><span>y ${ejs.length-verEjs.length} más</span></li>`:""}</ol>`}
      </div>
      <div class="reco-btns">
        <button class="reco-go" data-ir="${esc(r.clave)}">Entrenar</button>
        ${corta?`<button class="reco-corta" data-ir="${corta}" aria-label="Versión corta, 40 minutos">Corta<br>40 min</button>`:""}
      </div></section>`;
}
/* carrusel por páginas: el dedo arrastra la tarjeta y al soltar pasa a la siguiente o a la
   anterior, siempre una página entera y centrada. Un toque corto no mueve nada. */
const pasoReco=car=>car.clientWidth+10;          // ancho de la tarjeta + el espacio entre tarjetas
function montarCarrusel(){
  const car=document.getElementById("recoCar"); if(!car) return;
  recoPos=Math.min(recoPos,car.children.length-1);
  car.scrollLeft=recoPos*pasoReco(car);
  let x0=0,y0=0,base=0,eje="";
  car.addEventListener("touchstart",ev=>{ if(ev.touches.length!==1) return;
    x0=ev.touches[0].clientX; y0=ev.touches[0].clientY; base=recoPos*pasoReco(car); eje="" },{passive:true});
  car.addEventListener("touchmove",ev=>{ if(ev.touches.length!==1) return;
    const dx=ev.touches[0].clientX-x0, dy=ev.touches[0].clientY-y0;
    if(!eje&&(Math.abs(dx)>8||Math.abs(dy)>8)) eje=Math.abs(dx)>Math.abs(dy)?"x":"y";
    if(eje==="x") car.scrollLeft=base-dx;
  },{passive:true});
  car.addEventListener("touchend",ev=>{ if(eje!=="x") return;
    const dx=ev.changedTouches[0].clientX-x0;
    irReco(recoPos+(dx<-40?1:dx>40?-1:0)); eje="" },{passive:true});
  car.addEventListener("touchcancel",()=>{ if(eje==="x") irReco(recoPos); eje="" },{passive:true});
}
function irReco(i){
  const car=document.getElementById("recoCar"); if(!car) return;
  const n=car.children.length, j=((i%n)+n)%n;          // circular: después de la última vuelve a la primera
  recoPos=j;
  const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(j!==i&&!quieto){                                    // al dar la vuelta, cambio rápido en vez de recorrerlas todas
    car.classList.add("vuelta");
    setTimeout(()=>{ car.scrollLeft=j*pasoReco(car); car.classList.remove("vuelta") },140);
    return }
  car.scrollTo({left:j*pasoReco(car),behavior:quieto||j!==i?"auto":"smooth"});
}

/* ---------- + Crear nueva: zonas del cuerpo → ejercicios de la biblioteca ----------
   Todo vive en memoria hasta «Continuar»: ahí pasa a la pantalla de armado (Guardar
   rutina o Entrenar). Una rutina creada se guarda aparte, en la configuración: las
   rutinas base y el historial no se tocan. */
function ejerciciosDeZona(z){
  const out=[];
  BIBLIOTECA.forEach(([,ls])=>ls.forEach(([n,,m])=>{ if(m===z) out.push(n) }));
  misEjercicios.forEach(e=>{ if(e.m===z&&!enBiblioteca(e.n)&&!out.includes(e.n)) out.push(e.n) });
  return out;
}
function vCrear(app,bin){
  const zs=crearZonas, sel=new Set(crearEjs);
  app.innerHTML=tabsElegir()+`<p class="ayuda-el">Toca una parte del cuerpo o su nombre para ver los ejercicios que la trabajan.</p>
    <div class="cuerpos cuerpos-crear">${FIGURAS.mapa("frente",new Set(zs))}${FIGURAS.mapa("espalda",new Set(zs))}</div>
    <div class="zonas-nom" role="group" aria-label="Zonas">${SECTORES.map(n=>`<button class="${zs.includes(n)?"on":""}" data-zona="${esc(n)}" aria-pressed="${zs.includes(n)}">${esc(n)}</button>`).join("")}</div>
    ${zs.length?zs.slice().reverse().map(z=>{const ls=ejerciciosDeZona(z);
      return `<div class="sec-lbl" style="margin:14px 0 6px">${esc(z)} · ${pl(ls.length,"ejercicio","ejercicios")}</div>`
        +ls.map(n=>{const on=sel.has(n);
          return `<div class="ej-fila${on?" on":""}"><span>${esc(n)}</span>
            <button class="ej-mas" data-ficha="${esc(n)}" aria-label="Más sobre ${esc(n)}">⋯</button>
            <button class="ej-add" data-cpick="${esc(n)}" aria-pressed="${on}" aria-label="${on?"Quitar ":"Agregar "}${esc(n)}"><i>${on?"✓":"+"}</i></button></div>`}).join("")}).join("")
    :`<p class="ayuda-el" style="margin-top:12px">Todavía no eliges zonas.</p>`}`;
  bin.innerHTML=`<button class="btn" id="crearSeguir" ${crearEjs.length?"":"disabled"}>${crearEjs.length?"Continuar · "+pl(crearEjs.length,"ejercicio","ejercicios"):"Agrega ejercicios"}</button>`;
}
const tabsElegir=()=>`<div class="tabs" role="tablist">
    <button role="tab" aria-selected="${elegirTab==="rut"}" data-tab="rut">Rutinas</button>
    <button role="tab" aria-selected="${elegirTab==="crear"}" data-tab="crear">+ Crear nueva</button></div>`;
function limpiarCrear(){ crearZonas=[]; crearEjs=[] }
function alternarZona(n){
  if(vista==="elegir"){ crearZonas=crearZonas.includes(n)?crearZonas.filter(x=>x!==n):crearZonas.concat(n) }
  else if(zonasSel.has(n)) zonasSel.delete(n); else zonasSel.add(n);
  render();
}
/* lo elegido pasa a la pantalla de armado, que guarda la rutina o entrena */
function seguirCrear(){
  if(!crearEjs.length) return;
  const zs=crearZonas.slice(), ejs=crearEjs.slice();
  abrirSesion("libre"); if(!sesion) return;
  ejs.forEach(n=>{const e={n,c:buscarCampos(n),abierto:true,nota:"",sets:[]}; e.sets=[semilla(e),semilla(e),semilla(e)]; sesion.ejercicios.push(e)});
  sesion.desdeCrear=true; zonasSel=new Set(zs); render();
}

/* ---------- ficha del ejercicio ---------- */
const TIPO_TXT={"peso+reps":"peso y reps","reps":"reps","segundos":"segundos","peso+metros":"peso y metros"};
function datosFicha(n){
  const b=BIBLIOTECA_LISTA.find(e=>e.nombre===n), p=misEjercicios.find(e=>e.n===n), f=FICHAS[n];
  const m=sectorDe(n)||"", grupo=b?b.grupo:"Ejercicio propio";
  const campos=b?TIPO_TXT[b.campos]:(p?{p:"peso y reps",r:"reps",s:"segundos",d:"peso y metros"}[p.t]:"")||"peso y reps";
  const desc=f?f.desc:(m?`Ejercicio de ${grupo.toLowerCase()} que trabaja ${m.toLowerCase()}.`:"Ejercicio que agregaste tú.");
  const claves=f?f.claves:[[ "Técnica", tip(n) ]];
  return {m,grupo,campos,desc,claves,apoyo:f&&f.apoyo};
}
function vFicha(app,bin){
  const n=fichaEj, d=datosFicha(n), en=crearEjs.includes(n);
  app.innerHTML=`<section class="ficha-fig" aria-label="Cómo se hace">
      ${ANIM[n]||`<span class="fig fig-xl" role="img" aria-label="Figura de ${esc(n)}">${FIGURAS.ejercicio(figuraDe(n),d.m)}</span>`}
      ${d.m?`<span class="ficha-m"><i></i>${esc(d.m)}</span>`:""}${d.apoyo?`<span class="ficha-ap">apoyo: ${esc(d.apoyo)}</span>`:""}
    </section>
    <p class="ficha-desc">${esc(d.desc)}</p>
    <h2 class="lbl-ini" style="margin:16px 0 8px">Claves</h2>
    <div class="claves" style="grid-template-columns:repeat(${d.claves.length},minmax(0,1fr))">${d.claves.map(([t,x],i)=>`<div>
      <span>${i+1}</span><b>${esc(t)}</b><em>${esc(x)}</em></div>`).join("")}</div>`;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){ const s=app.querySelector("svg.anim"); if(s&&s.pauseAnimations) s.pauseAnimations() }
  bin.innerHTML=fichaDesde==="elegir"
    ?`<button class="btn${en?" ghost":""}" data-cpick="${esc(n)}" data-volver="1" style="flex:1">${en?"Quitar de la rutina":"+ Agregar a la rutina"}</button>`
    :`<button class="btn" id="atras2" style="flex:1">Volver</button>`;
}

/* ---------- elegir rutina: por sectores, con mini mapa ---------- */
const listaY=a=>a.length>1?a.slice(0,-1).join(", ")+" y "+a[a.length-1]:a[0]||"";
function vElegir(app,bin){
  if(elegirTab==="crear") return vCrear(app,bin);
  /* todas tus rutinas y las base, ordenadas por lo pendiente de la semana; sin filtros por sector */
  const p=datosPlan(), sel=p.pend;
  const cubren=PLAN.ranking(p.rutinas,sel,p.obj,p.semana,p.recientes);
  const rk=cubren.concat(PLAN.ranking(p.rutinas,[],p.obj,p.semana,p.recientes)
    .filter(x=>!cubren.some(y=>y.r.clave===x.r.clave)).map(x=>({...x,cubre:0,rec:[]})));
  if(!rk.some(x=>x.r.clave===elegida)) elegida=rk[0]?rk[0].r.clave:null;
  const hoy=inicioDia(Date.now());
  const cuando=n=>{const d=Math.round((hoy-inicioDia(p.ultimo[n]))/864e5); return d<=0?"hoy":d===1?"ayer":"hace "+d+" días"};
  app.innerHTML=tabsElegir()+`<p class="ayuda-el">Ordenadas por lo que te falta esta semana. Toca ⋯ para editar una rutina.</p>
    <div class="rut-ops" role="radiogroup" aria-label="Rutinas">${rk.map((x,i)=>{const r=x.r, on=r.clave===elegida, u=usoRut.get(r.clave);
      const rec=x.rec.length?x.rec:[];
      return `<div class="rut-fila${on?" on":""}"><button class="rut-op" role="radio" aria-checked="${on}" data-elegir="${esc(r.clave)}">
        <span class="rut-maps">${FIGURAS.mini("frente",nivelesDe(r.s))}${FIGURAS.mini("espalda",nivelesDe(r.s))}</span>
        <span class="rut-txt">
          <span class="rut-n"><b>${esc(nombreLargo(r))}</b>${i===0&&x.cubre?`<span class="mejor">Mejor</span>`:""}</span>
          <span class="rut-det">${x.cubre?"Cubre "+pl(x.cubre,"serie pendiente","series pendientes")+" · ":""}${u?"última "+cuandoFue(u.ts):"nunca hecha"}</span>
          <span class="rut-sec">${esc(Object.keys(r.s).sort((a,b)=>r.s[b]-r.s[a]).join(" · "))}</span>
          ${rec.length?`<span class="rut-av">${esc(listaY(rec))}: ${rec.length>1?"los":"lo"} entrenaste ${cuando(rec.reduce((a,n)=>p.ultimo[n]>p.ultimo[a]?n:a))}</span>`:""}
        </span></button>
        <button class="rut-mas" data-rutmenu="${esc(r.clave)}" aria-label="Opciones de ${esc(r.nombre)}">⋯</button></div>`}).join("")}
      ${rk.length?"":`<p class="aviso" style="text-align:left">No tienes rutinas. Crea una en «+ Crear nueva».</p>`}</div>`;
  if(rutMenu&&!confirma){                         // menú ⋯ en la barra de abajo, al alcance del pulgar
    const r=rk.find(x=>x.r.clave===rutMenu);
    if(r){ const propia=!r.r.base;
      bin.innerHTML=`<div class="conf"><p><b>${esc(r.r.nombre)}</b>${propia?"":" · rutina base: se edita una copia"}</p>
        <div class="fin-btns">${propia
          ?`<button class="btn ghost" id="menuBorrar">Eliminar</button><button class="btn" id="menuEditar">Editar</button>`
          :`<button class="btn" id="menuCopiar">Copiar y editar</button>`}</div>
        <button class="btn ghost fin-volver" id="menuNo">Cancelar</button></div>`;
      return }
    rutMenu=null;
  }
  const cur=rk.find(x=>x.r.clave===elegida);
  bin.innerHTML=`<button class="btn ghost libre-con" id="elegirLibre">Sesión libre</button>
    <button class="btn btn-el" ${cur?`data-ir="${esc(cur.r.clave)}"`:"disabled"}>${cur?"Entrenar · "+esc(cur.r.nombre.replace(/^Sesión (\d)/,"S$1")):"Entrenar"}</button>`;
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
      <div class="prev-cab"><i></i><b style="width:calc(${e.c.map(c=>c==="peso"?"var(--pwp)":"var(--pw)").join(" + ")} + ${(e.c.length-1)*3}px)">Antes</b><i style="width:44px"></i><span>${
        e.c.map(c=>`<em class="f-${c}">${c==="peso"?uniEj(e):etiqueta(c)}</em>`).join("")}</span><i style="width:48px"></i></div>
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
        return `<button class="prev f-peso num${conv?" conv":""}${String(v).length>4?" largo":""}" data-usar="${i}|${j}|${c}" ${bloq?"disabled":""}
          aria-label="${bloq?"Cierra primero la serie "+j:"Usar "+esc(v)+" "+su+(conv?" ("+esc(crudo)+" "+pu+" la vez anterior)":" de la vez anterior")}"
          ><span>${esc(v)}</span><small>${conv?esc(crudo)+" "+pu:pu}</small></button>`}
      return `<button class="prev f-${c} num${hay&&String(crudo).length>4?" largo":""}" data-usar="${i}|${j}|${c}" ${hay&&!bloq?"":"disabled"}
        aria-label="${bloq?"Cierra primero la serie "+j:hay?"Usar "+esc(crudo)+" "+etiq(c)+" de la vez anterior":"Sin registro anterior de "+etiq(c)}"
        >${hay?esc(crudo):"–"}</button>`}).join("")}</div>
    ${j>0?(()=>{const a=e.sets[j-1], lleno=e.c.some(c=>a[c]!=null&&String(a[c]).trim()!=="");
      return `<button class="cop" data-copia="${i}|${j}" ${lleno&&!bloq&&!s.ok?"":"disabled"}
        aria-label="Repetir la serie ${j} de esta sesión">↑</button>`})()
      :`<span class="cop-hueco" aria-hidden="true"></span>`}
    <div class="ahora">${e.c.map(c=>{const otra=c==="peso"&&uniDe(s)!==uniEj(e);
      return `<div class="campo f-${c}${otra?" otra":""}">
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
function botonImportar(){
  return `<button class="exportar importar" id="importar" ${importando?"disabled":""}>
    <span class="ico" aria-hidden="true">⤒</span>
    <span style="flex:1;min-width:0"><b>${importando?"Importando…":"Importar"}</b>
      <em>Suma lo que falte desde un respaldo. No borra ni duplica nada</em></span>
  </button>`;
}
function vHistorial(app){
  if(!historial.length){app.innerHTML=`<div style="height:14px"></div><div class="vacio"><strong>Nada registrado</strong>Las sesiones que termines aparecen aquí.
    Si tienes un respaldo, impórtalo.</div>`+botonImportar()+pieHistorial();return}
  const e=estadoRespaldo();
  app.innerHTML=`<p class="ult-resp${e.toca?" toca":""}">${pl(historial.length,"sesión","sesiones")} · ${esc(textoRespaldo(e)).replace(/^Ú/,"ú").replace(/^Aún/,"aún")}${
      e.toca?` · <b>toca Exportar arriba</b>`:""}</p>
    <div class="sec-lbl">Sesiones${modoEdicion?" · toca Borrar para eliminar":""}</div>`+historial.map(s=>{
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
  }).join("")+`<p class="aviso"><button class="link-btn" id="importar" ${importando?"disabled":""}>${importando?"Importando…":"Importar un respaldo"}</button></p>`+pieHistorial();
}
function pieHistorial(){
  return cortesTotal()?`<p class="aviso" style="margin-top:10px">La app se cerró sola <b style="color:var(--accent)">${cortesTotal()}</b> ${
      cortesTotal()===1?"vez":"veces"} a mitad de una sesión.
      <button id="resetCortes" class="mini" style="margin-left:6px">Reiniciar</button></p>`:"";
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
/* la unidad por defecto: la de las series nuevas y la que usa la progresión */
const uniDefecto=()=>`<p class="aviso" style="margin:14px 0 0">Unidad por defecto: <button id="uni" class="mini acc">${unidad}</button><br>
    La usan las series nuevas y esta progresión. Cada serie se puede cambiar por separado.</p>`;
function vProgreso(app){
  const items=datosProgreso();
  if(!items.length){app.innerHTML=uniDefecto()+`<div style="height:18px"></div><div class="vacio"><strong>Aún no hay progresión</strong>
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
  app.innerHTML=uniDefecto()+(conPeso.length?`<div class="sec-lbl">Peso máximo por sesión · todo en ${unidad}</div>`+conPeso.map(tarjeta).join(""):"")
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
  for(const[,ls]of BIBLIOTECA){const h=ls.find(([x])=>x===n); if(h) return TIPO[h[1]]||P}
  const p=misEjercicios.find(e=>e.n===n); if(p) return TIPO[p.t]||P;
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
/* silueta y músculos propios (js/figuras.js); cada músculo es una zona tocable */
const cuerpoFrente=()=>FIGURAS.mapa("frente",zonasSel);
const cuerpoEspalda=()=>FIGURAS.mapa("espalda",zonasSel);

function vZonas(app,bin){
  const sel=[...zonasSel];
  const usados=new Set(sesion.ejercicios.map(e=>e.n));
  const reco=[];
  misEjercicios.forEach(e=>{ if(zonasSel.has(e.m)&&!enBiblioteca(e.n)) reco.push([e.n,TIPO[e.t]||P,e.m]) });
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
}

const cuentaBiblioteca=()=>BIBLIOTECA.reduce((t,[,ls])=>t+ls.length,0)+misEjercicios.filter(e=>!enBiblioteca(e.n)).length;
function vBiblioteca(app,bin){
  const mirando=!sesion;                      // abierta desde Inicio: solo consulta
  const q=normal(busqueda.trim());
  const tipoTxt=c=>c===R?"repeticiones":c===S?"segundos":c===D?"peso y metros":"peso y repeticiones";
  const enBase=n=>BIBLIOTECA.some(([,ls])=>ls.some(([x])=>x===n));
  const registrados=misEjercicios.filter(e=>!enBiblioteca(e.n)).map(e=>[e.n,TIPO[e.t]||P,e.m||""]);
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
      ${nuevoEj.m||nuevoEj.n.trim()?`<p style="font-size:12px;color:var(--muted);margin:11px 0 7px">Dibujo (el más parecido viene marcado)</p>
      ${elegirDibujo(nuevoEj.n,nuevoEj.m,nuevoEj.f||candidatos(nuevoEj.n,nuevoEj.m)[0],"data-nfig")}`:""}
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
            ?`<button class="mvx" data-dibujo="${esc(n)}">Dibujo</button><button class="mvx${armado("ej:"+n)?" peligro":""}" data-borrarej="${esc(n)}">Borrar</button>`:"")
          :`<span style="font-family:var(--f-disp);font-size:22px;color:var(--accent);flex:none">${usados.has(n)?"✓":"+"}</span>`}
        </${mirando?"div":"button"}>${mirando&&modoEdicion&&editFig===n
          ?`<div class="prog" style="margin:-2px 0 9px;padding:10px 12px"><p style="font-size:12px;color:var(--muted);margin:0 0 7px">Elige el dibujo de ${esc(n)}</p>${elegirDibujo(n,m,figuraDe(n),"data-efig")}</div>`:""}`}).join("")).join("")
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
    app:"RYM",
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
    msg=e&&e.message==="formato"?"Ese archivo no es un respaldo de RYM"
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
  if(rutMenu){rutMenu=null;render();return true}                // atrás cierra el menú ⋯
  if(vista==="ficha"){ vista=fichaDesde||"inicio"; fichaEj=null; render(); return true}
  if(vista==="elegir"&&elegirTab==="crear"&&crearEjs.length){        // lo elegido se pierde: pregunta antes
    confirmar("salirCrear",{texto:`¿Salir sin crear la rutina? Se pierden ${pl(crearEjs.length,"ejercicio elegido","ejercicios elegidos")}.`,
      si:"Salir sin guardar",no:"Seguir eligiendo"},()=>{ limpiarCrear(); elegirTab="rut"; vista="inicio"; render() });
    return true}
  if(vista==="rutinas"||vista==="elegir"){ if(vista==="elegir"){limpiarCrear(); elegirTab="rut"} vista="inicio";render();return true}
  if(vista==="zonas"){ if(panelRut){panelRut=false;render();return true}
    if(sesion&&sesion.desdeCrear){                            // vuelve a + Crear nueva con lo que quedó elegido
      crearEjs=sesion.ejercicios.map(e=>e.n); elegirTab="crear"; sesion=null; vista="elegir"; render(); return true}
    const v=sesion&&sesion.desdeRutinas?"rutinas":sesion&&sesion.desdeElegir?"elegir":"inicio"; sesion=null; vista=v; render(); return true}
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
  const t=ev.target.closest("[data-ir],[data-reco],[data-tab],[data-rutmenu],#menuBorrar,#menuEditar,#menuCopiar,#menuNo,[data-ficha],[data-cpick],#crearSeguir,#atras2,[data-elegir],#irElegir,#elegirLibre,[data-abrir],[data-ok],[data-ver],[data-usar],[data-uniej],[data-unihist],[data-copia],[data-borrarses],[data-saca],[data-mas],[data-menos],[data-add],[data-quita],[data-quitaSes],[data-sector],[data-nsector],[data-ntipo],[data-nfig],[data-dibujo],[data-efig],[data-borrarej],[data-borrarRut],[data-editarRut],[data-copiarRut],[data-ocultarbase],[data-crear],[data-zona],#cancelar,#terminar,#addEj,#atras,#tema,#uni,#borrar,#volverSes,#ordenar,#finOrden,#confSi,#confNo,#guardarRut,#rutOk,#guardarCambios,#actualizarRut,#verRutinas,#crearRutina,#retomar,#restaurarBases,#irSesiones,#nuevoEjercicio,#guardarEj,#cancelarEj,#descartarCurso,#resetCortes,#exportar,#importar,#reabrir,#finSin,#finMarcar,#finVolver");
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
          :vista==="rutinas"?"Puedes borrar rutinas":"Puedes cambiar el dibujo o borrar los ejercicios que agregaste")
        :"Listo");
      return}
    if(vista==="sesion"){                           // dentro de una rutina propia: edita esa misma
      const r=rutinaDeSesion(); if(!r) return;
      if(sesion.ejercicios.some(e=>e.sets.some(hechoSet))){
        avisar("Termina o pausa la sesión primero"); return}
      pausarSesion();
      abrirEditor(r.id); sesion.desdeSesion=true; render(); return}
    sesion=null; reordenar=false; vista="rutinas"; render(); return}
  if(t.dataset.rutmenu){ rutMenu=rutMenu===t.dataset.rutmenu?null:t.dataset.rutmenu; render(); return}
  if(t.id==="menuNo"){ rutMenu=null; render(); return}
  if(t.id==="menuEditar"||t.id==="menuCopiar"){ const k=rutMenu; rutMenu=null; if(!k) return;
    if(t.id==="menuEditar") abrirEditor(k.slice(2)); else copiarRutina(k);
    if(sesion&&sesion.editando) sesion.desdeElegir=true;      // al salir o guardar vuelve a Elegir
    return}
  if(t.id==="menuBorrar"){ const k=rutMenu, r=rutinasPropias.find(x=>"c:"+x.id===k); if(!r){rutMenu=null; render(); return}
    rutMenu=null;
    confirmar("rut:"+r.id,{texto:`¿Eliminar la rutina <b>${esc(r.nombre)}</b>? Tu historial no cambia.`,si:"Eliminar",no:"Conservar"},()=>{
      borrarRutina(r.id).then(()=>{ if(elegida===k) elegida=null; render(); avisar("Rutina eliminada") }) });
    return}
  if(t.dataset.tab){ elegirTab=t.dataset.tab; render(); return}
  if(t.dataset.ficha){ fichaDesde=vista; fichaEj=t.dataset.ficha; vista="ficha"; render(); return}
  if(t.dataset.cpick){ const n=t.dataset.cpick;
    crearEjs=crearEjs.includes(n)?crearEjs.filter(x=>x!==n):crearEjs.concat(n);
    if(t.dataset.volver){ avisar(crearEjs.includes(n)?n+" agregado":n+" quitado"); vista=fichaDesde||"elegir"; fichaEj=null }
    render(); return}
  if(t.id==="crearSeguir"){ seguirCrear(); return}
  if(t.id==="atras2"){ irAtras(); return}
  if(t.dataset.reco){ irReco(+t.dataset.reco); return}
  if(t.id==="irElegir"){ elegirTab="rut"; limpiarCrear(); elegirSel=null; elegida=null; sesion=null; reordenar=false; vista="elegir"; render(); return}
  if(t.dataset.elegir){ elegida=t.dataset.elegir; rutMenu=null; render(); return}
  if(t.id==="elegirLibre"){ const sel=(elegirSel||[]).slice(); abrirSesion("libre");
    if(sesion){ sesion.desdeElegir=true; zonasSel=new Set(sel); render() }
    return}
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
  if(t.dataset.nfig){ if(nuevoEj){nuevoEj.f=t.dataset.nfig; render()} return}
  if(t.dataset.dibujo){ editFig=editFig===t.dataset.dibujo?null:t.dataset.dibujo; render(); return}
  if(t.dataset.efig){ const f=t.dataset.efig, n=editFig;
    misEjercicios=misEjercicios.map(e=>e.n===n?Object.assign({},e,{f:f}):e); editFig=null;
    guardarConfig(); render(); avisar("Dibujo cambiado"); return}
  if(t.dataset.ntipo){ if(nuevoEj){nuevoEj.t=t.dataset.ntipo; render()} return}
  if(t.id==="guardarEj"){
    const el=document.getElementById("nuevoNom"), n=((el?el.value:nuevoEj.n)||"").trim();
    if(!n){ avisar("Ponle un nombre"); if(el) el.focus(); return}
    if(!nuevoEj.m){ avisar("Elige qué parte del cuerpo trabaja"); return}
    const clave=normal(n);
    if(misEjercicios.some(e=>normal(e.n)===clave)||BIBLIOTECA.some(([,ls])=>ls.some(([x])=>normal(x)===clave))){
      avisar("«"+n+"» ya está en la biblioteca"); return}
    const f=nuevoEj.f||candidatos(n,nuevoEj.m)[0];
    misEjercicios=misEjercicios.concat(Object.assign({n:n,t:nuevoEj.t||"p",m:nuevoEj.m},f?{f:f}:{}));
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
  if(t.dataset.zona){ alternarZona(t.dataset.zona); return}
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
    alternarZona(z.dataset.zona); return}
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
