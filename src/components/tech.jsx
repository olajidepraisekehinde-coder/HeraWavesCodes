import React from 'react'

import { FaNodeJs, FaReact, FaHtml5, FaCss3Alt } from 'react-icons/fa6'
import { SiExpress, SiJavascript, SiMysql, SiTailwindcss, SiBootstrap, SiSequelize, SiPostgresql, SiLeaflet } from 'react-icons/si'
import { BiLogoGithub } from 'react-icons/bi'

export default function Techskill() {


    const technologies = [
        { name: "React", icon: <FaReact />, color: "text-[#61DAFB]" },
        { name: "JavaScript", icon: <SiJavascript />, color: "text-[#D6B52C]" },
        { name: "Node.js", icon: <FaNodeJs />, color: "text-[#68A063]" },
        { name: "Express", icon: <SiExpress />, color: "text-[#493126]" },
        { name: "HTML5", icon: <FaHtml5 />, color: "text-[#E76F3C]" },
        { name: "CSS3", icon: <FaCss3Alt />, color: "text-[#2878C7]" },
        { name: "Tailwind", icon: <SiTailwindcss />, color: "text-[#38BDF8]" },
        { name: "Bootstrap", icon: <SiBootstrap />, color: "text-[#7952B3]" },
        { name: "MySQL", icon: <SiMysql />, color: "text-[#4479A1]" },
        { name: "Postgresql", icon: <SiPostgresql />, color: "text-[#4479A1]" },
        { name: "Leaflet", icon: <SiLeaflet />, color: "text-[#4479A1]" },
        { name: "Sequelize", icon: <SiSequelize />, color: "text-[#52B0E7]" },
        { name: "GitHub", icon: <BiLogoGithub />, color: "text-[#493126]" },
    ]
    return (
        <div>
            <div className="grid grid-cols-3 gap-3">

                {technologies.map((tech) => (
                    <div
                        key={tech.name}
                        className="bg-[#F5EEE5] rounded-2xl p-4 flex flex-col items-center justify-center gap-3 hover:-translate-y-1 hover:shadow-md transition duration-300"
                    >
                        <span className={`text-3xl ${tech.color}`}>
                            {tech.icon}
                        </span>

                        <span className="text-xs font-medium text-[#493126] text-center">
                            {tech.name}
                        </span>
                    </div>
                ))}

            </div>
        </div>
    )
}
