import "./Projects.css";

import {
  FaGithub,
  FaArrowUpRightFromSquare
} from "react-icons/fa6";

function Projects() {

  const projects = [
    {
      number: "01",
      title: "ToDo List",
      description:
        "Aplicação para gerenciamento de tarefas, desenvolvida com React no frontend e Java com Spring Boot no backend, utilizando API REST para comunicação.",
      technologies: ["React", "Java", "Spring Boot", "API REST"],
      status: "Projeto desenvolvido",
      type: "Full Stack",
      githubBackend: "https://github.com/mayaravitalferreira/todo-list-backend",
      githubFrontend: "https://github.com/mayaravitalferreira/todo-list-frontend"
    },

    {
      number: "02",
      title: "Portfólio em React",
      description:
        "Portfólio profissional desenvolvido em React para apresentar minha formação, tecnologias, projetos e trajetória na área de tecnologia.",
      technologies: ["React", "JavaScript", "CSS"],
      status: "Publicado",
      type: "Frontend",
      github:
        "https://github.com/mayaravitalferreira/portfolio-mayara"
    },

    {
      number: "03",
      title: "Sistema de Gestão Acadêmica",
      description:
        "Projeto em desenvolvimento para gerenciamento acadêmico, com foco na aplicação prática de conceitos de backend, banco de dados e desenvolvimento de sistemas.",
      technologies: ["Java", "Spring Boot", "PostgreSQL"],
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
          Projetos que 
          <span> desenvolvi</span>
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


            <div className="project-actions">

  {project.github && (
    <a
      className="project-button"
      href={project.github}
      target="_blank"
      rel="noreferrer"
      title="Ver projeto no GitHub"
    >
      <FaGithub />
    </a>
  )}

  {project.githubBackend && (
    <a
      className="project-button"
      href={project.githubBackend}
      target="_blank"
      rel="noreferrer"
      title="Ver backend no GitHub"
    >
      <FaGithub />
    </a>
  )}

  {project.githubFrontend && (
    <a
      className="project-button"
      href={project.githubFrontend}
      target="_blank"
      rel="noreferrer"
      title="Ver frontend no GitHub"
    >
      <FaArrowUpRightFromSquare />
    </a>
  )}

</div>


          </article>

        ))}

      </div>

    </section>
  );
}

export default Projects;