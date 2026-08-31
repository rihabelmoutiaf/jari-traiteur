import "./Galerie.css";

function Gallery() {
  const images = [
    "/gal11.jpeg",
    "/gal3.jpeg",
    "/gal4.jpeg",,
    "/gal22.jpeg",
    "/gal5.jpeg",
    
  ];

  return (
    <section className="gallery" id="gallery">

      <div className="gallery-title">
        <span>JARI TRAITEUR</span>
        <h2>Galerie</h2>
        <div className="gold-line"></div>
      </div>

      <div className="gallery-grid">

        {images.map((image, index) => (
          <div className={`gallery-card card-${index + 1}`} key={index}>
            <img
              src={image}
              alt={`Jari Traiteur ${index + 1}`}
            />
          </div>
        ))}

      </div>

    </section>
  );
}

export default Gallery;