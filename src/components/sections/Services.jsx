import "./Services.css";

const services = [
  {
    id: 1,
    icon: "❤️",
    title: "Cardiologia",
    description:
      "Diagnóstico e tratamento das doenças do coração com equipamentos modernos."
  },

  {
    id: 2,
    icon: "🧠",
    title: "Neurologia",
    description:
      "Especialistas em doenças do sistema nervoso e acompanhamento clínico."
  },

  {
    id: 3,
    icon: "🦴",
    title: "Ortopedia",
    description:
      "Tratamentos para ossos, músculos e articulações."
  },

  {
    id: 4,
    icon: "👶",
    title: "Pediatria",
    description:
      "Cuidado completo para crianças desde o nascimento."
  },

  {
    id: 5,
    icon: "👩‍⚕️",
    title: "Ginecologia",
    description:
      "Atendimento especializado para a saúde da mulher."
  },

  {
    id: 6,
    icon: "🩺",
    title: "Clínico Geral",
    description:
      "Consultas, exames e acompanhamento preventivo."
  }
];

function Services() {
  return (
    <section className="services">

      <h2>Nossas Especialidades</h2>

      <p className="subtitle">
        Atendimento completo para toda a família.
      </p>

      <div className="services-grid">

        {services.map(service => (

          <div className="service-card" key={service.id}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Services;