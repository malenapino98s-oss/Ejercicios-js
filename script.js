/**
 * =============================================================================
 * DEMO EXPLICADA — JavaScript en el navegador (front)
 * =============================================================================
 * IMPORTANTE (MALENA):
 *   Este archivo NO es la tarea. Está completo a propósito: solo miralo y leé los
 *   comentarios para entender cómo se manejan variables, funciones y la página.
 *   Para practicar escribiendo código, usá la otra página: ejercicios.html + ejercicios.js
 *
 * Idea general:
 *   1) El HTML tiene botones e inputs (cajas de texto).
 *   2) Este archivo se carga al final del HTML, así el navegador ya creó la página.
 *   3) JavaScript "escucha" clics en los botones y, cuando pasa algo, lee valores,
 *      los guarda en variables y escribe texto en la pantalla (en el "DOM").
 *
 * DOM = la representación en memoria de la página (títulos, divs, botones, etc.).
 * =============================================================================
 */

// -----------------------------------------------------------------------------
// FUNCIÓN AUXILIAR: escapeHtml
// -----------------------------------------------------------------------------
// ¿Para qué sirve?
//   Cuando mostramos en pantalla lo que escribió el usuario, si alguien pone
//   caracteres raros o etiquetas HTML, podría romper la página o ser inseguro.
//   Esta función convierte el texto "peligroso" en texto seguro para insertar.
//
// ¿Cómo funciona?
//   Creamos un <div> invisible en memoria, le asignamos el texto como TEXTO
//   (no como HTML) con textContent, y leemos innerHTML: el navegador ya
//   "escapó" los símbolos especiales por nosotros.
// -----------------------------------------------------------------------------
function escapeHtml(text) {
  // createElement crea un nodo HTML en memoria (todavía no lo ves en pantalla).
  const div = document.createElement('div');
  // textContent pone el string como texto plano (no interpreta <tags>).
  div.textContent = text;
  // innerHTML devuelve ese mismo texto pero con entidades seguras (&lt;, etc.).
  return div.innerHTML;
}

// -----------------------------------------------------------------------------
// FUNCIÓN AUXILIAR: setOutput
// -----------------------------------------------------------------------------
// Parámetros:
//   elementId     → el id del <div> donde queremos mostrar algo (ej: "out-variables")
//   html          → el texto que vamos a poner adentro (puede incluir <br>, <strong>, etc.)
//   isPlaceholder → si es true, usamos el estilo gris de "placeholder" del CSS
//
// getElementById busca UN elemento en el HTML que tenga ese id="...".
// innerHTML reemplaza TODO el contenido interno de ese elemento por un string HTML.
// -----------------------------------------------------------------------------
function setOutput(elementId, html, isPlaceholder) {
  // Buscamos el contenedor en la página. Si no existe, no hacemos nada (evita errores).
  const el = document.getElementById(elementId);
  if (!el) return;

  if (isPlaceholder) {
    // Mensaje suave: lo envolvemos en <span class="placeholder"> del CSS.
    el.innerHTML = '<span class="placeholder">' + html + '</span>';
  } else {
    // Mensaje "real": pegamos el HTML que armamos (con <code>, <strong>, <br>, etc.).
    el.innerHTML = html;
  }
}

// =============================================================================
// DEMO 1 — VARIABLES (leer inputs y mostrar en pantalla)
// =============================================================================
// addEventListener: "cuando pase X, ejecutá esta función".
//   - 'click' = cuando el usuario hace clic en el botón.
//   - La función que pasamos se llama "callback" o "manejador del evento".
//
// document.getElementById('btn-variables') → el botón del HTML con id="btn-variables"
// =============================================================================
document.getElementById('btn-variables').addEventListener('click', function () {
  // PASO 1: Leer lo que escribieron en los campos del formulario.
  // .value = el texto actual dentro del <input>.
  // .trim() = saca espacios al principio y al final (ej: "  Ana  " → "Ana").
  const nombre = document.getElementById('nombre').value.trim();
  const edad = document.getElementById('edad').value.trim();

  // PASO 2: Validación simple (si falta algo, avisamos y cortamos acá).
  // !nombre → "si nombre está vacío" (string vacío es "falsy" en JavaScript).
  // edad === '' → comparación estricta: ¿el string de edad es vacío?
  // return → sale de la función del click; no sigue leyendo líneas de abajo.
  if (!nombre || edad === '') {
    setOutput('out-variables', 'Completá nombre y edad para probar.', true);
    return;
  }

  // PASO 3: Copias "seguras" para mostrar en HTML (por si escriben < o >).
  const n = escapeHtml(nombre);
  const e = escapeHtml(edad);

  // PASO 4: Armar un mensaje largo uniendo strings con el operador + .
  // <br> en HTML = salto de línea en la pantalla.
  // Ojo: lo que viene de <input type="number"> o type="text" llega como TEXTO (string).
  const mensaje =
    'Variable <code>nombre</code>: "' +
    n +
    '"<br>' +
    'Variable <code>edad</code>: ' +
    e +
    ' (el valor del input llega como texto)<br>' +
    '<strong>Texto en pantalla:</strong> Hola, ' +
    n +
    '. Tenés ' +
    e +
    ' años.';

  // PASO 5: Mandar ese HTML al div de salida (id="out-variables" en el HTML).
  setOutput('out-variables', mensaje, false);
});

// =============================================================================
// DEMO 2 — FUNCIÓN saludar (agrupar lógica con un nombre)
// =============================================================================
// function nombreFuncion(parametro) { ... }
//   - nombre es el "parámetro": un nombre que usamos DENTRO de la función.
//   - return devuelve un valor hacia afuera: quien llame a saludar(...) recibe ese string.
// =============================================================================
function saludar(nombre) {
  // Concatenamos 'Hola, ' + lo que pasaron + un emoji al final.
  return 'Hola, ' + nombre + ' 👋';
}

// Cuando hacen clic en "Llamar a la función saludar":
document.getElementById('btn-saludar').addEventListener('click', function () {
  // Leemos el input con id="quien".
  const quien = document.getElementById('quien').value.trim();

  if (!quien) {
    setOutput('out-saludar', 'Escribí un nombre o frase en el campo de arriba.', true);
    return;
  }

  // AQUÍ ESTÁ LA MAGIA DE LAS FUNCIONES:
  // Llamamos saludar(quien) → JavaScript entra a la función de arriba,
  // calcula el string y nos lo "devuelve" en la variable texto.
  const texto = saludar(quien);

  // Mostramos en pantalla de forma segura (escapeHtml sobre el resultado).
  const safe = escapeHtml(texto);
  setOutput('out-saludar', 'La función devolvió: <strong>' + safe + '</strong>', false);

  // console.log escribe en la consola del navegador (F12 → pestaña Console).
  // Es útil para el profe o para depurar; la clase puede ver el panel "consola visual" también.
  console.log(texto);
});

// =============================================================================
// DEMO 3 — FUNCIÓN sumar (números: hay que convertir el texto del input)
// =============================================================================
// Los inputs SIEMPRE nos dan strings. Para sumar matemáticamente usamos Number(...).
// =============================================================================
function sumar(a, b) {
  // return puede ser una expresión: devolvemos la suma de a y b.
  return a + b;
}

document.getElementById('btn-sumar').addEventListener('click', function () {
  // Convertimos el .value (string) a número. Si no se puede, da NaN (Not a Number).
  const a = Number(document.getElementById('a').value);
  const b = Number(document.getElementById('b').value);

  // Number.isNaN(x) pregunta: ¿x es "no es un número"?
  // || significa "O": si cualquiera de los dos no es válido, entramos al if.
  if (Number.isNaN(a) || Number.isNaN(b)) {
    setOutput('out-sumar', 'Poné números válidos en ambos campos.', true);
    return;
  }

  // Llamamos a nuestra función sumar con dos números ya convertidos.
  const resultado = sumar(a, b);

  // Mostramos en el div de salida cómo fue la llamada y el resultado en negrita.
  setOutput(
    'out-sumar',
    'sumar(' + a + ', ' + b + ') → <strong>' + resultado + '</strong>',
    false
  );

  console.log('Suma:', resultado);
});

// =============================================================================
// PANEL "CONSOLA VISUAL" — imitar console.log pero en la página
// =============================================================================
// En vez de solo depender de la consola oculta, creamos elementos <p> nuevos
// y los agregamos al final de un contenedor. Así todos ven las líneas.
// -----------------------------------------------------------------------------
function appendLog(label) {
  // Contenedor oscuro del HTML: id="log-panel"
  const panel = document.getElementById('log-panel');
  if (!panel) return;

  // Creamos un párrafo vacío en memoria.
  const line = document.createElement('p');
  line.className = 'log-line';

  // Creamos un elemento <time> para mostrar la hora del clic.
  const time = document.createElement('time');
  time.textContent = new Date().toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  // Armamos la línea: primero la hora, después el texto del mensaje.
  line.appendChild(time);
  // createTextNode crea texto plano (no interpreta HTML dentro de label).
  line.appendChild(document.createTextNode(label));

  // Agregamos la línea al final del panel.
  panel.appendChild(line);

  // scrollTop = cuánto scrolleó el contenedor; scrollHeight = alto total del contenido.
  // Esto hace que el panel baje solo para mostrar la última línea agregada.
  panel.scrollTop = panel.scrollHeight;
}

// Botón que simula console.log("¡Hola!")
document.getElementById('btn-log-1').addEventListener('click', function () {
  console.log('¡Hola!');
  appendLog('console.log("¡Hola!")');
});

// Botón que simula console.log(2 + 2)
document.getElementById('btn-log-2').addEventListener('click', function () {
  console.log(2 + 2);
  appendLog('console.log(2 + 2)  →  4');
});

// Limpiar: vaciamos el HTML interno del panel (borra todas las líneas).
document.getElementById('btn-log-clear').addEventListener('click', function () {
  const panel = document.getElementById('log-panel');
  if (panel) panel.innerHTML = '';
});
