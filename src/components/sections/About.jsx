import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="about-image">

        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900"
          alt="Clínica"
        />

      </div>

      <div className="about-content">

        <span>QUEM SOMOS</span>

        <h2>Cuidando da sua saúde com excelência.</h2>

        <p>

          A Clínica Vida+ nasceu com o propósito de oferecer atendimento
          humanizado, tecnologia de ponta e profissionais altamente
          qualificados.

        </p>

        <p>

          Nosso compromisso é proporcionar um atendimento acolhedor,
          rápido e seguro para toda a família.

        </p>

        <button>

          Conheça nossa história

        </button>

      </div>

    </section>
  );
}

export default About;