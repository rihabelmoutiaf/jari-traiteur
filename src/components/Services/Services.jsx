import "./Services.css";

function Services() {
  return (
    <section id="services" className="services">

      <div className="services-header">
        <span>NOTRE SAVOIR-FAIRE</span>
        <h2>Nos Services</h2>
        <p>
          Traiteur Jari vous accompagne dans vos moments importants
          avec une cuisine raffinée et un service élégant.
        </p>
      </div>

      {/* Mariages */}
      <div className="service-row">
        <div className="service-image">
          <img
           src="/marriage.png"
            alt="Traiteur mariage"
          />
        </div>

        <div className="service-text">
          <span className="service-number">01</span>
          <h3>Mariages</h3>

          <p>
            Faites de votre mariage un moment inoubliable grâce à une
            cuisine raffinée, une présentation élégante et un service
            pensé pour vous et vos invités.
          </p>

         
        </div>
      </div>

      {/* Réceptions privées */}
      <div className="service-row reverse">
        <div className="service-image">
          <img
           src="/reception.png"
            alt="Réception privée"
          />
        </div>

        <div className="service-text">
          <span className="service-number">02</span>
          <h3>Réceptions privées</h3>

          <p>
            Anniversaires, fiançailles, cérémonies ou repas familiaux,
            nous créons des prestations sur mesure pour célébrer vos
            moments les plus précieux.
          </p>

          
        </div>
      </div>

      {/* Événements professionnels */}
      <div className="service-row">
        <div className="service-image">
          <img
           src="/proff.png"
            alt="Événement professionnel"
          />
        </div>

        <div className="service-text">
          <span className="service-number">03</span>
          <h3>Événements professionnels</h3>

          <p>
            Séminaires, réunions, conférences ou cocktails d'entreprise,
            nous vous proposons une prestation professionnelle adaptée
            à vos besoins.
          </p>

          
        </div>
      </div>

      {/* Soutenances */}
      <div className="service-row reverse">
        <div className="service-image">
          <img
            src="/soutenance.png"
            alt="Traiteur pour soutenance"
          />
        </div>

        <div className="service-text">
          <span className="service-number">04</span>
          <h3>Soutenances</h3>

          <p>
            Pour vos soutenances et présentations académiques, nous
            proposons des formules adaptées pour accueillir vos invités
            dans un cadre convivial et élégant.
          </p>

         
        </div>
      </div>

    </section>
  );
}

export default Services;