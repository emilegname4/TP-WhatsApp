import './ContactoItem.css'

function ContactoItem({ contacto }) {
  const ultimoMensaje = contacto.mensajes[contacto.mensajes.length - 1]

  return (
    <div className="contacto-item">
      <img className="contacto-avatar" src={contacto.avatar} alt={contacto.nombre} />
      <div className="contacto-info">
        <h3 className="contacto-nombre">{contacto.nombre}</h3>
        <p className="contacto-mensaje">{ultimoMensaje.texto}</p>
      </div>
      <span className="contacto-hora">{ultimoMensaje.hora}</span>
    </div>
  )
}

export default ContactoItem