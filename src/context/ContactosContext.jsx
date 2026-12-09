import { createContext, useState } from 'react'
import contactosIniciales from '../data/contactos.js'

export const ContactosContext = createContext()

export function ContactosProvider({ children }) {
  const [contactos, setContactos] = useState(contactosIniciales)

  function agregarMensaje(idContacto, nuevoMensaje) {
    setContactos(
      contactos.map((contacto) =>
        contacto.id === idContacto
          ? { ...contacto, mensajes: [...contacto.mensajes, nuevoMensaje] }
          : contacto
      )
    )
  }

  return (
    <ContactosContext.Provider value={{ contactos, agregarMensaje }}>
      {children}
    </ContactosContext.Provider>
  )
}