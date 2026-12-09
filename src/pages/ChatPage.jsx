import { useParams } from 'react-router-dom'
import contactos from '../data/contactos.js'
import Chat from '../components/Chat.jsx'

function ChatPage() {
  const { id } = useParams()
  const contacto = contactos.find((c) => c.id === Number(id))

  if (!contacto) {
    return <p>Contacto no encontrado</p>
  }

  return <Chat contacto={contacto} />
}

export default ChatPage