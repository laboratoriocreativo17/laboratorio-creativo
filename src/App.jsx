import { useEffect, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Welcome from './screens/Welcome.jsx'
import TechniqueSelect from './screens/TechniqueSelect.jsx'
import Materials from './screens/Materials.jsx'
import Tutorial from './screens/Tutorial.jsx'
import ShareProgress from './screens/ShareProgress.jsx'
import Analyzing from './screens/Analyzing.jsx'
import Feedback from './screens/Feedback.jsx'
import Completed from './screens/Completed.jsx'
import Community, { exerciseName } from './screens/Community.jsx'
import { useCommunity, shrinkImage, timeLabel } from './lib/community.js'
import VoicePanel from './components/VoicePanel.jsx'
import { analyzeImage, createSampleImage } from './lib/analyzeImage.js'
import { useVoice, voiceSupport, earcon } from './lib/voice.js'
import { screenScript, globalCommands, findCommand, helpText } from './lib/voiceScript.js'
import { buildFeedback } from './lib/buildFeedback.js'
import { getTechnique } from './data/techniques.js'
import { withExercise } from './data/exercises2.js'
import { exercise2Sample } from './lib/sampleArt.jsx'

// Orden del recorrido. "analyzing" es una pantalla de transición.
const SCREENS = ['welcome', 'technique', 'materials', 'tutorial', 'share', 'analyzing', 'feedback', 'done']

export default function App() {
  const [screen, setScreen] = useState('welcome')
  const [techniqueId, setTechniqueId] = useState('grafito')
  const [exerciseNum, setExerciseNum] = useState(1)
  const technique = withExercise(getTechnique(techniqueId), exerciseNum)
  const [tutorialStep, setTutorialStep] = useState(0)
  const [image, setImage] = useState(null) // data URL
  const [question, setQuestion] = useState('')
  const [metrics, setMetrics] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [attempts, setAttempts] = useState(1)
  const mainRef = useRef(null)

  // Comunidad
  const [view, setView] = useState('learn') // 'learn' | 'community'
  const community = useCommunity()
  const [filter, setFilterState] = useState('todas')
  const [shown, setShown] = useState(6)
  const [draft, setDraft] = useState(null)
  const [publishing, setPublishing] = useState(false)
  const readOffsetRef = useRef(0)
  const list = filter === 'todas' ? community.posts : community.posts.filter((p) => p.techniqueId === filter)
  const setFilter = (f) => { setFilterState(f); setShown(6); readOffsetRef.current = 0 }

  // Al cambiar de pantalla, vuelve arriba y lleva el foco al título (lectores de pantalla).
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const h = mainRef.current?.querySelector('h1, h2')
    if (h) {
      h.setAttribute('tabindex', '-1')
      h.focus({ preventScroll: true })
    } else {
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [screen, tutorialStep, view])

  const go = (s) => { setView('learn'); setScreen(s) }

  const openComposer = (prefill = {}) => {
    setDraft({
      image: prefill.image || null,
      techniqueId: prefill.techniqueId || techniqueId,
      exercise: prefill.exercise || exerciseNum,
      text: '',
      author: community.me || '',
    })
    setView('community')
  }
  const shareFromPractice = () => openComposer({ image, techniqueId, exercise: exerciseNum })

  const publish = async () => {
    if (!draft?.image) return
    setPublishing(true)
    const img = await shrinkImage(draft.image)
    community.addPost({ image: img, techniqueId: draft.techniqueId, exercise: draft.exercise, text: draft.text.trim(), author: draft.author })
    setPublishing(false)
    setDraft(null)
    setFilter('todas')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return true
  }

  const startAnalysis = async () => {
    go('analyzing')
    let m = null
    // La lectura automática solo sabe medir la escala de cinco cuadros (ejercicio 1).
    if (technique.analyzable) {
      try {
        m = await analyzeImage(image)
      } catch {
        m = null
      }
    }
    setMetrics(m)
    setFeedback(buildFeedback(technique, question, m))
    // Pequeña espera para que la transición se perciba (simulación).
    setTimeout(() => go('feedback'), 3200)
  }

  const practiceAgain = () => {
    setImage(null)
    setQuestion('')
    setMetrics(null)
    setFeedback(null)
    setTutorialStep(0)
    setAttempts((a) => a + 1)
    go('tutorial')
  }

  const restart = () => {
    setImage(null)
    setQuestion('')
    setMetrics(null)
    setFeedback(null)
    setTutorialStep(0)
    setAttempts(1)
    go('welcome')
  }

  /* ---------------- Asistente de voz ---------------- */
  const [dictating, setDictating] = useState(false)
  const dictatingRef = useRef(false)
  const rawRef = useRef('')
  const justEnabledRef = useRef(false)
  const prevImageRef = useRef(image)

  const chooseExercise = (n) => {
    setExerciseNum(n)
    setTutorialStep(0)
    setImage(null)
    setQuestion('')
    setMetrics(null)
    setFeedback(null)
    setAttempts(1)
  }

  const startExercise2 = () => {
    chooseExercise(2)
    go('materials')
  }

  const chooseTechnique = (id) => {
    setExerciseNum(1)
    setTechniqueId(id)
    setTutorialStep(0)
    setAttempts(1)
    setImage(null)
    setQuestion('')
    go('materials')
  }

  const setDictation = (on) => {
    dictatingRef.current = on
    setDictating(on)
  }

  const questionFromVoice = (raw) => {
    let q = raw.replace(/^\s*(mi pregunta es|mi pregunta|pregunta|quiero preguntar|tengo una duda|mi duda es)[\s,:]*/i, '').trim()
    if (!q) return voice.speak('No alcancé a escuchar tu pregunta. Intenta de nuevo.')
    q = q.charAt(0).toUpperCase() + q.slice(1)
    if (!/[?.!]$/.test(q)) q = (q.startsWith('¿') ? '' : '¿') + q + '?'
    setQuestion(q.slice(0, 400))
    voice.speak(`Anoté tu pregunta: ${q} ${image ? 'Di “analizar” cuando quieras.' : 'Ahora agrega una foto: di “subir foto” o “foto de ejemplo”.'}`)
  }

  const actions = {
    go,
    chooseTechnique,
    startTutorial: () => { setTutorialStep(0); go('tutorial') },
    setStep: (n) => setTutorialStep(n),
    backToTutorial: () => { setTutorialStep(4); go('tutorial') },
    analyze: () => (image ? startAnalysis() : voice.speak('Primero necesitas una foto. Di “subir foto” o “foto de ejemplo”.')),
    practiceAgain,
    home: restart,
    setQuestion,
    setQuestionFromVoice: () => questionFromVoice(rawRef.current),
    startDictation: () => { setDictation({ kind: 'question' }); voice.speak('Te escucho. Di tu pregunta. Para cancelar, di “cancelar”.') },
    useSample: () => setImage(technique.analyzable ? createSampleImage(technique) : exercise2Sample(technique)),
    chooseExercise: (n) => { chooseExercise(n); voice.speak(`Listo, elegiste el ejercicio ${n}: ${withExercise(getTechnique(techniqueId), n).exerciseTitle}.`) },
    startExercise2,
    removeImage: () => { setImage(null); voice.speak('Quité la foto. Di “subir foto” o “foto de ejemplo” para agregar otra.') },
    focusUpload: () => {
      const b = document.getElementById('btn-elegir-foto')
      if (b) {
        b.focus()
        b.classList.add('voice-target')
        setTimeout(() => b.classList.remove('voice-target'), 6000)
      }
      voice.speak('Listo, dejé seleccionado el botón para elegir tu foto. Presiona la tecla Enter, o tócalo, para abrir tus fotos o la cámara. El navegador pide ese toque por seguridad.')
    },
    speak: (t) => voice.speak(t),
    stop: () => voice.stop(),
    repeat: () => voice.speak(script.narration),
    help: () => voice.speak(helpText(script.commands, global)),
    slower: () => { const r = voice.setRate(voice.rate - 0.2); voice.speak(`Listo, ahora hablo a velocidad ${r.toFixed(1)}.`) },
    faster: () => { const r = voice.setRate(voice.rate + 0.2); voice.speak(`Listo, ahora hablo a velocidad ${r.toFixed(1)}.`) },
    disable: () => toggleVoice(),

    // Comunidad
    openCommunity: () => setView('community'),
    backToLearn: () => setView('learn'),
    setFilter: (id) => {
      setFilter(id)
      const n = id === 'todas' ? community.posts.length : community.posts.filter((p) => p.techniqueId === id).length
      const name = id === 'todas' ? 'todas las técnicas' : getTechnique(id).name.toLowerCase()
      voice.speak(`Mostrando ${name}: ${n} ${n === 1 ? 'publicación' : 'publicaciones'}. ` + postsSummary(id === 'todas' ? community.posts : community.posts.filter((p) => p.techniqueId === id), 0))
    },
    readPost: (n) => {
      const p = list[n - 1]
      if (!p) return voice.speak(`No hay publicación ${n}. Hay ${list.length}.`)
      if (n > shown) setShown(n)
      const coms = p.comments.length
        ? `Comentarios: ${p.comments.map((c) => `${c.author} dice: ${c.text}`).join('. ')}.`
        : 'Todavía no tiene comentarios.'
      voice.speak(`Publicación ${n}. ${p.author} ${p.author === 'Tú' ? 'compartiste' : 'compartió'} ${exerciseName(p.techniqueId, p.exercise)}, de ${getTechnique(p.techniqueId).name.toLowerCase()}, ${timeLabel(p)}. ${p.seed ? 'Es una publicación de ejemplo. ' : ''}${p.text ? (/[.!?]$/.test(p.text) ? p.text : p.text + '.') : ''} Tiene ${p.likeCount} me gusta. ${coms} Di “me gusta ${n}” o “comentar ${n}”.`)
    },
    likePost: (n) => {
      const p = list[n - 1]
      if (!p) return voice.speak(`No hay publicación ${n}.`)
      community.toggleLike(p.id)
      voice.speak(p.liked ? `Quitaste tu me gusta de la publicación de ${p.author}.` : `Le diste me gusta a la publicación de ${p.author}.`)
    },
    commentPost: (n) => {
      const p = list[n - 1]
      if (!p) return voice.speak(`No hay publicación ${n}.`)
      setDictation({ kind: 'comment', postId: p.id, author: p.author })
      voice.speak(`Te escucho. Di tu comentario para ${p.author}. Para cancelar, di “cancelar”.`)
    },
    morePosts: () => {
      const from = readOffsetRef.current + 3
      if (from >= list.length) { readOffsetRef.current = 0; return voice.speak('Ya no hay más publicaciones. Di “repetir” para escuchar desde el principio.') }
      readOffsetRef.current = from
      setShown(Math.max(shown, from + 3))
      voice.speak(postsSummary(list, from))
    },
    openComposerVoice: () => {
      openComposer(image ? { image, techniqueId, exercise: exerciseNum } : {})
      voice.speak(image
        ? 'Abrí el formulario para compartir y ya puse la foto de tu práctica. Si quieres, di “mi descripción es” y cuenta cómo te fue. Cuando quieras, di “publicar”.'
        : 'Abrí el formulario para compartir. Primero necesitas una foto: di “subir foto” o “foto de ejemplo”. Luego di “publicar”.')
    },
    draftSample: () => {
      if (!draft) return voice.speak('Primero di “compartir mi ejercicio”.')
      const t = withExercise(getTechnique(draft.techniqueId), draft.exercise)
      setDraft({ ...draft, image: t.analyzable ? createSampleImage(t) : exercise2Sample(t) })
      voice.speak('Listo, puse una foto de ejemplo. Di “publicar” cuando quieras.')
    },
    draftPractice: () => {
      if (!draft) return voice.speak('Primero di “compartir mi ejercicio”.')
      if (!image) return voice.speak('Todavía no tienes una foto de tu práctica.')
      setDraft({ ...draft, image })
      voice.speak('Listo, puse la foto de tu práctica.')
    },
    draftFocusPhoto: () => {
      const b = document.getElementById('btn-foto-comunidad')
      if (b) { b.focus(); b.classList.add('voice-target'); setTimeout(() => b.classList.remove('voice-target'), 6000) }
      voice.speak('Dejé seleccionado el botón para elegir tu foto. Presiona Enter, o tócalo, para abrir tus fotos o la cámara.')
    },
    draftCaption: (raw) => {
      if (!draft) return voice.speak('Primero di “compartir mi ejercicio”.')
      if (raw === undefined) { setDictation({ kind: 'caption' }); return voice.speak('Te escucho. Cuéntame sobre tu ejercicio.') }
      captionFromVoice(raw)
    },
    captionFromRaw: () => captionFromVoice(rawRef.current),
    publish: async () => {
      if (!draft) return voice.speak('Primero di “compartir mi ejercicio”.')
      if (!draft.image) return voice.speak('Falta la foto. Di “subir foto” o “foto de ejemplo”.')
      await publish()
      voice.speak('¡Listo! Publicaste tu ejercicio. Ahora es la publicación 1 de la comunidad.')
    },
    cancelDraft: () => { setDraft(null); voice.speak('Listo, cancelé la publicación.') },
    shareFromPractice: () => { shareFromPractice(); voice.speak('Abrí la comunidad con la foto de tu práctica. Di “publicar” para compartirla, o “mi descripción es” y cuenta cómo te fue.') },
  }

  function postsSummary(items, from) {
    const part = items.slice(from, from + 3)
    if (!part.length) return 'No hay publicaciones todavía. Di “compartir mi ejercicio” para ser la primera persona.'
    return part.map((p, i) => `${from + i + 1}: ${p.author} ${p.author === 'Tú' ? 'compartiste' : 'compartió'} ${exerciseName(p.techniqueId, p.exercise)}, de ${getTechnique(p.techniqueId).name.toLowerCase()}. ${p.likeCount} me gusta y ${p.comments.length} ${p.comments.length === 1 ? 'comentario' : 'comentarios'}.`).join(' ') +
      (items.length > from + 3 ? ' Di “más publicaciones” para escuchar otras.' : '')
  }

  function captionFromVoice(raw) {
    const t = raw.replace(/^\s*(mi descripci[oó]n es|descripci[oó]n|quiero contar que)[\s,:]*/i, '').trim()
    if (!t) return voice.speak('No alcancé a escucharte. Intenta de nuevo.')
    const text = t.charAt(0).toUpperCase() + t.slice(1)
    setDraft((d) => (d ? { ...d, text: text.slice(0, 400) } : d))
    voice.speak(`Anoté: ${text}. Di “publicar” cuando quieras.`)
  }

  const script = screenScript({ screen: view === 'community' ? 'community' : screen, technique, step: tutorialStep, image, question, feedback, metrics, attempts, list, filter, draft, postsSummary }, actions)
  const global = globalCommands(actions)

  const onHeard = (alts, info) => {
    rawRef.current = info.raw || alts[0]
    if (dictatingRef.current) {
      const d = dictatingRef.current
      setDictation(false)
      if (['cancelar', 'cancela', 'olvidalo', 'nada'].includes(alts[0])) return voice.speak('Listo, cancelé.')
      earcon('ok')
      if (d.kind === 'comment') {
        community.addComment(d.postId, rawRef.current.charAt(0).toUpperCase() + rawRef.current.slice(1), community.me || '')
        return voice.speak(`Listo, comentaste en la publicación de ${d.author}: ${rawRef.current}`)
      }
      if (d.kind === 'caption') return captionFromVoice(rawRef.current)
      return questionFromVoice(rawRef.current)
    }
    const found = findCommand(alts, [...script.commands, ...global])
    if (found) {
      earcon('ok')
      voice.stop()
      found.cmd.run(found.arg)
    } else if (!info.whileSpeaking) {
      earcon('miss')
      voice.speak('No te entendí bien. Di “ayuda” para saber qué puedes decir, o “repetir” para escuchar de nuevo.')
    }
  }

  const voice = useVoice(onHeard)

  const toggleVoice = () => {
    if (voice.enabled) {
      setDictation(false)
      voice.disable()
      voice.speak('Asistente de voz desactivado. Para activarlo otra vez, presiona Alt más V.')
    } else {
      // En celulares la voz solo arranca si la primera frase sale en el mismo toque: por eso hablamos aquí mismo.
      justEnabledRef.current = true
      voice.enable()
      const intro = voiceSupport.listen
        ? 'Asistente de voz activado. Te leeré cada pantalla y puedes hablarme con palabras sencillas. Si el navegador te pide permiso para usar el micrófono, acéptalo. Cuando termine de hablar sonará un tono corto: ese es tu turno para hablar. Para que deje de hablar antes, di “silencio” o presiona Escape. '
        : 'Asistente de voz activado. Este navegador no permite comandos por voz, pero te leeré cada pantalla. Para usar comandos de voz, abre la página en Chrome, Edge o Safari. '
      voice.speak(intro + script.narration)
    }
  }

  // Lee cada pantalla (y cada paso del tutorial) cuando el asistente está activo.
  useEffect(() => {
    if (!voice.enabled) return
    if (justEnabledRef.current) { justEnabledRef.current = false; return } // ya se leyó al activar
    const t = setTimeout(() => voice.speak(script.narration), 450)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, tutorialStep, view, voice.enabled])

  // Aviso cuando llega una foto (subida o de ejemplo).
  useEffect(() => {
    const prev = prevImageRef.current
    prevImageRef.current = image
    if (!voice.enabled || screen !== 'share' || !image || prev === image) return
    voice.speak(
      'Foto lista. ' +
        (question.trim() ? 'Di “analizar” cuando quieras.' : 'Si quieres, haz una pregunta diciendo “mi pregunta es” y tu pregunta. O di “analizar” para recibir tus consejos.'),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [image])

  // Atajos de teclado: Alt+V activa/apaga la voz, Escape la silencia, Alt+R repite.
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey && e.code === 'KeyV') { e.preventDefault(); toggleVoice() }
      else if (e.altKey && e.code === 'KeyR' && voice.enabled) { e.preventDefault(); voice.speak(script.narration) }
      else if (e.key === 'Escape' && voice.speaking) { voice.stop() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className={`app ${voice.enabled ? 'voice-on' : ''}`}>
      <Header screen={screen} view={view} onView={setView} onHome={restart} screens={SCREENS} voiceOn={voice.enabled} onToggleVoice={toggleVoice} />
      <main ref={mainRef} tabIndex={-1} className="main" key={view === 'community' ? 'community' : screen}>
        {view === 'community' && (
          <Community
            community={community}
            list={list}
            filter={filter}
            setFilter={setFilter}
            shown={shown}
            setShown={setShown}
            draft={draft}
            setDraft={setDraft}
            practiceImage={image}
            onOpenComposer={openComposer}
            onPublish={publish}
            publishing={publishing}
            onBackToLearn={() => setView('learn')}
          />
        )}
        {view === 'learn' && <>
        {screen === 'welcome' && <Welcome onStart={() => go('technique')} voiceOn={voice.enabled} onToggleVoice={toggleVoice} />}
        {screen === 'technique' && (
          <TechniqueSelect onBack={() => go('welcome')} onChoose={chooseTechnique} />
        )}
        {screen === 'materials' && (
          <Materials technique={technique} exerciseNum={exerciseNum} onChooseExercise={chooseExercise} onBack={() => go('technique')} onReady={() => { setTutorialStep(0); go('tutorial') }} />
        )}
        {screen === 'tutorial' && (
          <Tutorial
            technique={technique}
            step={tutorialStep}
            setStep={setTutorialStep}
            attempts={attempts}
            onBack={() => go('materials')}
            onFinish={() => go('share')}
          />
        )}
        {screen === 'share' && (
          <ShareProgress
            technique={technique}
            image={image}
            setImage={setImage}
            question={question}
            setQuestion={setQuestion}
            onBack={() => { setTutorialStep(4); go('tutorial') }}
            onAnalyze={startAnalysis}
          />
        )}
        {screen === 'analyzing' && <Analyzing image={image} technique={technique} />}
        {screen === 'feedback' && feedback && (
          <Feedback
            technique={technique}
            image={image}
            question={question}
            metrics={metrics}
            feedback={feedback}
            onPracticeAgain={practiceAgain}
            onExercise2={startExercise2}
            onShare={shareFromPractice}
            onFinish={() => go('done')}
          />
        )}
        {screen === 'done' && (
          <Completed technique={technique} onShare={shareFromPractice} onExercise2={startExercise2} onOtherTechnique={() => go('technique')} image={image} feedback={feedback} attempts={attempts} onPracticeAgain={practiceAgain} onHome={restart} />
        )}
        </>}
      </main>
      <VoicePanel
        voice={voice}
        commands={script.commands}
        global={global}
        dictating={dictating}
        onRepeat={() => voice.speak(script.narration)}
        onHelp={() => voice.speak(helpText(script.commands, global))}
        onClose={toggleVoice}
      />
      <footer className="footer">
        Prototipo de demostración · Laboratorio Creativo · La retroalimentación de IA es simulada
      </footer>
    </div>
  )
}
