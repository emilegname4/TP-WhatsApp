import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/Inicio.jsx'
import ChatPage from './pages/ChatPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/chat/:id" element={<ChatPage />} />
    </Routes>
  )
}

export default App