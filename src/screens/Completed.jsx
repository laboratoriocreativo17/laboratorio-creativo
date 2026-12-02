import { HeroArt, Icon } from '../components/Illustrations.jsx'

export default function Completed({ technique, image, feedback, attempts, onPracticeAgain, onShare, onExercise2, onOtherTechnique, onHome }) {
  return (
    <section className="screen completed">
      <div className="completed-art">
        <HeroArt />
        {image && <img className="completed-photo" src={image} alt="Tu práctica" />}
      </div>
      <p className="eyebrow">Práctica completada</p>
      <h2 className="display small">{technique.exerciseNum === 1 ? '¡Bien hecho! Terminaste tu primera escala.' : `¡Bien hecho! Terminaste: ${technique.exerciseTitle}.`}</h2>
      <p className="lead narrow center">
        {attempts > 1 ? `Llevas ${attempts} intentos: así es como se aprende.` : `Diste el primer paso en ${technique.name.toLowerCase()}.`}{' '}
        {technique.exerciseNum === 1
          ? <>Ya puedes pasar al ejercicio 2: <strong>{technique.next[0].title}</strong>.</>
          : <>Tu próximo reto sugerido es <strong>{feedback?.nextExercise.title}</strong>.</>}
      </p>
      <ul className="achievements">
        <li><Icon name="check" size={16} /> Preparaste tus materiales</li>
        <li><Icon name="check" size={16} /> Completaste 5 pasos guiados</li>
        <li><Icon name="check" size={16} /> Compartiste tu avance</li>
        <li><Icon name="check" size={16} /> Recibiste consejos para mejorar</li>
      </ul>
      <div className="actions-bar center">
        <button className="btn btn-secondary" onClick={onPracticeAgain}><Icon name="refresh" /> Repetir la práctica</button>
        {technique.exerciseNum === 1 && <button className="btn btn-primary" onClick={onExercise2}>Ir al ejercicio 2 <Icon name="arrow-right" /></button>}
        {image && <button className="btn btn-secondary" onClick={onShare}><Icon name="users" /> Compartir en la comunidad</button>}
        <button className="btn btn-secondary" onClick={onOtherTechnique}>Probar otra técnica</button>
        <button className={`btn ${technique.exerciseNum === 1 ? 'btn-secondary' : 'btn-primary'}`} onClick={onHome}>Volver al inicio</button>
      </div>
    </section>
  )
}
