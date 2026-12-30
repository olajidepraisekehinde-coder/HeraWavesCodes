import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt } from 'react-icons/fa6'
import { SiJavascript, SiTailwindcss, SiBootstrap, SiMysql, SiSequelize, SiExpress, SiPostman, SiPostgresql, SiLeaflet } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { BiLogoGithub } from 'react-icons/bi'
import skillData from '../utilis/skills.js'

const iconMap = {
    HTML: <FaHtml5 />,
    CSS: <FaCss3Alt />,
    JavaScript: <SiJavascript />,
    React: <FaReact />,
    'Tailwind CSS': <SiTailwindcss />,
    Bootstrap: <SiBootstrap />,
    'Node.js': <FaNodeJs />,
    'Express.js': <SiExpress />,
    MySQL: <SiMysql />,
    postgresql: <SiPostgresql />,
    'Sequelize ORM': <SiSequelize />,
    Git: <FaGitAlt />,
    GitHub: <BiLogoGithub />,
    Postman: <SiPostman />,
    Leaflet: <SiLeaflet />,
    'VS Code': <VscVscode />,
}

// function padNum(n) {
//     return String(n + 1).padStart(2, '0')
// }

export default function Skill() {
    return (
        <main id="skills">

            <section className="py-12 bg-[#1c0400] w-full px-6 md:px-16 lg:px-24">

                <div className='py-6'>

                    <h1 className='text-center font-extrabold text-shadow-2xs text-4xl uppercase text-[#F2D6BE]'>MY Skills</h1>
                </div>

                <div className="max-w-6xl mx-auto">
                    {skillData.categories.map((category, index) => (
                        <div key={category.title}>
                            <div className="flex flex-col justify-center items-center m-auto gap-10 lg:gap-16 py-10 relative">
                                <div className="lg:w-1/3 relative">
                                    <span
                                        className="absolute -top-8 left-0 font-serif italic leading-none select-none pointer-events-none z-0"
                                        style={{
                                            fontSize: '180px',
                                            color: '#A87954',
                                            opacity: 0.15,
                                            lineHeight: 1,
                                        }}>
                                    </span>

                                    <div className="text-center relative z-10">
                                        <p
                                            className="text-3xl font-bold uppercase tracking-[0.3em] mb-4 text-[#A9512B]">
                                            {category.title}
                                        </p>
                                        <p className="text-sm leading-relaxed text-[#dad3ce]">
                                            {category.description}
                                        </p>
                                    </div>

                                </div>

                                <div className="lg:w-2/3 grid grid-cols-2 gap-3 justify-items-center  pt-2">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="shadow-2xl rounded-4xl text-[#35170D] inline-flex bg-[#EAE2D9] items-center gap-2 px-6 py-3 border border-[#D8BFA0] text-sm font-medium transition-all duration-300 cursor-default hover:bg-[#35170D] hover:text-[#F5EEE5]">

                                            {iconMap[skill] && (
                                                <span className="text-2xl font-bold" aria-hidden="true">
                                                    {iconMap[skill]}
                                                </span>
                                            )}
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {index < skillData.categories.length - 1 && (
                                <hr className="border-t border-[#D8BFA0]/30" />
                            )}
                        </div>
                    ))}
                </div>
            </section>

            <section
                className="bg-[#280900] w-full py-24 px-6 md:px-16 text-center">
                <blockquote className="font-serif italic text-3xl md:text-4xl lg:text-5xl leading-snug mb-6" style={{ color: '#F5EEE5' }}>
                    Technology is a craft. I treat it as one.
                </blockquote>
                <p className="text-sm tracking-widest uppercase" style={{ color: '#D8BFA0' }}>
                    — HERAWAVECODES
                </p>
            </section>
        </main>
    )
}
