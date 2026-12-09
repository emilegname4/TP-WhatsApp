import { Link } from 'react-router-dom'
import './ContactoItem.css'

function ContactoItem({ contacto }) {
  const ultimoMensaje = contacto.mensajes[contacto.mensajes.length - 1]

  return (
    <Link to={`/chat/${contacto.id}`} className="contacto-item">
      <img className="contacto-avatar" src={contacto.avatar} alt={contacto.nombre} />
      <div className="contacto-info">
        <h3 className="contacto-nombre">{contacto.nombre}</h3>
        <p className="contacto-mensaje">{ultimoMensaje.texto}</p>
      </div>
      <span className="contacto-hora">{ultimoMensaje.hora}</span>
    </Link>
  )
}

export default ContactoItem