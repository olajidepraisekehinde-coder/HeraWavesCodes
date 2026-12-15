import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import aboutData from '../utilis/about.js'
import image from '../assets/img3.jpg'
import code from '../assets/code.jpg'
import Skill from './skill.jsx'
export default function About() {
    return (
        <main className="text-[#F2D6BE] bg-[#280900] overflow-hidden">
            <section className="relative pt-36 lg:pt-44 pb-24 px-6 lg:px-16">
                <div className="max-w-7xl mx-auto">

                    <div className="relative mt-5">
                        <div className="grid md:grid-cols-12 gap-8 items-center">

                            <div className="md:col-span-6 lg:col-span-4 relative">

                                <div className="absolute -top-5 -left-5 w-32 h-32 border border-[#A87954]/50" />

                                <div className="relative h-100 md:h-137.5 overflow-hidden">

                                    <img
                                        src={image}
                                        alt="Praise Kehinde - Full Stack Developer"
                                        className="w-full h-full object-cover object-top rounded-3xl"
                                    />

                                </div>

                                <div className="absolute -bottom-5 -right-5 bg-[#35170D] text-[#D8BFA0] px-5 py-4 rounded-4xl">

                                    <p className="font-serif italic text-2xl">
                                        Herawavecodes.
                                    </p>

                                    <p className="text-[9px] tracking-[0.3em] uppercase mt-2">
                                        Creative Technology
                                    </p>
                                </div>
                            </div>

                            <div className="md:col-span-6 lg:pl-14 lg:py-12 space-y-4">
                                <p className="text-[#A87954] uppercase tracking-[0.3em] text-[10px] mb-4">
                                    About me
                                </p>
                                <h2 className="font-serif text-4xl md:text-5xl leading-tight">
                                    More than{" "}
                                    <span className="italic text-[#A87954]">
                                        just lines
                                    </span> of code.

                                </h2>

                                <div>
                                    <p className='leading-8'>{aboutData.introduction}</p>

                                    <p className="text-[#efe0d7] leading-8 text-sm max-w-md">
                                        I enjoy the process of taking an idea,
                                        understanding its purpose and turning it
                                        into something people can actually use.
                                    </p>

                                </div>

                                <div className="border-t border-[#D8BFA0] pt-7">

                                    <p className="font-serif italic text-xl">
                                        "{aboutData.signature}"
                                    </p>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden bg-[#EED8C3] px-6 py-24 md:py-32 lg:px-16">

                <div className="mx-auto max-w-7xl">
                    <p className="text-center font-extrabold text-5xl uppercase font-serif text-shadow-2xs text-[#542B1C]">
                        My Story
                    </p>

                    <div className="text-center m-auto border-b border-[#A87954]/30 pb-16 py-10">

                        <div className="space-y-4">
                            <p className="max-w-xl m-auto text-base leading-8 text-[#756256] md:text-lg">
                                What began as curiosity about technology evolved into a passion for building digital experiences that bring ideas to life.
                            </p>
                        </div>

                    </div>

                    <div className="py-16 ">
                        <div className="">
                            {aboutData.story.map((paragraph, index) => (
                                <p
                                    key={index}
                                    className={`max-w-5xl m-auto text-[#756256] leading-8 md:text-lg md:leading-9  "lg:ml-16" }`}> {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>


                    <div className="flex flex-col justify-between gap-5 border-t border-[#A87954]/30 pt-8 sm:flex-row sm:items-center">
                        <p className="font-serif text-xl italic text-[#542B1C]">
                            Code with purpose. Create with intention.
                        </p>

                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#A87954]">
                            HERAWAVECODES
                        </p>

                    </div>
                </div>

            </section>

            <section className="relative bg-[#35170D] text-[#F5EEE5] py-16 px-6 lg:px-16 overflow-hidden">

                <div className="absolute -right-40 top-10 w-[500px] h-[500px] rounded-full border border-[#D8BFA0]/10" />

                <div className="absolute -right-24 top-24 w-[350px] h-[350px] rounded-full border border-[#D8BFA0]/10" />

                <div className="max-w-7xl mx-auto relative z-10">

                    <div className="">

                        <p className="text-[#B7A99B] leading-9 text-base md:text-lg max-w-4xl text-center m-auto">
                            {aboutData.philosophy.description}
                        </p>

                        <div className="mt-16 space-y-0">

                            {aboutData.specialties.map((item, index) => (

                                <div
                                    key={item.number}
                                    className="py-7 border-t border-[#D8BFA0]/20 flex gap-8 items-start group">

                                    <span className="text-[#A87954] text-xs">
                                        {item.number}
                                    </span>

                                    <div className="flex-1">

                                        <h3 className="font-serif text-2xl group-hover:text-[#D8BFA0] transition">
                                            {item.title}
                                        </h3>

                                        <p className="text-[#B7A99B] text-sm mt-3 leading-7">
                                            {item.description}
                                        </p>

                                    </div>

                                    <FiArrowUpRight className="text-[#D8BFA0] text-xl group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#F5EEE5] py-28 px-6 lg:px-16">

                <div className="max-w-7xl mx-auto">

                    <div className="space-y-8 m-auto mb-20">

                        <div>
                            <h2 className="text-[#280900] font-serif text-5xl md:text-7xl text-center">
                                My core
                                <span className="italic text-[#A87954]"> principles.</span>
                            </h2>

                        </div>

                        <p className="text-[#756256] text-sm leading-8 max-w-xs m-auto text-center">
                            The values that shape how I think, work,
                            collaborate and approach every new challenge.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-x-20">

                        {aboutData.principles.map((principle, index) => (

                            <div
                                key={index}
                                className="text-center py-9 gap-8 group" >

                                <div className='flex flex-col justify-center items-center m-auto'>
                                    <span className="text-center font-serif italic text-3xl text-[#C47B4A] w-12 h-12 bg-[#1c0400] rounded-full">
                                        0{index + 1}
                                    </span>

                                    <div className='flex'>
                                        <h3 className="max-w-xs font-serif text-xl md:text-2xl text-[#280900] group-hover:text-[#A9512B] transition">
                                            {principle}
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Skill />
            <section
                className="py-24 px-6 lg:px-20 text-center bg-[#EED8C3]" >
                <h2
                    className="font-serif text-4xl lg:text-5xl font-bold mb-5 leading-tight text-[#35170D]">
                    Have a project in mind?
                </h2>

                <p
                    className="text-base lg:text-lg leading-8 max-w-lg mx-auto mb-10 text-[#493126]">
                    Let&apos;s discuss your goals and build something that makes a
                    difference.
                </p>

                <Link
                    to="/contact"
                    className="inline-block px-10 py-4 rounded-full font-medium text-sm tracking-wide transition-opacity hover:opacity-80 bg-[#35170D]" >
                    Start a Conversation
                </Link>
            </section>


        </main >
    )
}