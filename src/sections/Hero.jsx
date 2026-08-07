import "./Hero.css";
import foto from "../assets/foto.jpg";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="inicio">

      {/* Lado esquerdo */}
      <div className="hero-left">

        <div className="hero-tag">
          <span>👋</span>
          Olá, eu sou
        </div>

        <div className="status-badge">
          <span className="status-dot"></span>
          Disponível para Estágio
        </div>

        <h1>
          MAYARA
          <br />
          <span>FERREIRA</span>
        </h1>

        <h2>
          Estudante de Sistemas de Informação
        </h2>

        <p className="hero-description">
          Estudante de Sistemas de Informação apaixonada por
          desenvolvimento web, criando aplicações modernas com
          React, Java e Spring Boot.
        </p>

        <div className="hero-buttons">

          <a href="#projetos" className="btn-primary">
            Ver Projetos
          </a>

          <a href="#contato" className="btn-secondary">
            Fale Comigo
          </a>

        </div>

        <div className="hero-social">

          <a
            href="#"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="#"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:seuemail@gmail.com"
            aria-label="E-mail"
          >
            <FaEnvelope />
          </a>

        </div>

        <a href="#sobre" className="hero-scroll">
          <FaArrowDown />
          <span>Role para descobrir mais</span>
        </a>

      </div>


      {/* Lado direito */}
      <div className="hero-right">

        <div className="photo-container">

          <div className="photo-glow"></div>

          <div className="photo-ring photo-ring-one"></div>

          <div className="photo-ring photo-ring-two"></div>

          <img
            src={foto}
            alt="Mayara Ferreira"
            className="hero-photo"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;