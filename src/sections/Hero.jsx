import "./Hero.css";
import foto from "../assets/foto.jpg";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="inicio">

      <div className="hero-left">

        <span className="hero-tag">
          👋 Olá, eu sou
        </span>

        <h1>
          MAYARA
          <br />
          <span>FERREIRA</span>
        </h1>

        <h2>Estudante de Sistemas de Informação</h2>

        <p>
          Transformando aprendizado em projetos reais.
          Atualmente estudando Java, Spring Boot,
          React e desenvolvimento Full Stack,
          buscando minha primeira oportunidade na área de TI.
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

          <a href="#">
            <FaGithub />
          </a>

          <a href="#">
            <FaLinkedin />
          </a>

          <a href="#">
            <FaEnvelope />
          </a>

        </div>

      </div>

      <div className="hero-right">

        <div className="photo-container">

          <div className="photo-glow"></div>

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