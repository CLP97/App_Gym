"use strict";
/* ---------- plan semanal: qué rutina te conviene hoy ----------
   Todo se calcula en el teléfono con el historial: sin azar, sin IA y sin conexión.
   - Objetivo fijo: las series del plan S1 + S2 (55), repartidas por sector según el
     músculo de cada ejercicio en js/biblioteca.js.
   - Hecho: las series con ✓ de esta semana (de lunes a domingo).
   - Puntaje de una rutina: las series pendientes que cubre. Los sectores entrenados
     hace menos de 48 h cuentan a la mitad. Empate: gana la que lleva más tiempo sin hacerse.
   Solo lee: nunca escribe en el historial ni en las rutinas.
   Funciones puras (reciben todo por parámetro) para poder probarlas aparte. */
const PLAN=(()=>{
const H48=48*3600e3;
const seriesDe=o=>{const m=String(o||"").match(/^(\d+)×/); return m?+m[1]:3};
const tsDe=s=>s&&(s.ts||Date.parse(s.fecha+"T12:00:00"))||0;
/* lunes 00:00 (hora local) de la semana de t */
function inicioSemana(t){
  const d=new Date(t); d.setHours(0,0,0,0);
  d.setDate(d.getDate()-((d.getDay()+6)%7));
  return d.getTime();
}
/* series por sector de una lista de ejercicios de rutina ({n, o}) */
function sectoresRutina(ejs,sectorDe){
  const s={};
  (ejs||[]).forEach(e=>{const m=sectorDe(e.n); if(m) s[m]=(s[m]||0)+seriesDe(e.o)});
  return s;
}
/* lo hecho: series ✓ de la semana por sector, y la última vez que se entrenó cada sector */
function hecho(historial,sectorDe,ahora){
  const desde=inicioSemana(ahora), semana={}, ultimo={};
  let sesiones=0;
  (historial||[]).forEach(s=>{
    const t=tsDe(s); if(!t||t>ahora+6e4) return;
    let algo=false;
    (s.ejercicios||[]).forEach(e=>{
      const n=(e.sets||[]).filter(x=>x&&x.ok).length; if(!n) return;
      const m=sectorDe(e.n); if(!m) return;
      algo=true;
      if(t>=desde) semana[m]=(semana[m]||0)+n;
      if(!ultimo[m]||t>ultimo[m]) ultimo[m]=t;
    });
    if(algo&&t>=desde) sesiones++;
  });
  return {semana,ultimo,sesiones};
}
/* sectores con series pendientes esta semana */
function pendientes(obj,semana,sectores){
  return sectores.filter(n=>(obj[n]||0)-(semana[n]||0)>0);
}
/* puntaje de una rutina para los sectores marcados.
   Un sector marcado sin pendientes igual suma sus series (lo elegiste a propósito). */
function puntaje(s,sel,obj,semana,recientes){
  let cubre=0,p=0; const rec=[];
  sel.forEach(n=>{const v=s[n]||0; if(!v) return;
    const f=Math.max(0,(obj[n]||0)-(semana[n]||0));
    const c=f>0?Math.min(v,f):v;
    cubre+=c;
    if(recientes.has(n)){p+=c/2; rec.push(n)} else p+=c;
  });
  return {cubre,p,rec};
}
/* ordena rutinas: [{clave, s (series por sector), uso (ts de la última vez, 0 si nunca)}] */
function ranking(rutinas,sel,obj,semana,recientes){
  return rutinas.map((r,i)=>({r,i,...puntaje(r.s,sel,obj,semana,recientes)}))
    .filter(x=>!sel.length||x.cubre>0)
    .sort((a,b)=>b.p-a.p||(a.r.uso||0)-(b.r.uso||0)||a.i-b.i);
}
function recientesDe(ultimo,ahora){
  return new Set(Object.keys(ultimo).filter(n=>ahora-ultimo[n]<H48));
}
return {H48,inicioSemana,sectoresRutina,hecho,pendientes,puntaje,ranking,recientesDe,seriesDe};
})();
if(typeof module!=="undefined") module.exports=PLAN;
