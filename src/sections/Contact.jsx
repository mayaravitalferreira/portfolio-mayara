import "./Contact.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";


function Contact() {
  return (
    <section className="contact" id="contato">

      <div className="contact-content">

        <span className="section-tag">
          05 — Contato
        </span>

        <h2>
          Vamos conversar
          <span>?</span>
        </h2>

        <p>
          Estou em busca da minha primeira oportunidade na área de
          Tecnologia. Será um prazer conversar com você!
        </p>


        <div className="contact-buttons">

          <a
            href="https://github.com/mayaravitalferreira"
            target="_blank"
            rel="noreferrer"
            className="contact-button"
          >
            <span className="contact-icon">
              <FaGithub />
            </span>

            <span className="contact-info">
              <small>Confira meus projetos</small>
              <strong>GitHub</strong>
            </span>

            <span className="contact-arrow">
              ↗
            </span>
          </a>


          <a
            href="https://linkedin.com/in/mayara-ferreira-29b3353aa/"
            target="_blank"
            rel="noreferrer"
            className="contact-button"
          >
            <span className="contact-icon">
              <FaLinkedin />
            </span>

            <span className="contact-info">
              <small>Vamos nos conectar</small>
              <strong>LinkedIn</strong>
            </span>

            <span className="contact-arrow">
              ↗
            </span>
          </a>


          <a
            href="mailto:mayaravitalferreira@gmail.com"
            className="contact-button"
          >
            <span className="contact-icon">
              <FaEnvelope />
            </span>

            <span className="contact-info">
              <small>Entre em contato</small>
              <strong>E-mail</strong>
            </span>

            <span className="contact-arrow">
              ↗
            </span>
          </a>

        </div>

      </div>

    </section>
  );
}


export default Contact;