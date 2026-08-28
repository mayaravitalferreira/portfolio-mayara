import "./About.css";

function About() {
  return (
    <section className="about" id="sobre">

      <div className="section-header">

        <span className="section-tag">
          01 — Sobre mim
        </span>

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
            Sou estudante de <strong>Sistemas de Informação</strong> e estou
            em busca da minha primeira oportunidade na área de Tecnologia.
            Tenho interesse em desenvolvimento de software e venho explorando
            diferentes áreas para descobrir onde posso me desenvolver ainda mais.
          </p>

          <p>
            Durante meus estudos, venho praticando com Java, Spring Boot,
            React, APIs REST, PostgreSQL e Docker, desenvolvendo projetos
            para transformar o conhecimento teórico em experiência prática.
          </p>

          <p>
            Sou uma pessoa dedicada, curiosa e estou sempre buscando aprender
            algo novo. Acredito que cada projeto é uma oportunidade de evoluir,
            adquirir experiência e me preparar para os desafios da área de tecnologia.
          </p>

        </div>


        <div className="about-cards">

          <div className="about-info-card">

            <span className="about-icon">
              🎓
            </span>

            <div>

              <h3>
                Formação
              </h3>

              <p>
                Sistemas de Informação
              </p>

            </div>

          </div>


          <div className="about-info-card">

            <span className="about-icon">
              💻
            </span>

            <div>

              <h3>
                Estudos
              </h3>

              <p>
                Java, React e Spring Boot
              </p>

            </div>

          </div>


          <div className="about-info-card">

            <span className="about-icon">
              🚀
            </span>

            <div>

              <h3>
                Objetivo
              </h3>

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