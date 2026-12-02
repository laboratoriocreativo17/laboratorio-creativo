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
import VoicePanel from './components/VoicePanel.jsx'
import { analyzeImage, createSampleImage } from './lib/analyzeImage.js'
import { useVoice, voiceSupport, earcon } from './lib/voice.js'
import { screenScript, globalCommands, findCommand, helpText } from './lib/voiceScript.js'
import { buildFeedback } from './lib/buildFeedback.js'
import { getTechnique } from './data/techniques.js'

// Orden del recorrido. "analyzing" es una pantalla de transición.
const SCREENS = ['welcome', 'technique', 'materials', 'tutorial', 'share', 'analyzing', 'feedback', 'done']

export default function App() {
  const [screen, setScreen] = useState('welcome')
  const [techniqueId, setTechniqueId] = useState('grafito')
  const technique = getTechnique(techniqueId)
  const [tutorialStep, setTutorialStep] = useState(0)
  const [image, setImage] = useState(null) // data URL
  const [question, setQuestion] = useState('')
  const [metrics, setMetrics] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [attempts, setAttempts] = useState(1)
  const mainRef = useRef(null)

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
  }, [screen, tutorialStep])

  const go = (s) => setScreen(s)

  const startAnalysis = async () => {
    go('analyzing')
    let m = null
    try {
      m = await analyzeImage(image)
    } catch {
      m = null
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

  const chooseTechnique = (id) => {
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
    startDictation: () => { setDictation(true); voice.speak('Te escucho. Di tu pregunta. Para cancelar, di “cancelar”.') },
    useSample: () => setImage(createSampleImage(technique)),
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
  }

  const script = screenScript({ screen, technique, step: tutorialStep, image, question, feedback, metrics, attempts }, actions)
  const global = globalCommands(actions)

  const onHeard = (alts, info) => {
    rawRef.current = info.raw || alts[0]
    if (dictatingRef.current) {
      setDictation(false)
      if (['cancelar', 'cancela', 'olvidalo', 'nada'].includes(alts[0])) return voice.speak('Listo, cancelé la pregunta.')
      earcon('ok')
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
  }, [screen, tutorialStep, voice.enabled])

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
      <Header screen={screen} onHome={restart} screens={SCREENS} voiceOn={voice.enabled} onToggleVoice={toggleVoice} />
      <main ref={mainRef} tabIndex={-1} className="main" key={screen}>
        {screen === 'welcome' && <Welcome onStart={() => go('technique')} voiceOn={voice.enabled} onToggleVoice={toggleVoice} />}
        {screen === 'technique' && (
          <TechniqueSelect onBack={() => go('welcome')} onChoose={chooseTechnique} />
        )}
        {screen === 'materials' && (
          <Materials technique={technique} onBack={() => go('technique')} onReady={() => { setTutorialStep(0); go('tutorial') }} />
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
            onFinish={() => go('done')}
          />
        )}
        {screen === 'done' && (
          <Completed technique={technique} onOtherTechnique={() => go('technique')} image={image} feedback={feedback} attempts={attempts} onPracticeAgain={practiceAgain} onHome={restart} />
        )}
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
