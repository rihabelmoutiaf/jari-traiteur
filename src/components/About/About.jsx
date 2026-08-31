import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="titre">
        <h2>À propos de nous</h2>
        <p>
          Bienvenue chez <strong>Traiteur Jari</strong>, votre partenaire pour
          rendre vos événements inoubliables.
        </p>
      </div>

      <div className="about-content">
        <div className="about-image">
          <img
  src="/jari2.png"
  alt="Traiteur Jari"
/>
        </div>

        <div className="about-text">
          <h3>Traiteur Jari</h3>

          <p>
            Traiteur Jari vous accompagne dans tous vos événements avec une
            cuisine savoureuse, raffinée et préparée avec passion. Notre
            objectif est de vous proposer des plats de qualité tout en
            garantissant un service professionnel et élégant.
          </p>

          <p>
            Que ce soit pour un mariage, un anniversaire, une réception ou un
            événement professionnel, nous mettons notre savoir-faire à votre
            service afin de créer une expérience unique pour vous et vos
            invités.
          </p>

          <div className="values">
            <div className="value">
              <h4>Qualité</h4>
              <p>Des produits soigneusement sélectionnés.</p>
            </div>

            <div className="value">
              <h4>Savoir-faire</h4>
              <p>Une expérience et une passion au service de vos événements.</p>
            </div>

            <div className="value">
              <h4>Élégance</h4>
              <p>Une présentation raffinée pour des moments exceptionnels.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;