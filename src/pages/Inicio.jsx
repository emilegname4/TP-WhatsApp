import { useContext } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ContactosContext } from '../context/ContactosContext.jsx'
import ContactoItem from '../components/ContactoItem.jsx'
import './Inicio.css'

function Inicio() {
  const { contactos } = useContext(ContactosContext)
  const [searchParams, setSearchParams] = useSearchParams()
  const busqueda = searchParams.get("buscar") || ""

  const contactosFiltrados = contactos.filter((contacto) =>
    contacto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )

  function manejarBusqueda(e) {
    const valor = e.target.value
    if (valor === "") {
      setSearchParams({})
    } else {
      setSearchParams({ buscar: valor })
    }
  }

  return (
    <div className="inicio">
      <h1 className="inicio-titulo">Mi WhatsApp</h1>

      <input
        className="buscador"
        type="search"
        placeholder="Buscar un chat"
        aria-label="Buscar contacto"
        value={busqueda}
        onChange={manejarBusqueda}
      />

      {contactosFiltrados.map((contacto) => (
        <ContactoItem key={contacto.id} contacto={contacto} />
      ))}

      {contactosFiltrados.length === 0 && (
        <p className="sin-resultados">No se encontraron contactos</p>
      )}
    </div>
  )
}

export default Inicio