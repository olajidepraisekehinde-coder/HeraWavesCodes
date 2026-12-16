import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { lazy, Suspense, useEffect, useState } from "react";

import SharedLayout from "./layouts/sharedLayout.jsx";
import Loading from "./loading/loading.jsx";

// Load the homepage
const homePagePromise = import("./pages/home.jsx");

const Home = lazy(() => homePagePromise);
const About = lazy(() => import("./pages/about.jsx"));
const Contact = lazy(() => import("./pages/contact.jsx"));
const Project = lazy(() => import("./pages/project.jsx"));

function App() {
    const [minimumTimePassed, setMinimumTimePassed] = useState(false);
    const [pageReady, setPageReady] = useState(false);

    useEffect(() => {
        // Keep the preloader visible for at least 3 seconds
        const timer = setTimeout(() => {
            setMinimumTimePassed(true);
        }, 3000);

        // Detect when the homepage module has loaded
        homePagePromise.then(() => {
            setPageReady(true);
        });

        return () => clearTimeout(timer);
    }, []);

    const showLoader = !minimumTimePassed || !pageReady;

    return (
        <BrowserRouter>
            <div className="min-h-screen">

                <Suspense fallback={null}>
                    <Routes>
                        <Route element={<SharedLayout />}>
                            <Route index element={<Home />} />
                            <Route path="about" element={<About />} />
                            <Route path="contact" element={<Contact />} />
                            <Route path="projects" element={<Project />} />
                        </Route>
                    </Routes>
                </Suspense>

                {showLoader && <Loading />}

            </div>
        </BrowserRouter>
    );
}

export default App;