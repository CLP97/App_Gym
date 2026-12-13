"use strict";
/* ---------- almacenamiento local ----------
   Todo lo que la app guarda en el teléfono pasa por este archivo. No hay nube:
   los datos viven solo en este dispositivo. Para cambiar de motor (por ejemplo
   a IndexedDB) basta con reemplazar Almacen; el resto de la app no toca
   localStorage directamente.

   Los datos de entrenamiento y la configuración van en claves separadas:
   si una rutina o la configuración se corrompen, el historial no corre riesgo. */
const LS="pesasEnduro.v1";
const CLAVES={
  sesiones:  LS,              // historial de sesiones terminadas (datos de entrenamiento)
  curso:     LS+".curso",     // sesión a medio hacer
  cortes:    LS+".cortes",    // veces que la app se cerró sola a mitad de sesión
  rutinas:   LS+".rut",       // rutinas propias
  bases:     LS+".bases",     // rutinas base ocultas (las base en sí no se tocan)
  ejercicios:LS+".ejer",      // ejercicios propios de la biblioteca
  unidad:    LS+".uni"        // kg o lb
};
const Almacen={
  leer(clave,porDefecto){
    try{ const t=localStorage.getItem(CLAVES[clave]); return t==null?porDefecto:JSON.parse(t) }
    catch(e){ return porDefecto }
  },
  escribir(clave,valor){
    try{ localStorage.setItem(CLAVES[clave],JSON.stringify(valor)); return true }
    catch(e){ return false }
  },
  borrar(clave){ try{ localStorage.removeItem(CLAVES[clave]) }catch(e){} }
};

/* atajos que usa la app */
function lsLeer(){ const a=Almacen.leer("sesiones",[]); return Array.isArray(a)?a:[] }
function lsGuardar(a){ Almacen.escribir("sesiones",a) }
function lsRut(a){ if(a) Almacen.escribir("rutinas",a); const r=Almacen.leer("rutinas",[]); return Array.isArray(r)?r:[] }
/* rutinas base que decidiste no ver más; se pueden restaurar */
function lsBases(a){ if(a) Almacen.escribir("bases",a); const r=Almacen.leer("bases",[]); return Array.isArray(r)?r:[] }
/* ejercicios que agregaste tú a la biblioteca: {n: nombre, t: tipo, m: sector} */
function lsEjer(a){ if(a) Almacen.escribir("ejercicios",a); const r=Almacen.leer("ejercicios",[]); return Array.isArray(r)?r:[] }
function lsUnidad(u){
  if(u) Almacen.escribir("unidad",u);
  try{ const t=localStorage.getItem(CLAVES.unidad); if(!t) return null;
    try{ return JSON.parse(t) }catch(e){ return t } }catch(e){ return null }   // acepta "kg" con o sin comillas
}
function lsCurso(s){ if(s!==undefined){ if(s) Almacen.escribir("curso",s); else Almacen.borrar("curso") }
  return Almacen.leer("curso",null) }
function lsCortes(n){ if(n!=null) Almacen.escribir("cortes",+n||0); return +Almacen.leer("cortes",0)||0 }

/* pide al navegador que no borre estos datos cuando le falte espacio */
function pedirPersistencia(){
  try{ if(navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{}) }catch(e){}
}
