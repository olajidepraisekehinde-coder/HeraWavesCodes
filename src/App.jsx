import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { lazy, Suspense } from 'react'
const Home = lazy(() => import('./pages/home.jsx'))
const About = lazy(() => import("./pages/about.jsx"))
const Contact = lazy(() => import("./pages/contact.jsx"))
const Project = lazy(() => import("./pages/project.jsx"))
import SharedLayout from './layouts/sharedLayout.jsx'
import Loading from './loading/loading.jsx'

function App() {
    return (
        <BrowserRouter>
            {/* <div className={`min-h-screen transition-colors duration-500`}> */}
                <Suspense fallback={<Loading />}>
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
                </Suspense>
            {/* </div> */}
        </BrowserRouter >
    )
}

export default App
