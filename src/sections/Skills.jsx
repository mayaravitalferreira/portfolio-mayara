import "./Skills.css";

import {
  FaJava,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaDocker
} from "react-icons/fa";

import {
  SiSpringboot,
  SiPostgresql,
  SiPython
} from "react-icons/si";


function Skills() {

  const technologies = [
    {
      icon: <FaJava />,
      name: "Java",
      category: "Backend"
    },

    {
      icon: <SiSpringboot />,
      name: "Spring Boot",
      category: "Backend"
    },

    {
      icon: <SiPython />,
      name: "Python",
      category: "Básico"
    },

    {
      icon: <FaReact />,
      name: "React",
      category: "Frontend"
    },

    {
      icon: <SiPostgresql />,
      name: "PostgreSQL",
      category: "Banco de Dados"
    },

    {
      icon: <FaDocker />,
      name: "Docker",
      category: "Ferramentas"
    },

    {
      icon: <FaGitAlt />,
      name: "Git",
      category: "Versionamento"
    },

    {
      icon: <FaGithub />,
      name: "GitHub",
      category: "Versionamento"
    }
  ];


  return (
    <section className="skills" id="habilidades">

      <div className="section-header skills-header">

        <span className="section-tag">
          02 — Tecnologias
        </span>

        <h2>
          Ferramentas que estou
          <span> aprendendo</span>
        </h2>

        <p>
          Tecnologias que venho estudando e utilizando
          em projetos para colocar meus conhecimentos em prática.
        </p>

      </div>


      <div className="skills-grid">

        {technologies.map((technology) => (

          <div
            className="skill-card"
            key={technology.name}
          >

            <div className="skill-icon">
              {technology.icon}
            </div>

            <div className="skill-info">

              <h3>
                {technology.name}
              </h3>

              <span>
                {technology.category}
              </span>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}


export default Skills;