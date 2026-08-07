import "./Projects.css";

import {
  FaGithub,
  FaArrowUpRightFromSquare
} from "react-icons/fa6";


function Projects() {

  const projects = [
    {
      number: "01",
      title: "Portfólio em React",
      description:
        "Portfólio profissional desenvolvido em React para apresentar minhas habilidades, tecnologias e projetos.",
      technologies: ["React", "CSS"],
      status: "Em desenvolvimento",
      type: "Frontend"
    },

    {
      number: "02",
      title: "API com Spring Boot",
      description:
        "Projeto para praticar desenvolvimento de APIs REST utilizando Java e Spring Boot.",
      technologies: ["Java", "Spring Boot"],
      status: "Em desenvolvimento",
      type: "Backend"
    },

    {
      number: "03",
      title: "Sistema de Login",
      description:
        "Aplicação para estudo de autenticação de usuários utilizando Java.",
      technologies: ["Java"],
      status: "Em desenvolvimento",
      type: "Backend"
    }
  ];


  return (
    <section className="projects" id="projetos">

      <div className="section-header projects-header">

        <span className="section-tag">
          03 — Projetos
        </span>

        <h2>
          Projetos que estou
          <span> construindo</span>
        </h2>

        <p>
          Alguns dos projetos que desenvolvi durante minha jornada
          de aprendizado em tecnologia.
        </p>

      </div>


      <div className="projects-grid">

        {projects.map((project) => (

          <article
            className="project-card"
            key={project.number}
          >

            <div className="project-top">

              <span className="project-number">
                {project.number}
              </span>

              <span className="project-type">
                {project.type}
              </span>

            </div>


            <div className="project-content">

              <h3>
                {project.title}
              </h3>

              <p>
                {project.description}
              </p>


              <div className="tags">

                {project.technologies.map((technology) => (

                  <span key={technology}>
                    {technology}
                  </span>

                ))}

              </div>

            </div>


            <div className="project-footer">

              <span className="project-status">
                <span></span>
                {project.status}
              </span>

              <div className="project-actions">

                <button
                  className="project-button"
                  type="button"
                  disabled
                  title="Projeto ainda em desenvolvimento"
                >
                  <FaGithub />
                </button>

                <button
                  className="project-button"
                  type="button"
                  disabled
                  title="Projeto ainda em desenvolvimento"
                >
                  <FaArrowUpRightFromSquare />
                </button>

              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}


export default Projects;