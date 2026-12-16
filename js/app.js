// ==========================================
// 1. ACCESIBILIDAD COMÚN
// ==========================================
let tamanoActual = 16;
function cambiarTamano(delta) {
  tamanoActual = Math.min(22, Math.max(14, tamanoActual + delta));
  document.documentElement.style.setProperty('--tamano-base', tamanoActual + 'px');
}

function leerTexto() {
  if ('speechSynthesis' in window) {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      return;
    }
    const texto = document.getElementById('contenido-principal').innerText;
    const locucion = new SpeechSynthesisUtterance(texto);
    locucion.lang = 'es-ES';
    window.speechSynthesis.speak(locucion);
  } else {
    alert('Tu navegador no admite lectura en voz alta.');
  }
}

// ==========================================
// 2. BANCO DE EJERCICIOS POR CURSO Y MATERIA
// ==========================================
const bancoCurricular = {
  eso4: {
    morfologia: [
      {
        pregunta: "[Latín 4.º ESO] Analiza el caso y número de <strong>rosarum</strong> (de <em>rosa, -ae</em>):",
        opciones: ["Genitivo plural femenino", "Acusativo singular femenino", "Nominativo plural femenino"],
        correcta: 0,
        explicacion: "En la 1.ª declinación, -arum es la desinencia de genitivo plural ('de las rosas')."
      },
      {
        pregunta: "[Latín 4.º ESO] ¿A qué persona y tiempo corresponde <strong>amabant</strong>?",
        opciones: ["3.ª pers. plural pretérito imperfecto de indicativo", "3.ª pers. plural presente de indicativo", "1.ª pers. singular futuro imperfecto"],
        correcta: 0,
        explicacion: "El morfema -ba- marca el pretérito imperfecto de indicativo y -nt la 3.ª persona del plural ('amaban')."
      }
    ],
    sintaxis: [
      {
        pregunta: "[Latín 4.º ESO] En <em>«Puella aquam portat»</em>, ¿qué función cumple <strong>aquam</strong>?",
        opciones: ["Complemento Directo (Acusativo)", "Sujeto (Nominativo)", "Complemento Indirecto (Dativo)"],
        correcta: 0,
        explicacion: "Aquam va en acusativo singular sin preposición y recibe la acción verbal ('La niña lleva agua')."
      },
      {
        pregunta: "[Latín 4.º ESO] Traduce <em>«Domini servis pecuniam dant»</em>:",
        opciones: ["Los señores dan dinero a los esclavos", "Los esclavos dan dinero a los señores", "El dinero de los señores es para los esclavos"],
        correcta: 0,
        explicacion: "Domini (nom. pl. sujeto), servis (dat. pl. CI), pecuniam (ac. sg. CD)."
      }
    ],
    etimologia: [
      {
        pregunta: "[Léxico 4.º ESO] ¿Qué evolución vocálica explica <strong>TERRAM > tierra</strong>?",
        opciones: ["Diptongación de la Ĕ breve tónica en -ie-", "Monoptongación de AE en e", "Apócope de vocal final"],
        correcta: 0,
        explicacion: "La Ĕ breve tónica latina diptonga regularmente en -ie- en castellano (tĕrram > tierra, pĕtram > piedra)."
      },
      {
        pregunta: "[Léxico 4.º ESO] ¿De qué palabra latina procede el doblete <em>clave</em> (cultismo) y <em>llave</em> (patrimonial)?",
        opciones: ["CLAVEM", "CLAMARE", "CLARUM"],
        correcta: 0,
        explicacion: "CLAVEM conserva el grupo cl- en el cultismo 'clave' y palataliza en ll- en la voz patrimonial 'llave'."
      }
    ]
  },

  bach1: {
    morfologia: [
      {
        pregunta: "[Latín I] Analiza <strong>militibus</strong> (de <em>miles, militis</em>, 3.ª declinación):",
        opciones: ["Dativo o ablativo plural masculino", "Genitivo singular masculino", "Acusativo plural masculino"],
        correcta: 0,
        explicacion: "En la 3.ª declinación, la desinencia -ibus marca siempre el dativo y el ablativo del plural."
      },
      {
        pregunta: "[Griego I] Analiza el artículo y sustantivo <strong>τῶν πολιτῶν</strong> (de <em>ὁ πολίτης, -ου</em>):",
        opciones: ["Genitivo plural masculino", "Acusativo singular masculino", "Dativo plural masculino"],
        correcta: 0,
        explicacion: "El artículo τῶν y la desinencia perispómena -ῶν señalan el genitivo plural ('de los ciudadanos')."
      }
    ],
    sintaxis: [
      {
        pregunta: "[Latín I] En <em>«Milites cum hostibus fortiter pugnaverunt»</em>, <strong>cum hostibus</strong> es:",
        opciones: ["Ablativo de compañía / relación", "Cum histórico con subjuntivo", "Dativo posesivo"],
        correcta: 0,
        explicacion: "La preposición cum seguida de ablativo indica compañía o relación ('con los enemigos')."
      },
      {
        pregunta: "[Griego I] En <em>«Τὰ τέκνα παίζει»</em>, ¿por qué el verbo va en singular siendo el sujeto plural?",
        opciones: ["Porque los sujetos neutros plurales concuerdan con el verbo en singular", "Es una errata de concordancia", "Porque τέκνα es singular femenino"],
        correcta: 0,
        explicacion: "Regla del griego ático: un sujeto neutro plural lleva el verbo en 3.ª persona del singular."
      }
    ],
    etimologia: [
      {
        pregunta: "[Latín I] ¿Qué fenómeno ocurrió en <strong>LUPUM > lobo</strong> y <strong>VITAM > vida</strong>?",
        opciones: ["Sonorización de oclusivas sordas intervocálicas (-P- > -b-, -T- > -d-)", "Palatalización de grupos interiores", "Prótesis vocálica"],
        correcta: 0,
        explicacion: "Las consonantes oclusivas sordas latinas P, T, C entre vocales sonorizan en b, d, g."
      },
      {
        pregunta: "[Griego I] ¿Qué significan los étimos de <strong>democracia</strong> (δῆμος + κράτος)?",
        opciones: ["Pueblo + poder/gobierno", "Ciudad + ley", "Justicia + asamblea"],
        correcta: 0,
        explicacion: "δῆμος significa 'pueblo' y κράτος 'poder o gobierno'."
      }
    ]
  },

  bach2: {
    morfologia: [
      {
        pregunta: "[Latín II] Analiza la forma verbal <strong>profectus esset</strong> (verbo deponente <em>proficiscor</em>):",
        opciones: ["3.ª pers. sing. pret. pluscuamperfecto de subjuntivo (significado activo)", "3.ª pers. sing. pret. perfecto de indicativo pasivo", "Infinitivo de futuro pasivo"],
        correcta: 0,
        explicacion: "Los verbos deponentes se conjugan en voz pasiva pero tienen significado activo ('hubiera partido')."
      },
      {
        pregunta: "[Griego II] Identifica el participio <strong>συλλέξας</strong> (de <em>συλλέγω</em>):",
        opciones: ["Participio de aoristo sigmático activo, nominativo singular masculino", "Participio de presente medio-pasivo", "Participio de perfecto activo"],
        correcta: 0,
        explicacion: "El tema de aoristo sigmático συλλεξα- + -ς forma el nominativo singular masculino ('habiendo reunido')."
      }
    ],
    sintaxis: [
      {
        pregunta: "[Latín II] En <em>«Gallia est omnis divisa in partes tres»</em> (César), <strong>divisa</strong> funciona como:",
        opciones: ["Participio de perfecto con valor adjetivo / atributo", "Ablativo absoluto", "Gerundivo de obligación"],
        correcta: 0,
        explicacion: "Concuerda en nominativo singular femenino con Gallia ('Toda la Galia está dividida en tres partes')."
      },
      {
        pregunta: "[Griego II] En <em>«Κῦρος ἐβούλετο τοὺς στρατιώτας ἕπεσθαι»</em>, <strong>τοὺς στρατιώτας ἕπεσθαι</strong> es:",
        opciones: ["Oración subordinada sustantiva de infinitivo no concertado", "Genitivo absoluto", "Subordinada consecutiva"],
        correcta: 0,
        explicacion: "El sujeto del infinitivo va en acusativo (τοὺς στρατιώτας): 'Ciro quería que los soldados le siguieran'."
      }
    ],
    etimologia: [
      {
        pregunta: "[Latín II] Explica el paso de <strong>NOCTEM > noche</strong> y <strong>LACTEM > leche</strong>:",
        opciones: ["Palatalización del grupo interno -CT- en -ch-", "Degeminación consonántica", "Metátesis recíproca"],
        correcta: 0,
        explicacion: "El grupo interior latino -ct- evoluciona regularmente al sonido palatal africado -ch-."
      },
      {
        pregunta: "[Griego II] ¿De qué étimo griego proceden <em>filántropo</em> y <em>antropología</em>?",
        opciones: ["ἄνθρωπος (ser humano)", "ἀνήρ, ἀνδρός (varón)", "ἄστρον (astro)"],
        correcta: 0,
        explicacion: "ἄνθρωπος designa al ser humano en general."
      }
    ]
  },

  pau: {
    morfologia: [
      {
        pregunta: "[PAU Latín II] En la antología poética, identifica el caso de <strong>carpe diem</strong> (Horacio):",
        opciones: ["Acusativo singular masculino (de <em>dies, diei</em>, 5.ª declinación)", "Nominativo singular femenino", "Ablativo singular"],
        correcta: 0,
        explicacion: "Dies es sustantivo de la 5.ª declinación; diem es acusativo singular complemento directo de carpe ('aprovecha el día')."
      },
      {
        pregunta: "[PAU Griego II] Analiza <strong>λυθέντων</strong> (participio de aoristo pasivo de <em>λύω</em>):",
        opciones: ["Genitivo plural masculino/neutro (frecuente en genitivo absoluto)", "Nominativo singular femenino", "Acusativo singular masculino"],
        correcta: 0,
        explicacion: "Tema de aoristo pasivo λυθε- + morfema -ντ- + desinencia -ων = genitivo plural."
      }
    ],
    sintaxis: [
      {
        pregunta: "[PAU Latín II] En <em>«Cum Romani venissent, hostes fugerunt»</em>, ¿qué valor tiene <strong>cum + pluscuamperfecto de subjuntivo</strong>?",
        opciones: ["Cum histórico (valor temporal-causal: 'Cuando / Como los romanos hubieran llegado...')", "Subordinada concesiva ('Aunque...')", "Preposición de ablativo"],
        correcta: 0,
        explicacion: "Cum + subjuntivo imperfecto o pluscuamperfecto es la construcción clásica del cum histórico narrativo."
      },
      {
        pregunta: "[PAU Griego II] Traduce el genitivo absoluto <em>«Τοῦ ἡλίου δύνοντος»</em>:",
        opciones: ["Poniéndose el sol / Al ponerse el sol", "El sol que se pone", "Antes del sol"],
        correcta: 0,
        explicacion: "Sustantivo y participio de presente en genitivo sin nexo expresan simultaneidad temporal."
      }
    ],
    etimologia: [
      {
        pregunta: "[PAU Latín II] Evolución completa de <strong>AURICULAM > oreja</strong>:",
        opciones: ["Monoptongación AU > o, síncopa de -Ŭ- y palatalización -C'L- > j", "Diptongación de AU y sonorización de -C-", "Prótesis vocálica y apócope"],
        correcta: 0,
        explicacion: "Evolución clásica de examen PAU: auriculam > auric'la > oricla > oreja."
      },
      {
        pregunta: "[PAU Griego II] Relaciona los étimos de <strong>hemorragia</strong> y <strong>oftalmología</strong>:",
        opciones: ["αἷμα (sangre) + ῥήγνυμι (brotar) / ὀφθαλμός (ojo) + λόγος (estudio)", "ἥμισυς (medio) + ῥέω (fluir) / οὖς (oído) + λόγος", "αἷμα (sangre) + γραφή (escritura) / ὀστέον (hueso) + λόγος"],
        correcta: 0,
        explicacion: "Ambos forman parte del listado oficial de étimos de Griego II para la PAU."
      }
    ]
  }
};

// ==========================================
// 3. CONTROLADOR DEL QUIZ EN CADA PÁGINA
// ==========================================
let cursoPagina = 'eso4';
let bloqueActual = 'morfologia';
let indicePregunta = 0;
let aciertos = 0;
let respondida = false;

function iniciarModuloEjercicios(curso) {
  cursoPagina = curso;
  cambiarBloque('morfologia');
}

function cambiarBloque(bloque) {
  bloqueActual = bloque;
  indicePregunta = 0;
  aciertos = 0;
  ['morfologia', 'sintaxis', 'etimologia'].forEach(b => {
    const btn = document.getElementById('btn-blq-' + b);
    if (btn) btn.classList.toggle('activo', b === bloque);
  });
  mostrarPregunta();
}

function mostrarPregunta() {
  const contenedor = document.getElementById('texto-pregunta');
  if (!contenedor) return;

  respondida = false;
  const lista = bancoCurricular[cursoPagina][bloqueActual];
  const item = lista[indicePregunta];

  document.getElementById('indicador-progreso').textContent = `Pregunta ${indicePregunta + 1} de ${lista.length}`;
  document.getElementById('indicador-puntuacion').textContent = `Aciertos: ${aciertos}`;
  contenedor.innerHTML = item.pregunta;

  const cajaExp = document.getElementById('caja-explicacion');
  cajaExp.style.display = 'none';
  cajaExp.innerHTML = '';

  const btnSig = document.getElementById('btn-siguiente');
  btnSig.style.display = 'none';
  btnSig.textContent = (indicePregunta < lista.length - 1) ? 'Siguiente pregunta →' : 'Ver resultado final';

  const contOpciones = document.getElementById('lista-opciones');
  contOpciones.innerHTML = '';

  item.opciones.forEach((textoOpcion, idx) => {
    const btn = document.createElement('button');
    btn.className = 'opcion-test';
    btn.textContent = textoOpcion;
    btn.onclick = () => comprobarRespuesta(idx, btn);
    contOpciones.appendChild(btn);
  });
}

function comprobarRespuesta(indiceElegido, btnPulsado) {
  if (respondida) return;
  respondida = true;

  const lista = bancoCurricular[cursoPagina][bloqueActual];
  const item = lista[indicePregunta];
  const botones = document.querySelectorAll('.opcion-test');

  botones.forEach((b, i) => {
    b.disabled = true;
    if (i === item.correcta) b.classList.add('correcta');
  });

  if (indiceElegido === item.correcta) {
    aciertos++;
    document.getElementById('indicador-puntuacion').textContent = `Aciertos: ${aciertos}`;
  } else {
    btnPulsado.classList.add('incorrecta');
  }

  const cajaExp = document.getElementById('caja-explicacion');
  cajaExp.innerHTML = `<strong>Explicación curricular:</strong> ${item.explicacion}`;
  cajaExp.style.display = 'block';
  document.getElementById('btn-siguiente').style.display = 'inline-block';
}

function siguientePregunta() {
  const lista = bancoCurricular[cursoPagina][bloqueActual];
  if (indicePregunta < lista.length - 1) {
    indicePregunta++;
    mostrarPregunta();
  } else {
    document.getElementById('texto-pregunta').innerHTML =
      `¡Bloque completado! Has conseguido <strong>${aciertos} de ${lista.length} aciertos</strong>.`;
    document.getElementById('lista-opciones').innerHTML = '';
    document.getElementById('caja-explicacion').style.display = 'none';
    document.getElementById('btn-siguiente').style.display = 'none';
  }
}
