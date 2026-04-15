/**
 * =============================================================================
 * EJERCICIOS — Acá SÍ tenés que escribir (guía paso a paso)
 * =============================================================================
 *
 * ANTES DE EMPEZAR (repetí esto cada vez que cambies algo):
 *   ① Guardá el archivo: Cmd+S (Mac).
 *   ② Volvé al navegador donde tenés abierto ejercicios.html.
 *   ③ Recargá la página: F5, o Cmd+R
 *
 * MAPA RÁPIDO — qué tenés que tocar vos:
 *   • Ej. 1 → una sola línea: MI_NOMBRE = '...'
 *   • Ej. 2 → una sola línea adentro de triple(...): return ...
 *   • Ej. 3 → una sola línea adentro del click: salida.textContent = ...
 *   • Ej. 4 → array OPCIONES_EJ4: emoji, texto del menú y una actividad propia (value+label+emoji)
 *   • Ej. 5 → una sola línea en reservarTurno: turnos.push(...)
 *   • Ej. 6 → cambiar return [] por el filter en turnosDelDia(...)
 *
 * El resto del archivo ya está hecho para que veas cómo encaja todo; leelo con calma.
 * La demo index.html + script.js es solo para mirar, sin tarea.
 * =============================================================================
 */

// ##############################################################################
// ## EJERCICIO 1 — VARIABLE (guardar tu nombre en el código)                ##
// ##############################################################################
//
// QUÉ PIDE LA PÁGINA:
//   En la web hay un botón "Mostrar mi nombre". Cuando lo tocás, tiene que
//   aparecer una frase que use TU nombre, que viene de esta variable.
//
// QUÉ TENÉS QUE HACER VOS:
//   En la línea de abajo, entre las comillas '', escribí tu nombre.
//   • Las comillas son importantes: son texto (string) en JavaScript.
//   • Ejemplo si te llamás Ana:  const MI_NOMBRE = 'Ana';
//   • También podés usar comillas dobles: const MI_NOMBRE = "Ana";
//
// CÓMO SABER SI SALIÓ BIEN:
//   Guardá, recargá la página, tocá el botón → debería decir "Hola, me llamo Ana."
//
// SI NO FUNCIONA:
//   • ¿Guardaste el archivo? ¿Recargaste el navegador?
//   • ¿Las comillas están cerradas?  'Ana'  no  'Ana
//
// ##############################################################################
const MI_NOMBRE = 'Malena';

// --- Función anónima al hacer clic en "Mostrar mi nombre" (no hace falta modificarla) ---
document.getElementById('ej1-btn').addEventListener('click', function () {
  const salida = document.getElementById('ej1-out'); // caja de resultado del ejercicio 1

  // Si MI_NOMBRE quedó vacío, avisamos y no seguimos
  if (!MI_NOMBRE || MI_NOMBRE.trim() === '') {
    salida.textContent =
      'Todavía falta: abrí ejercicios.js y completá MI_NOMBRE con tu nombre entre comillas.';
    return; // "cortá acá, no sigas leyendo líneas de abajo en esta función"
  }

  // Unimos textos con el signo +s
  salida.textContent = 'Hola, me llamo ' + MI_NOMBRE + '.';
});

// ##############################################################################
// ## EJERCICIO 2 — FUNCIÓN triple (devolver un número con return)           ##
// ##############################################################################
//
// QUÉ PIDE LA PÁGINA:
//   Vos escribís un número y tocás "Calcular triple". El programa llama a
//   triple(n) y tiene que obtener el número multiplicado por 3.
//
// QUÉ TENÉS QUE HACER VOS:
//   Adentro de las llaves { } de function triple(numero), escribí UNA línea:
//       return numero * 3;
//   La palabra return significa: "el resultado de esta función es este valor".
//
// EJEMPLO MENTAL:
//   Si numero es 4, la función tiene que devolver 12.
//   Si numero es 10, tiene que devolver 30.
//
// CÓMO SABER SI SALIÓ BIEN:
//   Poné 4 en el campo, tocá el botón → "El triple de 4 es 12."
//
// SI DICE QUE FALTA EL return:
//   Olvidaste escribir return, o está afuera de las llaves de triple.
//
// ##############################################################################
// FUNCIÓN: triple(numero)
// Qué hace: recibe un número y debe DEVOLVER ese número multiplicado por 3.
// La alumna completa el return adentro de las llaves.
// ##############################################################################
function triple(numero) {return numero * 3;
  // ▼▼▼ COMPLETÁ ACÁ ABAJO (una línea): return numero * 3;
}

// --- Función al clic en "Calcular triple": lee el input, llama triple(n) y muestra el texto ---
document.getElementById('ej2-btn').addEventListener('click', function () {
  const salida = document.getElementById('ej2-out');
  const n = Number(document.getElementById('ej2-num').value); // texto del input → número

  if (Number.isNaN(n)) {
    salida.textContent = 'Poné un número válido en el campo.';
    return;
  }

  const resultado = triple(n); // acá JavaScript entra a tu función triple y trae el return

  if (resultado === undefined) {
    // Si no hay return, triple devuelve "undefined" → te avisamos
    salida.textContent =
      'Falta el return dentro de function triple en ejercicios.js (mirá el COMPLETÁ del ejercicio 2).';
    return;
  }

  salida.textContent = 'El triple de ' + n + ' es ' + resultado + '.';
});

// ##############################################################################
// ## EJERCICIO 3 — Mostrar en pantalla lo que escribió la persona (textContent) ##
// ##############################################################################
//
// QUÉ PIDE LA PÁGINA:
//   Escribís texto en el input, tocás el botón, y en la caja de abajo tiene
//   que aparecer exactamente:  Escribiste: y lo que escribiste.
//
// QUÉ YA HACE EL CÓDIGO POR VOS:
//   La variable palabra ya tiene lo del input (sin espacios al inicio/fin).
//
// QUÉ TENÉS QUE HACER VOS:
//   Justo debajo del comentario "COMPLETÁ", una sola línea:
//       salida.textContent = 'Escribiste: ' + palabra;
//   Ojo: respetá mayúsculas en 'Escribiste: ' porque el programa comprueba
//   que el texto empiece con "Escribiste: " (con espacio después de los dos puntos).
//
// CÓMO SABER SI SALIÓ BIEN:
//   Escribí "hola", botón → "Escribiste: hola"
//
// ##############################################################################
// --- Función al clic del ej. 3: lee el texto, la alumna completa textContent, validamos el prefijo ---
document.getElementById('ej3-btn').addEventListener('click', function () {
  const salida = document.getElementById('ej3-out');
  const palabra = document.getElementById('ej3-palabra').value.trim(); // lo escrito en el campo

  if (palabra === '') {
    salida.textContent = 'Escribí algo en el campo de arriba antes de tocar el botón.';
    return;
  }

  // ▼▼▼ COMPLETÁ ACÁ ABAJO (una línea):
  // salida.textContent = 'Escribiste: ' + palabra;
salida.textContent = 'Escribiste: ' + palabra;
  // Si no completaste bien la línea de arriba, te dejamos un mensaje de ayuda:
  if (!salida.textContent.startsWith('Escribiste: ')) {
    salida.textContent =
      'Falta la línea del COMPLETÁ en ejercicios.js (ejercicio 3): salida.textContent = \'Escribiste: \' + palabra;';
  }
});

// =============================================================================
// FUNCIÓN AUXILIAR: escapeHtml(text) — no la tenés que completar
// Qué hace: recibe un string y devuelve el mismo texto listo para pegar en
// innerHTML sin que caracteres como < o > rompan el HTML o sean peligrosos.
// =============================================================================
function escapeHtml(text) {
  const div = document.createElement('div'); // nodo temporal solo en memoria
  div.textContent = text; // asignar como texto plano: el navegador escapa automáticamente
  return div.innerHTML; // leemos la versión ya escapada (&lt;, &amp;, etc.)
}

// ##############################################################################
// ## EJERCICIO 4 — Configurar actividades (value, label, emoji) + menú dinámico ##
// ##############################################################################
//
// QUÉ PIDE LA PÁGINA:
//   El desplegable "Actividad" se arma SOLO con JavaScript leyendo tu array
//   OPCIONES_EJ4. Al elegir una fila y tocar "Mostrar icono", se ve el emoji
//   grande y el nombre de la actividad que configuraste.
//
// QUÉ ES CADA CAMPO EN CADA OBJETO { value, label, emoji }:
//   • value  → "identificador" interno, sin espacios, en minúsculas (ej: 'musica').
//             Es lo que guarda el <select> cuando elegís una opción.
//   • label  → texto que VE la persona en el menú (ej: 'Música' o 'Música clásica').
//   • emoji  → el icono que se muestra al hacer clic (un solo emoji o varios).
//
// QUÉ TENÉS QUE HACER VOS (tres cosas):
//   ① Completá el emoji de 'estudio' y el de 'cocina' (ahora están vacíos '').
//   ② Opcional pero recomendado: cambiá el label de alguna fila (ej. 'Estudio' → 'Leer y estudiar').
//   ③ OBLIGATORIO: la ÚLTIMA fila del array está vacía a propósito. Inventá una
//      actividad tuya y completá las TRES propiedades (value, label, emoji).
//      Ejemplo: { value: 'viajes', label: 'Viajes', emoji: '✈️' }
//
// REGLAS PARA value (para que no se rompa el menú):
//   • Sin espacios. Sin tildes si podés (mejor 'musica' que 'música').
//   • No repitas el mismo value en dos filas distintas.
//
// CÓMO SABER SI SALIÓ BIEN:
//   Guardá y recargá → en el menú deberían aparecer tus textos (labels).
//   Si tocás "Mostrar icono" sin haber terminado la config, te sale un mensaje guía.
//   Si está todo bien, ves emoji + nombre de la actividad debajo.
//
// CÓMO FUNCIONA LO QUE YA ESTÁ ESCRITO (solo lectura):
//   armarSelectEj4() recorre OPCIONES_EJ4 y crea <option> por cada fila que tenga
//   value y label. Por eso si dejás value vacío en la última fila, no aparece hasta
//   que la completes.
//
// ##############################################################################

const OPCIONES_EJ4 = [
  { value: 'musica', label: 'Música', emoji: '🎵' },
  { value: 'deporte', label: 'Deporte', emoji: '⚽' },
  {
    value: 'estudio',
    label: 'Estudio', // podés cambiar este texto (lo que se ve en el menú)
    emoji: '📚', // ▼ COMPLETÁ: por ejemplo '📚'
  },
  {
    value: 'cocina',
    label: 'Cocina', // podés personalizar el label
    emoji: '🍳', // ▼ COMPLETÁ: por ejemplo '🍳'
  },
  // ▼▼▼ COMPLETÁ esta fila entera (value, label y emoji) con una actividad inventada por vos:
  { value: 'ejercicio', label: 'ejercicio', emoji: '🏋️‍♀️' },
];

/**
 * FUNCIÓN: armarSelectEj4()
 * Qué hace: vacía el <select id="ej4-actividad"> y lo llena de nuevo recorriendo
 * el array OPCIONES_EJ4. Por cada fila con value y label válidos, crea un <option>.
 * No hace falta que la alumna modifique esta función.
 */
function armarSelectEj4() {
  const sel = document.getElementById('ej4-actividad'); // el desplegable del HTML
  if (!sel) return; // si no existe el elemento, salimos sin error
  sel.innerHTML = ''; // borramos opciones viejas por si recargaron el script

  for (let i = 0; i < OPCIONES_EJ4.length; i++) {
    const op = OPCIONES_EJ4[i]; // una fila: { value, label, emoji }
    if (!op.value || String(op.value).trim() === '') continue; // sin value → no mostramos fila
    if (!op.label || String(op.label).trim() === '') continue; // sin label → no mostramos fila

    const opt = document.createElement('option'); // una opción del menú
    opt.value = op.value; // lo que queda guardado al elegir (identificador)
    opt.textContent = op.label; // lo que lee la persona en pantalla
    sel.appendChild(opt); // la agregamos al final del <select>
  }
}

/**
 * FUNCIÓN: ej4MensajeSiFaltaConfig()
 * Qué hace: revisa si OPCIONES_EJ4 está bien configurada.
 * Devuelve un string con el mensaje de error, o '' (vacío) si todo está OK.
 */
function ej4MensajeSiFaltaConfig() {
  const valoresBase = ['musica', 'deporte', 'estudio', 'cocina']; // las 4 actividades “fijas”

  // Paso 1: las cuatro base tienen que tener emoji (estudio y cocina los completa la alumna)
  for (let i = 0; i < OPCIONES_EJ4.length; i++) {
    const o = OPCIONES_EJ4[i];
    if (valoresBase.indexOf(o.value) !== -1) {
      if (!o.emoji || String(o.emoji).trim() === '') {
        return 'Completá el emoji de la actividad con value "' + o.value + '" en OPCIONES_EJ4.';
      }
    }
  }

  // Paso 2: tiene que existir al menos una actividad “propia” (value distinto de las 4 de arriba)
  let actividadesPropias = 0;
  for (let j = 0; j < OPCIONES_EJ4.length; j++) {
    const o = OPCIONES_EJ4[j];
    if (!o.value || String(o.value).trim() === '') continue;
    if (valoresBase.indexOf(o.value) === -1) {
      if (o.label && String(o.label).trim() !== '' && o.emoji && String(o.emoji).trim() !== '') {
        actividadesPropias += 1; // contamos filas extra bien completas
      }
    }
  }
  if (actividadesPropias < 1) {
    return (
      'Agregá al menos UNA actividad que no sea musica/deporte/estudio/cocina: en la última fila ' +
      'de OPCIONES_EJ4 completá value (ej. viajes), label (texto del menú) y emoji.'
    );
  }
  return ''; // sin mensaje = configuración válida
}

// Al hacer clic en "Mostrar icono": validamos la config, buscamos la fila elegida y pintamos emoji + título
document.getElementById('ej4-btn').addEventListener('click', function () {
  const salida = document.getElementById('ej4-out'); // caja grande donde se ve el resultado

  // Primero: ¿la alumna completó bien OPCIONES_EJ4? Si no, mostramos ayuda y cortamos
  const aviso = ej4MensajeSiFaltaConfig();
  if (aviso !== '') {
    salida.innerHTML = '<span class="placeholder">' + escapeHtml(aviso) + '</span>';
    return;
  }

  // Leemos qué opción eligió en el <select> (el "value" de la opción marcada)
  const valor = document.getElementById('ej4-actividad').value;

  // Si por algún motivo el menú no tiene opciones (todo mal configurado), avisamos
  if (!valor || String(valor).trim() === '') {
    salida.innerHTML =
      '<span class="placeholder">El menú está vacío: cada fila de OPCIONES_EJ4 necesita value y label para aparecer. Guardá y recargá.</span>';
    return;
  }

  // Buscamos en el array la fila cuyo .value coincide con lo elegido en el desplegable
  let emoji = '';
  let etiqueta = '';
  for (let k = 0; k < OPCIONES_EJ4.length; k++) {
    if (OPCIONES_EJ4[k].value === valor) {
      emoji = OPCIONES_EJ4[k].emoji; // icono a mostrar
      etiqueta = OPCIONES_EJ4[k].label; // texto debajo del icono
      break; // ya encontramos: no hace falta seguir el for
    }
  }

  // Por si la fila no tuviera emoji (no debería pasar si pasó ej4MensajeSiFaltaConfig)
  if (!emoji || String(emoji).trim() === '') {
    salida.innerHTML =
      '<span class="placeholder">Esa opción no tiene emoji en OPCIONES_EJ4. Revisá la fila con value "' +
      escapeHtml(valor) +
      '".</span>';
    return;
  }

  // Armamos el HTML final: emoji grande + leyenda (todo escapado por seguridad)
  salida.innerHTML =
    '<span class="icon-emoji">' +
    escapeHtml(emoji) +
    '</span><span class="icon-caption">' +
    escapeHtml(etiqueta) +
    '</span>';
});

// Primera carga: llenar el <select> del ej. 4 según OPCIONES_EJ4 (después de definir el array)
armarSelectEj4();

// ##############################################################################
// ## EJERCICIOS 5 y 6 — Turnos (lista) + calendario                          ##
// ##############################################################################
//
// IDEA GENERAL (leelo una vez):
//   • turnos es un ARRAY (lista) de turnos. Cada turno es un OBJETO con tres
//     datos: nombre, fecha, hora.
//   • Ejemplo de un turno en la lista:
//       { nombre: 'Lucía', fecha: '2026-04-10', hora: '15:30' }
//   • La fecha en el input type="date" ya viene como 'YYYY-MM-DD' (año-mes-día).
//   • Ejercicio 5: cuando reservás, tenés que AGREGAR un turno a la lista (push).
//   • Ejercicio 6: turnosDelDia(fecha) tiene que DEVOLVER solo los turnos de ese día.
//   • El calendario que ya programamos usa turnosDelDia para pintar los días.
//
// NO TOQUÉS (solo lectura):
//   toFechaISO, pintarCalendarioCompleto, mostrarDetalleDia, etc. están para
//   que veas cómo se conecta todo; el único lugar que completás en esta parte
//   es turnosDelDia y la línea push en reservarTurno.
//
// ##############################################################################

// Lista global: empieza vacía y se va llenando cuando reservás bien
let turnos = [];

/**
 * FUNCIÓN: toFechaISO(anio, mesIndex0, dia)
 * Qué hace: arma un string de fecha como '2026-04-07' para comparar con turno.fecha.
 * mesIndex0 va de 0 (enero) a 11 (diciembre), igual que en JavaScript Date.
 */
function toFechaISO(anio, mesIndex0, dia) {
  const m = String(mesIndex0 + 1).padStart(2, '0'); // mes 1..12 con dos dígitos
  const d = String(dia).padStart(2, '0'); // día 01..31 con dos dígitos
  return anio + '-' + m + '-' + d; // formato igual al input type="date"
}

// ##############################################################################
// ## EJERCICIO 6 — turnosDelDia (filter: quedarse solo con los de un día)    ##
// ##############################################################################
//
// QUÉ TIENE QUE HACER ESTA FUNCIÓN:
//   Entra: fechaISO, un string tipo '2026-04-07'.
//   Sale: un ARRAY con todos los elementos de turnos cuyo t.fecha sea igual.
//
// MINI-RECORDATORIO filter:
//   turnos.filter(function (t) { return ... ; })
//   Recorre turnos uno por uno (cada uno es t). Si return es true, ese t entra
//   en el array nuevo. Si es false, no.
//
// QUÉ TENÉS QUE HACER VOS:
//   Borrá la línea "return [];" y poné en su lugar:
//       return turnos.filter(function (t) { return t.fecha === fechaISO; });
//   Fijate: fechaISO es el parámetro de la función (el día que estamos mirando).
//          t.fecha es la fecha guardada en cada turno.
//
// CÓMO SABER SI SALIÓ BIEN:
//   Primero completá el ejercicio 5 (push). Reservá un turno para HOY.
//   En el calendario, el día de hoy debería marcarse con "1 turno".
//   Si tocás ese día, abajo se listan nombre y hora.
//
// SI EL CALENDARIO NO MARCA NADA:
//   • ¿Hiciste el push del ejercicio 5?
//   • ¿El filter compara t.fecha === fechaISO exactamente igual?
//
// ##############################################################################
/**
 * FUNCIÓN: turnosDelDia(fechaISO)
 * Qué debe hacer: devolver un array solo con los turnos cuya propiedad .fecha
 * coincide con fechaISO (ej. '2026-04-07'). La alumna usa filter.
 */
function turnosDelDia(fechaISO) {
  // ▼▼▼ COMPLETÁ: reemplazá la siguiente línea por el return con filter (ver arriba)
 return turnos.filter(function (t) { return t.fecha === fechaISO; });
}

/**
 * FUNCIÓN: cantidadTurnosEnDia(fechaISO)
 * Qué hace: pide la lista del día a turnosDelDia y devuelve cuántos hay (o 0 si falló).
 */
function cantidadTurnosEnDia(fechaISO) {
  const lista = turnosDelDia(fechaISO);
  return Array.isArray(lista) ? lista.length : 0;
}

// ##############################################################################
// ## EJERCICIO 5 — reservarTurno (agregar un turno a la lista con push)      ##
// ##############################################################################
//
// QUÉ YA HACE ESTA FUNCIÓN:
//   Lee nombre, fecha y hora de los inputs. Si falta nombre o fecha, avisa.
//
// QUÉ TENÉS QUE HACER VOS:
//   Antes de sincronizarListaYCalendario(), agregá UNA línea:
//       turnos.push({ nombre: nombre, fecha: fecha, hora: hora });
//
// QUÉ ES push:
//   "Mete al final del array turnos un elemento nuevo."
//   El elemento es un objeto { } con tres propiedades que ya leímos del formulario.
//
// CÓMO SABER SI SALIÓ BIEN:
//   Completá nombre, elegí fecha y hora, tocá "Reservar turno".
//   Abajo en la lista debería aparecer una línea nueva.
//   Si además completaste turnosDelDia, el calendario marca ese día.
//
// ##############################################################################
/**
 * FUNCIÓN: reservarTurno()
 * Qué hace: lee nombre, fecha y hora del formulario; si falta algo, avisa.
 * La alumna agrega turnos.push(...) para guardar en el array global turnos.
 * Al final llama sincronizarListaYCalendario para refrescar lista y calendario.
 */
function reservarTurno() {
  const nombre = document.getElementById('turno-nombre').value.trim();
  const fecha = document.getElementById('turno-fecha').value; // formato 'YYYY-MM-DD'
  const hora = document.getElementById('turno-hora').value;

  if (!nombre || !fecha) {
    window.alert('Completá al menos nombre y día del turno.');
    return;
  }

  // ▼▼▼ COMPLETÁ ACÁ ABAJO (una línea):
  // turnos.push({ nombre: nombre, fecha: fecha, hora: hora });
turnos.push({ nombre: nombre, fecha: fecha, hora: hora });
  sincronizarListaYCalendario(); // actualiza la lista HTML y los días del calendario
}

/**
 * FUNCIÓN: pintarListaTurnos()
 * Qué hace: vacía el <ul id="lista-turnos"> y crea un <li> por cada turno en el array.
 */
function pintarListaTurnos() {
  const ul = document.getElementById('lista-turnos');
  ul.innerHTML = ''; // borra ítems viejos
  turnos.forEach(function (t) {
    const li = document.createElement('li');
    li.textContent = t.nombre + ' — ' + t.fecha + ' a las ' + t.hora;
    ul.appendChild(li);
  });
}

// Nombres de meses en español (índice 0 = enero)
const NOMBRE_MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

// Mes y año que muestra el calendario (las flechas los cambian)
let calAnio = new Date().getFullYear();
let calMes = new Date().getMonth();

/**
 * FUNCIÓN: pintarCalendarioCompleto()
 * Qué hace: dibuja el mes calAnio/calMes en #cal-grid: título, casilleros vacíos
 * al inicio (hasta alinear el día 1), un botón por cada día, marca "hoy" y
 * cantidad de turnos por día usando cantidadTurnosEnDia.
 */
function pintarCalendarioCompleto() {
  const grid = document.getElementById('cal-grid'); // rejilla 7 columnas
  const titulo = document.getElementById('cal-titulo'); // "abril 2026", etc.
  grid.innerHTML = '';
  titulo.textContent = NOMBRE_MESES[calMes] + ' ' + calAnio;

  const primerDiaSemana = new Date(calAnio, calMes, 1).getDay(); // 0 = domingo … 6 = sábado
  const diasEnMes = new Date(calAnio, calMes + 1, 0).getDate(); // cuántos días tiene el mes
  const hoy = new Date();
  const hoyISO = toFechaISO(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());

  // Casilleros invisibles/deshabilitados antes del día 1 para alinear columnas
  let i;
  for (i = 0; i < primerDiaSemana; i++) {
    const vacio = document.createElement('button');
    vacio.type = 'button';
    vacio.className = 'cal-dia';
    vacio.disabled = true;
    vacio.setAttribute('aria-hidden', 'true');
    grid.appendChild(vacio);
  }

  // Un botón por cada día del mes: número, estilo "hoy", badge si hay turnos, clic → detalle
  for (let dia = 1; dia <= diasEnMes; dia++) {
    const fechaISO = toFechaISO(calAnio, calMes, dia);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cal-dia';

    const num = document.createElement('span');
    num.className = 'cal-dia-num';
    num.textContent = String(dia);
    btn.appendChild(num);

    if (fechaISO === hoyISO) {
      btn.classList.add('cal-dia--hoy');
    }

    const cant = cantidadTurnosEnDia(fechaISO); // usa tu turnosDelDia
    if (cant > 0) {
      btn.classList.add('cal-dia--con-turno');
      const badge = document.createElement('span');
      badge.className = 'cal-dia-badge';
      badge.textContent = cant + (cant === 1 ? ' turno' : ' turnos');
      btn.appendChild(badge);
    }

    btn.addEventListener('click', function () {
      mostrarDetalleDia(fechaISO);
    });

    grid.appendChild(btn);
  }
}

/**
 * FUNCIÓN: mostrarDetalleDia(fechaISO)
 * Qué hace: escribe en #cal-detalle la lista de turnos de ese día, o un mensaje si no hay.
 */
function mostrarDetalleDia(fechaISO) {
  const el = document.getElementById('cal-detalle');
  const lista = turnosDelDia(fechaISO);
  const arr = Array.isArray(lista) ? lista : [];

  if (arr.length === 0) {
    el.innerHTML =
      '<span class="placeholder">No hay turnos el ' +
      escapeHtml(fechaISO) +
      '. Reservá uno en el ejercicio 5 o revisá turnosDelDia en el código.</span>';
    return;
  }

  let html = '<strong>' + escapeHtml(fechaISO) + '</strong><br>';
  arr.forEach(function (t) {
    html +=
      '• ' + escapeHtml(t.nombre) + ' a las ' + escapeHtml(t.hora) + '<br>';
  });
  el.innerHTML = html;
}

/**
 * FUNCIÓN: sincronizarListaYCalendario()
 * Qué hace: vuelve a pintar la lista de turnos y el calendario (después de un push nuevo).
 */
function sincronizarListaYCalendario() {
  pintarListaTurnos();
  pintarCalendarioCompleto();
}

document.getElementById('btn-reservar-turno').addEventListener('click', reservarTurno);

// Flecha mes anterior: baja un mes (y el año si pasamos de enero a diciembre)
document.getElementById('cal-prev').addEventListener('click', function () {
  calMes -= 1;
  if (calMes < 0) {
    calMes = 11;
    calAnio -= 1;
  }
  pintarCalendarioCompleto();
});

// Flecha mes siguiente: sube un mes (y el año si pasamos de diciembre a enero)
document.getElementById('cal-next').addEventListener('click', function () {
  calMes += 1;
  if (calMes > 11) {
    calMes = 0;
    calAnio += 1;
  }
  pintarCalendarioCompleto();
});

/**
 * FUNCIÓN auto-ejecutada: inicializarFechaTurnoYCalendario()
 * Qué hace al cargar la página: si el input de fecha del turno está vacío, pone la fecha de hoy;
 * luego dibuja el calendario del mes visible por primera vez.
 */
(function inicializarFechaTurnoYCalendario() {
  const tf = document.getElementById('turno-fecha');
  if (tf && !tf.value) {
    const h = new Date();
    tf.value = toFechaISO(h.getFullYear(), h.getMonth(), h.getDate());
  }
  pintarCalendarioCompleto();
})();
