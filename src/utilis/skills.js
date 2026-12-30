const skills = {
  categories: [
    {
      title: "Frontend",
      description: "Building responsive, visually refined user interfaces that deliver exceptional experiences across all devices.",
      skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
    },
    {
      title: "Backend",
      description: "Developing robust server-side logic, secure authentication flows, and clean API architecture.",
      skills: ["Node.js", "JWT","Express.js", "REST APIs", "File Upload", "Authentication & Authorization"],
    },
    {
      title: "Database",
      description: "Designing and managing relational data structures with an emphasis on integrity and performance.",
      skills: ["MySQL", "postgresql", "Sequelize ORM"],
    },
    {
      title: "Tools",
      description: "Leveraging industry-standard developer tools to streamline workflow, collaboration, and delivery.",
      skills: ["Git", "GitHub", "Postman", "Leaflet", "VS Code"],
    },
  ],
};

export const skillIconMap = {
  "HTML": "FaHtml5",
  "CSS": "FaCss3Alt",
  "JavaScript": "IoLogoJavascript",
  "React": "FaReact",
  "Tailwind CSS": "SiTailwindcss",
  "Bootstrap": "FaBootstrap",
  "Node.js": "FaNodeJs",
  "Express.js": "SiExpress",
  "postgresql": "SiPostgresql",
  "REST APIs": "TbApi",
  "Authentication & Authorization": "MdSecurity",
  "JWT": "SiJsonwebtokens",
  "File Upload": "MdUploadFile",
  "MySQL": "SiMysql",
  "Sequelize ORM": "SiSequelize",
  "Git": "FaGitAlt",
  "GitHub": "FaGithub",
  "Postman": "SiPostman",
  "VS Code": "VscVscode",
  "Leaflet": "SiLeaflet",
};

export default skills;
