import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import logo from "../assets/logo2.webp"

export default function Navbar({ setIsOpen }) {
    return (
        <div className="fixed lg:px-20 w-full lg:m-auto z-55 lg:py-5">
            <header className="bg-[#35170D] flex justify-between items-center gap-5 px-4 md:px-10 py-8 lg:mt-5 text-[#EED8C3] lg:rounded-4xl shadow-2xl">

                <div className="flex items-center gap-10">

                    <button
                        onClick={() => setIsOpen(true)}
                        className="md:hidden text-4xl text-center" >
                        <GiHamburgerMenu
                        />
                    </button>
                    <div className="flex gap-10 items-center">
                        <img
                            src={logo}
                            alt="Herawavecodes"
                            // fetchPriority="high"
                            loading="eager"
                            className="md:block hidden w-15 h-15 object-cover opacity-100 rounded-full"
                        />
                        <Link to="/" className="font-serif md:italic text-3xl lg:text-5xl font-bold text-shadow-2xs">HeraWaveCodes</Link>
                    </div>
                </div>

                <div className="hidden md:block">
                    <nav className="flex gap-5 lg:gap-8 justify-center text-lg ">
                        <Link to="/about">About</Link>
                        <Link to="/projects">Projects</Link>
                        <Link to="/contact">Contact</Link>
                        {/* <Link to="/services" >Services</Link> */}
                        {/* <HashLink smooth to="#skills">skill</HashLink> */}

                    </nav>
                </div>

                <div className="hidden md:block">
                    <Link smooth to="/contact">
                        <button className="bg-[#EED8C3] text-[#35170D] px-8 py-3 rounded-3xl">Let's talk</button>
                    </Link>
                </div>
            </header>
        </div>
    )
}
