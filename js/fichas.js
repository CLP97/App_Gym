"use strict";
/* Fichas de ejercicio: descripción corta pensada para el enduro y 1 a 3 claves de técnica.
   Por ahora cubren los 16 ejercicios de las rutinas base. El resto de la biblioteca usa
   una ficha armada con su grupo, su músculo y la pista de js/biblioteca.js.
   Para agregar una ficha: una entrada con el nombre exacto de la biblioteca.
     desc    2 o 3 frases: qué es y para qué sirve en la bici
     apoyo   (opcional) músculo que ayuda
     claves  hasta 3 pares [título corto, texto]
   ANIM guarda las figuras animadas (SVG). Hoy solo el jalón al pecho; los demás muestran
   su figura fija de js/figuras.js. */
const FICHAS={
"Jalón al pecho":{apoyo:"Bíceps",
  desc:"Sentado con los muslos fijos bajo el apoyo, bajas la barra hasta la parte alta del pecho. Trabaja el dorsal ancho, clave para sostener el manubrio en bajadas largas y para tirar de la bici en los saltos.",
  claves:[["Pecho arriba","Saca pecho e inclínate apenas hacia atrás, unos 10°."],
          ["Codos al bolsillo","Lleva los codos a las costillas; no tires con las manos."],
          ["Sube en 2 s","Deja subir la barra controlada, sin soltar los hombros."]]},
"Remo bajo":{apoyo:"Bíceps",
  desc:"Sentado frente a la polea, tiras el agarre hacia el abdomen. Fortalece la espalda media, que mantiene la postura de ataque sin que se te caigan los hombros al final de una bajada.",
  claves:[["Espalda neutra","Pecho arriba; no te balancees para mover el peso."],
          ["Junta escápulas","Al final del tirón, aprieta las escápulas un segundo."],
          ["Vuelve lento","Estira los brazos sin dejar que la polea te jale."]]},
"Sentadilla búlgara":{apoyo:"Cuádriceps",
  desc:"Una pierna atrás apoyada en un banco y bajas con la de adelante. Trabaja cada pierna por separado, como cuando empujas el pedal en una subida técnica o absorbes un golpe con una sola pierna.",
  claves:[["Paso largo","Pie de adelante lejos del banco para cargar el glúteo."],
          ["Empuja con el talón","El peso va al talón de la pierna de adelante."],
          ["Rodilla estable","Que no se vaya hacia adentro al subir."]]},
"Puente glúteo 1 pierna":{apoyo:"Isquios",
  desc:"De espalda en el suelo, subes la cadera con una sola pierna. Activa el glúteo, que estabiliza la cadera parado en los pedales y protege la zona lumbar.",
  claves:[["Sin arquear","Sube hasta alinear rodilla, cadera y hombro, no más."],
          ["Cadera nivelada","No dejes caer el lado de la pierna libre."],
          ["Pausa arriba","Aprieta el glúteo un segundo antes de bajar."]]},
"Rueda abdominal":{
  desc:"De rodillas, ruedas hacia adelante y vuelves sin perder la postura. Entrena el core para resistir que la espalda se arquee, igual que al estirar los brazos en una bajada empinada.",
  claves:[["Pelvis metida","Costillas abajo y glúteos apretados todo el recorrido."],
          ["Solo hasta donde controles","Vuelve antes de que la lumbar se hunda."]]},
"Farmer's carry":{apoyo:"Trapecio",
  desc:"Caminas con una pesa pesada en cada mano. Mejora el agarre y la estabilidad del tronco, lo que se nota al final de una bajada larga cuando se cansan los antebrazos.",
  claves:[["Hombros atrás","Camina erguido, sin encorvarte por el peso."],
          ["Pasos cortos","Avanza controlado, sin balancear las pesas."],
          ["Sin muñequeras","Que el agarre trabaje de verdad."]]},
"Plancha lateral":{
  desc:"Apoyado en un antebrazo y el costado de los pies, sostienes el cuerpo en línea. Fortalece los oblicuos que estabilizan el tronco cuando la bici se inclina en las curvas.",
  claves:[["Cuerpo en línea","Cabeza, cadera y pies alineados; no dejes caer la cadera."],
          ["Codo bajo el hombro","Así el hombro no se carga."]]},
"Sentadilla isométrica":{apoyo:"Glúteos",
  desc:"Sostienes una media sentadilla sin moverte, en posición de ataque. Entrena la resistencia de las piernas para aguantar bajadas largas parado en los pedales.",
  claves:[["Posición de ataque","Rodillas flexionadas, cadera atrás y pecho adelante."],
          ["Respira","No aguantes el aire; respira parejo todo el tiempo."]]},
"Salto al cajón":{apoyo:"Glúteos",
  desc:"Saltas a un cajón desde parado y caes suave. Desarrolla potencia explosiva para los sprints, los saltos y los cambios de ritmo.",
  claves:[["Caída silenciosa","Aterriza suave con las rodillas flexionadas."],
          ["Baja caminando","No saltes hacia atrás para bajar."],
          ["Calidad, no altura","Para la serie si el salto pierde velocidad."]]},
"Sentadilla goblet":{apoyo:"Glúteos",
  desc:"Sentadilla con una mancuerna pegada al pecho. Fortalece los cuádriceps para pedalear con fuerza y aguantar la posición de ataque.",
  claves:[["Mancuerna al pecho","Pegada al esternón y codos hacia abajo."],
          ["Talones clavados","El peso en todo el pie, sin despegar los talones."],
          ["Torso alto","Baja entre las rodillas con el pecho arriba."]]},
"Peso muerto rumano":{apoyo:"Glúteos",
  desc:"Con rodillas casi fijas, bajas el peso llevando la cadera atrás. Fortalece isquios y glúteos, la cadena que sostiene la cadera atrás en las bajadas empinadas.",
  claves:[["Bisagra de cadera","Lleva la cadera atrás; las rodillas casi no se mueven."],
          ["Peso pegado","La barra o las mancuernas rozan las piernas."],
          ["Espalda neutra","Baja solo hasta donde no se redondee."]]},
"Press inclinado mancuernas":{apoyo:"Hombro",
  desc:"En banco inclinado, empujas dos mancuernas hacia arriba. Fortalece pecho y hombros para absorber impactos en el manubrio.",
  claves:[["Escápulas atrás","Apóyalas en el banco antes de empezar."],
          ["Codos a 45°","Ni pegados al cuerpo ni abiertos en cruz."],
          ["Baja controlado","Unos 2 segundos hasta la altura del pecho."]]},
"Press militar mancuernas":{apoyo:"Tríceps",
  desc:"De pie o sentado, empujas las mancuernas sobre la cabeza. Da hombros firmes para levantar la rueda delantera y sostener la bici en terreno roto.",
  claves:[["Core firme","Aprieta el abdomen para no arquear la espalda."],
          ["Arriba de la cabeza","Termina con los brazos sobre las orejas."]]},
"Fondos":{apoyo:"Pecho",
  desc:"Entre barras paralelas, bajas y subes el cuerpo con los brazos. Fortalece tríceps y pecho para empujar el manubrio y absorber caídas.",
  claves:[["Hombros abajo","No dejes que se suban hacia las orejas."],
          ["Hasta 90°","Baja hasta que el codo forme un ángulo recto."]]},
"Tríceps en polea":{
  desc:"De pie frente a la polea alta, extiendes los codos hacia abajo. Aísla el tríceps, que trabaja cada vez que empujas y bloqueas los brazos sobre la bici.",
  claves:[["Codos quietos","Pegados al cuerpo; solo se mueve el antebrazo."],
          ["Extiende completo","Termina con el brazo recto y aprieta."]]},
"Pallof press":{
  desc:"De lado a la polea, empujas el agarre al frente sin dejar que el tronco gire. Entrena el core antirotación, el que te mantiene estable cuando la bici te tira hacia un lado.",
  claves:[["No girar","El objetivo es que el torso no se mueva."],
          ["Brazos rectos","Sostén un segundo con los brazos estirados."]]}
};
const ANIM={
"Jalón al pecho":`<svg class="anim" role="img" aria-label="Animación del jalón al pecho: la barra baja hasta el pecho llevando los codos hacia las costillas y sube controlada" viewBox="0 0 120 110">
<path d="M14 100 L106 100" stroke="#33476f" stroke-width="1.5"/>
<path d="M56 4 L88 4 L88 100" fill="none" stroke="#33476f" stroke-width="2"/>
<circle cx="56" cy="4" r="2.5" fill="#050b18" stroke="#33476f" stroke-width="1.5"/>
<path d="M36 80 L64 80 M50 80 L50 100 M66 69 L77 69" stroke="#42587f" stroke-width="2.5" stroke-linecap="round"/>
<path d="M56 4 L56 14" stroke="#5b6c8f" stroke-width="1"><animate attributeName="d" values="M56 4 L56 14;M56 4 L56 46;M56 4 L56 46;M56 4 L56 14" dur="2.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.38;0.5;1" keySplines="0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1"/></path>
<path d="M41 47 L46 30 L50 14" fill="none" stroke="#5b6c8f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" values="M41 47 L46 30 L50 14;M41 47 L53 60 L50 46;M41 47 L53 60 L50 46;M41 47 L46 30 L50 14" dur="2.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.38;0.5;1" keySplines="0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1"/></path>
<path d="M46 77 L68 79 L68 98" fill="none" stroke="#5b6c8f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M48 78 L44 47" stroke="var(--fg)" stroke-width="2.2" stroke-linecap="round"/>
<path d="M41 52 C38 58 39 66 45 73" fill="none" stroke="#d9b24f" stroke-width="4" stroke-linecap="round"><animate attributeName="stroke-opacity" values="0.55;1;1;0.55" dur="2.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.38;0.5;1" keySplines="0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1"/></path>
<path d="M48 78 L70 80 L70 98 L77 98" fill="none" stroke="var(--fg)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="43" cy="38" r="6" fill="var(--bg)" stroke="var(--fg)" stroke-width="2"/>
<path d="M44 47 L50 30 L55 14" fill="none" stroke="var(--fg)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" values="M44 47 L50 30 L55 14;M44 47 L58 60 L55 46;M44 47 L58 60 L55 46;M44 47 L50 30 L55 14" dur="2.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.38;0.5;1" keySplines="0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1"/></path>
<path d="M36 14 L76 14" stroke="#d9b24f" stroke-width="2.6" stroke-linecap="round"><animate attributeName="d" values="M36 14 L76 14;M36 46 L76 46;M36 46 L76 46;M36 14 L76 14" dur="2.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.38;0.5;1" keySplines="0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1"/></path>
<circle cx="44" cy="47" r="1.9" fill="var(--bg)" stroke="var(--fg)" stroke-width="1.2"/>
<circle cx="48" cy="78" r="1.9" fill="var(--bg)" stroke="var(--fg)" stroke-width="1.2"/>
<circle cx="70" cy="80" r="1.9" fill="var(--bg)" stroke="var(--fg)" stroke-width="1.2"/>
<circle cx="50" cy="30" r="1.9" fill="var(--bg)" stroke="var(--fg)" stroke-width="1.2"><animate attributeName="cx" values="50;58;58;50" dur="2.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.38;0.5;1" keySplines="0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1"/><animate attributeName="cy" values="30;60;60;30" dur="2.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.38;0.5;1" keySplines="0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1"/></circle>
</svg>`
};
