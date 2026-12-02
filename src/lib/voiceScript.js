// Guion del asistente de voz: qué se lee en cada pantalla y qué comandos se entienden.
// Los comandos se comparan con lo que dijo la persona ya normalizado (sin tildes ni signos).
import { techniques } from '../data/techniques.js'

const has = (t, phrase) => (' ' + t + ' ').includes(' ' + phrase + ' ')
const hasAny = (t, phrases) => phrases.some((p) => has(t, p))

const NUM = {
  '1': 1, uno: 1, una: 1, primero: 1, primera: 1, primer: 1,
  '2': 2, dos: 2, segundo: 2, segunda: 2,
  '3': 3, tres: 3, tercero: 3, tercera: 3, tercer: 3,
  '4': 4, cuatro: 4, cuarto: 4, cuarta: 4,
  '5': 5, cinco: 5, quinto: 5, quinta: 5,
  '6': 6, seis: 6, sexto: 6, sexta: 6,
}
function numberIn(t, words) {
  const m = t.match(new RegExp(`\\b(?:${words.join('|')})\\s+(?:numero\\s+)?(\\w+)`))
  return m ? NUM[m[1]] || null : null
}

const TECH_ALIASES = {
  grafito: ['grafito', 'grafitos', 'grafico', 'graffiti', 'grafiti', 'grafica', 'lapiz', 'lapices', 'dibujo con grafito', 'dibujo'],
  acuarela: ['acuarela', 'acuarelas'],
  cafe: ['cafe', 'pintura con cafe'],
  puntillismo: ['puntillismo', 'puntillista', 'puntillado', 'puntos', 'puntismo'],
  estencil: ['estencil', 'stencil', 'estensil', 'extensil', 'esten sil', 'esencial', 'estencilado', 'plantilla'],
  serigrafia: ['serigrafia', 'cerigrafia', 'seri grafia', 'serigrafias', 'sergio grafia'],
}
function techniqueIn(t) {
  for (const [id, aliases] of Object.entries(TECH_ALIASES)) if (hasAny(t, aliases)) return id
  const n = numberIn(t, ['opcion', 'tecnica', 'numero', 'la'])
  return n && techniques[n - 1] ? techniques[n - 1].id : null
}

const minutes = (d) => d.replace('–', ' a ').replace('min', 'minutos')
const list = (items) => items.map((x, i) => `${i + 1}: ${x}`).join(' ')
const sentence = (s) => (/[.!?]$/.test(s.trim()) ? s.trim() : s.trim() + '.')

/* ------------------------------------------------------------------ */
/* Comandos que funcionan en cualquier pantalla                        */
/* ------------------------------------------------------------------ */
export function globalCommands(a) {
  return [
    { say: '“ayuda” para saber qué puedes decir', phrases: ['ayuda', 'que puedo decir', 'comandos', 'opciones', 'que hago', 'no se que hacer'], run: () => a.help() },
    { say: '“repetir” para volver a escuchar la pantalla', phrases: ['repetir', 'repite', 'repitelo', 'otra vez', 'de nuevo', 'leer', 'lee', 'leer pantalla', 'donde estoy', 'que dice'], run: () => a.repeat() },
    { say: '“silencio” para que deje de hablar', phrases: ['silencio', 'callate', 'basta', 'detente'], run: () => a.stop() },
    { say: '“más despacio” o “más rápido”', phrases: ['mas despacio', 'mas lento', 'habla mas lento', 'despacio'], run: () => a.slower() },
    { phrases: ['mas rapido', 'habla mas rapido', 'rapido'], run: () => a.faster() },
    { say: '“comunidad” para ver lo que comparten otras personas', phrases: ['comunidad', 'ir a la comunidad', 'ver la comunidad', 'abrir comunidad', 'abrir la comunidad'], run: () => a.openCommunity() },
    { say: '“ir al inicio” para empezar de cero', phrases: ['ir al inicio', 'volver al inicio', 'pantalla de inicio', 'inicio'], run: () => a.home() },
    { say: '“desactivar voz” para apagar el asistente', phrases: ['desactivar voz', 'apagar voz', 'desactivar asistente', 'apagar asistente', 'desactivar el asistente', 'apagar el asistente'], run: () => a.disable() },
  ]
}

/* ------------------------------------------------------------------ */
/* Lectura y comandos de cada pantalla                                 */
/* ------------------------------------------------------------------ */
export function screenScript(s, a) {
  const t = s.technique
  switch (s.screen) {
    case 'welcome':
      return {
        narration:
          'Te damos la bienvenida a Laboratorio Creativo. Aquí aprendes técnicas de arte a mano, como grafito, acuarela, pintura con café, puntillismo, esténcil y serigrafía, a tu ritmo y con consejos de una inteligencia artificial que te acompaña. ' +
          'Funciona así: aprendes con pasos cortos, practicas en papel, compartes una foto de tu resultado y recibes consejos. ' +
          'Di “comenzar” para elegir una técnica. Si necesitas ayuda en cualquier momento, di “ayuda”.',
        commands: [
          { say: '“comenzar” para elegir una técnica', phrases: ['comenzar', 'empezar', 'iniciar', 'comienza', 'empieza', 'vamos', 'listo', 'dale', 'comenzar mi primera practica'], run: () => a.go('technique') },
        ],
      }

    case 'technique':
      return {
        narration:
          'Elige una técnica. Todas empiezan con el mismo ejercicio: una escala de cinco cuadros que va de lo más suave a lo más intenso. Hay seis opciones. ' +
          techniques.map((x, i) => `${i + 1}: ${x.name}, ${minutes(x.duration)}.`).join(' ') +
          ' Di el nombre de la técnica para elegirla, por ejemplo “grafito”. Para saber más de una, di “qué es” y el nombre, por ejemplo “qué es acuarela”.',
        commands: [
          {
            say: '“qué es” y el nombre de una técnica, para saber más',
            match: (x) => (/\b(que es|que son|describe|describir|cuentame|mas sobre|detalles|de que se trata|info)\b/.test(x) ? techniqueIn(x) : null),
            run: (id) => {
              const tech = techniques.find((y) => y.id === id)
              a.speak(`${tech.name}. ${tech.description} Nivel ${tech.level.toLowerCase()}, dura de ${minutes(tech.duration)}. Necesitas: ${tech.materials.map((m) => m.name).join(', ')}. Di “${TECH_ALIASES[id][0]}” para elegirla.`)
            },
          },
          { say: 'el nombre de la técnica para elegirla', match: (x) => techniqueIn(x), run: (id) => a.chooseTechnique(id) },
          { say: '“volver” para regresar a la bienvenida', phrases: ['volver', 'atras', 'regresar'], run: () => a.go('welcome') },
        ],
      }

    case 'materials':
      return {
        narration:
          `Elegiste ${t.name}. Hay dos ejercicios: el 1, escala de cinco tonos, y el 2, ${t.exerciseNum === 2 ? t.exerciseTitle.toLowerCase() : t.next[0].title.toLowerCase()}. ` +
          `Tienes elegido el ejercicio ${t.exerciseNum}. Para cambiar, di “ejercicio 1” o “ejercicio 2”. ` +
          `Para este ejercicio vas a necesitar ${t.materials.length} materiales. ` +
          t.materials.map((m) => `${m.name}: ${sentence(m.detail)}`).join(' ') +
          ' Para preparar tu espacio: ' + t.workspaceTips.map(sentence).join(' ') +
          ' Cuando tengas todo a mano, di “listo”. Para cambiar de técnica, di “cambiar técnica”.',
        commands: [
          { say: '“ejercicio 1” o “ejercicio 2” para elegir', match: (x) => { const n = numberIn(x, ['ejercicio']); return n === 1 || n === 2 ? n : null }, run: (n) => a.chooseExercise(n) },
          { say: '“listo” para empezar el tutorial', phrases: ['listo', 'estoy listo', 'estoy lista', 'comenzar', 'empezar', 'siguiente', 'continuar', 'tengo todo'], run: () => a.startTutorial() },
          { say: '“materiales” para escuchar solo la lista', phrases: ['materiales', 'leer materiales', 'que necesito'], run: () => a.speak(`Necesitas: ${t.materials.map((m) => m.name).join(', ')}.`) },
          { say: '“espacio” para los consejos de cómo preparar tu mesa', phrases: ['espacio', 'preparar espacio', 'prepara tu espacio', 'mesa'], run: () => a.speak(t.workspaceTips.map(sentence).join(' ')) },
          { say: '“cambiar técnica” para elegir otra', phrases: ['cambiar tecnica', 'cambiar de tecnica', 'otra tecnica', 'volver', 'atras', 'regresar'], run: () => a.go('technique') },
        ],
      }

    case 'tutorial': {
      const steps = t.tutorial.steps
      const st = steps[s.step]
      const last = s.step === steps.length - 1
      const intro = s.step === 0 ? `${t.tutorial.title}. Objetivo: ${sentence(t.tutorial.goal)} ` : ''
      return {
        narration:
          intro +
          `Paso ${s.step + 1} de ${steps.length}: ${st.title}. ${sentence(st.instruction)} Recomendación: ${sentence(st.tip)} Al terminar deberías tener: ${sentence(st.expected)} ` +
          (last ? 'Este es el último paso. Cuando acabes, di “terminé” para compartir tu avance.' : 'Tómate tu tiempo. Cuando termines, di “siguiente”.'),
        commands: [
          {
            say: '“ir al paso” y un número, por ejemplo “ir al paso 3”',
            match: (x) => numberIn(x, ['paso']),
            run: (n) => (n >= 1 && n <= steps.length ? a.setStep(n - 1) : a.speak(`El tutorial tiene ${steps.length} pasos.`)),
          },
          { say: '“siguiente” para avanzar', phrases: ['siguiente', 'siguiente paso', 'continuar', 'avanzar', 'listo', 'termine', 'ya termine', 'hecho', 'compartir', 'compartir mi avance'], run: () => (last ? a.go('share') : a.setStep(s.step + 1)) },
          { say: '“anterior” para volver un paso', phrases: ['anterior', 'paso anterior', 'atras', 'volver', 'regresar', 'materiales'], run: () => (s.step === 0 ? a.go('materials') : a.setStep(s.step - 1)) },
          { say: '“consejo” para escuchar solo la recomendación', phrases: ['consejo', 'recomendacion', 'tip', 'ayudame'], run: () => a.speak(st.tip) },
          { say: '“resultado” para saber qué deberías lograr', phrases: ['resultado', 'resultado esperado', 'que debo lograr', 'como debe quedar', 'como deberia quedar'], run: () => a.speak(`Al terminar este paso deberías tener: ${st.expected}`) },
          { say: '“objetivo” para recordar la meta del ejercicio', phrases: ['objetivo', 'meta', 'para que sirve'], run: () => a.speak(t.tutorial.goal) },
        ],
      }
    }

    case 'share': {
      const qs = t.questions
      return {
        narration:
          `¡Lo lograste! Ahora comparte una foto de tu ${t.analyzable ? 'escala' : 'ejercicio'}. ` + t.photoTip + (t.analyzable ? ' Encuadra la franja para que ocupe casi toda la foto.' : '') + ' Si se te dificulta encuadrar, puedes pedirle a alguien que te ayude con la foto. ' +
          (s.image
            ? 'Ya tienes una foto lista. '
            : 'Di “subir foto” para elegirla o tomarla con la cámara, o “foto de ejemplo” para probar con una nuestra. ') +
          'Si tienes una duda, di “mi pregunta es” seguido de tu pregunta, o “ideas” para escuchar preguntas sugeridas. ' +
          (s.image ? 'Cuando quieras, di “analizar”.' : 'Cuando tengas la foto, di “analizar”.'),
        commands: [
          {
            say: '“idea” y un número para usar una pregunta sugerida',
            match: (x) => numberIn(x, ['idea', 'sugerencia', 'opcion', 'pregunta']),
            run: (n) => {
              if (!qs[n - 1]) return a.speak(`Hay ${qs.length} ideas. Di por ejemplo “idea 1”.`)
              a.setQuestion(qs[n - 1])
              a.speak(`Listo, tu pregunta es: ${qs[n - 1]} Di “analizar” cuando quieras.`)
            },
          },
          {
            say: '“mi pregunta es” y tu pregunta',
            match: (x) => {
              const m = x.match(/^(?:mi pregunta es|mi pregunta|pregunta|quiero preguntar|tengo una duda|mi duda es)\s+(.{4,})$/)
              return m ? m[1] : null
            },
            run: (q) => a.setQuestionFromVoice(q),
          },
          { say: '“dictar pregunta” para decirla con calma', phrases: ['dictar pregunta', 'hacer una pregunta', 'quiero preguntar', 'tengo una duda', 'escribir pregunta', 'pregunta', 'mi pregunta'], run: () => a.startDictation() },
          { say: '“ideas” para escuchar preguntas sugeridas', phrases: ['ideas', 'sugerencias', 'leer sugerencias', 'ideas para preguntar', 'ejemplos de preguntas'], run: () => a.speak(`Ideas para preguntar. ${list(qs)} Di “idea” y el número para usarla.`) },
          { say: '“leer mi pregunta”', phrases: ['leer mi pregunta', 'cual es mi pregunta', 'que pregunte'], run: () => a.speak(s.question.trim() ? `Tu pregunta es: ${s.question}` : 'Todavía no tienes una pregunta. Es opcional.') },
          { say: '“borrar pregunta”', phrases: ['borrar pregunta', 'quitar pregunta', 'sin pregunta'], run: () => { a.setQuestion(''); a.speak('Listo, borré la pregunta.') } },
          { say: '“foto de ejemplo” para probar con una nuestra', phrases: ['foto de ejemplo', 'usar ejemplo', 'ejemplo', 'usar una de ejemplo', 'imagen de ejemplo', 'no tengo foto'], run: () => a.useSample() },
          { say: '“subir foto” para elegir o tomar tu foto', phrases: ['subir foto', 'elegir foto', 'tomar foto', 'agregar foto', 'cargar foto', 'cambiar foto', 'foto', 'camara', 'subir'], run: () => a.focusUpload() },
          { say: '“quitar foto”', phrases: ['quitar foto', 'borrar foto', 'eliminar foto'], run: () => a.removeImage() },
          { say: '“analizar” para recibir tus consejos', phrases: ['analizar', 'analiza', 'analizar mi practica', 'enviar', 'revisar', 'revisa mi practica', 'listo'], run: () => a.analyze() },
          { say: '“volver” para regresar al tutorial', phrases: ['volver', 'atras', 'regresar', 'volver al tutorial'], run: () => a.backToTutorial() },
        ],
      }
    }

    case 'community': {
      const n = s.list.length
      const draftOpen = !!s.draft
      return {
        narration:
          'Comunidad. Aquí las personas comparten fotos de sus ejercicios y se dejan comentarios. Es una versión de prueba: las publicaciones de ejemplo son inventadas, y lo que publiques se guarda solo en este navegador. ' +
          (draftOpen
            ? 'Tienes abierto el formulario para compartir. ' + (s.draft.image ? 'Ya tiene foto. Di “publicar” o “mi descripción es” y cuenta cómo te fue. ' : 'Falta la foto: di “subir foto” o “foto de ejemplo”. ')
            : '') +
          `Hay ${n} ${n === 1 ? 'publicación' : 'publicaciones'}${s.filter !== 'todas' ? ' de esta técnica' : ''}. ` +
          s.postsSummary(s.list, 0) +
          ' Di “leer” y un número para escuchar una publicación con sus comentarios, por ejemplo “leer 1”. También: “me gusta 1”, “comentar 1”, el nombre de una técnica para filtrar, o “compartir mi ejercicio”.',
        commands: [
          ...(draftOpen
            ? [
                { say: '“mi descripción es” y lo que quieras contar', match: (x) => (/^(mi descripcion es|descripcion|quiero contar que)\s+.{3,}/.test(x) ? true : null), run: () => a.captionFromRaw() },
                { say: '“dictar descripción”', phrases: ['dictar descripcion', 'descripcion', 'escribir descripcion', 'agregar descripcion'], run: () => a.draftCaption() },
                { say: '“foto de mi práctica”', phrases: ['foto de mi practica', 'usar la foto de mi practica', 'mi foto'], run: () => a.draftPractice() },
                { say: '“foto de ejemplo”', phrases: ['foto de ejemplo', 'usar ejemplo', 'ejemplo'], run: () => a.draftSample() },
                { say: '“subir foto”', phrases: ['subir foto', 'elegir foto', 'tomar foto', 'cambiar foto', 'foto'], run: () => a.draftFocusPhoto() },
                { say: '“publicar”', phrases: ['publicar', 'publicalo', 'enviar', 'listo'], run: () => a.publish() },
                { say: '“cancelar”', phrases: ['cancelar', 'cancela', 'cerrar'], run: () => a.cancelDraft() },
              ]
            : []),
          { say: '“me gusta” y un número', match: (x) => { const m = x.match(/\bme gusta (?:la )?(?:publicacion )?(?:numero )?(\w+)/); return m ? NUM[m[1]] || null : null }, run: (k) => a.likePost(k) },
          { say: '“comentar” y un número para dejar un comentario', match: (x) => numberIn(x, ['comentar', 'comentario', 'comenta', 'comentar la', 'comentar publicacion']), run: (k) => a.commentPost(k) },
          { say: '“leer” y un número para escuchar una publicación', match: (x) => numberIn(x, ['leer', 'lee', 'publicacion', 'abrir', 'escuchar']), run: (k) => a.readPost(k) },
          { say: '“más publicaciones”', phrases: ['mas publicaciones', 'mas', 'siguientes', 'otras', 'ver mas'], run: () => a.morePosts() },
          { say: '“todas” para quitar el filtro', phrases: ['todas', 'todas las tecnicas', 'quitar filtro', 'ver todas'], run: () => a.setFilter('todas') },
          { say: 'el nombre de una técnica para filtrar', match: (x) => (/\b(numero|leer|publicacion|comentar|gusta)\b/.test(x) ? null : techniqueIn(x)), run: (id) => a.setFilter(id) },
          { say: '“compartir mi ejercicio” para publicar', phrases: ['compartir mi ejercicio', 'compartir', 'publicar mi ejercicio', 'nueva publicacion', 'subir mi ejercicio', 'quiero compartir'], run: () => (draftOpen ? a.speak('El formulario ya está abierto. Di “publicar” cuando quieras.') : a.openComposerVoice()) },
          { say: '“volver a aprender”', phrases: ['volver a aprender', 'aprender', 'volver', 'atras', 'salir de la comunidad'], run: () => a.backToLearn() },
        ],
      }
    }

    case 'analyzing':
      return { narration: 'Estamos revisando tu foto. Esto toma unos segundos.', commands: [] }

    case 'feedback': {
      const f = s.feedback
      if (!f) return { narration: '', commands: [] }
      const reading = s.metrics ? 'Así vemos tus cuadros. ' + f.checks.map((c) => c.text).join(' ') + ' ' : ''
      const seen = 'Lo que vemos. ' + f.observations.map(sentence).join(' ')
      const diffTitle = f.allGood && !f.fromQuestion ? 'Detalles para tener en cuenta' : 'Lo que puede estar pasando'
      const diff = `${diffTitle}. ` + f.difficulties.map(sentence).join(' ')
      const recs = 'Prueba esto la próxima vez. ' + list(f.recommendations.map(sentence))
      const next = `Tu próximo reto: ${f.nextExercise.title}. ${sentence(f.nextExercise.description)} Dura ${minutes(f.nextExercise.duration)}.`
      return {
        narration:
          'Tu acompañante revisó tu práctica. Recuerda que esta es una versión de prueba: ' +
          (s.metrics ? 'la lectura de tus cuadros sí sale de tu foto, y los consejos son ejemplos preparados por el equipo. ' : 'los consejos son ejemplos preparados por el equipo. ') +
          (s.question.trim() ? `Tu pregunta fue: ${sentence(s.question)} ` : '') +
          reading + f.opener + ' ' + seen + ' ' + diff + ' ' + recs + ' ' + next + ' ' + f.closing +
          ' Di “volver a practicar” para intentarlo de nuevo, o “finalizar”. También puedes pedir una parte, por ejemplo “consejos” o “próximo reto”.',
        commands: [
          { say: '“volver a practicar” para intentarlo de nuevo', phrases: ['volver a practicar', 'practicar de nuevo', 'practicar otra vez', 'repetir practica', 'repetir la practica', 'intentar de nuevo', 'intentarlo de nuevo', 'otro intento'], run: () => a.practiceAgain() },
          ...(t.exerciseNum === 1 ? [{ say: '“ejercicio 2” para pasar al siguiente ejercicio', phrases: ['ejercicio 2', 'ejercicio dos', 'siguiente ejercicio', 'segundo ejercicio', 'hacer el reto'], run: () => a.startExercise2() }] : []),
          { say: '“compartir” para publicar tu foto en la comunidad', phrases: ['compartir', 'compartir en la comunidad', 'publicar', 'publicar en la comunidad'], run: () => a.shareFromPractice() },
          { say: '“finalizar” para terminar tu práctica', phrases: ['finalizar', 'finalizar mi practica', 'terminar', 'termine', 'acabar'], run: () => a.go('done') },
          { say: '“mis cuadros” para escuchar cómo se ven', phrases: ['mis cuadros', 'cuadros', 'como se ven mis cuadros', 'lectura', 'foto', 'mi foto'], run: () => a.speak(reading || 'No pudimos leer bien tu foto, así que los consejos son generales.') },
          { say: '“lo que vemos”', phrases: ['lo que vemos', 'que ves', 'que vieron', 'observacion', 'observaciones'], run: () => a.speak(seen) },
          { say: '“lo que puede estar pasando”', phrases: ['lo que puede estar pasando', 'que puede estar pasando', 'dificultades', 'problemas', 'detalles', 'que paso'], run: () => a.speak(diff) },
          { say: '“consejos” para escuchar las recomendaciones', phrases: ['consejos', 'recomendaciones', 'prueba esto', 'que hago', 'como mejoro'], run: () => a.speak(recs) },
          { say: '“próximo reto”', phrases: ['proximo reto', 'reto', 'proximo ejercicio', 'siguiente reto', 'que sigue'], run: () => a.speak(next) },
        ],
      }
    }

    case 'done':
      return {
        narration:
          `¡Bien hecho! Terminaste el ejercicio ${t.exerciseNum} de ${t.name.toLowerCase()}. ` +
          (s.attempts > 1 ? `Llevas ${s.attempts} intentos: así es como se aprende. ` : '') +
          (s.feedback ? `Tu próximo reto sugerido es ${s.feedback.nextExercise.title}. ` : '') +
          (t.exerciseNum === 1 ? 'Di “ejercicio 2” para seguir con el siguiente ejercicio, o ' : 'Di ') + '“repetir práctica”, “otra técnica” o “ir al inicio”.',
        commands: [
          { say: '“repetir práctica”', phrases: ['repetir practica', 'repetir la practica', 'volver a practicar', 'practicar de nuevo', 'practicar otra vez', 'otro intento'], run: () => a.practiceAgain() },
          ...(t.exerciseNum === 1 ? [{ say: '“ejercicio 2” para seguir', phrases: ['ejercicio 2', 'ejercicio dos', 'siguiente ejercicio', 'segundo ejercicio'], run: () => a.startExercise2() }] : []),
          { say: '“otra técnica”', phrases: ['otra tecnica', 'probar otra tecnica', 'cambiar tecnica', 'nueva tecnica'], run: () => a.go('technique') },
        ],
      }

    default:
      return { narration: '', commands: [] }
  }
}

// Busca el primer comando que coincide con alguna de las alternativas escuchadas.
export function findCommand(alts, commands) {
  for (const t of alts) {
    for (const c of commands) {
      if (c.match) {
        const arg = c.match(t)
        if (arg !== null && arg !== undefined && arg !== false) return { cmd: c, arg }
      } else if (c.phrases && (c.phrases.includes(t) || c.phrases.some((p) => p.split(' ').length > 1 && has(t, p)) || (t.split(' ').length <= 3 && c.phrases.some((p) => has(t, p))))) {
        return { cmd: c, arg: undefined }
      }
    }
  }
  return null
}

export function helpText(commands, global) {
  const local = commands.filter((c) => c.say).map((c) => c.say)
  const glob = global.filter((c) => c.say).map((c) => c.say)
  return (
    (local.length ? 'En esta pantalla puedes decir: ' + local.join('; ') + '. ' : '') +
    'Y en cualquier momento: ' + glob.join('; ') + '. Habla después del tono corto: mientras yo hablo no te escucho, salvo si dices “silencio”. También puedes usar el teclado: Alt más V activa o apaga la voz, y Escape la silencia.'
  )
}
