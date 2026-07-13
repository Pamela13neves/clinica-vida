import "./Contact.css";

function Contact() {
  return (
    <section className="contact">

      <h2>Entre em Contato</h2>

      <p>Agende sua consulta ou tire suas dúvidas.</p>

      <form>

        <input
          type="text"
          placeholder="Seu nome"
        />

        <input
          type="email"
          placeholder="Seu e-mail"
        />

        <input
          type="tel"
          placeholder="Telefone"
        />

        <textarea
          rows="5"
          placeholder="Digite sua mensagem"
        ></textarea>

        <button>

          Enviar Mensagem

        </button>

      </form>

    </section>
  );
}

export default Contact;