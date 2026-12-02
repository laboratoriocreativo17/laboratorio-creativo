// Asistente de voz de Laboratorio Creativo.
// Usa las herramientas de voz que ya trae el navegador (Web Speech API):
//  - speechSynthesis: lee en voz alta (funciona en casi todos los navegadores).
//  - SpeechRecognition: escucha comandos (Chrome, Edge y Safari; no Firefox).
// No se instala nada ni se usa ningún servicio propio.
import { useCallback, useEffect, useRef, useState } from 'react'

const hasWindow = typeof window !== 'undefined'
const Recognition = hasWindow ? window.SpeechRecognition || window.webkitSpeechRecognition : null
const synth = hasWindow ? window.speechSynthesis : null

export const voiceSupport = {
  speak: !!synth,
  listen: !!Recognition,
}

// Minúsculas, sin tildes ni signos: "¡Siguiente!" -> "siguiente"
export function normalize(text = '') {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Elige la mejor voz en español disponible en el dispositivo.
function pickVoice() {
  if (!synth) return null
  const voices = synth.getVoices().filter((v) => v.lang?.toLowerCase().startsWith('es'))
  const prefer = ['es-co', 'es-419', 'es-mx', 'es-us', 'es-es']
  for (const p of prefer) {
    const local = voices.find((v) => v.lang.toLowerCase() === p && v.localService)
    if (local) return local
    const any = voices.find((v) => v.lang.toLowerCase() === p)
    if (any) return any
  }
  return voices[0] || null
}

// Frases cortas: algunos navegadores cortan textos largos a la mitad.
function splitText(text) {
  const parts = text.split(/(?<=[.!?:;])\s+/)
  const out = []
  for (const p of parts) {
    if (p.length <= 220) { if (p.trim()) out.push(p.trim()); continue }
    let buf = ''
    for (const piece of p.split(/(?<=,)\s+/)) {
      if ((buf + ' ' + piece).length > 220 && buf) { out.push(buf.trim()); buf = '' }
      buf += ' ' + piece
    }
    if (buf.trim()) out.push(buf.trim())
  }
  return out
}

// Sonidos cortos para confirmar ("te entendí") o avisar ("no te entendí").
let audioCtx = null
export function earcon(kind = 'ok') {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)()
    const notes = { ok: [660, 880], miss: [330, 262], on: [523, 659, 784], off: [784, 523], turn: [988] }[kind] || [660]
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator()
      const g = audioCtx.createGain()
      const t = audioCtx.currentTime + i * 0.09
      o.type = 'sine'
      o.frequency.value = f
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16)
      o.connect(g).connect(audioCtx.destination)
      o.start(t)
      o.stop(t + 0.18)
    })
  } catch {
    /* sin sonido, no pasa nada */
  }
}

const STOP_WORDS = ['silencio', 'callate', 'basta', 'detente', 'alto', 'pausa', 'stop', 'para', 'shh']
export function isStopCommand(t) {
  return STOP_WORDS.includes(t) || /^(silencio|callate|basta|detente)\b/.test(t)
}

/**
 * useVoice(onHeard)
 * onHeard(alternativas[]) se llama con lo que la persona dijo (ya normalizado).
 * Debe devolver true si entendió el comando.
 */
export function useVoice(onHeard) {
  const [enabled, setEnabled] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [listening, setListening] = useState(false)
  const [heard, setHeard] = useState('')
  const [micBlocked, setMicBlocked] = useState(false)
  const [micError, setMicError] = useState('')
  const [rate, setRateState] = useState(1)

  const enabledRef = useRef(false)
  const recRef = useRef(null)
  const genRef = useRef(0)
  const spokenRef = useRef('')
  const speakEndRef = useRef(0)
  const speakingRef = useRef(false)
  const rateRef = useRef(1)
  const cbRef = useRef(onHeard)
  cbRef.current = onHeard
  const turnPendingRef = useRef(false)
  const uttsRef = useRef([]) // Chrome borra las frases si nadie las guarda y nunca avisa que terminó
  const micBlockedRef = useRef(false)
  micBlockedRef.current = micBlocked

  // Las voces cargan de forma asíncrona en algunos navegadores.
  useEffect(() => {
    if (!synth) return
    synth.getVoices()
    const h = () => synth.getVoices()
    synth.addEventListener?.('voiceschanged', h)
    return () => synth.removeEventListener?.('voiceschanged', h)
  }, [])

  // Terminó de hablar: reiniciamos el micrófono (así no se mezcla el eco con lo que diga la persona)
  // y cuando vuelve a escuchar suena un tono corto: "tu turno".
  const endTurnRef = useRef(() => {})
  endTurnRef.current = () => {
    if (!speakingRef.current) return
    speakingRef.current = false
    speakEndRef.current = Date.now()
    uttsRef.current = []
    setSpeaking(false)
    if (!enabledRef.current) return
    turnPendingRef.current = true
    if (recRef.current) {
      try { recRef.current.abort() } catch { /* se reinicia solo */ }
    }
    // Seguro: si el micrófono no se reinicia, igual devolvemos el turno.
    setTimeout(() => {
      if (turnPendingRef.current && !speakingRef.current) { turnPendingRef.current = false; earcon('turn') }
    }, 1500)
  }

  // Vigilante: si el navegador ya no está hablando pero no avisó, lo marcamos como terminado.
  useEffect(() => {
    if (!synth) return
    let quietSince = 0
    const t = setInterval(() => {
      if (!speakingRef.current) { quietSince = 0; return }
      if (synth.speaking || synth.pending) { quietSince = 0; return }
      if (!quietSince) { quietSince = Date.now(); return }
      if (Date.now() - quietSince > 600) endTurnRef.current()
    }, 300)
    return () => clearInterval(t)
  }, [])

  const stop = useCallback(() => {
    genRef.current += 1
    synth?.cancel()
    uttsRef.current = []
    speakingRef.current = false
    speakEndRef.current = Date.now()
    setSpeaking(false)
  }, [])

  const speak = useCallback((text, { append = false } = {}) => {
    if (!synth || !text) return
    if (!append) {
      genRef.current += 1
      synth.cancel()
      uttsRef.current = []
      spokenRef.current = ''
    }
    try { synth.resume() } catch { /* nada */ }
    const gen = genRef.current
    const chunks = splitText(text)
    spokenRef.current += ' ' + normalize(text)
    const voice = pickVoice()
    chunks.forEach((chunk, i) => {
      const u = new SpeechSynthesisUtterance(chunk)
      if (voice) u.voice = voice
      u.lang = voice?.lang || 'es-CO'
      u.rate = rateRef.current
      u.onstart = () => {
        if (gen !== genRef.current) return
        speakingRef.current = true
        setSpeaking(true)
      }
      const done = () => {
        if (gen !== genRef.current) return
        if (i === chunks.length - 1) endTurnRef.current()
      }
      u.onend = done
      u.onerror = done
      uttsRef.current.push(u)
      synth.speak(u)
    })
  }, [])

  // ¿Lo que "escuchamos" es en realidad la app hablándose a sí misma?
  // Mientras habla: cualquier frase que esté en el texto leído se ignora.
  // Justo después: solo se ignoran frases largas (los comandos cortos sí pasan).
  // Mientras la app habla no se atienden comandos (salvo "silencio"): así no se activa con su propia voz.
  // Lo que llegue antes de reiniciar el micrófono también se descarta (puede traer eco).
  const isEcho = () => speakingRef.current || turnPendingRef.current

  const startListening = useCallback(() => {
    if (!Recognition || recRef.current || !enabledRef.current) return
    const r = new Recognition()
    r.lang = 'es-CO'
    r.continuous = true
    r.interimResults = true
    r.maxAlternatives = 3
    r.onstart = () => {
      setListening(true)
      setMicError('')
      if (turnPendingRef.current) { turnPendingRef.current = false; earcon('turn') }
    }
    r.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i]
        if (!res.isFinal) {
          // Mostramos lo que va oyendo, para saber que el micrófono funciona.
          if (!speakingRef.current) setHeard(res[0].transcript.trim() + '…')
          continue
        }
        const alts = Array.from(res).map((a) => normalize(a.transcript)).filter(Boolean)
        if (!alts.length) continue
        const main = alts[0]
        // Mientras la app habla, solo atendemos "silencio" o frases que no estén en lo que se está leyendo.
        if (isStopCommand(main)) {
          setHeard(res[0].transcript.trim())
          stop()
          earcon('ok')
          continue
        }
        if (isEcho()) continue
        setHeard(res[0].transcript.trim())
        cbRef.current?.(alts, { whileSpeaking: speakingRef.current, raw: res[0].transcript.trim() })
      }
    }
    r.onerror = (e) => {
      if (e.error !== 'no-speech' && e.error !== 'aborted') setMicError(e.error)
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        setMicBlocked(true)
        enabledRef.current && speak('No tengo permiso para usar el micrófono. Igual puedo leerte cada pantalla; para dar comandos, permite el micrófono en el navegador.')
      }
    }
    r.onend = () => {
      recRef.current = null
      setListening(false)
      // El navegador corta la escucha tras un silencio: la retomamos.
      if (enabledRef.current) setTimeout(() => { if (!micBlockedRef.current) startListening() }, 250)
    }
    recRef.current = r
    try { r.start() } catch { recRef.current = null }
  }, [speak, stop])

  const enable = useCallback(() => {
    enabledRef.current = true
    setEnabled(true)
    setMicBlocked(false)
    micBlockedRef.current = false
    earcon('on')
    startListening()
  }, [startListening])

  const disable = useCallback(() => {
    enabledRef.current = false
    setEnabled(false)
    stop()
    try { recRef.current?.abort() } catch { /* nada */ }
    recRef.current = null
    setListening(false)
    earcon('off')
  }, [stop])

  const setRate = useCallback((r) => {
    const v = Math.min(1.6, Math.max(0.6, Math.round(r * 10) / 10))
    rateRef.current = v
    setRateState(v)
    return v
  }, [])

  useEffect(() => () => { enabledRef.current = false; synth?.cancel(); try { recRef.current?.abort() } catch { /* nada */ } }, [])

  return { enabled, enable, disable, speak, stop, speaking, listening, heard, micBlocked, micError, rate, setRate }
}
