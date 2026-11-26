import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/home.jsx'
import SharedLayout from './layouts/sharedLayout.jsx'
import About from './pages/about.jsx'
import Contact from './pages/contact.jsx'
import Skill from './pages/skill.jsx'
import Project from './pages/project.jsx'
import Service from './pages/service.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SharedLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="projects" element={<Project />} />
          {/* <Route path="skills" element={<Skill />} /> */}
          {/* <Route path="services" element={<Service />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
