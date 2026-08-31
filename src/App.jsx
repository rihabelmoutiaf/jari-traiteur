import Navbar from "./components/Navbar/Navbar";
import "./App.css";
import Footer from "./components/Footer/Footer";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Map from "./components/Map/Map";
import Galerie from "./components/Galerie/Galerie";

function App() {
  return (
    <>
      <Navbar />

      
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>
            Bienvenue chez
            <span>Traiteur Jari</span>
          </h1>

          <p>
            L'élégance culinaire au service de vos événements.
          </p>

          
        </div>
      </section>

      
      <About />

      <Services/>
<Galerie/>
    <Map />

      <Footer />
    </>
  );
}

export default App;