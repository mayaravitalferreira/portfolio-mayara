import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <button
        className="back-top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >
        <FaArrowUp />
      </button>

      <h2>Mayara Ferreira</h2>

      <p>
        Desenvolvedora Full Stack em Formação • Estudante de Sistemas de Informação
      </p>

      <div className="footer-social">

        <a href="#" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a href="#" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>

        <a href="mailto:seuemail@gmail.com">
          <FaEnvelope />
        </a>

      </div>

      <span>
        © {new Date().getFullYear()} Mayara Ferreira. Todos os direitos reservados.
      </span>

    </footer>
  );
}

export default Footer;