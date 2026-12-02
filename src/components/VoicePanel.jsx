import { useState } from 'react'
import { Icon } from './Illustrations.jsx'
import { voiceSupport } from '../lib/voice.js'

const MIC_ERRORS = {
  'audio-capture': 'No encuentro un micrófono. Revisa que esté conectado y que el Mac le dé permiso a Chrome.',
  network: 'El reconocimiento de voz necesita internet. Revisa tu conexión.',
  'language-not-supported': 'Este navegador no reconoce español por voz.',
}

// Panel flotante del asistente de voz. Muestra qué está pasando (escuchando / hablando)
// y lo último que entendió, para que también lo vea quien acompaña a la persona.
export default function VoicePanel({ voice, commands, global, dictating, onRepeat, onHelp, onClose }) {
  const [open, setOpen] = useState(false)
  if (!voice.enabled) return null

  let status = 'Te escucho'
  let state = 'listening'
  if (voice.micBlocked || !voiceSupport.listen) { status = 'Solo lectura en voz alta'; state = 'off' }
  else if (dictating) { status = 'Dime tu pregunta…'; state = 'dictating' }
  else if (voice.speaking) { status = 'Leyendo en voz alta'; state = 'speaking' }
  else if (!voice.listening) { status = 'Preparando el micrófono…'; state = 'idle' }

  const say = [...commands, ...global].filter((c) => c.say)

  return (
    <aside className={`voice-panel is-${state}`} aria-label="Asistente de voz">
      <div className="vp-head">
        <span className="vp-orb" aria-hidden="true"><Icon name={state === 'speaking' ? 'volume' : 'mic'} size={18} /></span>
        <div className="vp-status">
          <strong>{status}</strong>
          {voice.heard && state !== 'off' && <span className="vp-heard">Te escuché: “{voice.heard}”</span>}
          {!voice.heard && state === 'listening' && <span className="vp-heard">Di “ayuda” o “comenzar”. Aquí verás lo que entiendo.</span>}
          {voice.micError && state !== 'off' && <span className="vp-error">{MIC_ERRORS[voice.micError] || `Problema con el micrófono (${voice.micError}).`}</span>}
          {state === 'off' && (
            <span className="vp-heard">
              {voiceSupport.listen ? 'Permite el micrófono para dar comandos.' : 'Para comandos de voz usa Chrome, Edge o Safari.'}
            </span>
          )}
        </div>
        <button className="vp-icon" onClick={onClose} aria-label="Desactivar asistente de voz" title="Desactivar (Alt + V)"><Icon name="close" size={16} /></button>
      </div>

      <div className="vp-actions">
        <button className="btn btn-ghost btn-sm" onClick={onRepeat}><Icon name="refresh" size={14} /> Repetir</button>
        {voice.speaking
          ? <button className="btn btn-ghost btn-sm" onClick={voice.stop}><Icon name="pause" size={14} /> Silenciar</button>
          : <button className="btn btn-ghost btn-sm" onClick={onHelp}><Icon name="help" size={14} /> Ayuda</button>}
        <div className="vp-rate" role="group" aria-label="Velocidad de la voz">
          <button className="vp-icon" onClick={() => voice.setRate(voice.rate - 0.1)} aria-label="Hablar más despacio">−</button>
          <span>{voice.rate.toFixed(1)}×</span>
          <button className="vp-icon" onClick={() => voice.setRate(voice.rate + 0.1)} aria-label="Hablar más rápido">+</button>
        </div>
      </div>

      <button className="vp-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? 'Ocultar comandos' : '¿Qué puedo decir?'}
      </button>
      {open && (
        <ul className="vp-list">
          {say.map((c) => <li key={c.say}>{c.say}</li>)}
        </ul>
      )}
    </aside>
  )
}
