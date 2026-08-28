import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">

      <div className="logo">
        &lt;/&gt; Mayara<span>.dev</span>
      </div>

      <nav className={menuOpen ? "menu nav-open" : "menu"}>
        <a href="#inicio" onClick={() => setMenuOpen(false)}>
          Início
        </a>

        <a href="#sobre" onClick={() => setMenuOpen(false)}>
          Sobre
        </a>

        <a href="#habilidades" onClick={() => setMenuOpen(false)}>
          Tecnologias
        </a>

        <a href="#projetos" onClick={() => setMenuOpen(false)}>
          Projetos
        </a>

        <a href="#formacao" onClick={() => setMenuOpen(false)}>
          Formação
        </a>

        <a href="#contato" onClick={() => setMenuOpen(false)}>
          Contato
        </a>

        <a
          href="/Curriculo_Mayara_Ferreira.pdf"
          className="btn-cv mobile-cv"
          download="Curriculo_Mayara_Ferreira.pdf"
        >
          Currículo
        </a>
      </nav>

      <a
        href="/Curriculo_Mayara_Ferreira.pdf"
        className="btn-cv desktop-cv"
        download="Curriculo_Mayara_Ferreira.pdf"
      >
        Currículo
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Abrir menu"
      >
        ☰
      </button>

    </header>
  );
}

export default Navbar;