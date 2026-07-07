import "./Contact.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact">

      <h2>Contato</h2>

      <p>
        Estou em busca da minha primeira oportunidade na área de Tecnologia.
        Será um prazer conversar com você!
      </p>

      <div className="contact-buttons">

        <a
          href="https://github.com/mayaravitalferreira"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/mayara-ferreira-29b3353aa/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
          LinkedIn
        </a>

        <a href="mailto:mayaravitalferreira@gmail.com">
          <FaEnvelope />
          E-mail
        </a>


      </div>

    </section>
  );
}

export default Contact;