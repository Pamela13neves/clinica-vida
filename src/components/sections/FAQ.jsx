import "./FAQ.css";

function FAQ(){

    return(

        <section className="faq">

            <h2>Perguntas Frequentes</h2>

            <div className="faq-item">

                <h3>Como faço para agendar uma consulta?</h3>

                <p>Você pode agendar pelo telefone, WhatsApp ou formulário do site.</p>

            </div>

            <div className="faq-item">

                <h3>A clínica atende convênios?</h3>

                <p>Sim. Trabalhamos com diversos convênios e atendimento particular.</p>

            </div>

            <div className="faq-item">

                <h3>Qual o horário de funcionamento?</h3>

                <p>Segunda a sexta das 07h às 19h e sábado das 08h às 13h.</p>

            </div>

            <div className="faq-item">

                <h3>Há estacionamento?</h3>

                <p>Sim. Disponibilizamos estacionamento gratuito para pacientes.</p>

            </div>

        </section>

    )

}

export default FAQ;