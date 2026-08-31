import "./Map.css";

function Map() {
  return (
    <section id="map" className="map-section">
      <div className="map-container">

        <div className="map-info">
          <h2>Où nous trouver ?</h2>
          <p>
            Retrouvez Traiteur Jari à notre adresse.
          </p>

          <p>
            📍 Rabat, Maroc
          </p>
        </div>

        <div className="map">
          <iframe
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3796.0613466976906!2d-6.793357038764565!3d34.078142670220096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda769a05e147df1%3A0x42a999f0677b07d4!2s1006%20Av.%20Oued%20Draa%2C%20Sal%C3%A9!5e0!3m2!1sfr!2sma!4v1787232058562!5m2!1sfr!2sma"
            
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Carte Traiteur Jari"
          ></iframe>
        </div>

      </div>
    </section>
  );
}

export default Map;