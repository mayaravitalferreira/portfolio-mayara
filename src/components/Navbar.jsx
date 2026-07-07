import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        &lt;/&gt; MY.dev
      </div>

      <ul className="menu">
  <li><a href="#inicio">Início</a></li>
  <li><a href="#sobre">Sobre</a></li>
  <li><a href="#habilidades">Tecnologias</a></li>
  <li><a href="#projetos">Projetos</a></li>
  <li><a href="#formacao">Formação</a></li>
  <li><a href="#contato">Contato</a></li>
    </ul>

      <button className="btn-cv">
        Baixar CV
      </button>
    </nav>
  );
}

export default Navbar;