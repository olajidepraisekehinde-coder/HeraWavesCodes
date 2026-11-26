import { Link } from 'react-router-dom'
import projects from '../utilis/projects.js'
import logo from '../assets/logo2.png'
import {
    FiArrowUpRight,
    FiExternalLink,
    FiGithub
} from 'react-icons/fi'

export default function Project() {

    return (
        <main className="bg-[#1c0400] min-h-screen">
            <section className="pt-32 pb-24 px-6 lg:px-16">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-16">
                            <h1 className="font-serif text-6xl md:text-8xl text-[#35170D] font-extrabold leading-none">
                                My <span className="italic text-[#A87954]">Portfolio.</span>
                            </h1>

                            <p className="text-sm text-[#F8E8D8] max-w-sm leading-relaxed">
                                A collection of creative ideas, thoughtful
                                designs and digital experiences brought to
                                life through code.
                            </p>
                        </div>

                    </div>


                    <div className="lg:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {projects.map((items, index) => (

                            <article
                                key={items.number || index}
                                className="group relative">

                                <div className="relative overflow-hidden">

                                    <div
                                        className={`rounded-2xl relative flex justify-center items-center h-[320px] overflow-hidden ${items.theme}`} >

                                        {items.image ? (
                                            <img
                                                src={items.image}
                                                alt={items.name}
                                                className=" absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            />

                                        ) : (

                                            <p className="text-6xl md:text-7xl italic font-serif text-[#F5EEE5]/80 transition-transform duration-700 group-hover:scale-110">
                                                {items.initials}
                                            </p>

                                        )}

                                        <div className="absolute top-5 left-5">
                                            <span className="rounded-2xl bg-[#35170D] text-[#F5EEE5] px-4 py-2 text-[10px] uppercase tracking-[0.2em]">
                                                {items.category}
                                            </span>
                                        </div>

                                        <div className="absolute top-5 right-5">
                                            <span className="text-white text-xs">
                                                {items.number || `0${index + 1}`}
                                            </span>
                                        </div>

                                        <div className="absolute bottom-5 right-5 w-11 h-11 rounded-full bg-[#F5EEE5] text-[#35170D] flex items-center justify-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                                            <FiArrowUpRight size={20} />
                                        </div>

                                    </div>

                                </div>

                                <div className="pt-6 text-[#F8E8D8]">

                                    <div className="flex justify-between items-start gap-4">

                                        <h2 className="font-serif text-3xl  group-hover:italic transition-all duration-300">
                                            {items.name}
                                        </h2>

                                        <span className="text-xs mt-2">
                                            {items.number}
                                        </span>

                                    </div>

                                    <p className="text-sm leading-relaxed mt-4 min-h-[60px]">
                                        {items.description}
                                    </p>

                                    {items.stack && (

                                        <div className="flex flex-wrap gap-2 mt-5">

                                            {items.stack.map((tech, index) => (

                                                <span
                                                    key={index}
                                                    className="rounded-full border border-[#F8E8D8] text-[#F2D6BE] px-3 py-2 text-[10px] uppercase tracking-wider">
                                                    {tech}
                                                </span>

                                            ))}
                                        </div>

                                    )}

                                    <div className="flex items-center gap-6 border-t border-[#A9512B] mt-7 pt-5">

                                        {items.live && (

                                            <a
                                                href={items.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#c2b2ac] hover:text-[#A87954] transition-colors"
                                            >
                                                <FiExternalLink size={15} />
                                                Live preview
                                            </a>

                                        )}

                                        {items.github && (

                                            <a
                                                href={items.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#c2b2ac] hover:text-[#A87954] transition-colors"
                                            >
                                                <FiGithub size={15} />
                                                Source code
                                            </a>

                                        )}

                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                </div>

            </section>


            

           

        </main>
    )
}