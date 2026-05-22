import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { NavigationBar } from './components/NavigationBar.jsx'
import { Home } from './Home.jsx'
import { About } from './About.jsx'
import { References } from './References.jsx'
import { Contact } from './Contact.jsx'
import Login from './Login.jsx'
import Tasks from './Tasks.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <NavigationBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/references" element={<References />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
