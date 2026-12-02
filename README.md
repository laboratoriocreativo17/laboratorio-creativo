# Laboratorio Creativo — Prototipo funcional

Prototipo navegable de la experiencia principal: una persona principiante aprende a
hacer una escala de tonos con la técnica que elija, comparte una foto de su resultado y recibe
recomendaciones de un acompañante de IA (simulado).

Técnicas activas: **dibujo con grafito, acuarela, pintura con café, puntillismo, esténcil y
serigrafía**. Todas empiezan con el mismo ejercicio: una escala de cinco cuadros que va de lo
más suave a lo más intenso. El contenido de cada técnica está en `src/data/techniques.js`.

## Cómo ejecutarlo

Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev        # abre http://localhost:5173
```

Para generar una versión para compartir:

```bash
npm run build      # genera dist/index.html (un solo archivo autocontenido)
npm run preview    # sirve la versión generada
```

`dist/index.html` incluye todo el JS y el CSS, así que se puede abrir directamente
en el navegador o subir a cualquier hosting estático (Netlify, Vercel, GitHub Pages).

## Recorrido

1. **Bienvenida** — mensaje cercano y botón “Comenzar mi primera práctica”.
2. **Selección de técnica** — seis tarjetas con nivel, tiempo y materiales.
3. **Preparación de materiales** — tarjetas marcables según la técnica + cómo organizar el espacio.
4. **Tutorial paso a paso** — 5 pasos con una referencia visual animada en el estilo de cada técnica,
   instrucción, recomendación, “resultado esperado”, barra de progreso y navegación
   adelante/atrás (también desde los puntos de progreso).
5. **Compartir mi avance** — carga desde el dispositivo (o arrastrar y soltar), vista previa,
   pregunta opcional con sugerencias. Incluye “foto de ejemplo” para demos.
6. **Retroalimentación** — Observación, Posibles dificultades, Recomendaciones y Próximo
   ejercicio. Botones “Volver a practicar” y “Finalizar mi práctica”.
7. **Práctica completada** — resumen y opción de repetir.

## Sobre la IA (importante)

Este prototipo **no está conectado a un modelo de IA**. Para ser transparentes, la
pantalla de retroalimentación lo indica con un aviso y etiqueta cada sección:

- **“Visto en tu foto”**: la sección *Lo que vemos* y el panel *Así vemos tus cuadros* salen de
  la foto (`src/lib/analyzeImage.js`): se busca la franja, se divide en cinco cuadros y cada uno
  se compara con el blanco del papel que tiene al lado. Se muestra en frases sencillas, sin
  números. Es una lectura aproximada, no visión artificial.
- **“Consejo de ejemplo”**: *Lo que puede estar pasando, Prueba esto la próxima vez y Tu próximo reto* son
  textos predefinidos para cada técnica (`src/data/techniques.js`), elegidos según palabras clave de la
  pregunta o, si no hay pregunta, según lo que se ve en la foto o, si no hay pregunta, según las mediciones.

La foto nunca sale del dispositivo.

### Cómo conectar una IA real

Reemplaza `buildFeedback()` en `src/lib/buildFeedback.js` por una llamada a un backend
propio que envíe la imagen y la pregunta a un modelo multimodal y devuelva el mismo
objeto (`observations`, `difficulties`, `recommendations`, `nextExercise`). La clave de
API debe quedarse en el servidor, nunca en el frontend. Cuando el análisis sea real,
cambia las etiquetas de `Badge` en `src/screens/Feedback.jsx` y retira el aviso de versión de prueba.

## Estructura

```
src/
├── App.jsx                 # flujo y estado global
├── main.jsx
├── styles.css              # sistema visual completo (paleta, tarjetas, animaciones)
├── components/
│   ├── Header.jsx          # marca + indicador de recorrido + botón de voz
│   ├── VoicePanel.jsx      # panel flotante del asistente de voz
│   └── Exercise2Art.jsx    # ilustraciones paso a paso del ejercicio 2
│   └── Illustrations.jsx   # escalas animadas de cada técnica e iconos
├── screens/                # una pantalla por archivo
├── data/techniques.js      # las 6 técnicas: ejercicio 1 (materiales, pasos, preguntas y consejos)
├── data/exercises2.js      # el ejercicio 2 de cada técnica
├── data/communitySeed.js   # publicaciones de ejemplo de la Comunidad
└── lib/
    ├── analyzeImage.js     # lectura de la foto + foto de ejemplo
    ├── buildFeedback.js    # arma la retroalimentación simulada
    ├── community.js        # Comunidad: publicaciones, me gusta y comentarios (guardado local)
    ├── sampleArt.jsx       # foto de ejemplo del ejercicio 2
    ├── voice.js            # motor de voz: leer en voz alta y escuchar comandos
    └── voiceScript.js      # qué se lee en cada pantalla y qué comandos entiende
```

## Dos ejercicios por técnica

1. **Escala de cinco tonos**: la base. La app lee la foto y revisa los cinco cuadros.
2. **Un segundo reto** que aplica la escala: esfera con luz y sombra (grafito), degradado de dos colores (acuarela), taza con luz y sombra (café), esfera con puntos (puntillismo), tu primera hoja (esténcil) y estampa una forma propia (serigrafía).

El ejercicio se elige en la pantalla de materiales. En el ejercicio 2 la foto todavía **no** se lee de forma automática: los consejos son de ejemplo y se eligen según la pregunta de la persona, y así se le dice.

## Comunidad (versión de prueba)

Pestaña **Comunidad** en el encabezado: las personas comparten una foto de su ejercicio, dan “me gusta” y comentan. También se puede compartir directo desde los consejos o desde el final de la práctica.

- Las publicaciones marcadas como **“Ejemplo”** son inventadas para mostrar la idea.
- Como GitHub Pages no guarda datos, lo que cada persona publica o comenta se queda **solo en su navegador** (localStorage). Para una comunidad compartida de verdad haría falta una base de datos (por ejemplo, Supabase o Firebase).
- Con el asistente de voz: “comunidad”, “leer 2”, “me gusta 2”, “comentar 2”, “más publicaciones”, el nombre de una técnica para filtrar, “compartir mi ejercicio”, “mi descripción es…”, “publicar”.

## Accesibilidad: asistente de voz

Pensado para que una persona ciega o con baja visión pueda hacer todo el recorrido sin mirar la pantalla.

- **Cómo se activa:** botón “Asistente de voz” arriba a la derecha (es lo primero al navegar con Tab), la tarjeta de la bienvenida o el atajo **Alt + V**.
- **Qué hace:** lee en voz alta cada pantalla y cada paso del tutorial, y escucha comandos en español. Suena un tono corto cuando entiende y otro cuando no.
- **Comandos en cualquier pantalla:** “ayuda”, “repetir”, “silencio”, “más despacio” / “más rápido”, “ir al inicio”, “desactivar voz”.
- **Comandos por pantalla (ejemplos):** “comenzar” · “qué es acuarela” / “grafito” · “listo” · “siguiente”, “anterior”, “ir al paso 3”, “consejo” · “subir foto”, “foto de ejemplo”, “mi pregunta es…”, “dictar pregunta”, “idea 2”, “analizar” · “consejos”, “próximo reto”, “volver a practicar”, “finalizar”.
- **Teclado:** Escape silencia la voz y Alt + R repite la pantalla.
- **Foto:** por seguridad el navegador no deja abrir la cámara solo con la voz. El comando “subir foto” deja el botón seleccionado y basta con presionar Enter.
- **Navegadores:** leer en voz alta funciona en casi todos. Los comandos de voz necesitan Chrome, Edge o Safari (Firefox no los soporta) y permiso para el micrófono. En Chrome el reconocimiento de voz lo hace el navegador con su propio servicio.
- **Lectores de pantalla:** al cambiar de pantalla el foco pasa al título, las ilustraciones decorativas están ocultas para el lector y los botones tienen nombres claros. Si la persona ya usa un lector de pantalla (NVDA, VoiceOver, TalkBack), puede dejar el asistente apagado para que no hablen los dos a la vez.

## Publicar en GitHub Pages

El proyecto incluye `.github/workflows/deploy.yml`, que compila y publica el sitio
automáticamente cada vez que se hace push a la rama `main`.

1. Crea un repositorio público en GitHub (por ejemplo `laboratorio-creativo`).
2. Sube estos archivos a la rama `main` (sin `node_modules` ni `dist`).
3. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Espera a que termine la acción en la pestaña **Actions** (1–2 minutos).
5. El enlace público queda en: `https://TU-USUARIO.github.io/laboratorio-creativo/`
