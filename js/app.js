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
    decl12: [
      {
        pregunta: "[1.ª Declinación] Analiza el caso y número de <strong>puellarum</strong> (de <em>puella, -ae</em>):",
        opciones: ["Genitivo plural femenino", "Acusativo singular femenino", "Dativo plural femenino"],
        correcta: 0,
        explicacion: "En la 1.ª declinación, la desinencia -arum corresponde siempre al genitivo plural ('de las niñas')."
      },
      {
        pregunta: "[1.ª Declinación] ¿Qué género tiene el sustantivo <strong>agricola, -ae</strong> en <em>«Bonus agricola terram arat»</em>?",
        opciones: ["Masculino (es una excepción de género de la 1.ª declinación)", "Femenino, como todos los de la 1.ª", "Neutro singular"],
        correcta: 0,
        explicacion: "Los nombres de oficios de varón de la 1.ª declinación (agricola, nauta, poeta) son masculinos y conciertan con adjetivos en masculino (bonus)."
      },
      {
        pregunta: "[2.ª Declinación] Indica el caso y número de <strong>dominos</strong> (de <em>dominus, -i</em>):",
        opciones: ["Acusativo plural masculino", "Nominativo singular masculino", "Ablativo plural masculino"],
        correcta: 0,
        explicacion: "En la 2.ª declinación masculina, -os es la desinencia característica del acusativo plural ('a los señores')."
      },
      {
        pregunta: "[2.ª Declinación · Neutros] ¿Qué casos tienen exactamente la misma terminación <strong>-a</strong> en un sustantivo neutro plural como <strong>templa</strong> (de <em>templum, -i</em>)?",
        opciones: ["Nominativo, Vocativo y Acusativo plural", "Genitivo y Dativo plural", "Solo el Nominativo singular"],
        correcta: 0,
        explicacion: "Regla fundamental de los neutros en latín: Nominativo, Vocativo y Acusativo son siempre iguales, y en plural terminan en -a (templa = 'los templos')."
      }
    ],

    decl3: [
      {
        pregunta: "[3.ª Declinación] A partir del enunciado <strong>rex, regis</strong> (rey), ¿cuál es la raíz pura a la que se añaden las desinencias?",
        opciones: ["reg- (quitando -is al genitivo singular)", "rex- (tomando el nominativo)", "regi-"],
        correcta: 0,
        explicacion: "Para obtener la raíz en la 3.ª declinación siempre se quita la terminación -is del genitivo singular (regis → reg-)."
      },
      {
        pregunta: "[3.ª Declinación] Analiza la forma <strong>militibus</strong> (de <em>miles, militis</em>):",
        opciones: ["Dativo o Ablativo plural masculino", "Genitivo singular masculino", "Acusativo plural masculino"],
        correcta: 0,
        explicacion: "En toda la 3.ª declinación, la desinencia -ibus marca el dativo y el ablativo del plural ('para los soldados / con los soldados')."
      },
      {
        pregunta: "[3.ª Declinación · Temas en -i] ¿Cuál es el genitivo plural de un sustantivo parisílabo de tema en -i como <strong>civis, civis</strong> (ciudadano)?",
        opciones: ["civium", "civum", "civibus"],
        correcta: 0,
        explicacion: "Los temas en -i (como civis, civis o urbs, urbis) conservan la vocal -i- ante la desinencia del genitivo plural: civ-i-um ('de los ciudadanos')."
      },
      {
        pregunta: "[3.ª Declinación · Neutros] Analiza <strong>flumina</strong> (de <em>flumen, fluminis</em>, río):",
        opciones: ["Nominativo, Vocativo o Acusativo plural neutro", "Nominativo singular femenino", "Genitivo singular neutro"],
        correcta: 0,
        explicacion: "Flumen es neutro de la 3.ª declinación (raíz flumin-). Su plural recto (Nom/Voc/Ac) termina en -a: flumina ('los ríos')."
      }
    ],

    verbos1: [
      {
        pregunta: "[Presente] Traduce y analiza <strong>sunt</strong> (del verbo irregular <em>sum, esse, fui</em>):",
        opciones: ["3.ª persona del plural del presente de indicativo ('son / están / hay')", "3.ª persona del singular ('es')", "1.ª persona del plural ('somos')"],
        correcta: 0,
        explicacion: "El presente de sum es: sum, es, est, sumus, estis, sunt ('ellos son / están')."
      },
      {
        pregunta: "[Presente] ¿A qué persona corresponde <strong>legitis</strong> (de <em>lego, legere</em>, 3.ª conjugación)?",
        opciones: ["2.ª persona del plural ('vosotros leéis')", "3.ª persona del singular ('él lee')", "2.ª persona del singular ('tú lees')"],
        correcta: 0,
        explicacion: "La desinencia personal activa -tis marca siempre la 2.ª persona del plural ('vosotros')."
      },
      {
        pregunta: "[Pretérito Imperfecto] ¿Qué morfema caracteriza al pretérito imperfecto de indicativo en las 4 conjugaciones (ej. <em>amabant, monebant, legebant</em>)?",
        opciones: ["-ba- entre el tema de presente y las desinencias personales", "-bi- antes de la desinencia", "-v- tras el tema"],
        correcta: 0,
        explicacion: "El sufijo -ba- indica pretérito imperfecto de indicativo ('amaban, aconsejaban, leían')."
      },
      {
        pregunta: "[Pretérito Imperfecto · Sum] Identifica la forma <strong>eramus</strong>:",
        opciones: ["1.ª persona plural del pretérito imperfecto de sum ('éramos / estábamos')", "1.ª persona plural del futuro de sum ('seremos')", "1.ª persona plural del presente"],
        correcta: 0,
        explicacion: "El imperfecto de sum se conjuga: eram, eras, erat, eramus, eratis, erant."
      }
    ],

    verbos2: [
      {
        pregunta: "[Futuro Imperfecto · 1.ª y 2.ª conj.] Analiza <strong>amabunt</strong> (de <em>amo, amare</em>):",
        opciones: ["3.ª persona plural del futuro imperfecto activo ('amarán')", "3.ª persona plural del pretérito imperfecto ('amaban')", "3.ª persona singular del futuro ('amará')"],
        correcta: 0,
        explicacion: "En la 1.ª y 2.ª conjugación, el futuro se forma con -bo, -bis, -bit, -bimus, -bitis, -bunt."
      },
      {
        pregunta: "[Futuro Imperfecto · 3.ª y 4.ª conj.] ¿Cuál es la forma correcta de 3.ª persona singular del futuro de <strong>duco, ducere</strong> (3.ª conj.)?",
        opciones: ["ducet ('conducirá')", "ducebit", "ducit"],
        correcta: 0,
        explicacion: "La 3.ª y 4.ª conjugación no usan -bo/-bi-, sino la vocal -a- en 1.ª sg. (ducam) y -e- en el resto (duces, ducet...)."
      },
      {
        pregunta: "[Pretérito Perfecto] A partir del enunciado <strong>amo, amare, amavi, amatum</strong>, analiza <strong>amaverunt</strong>:",
        opciones: ["3.ª persona plural del pretérito perfecto activo ('amaron / han amado')", "3.ª persona plural del futuro ('amarán')", "3.ª persona singular del perfecto"],
        correcta: 0,
        explicacion: "Sobre el tema de perfecto (amav-) se añade la desinencia específica de 3.ª persona plural del perfecto: -erunt."
      },
      {
        pregunta: "[Pretérito Perfecto · Sum] ¿Qué significa <strong>fuit</strong> en <em>«Roma magna urbs fuit»</em>?",
        opciones: ["Fue / ha sido (3.ª persona singular del pretérito perfecto de sum)", "Será (futuro de sum)", "Era (imperfecto de sum)"],
        correcta: 0,
        explicacion: "El tema de perfecto de sum es fu- (fui, fuisti, fuit, fuimus, fuistis, fuerunt)."
      }
    ],

    sintaxis: [
      {
        pregunta: "[Sintaxis] En <em>«Consul militibus praemia dat»</em>, ¿qué función sintáctica desempeña <strong>militibus</strong>?",
        opciones: ["Complemento Indirecto (Dativo plural)", "Sujeto (Nominativo)", "Complemento Directo (Acusativo)"],
        correcta: 0,
        explicacion: "Militibus está en dativo plural ('a los soldados') y recibe el provecho o daño de la acción de dar (CI)."
      },
      {
        pregunta: "[Sintaxis] En <em>«Romani gladiis pugnabant»</em>, ¿qué valor tiene el ablativo sin preposición <strong>gladiis</strong>?",
        opciones: ["Complemento Circunstancial de Instrumento ('con espadas')", "Sujeto paciente", "Complemento del Nombre"],
        correcta: 0,
        explicacion: "Un sustantivo de cosa en ablativo sin preposición expresa el instrumento o medio con el que se realiza la acción."
      },
      {
        pregunta: "[Evolución Fonética] ¿Qué fenómeno explica el paso del latín <strong>PORTAM > puerta</strong> y <strong>TERRAM > tierra</strong>?",
        opciones: ["Diptongación de las vocales breves tónicas Ŏ (> ue) y Ĕ (> ie)", "Sonorización de consonantes sordas", "Apócope de -m final"],
        correcta: 0,
        explicacion: "Las vocales breves tónicas Ŏ y Ĕ diptongan regularmente en castellano en -ue- y -ie-."
      },
      {
        pregunta: "[Evolución Fonética] ¿Qué fenómeno ocurrió en <strong>LUPUM > lobo</strong> y <strong>VITAM > vida</strong>?",
        opciones: ["Sonorización de las oclusivas sordas intervocálicas (-P- > -b-, -T- > -d-)", "Palatalización de grupos iniciales", "Monoptongación de AU"],
        correcta: 0,
        explicacion: "Las oclusivas sordas latinas P, T, C situadas entre vocales sonorizan en castellano en b, d, g."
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

function iniciarModuloEjercicios(curso, bloqueInicial = 'morfologia') {
  cursoPagina = curso;
  cambiarBloque(bloqueInicial);
}

function cambiarBloque(bloque) {
  bloqueActual = bloque;
  indicePregunta = 0;
  aciertos = 0;

  document.querySelectorAll('.bloque-btn').forEach(btn => {
    btn.classList.remove('activo');
  });
  const btnActivo = document.getElementById('btn-blq-' + bloque);
  if (btnActivo) btnActivo.classList.add('activo');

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

// ==========================================
// 4. FRASES INTERACTIVAS (UN DÍA EN CLASE)
// ==========================================
function mostrarPista(idCaja, textoHtml) {
  const caja = document.getElementById(idCaja);
  if (caja) {
    caja.innerHTML = textoHtml;
    caja.style.display = 'block';
  }
}

// ==========================================
// 5. CONVERSOR DE NOMBRE AL ALFABETO GRIEGO
// ==========================================
function convertirNombreGriego() {
  const input = document.getElementById('input-nombre-griego');
  const salida = document.getElementById('resultado-nombre-griego');
  if (!input || !salida) return;

  let texto = input.value.trim();
  if (!texto) {
    salida.textContent = 'Λαύρα';
    return;
  }

  // Normalizar tildes y aplicar reglas fonéticas básicas al griego clásico
  let res = texto
    .replace(/ch/gi, 'χ')
    .replace(/ph/gi, 'φ')
    .replace(/th/gi, 'θ')
    .replace(/ps/gi, 'ψ')
    .replace(/qu/gi, 'κ')
    .replace(/ll/gi, 'λ')
    .replace(/rr/gi, 'ρρ')
    .replace(/ñ/gi, 'νι');

  const mapa = {
    'A': 'Α', 'Á': 'Ά', 'B': 'Β', 'C': 'Κ', 'D': 'Δ', 'E': 'Ε', 'É': 'Έ',
    'F': 'Φ', 'G': 'Γ', 'H': 'Η', 'I': 'Ι', 'Í': 'Ί', 'J': 'Χ', 'K': 'Κ',
    'L': 'Λ', 'M': 'Μ', 'N': 'Ν', 'O': 'Ο', 'Ó': 'Ό', 'P': 'Π', 'Q': 'Κ',
    'R': 'Ρ', 'S': 'Σ', 'T': 'Τ', 'U': 'Υ', 'Ú': 'Ύ', 'Ü': 'Υ', 'V': 'Β',
    'W': 'Ω', 'X': 'Ξ', 'Y': 'Υ', 'Z': 'Ζ',
    'a': 'α', 'á': 'ά', 'b': 'β', 'c': 'κ', 'd': 'δ', 'e': 'ε', 'é': 'έ',
    'f': 'φ', 'g': 'γ', 'h': 'η', 'i': 'ι', 'í': 'ί', 'j': 'χ', 'k': 'κ',
    'l': 'λ', 'm': 'μ', 'n': 'ν', 'o': 'ο', 'ó': 'ό', 'p': 'π', 'q': 'κ',
    'r': 'ρ', 's': 'σ', 't': 'τ', 'u': 'υ', 'ú': 'ύ', 'ü': 'υ', 'v': 'β',
    'w': 'ω', 'x': 'ξ', 'y': 'υ', 'z': 'ζ'
  };

  let griego = '';
  for (let i = 0; i < res.length; i++) {
    const ch = res[i];
    let letra = mapa[ch] || ch;
    // Sigma final de palabra (ς)
    if (letra === 'σ' && (i === res.length - 1 || res[i + 1] === ' ')) {
      letra = 'ς';
    }
    griego += letra;
  }
  salida.textContent = griego;
}

// ==========================================
// 6. CALCULADORA DE NOTA DE ADMISIÓN PAU
// ==========================================
function calcularNotaPAU() {
  const bach = parseFloat(document.getElementById('nota-bach')?.value) || 0;
  const fase = parseFloat(document.getElementById('nota-fase-acceso')?.value) || 0;
  const latin = parseFloat(document.getElementById('nota-latin')?.value) || 0;
  const griego = parseFloat(document.getElementById('nota-griego')?.value) || 0;

  const acceso = (bach * 0.6) + (fase * 0.4);
  const extraLatin = latin >= 5 ? latin * 0.2 : 0;
  const extraGriego = griego >= 5 ? griego * 0.2 : 0;
  const totalExtra = extraLatin + extraGriego;
  const admision = Math.min(14, acceso + totalExtra);

  const elAcceso = document.getElementById('res-nota-acceso');
  const elExtra = document.getElementById('res-puntos-extra');
  const elAdmision = document.getElementById('res-nota-admision');

  if (elAcceso) elAcceso.textContent = acceso.toFixed(2).replace('.', ',');
  if (elExtra) elExtra.textContent = '+ ' + totalExtra.toFixed(2).replace('.', ',');
  if (elAdmision) elAdmision.textContent = admision.toFixed(2).replace('.', ',');
 
}


// ==========================================
// 6. CALCULADORA DE NOTA DE ADMISIÓN PAU POR GRADO
// ==========================================
function calcularNotaPAU() {
  const selectorGrado = document.getElementById('grado-universitario');
  let pondLatin = 0.2;
  let pondGriego = 0.2;

  if (selectorGrado && selectorGrado.value.includes('|')) {
    const partes = selectorGrado.value.split('|');
    pondLatin = parseFloat(partes[0]) || 0;
    pondGriego = parseFloat(partes[1]) || 0;
  }

  // Actualizar etiquetas y aviso informativo según la carrera elegida
  const labelLatin = document.getElementById('label-nota-latin');
  const labelGriego = document.getElementById('label-nota-griego');
  const infoGrado = document.getElementById('info-ponderacion-grado');

  const textoPondL = pondLatin.toFixed(1).replace('.', ',');
  const textoPondG = pondGriego.toFixed(1).replace('.', ',');

  if (labelLatin) labelLatin.textContent = `Nota Latín II (× ${textoPondL}):`;
  if (labelGriego) labelGriego.textContent = `Nota Griego II (× ${textoPondG}):`;
  if (infoGrado) {
    infoGrado.innerHTML = `En este grado: <strong>Latín II pondera × ${textoPondL}</strong> y <strong>Griego II pondera × ${textoPondG}</strong>.`;
  }

  // Calcular notas
  const bach = parseFloat(document.getElementById('nota-bach')?.value) || 0;
  const fase = parseFloat(document.getElementById('nota-fase-acceso')?.value) || 0;
  const latin = parseFloat(document.getElementById('nota-latin')?.value) || 0;
  const griego = parseFloat(document.getElementById('nota-griego')?.value) || 0;

  const acceso = (bach * 0.6) + (fase * 0.4);
  const extraLatin = latin >= 5 ? latin * pondLatin : 0;
  const extraGriego = griego >= 5 ? griego * pondGriego : 0;
  const totalExtra = extraLatin + extraGriego;
  const admision = Math.min(14, acceso + totalExtra);

  const elAcceso = document.getElementById('res-nota-acceso');
  const elExtra = document.getElementById('res-puntos-extra');
  const elAdmision = document.getElementById('res-nota-admision');

  if (elAcceso) elAcceso.textContent = acceso.toFixed(2).replace('.', ',');
  if (elExtra) elExtra.textContent = '+ ' + totalExtra.toFixed(2).replace('.', ',');
  if (elAdmision) elAdmision.textContent = admision.toFixed(2).replace('.', ',');
}
