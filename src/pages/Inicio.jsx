import { useContext } from 'react'
import { ContactosContext } from '../context/ContactosContext.jsx'
import ContactoItem from '../components/ContactoItem.jsx'

function Inicio() {
  const { contactos } = useContext(ContactosContext)

  return (
    <div>
      <h1>Mi WhatsApp</h1>
      {contactos.map((contacto) => (
        <ContactoItem key={contacto.id} contacto={contacto} />
      ))}
    </div>
  )
}

export default Inicio