import "./About.css";

function About() {
  return (
    <section className="about" id="sobre">

      <div className="section-header">
        <span className="section-tag">01 — Sobre mim</span>

        <h2>
          Conheça um pouco
          <span> da minha jornada</span>
        </h2>

        <p>
          Estou construindo minha carreira através de aprendizado,
          prática e projetos.
        </p>
      </div>


      <div className="about-content">

        <div className="about-text">

          <p>
            Sou estudante de <strong>Sistemas de Informação</strong> e estou em
            busca da minha primeira oportunidade na área de Tecnologia.
          </p>

          <p>
            Tenho estudado Java, Spring Boot, React, APIs REST,
            PostgreSQL e Docker, sempre buscando evoluir e construir
            projetos que fortaleçam meu aprendizado.
          </p>

          <p>
            Acredito que dedicação, curiosidade e aprendizado constante
            são as melhores ferramentas para crescer como desenvolvedora.
          </p>

        </div>


        <div className="about-cards">

          <div className="about-info-card">

            <span className="about-icon">🎓</span>

            <div>
              <h3>Formação</h3>

              <p>
                Sistemas de Informação
              </p>
            </div>

          </div>


          <div className="about-info-card">

            <span className="about-icon">💻</span>

            <div>
              <h3>Estudos</h3>

              <p>
                Java, React e Spring Boot
              </p>
            </div>

          </div>


          <div className="about-info-card">

            <span className="about-icon">🚀</span>

            <div>
              <h3>Objetivo</h3>

              <p>
                Primeira oportunidade em Tecnologia
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;