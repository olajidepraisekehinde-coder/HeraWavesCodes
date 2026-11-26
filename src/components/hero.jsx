import { useState, useEffect } from "react";
import { CgArrowDown, CgArrowTopRight } from "react-icons/cg";
import hero from "../assets/ken.jpeg";
import hero2 from "../assets/img1.jpg";
import Social from "./social";
import { Link } from "react-router-dom";

export default function Hero() {
    const images = [hero, hero2];

    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative overflow-hidden px-4 pt-10 md:pt-20 lg:px-12 lg:pt-32 pb-20">
            <div className="absolute top-32 -left-32 w-80 h-80 bg-[#EED8C3]/50 blur-[100px] rounded-full"></div>
            <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center py-12 lg:py-18 px-3">

                <div className="relative space-y-5">
                    <div className="shadow-2xl w-fit items-center gap-3 px-5 py-2 my-10 rounded-full border border-[#35170D] bg-[#EED8C3]">
                        <span className="w-2 h-2 rounded-full bg-[#A9512B]"></span>
                        <span className="text-sm tracking-widest uppercase text-[#493126]">
                            Full-Stack Developer
                        </span>
                    </div>
                    <div>
                        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#35170D] leading-[1.1]">
                            Herawave
                            <span className="block italic text-[#EED8C3]">
                                codes.
                            </span>
                        </h1>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-[#35170D] max-w-xl">
                        Building digital experiences with
                        <span className="italic text-[#EED8C3]">
                            {" "}purpose & precision.
                        </span>
                    </h2>

                    <p className="text-[#1c0400]/80 text-base lg:text-lg leading-8 max-w-md">
                        My name is <span className="font-extrabold">Olajide Praise Kehinde</span>, a full-stack developer passionate about transforming ideas into beautiful, functional and scalable web applications.
                        From intuitive interfaces to powerful backend systems, I build with purpose.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <Link
                            to="/projects"
                            className="w-full lg:w-fit group flex items-center justify-center gap-3 bg-[#35170D] text-[#F5EEE5] px-7 py-4 rounded-full hover:bg-[#A9512B] transition-all duration-300 shadow-lg shadow-[#35170D]/15" >
                            <span className="text-sm font-medium">
                                Explore My Work
                            </span>
                            <span className="group-hover:translate-x-1 transition-transform">
                                <CgArrowDown />
                            </span>
                        </Link>

                        <Link
                            to="/about"
                            className="w-full lg:w-fit group flex items-center justify-center gap-3 border border-[#493126]/40 text-[#35170D] px-7 py-4 rounded-full hover:bg-[#35170D] hover:text-[#F5EEE5] transition-all duration-300"  >
                            <span className="text-sm font-medium">
                                Discover More
                            </span>

                            <span><CgArrowTopRight /></span>
                        </Link>
                    </div>
                    <Social />
                </div>

                <div className="relative mx-auto w-full max-w-[520px]">
                    <div className="absolute inset-0 translate-x-15 translate-y-8 bg-[#35170D] rounded-tl-[180px] rounded-br-[120px]"></div>
                    <div className="font-bold absolute -top-8 -right-8 w-36 h-36 rounded-full border border-[#A87954]/50"></div>
                    <div className="relative h-[480px] sm:h-[560px] lg:h-[620px] overflow-hidden rounded-tl-[180px] rounded-br-[120px] border-[6px] border-[#F5EEE5] shadow-2xl">

                        {images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt="Herawavecodes - Full Stack Developer"
                                className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-1000 ${currentImage === index
                                        ? "opacity-100"
                                        : "opacity-0"
                                    }`}
                            />
                        ))}

                        <div className="absolute inset-0 bg-gradient-to-t from-[#35170D]/35 via-transparent to-transparent pointer-events-none"></div>

                        {/* Slider indicators */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                            {images.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentImage(index)}
                                    className={`h-2 rounded-full transition-all duration-300 ${currentImage === index
                                            ? "w-8 bg-white"
                                            : "w-2 bg-white/50"
                                        }`}
                                    aria-label={`Show image ${index + 1}`}
                                />
                            ))}
                        </div>

                    </div>
                </div>

            </div>

            <div className="max-w-7xl mx-auto mt-28 pt-8 border-t border-[#35170D]/30 flex flex-wrap md:justify-between justify-center gap-5">

                <p className="text-center text-xs uppercase tracking-[0.25em] text-[#542B1C]">
                    Thoughtful design. Powerful engineering.
                </p>

                <p className="text-xs uppercase tracking-[0.25em] text-[#542B1C]">
                    Frontend · Backend · Innovation
                </p>

            </div>

        </section>
    )
}