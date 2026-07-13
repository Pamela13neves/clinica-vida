import "./Hero.css";

import hero from "../../assets/images/hero.png";

function Hero(){

    return(

        <section className="hero">

            <div className="hero-text">

                <h1>

                    A saúde da sua família em primeiro lugar.

                </h1>

                <p>

                    Atendimento humanizado com profissionais especializados e tecnologia moderna.

                </p>

                <div className="hero-buttons">

                    <button className="btn-primary">

                        Agendar Consulta

                    </button>

                    <button className="btn-secondary">

                        Conheça a Clínica

                    </button>

                </div>

            </div>

            <div className="hero-image">

                <img src={hero} alt="Médica"/>

            </div>

        </section>

    )

}

export default Hero;