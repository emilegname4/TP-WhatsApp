import { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { ContactosContext } from '../context/ContactosContext.jsx'
import Mensaje from './Mensaje.jsx'
import './Chat.css'

function Chat({ contacto }) {
  const { agregarMensaje } = useContext(ContactosContext)
  const [texto, setTexto] = useState("")

  function enviarMensaje(e) {
    e.preventDefault()
    if (texto.trim() === "") return

    const nuevoMensaje = {
      id: Date.now(),
      texto: texto,
      autor: "yo",
      hora: new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false })
    }

    agregarMensaje(contacto.id, nuevoMensaje)
    setTexto("")
  }

  return (
    <div className="chat">
      <header className="chat-header">
        <Link to="/" className="chat-volver" aria-label="Volver a contactos">←</Link>
        <img className="chat-avatar" src={contacto.avatar} alt={contacto.nombre} />
        <h2>{contacto.nombre}</h2>
      </header>

      <div className="chat-mensajes">
        {contacto.mensajes.map((mensaje) => (
          <Mensaje key={mensaje.id} mensaje={mensaje} />
        ))}
      </div>

      <form className="chat-form" onSubmit={enviarMensaje}>
        <input
          type="text"
          placeholder="Escribí un mensaje"
          aria-label="Mensaje"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  )
}

export default Chat