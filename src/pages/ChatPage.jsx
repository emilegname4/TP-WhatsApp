import { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { ContactosContext } from '../context/ContactosContext.jsx'
import Chat from '../components/Chat.jsx'

function ChatPage() {
  const { id } = useParams()
  const { contactos } = useContext(ContactosContext)
  const contacto = contactos.find((c) => c.id === Number(id))

  if (!contacto) {
    return <p>Contacto no encontrado</p>
  }

  return <Chat contacto={contacto} />
}

export default ChatPage