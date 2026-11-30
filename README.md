¡Hola!  Este es el sitio web que hice para **Promociones 612 Oficial**, una promotora de lucha libre de **La Paz, Baja California Sur**.

Soy bien fan de la lucha libre, así que cuando surgió la oportunidad de hacerle su página a una promotora local, no lo pensé dos veces. La idea era tener un lugar donde la gente pudiera conocer al roster, enterarse del próximo evento, comprar boletos e inscribirse a la escuela, todo con el estilo y la energía que se vive arriba del ring.

>  Rojo, dorado y negro: los colores de la marca están en todo el sitio.

---

##  ¿Qué tiene la página?

| Sección | Qué hace |
|---|---|
| **Inicio** | Portada a pantalla completa con brasas animadas, un "612" gigante con parallax y un texto que se escribe solo (*rudos, técnicos, leyendas…*) |
| **Quiénes somos** | La historia de la promotora y unas estadísticas con números que suben cuando aparecen en pantalla |
| **Roster** | Tarjetas de luchadores y staff, con filtro para ver **todos**, **solo rudos** o **solo técnicos** |
| **Próximo evento** | Cartel, datos de la función, **cuenta regresiva en vivo** y botón para comprar boletos |
| **Escuela** | Info de la escuela de lucha libre y botón directo para inscribirse por WhatsApp |
| **Galería** | Fotos de funciones que se abren en grande (lightbox) y se pueden pasar con las flechas |
| **Contacto** | Enlaces a Facebook, Instagram y WhatsApp |

---

##  Detalles que me gustan

Más allá de las secciones, le metí varias animaciones para que la página se sintiera viva:

- ⏳ **Pantalla de carga** con el "612" latiendo
- 📊 **Barra de progreso** arriba que se llena mientras bajas
- 🧭 **Menú que se resalta solo** según la sección que estás viendo
- 🎞️ **Cinta en movimiento** con avisos (tipo noticiero)
- 🃏 **Tarjetas en 3D** que se inclinan siguiendo el mouse
- 🔴 **Luz roja** que sigue al cursor en la portada
- 🎬 **Elementos que aparecen** con animación al hacer scroll
- ⬆️ **Botón para volver arriba**

Y algo que quise cuidar: **accesibilidad**.

- Si tienes activado *"reducir movimiento"* en tu sistema, las animaciones se apagan.
- Se puede navegar con teclado (con un aro dorado que te marca dónde estás).
- Si el JavaScript falla, el contenido se sigue viendo; nada se queda escondido.
- Las brasas del canvas se pausan cuando no están en pantalla para no gastar batería.

---

## 🛠️ Tecnologías

Nada de frameworks, todo hecho a mano:

- **HTML5**
- **CSS3** (variables, grid, flexbox, keyframes, clip-path)
- **JavaScript vanilla** (IntersectionObserver, Canvas, requestAnimationFrame)
- **Google Fonts**: Anton, Oswald y Barlow

---

## 📁 Estructura

```
promociones-612/
├── index.html     → el contenido de la página
├── styles.css     → todo el diseño
├── script.js      → animaciones e interacciones
└── images/        → logo, fotos del roster, galería, cartel, etc.
```

Me gusta tener todo separado: el HTML para el contenido, el CSS para el diseño y el JS para lo que se mueve. Así es más fácil encontrar las cosas cuando hay que cambiar algo.

---

## 🚀 Cómo verla en tu compu

1. Clona el repo:
   ```bash
   git clone https://github.com/LuisticoCG/Promociones-612-oficial.git
   ```
2. Abre `index.html` en tu navegador. Y ya, así de fácil 🙌

>  Si usas VS Code, con la extensión **Live Server** se recarga sola cada vez que guardas.

---

##  Cómo actualizarla

Dejé el código comentado para que cualquiera pueda hacer cambios sin batallar:

- **Cambiar la fecha del evento:** en `index.html`, busca `data-fecha` dentro de `#cuenta` y pon la nueva fecha (hora de La Paz, UTC-7). La cuenta regresiva se ajusta sola.
- **Agregar un luchador:** copia uno de los bloques `<article class="card">` del roster, cambia la foto, el nombre y pon `data-rol="rudo"` o `data-rol="tecnico"` para que funcione el filtro.
- **Cambiar los colores:** al inicio de `styles.css` están las variables (`--rojo`, `--oro`, `--negro`…). Las cambias ahí y se actualiza toda la página.
- **Cambiar los avisos de la cinta:** están en el bloque `.cinta-pista` del HTML.

---

##  Créditos

- Fotos: **Nahy Sandoval**, fotógrafa oficial de Promociones 612 📷
- Promotora: **Ing. Jesús Sánchez**
- Desarrollo: **Luis Adrián "Luistico"** 💻

---

##  Contacto

¿Te gustó? ¿Tienes alguna sugerencia o quieres que te haga algo parecido? ¡Escríbeme! Siempre estoy abierto a aprender y a recibir feedback.

Y si andas por La Paz… ¡caele a una función! 🤼

---

<p align="center"><b>Hecho con amor y mucha lucha libre en La Paz, BCS.</b></p>
