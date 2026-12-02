// Publicaciones de EJEMPLO para la versión de prueba de la Comunidad.
// Las personas y los textos son inventados para mostrar cómo funcionaría.
// Las "fotos" son ilustraciones de la propia app (art), no fotos reales.

export const SEED_POSTS = [
  {
    id: 'seed-1', seed: true, author: 'Mariana R.', techniqueId: 'grafito', exercise: 2, daysAgo: 1, likes: 14,
    text: 'Mi primera esfera 🙌 Me costó que el brillo no se ensuciara, al final lo recuperé con el borrador como decía el consejo.',
    comments: [
      { id: 'c1', author: 'Tomás', text: '¡Se ve súper redonda! La sombra en la mesa le queda muy bien.', daysAgo: 1 },
      { id: 'c2', author: 'Lucía P.', text: '¿Usaste el 4B para lo más oscuro?', daysAgo: 0 },
      { id: 'c3', author: 'Mariana R.', text: 'Lucía, sí: solo en el borde de la sombra 😊', daysAgo: 0 },
    ],
  },
  {
    id: 'seed-2', seed: true, author: 'Andrés', techniqueId: 'acuarela', exercise: 2, daysAgo: 2, likes: 9,
    text: 'Degradado de azul a amarillo. El tercer intento fue el bueno: en los primeros me quedaba una línea en el centro.',
    comments: [
      { id: 'c4', author: 'Sofi', text: 'Ese verde del centro quedó precioso.', daysAgo: 2 },
    ],
  },
  {
    id: 'seed-3', seed: true, author: 'Lucía P.', techniqueId: 'cafe', exercise: 1, daysAgo: 3, likes: 21,
    text: 'No sabía que se podía pintar con café ☕ Mi escala quedó un poco clara al principio, pero el cuadro 5 sí llegó bien oscuro.',
    comments: [
      { id: 'c5', author: 'Camilo G.', text: '¡Y huele delicioso, supongo! 😄', daysAgo: 3 },
      { id: 'c6', author: 'Andrés', text: 'Me animaste a probarla, gracias por compartir.', daysAgo: 2 },
    ],
  },
  {
    id: 'seed-4', seed: true, author: 'Tomás', techniqueId: 'puntillismo', exercise: 2, daysAgo: 4, likes: 17,
    text: 'Esfera con puntos: me demoré casi una hora, pero valió la pena. Tip: hagan pausas, la mano se cansa.',
    comments: [
      { id: 'c7', author: 'Mariana R.', text: '¡Qué paciencia! Se nota el volumen.', daysAgo: 4 },
    ],
  },
  {
    id: 'seed-5', seed: true, author: 'Sofi', techniqueId: 'estencil', exercise: 2, daysAgo: 5, likes: 11,
    text: 'Mis hojas en esténcil 🍃 Las más suaves parecen estar más lejos, me encantó ese efecto.',
    comments: [],
  },
  {
    id: 'seed-6', seed: true, author: 'Camilo G.', techniqueId: 'serigrafia', exercise: 2, daysAgo: 6, likes: 8,
    text: 'Estrellas en serigrafía. La primera salió incompleta, la del medio es mi favorita. ¿Alguien sabe cómo evitar que se pierdan las puntas?',
    comments: [
      { id: 'c8', author: 'Lucía P.', text: 'A mí me sirvió hacer las puntas un poquito más gruesas en la plantilla.', daysAgo: 5 },
    ],
  },
  {
    id: 'seed-7', seed: true, author: 'Valeria M.', techniqueId: 'grafito', exercise: 1, daysAgo: 7, likes: 6,
    text: 'Primera escala de tonos. Entre el 3 y el 4 se ve un salto, la próxima vez voy a hacer una capa intermedia.',
    comments: [
      { id: 'c9', author: 'Tomás', text: 'A mí me pasó igual, con el 2B se arregla.', daysAgo: 6 },
    ],
  },
]
