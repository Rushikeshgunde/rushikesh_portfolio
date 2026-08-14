import "./Projects.css";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const projects = [

{
    id: "01",
    title: "Workpilot",
    description:
      "WorkPilot is a full-stack enterprise workforce and project management platform designed to streamline business operations. It features employee management, task and project tracking, attendance, role-based access control, notifications, dashboard analytics, secure authentication, and real-time collaboration through a modern, responsive interface built with React.js, Node.js, Express.js, and MySQL.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "Swagger",
      "Redux ToolKit",
      "MySQL",
      "Socket.io",
      "JWT",
      "Cloudinary",
      "Tailwind CSS",
    ],
    github: "https://github.com/Rushikeshgunde/workpilot",
    live: "https://workpilot-seven.vercel.app/",
  },



  {
    id: "02",
    title: "Invoice-Flow",
    description:
      "InvoiceFlow SaaS is a full-stack invoice and business management application built with the MERN stack. It enables businesses to manage customers, products, invoices, payments, expenses, reports, and company settings. The platform includes professional invoice generation (PDF/Print), dashboard analytics, payment tracking, authentication, and responsive UI for efficient business operations.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "CSS",
      "BootStrap",
    ],
    github: "https://github.com/Rushikeshgunde/invoiceflow-saas",
    // live: "#",
  },

  {
    id: "03",
    title: "json-formatter-validator",
    description:
      "JSON Formatter & Validator is a lightweight web application that formats, beautifies, validates, and minifies JSON data in real time. It provides instant syntax error detection, clean indentation, copy/download functionality, and a responsive user interface, making it a useful tool for developers working with APIs and JSON files.",
    tech: [
      "React",
      "Node.js",
      "Express",
       "CSS",
    ],
    github: "https://github.com/Rushikeshgunde/json-formatter-validator",
    live: "#",
  },

  {
    id: "04",
    title: "E-commerce",
    description:
      "E-Commerce Platform is a full-stack web application that enables users to browse products, manage shopping carts, place orders, and securely authenticate. It includes product management, category filtering, order tracking, responsive design, and an intuitive user experience for seamless online shopping.",
    tech: [
      "React",
      "JavaScript",
      "CSS",
      "Vite",
      "Swiper",
      "Lenis",
    ],
    github: "https://github.com/Rushikeshgunde/e-commerce",
    live: "#",
  },

  
];

export default function Projects() {
  return (
    <section className="projects" id="projects">

     

      <div className="projects-top">

        <span className="tag">
          Featured Projects
        </span>

        <h2>
          Work that speaks
          <br />
          for itself
        </h2>

        <p>
          A selection of projects that showcase my expertise in full-stack
          development and modern architecture.
        </p>

      </div>

      <div className="project-list">

        {projects.map((project) => (
          <div className="project-card" key={project.id}>

            <span className="project-label">
              ★ Flagship Project
            </span>

            <div className="project-heading">

              <h3>{project.id}</h3>

              <h1>{project.title}</h1>

            </div>

            <p className="description">
              {project.description}
            </p>

            <div className="tech-stack">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="buttons">

              <a href={project.github}>
                <FaGithub />
                GitHub
              </a>

              <a href={project.live}>
                <FaExternalLinkAlt />
                Live Demo
              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}