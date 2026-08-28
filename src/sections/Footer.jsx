import "./Footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp
} from "react-icons/fa";


function Footer() {

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };


  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-main">

          <div className="footer-brand">

            <h2>
              Mayara<span>.dev</span>
            </h2>

            <p>
              Estudante de Sistemas de Informação,
              construindo minha trajetória na área de tecnologia.
            </p>

          </div>


          <div className="footer-social">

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


        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} Mayara Ferreira
          </span>

          <span>
            Desenvolvido com React 💜
          </span>

        </div>

      </div>


      <button
        className="back-top"
        onClick={backToTop}
        aria-label="Voltar ao topo"
      >
        <FaArrowUp />
      </button>

    </footer>
  );
}


export default Footer;