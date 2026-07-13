import "./Map.css";

function Map(){

    return(

        <section className="map">

            <iframe

                title="Mapa"

                src="https://www.google.com/maps?q=Salto+SP&output=embed"

                loading="lazy"

            ></iframe>

        </section>

    )

}

export default Map;