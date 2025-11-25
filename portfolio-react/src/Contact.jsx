import { 
   
  FaInstagram, 
  FaLinkedin, 
  FaGithub, 
  FaEnvelope, 
  FaPhoneAlt 
} from "react-icons/fa";

import { IoLogoWhatsapp } from "react-icons/io";

import "./contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>
      <p className="contact-text">Feel free to reach out to me anytime!</p>

      {/* Contact Info */}
      <div className="contact-details">
        
        <div className="info-box">
          <FaEnvelope className="info-icon" />
          <p>hiba60438@gmail.com</p>
        </div>

        <div className="info-box">
          <FaPhoneAlt className="info-icon" />
          <p>+91 7594806139</p>
        </div>

        <div className="info-box">
          <IoLogoWhatsapp className="info-icon" />
          <p>+91 7594806139</p>
        </div>

      </div>

      {/* Social Icons */}
      <div className="social-icons">

        

        <a href="https://www.instagram.com/_hi_b.a_____?igsh=eWowZWt0OWJoeHM5" target="_blank" className="icon ig">
          <FaInstagram />
        </a>

        <a href="https://www.linkedin.com/in/hiba-v-421158335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" className="icon ln">
          <FaLinkedin />
        </a>

        <a href="https://github.com/hiba-shani/portfolio-react" target="_blank" className="icon gh">
          <FaGithub />
        </a>

      </div>
    </section>
  );
};

export default Contact;