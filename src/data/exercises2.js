// Ejercicio 2 de cada técnica: el "próximo reto" convertido en un tutorial completo.
// Aplica lo aprendido en la escala de cinco tonos a una forma sencilla.
//
// En este ejercicio la foto NO se lee automáticamente (la lectura solo sabe medir
// la franja de cinco cuadros). Por eso todos sus consejos son de ejemplo y se
// eligen según la pregunta de la persona.

export const exercises2 = {
  /* ============================ GRAFITO ============================ */
  grafito: {
    short: 'Esfera con luz y sombra',
    level: 'Principiante +',
    duration: '20–25 min',
    summary: 'Usa tu escala de tonos para que un círculo plano parezca una pelota de verdad.',
    materials: [
      { name: 'Lápices HB, 2B y 4B', detail: 'Los mismos de la escala.', icon: 'Pencil' },
      { name: 'Papel para dibujo', detail: 'Una hoja nueva.', icon: 'FileText' },
      { name: 'Un objeto redondo', detail: 'Una taza o un vaso para trazar el círculo.', icon: 'CupSoda' },
      { name: 'Borrador', detail: 'Para recuperar la zona más clara.', icon: 'Eraser' },
      { name: 'Tu escala de tonos', detail: 'Tenla al lado: te sirve de guía.', icon: 'Layers' },
    ],
    workspaceTips: [
      'Si puedes, pon una pelota o una naranja cerca de una lámpara y mírala mientras dibujas.',
      'Decide de qué lado viene la luz antes de empezar: arriba a la izquierda es lo más fácil.',
      'Ten tu escala de tonos al lado para comparar.',
    ],
    tutorial: {
      title: 'Dibuja una esfera con luz y sombra',
      goal: 'Usar tus cinco tonos para que un círculo se vea redondo, como una pelota.',
      steps: [
        { title: 'Traza el círculo y la luz', instruction: 'Con el HB y muy suave, traza un círculo de unos 8 cm apoyándote en una taza. Dibuja una flechita afuera, arriba a la izquierda: de ahí viene la luz.', tip: 'Las líneas deben verse apenas: al final quedarán escondidas por la sombra.', expected: 'Un círculo suave y una flecha que marca la luz.' },
        { title: 'Reserva el brillo', instruction: 'Dentro del círculo, cerca de donde viene la luz, imagina una manchita ovalada. Esa zona no se toca: será el punto más claro.', tip: 'Puedes marcarla con un trazo finito que luego borras.', expected: 'El círculo con una pequeña zona blanca reservada arriba a la izquierda.' },
        { title: 'Primeros tonos suaves', instruction: 'Con el HB, cubre todo el círculo con un gris muy suave, menos el brillo. Sigue la curva de la forma con trazos cortos.', tip: 'Es como el cuadro 1 y 2 de tu escala.', expected: 'La esfera en gris claro, con el brillo blanco.' },
        { title: 'La sombra y su reflejo', instruction: 'Con el 2B y luego el 4B, oscurece el lado contrario a la luz, abajo a la derecha. Debajo de la esfera, dibuja una sombra ovalada sobre la "mesa".', tip: 'Deja una franjita un poco más clara justo en el borde oscuro: es la luz que rebota de la mesa.', expected: 'Un lado oscuro, un borde con reflejo y una sombra en el piso.' },
        { title: 'Une los tonos', instruction: 'Aléjate y mira: los tonos deben pasar de claro a oscuro sin saltos, como en tu escala. Suaviza con capas suaves y recupera el brillo con el borrador.', tip: 'Entrecierra los ojos: si se ve redonda, ¡lo lograste!', expected: 'Una esfera que parece tener volumen.' },
      ],
    },
    questions: [
      '¿Por qué mi esfera se ve plana?',
      '¿Cómo hago que el brillo se vea más claro?',
      '¿Cómo evito que el dibujo se vea manchado?',
      '¿Dónde va la sombra que cae en la mesa?',
    ],
    photoTip: 'Tómale una foto con buena luz, desde arriba y sin flash.',
    topics: {
      plano: ['plana', 'plano', 'redond', 'volumen', 'circulo', 'círculo', 'disco'],
      luz: ['brillo', 'luz', 'claro', 'blanco', 'gris', 'oscur'],
      manchas: ['mancha', 'sucio', 'borr', 'tizn', 'ensuci'],
    },
    feedback: {
      plano: {
        diff: ['Cuando una esfera se ve plana, casi siempre es porque todo el círculo quedó con un tono muy parecido.', 'También pasa si la sombra termina de golpe en vez de ir aclarándose poco a poco.'],
        recs: ['Usa los cinco tonos de tu escala: el brillo casi blanco y el lado opuesto bien oscuro.', 'Haz los trazos curvos, siguiendo la forma de la pelota.', 'No olvides la sombra en la mesa: “pega” la esfera al piso.'],
      },
      luz: {
        diff: ['Si el brillo se perdió, puede ser que el grafito se arrastró con la mano hasta esa zona.', 'Cuando la sombra es suave, el brillo no se nota: necesitan contraste.'],
        recs: ['Recupera el brillo con la punta del borrador, tocando sin frotar.', 'Oscurece un poco más el lado de la sombra con el 4B: el brillo se verá más claro.', 'Apoya la mano sobre un papel limpio mientras dibujas.'],
      },
      manchas: {
        diff: ['Las manchas suelen aparecer cuando la mano pasa sobre el grafito.', 'Borrar muchas veces también deja el papel gris.'],
        recs: ['Dibuja de arriba hacia abajo y de izquierda a derecha si eres diestro, para no pasar la mano por lo ya hecho.', 'Pon un papel limpio debajo de tu mano.', 'Usa el borrador solo al final, con toques suaves.'],
      },
      general: {
        diff: ['Pasar de una escala plana a una forma redonda es un gran paso: es normal que el primer intento se vea un poco plano.', 'Lo más difícil es mantener los tonos parejos siguiendo la curva.'],
        recs: ['Compara tu esfera con tu escala: ¿usaste los cinco tonos?', 'Mira una pelota real con una lámpara al lado y copia dónde cae la luz.', 'Repite la esfera con otra posición de la luz.'],
      },
    },
    next: [
      { title: 'Cubo y cilindro', description: 'Dibuja un cubo y un cilindro con la misma luz que la esfera: cada cara tiene su propio tono.', duration: '30 min' },
      { title: 'Una fruta del natural', description: 'Pon una manzana bajo una lámpara y dibújala usando todo lo que aprendiste.', duration: '30 min' },
    ],
  },

  /* ============================ ACUARELA ============================ */
  acuarela: {
    short: 'Degradado de dos colores',
    level: 'Principiante +',
    duration: '15–20 min',
    summary: 'Pinta una franja que pasa de azul a amarillo, mezclándose sola en el centro.',
    materials: [
      { name: 'Papel para acuarela', detail: 'Grueso, para que aguante el agua.', icon: 'FileText' },
      { name: 'Pincel redondo', detail: 'Mediano, de pelo suave.', icon: 'Paintbrush' },
      { name: 'Dos frascos de agua', detail: 'Uno para limpiar y otro con agua limpia.', icon: 'Droplets' },
      { name: 'Acuarela azul y amarilla', detail: 'Dos colores que juntos dan verde.', icon: 'Palette' },
      { name: 'Paleta o plato blanco', detail: 'Prepara cada color en un lado distinto.', icon: 'Circle' },
      { name: 'Papel de cocina', detail: 'Para controlar el agua del pincel.', icon: 'StickyNote' },
    ],
    workspaceTips: [
      'Prepara los dos colores antes de empezar: el papel mojado no espera.',
      'Inclina un poco la hoja (apoya un libro debajo) para que el color baje suave.',
      'Limpia muy bien el pincel al cambiar de color.',
    ],
    tutorial: {
      title: 'Pinta un degradado de dos colores',
      goal: 'Lograr que dos colores se mezclen solos en el papel, sin una línea que los separe.',
      steps: [
        { title: 'Moja el papel', instruction: 'Dibuja una franja de unos 15 × 4 cm. Con agua limpia, moja toda la franja de forma pareja.', tip: 'Debe brillar un poco, pero sin charcos.', expected: 'Una franja húmeda y brillante.' },
        { title: 'El azul a un lado', instruction: 'Carga el pincel con azul y pinta el primer tercio de la franja, desde la izquierda.', tip: 'Con el papel mojado el color se abre solo: no lo persigas.', expected: 'Azul en la parte izquierda, que se difumina hacia el centro.' },
        { title: 'El amarillo al otro lado', instruction: 'Limpia el pincel y pinta el último tercio con amarillo, desde la derecha.', tip: 'Deja un espacio en el centro sin pintar: ahí se van a encontrar.', expected: 'Azul a la izquierda, amarillo a la derecha y el centro húmedo.' },
        { title: 'Deja que se mezclen', instruction: 'Con el pincel apenas húmedo, lleva un poquito de cada color hacia el centro hasta que se toquen. Aparecerá un verde.', tip: 'Toca solo una o dos veces: si frotas mucho, el color se ensucia.', expected: 'Azul, verde y amarillo pasando de uno a otro.' },
        { title: 'Deja secar y revisa', instruction: 'Deja secar sin tocar. Luego mira: ¿hay una línea entre los colores o pasan suave?', tip: 'Si quedó una línea, la próxima vez moja un poco más el centro.', expected: 'Un degradado suave de azul a amarillo.' },
      ],
    },
    questions: [
      '¿Por qué mi mezcla se ve sucia o color café?',
      '¿Por qué se ve una línea entre los dos colores?',
      '¿Por qué aparecieron manchas con forma de flor?',
      '¿Qué tan mojado debe estar el papel?',
    ],
    photoTip: 'Espera a que esté completamente seco y tómale una foto con luz natural, sin flash.',
    topics: {
      barro: ['sucio', 'sucia', 'cafe', 'café', 'marron', 'marrón', 'barro', 'gris', 'opaco'],
      corte: ['linea', 'línea', 'borde', 'corte', 'separa', 'no se mezcl'],
      charcos: ['flor', 'coliflor', 'mancha', 'aureola', 'charco', 'mojad', 'agua'],
    },
    feedback: {
      barro: {
        diff: ['La mezcla se ensucia cuando el pincel lleva restos de otro color o cuando se frota mucho en el centro.', 'Algunos azules y amarillos dan un verde más apagado que otros.'],
        recs: ['Limpia el pincel y sécalo en el papel de cocina antes de cada color.', 'En el centro toca solo una o dos veces y deja que el agua haga el resto.', 'Prueba primero la mezcla en un papelito aparte.'],
      },
      corte: {
        diff: ['Cuando aparece una línea es porque una parte del papel se secó antes de que llegara el otro color.', 'También pasa si el centro quedó seco.'],
        recs: ['Moja otra vez el centro, justo antes de unir los colores.', 'Trabaja un poco más rápido entre el azul y el amarillo.', 'Si te queda una línea, aprovéchala: puede ser el horizonte de un paisaje.'],
      },
      charcos: {
        diff: ['Esas manchas con forma de flor salen cuando cae agua sobre una zona que ya estaba secándose.', 'Pasa mucho si el pincel lleva más agua que el papel.'],
        recs: ['Quita el exceso de agua del pincel antes de tocar el papel.', 'Si ves un charquito, recógelo con la punta de un papel de cocina.', 'Una vez que la franja empieza a secar, no vuelvas a tocarla.'],
      },
      general: {
        diff: ['Controlar el agua es lo más difícil de la acuarela: cada papel seca a su ritmo.', 'Es normal que los primeros degradados tengan alguna mancha.'],
        recs: ['Haz tres franjas seguidas: la tercera saldrá mucho mejor.', 'Prueba otros pares de colores: rojo y amarillo dan naranja.', 'Fíjate cuánto brilla el papel: ese brillo te dice cuánta agua tiene.'],
      },
    },
    next: [
      { title: 'Cielo al atardecer', description: 'Usa naranja y violeta para pintar un cielo con degradado y, al secar, una silueta sencilla de montañas.', duration: '25 min' },
      { title: 'Tres colores en una franja', description: 'Haz un degradado de azul a amarillo a rojo, controlando las dos mezclas.', duration: '20 min' },
    ],
  },

  /* ============================ CAFÉ ============================ */
  cafe: {
    short: 'Taza de café con luz y sombra',
    level: 'Principiante +',
    duration: '25–30 min',
    summary: 'Pinta una taza sencilla usando los tonos de café de tu escala.',
    materials: [
      { name: 'Café instantáneo', detail: 'Prepara café suave y café concentrado.', icon: 'Coffee' },
      { name: 'Agua caliente', detail: 'Poquita, para disolver.', icon: 'Droplets' },
      { name: 'Dos o tres recipientes', detail: 'Uno para cada tono.', icon: 'CupSoda' },
      { name: 'Pincel', detail: 'Redondo mediano.', icon: 'Paintbrush' },
      { name: 'Papel grueso', detail: 'Para acuarela o cartulina.', icon: 'FileText' },
      { name: 'Lápiz', detail: 'Para dibujar la taza muy suave.', icon: 'Pencil' },
      { name: 'Papel de cocina', detail: 'Para controlar el pincel.', icon: 'StickyNote' },
    ],
    workspaceTips: [
      'Pon una taza de verdad al lado, con una lámpara a un costado.',
      'Ten listos tus tonos de café de la escala: suave, medio y fuerte.',
      'Espera a que cada capa seque antes de la siguiente.',
    ],
    tutorial: {
      title: 'Pinta una taza con luz y sombra',
      goal: 'Usar tres tonos de café para que la taza se vea redonda y con luz.',
      steps: [
        { title: 'Dibuja la taza', instruction: 'Con el lápiz muy suave, dibuja la taza: un óvalo arriba, los costados, la base redondeada, el asa y el platito.', tip: 'No hace falta que sea perfecta: una forma sencilla funciona.', expected: 'El dibujo de una taza en líneas suaves.' },
        { title: 'Primera capa suave', instruction: 'Con café muy diluido, pinta toda la taza menos una franjita vertical en el lado de la luz.', tip: 'Esa franja blanca será el brillo de la taza.', expected: 'La taza en un tono suave, con una franja clara.' },
        { title: 'Tonos medios', instruction: 'Cuando seque, pinta con café medio la mitad de la taza que está lejos de la luz, y el asa.', tip: 'Difumina el borde con el pincel apenas húmedo.', expected: 'Un lado más oscuro que va aclarándose hacia la luz.' },
        { title: 'Lo más oscuro', instruction: 'Con café concentrado, pinta el café dentro de la taza (el óvalo de arriba), el borde de la sombra y una sombra debajo, sobre el plato.', tip: 'El café de adentro es más oscuro cerca del borde de la taza.', expected: 'La taza con su café oscuro y una sombra que la apoya.' },
        { title: 'Detalles finales', instruction: 'Al secar, mira el conjunto. Si quieres, agrega unas líneas suaves de vapor y refuerza el lado oscuro.', tip: 'Menos es más: deja respirar las zonas claras.', expected: 'Una taza con volumen, pintada solo con café.' },
      ],
    },
    questions: [
      '¿Por qué mi taza se ve plana?',
      '¿Cómo hago para que el café no se salga del dibujo?',
      '¿Cómo consigo un café más oscuro?',
      '¿Dónde va la sombra de la taza?',
    ],
    photoTip: 'Espera a que seque del todo y tómale la foto con luz natural.',
    topics: {
      plano: ['plana', 'plano', 'redond', 'volumen'],
      contorno: ['sale', 'borde', 'chorre', 'contorno', 'linea', 'línea', 'forma'],
      claro: ['palido', 'pálido', 'claro', 'oscur', 'fuerte', 'intens', 'aguad'],
    },
    feedback: {
      plano: {
        diff: ['Cuando la taza se ve plana, suele faltar diferencia entre el lado de la luz y el de la sombra.', 'Si el café cubre también la franja clara, se pierde el brillo que da la forma.'],
        recs: ['Respeta la franja blanca del lado de la luz.', 'Haz el lado oscuro con dos capas de café medio.', 'Agrega la sombra sobre el plato: le da peso a la taza.'],
      },
      contorno: {
        diff: ['El café se sale cuando el pincel va muy cargado o cuando la zona de al lado aún está húmeda.', 'Un papel delgado también absorbe y hace que el color se corra.'],
        recs: ['Descarga el pincel en el papel de cocina antes de acercarte al borde.', 'Pinta los bordes con la punta y rellena el centro después.', 'Espera a que seque una zona antes de pintar la de al lado.'],
      },
      claro: {
        diff: ['El café se aclara mucho al secar: es normal que se vea más pálido después.', 'Si el café concentrado lleva mucha agua, no llega al tono oscuro.'],
        recs: ['Para el oscuro, usa más café y muy poquita agua.', 'Aplica dos o tres capas, dejando secar entre cada una.', 'Compara con tu escala: ¿llegaste al cuadro 5?'],
      },
      general: {
        diff: ['Pasar de la escala a un objeto es un gran salto: el primero siempre es una prueba.', 'El café se comporta parecido a la acuarela: el agua manda.'],
        recs: ['Pinta la taza dos veces: la segunda vez ya conoces el camino.', 'Mira una taza de verdad con luz de lado.', 'Prueba sumar una cuchara o una galleta al lado.'],
      },
    },
    next: [
      { title: 'Paisaje en sepia', description: 'Pinta un paisaje simple (cielo, montañas, suelo) usando solo tres tonos de café.', duration: '30 min' },
      { title: 'Bodegón de cocina', description: 'Pinta la taza junto a una fruta, con la misma luz para las dos.', duration: '35 min' },
    ],
  },

  /* ============================ PUNTILLISMO ============================ */
  puntillismo: {
    short: 'Esfera con puntos',
    level: 'Principiante +',
    duration: '30–40 min',
    summary: 'Dale volumen a un círculo solo con puntos: separados en la luz y juntos en la sombra.',
    materials: [
      { name: 'Rotulador de punta fina', detail: 'Negro, de 0,3 a 0,5 mm.', icon: 'PenLine' },
      { name: 'Papel liso', detail: 'Blanco y sin textura.', icon: 'FileText' },
      { name: 'Lápiz', detail: 'Para el círculo, muy suave.', icon: 'Pencil' },
      { name: 'Un objeto redondo', detail: 'Una taza o un vaso para trazar el círculo.', icon: 'CupSoda' },
      { name: 'Borrador', detail: 'Para borrar el lápiz al final.', icon: 'Eraser' },
    ],
    workspaceTips: [
      'Ponte cómodo: es un ejercicio largo. Haz pausas para descansar la mano.',
      'Ten tu escala de puntos al lado como guía.',
      'Decide de qué lado viene la luz antes de empezar.',
    ],
    tutorial: {
      title: 'Dibuja una esfera solo con puntos',
      goal: 'Crear volumen cambiando qué tan juntos están los puntos.',
      steps: [
        { title: 'El círculo y la luz', instruction: 'Traza un círculo de unos 7 cm con el lápiz, muy suave. Marca con una flechita de dónde viene la luz: arriba a la izquierda.', tip: 'El lápiz se borra al final, así que puede ser muy suave.', expected: 'Un círculo suave y una flecha de luz.' },
        { title: 'Puntos muy separados', instruction: 'Cubre toda la esfera con puntos muy separados, como el cuadro 1 de tu escala. Deja una zona sin puntos donde da la luz.', tip: 'Toca el papel con la punta recta y suelta: así el punto sale redondo.', expected: 'Puntos sueltos por toda la esfera y un brillo vacío.' },
        { title: 'Más puntos en la mitad', instruction: 'Agrega puntos en la mitad de la esfera que está lejos de la luz, un poco más juntos.', tip: 'Ve llenando los huecos entre los puntos que ya tienes.', expected: 'La mitad de la esfera se ve más gris.' },
        { title: 'La sombra', instruction: 'Junta mucho los puntos en el lado opuesto a la luz y en la sombra que cae en la mesa. Deja un borde un poco más claro por el reflejo.', tip: 'Haz pausas: mejor 5 minutos de descanso que puntos con colita.', expected: 'Un lado casi negro y una sombra en el piso.' },
        { title: 'Revisa y borra el lápiz', instruction: 'Aléjate y mira: los puntos deben ir de sueltos a juntos sin saltos. Rellena donde haga falta y, al final, borra el lápiz.', tip: 'Espera unos minutos a que la tinta seque antes de borrar.', expected: 'Una esfera con volumen hecha solo de puntos.' },
      ],
    },
    questions: [
      '¿Por qué mi esfera se ve plana?',
      '¿Por qué mis puntos forman líneas o rayas?',
      '¿Cómo hago para que no me canse tanto la mano?',
      '¿Cómo hago una sombra más oscura?',
    ],
    photoTip: 'Tómale una foto con buena luz y de frente, para que se vean bien los puntos.',
    topics: {
      plano: ['plana', 'plano', 'redond', 'volumen', 'oscur', 'sombra'],
      rayas: ['linea', 'línea', 'raya', 'fila', 'cola', 'ordenad', 'patron', 'patrón'],
      cansancio: ['cans', 'mano', 'tiempo', 'demor', 'lento', 'largo', 'duele'],
    },
    feedback: {
      plano: {
        diff: ['Si la esfera se ve plana, probablemente la cantidad de puntos es parecida en toda la forma.', 'También pasa si la sombra termina de golpe.'],
        recs: ['Deja el brillo totalmente vacío.', 'En la sombra, sigue poniendo puntos hasta que casi no se vea el papel.', 'Agrega la sombra en la mesa: ayuda muchísimo al volumen.'],
      },
      rayas: {
        diff: ['Cuando vamos rápido, la mano tiende a poner los puntos en fila.', 'Las colitas aparecen cuando el rotulador se arrastra al levantarlo.'],
        recs: ['Pon los puntos al azar, girando un poco la hoja de vez en cuando.', 'Levanta el rotulador recto, sin arrastrar.', 'Ve más despacio en las zonas claras: ahí se notan más.'],
      },
      cansancio: {
        diff: ['El puntillismo es lento por naturaleza: es normal que la mano se canse.', 'Apretar mucho el rotulador cansa más y gasta la punta.'],
        recs: ['Haz pausas cada 10 minutos y estira los dedos.', 'Toma el rotulador sin apretar, como si fuera un pincel.', 'Divide la esfera en zonas y termina una por sesión.'],
      },
      general: {
        diff: ['Hacer volumen solo con puntos pide paciencia: lo más difícil es que el cambio sea gradual.', 'Las primeras esferas suelen quedar con el centro muy cargado.'],
        recs: ['Compara con tu escala: ¿usaste las cinco densidades de puntos?', 'Mira tu dibujo de lejos: así se ve como un degradado.', 'Prueba la esfera de nuevo con la luz del otro lado.'],
      },
    },
    next: [
      { title: 'Mezcla de colores con puntos', description: 'Llena un cuadro con puntos azules y amarillos mezclados y míralo de lejos: verás un verde.', duration: '20 min' },
      { title: 'Una hoja de árbol con puntos', description: 'Dibuja una hoja y dale textura y sombra solo con puntos.', duration: '35 min' },
    ],
  },

  /* ============================ ESTÉNCIL ============================ */
  estencil: {
    short: 'Tu primera hoja en esténcil',
    level: 'Principiante +',
    duration: '30–35 min',
    summary: 'Recorta la silueta de una hoja y estámpala varias veces con distintas intensidades.',
    materials: [
      { name: 'Cartulina o acetato', detail: 'Para la plantilla de la hoja.', icon: 'Layers' },
      { name: 'Tijeras o cúter', detail: 'Con cuidado y sobre una base.', icon: 'Scissors' },
      { name: 'Lápiz', detail: 'Para dibujar la hoja.', icon: 'Pencil' },
      { name: 'Esponja', detail: 'Un pedazo pequeño.', icon: 'Square' },
      { name: 'Pintura acrílica', detail: 'Un color, o dos si quieres variar.', icon: 'Palette' },
      { name: 'Plato desechable', detail: 'Para descargar la esponja.', icon: 'Circle' },
      { name: 'Cinta de enmascarar', detail: 'Para fijar la plantilla.', icon: 'StickyNote' },
      { name: 'Papel', detail: 'Una hoja grande para tu composición.', icon: 'FileText' },
    ],
    workspaceTips: [
      'Si puedes, busca una hoja de verdad y úsala de modelo.',
      'Recorta sobre una tabla o cartón grueso.',
      'Ten tu escala de esténcil al lado: te dice cuánta pintura usar para cada intensidad.',
    ],
    tutorial: {
      title: 'Estampa tu primera hoja en esténcil',
      goal: 'Recortar una plantilla propia y repetirla con distintas intensidades para crear una composición.',
      steps: [
        { title: 'Dibuja la hoja', instruction: 'En la cartulina, dibuja una hoja de unos 8 cm: forma de gota alargada. Si quieres, agrega nervaduras gruesas.', tip: 'Las nervaduras deben quedar unidas al borde, si no, se caen al recortar.', expected: 'Una hoja dibujada en el centro de la cartulina.' },
        { title: 'Recorta la plantilla', instruction: 'Recorta por dentro de la línea, con cuidado. Lo que queda es el hueco con forma de hoja.', tip: 'Gira la cartulina en vez de la tijera: el corte sale más limpio.', expected: 'Una cartulina con una hoja hueca en el centro.' },
        { title: 'La primera estampa', instruction: 'Fija la plantilla con cinta. Descarga bien la esponja y estampa con toques suaves, de afuera hacia adentro.', tip: 'Empieza suave: como el cuadro 1 o 2 de tu escala.', expected: 'Una hoja suave estampada en el papel.' },
        { title: 'Más hojas, más intensas', instruction: 'Mueve la plantilla a otro lugar y estampa otra hoja con más pintura. Repite dos o tres veces subiendo la intensidad.', tip: 'Limpia la parte de abajo de la plantilla cada vez que la muevas.', expected: 'Varias hojas, de suaves a intensas.' },
        { title: 'Arma tu composición', instruction: 'Gira la plantilla para que las hojas apunten en distintas direcciones, como si cayeran. Retira la última con cuidado y deja secar.', tip: 'Superponer un poco dos hojas crea una tercera forma muy bonita.', expected: 'Una composición de hojas con distintas intensidades.' },
      ],
    },
    questions: [
      '¿Por qué la pintura se mete por debajo de la plantilla?',
      '¿Cómo recorto las partes pequeñas sin romperlas?',
      '¿Cómo organizo las hojas para que se vean bonitas?',
      '¿Cómo logro hojas más intensas?',
    ],
    photoTip: 'Cuando esté seco, tómale una foto desde arriba que muestre toda la composición.',
    topics: {
      bordes: ['debajo', 'corre', 'borros', 'mancha', 'borde', 'se mete'],
      recorte: ['recort', 'cortar', 'tijera', 'rompe', 'nervadura', 'pequeñ', 'cuter', 'cúter'],
      composicion: ['organ', 'compos', 'acomod', 'repetid', 'bonita', 'ordenar'],
    },
    feedback: {
      bordes: {
        diff: ['La pintura se mete por debajo cuando la esponja lleva demasiada pintura o cuando la plantilla no está bien pegada.', 'Si estampas arrastrando, empujas la pintura bajo el borde.'],
        recs: ['Descarga la esponja en el plato hasta que casi parezca seca.', 'Pega bien la plantilla con cinta, sobre todo cerca de la hoja.', 'Da toques verticales, sin arrastrar.'],
      },
      recorte: {
        diff: ['Las partes pequeñas se rompen cuando la cartulina es delgada o el corte es muy rápido.', 'Las nervaduras sueltas se caen porque no están unidas al resto.'],
        recs: ['Haz las nervaduras más gruesas y conectadas al borde.', 'Usa cúter para las curvas pequeñas (con ayuda si lo necesitas).', 'Si algo se rompe, repáralo con un pedacito de cinta por detrás.'],
      },
      composicion: {
        diff: ['Cuando todas las hojas apuntan al mismo lado y tienen la misma intensidad, la composición se ve repetida.', 'Es normal no saber dónde poner la siguiente.'],
        recs: ['Combina hojas suaves e intensas: las suaves parecen estar más lejos.', 'Gira cada hoja un poco distinto, como si cayeran del árbol.', 'Deja espacios vacíos: también son parte del dibujo.'],
      },
      general: {
        diff: ['Pasar de un cuadrado a una forma propia es un gran paso: el recorte pide práctica.', 'Cada estampa sale un poco distinta, y eso está bien.'],
        recs: ['Haz una prueba en un papel aparte antes de cada hoja.', 'Usa tu escala para decidir cuánta pintura llevar.', 'Prueba la misma plantilla con un segundo color.'],
      },
    },
    next: [
      { title: 'Esténcil de dos colores', description: 'Usa la misma plantilla dos veces con colores distintos, moviéndola un poco para crear una sombra.', duration: '25 min' },
      { title: 'Una rama completa', description: 'Recorta un tallo y combina varias hojas para armar una rama.', duration: '40 min' },
    ],
  },

  /* ============================ SERIGRAFÍA ============================ */
  serigrafia: {
    short: 'Estampa una forma propia',
    level: 'Intermedio',
    duration: '40–50 min',
    summary: 'Recorta una forma sencilla, como una estrella, e imprímela con la presión que mejor te funcionó.',
    materials: [
      { name: 'Marco con malla', detail: 'El mismo de la escala, bien limpio.', icon: 'Frame' },
      { name: 'Papel para la plantilla', detail: 'Delgado, para recortar tu forma.', icon: 'FileText' },
      { name: 'Tijeras o cúter', detail: 'Para recortar la forma.', icon: 'Scissors' },
      { name: 'Racle', detail: 'O una tarjeta plástica rígida.', icon: 'CreditCard' },
      { name: 'Tinta serigráfica al agua', detail: 'Un color.', icon: 'Palette' },
      { name: 'Cinta de enmascarar', detail: 'Para sellar los bordes.', icon: 'StickyNote' },
      { name: 'Papel', detail: 'Varias hojas para imprimir.', icon: 'FileText' },
    ],
    workspaceTips: [
      'Recuerda cuál fue el cuadro de tu escala que más te gustó: esa es la presión que vas a usar.',
      'Ten agua y un trapo a mano: la tinta seca rápido en la malla.',
      'Prepara varias hojas: la primera impresión casi siempre es de prueba.',
    ],
    tutorial: {
      title: 'Estampa una forma propia',
      goal: 'Recortar una plantilla con tu propia forma e imprimirla varias veces con la presión correcta.',
      steps: [
        { title: 'Dibuja tu forma', instruction: 'En el papel de la plantilla, dibuja una forma sencilla de unos 8 cm: una estrella, una hoja o un corazón.', tip: 'Formas simples, sin partes muy finas: así la tinta pasa pareja.', expected: 'Una forma sencilla dibujada en el centro del papel.' },
        { title: 'Recorta la plantilla', instruction: 'Recorta la forma por dentro. El papel con el hueco es tu plantilla.', tip: 'Deja al menos 5 cm de papel alrededor de la forma.', expected: 'Un papel con tu forma hueca en el centro.' },
        { title: 'Prepara el marco', instruction: 'Pon la plantilla debajo de la malla, centrada, y sella los bordes del marco con cinta.', tip: 'Revisa que la plantilla quede bien plana contra la malla.', expected: 'El marco listo, con la forma bajo la malla.' },
        { title: 'Imprime', instruction: 'Pon una línea de tinta arriba y arrastra con el racle hacia ti, con la presión que mejor te funcionó en la escala. Levanta el marco con cuidado.', tip: 'Un solo arrastre firme y parejo funciona mejor que varios.', expected: 'Tu forma impresa en el papel.' },
        { title: 'Repite y compara', instruction: 'Imprime tu forma en dos o tres hojas más. Compáralas y elige la mejor. Lava el marco enseguida.', tip: 'Anota qué presión usaste en la mejor: es tu “receta”.', expected: 'Varias impresiones de tu forma, y una favorita.' },
      ],
    },
    questions: [
      '¿Por qué mi forma salió incompleta?',
      '¿Por qué los bordes salieron borrosos o corridos?',
      '¿Por qué se perdieron las puntas de mi forma?',
      '¿Cuánta tinta debo poner?',
    ],
    photoTip: 'Cuando la tinta seque, tómale una foto de frente a tu mejor impresión.',
    topics: {
      tapada: ['incomplet', 'no pasa', 'tapad', 'seca', 'falta', 'hueco', 'blanco'],
      corrida: ['borros', 'corri', 'corre', 'doble', 'movi', 'mancha', 'borde'],
      forma: ['punta', 'detalle', 'forma', 'pierde', 'pequeñ', 'fina'],
    },
    feedback: {
      tapada: {
        diff: ['Cuando la forma sale incompleta, puede ser que la tinta se secó en la malla o que el arrastre fue muy suave.', 'También pasa si la plantilla se arrugó y no tocó bien la malla.'],
        recs: ['Trabaja rápido y limpia la malla entre impresiones si notas tinta seca.', 'Usa la presión de tu cuadro favorito de la escala, sin miedo.', 'Revisa que la plantilla quede plana antes de imprimir.'],
      },
      corrida: {
        diff: ['Los bordes se corren cuando hay demasiada tinta o cuando el marco se mueve al imprimir.', 'Si arrastras dos veces, la segunda pasada puede duplicar el borde.'],
        recs: ['Pide a alguien que sostenga el marco, o fíjalo con cinta a la mesa.', 'Haz un solo arrastre firme.', 'Usa menos tinta: una línea delgada alcanza.'],
      },
      forma: {
        diff: ['Las puntas finas se pierden porque la tinta no alcanza a pasar por espacios tan angostos.', 'Formas muy pequeñas se llenan de tinta y pierden su silueta.'],
        recs: ['Haz las puntas un poco más gruesas en la plantilla.', 'Prueba con una forma más grande, de unos 10 cm.', 'Recorta con cúter para que los bordes queden limpios.'],
      },
      general: {
        diff: ['Pasar de un cuadrado a una forma propia pone a prueba todo lo aprendido: presión, tinta y plantilla.', 'Es normal que la primera impresión salga de prueba.'],
        recs: ['Imprime siempre una prueba en papel reciclado.', 'Anota tu “receta”: cantidad de tinta y presión.', 'Prueba la misma forma en otro color.'],
      },
    },
    next: [
      { title: 'Impresión en tela', description: 'Imprime tu forma sobre una bolsa de tela o una camiseta, usando tinta para textil.', duration: '45 min' },
      { title: 'Dos colores en registro', description: 'Imprime tu forma en un color y luego un detalle encima en otro color.', duration: '60 min' },
    ],
  },
}

// Devuelve la técnica "lista para usar" con el ejercicio elegido (1 o 2).
// Las pantallas no necesitan saber cuál es: reciben el mismo tipo de objeto.
export function withExercise(technique, n = 1) {
  if (n !== 2 || !exercises2[technique.id]) {
    return { ...technique, exerciseNum: 1, exerciseTitle: 'Escala de cinco tonos', analyzable: true }
  }
  const ex = exercises2[technique.id]
  return {
    ...technique,
    exerciseNum: 2,
    exerciseTitle: ex.short,
    analyzable: false,
    level: ex.level,
    duration: ex.duration,
    summary: ex.summary,
    materials: ex.materials,
    workspaceTips: ex.workspaceTips,
    tutorial: ex.tutorial,
    questions: ex.questions,
    photoTip: ex.photoTip,
    topics: ex.topics,
    feedback: ex.feedback,
    next: ex.next,
  }
}
