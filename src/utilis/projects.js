import nestora from "../assets/nestora.jpeg"
import forgefit from "../assets/forgefit.jpeg"
import zelora from "../assets/zelora.jpeg"
import edusight from "../assets/edusight.jpeg"
import hera from "../assets/hera.jpeg"
import lyx from "../assets/lyx.jpeg"
import coding from "../assets/coding.jpg"
import NEIP from "../assets/neip.png"

const projects = [
    {
        number: "01",
        name: "Nestora",
        category: "Hospitality / Web Design",
        description: "A luxury hotel website designed to deliver an elegant digital experience with a focus on visual presentation and usability.",
        stack: ["React", "JavaScript", "Tailwind CSS"],
        image: nestora,
        theme: "bg-[#493126]",
        initials: "N.",
        github: "https://github.com/olajidepraisekehinde-coder/Nestora-hotel",
        live: "https://nestora-luxury-hotel.netlify.app",
    },
    {
        number: "02",
        name: "TaskFlow API",
        category: "Backend / REST API",
        description: "A task management REST API developed with Node.js, Express, Sequelize and MySQL, featuring user authentication and task management functionality.",
        stack: ["Node.js", "Express", "MySQL", "Sequelize"],
        image: coding,
        theme: "bg-[#35170D]",
        initials: "T.",
        github: "https://github.com/olajidepraisekehinde-coder/Taskflow_api",
    },

    {
        number: "03",
        name: "EDUSIGHT",
        category: "Education / Web Application",
        description: "An education-focused web project built to present information through a structured and user-friendly interface.",
        stack: ["React", "JavaScript", "CSS"],
        image: edusight,
        theme: "bg-[#35170D]",
        initials: "E.",
        github: "https://github.com/olajidepraisekehinde-coder/Edusight",
        live: "https://edusight-platform.netlify.app",
    },
    {
        number: "04",
        name: "HERA",
        category: "Web Development",
        description: "A modern web experience showcasing frontend development, interface design and attention to detail.",
        stack: ["React", "JavaScript", "TailwindCSS"],
        image: hera,
        theme: "bg-[#76513E]",
        initials: "H.",
        github: "https://github.com/olajidepraisekehinde-coder/Hera-ecommerce",
        live: "https://hera-ecommerce.netlify.app",
    },
    {
        number: "05",
        name: "zelora",
        category: "wedding",
        description: "An elegant wedding website created to present a memorable celebration through a thoughtful digital experience.",
        stack: ["React", "TailwindCSS", "javascript"],
        image: zelora,
        theme: "bg-[#493126]",
        initials: "L.",
        github: "https://github.com/olajidepraisekehinde-coder/Zelora-wedding",
        live: "https://zelora-wedding.vercel.app",
    },
    {
        number: "05",
        name: "lynxan-portfolio",
        category: "Portfolio",
        description: "A personal portfolio of a Graphic designer and also a video editor and a creator.",
        stack: ["React", "TailwindCSS", "JavaScript", "CMS"],
        image: lyx,
        theme: "bg-[#493126]",
        initials: "L.",
        github: "https://github.com/olajidepraisekehinde-coder/Client-Portfolio",
        live: "https://lynxan-portfolio.netlify.app",
    },
    {
        number: "06",
        name: "ForgeFit",
        category: "Fitness / Web Application",
        description: "A fitness-focused digital experience combining modern interface design with an engaging user experience.",
        stack: ["React", "JavaScript", "TailwindCSS"],
        image: forgefit,
        theme: "bg-[#6B4532]",
        initials: "F.",
        github: "https://github.com/olajidepraisekehinde-coder/ForgeFit",
        live: "https://forgefitgym-fit.netlify.app",
    },
    {
        number: "07",
        name: "Nigeria Energy Intelligence Platform",
        category: "Electricity",
        description: "Full-stack Nigeria Energy Intelligence platform featuring interactive maps, energy analytics, project records and dataset management.",
        stack: ["React", "JavaScript", "TailwindCSS", "postgreSQL", "MySQL", "Nodejs", "Expressjs","REST API","Leaflet", "PostGis"],
        image: NEIP,
        theme: "bg-[#6B4532]",
        initials: "N.",
        github: "https://github.com/olajidepraisekehinde-coder/neip-energy-intelligence-platform.git",
        live: "https://neip-energy.netlify.app",
    }
]
export default projects


