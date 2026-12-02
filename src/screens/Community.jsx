import { useRef, useState } from 'react'
import { Icon, ScaleArt } from '../components/Illustrations.jsx'
import { Exercise2Art } from '../components/Exercise2Art.jsx'
import { techniques, getTechnique } from '../data/techniques.js'
import { exercises2 } from '../data/exercises2.js'
import { timeLabel } from '../lib/community.js'
import { createSampleImage } from '../lib/analyzeImage.js'
import { exercise2Sample } from '../lib/sampleArt.jsx'
import { withExercise } from '../data/exercises2.js'

export const exerciseName = (techniqueId, n) => (n === 2 ? exercises2[techniqueId]?.short : 'Escala de cinco tonos')

const SHORT = { grafito: 'Grafito', cafe: 'Café' }
const COLORS = ['#b59cf0', '#e9a9c4', '#8fc4a1', '#f2c27a', '#9fc7e8', '#d9a3e8']
function Avatar({ name }) {
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  const color = COLORS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length]
  return <span className="avatar" style={{ background: color }} aria-hidden="true">{initials}</span>
}

function PostImage({ post }) {
  const t = getTechnique(post.techniqueId)
  if (post.image) return <img src={post.image} alt={`Foto de ${exerciseName(post.techniqueId, post.exercise)} (${t.name.toLowerCase()}) compartida por ${post.author}`} />
  return (
    <div className="post-art" role="img" aria-label={`Ilustración de ejemplo: ${exerciseName(post.techniqueId, post.exercise)}, ${t.name.toLowerCase()}`}>
      {post.exercise === 2
        ? <Exercise2Art technique={t} step={4} />
        : <ScaleArt technique={t} state="unify" showLabels={false} showArrows={false} viewBox="14 30 292 140" />}
    </div>
  )
}

function Post({ post, number, me, community, onAskDelete }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [name, setName] = useState(me || '')
  const t = getTechnique(post.techniqueId)
  const visible = open ? post.comments : post.comments.slice(-2)
  const send = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    community.addComment(post.id, text, name)
    setText('')
    setOpen(true)
  }
  return (
    <article className="card post" id={`post-${post.id}`} aria-labelledby={`post-h-${post.id}`} style={{ '--tc': t.color }}>
      <header className="post-head">
        <Avatar name={post.author} />
        <div className="post-meta">
          <h3 id={`post-h-${post.id}`}>{post.author} <span>{post.author === 'Tú' ? 'compartiste' : 'compartió'}</span> {exerciseName(post.techniqueId, post.exercise)}</h3>
          <span className="hint">{t.name} · Ejercicio {post.exercise} · {timeLabel(post)}</span>
        </div>
        <span className="post-num" aria-hidden="true">{number}</span>
        {post.seed && <span className="tag tag-sample">Ejemplo</span>}
        {post.mine && <span className="tag tag-green">Tuya</span>}
      </header>
      <div className="post-media"><PostImage post={post} /></div>
      {post.text && <p className="post-text">{post.text}</p>}
      <div className="post-actions">
        <button className={`like-btn ${post.liked ? 'is-on' : ''}`} onClick={() => community.toggleLike(post.id)} aria-pressed={post.liked} aria-label={`Me gusta. ${post.likeCount} en total`}>
          <Icon name="heart" size={17} /> {post.likeCount}
        </button>
        <span className="hint"><Icon name="comment" size={16} /> {post.comments.length} {post.comments.length === 1 ? 'comentario' : 'comentarios'}</span>
        {post.mine && <button className="btn-link post-delete" onClick={() => onAskDelete(post)}>Eliminar</button>}
      </div>
      <div className="comments">
        {post.comments.length > 2 && (
          <button className="btn-link" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? 'Ver menos comentarios' : `Ver los ${post.comments.length} comentarios`}
          </button>
        )}
        {visible.length > 0 && (
          <ul aria-label="Comentarios">
            {visible.map((c) => (
              <li key={c.id} className="comment">
                <Avatar name={c.author} />
                <div><strong>{c.author}</strong> <span className="hint">{timeLabel(c)}</span><p>{c.text}</p></div>
              </li>
            ))}
          </ul>
        )}
        <form className="comment-form" onSubmit={send}>
          <label className="sr-only" htmlFor={`cname-${post.id}`}>Tu nombre</label>
          <input id={`cname-${post.id}`} className="cf-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre" maxLength={30} />
          <label className="sr-only" htmlFor={`ctext-${post.id}`}>Escribe un comentario para {post.author}</label>
          <input id={`ctext-${post.id}`} value={text} onChange={(e) => setText(e.target.value)} placeholder="Escribe un comentario amable…" maxLength={300} />
          <button className="btn btn-primary btn-sm" disabled={!text.trim()} aria-label="Enviar comentario"><Icon name="send" size={15} /></button>
        </form>
      </div>
    </article>
  )
}

function Composer({ draft, setDraft, practiceImage, onPublish, onCancel, busy }) {
  const inputRef = useRef(null)
  const [error, setError] = useState('')
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const readFile = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Ese archivo no parece una imagen.')
    setError('')
    const r = new FileReader()
    r.onload = () => set('image', r.result)
    r.readAsDataURL(file)
  }
  const sample = () => {
    const t = withExercise(getTechnique(draft.techniqueId), draft.exercise)
    set('image', t.analyzable ? createSampleImage(t) : exercise2Sample(t))
  }
  return (
    <section className="card composer" aria-labelledby="composer-h">
      <h3 id="composer-h" className="small-title">Comparte tu ejercicio</h3>
      <div className="composer-grid">
        <div className="composer-photo">
          {draft.image ? (
            <div className="preview">
              <img src={draft.image} alt="Vista previa de la foto que vas a publicar" />
              <div className="preview-actions">
                <span className="tag tag-green"><Icon name="check" size={12} /> Foto lista</span>
                <button type="button" id="btn-foto-comunidad" className="btn btn-ghost btn-sm" onClick={() => inputRef.current?.click()}>Cambiar foto</button>
              </div>
            </div>
          ) : (
            <div className="dropzone small">
              <div className="dropzone-icon"><Icon name="upload" size={22} /></div>
              <button type="button" id="btn-foto-comunidad" className="btn btn-secondary" onClick={() => inputRef.current?.click()}><Icon name="image" /> Elegir una foto</button>
              {practiceImage && <button type="button" className="btn-link" onClick={() => set('image', practiceImage)}>Usar la foto de mi práctica</button>}
              <button type="button" className="btn-link" onClick={sample}>Usar una de ejemplo</button>
            </div>
          )}
          <input ref={inputRef} type="file" accept="image/*" hidden onChange={(e) => { readFile(e.target.files?.[0]); e.target.value = '' }} />
          {error && <p className="error" role="alert">{error}</p>}
        </div>
        <div className="composer-fields">
          <label>
            <span>Técnica</span>
            <select value={draft.techniqueId} onChange={(e) => set('techniqueId', e.target.value)}>
              {techniques.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </label>
          <label>
            <span>Ejercicio</span>
            <select value={draft.exercise} onChange={(e) => set('exercise', Number(e.target.value))}>
              <option value={1}>Ejercicio 1 · Escala de cinco tonos</option>
              <option value={2}>Ejercicio 2 · {exercises2[draft.techniqueId].short}</option>
            </select>
          </label>
          <label>
            <span>Cuéntanos sobre tu ejercicio <em>(opcional)</em></span>
            <textarea id="composer-text" rows={3} maxLength={400} value={draft.text} onChange={(e) => set('text', e.target.value)} placeholder="¿Qué te costó? ¿Qué aprendiste? ¿Tienes alguna pregunta para la comunidad?" />
          </label>
          <label>
            <span>Tu nombre o apodo <em>(opcional)</em></span>
            <input value={draft.author} onChange={(e) => set('author', e.target.value)} maxLength={30} placeholder="Así te verán los demás" />
          </label>
          <div className="composer-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
            <button type="button" className="btn btn-primary" disabled={!draft.image || busy} onClick={onPublish}>
              {busy ? 'Publicando…' : 'Publicar'} <Icon name="send" size={16} />
            </button>
          </div>
          {!draft.image && <p className="hint">Primero agrega una foto.</p>}
        </div>
      </div>
    </section>
  )
}

export default function Community({ community, list, filter, setFilter, shown, setShown, draft, setDraft, practiceImage, onOpenComposer, onPublish, publishing, onBackToLearn }) {
  const [toDelete, setToDelete] = useState(null)
  return (
    <section className="screen community">
      <button className="btn-link" onClick={onBackToLearn}><Icon name="arrow-left" size={16} /> Volver a aprender</button>
      <p className="eyebrow">Comunidad</p>
      <h2 className="title">Mira lo que están creando otras personas</h2>
      <p className="lead narrow">Comparte una foto de tu ejercicio, cuenta cómo te fue y deja comentarios amables a los demás. Aquí se aprende juntos.</p>

      <div className="demo-banner" role="note">
        <Icon name="info" />
        <div>
          <strong>Esta es una versión de prueba.</strong> Las publicaciones marcadas como <em>“Ejemplo”</em> son inventadas para mostrar la idea.
          Lo que tú publiques o comentes se guarda solo en este navegador: por ahora nadie más lo ve.
        </div>
      </div>
      {community.saveError && <p className="error" role="alert"><Icon name="alert" size={16} /> {community.saveError}</p>}

      <div className="community-bar">
        <div className="filters" role="group" aria-label="Filtrar por técnica">
          <button className={`filter ${filter === 'todas' ? 'is-on' : ''}`} aria-pressed={filter === 'todas'} onClick={() => setFilter('todas')}>Todas</button>
          {techniques.map((t) => (
            <button key={t.id} className={`filter ${filter === t.id ? 'is-on' : ''}`} aria-pressed={filter === t.id} onClick={() => setFilter(t.id)} style={{ '--tc': t.color }}>
              {SHORT[t.id] || t.name}
            </button>
          ))}
        </div>
        {!draft && <button className="btn btn-primary" onClick={() => onOpenComposer()}><Icon name="plus" /> Compartir mi ejercicio</button>}
      </div>

      {draft && <Composer draft={draft} setDraft={setDraft} practiceImage={practiceImage} onPublish={onPublish} onCancel={() => setDraft(null)} busy={publishing} />}

      {list.length === 0 ? (
        <p className="empty">Todavía no hay publicaciones de esta técnica. ¡Sé la primera persona en compartir!</p>
      ) : (
        <div className="feed">
          {list.slice(0, shown).map((p, i) => (
            <Post key={p.id} post={p} number={i + 1} me={community.me} community={community} onAskDelete={setToDelete} />
          ))}
        </div>
      )}
      {list.length > shown && (
        <div className="actions-bar center"><button className="btn btn-secondary" onClick={() => setShown(shown + 6)}>Ver más publicaciones</button></div>
      )}

      {toDelete && (
        <div className="confirm" role="alertdialog" aria-labelledby="confirm-h" aria-modal="true">
          <div className="card">
            <h3 id="confirm-h">¿Eliminar tu publicación?</h3>
            <p>Se borrarán la foto y sus comentarios de este navegador.</p>
            <div className="actions-bar center">
              <button className="btn btn-ghost" onClick={() => setToDelete(null)} autoFocus>Cancelar</button>
              <button className="btn btn-primary" onClick={() => { community.removePost(toDelete.id); setToDelete(null) }}>Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
