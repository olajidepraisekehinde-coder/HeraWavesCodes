
import React from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowUpRight, FiArrowUp } from 'react-icons/fi'
import { Link } from 'react-router-dom'
export default function Footer() {
    const currentYear = new Date().getFullYear()
    return (
        <footer className="shadow-2xl relative overflow-hidden bg-[#35170D] text-[#F5EEE5]">
            <div className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full border border-[#D8BFA0]/10"></div>
            <div className="absolute -top-28 -right-20 w-[380px] h-[380px] rounded-full border border-[#D8BFA0]/10"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#A9512B]/10 blur-[120px] rounded-full"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

                <div className="pt-24 pb-20 border-b border-[#D8BFA0]/20">

                    <div className="flex flex-col lg:flex-row justify-between gap-16">

                        <div className="max-w-3xl">

                            <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">
                                Let's build something
                                <br />
                                <span className="italic text-[#D8BFA0]">
                                    extraordinary.
                                </span>
                            </h2>

                        </div>

                        <div className="flex items-end lg:pb-4">

                            <Link
                                to="/contact"
                                className="group relative w-36 h-36 md:w-44 md:h-44 rounded-full border border-[#D8BFA0]/50 flex flex-col items-center justify-center hover:bg-[#D8BFA0] hover:text-[#35170D] transition-all duration-500" >

                                <span className="text-xs uppercase tracking-widest">
                                    Get in touch
                                </span>

                                <FiArrowUpRight className="text-3xl mt-2 group-hover:rotate-45 transition-transform duration-500" />

                            </Link>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 py-16 items-center px-4">

                    <div className="lg:col-span-2 md:col-span-3">
                        <Link to="/" className="inline-block">

                            <h3 className="font-serif text-4xl md:text-5xl tracking-tight">
                                Herawave<span className="italic text-[#D8BFA0]">codes.</span>
                            </h3>

                        </Link>

                        <p className="text-[#B7A99B] max-w-sm leading-8 text-sm mt-6">
                            Creating meaningful digital experiences through
                            thoughtful design, clean code and innovative technology.
                        </p>

                        <p className="uppercase tracking-[0.35em] text-[9px] text-[#A87954] mt-8">
                            Code. Create. Innovate.
                        </p>

                    </div>

                    <div className='flex flex-col'>
                        <p className="uppercase tracking-[0.3em] text-[10px] text-[#D8BFA0] mb-7 font-extrabold">
                            Explore
                        </p>

                        <div className="space-y-5 text-sm text-[#B7A99B] flex flex-col">

                            <Link to="/"
                                className="hover:text-[#F5EEE5] transition">
                                Home
                            </Link>

                            <Link to="/about"
                                className="hover:text-[#F5EEE5] transition">
                                about
                            </Link>

                            <Link to="/projects"
                                className="hover:text-[#F5EEE5] transition">
                                Selected projects
                            </Link>

                            <Link to="/contact"
                                className="hover:text-[#F5EEE5] transition">
                                contact
                            </Link>
                        </div>
                    </div>
                    <div>

                        <p className="uppercase tracking-[0.3em] text-[10px] text-[#D8BFA0] mb-7 font-extrabold">
                            Find me elsewhere
                        </p>

                        <div className="flex gap-4">

                            <a
                                href="https://github.com/olajidepraisekehinde-coder"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="w-11 h-11 rounded-full border border-[#D8BFA0]/30 flex items-center justify-center hover:bg-[#D8BFA0] hover:text-[#35170D] transition duration-300" >
                                <FaGithub size={18} />
                            </a>

                            <a
                                href='https://www.linkedin.com/in/olajide-praise-kehinde-610565411'
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="w-11 h-11 rounded-full border border-[#D8BFA0]/30 flex items-center justify-center hover:bg-[#D8BFA0] hover:text-[#35170D] transition duration-300" >
                                <FaLinkedinIn size={18} />
                            </a>

                        </div>

                        <p className="text-[#B7A99B] text-xs mt-6 leading-6">
                            Open to opportunities, collaborations
                            and meaningful projects.
                        </p>
                    </div>
                </div>

                <div className="border-t border-[#D8BFA0]/20 py-8 flex flex-col md:flex-row justify-between items-center gap-6">

                    <p className="text-[#B7A99B] text-[11px] tracking-wider">
                        &copy; {currentYear} Herawavecodes. All rights reserved.
                    </p>

                    <p className="text-center font-serif italic text-[#D8BFA0] text-lg">
                        Designed with intention. Built with purpose.
                    </p>

                    <Link
                        to="/"
                        aria-label="Back to top"
                        className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B7A99B] hover:text-[#F5EEE5] transition" >
                        Back to top <FiArrowUp />
                    </Link>

                </div>

            </div>

        </footer>
    )
}