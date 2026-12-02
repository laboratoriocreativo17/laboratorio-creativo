import { useState } from 'react'
import { Icon, MaterialIcon, TechniqueArt } from '../components/Illustrations.jsx'
import { Exercise2Art } from '../components/Exercise2Art.jsx'
import { exercises2 } from '../data/exercises2.js'

export default function Materials({ technique, exerciseNum, onChooseExercise, onBack, onReady }) {
  const [checked, setChecked] = useState({})
  const count = Object.values(checked).filter(Boolean).length
  const toggle = (id) => setChecked((c) => ({ ...c, [id]: !c[id] }))

  return (
    <section className="screen">
      <button className="btn-link" onClick={onBack}><Icon name="arrow-left" size={16} /> Cambiar de técnica</button>
      <p className="eyebrow">Paso 2 · {technique.name}</p>
      <h2 className="title">Elige tu ejercicio y reúne tus materiales</h2>

      <div className="exercise-picker" role="radiogroup" aria-label="Ejercicio">
        {[1, 2].map((n) => {
          const ex2 = exercises2[technique.id]
          const title = n === 1 ? 'Escala de cinco tonos' : ex2.short
          const desc = n === 1 ? 'Aprende a ir de lo más suave a lo más intenso. Es la base de todo.' : ex2.summary
          const dur = n === 1 ? null : ex2.duration
          const on = exerciseNum === n
          return (
            <button
              key={n}
              role="radio"
              aria-checked={on}
              className={`card exercise-option ${on ? 'is-on' : ''}`}
              onClick={() => onChooseExercise(n)}
              style={{ '--tc': technique.color }}
            >
              <div className="exercise-thumb" aria-hidden="true">
                {n === 1 ? <TechniqueArt technique={technique} /> : <Exercise2Art technique={technique} step={4} />}
              </div>
              <div className="exercise-text">
                <span className="exercise-num">Ejercicio {n}{n === 2 && ' · recomendado después del 1'}</span>
                <strong>{title}</strong>
                <span>{desc}</span>
                {dur && <span className="chip"><Icon name="clock" size={14} /> {dur}</span>}
              </div>
              <span className="exercise-radio" aria-hidden="true">{on && <Icon name="check" size={14} />}</span>
            </button>
          )
        })}
      </div>

      <h3 className="small-title">Materiales para el ejercicio {exerciseNum}</h3>
      <p className="lead narrow">Toca cada tarjeta cuando tengas el material a mano. No necesitas materiales profesionales para empezar.</p>

      <div className="materials-grid">
        {technique.materials.map((m) => (
          <button
            key={`${exerciseNum}-${m.name}`}
            className={`card material-card ${checked[m.name] ? 'is-checked' : ''}`}
            onClick={() => toggle(m.name)}
            aria-pressed={!!checked[m.name]}
          >
            <span className="material-check"><Icon name="check" size={14} /></span>
            <MaterialIcon icon={m.icon} color={technique.color} />
            <strong>{m.name}</strong>
            <span>{m.detail}</span>
          </button>
        ))}
      </div>

      <div className="card workspace">
        <div>
          <h3 className="small-title">Prepara tu espacio</h3>
          <ul className="tips-list">
            {technique.workspaceTips.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>

      <div className="actions-bar">
        <span className="hint">{count} de {technique.materials.length} materiales listos</span>
        <button className="btn btn-primary" onClick={onReady}>
          Estoy listo, comenzar <Icon name="arrow-right" />
        </button>
      </div>
    </section>
  )
}
