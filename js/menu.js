// Menú móvil y selector de idioma.
//   - El botón ☰ abre el panel y pasa a ✕; aria-expanded dice si está abierto.
//   - Al abrir, el foco va a la primera opción; Esc cierra y devuelve el foco al botón.
//   - Con el panel abierto, lo de debajo (main y pie) queda «inert»: ni se ve ni se alcanza con el tabulador.
//   - Si la ventana pasa a escritorio, se cierra. Ojo: el punto de corte (900px) también está en estilos.css.

const boton = document.querySelector(".cabecera__boton-menu");
const panel = document.getElementById(boton.getAttribute("aria-controls"));
const etiqueta = boton.querySelector(".solo-lectores");
const debajo = document.querySelectorAll("main, footer");
const escritorio = window.matchMedia("(min-width: 900px)");

function estaAbierto() {
  return boton.getAttribute("aria-expanded") === "true";
}

function abrir() {
  boton.setAttribute("aria-expanded", "true");
  etiqueta.textContent = "Cerrar menú";
  document.documentElement.classList.add("menu-abierto");
  debajo.forEach((zona) => { zona.inert = true; });
  panel.querySelector("a").focus();
}

function cerrar() {
  boton.setAttribute("aria-expanded", "false");
  etiqueta.textContent = "Abrir menú";
  document.documentElement.classList.remove("menu-abierto");
  debajo.forEach((zona) => { zona.inert = false; });
}

boton.addEventListener("click", () => {
  if (estaAbierto()) {
    cerrar();
  } else {
    abrir();
  }
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && estaAbierto()) {
    cerrar();
    boton.focus();
  }
});

escritorio.addEventListener("change", () => {
  if (estaAbierto()) cerrar();
});

// --- Selector de idioma en escritorio ---
//   - «ES ▾» abre y cierra el desplegable; aria-expanded dice si está abierto y el CSS lo muestra.
//   - Se cierra con Esc (el foco vuelve al botón), con un clic fuera o al salir con el tabulador.
const botonIdioma = document.querySelector(".idioma__boton");
const zonaIdioma = botonIdioma.parentElement;   // <div class="idioma">: botón y lista

function idiomaAbierto() {
  return botonIdioma.getAttribute("aria-expanded") === "true";
}

function cerrarIdioma() {
  botonIdioma.setAttribute("aria-expanded", "false");
}

botonIdioma.addEventListener("click", () => {
  botonIdioma.setAttribute("aria-expanded", idiomaAbierto() ? "false" : "true");
});

document.addEventListener("keydown", (evento) => {        // Esc: cierra y devuelve el foco al botón
  if (evento.key === "Escape" && idiomaAbierto()) {
    cerrarIdioma();
    botonIdioma.focus();
  }
});

document.addEventListener("click", (evento) => {          // clic fuera del selector
  if (!zonaIdioma.contains(evento.target)) cerrarIdioma();
});

zonaIdioma.addEventListener("focusout", (evento) => {     // salir del selector con el tabulador
  if (!zonaIdioma.contains(evento.relatedTarget)) cerrarIdioma();
});
