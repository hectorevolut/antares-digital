# Antares Digital · sitio web

Maquetación en HTML y CSS de las cuatro páginas del sitio (Inicio, Sobre nosotros, Servicios y Contacto), en escritorio y
en móvil, sobre el wireframe v3 y los diseños aprobados en Figma.

> Los textos, los servicios y los datos de contacto son **de ejemplo** hasta tener el contenido real.

## Cómo verlo

Abrir `index.html` en el navegador. No hay que instalar nada: no tiene dependencias ni compilación, y las fuentes van
incluidas.

## Estructura

```
index.html            Inicio
sobre-nosotros.html   Sobre nosotros
servicios.html        Servicios
contacto.html         Contacto (formulario con validación y envío simulado)
css/variables.css     Paleta, tipografía y espaciados (variables CSS)
css/estilos.css       Estilos de todas las páginas: primero móvil; escritorio desde 900 px
js/menu.js            Menú móvil y selector de idioma
js/formulario.js      Validación de los formularios de Inicio y Contacto
img/                  Logotipo (positivo y negativo)
fuentes/              Inter y Nunito (woff2)
capturas/             Las cuatro páginas en escritorio (1440 px) y en móvil (390 px)
```

## Pendiente

- Contenido real: misión, visión y valores, equipo, servicios y datos de contacto.
- Segundo idioma del selector (ahora, «Idioma 2»).
- Envío real del formulario (ahora se simula, porque no hay servidor).
