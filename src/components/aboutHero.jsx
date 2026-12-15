import image from "../assets/img4.jpg"
import Techskill from './tech.jsx'
import { Link } from 'react-router-dom'
import { CgArrowRight } from 'react-icons/cg'

export default function AboutHero() {
    return (
        <section className="relative bg-[#F5EEE5] overflow-hidden px-6 pt-12 pb-20">

            <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#EED8C3] rounded-full blur-3xl opacity-50"></div>

            <div className="relative max-w-7xl mx-auto">
                <div className="mb-12 text-center m-auto">
                    <p className="uppercase tracking-[0.3em] text-sm text-[#A87954] mb-3">
                        Get to know me
                    </p>
                    <div className="m-auto w-24 h-1 bg-[#A87954] mt-5 rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 items-center justify-center">

                    <div className="relative">
                        <img
                            src={image}
                            alt="Herawavecodes developer portrait"
                            loading="eager"
                            className="relative z-10 w-full h-[620px] object-cover object-top rounded-tl-[100px] rounded-br-[80px]"
                        />
                        <div className="absolute inset-0 bg-[#35170D] translate-x-4 translate-y-4 rounded-tl-[100px] rounded-br-[80px]"></div>

                    </div>

                    <div className="space-y-4">
                        <p className="text-sm uppercase tracking-[0.2em] text-[#A87954]">
                            A little about me
                        </p>

                        <h2 className="font-serif text-3xl md:text-4xl text-[#35170D] leading-tight">
                            Hello, I'm <span className="italic text-[#A9512B]">Herawavecodes.</span>
                        </h2>

                        <p className="text-[#69564A] leading-8">
                            I'm a certified full-stack developer passionate about
                            transforming ideas into functional and engaging digital
                            experiences.
                        </p>

                        <p className="text-[#69564A] leading-8">
                            With a strong foundation in frontend development and
                            practical backend experience, I enjoy building applications
                            that combine beautiful interfaces with reliable functionality.
                        </p>

                        <p className="text-[#69564A] leading-8">
                            I believe in continuous learning, writing clean code and
                            creating technology that solves meaningful problems.
                        </p>

                        <Link
                            to="/about"
                            className="inline-flex items-center gap-3 bg-[#35170D] text-[#F5EEE5] px-7 py-4 rounded-full hover:bg-[#A9512B] transition duration-300">
                            Know more about me <span><CgArrowRight /></span>
                        </Link>

                    </div>


                    <aside className="md:col-span-3 lg:col-span-1 bg-[#EED8C3]/50 p-7 rounded-3xl border border-[#D8BFA0]/60">

                        <p className="uppercase tracking-[0.2em] text-xs text-[#A87954] mb-3">
                            My technical toolkit
                        </p>

                        <h2 className="font-serif text-2xl text-[#35170D] mb-7">
                            Technologies I Work With
                        </h2>

                        <Techskill />
                    </aside>

                </div>

                <div className="mt-24 border-t border-[#D8BFA0] pt-8 flex flex-col md:flex-row justify-between gap-4">
                    <p className="font-serif italic text-xl text-[#493126]">
                        Turning ideas into meaningful digital experiences.
                    </p>

                    <p className="text-sm tracking-widest uppercase text-[#A87954]">
                        Frontend · Backend · Creativity
                    </p>
                </div>

            </div>
        </section>
    )
}