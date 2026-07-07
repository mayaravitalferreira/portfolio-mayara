import "./Education.css";

function Education() {
  return (
    <section className="education">
      <h2>Formação</h2>

      <div className="education-card">

        <div className="education-item">
          <h3>Sistemas de Informação</h3>
          <span>Graduação</span>

          <p>
            Atualmente cursando Sistemas de Informação, desenvolvendo
            conhecimentos em programação, banco de dados,
            engenharia de software e desenvolvimento web.
          </p>
        </div>

        <div className="education-item">
          <h3>Cursos Complementares</h3>

          <p>
            Estudos contínuos em Java, Spring Boot, React,
            HTML, CSS, JavaScript, Git, GitHub,
            Docker e PostgreSQL.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Education;