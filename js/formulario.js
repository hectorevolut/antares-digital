// Formularios de Inicio y Contacto: validación y estados.
//   - Al pulsar «Enviar», comprueba los campos con «required». Los textos de error están en el HTML
//     (data-error-vacio y data-error-formato): aquí solo se decide cuál se enseña.
//   - Con errores: aviso de resumen arriba (recibe el foco), cada campo marcado con aria-invalid y su
//     mensaje enlazado con aria-describedby.
//   - Sin errores: NO hay servidor, así que el envío se simula (simularEnvio). Cuando lo haya, solo cambia esa función.
//   - Contacto: si la página se abre con ?servicio=N (desde una tarjeta), ese servicio queda elegido.

const FORMATO_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // algo@algo.algo («nombre@empresa» no vale)

document.querySelectorAll("form.formulario").forEach(prepararFormulario);
elegirServicioDeLaDireccion();

function prepararFormulario(formulario) {
  const resumen = formulario.querySelector(".formulario__resumen");
  const estado = formulario.querySelector(".formulario__estado");
  const boton = formulario.querySelector('button[type="submit"]');
  const obligatorios = formulario.querySelectorAll("[required]");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();          // sin esto, el navegador recargaría la página
    estado.innerHTML = "";

    let hayErrores = false;
    obligatorios.forEach((campo) => {
      const mensaje = mensajeDeError(campo);
      marcarCampo(campo, mensaje);
      if (mensaje) hayErrores = true;
    });

    if (hayErrores) {
      resumen.hidden = false;
      resumen.focus();                 // el lector de pantalla lee el aviso
    } else {
      resumen.hidden = true;
      simularEnvio(formulario, boton, estado);
    }
  });

  // Al corregir un campo marcado, su error se quita sin esperar a «Enviar»
  obligatorios.forEach((campo) => {
    campo.addEventListener("change", () => {
      if (campo.getAttribute("aria-invalid") === "true") marcarCampo(campo, mensajeDeError(campo));
    });
  });
}

// Devuelve el texto del error, o "" si el campo está bien
function mensajeDeError(campo) {
  if (campo.type === "checkbox") {
    return campo.checked ? "" : campo.dataset.errorVacio;
  }
  const valor = campo.value.trim();
  if (valor === "") return campo.dataset.errorVacio;
  if (campo.type === "email" && !FORMATO_CORREO.test(valor)) return campo.dataset.errorFormato;
  return "";
}

// Enseña u oculta el mensaje de un campo (el <p id="error-…"> que tiene debajo)
function marcarCampo(campo, mensaje) {
  const error = document.getElementById("error-" + campo.id);
  if (mensaje) {
    campo.setAttribute("aria-invalid", "true");
    campo.setAttribute("aria-describedby", error.id);
    error.textContent = mensaje;
    error.hidden = false;
  } else {
    campo.removeAttribute("aria-invalid");
    campo.removeAttribute("aria-describedby");
    error.textContent = "";
    error.hidden = true;
  }
}

// Sin servidor: botón deshabilitado un momento, después «Formulario enviado» y los campos vacíos
function simularEnvio(formulario, boton, estado) {
  boton.disabled = true;
  setTimeout(() => {
    formulario.reset();
    boton.disabled = false;
    estado.innerHTML = '<p class="exito">Formulario enviado. Gracias por escribirnos.</p>';
  }, 800);
}

// contacto.html?servicio=3 → «Servicio 3» elegido en «Servicio de interés»
function elegirServicioDeLaDireccion() {
  const selector = document.getElementById("servicio");
  if (!selector) return;                                  // esta página no tiene el desplegable
  const pedido = new URLSearchParams(window.location.search).get("servicio");
  for (const opcion of selector.options) {
    if (opcion.value !== "" && opcion.value === pedido) selector.value = pedido;
  }
}
