"use strict";
/* ---------- almacenamiento local ----------
   Todo lo que la app guarda en el teléfono pasa por este archivo. No hay nube:
   los datos viven solo en este dispositivo, en IndexedDB.

   Base "pesas-enduro", dos almacenes separados:
   - "sesiones": el historial, una fila por sesión (clave: id). Datos de entrenamiento.
   - "config":   rutinas propias, rutinas base ocultas, ejercicios propios, unidad,
                 contador de cortes, sesión en curso y datos internos.
   Si la configuración o una rutina se corrompen, el historial no corre riesgo.

   La app lee de una copia en memoria (rápida y síncrona) que se carga al abrir
   (Almacen.listo) y cada cambio se escribe enseguida en IndexedDB.

   Datos de versiones anteriores (localStorage "pesasEnduro.v1.*"): se copian a
   IndexedDB al abrir y NO se borran de localStorage. Cada vez que abre, cualquier
   sesión de localStorage que falte en IndexedDB se suma (salvo las que borraste),
   así no se pierde lo que haya guardado una pestaña con la versión vieja.

   La sesión en curso se escribe también en localStorage, que es inmediato: si el
   teléfono cierra la app de golpe, es la copia más fresca. */
const LS="pesasEnduro.v1";
const CLAVES={
  sesiones:  LS,              // historial de sesiones terminadas (datos de entrenamiento)
  curso:     LS+".curso",     // sesión a medio hacer
  cortes:    LS+".cortes",    // veces que la app se cerró sola a mitad de sesión
  rutinas:   LS+".rut",       // rutinas propias
  bases:     LS+".bases",     // rutinas base ocultas (las base en sí no se tocan)
  ejercicios:LS+".ejer",      // ejercicios propios de la biblioteca
  unidad:    LS+".uni",       // kg o lb
  tema:      LS+".tema",      // "dark" o "light" (sin elegir: oscuro)
  respaldo:  LS+".resp",      // último Exportar: {ts, ids de las sesiones que incluyó}
  semillas:  LS+".semillas"   // rutinas nuevas de la app que ya se agregaron (no se repiten)
};
const CONFIG=["curso","cortes","rutinas","bases","ejercicios","unidad","tema","respaldo","semillas"];
/* claves que además se copian al instante en localStorage: la sesión en curso
   (por si el teléfono cierra la app de golpe) y el tema (se aplica antes de pintar) */
const ESPEJO=["curso","tema"];
const DB_NOMBRE="pesas-enduro", DB_VERSION=1;
const BORRADAS="_borradas";   // ids de sesiones que borraste: la copia vieja de localStorage no las revive

const Almacen=(()=>{
  let db=null, cargado=false, motor="memoria";
  const ses=new Map();        // id -> sesión en texto JSON (lo que hay en IndexedDB)
  let orden=[];               // ids en el orden de la app (más nueva primero)
  const cfg={};               // clave -> valor (undefined: nunca se guardó)
  let borradas=new Set();
  let cola=Promise.resolve(); // las escrituras van una tras otra, en orden

  const json=x=>JSON.stringify(x);
  const copia=x=>x==null?x:JSON.parse(JSON.stringify(x));
  function lsLeerCrudo(clave){
    try{ const t=localStorage.getItem(CLAVES[clave]); if(t==null) return undefined;
      try{ return JSON.parse(t) }catch(e){ return t } }catch(e){ return undefined }
  }
  function lsEscribirCrudo(clave,valor){
    try{ if(valor==null) localStorage.removeItem(CLAVES[clave]); else localStorage.setItem(CLAVES[clave],json(valor)); return true }
    catch(e){ return false }
  }

  /* ---- IndexedDB ---- */
  function abrirDB(){
    return new Promise((ok,mal)=>{
      if(!("indexedDB" in self)) return mal(new Error("sin IndexedDB"));
      let r; try{ r=indexedDB.open(DB_NOMBRE,DB_VERSION) }catch(e){ return mal(e) }
      r.onupgradeneeded=()=>{
        const d=r.result;
        if(!d.objectStoreNames.contains("sesiones")) d.createObjectStore("sesiones",{keyPath:"id"});
        if(!d.objectStoreNames.contains("config")) d.createObjectStore("config");
      };
      r.onsuccess=()=>{ const d=r.result; d.onversionchange=()=>d.close(); ok(d) };
      r.onerror=()=>mal(r.error);
      r.onblocked=()=>mal(new Error("IndexedDB bloqueada"));
    });
  }
  /* una transacción; resuelve cuando quedó escrita en el disco */
  function tx(almacenes,modo,fn,estricta){
    return new Promise((ok,mal)=>{
      let t; try{ t=db.transaction(almacenes,modo,{durability:estricta?"strict":"relaxed"}) }catch(e){ return mal(e) }
      let res; try{ res=fn(t) }catch(e){ try{t.abort()}catch(_){} return mal(e) }
      t.oncomplete=()=>ok(res); t.onerror=()=>mal(t.error); t.onabort=()=>mal(t.error||new Error("abortada"));
    });
  }
  const pedir=r=>new Promise((ok,mal)=>{ r.onsuccess=()=>ok(r.result); r.onerror=()=>mal(r.error) });

  function fallo(e){
    try{ console.error("Almacen:",e) }catch(_){}
    if(typeof avisar==="function") avisar("No se pudo guardar en el teléfono. Exporta un respaldo");
  }
  function encolar(fn){ cola=cola.then(fn).catch(fallo); return cola }

  /* ---- carga inicial ---- */
  async function cargar(){
    try{ db=await abrirDB(); motor="indexeddb" }
    catch(e){ db=null; motor="localstorage"; try{ console.warn("Almacen: uso localStorage",e) }catch(_){} }

    if(db){
      try{
        const [filas,claves,valores]=await tx(["sesiones","config"],"readonly",t=>{
          const st=t.objectStore("config");
          return Promise.all([pedir(t.objectStore("sesiones").getAll()),pedir(st.getAllKeys()),pedir(st.getAll())]);
        });
        filas.forEach(s=>ses.set(s.id,json(s)));
        claves.forEach((k,i)=>{ cfg[k]=valores[i] });
        borradas=new Set(Array.isArray(cfg[BORRADAS])?cfg[BORRADAS]:[]);
        await traerDeLocalStorage();
      }catch(e){
        // no se pudo leer IndexedDB: no se escribe nada ahí para no pisar lo que tenga
        try{ console.error("Almacen: no se pudo leer IndexedDB",e); db.close() }catch(_){}
        db=null; motor="localstorage"; ses.clear(); Object.keys(cfg).forEach(k=>delete cfg[k]); borradas=new Set();
      }
    }
    if(!db){
      const a=lsLeerCrudo("sesiones");
      (Array.isArray(a)?a:[]).forEach(s=>{ if(s&&s.id!=null&&!ses.has(String(s.id))) ses.set(String(s.id),json({...s,id:String(s.id)})) });
      CONFIG.forEach(k=>{ const v=lsLeerCrudo(k); if(v!==undefined) cfg[k]=v });
    }
    // la sesión en curso y el tema: localStorage se escribe al instante, es la copia más fresca
    ESPEJO.forEach(k=>{ const c=lsLeerCrudo(k); if(c!==undefined) cfg[k]=c });
    ordenar();
    cargado=true;
  }
  function ordenar(){
    const ts=id=>{ try{ return +JSON.parse(ses.get(id)).ts||0 }catch(e){ return 0 } };
    orden=[...ses.keys()].sort((a,b)=>ts(b)-ts(a));
  }
  /* copia a IndexedDB lo que haya en localStorage de versiones anteriores */
  async function traerDeLocalStorage(){
    const nuevas=[], conf={};
    const a=lsLeerCrudo("sesiones");
    (Array.isArray(a)?a:[]).forEach(s=>{
      if(!s||typeof s!=="object"||s.id==null) return;
      const id=String(s.id);
      if(ses.has(id)||borradas.has(id)) return;
      const f={...s,id}; nuevas.push(f); ses.set(id,json(f));
    });
    // la configuración se copia una sola vez: después manda lo de IndexedDB
    if(!cfg._migrado) CONFIG.forEach(k=>{ if(k==="curso") return;
      const v=lsLeerCrudo(k); if(v!==undefined&&cfg[k]===undefined){ conf[k]=v; cfg[k]=v } });
    if(!nuevas.length&&cfg._migrado) return;
    const marca=cfg._migrado||new Date().toISOString(); cfg._migrado=marca;
    await tx(["sesiones","config"],"readwrite",t=>{
      nuevas.forEach(s=>t.objectStore("sesiones").put(s));
      Object.keys(conf).forEach(k=>t.objectStore("config").put(conf[k],k));
      t.objectStore("config").put(marca,"_migrado");
    },true);
  }

  /* ---- escribir ---- */
  function escribirSesiones(lista){
    if(!Array.isArray(lista)) return false;
    const vistos=new Set(), poner=[];
    lista.forEach(s=>{
      if(!s||typeof s!=="object") return;
      if(s.id==null) s.id="s"+(s.ts||Date.now());
      let id=String(s.id); while(vistos.has(id)) id+="-b";   // dos sesiones con el mismo id: ninguna se pierde
      if(id!==String(s.id)) s.id=id;
      vistos.add(id);
      const t=json(s);
      if(ses.get(id)!==t){ ses.set(id,t); poner.push(JSON.parse(t)) }
    });
    const quitar=[...ses.keys()].filter(id=>!vistos.has(id));
    quitar.forEach(id=>{ ses.delete(id); borradas.add(id) });
    orden=[...vistos];
    if(!poner.length&&!quitar.length) return true;
    if(!db){ return lsEscribirCrudo("sesiones",orden.map(id=>JSON.parse(ses.get(id)))) }
    const lb=[...borradas];
    encolar(()=>tx(["sesiones","config"],"readwrite",t=>{
      const st=t.objectStore("sesiones");
      poner.forEach(s=>st.put(s)); quitar.forEach(id=>st.delete(id));
      if(quitar.length) t.objectStore("config").put(lb,BORRADAS);
    },true));
    return true;
  }
  function escribirConfig(clave,valor){
    cfg[clave]=copia(valor);
    if(ESPEJO.includes(clave)) lsEscribirCrudo(clave,valor);
    if(!db){ return ESPEJO.includes(clave)||lsEscribirCrudo(clave,valor) }
    const v=copia(valor);
    encolar(()=>tx(["config"],"readwrite",t=>{
      if(v==null) t.objectStore("config").delete(clave); else t.objectStore("config").put(v,clave);
    },clave!=="curso"));
    return true;
  }

  /* ---- importar un respaldo ----
     Solo suma: nunca borra ni reemplaza lo que ya está en el teléfono.
     Importar el mismo archivo dos veces no duplica nada. */
  async function importar(r){
    await listo;
    if(!r||typeof r!=="object"||r.formato!=="pesas-enduro-respaldo"||!Array.isArray(r.sesiones))
      throw new Error("formato");
    if(+r.version>1) throw new Error("version");
    const res={nuevas:0,yaEstaban:0,distintas:0,invalidas:0,rutinas:0,ejercicios:0,config:[]};
    const poner=[];
    r.sesiones.forEach(s=>{
      if(!s||typeof s!=="object"||s.id==null||!Array.isArray(s.ejercicios)){ res.invalidas++; return }
      const id=String(s.id), t=json({...s,id});
      if(ses.has(id)){ if(ses.get(id)===t) res.yaEstaban++; else res.distintas++; return }   // manda la del teléfono
      ses.set(id,t); borradas.delete(id); poner.push(JSON.parse(t)); res.nuevas++;
    });
    const camb={};
    // rutinas propias: por id; las que ya tienes no se tocan
    const rut=Array.isArray(cfg.rutinas)?copia(cfg.rutinas):[];
    const idsR=new Set(rut.map(x=>x&&x.id));
    (Array.isArray(r.rutinasPropias)?r.rutinasPropias:[]).forEach(x=>{
      if(!x||x.id==null||!Array.isArray(x.ejercicios)||idsR.has(x.id)) return;
      rut.push(copia(x)); idsR.add(x.id); res.rutinas++;
    });
    if(res.rutinas){ rut.forEach((x,i)=>{ x.orden=i }); camb.rutinas=rut }
    // ejercicios propios: por nombre
    const ej=Array.isArray(cfg.ejercicios)?copia(cfg.ejercicios):[];
    const nom=x=>String(x&&x.n||"").trim().toLowerCase();
    const idsE=new Set(ej.map(nom));
    (Array.isArray(r.ejerciciosPropios)?r.ejerciciosPropios:[]).forEach(x=>{
      if(!nom(x)||idsE.has(nom(x))) return; ej.push(copia(x)); idsE.add(nom(x)); res.ejercicios++;
    });
    if(res.ejercicios) camb.ejercicios=ej;
    // configuración: solo si en este teléfono todavía no la habías elegido
    const c=r.configuracion||{};
    if(cfg.unidad===undefined&&(c.unidad==="kg"||c.unidad==="lb")){ camb.unidad=c.unidad; res.config.push("unidad") }
    if(cfg.bases===undefined&&Array.isArray(c.basesOcultas)){ camb.bases=copia(c.basesOcultas); res.config.push("rutinas base ocultas") }
    if(+c.cortes>(+cfg.cortes||0)) camb.cortes=+c.cortes;
    if(cfg.tema===undefined&&(c.tema==="dark"||c.tema==="light")){ camb.tema=c.tema; lsEscribirCrudo("tema",c.tema); res.config.push("tema") }
    // una sesión que había quedado a medias: solo si aquí no tienes otra
    const sc=r.sesionEnCurso;
    if(sc&&Array.isArray(sc.ejercicios)&&sc.ejercicios.length&&!cfg.curso&&!ses.has(String(sc.id))){
      camb.curso=copia(sc); lsEscribirCrudo("curso",sc); res.curso=true }

    Object.keys(camb).forEach(k=>{ cfg[k]=camb[k] });
    ordenar();
    const lb=[...borradas];
    if(!db){
      lsEscribirCrudo("sesiones",orden.map(id=>JSON.parse(ses.get(id))));
      Object.keys(camb).forEach(k=>lsEscribirCrudo(k,camb[k]));
      return res;
    }
    // todo en una sola transacción: o entra completo o no entra nada
    await (cola=cola.catch(()=>{}).then(()=>tx(["sesiones","config"],"readwrite",t=>{
      poner.forEach(s=>t.objectStore("sesiones").put(s));
      Object.keys(camb).forEach(k=>t.objectStore("config").put(camb[k],k));
      t.objectStore("config").put(lb,BORRADAS);
    },true)));
    return res;
  }

  const listo=cargar().catch(e=>{ fallo(e); cargado=true });

  return {
    listo,
    get motor(){ return motor },
    importar,
    /* espera a que todo lo pendiente quede escrito */
    vaciar(){ return cola },
    leer(clave,porDefecto){
      if(clave==="sesiones") return cargado?orden.map(id=>JSON.parse(ses.get(id))):porDefecto;
      if(clave==="curso"&&!cargado){ const c=lsLeerCrudo("curso"); return c===undefined?porDefecto:c }
      const v=cfg[clave]; return v===undefined?porDefecto:copia(v);
    },
    escribir(clave,valor){
      // antes de terminar de cargar, la app solo tiene datos vacíos: escribirlos borraría lo guardado
      if(!cargado){ if(ESPEJO.includes(clave)) return lsEscribirCrudo(clave,valor); return false }
      return clave==="sesiones"?escribirSesiones(valor):escribirConfig(clave,valor);
    },
    borrar(clave){ if(clave==="curso") lsEscribirCrudo("curso",null);
      if(cargado&&clave!=="sesiones") escribirConfig(clave,null) }
  };
})();

/* atajos que usa la app */
function lsLeer(){ const a=Almacen.leer("sesiones",[]); return Array.isArray(a)?a:[] }
function lsGuardar(a){ Almacen.escribir("sesiones",a) }
function lsRut(a){ if(a) Almacen.escribir("rutinas",a); const r=Almacen.leer("rutinas",[]); return Array.isArray(r)?r:[] }
/* rutinas base que decidiste no ver más; se pueden restaurar */
function lsBases(a){ if(a) Almacen.escribir("bases",a); const r=Almacen.leer("bases",[]); return Array.isArray(r)?r:[] }
/* ejercicios que agregaste tú a la biblioteca: {n: nombre, t: tipo, m: sector} */
function lsEjer(a){ if(a) Almacen.escribir("ejercicios",a); const r=Almacen.leer("ejercicios",[]); return Array.isArray(r)?r:[] }
/* rutinas que trae la app y ya se agregaron una vez: si las eliminas, no vuelven */
function lsSemillas(a){ if(a) Almacen.escribir("semillas",a); const r=Almacen.leer("semillas",[]); return Array.isArray(r)?r:[] }
function lsUnidad(u){ if(u) Almacen.escribir("unidad",u); const v=Almacen.leer("unidad",null); return v==="kg"||v==="lb"?v:null }
function lsCurso(s){ if(s!==undefined){ if(s) Almacen.escribir("curso",s); else Almacen.borrar("curso") }
  return Almacen.leer("curso",null) }
function lsTema(t){ if(t) Almacen.escribir("tema",t); const v=Almacen.leer("tema",null); return v==="light"||v==="dark"?v:null }
/* cuándo exportaste por última vez y qué sesiones iban en ese archivo.
   Es configuración: no viaja en el respaldo ni se importa */
function lsRespaldo(r){ if(r) Almacen.escribir("respaldo",r); const v=Almacen.leer("respaldo",null);
  return v&&typeof v==="object"&&+v.ts>0?{ts:+v.ts,ids:Array.isArray(v.ids)?v.ids.map(String):[]}:null }
function lsCortes(n){ if(n!=null) Almacen.escribir("cortes",+n||0); return +Almacen.leer("cortes",0)||0 }

/* pide al navegador que no borre estos datos cuando le falte espacio */
function pedirPersistencia(){
  try{ if(navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{}) }catch(e){}
}
