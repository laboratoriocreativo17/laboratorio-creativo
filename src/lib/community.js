// Comunidad (versión de prueba): publicaciones de ejemplo + lo que la persona publique.
// Lo propio se guarda solo en este navegador (localStorage). No hay servidor.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { SEED_POSTS } from '../data/communitySeed.js'

const KEY = 'lc-comunidad-v1'
const EMPTY = { posts: [], comments: {}, likes: {}, me: '' }

function load() {
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY
  } catch {
    return EMPTY
  }
}

// Reduce la foto para que quepa en el navegador (máx. 900 px, JPEG).
export function shrinkImage(dataUrl, max = 900) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width || max, img.height || max))
      const c = document.createElement('canvas')
      c.width = Math.round((img.width || max) * k)
      c.height = Math.round((img.height || max) * k)
      const ctx = c.getContext('2d')
      ctx.fillStyle = '#fffdf9'
      ctx.fillRect(0, 0, c.width, c.height)
      ctx.drawImage(img, 0, 0, c.width, c.height)
      try { resolve(c.toDataURL('image/jpeg', 0.82)) } catch { resolve(dataUrl) }
    }
    img.onerror = () => resolve(dataUrl)
    img.src = dataUrl
  })
}

export function timeLabel(post) {
  if (post.createdAt) {
    const min = Math.round((Date.now() - post.createdAt) / 60000)
    if (min < 1) return 'ahora'
    if (min < 60) return `hace ${min} min`
    const h = Math.round(min / 60)
    if (h < 24) return `hace ${h} h`
    const d = Math.round(h / 24)
    return d === 1 ? 'hace 1 día' : `hace ${d} días`
  }
  if (!post.daysAgo) return 'hoy'
  return post.daysAgo === 1 ? 'ayer' : `hace ${post.daysAgo} días`
}

const uid = () => Math.random().toString(36).slice(2, 9)

export function useCommunity() {
  const [store, setStore] = useState(load)
  const [saveError, setSaveError] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(store))
      setSaveError('')
    } catch {
      setSaveError('Tu navegador no tiene más espacio: lo último que publicaste se verá hasta que cierres la página.')
    }
  }, [store])

  // Todas las publicaciones, con comentarios y "me gusta" ya sumados. Las más nuevas primero.
  const posts = useMemo(() => {
    const all = [...store.posts, ...SEED_POSTS].map((p) => {
      const extra = store.comments[p.id] || []
      const liked = !!store.likes[p.id]
      return { ...p, comments: [...(p.comments || []), ...extra], liked, likeCount: (p.likes || 0) + (liked ? 1 : 0) }
    })
    return all.sort((a, b) => {
      const ta = a.createdAt || Date.now() - (a.daysAgo || 0) * 86400000 - 3600000
      const tb = b.createdAt || Date.now() - (b.daysAgo || 0) * 86400000 - 3600000
      return tb - ta
    })
  }, [store])

  const toggleLike = useCallback((id) => {
    setStore((s) => ({ ...s, likes: { ...s.likes, [id]: !s.likes[id] } }))
  }, [])

  const addComment = useCallback((id, text, author) => {
    const t = text.trim()
    if (!t) return
    const c = { id: uid(), author: author?.trim() || 'Tú', text: t.slice(0, 300), createdAt: Date.now(), mine: true }
    setStore((s) => ({ ...s, me: author?.trim() || s.me, comments: { ...s.comments, [id]: [...(s.comments[id] || []), c] } }))
  }, [])

  const addPost = useCallback((post) => {
    const p = { id: 'mine-' + uid(), mine: true, likes: 0, comments: [], createdAt: Date.now(), ...post, author: post.author?.trim() || 'Tú' }
    setStore((s) => ({ ...s, me: post.author?.trim() || s.me, posts: [p, ...s.posts] }))
    return p
  }, [])

  const removePost = useCallback((id) => {
    setStore((s) => {
      const comments = { ...s.comments }
      delete comments[id]
      return { ...s, posts: s.posts.filter((p) => p.id !== id), comments }
    })
  }, [])

  return { posts, me: store.me, toggleLike, addComment, addPost, removePost, saveError }
}
