import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">
        &lt;/&gt; Mayara<span>.dev</span>
      </div>


      <nav>

        <ul className="menu">

          <li>
            <a href="#inicio">
              Início
            </a>
          </li>

          <li>
            <a href="#sobre">
              Sobre
            </a>
          </li>

          <li>
            <a href="#habilidades">
              Tecnologias
            </a>
          </li>

          <li>
            <a href="#projetos">
              Projetos
            </a>
          </li>

          <li>
            <a href="#formacao">
              Formação
            </a>
          </li>

          <li>
            <a href="#contato">
              Contato
            </a>
          </li>

        </ul>

      </nav>


      <a
  href="/Curriculo_Mayara_Ferreira.pdf"
  className="btn-cv"
  download="Curriculo_Mayara_Ferreira.pdf"
>
  Currículo
</a>

    </header>
  );
}

export default Navbar;