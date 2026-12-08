import './Mensaje.css'

function Mensaje({ mensaje }) {
  const clase = mensaje.autor === "yo" ? "mensaje mensaje-yo" : "mensaje mensaje-contacto"

  return (
    <div className={clase}>
      <p>{mensaje.texto}</p>
      <span className="mensaje-hora">{mensaje.hora}</span>
    </div>
  )
}

export default Mensaje