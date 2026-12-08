import Mensaje from './Mensaje.jsx'
import './Chat.css'

function Chat({ contacto }) {
  return (
    <div className="chat">
      <header className="chat-header">
        <img className="chat-avatar" src={contacto.avatar} alt={contacto.nombre} />
        <h2>{contacto.nombre}</h2>
      </header>

      <div className="chat-mensajes">
        {contacto.mensajes.map((mensaje) => (
          <Mensaje key={mensaje.id} mensaje={mensaje} />
        ))}
      </div>
    </div>
  )
}

export default Chat