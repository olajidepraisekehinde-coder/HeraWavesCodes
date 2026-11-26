import React from 'react'
import { FaGithub, FaLinkedinIn, FaEnvelope, FaArrowUpRightFromSquare } from 'react-icons/fa6'

const Contact = () => {
    const contactLinks = [
        {
            number: '01',
            name: 'GitHub',
            description: 'Explore my code and development projects.',
            value: 'olajidepraisekehinde-coder',
            link: 'https://github.com/olajidepraisekehinde-coder',
            icon: <FaGithub />,
        },
        {
            number: '02',
            name: 'LinkedIn',
            description: 'Connect with me professionally.',
            value: 'Let’s connect professionally',
            link: 'https://www.linkedin.com/in/olajide-praise-kehinde-610565411',
            icon: <FaLinkedinIn />,
        },
        {
            number: '03',
            name: 'Email',
            description: 'Have an opportunity or project in mind?',
            value: 'Email For More Inquiry',
            link: 'mailto:olajidepraisekeinde@gmail.com',
            icon: <FaEnvelope />,
        },
    ]

    return (
        <main id="contact" className="bg-[#F5EEE5] min-h-screen">
            <section className="px-6 lg:px-16 py-24 lg:py-32">
                <h1 className='text-center font-extrabold text-5xl mb-12 py-16 uppercase font-serif'>Contact On Us</h1>
                <div className="max-w-7xl mx-auto">

                    <div className="flex items-center justify-between mb-14">
                        <p className="uppercase tracking-[0.3em] text-xs text-[#542B1C]">
                            Get in touch with Herawavescodes
                        </p>
                    </div>

                    <div className="border-t border-[#35170D]/20">

                        {contactLinks.map((item) => (
                            <a
                                key={item.number}
                                href={item.link}
                                target={item.name !== 'Email' ? '_blank' : undefined}
                                rel={item.name !== 'Email' ? 'noopener noreferrer' : undefined}
                                className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center py-10 md:py-14 border-b border-[#35170D]/20 transition-all duration-500 hover:px-5" >

                                <div className="md:col-span-1">
                                    <span className="text-sm text-[#A87954]">
                                        {item.number}
                                    </span>
                                </div>

                                <div className="md:col-span-1">
                                    <div className="w-12 h-12 rounded-full border border-[#35170D]/20 flex items-center justify-center text-xl text-[#542B1C] group-hover:bg-[#35170D] group-hover:text-[#F5EEE5] transition-all duration-500">
                                        {item.icon}
                                    </div>
                                </div>

                                <div className="md:col-span-5">
                                    <h2 className="font-serif text-4xl md:text-5xl text-[#35170D] group-hover:italic transition-all duration-500">
                                        {item.name}
                                    </h2>

                                    <p className="text-sm text-[#8B7768] mt-3">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="md:col-span-4 md:text-right">
                                    <span className="text-sm md:text-base text-[#542B1C] break-all">
                                        {item.value}
                                    </span>
                                </div>

                                <div className="md:col-span-1  md:text-right">
                                    <FaArrowUpRightFromSquare className="text-[#A87954] text-lg group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#EED8C3] px-6 lg:px-16 py-12">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center md:justify-between md:items-center gap-6">
                    <div className="text-center md:text-left">
                        <h3 className="font-serif text-2xl text-[#35170D]">
                            HERAWAVECODES
                        </h3>

                        <p className="text-xs uppercase tracking-[0.3em] text-[#8B6450] mt-2">
                            Code. Create. Innovate.
                        </p>
                    </div>

                    <p className="text-center text-sm text-[#765441]">
                        Building meaningful digital experiences.
                    </p>

                    <span className="text-center text-xs text-[#8B6450]">
                        © {new Date().getFullYear()} HERAWAVECODES
                    </span>

                </div>

            </section>

        </main >
    )
}

export default Contact