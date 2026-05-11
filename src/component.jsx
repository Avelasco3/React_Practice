function Component(props) {
  return (
    <div className="tech-card">
      <h2 className="card-title">{props.texto}</h2>
      <img src={props.imagen} alt={props.texto} className="card-img" />
      <p className="card-desc">{props.descripcion}</p>
    </div>
  )
}

export default Component