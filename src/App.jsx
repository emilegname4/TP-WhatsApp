import contactos from './data/contactos.js'
import ContactoItem from './components/ContactoItem.jsx'
import Chat from './components/Chat.jsx' 

function App() {
  return (
    <div>
      <h1>Mi WhatsApp</h1>
      {contactos.map((contacto) => (
        <ContactoItem key={contacto.id} contacto={contacto} />
      ))}
      <Chat contacto={contactos[0]} /> 
    </div>
  )
}

export default App