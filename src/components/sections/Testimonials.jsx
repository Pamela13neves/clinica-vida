import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Mariana Oliveira",
    text: "Excelente atendimento! A equipe foi muito atenciosa e consegui marcar minha consulta rapidamente.",
    stars: "★★★★★"
  },

  {
    id: 2,
    name: "Carlos Henrique",
    text: "Estrutura moderna, médicos extremamente competentes e atendimento muito humanizado.",
    stars: "★★★★★"
  },

  {
    id: 3,
    name: "Fernanda Costa",
    text: "Sem dúvida a melhor clínica da cidade. Recomendo para toda minha família.",
    stars: "★★★★★"
  }
];

function Testimonials() {

  return (

    <section className="testimonials">

      <h2>O que nossos pacientes dizem</h2>

      <div className="testimonial-grid">

        {testimonials.map((item) => (

          <div className="testimonial-card" key={item.id}>

            <div className="stars">

              {item.stars}

            </div>

            <p>"{item.text}"</p>

            <h4>{item.name}</h4>

          </div>

        ))}

      </div>

    </section>

  );

}

export default Testimonials;