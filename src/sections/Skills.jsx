import "./Skills.css";
import {
  FaJava,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaDocker
} from "react-icons/fa";

import { SiSpringboot, SiPostgresql } from "react-icons/si";

function Skills() {
  return (
    <section className="skills">

      <h2>Tecnologias</h2>

      <div className="skills-grid">

        <div className="skill-card">
          <FaJava />
          <span>Java</span>
        </div>

        <div className="skill-card">
          <SiSpringboot />
          <span>Spring Boot</span>
        </div>

        <div className="skill-card">
          <FaReact />
          <span>React</span>
        </div>

        <div className="skill-card">
          <SiPostgresql />
          <span>PostgreSQL</span>
        </div>

        <div className="skill-card">
          <FaDocker />
          <span>Docker</span>
        </div>

        <div className="skill-card">
          <FaGitAlt />
          <span>Git</span>
        </div>

        <div className="skill-card">
          <FaGithub />
          <span>GitHub</span>
        </div>

      </div>

    </section>
  );
}

export default Skills;