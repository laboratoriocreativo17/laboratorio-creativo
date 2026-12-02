import { renderToStaticMarkup } from 'react-dom/server'
import { Exercise2Art } from '../components/Exercise2Art.jsx'

// Convierte una ilustración en imagen (data URL), para usarla como "foto de ejemplo".
export function exercise2Sample(technique) {
  const svg = renderToStaticMarkup(<Exercise2Art technique={technique} step={4} />)
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="660" ')
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}
