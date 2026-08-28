import "./Hero.css";
import foto from "../assets/Foto.jpeg";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="inicio">

      <div className="hero-left">

        
        <div className="status-badge">
          <span className="status-dot"></span>
          Disponível para Estágio
        </div>

        <span className="hero-tag">
          👋 Olá, eu sou
        </span>


        <h1>
          MAYARA
          <br />
          <span>FERREIRA</span>
        </h1>

        <h2>
          Estudante de Sistemas de Informação
        </h2>

        <p className="hero-description">
          Sou estudante de Sistemas de Informação e estou construindo
          minha trajetória na área de tecnologia, com foco em desenvolvimento
          de aplicações e aprendizado contínuo.
        </p>

        <div className="hero-buttons">

          <a href="#projetos" className="btn-primary">
            Ver Projetos
          </a>

          <a href="#contato" className="btn-secondary">
            Fale Comigo
          </a>

        </div>

        <div className="hero-scroll">
          ↓ Role para descobrir mais
        </div>

        <div className="hero-social">

          <a
            href="https://github.com/mayaravitalferreira"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/mayara-ferreira-29b3353aa/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:mayaravitalferreira@gmail.com"
            aria-label="E-mail"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

      <div className="hero-right">

        <div className="photo-container">

          <div className="photo-glow"></div>

          <img
            src={foto}
            alt="Foto de Mayara Ferreira"
            className="hero-photo"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;