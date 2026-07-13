import "./Doctors.css";

import doctor1 from "../../assets/images/doctor1.jpg";
import doctor2 from "../../assets/images/doctor2.jpg";
import doctor3 from "../../assets/images/doctor3.jpg";

const doctors = [

    {

        id:1,

        image:doctor1,

        name:"Dra. Ana Carolina",

        specialty:"Cardiologista",

        crm:"CRM 123456-SP"

    },

    {

        id:2,

        image:doctor2,

        name:"Dr. Ricardo Martins",

        specialty:"Ortopedista",

        crm:"CRM 654321-SP"

    },

    {

        id:3,

        image:doctor3,

        name:"Dra. Juliana Souza",

        specialty:"Pediatra",

        crm:"CRM 987654-SP"

    }

]

function Doctors(){

    return(

        <section className="doctors">

            <h2>Nossa Equipe</h2>

            <p>

                Profissionais altamente qualificados para cuidar da sua saúde.

            </p>

            <div className="doctor-grid">

                {

                    doctors.map((doctor)=>(

                        <div className="doctor-card" key={doctor.id}>

                            <img src={doctor.image} alt={doctor.name}/>

                            <h3>{doctor.name}</h3>

                            <span>{doctor.specialty}</span>

                            <small>{doctor.crm}</small>

                            <button>

                                Agendar Consulta

                            </button>

                        </div>

                    ))

                }

            </div>

        </section>

    )

}

export default Doctors;