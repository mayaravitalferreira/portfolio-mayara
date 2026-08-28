import "./Education.css";

function Education() {
  return (
    <section className="education" id="formacao">

      <div className="section-header education-header">

        <span className="section-tag">
          04 — Formação
        </span>

        <h2>
          Minha jornada de
          <span> aprendizado</span>
        </h2>

        <p>
          Minha formação acadêmica e os conhecimentos que venho
          desenvolvendo ao longo da minha jornada em tecnologia.
        </p>

      </div>


      <div className="education-timeline">

        <div className="education-line"></div>


        {/* GRADUAÇÃO */}

        <article className="education-item">

          <div className="education-dot"></div>

          <div className="education-card">

            <div className="education-card-top">

              <span className="education-icon">
                🎓
              </span>

              <span className="education-status">
                Em andamento
              </span>

            </div>


            <div className="education-content">

              <span className="education-type">
                Graduação
              </span>

              <h3>
                Sistemas de Informação
              </h3>

              <p>
                Atualmente cursando Sistemas de Informação,
                desenvolvendo conhecimentos em programação,
                banco de dados, engenharia de software e
                desenvolvimento web.
              </p>

            </div>

          </div>

        </article>

        <article className="education-item">

  <div className="education-dot"></div>

  <div className="education-card">

    <div className="education-card-top">

      <span className="education-icon">
        🤖
      </span>

      <span className="education-status">
        Em andamento
      </span>

    </div>

    <div className="education-content">

      <span className="education-type">
        Curso Complementar
      </span>

      <h3>
        Inteligência Artificial
      </h3>

      <p>
        Atualmente estudando Inteligência Artificial por meio da
        plataforma do Bradesco, ampliando meus conhecimentos sobre
        tecnologia e suas aplicações.
      </p>

    </div>

  </div>

</article>


        {/* CURSOS COMPLEMENTARES */}

        <article className="education-item">

          <div className="education-dot"></div>

          <div className="education-card">

            <div className="education-card-top">

              <span className="education-icon">
                📚
              </span>

              <span className="education-status">
                Estudos contínuos
              </span>

            </div>


            <div className="education-content">

              <span className="education-type">
                Cursos Complementares
              </span>

              <h3>
                Desenvolvimento de Software
              </h3>

              <p>
                Estudos contínuos em Java, Spring Boot, React,
                HTML, CSS, JavaScript, Git, GitHub, Docker
                e PostgreSQL.
              </p>

              <p>
                <strong>Curso concluído:</strong>{" "}
                Linguagem de Programação Python - Básico —
                Escola Virtual, com carga horária de 18 horas.
              </p>

            </div>

          </div>

        </article>


      </div>

    </section>
  );
}

export default Education;