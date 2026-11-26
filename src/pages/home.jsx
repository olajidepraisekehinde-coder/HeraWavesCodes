import React from 'react'
import Hero from '../components/hero'
import AboutHero from '../components/aboutHero'
import ProjectHero from '../components/projectHero'
import Skill from './skill'
import Contact from './contact'

export default function Home() {
    return (
        <>
            <Hero />
            <AboutHero />
            <Skill/>
            <ProjectHero/>
            <Contact/>
        </>
    )
}
