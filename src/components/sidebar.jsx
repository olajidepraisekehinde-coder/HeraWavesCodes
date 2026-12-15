import React from 'react'
import { LiaTimesSolid } from 'react-icons/lia'
import { CgArrowTopRight } from 'react-icons/cg'
import { Link } from 'react-router-dom'
import { HashLink } from 'react-router-hash-link'
import logo from "../assets/logo2.webp"

export default function Sidebar({ isOpen, setIsOpen }) {

    function closeMenu() {
        setIsOpen(false)
    }

    return (
        <>
            <div
                onClick={closeMenu}
                className={`lg:hidden fixed inset-0 bg-[#1c0400]/50 backdrop-blur-sm z-[55] transition-opacity duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`} />


            <div
                className={`lg:hidden fixed top-0 left-0 w-full z-[60] bg-[#F5EEE5] text-[#35170D] rounded-b-[30px] shadow-2xl transition-all duration-500 ease-in-out ${isOpen
                    ? "translate-y-0 opacity-100"
                    : "-translate-y-full opacity-0 pointer-events-none"
                    }`} >

                <div className="flex items-center justify-between px-7 pt-7 pb-5 border-b border-[#A87954]/20">

                    <div>
                        <div className='flex items-center gap-5'>
                            <img
                                src={logo}
                                alt="Herawavecodes"
                                // fetchPriority="high"
                                loading="eager"
                                className="block md:hidden w-15 h-15 object-cover opacity-100 rounded-full"
                            />

                            <h2 className="font-serif text-2xl font-bold tracking-tight">
                                Herawave<span className="italic text-[#A9512B]">codes.</span>
                            </h2>
                        </div>

                        <p className="text-[9px] uppercase tracking-[0.3em] text-[#A87954] mt-1">
                            Full-Stack Developer
                        </p>
                    </div>

                    <button
                        onClick={closeMenu}
                        className="w-11 h-11 rounded-full bg-[#35170D] text-white flex items-center justify-center text-2xl hover:bg-[#A9512B] transition-colors duration-300"
                        aria-label="Close navigation" >
                        {/* aria-label describes what the button does. */}
                        <LiaTimesSolid />
                    </button>

                </div>

                <nav className="flex flex-col px-7 py-8 gap-2">

                    <Link
                        onClick={closeMenu}
                        to="/about"
                        className="font-serif text-3xl py-3 border-b border-[#A87954]/20 hover:text-[#A9512B] transition-colors" >
                        <span className="text-xs font-sans text-[#A87954] mr-4">01</span>
                        About
                    </Link>

                    <Link
                        onClick={closeMenu}
                        to="/projects"
                        className="font-serif text-3xl py-3 border-b border-[#A87954]/20 hover:text-[#A9512B] transition-colors" >
                        <span className="text-xs font-sans text-[#A87954] mr-4">02</span>
                        Projects
                    </Link>

                    <Link
                        onClick={closeMenu}
                        to="/contact"
                        className="font-serif text-3xl py-3 border-b border-[#A87954]/20 hover:text-[#A9512B] transition-colors" >
                        <span className="text-xs font-sans text-[#A87954] mr-4">03</span>
                        Contact
                    </Link>

                    {/* <HashLink
                        onClick={closeMenu}
                        smooth
                        to="/#skills"
                        className="font-serif text-3xl py-3 hover:text-[#A9512B] transition-colors">
                        <span className="text-xs font-sans text-[#A87954] mr-4">04</span>
                        Skills
                    </HashLink> */}

                </nav>

                <div className="px-7 pb-8">
                    <Link
                        onClick={closeMenu}
                        to="/contact"
                        className="flex items-center justify-between bg-[#35170D] text-[#F5EEE5] px-6 py-4 rounded-full hover:bg-[#A9512B] transition-all duration-300 group" >
                        <span className="text-sm tracking-wide">
                            Let's work together
                        </span>

                        <CgArrowTopRight className="text-xl group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>

                    <p className="text-center text-[10px] uppercase tracking-[0.25em] text-[#A87954] mt-6">
                        Thoughtful design. Powerful engineering.
                    </p>
                </div>
            </div >
        </>
    )
}