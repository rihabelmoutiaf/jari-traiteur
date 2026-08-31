import {
  FaFacebookF,
 
  FaInstagram,
  FaTiktok,
 
} from "react-icons/fa";
import "./Footer.css";

function Footer (){
    return(
<footer id="contact" className="footer">
  <div className="footer-container">
       <div className="contact">
        <h2>Contactez-Nous</h2>
        <p>Téléphone: +212 641-498731</p>
         <p>Email: Jari.cathering@gmail.com</p>

       </div> 
       <div className="social">
         <h2>Suivez-Nous </h2>
    <div className="icons">
            <a href="https://www.instagram.com/elmoutiaf?igsh=b3VpanJ1ZDNobzh0"
            target="_blank">
              <FaInstagram />
            </a>
             <a href="https://www.tiktok.com/@jamalelmoutiaf?_r=1&_t=ZS-992ZLKcDfgC"
             target="_blank">
              <FaTiktok />
            </a>
    </div>
       </div>
</div>
<hr className="footer-line" />
</footer>
    );
}

export default Footer;