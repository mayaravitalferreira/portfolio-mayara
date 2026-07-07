import "./Projects.css";

function Projects() {
  return (
    <section className="projects">

      <h2>Projetos</h2>

      <div className="projects-grid">

        <div className="project-card">
          <h3>Portfólio em React</h3>

          <p>
            Portfólio profissional desenvolvido em React para apresentar minhas
            habilidades, tecnologias e projetos.
          </p>

          <div className="tags">
            <span>React</span>
            <span>CSS</span>
          </div>

          <button>Em desenvolvimento</button>
        </div>

        <div className="project-card">
          <h3>API com Spring Boot</h3>

          <p>
            Projeto para praticar desenvolvimento de APIs REST utilizando Java e
            Spring Boot.
          </p>

          <div className="tags">
            <span>Java</span>
            <span>Spring Boot</span>
          </div>

          <button>Em desenvolvimento</button>
        </div>

        <div className="project-card">
          <h3>Sistema de Login</h3>

          <p>
            Aplicação para estudo de autenticação de usuários utilizando Java.
          </p>

          <div className="tags">
            <span>Java</span>
          </div>

          <button>Em desenvolvimento</button>
        </div>

      </div>

    </section>
  );
}

export default Projects;