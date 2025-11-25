
import React from "react";
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer-royal">
      <div className="footer-container">
        <div className="footer-text">© {new Date().getFullYear()} Hiba. All rights reserved.</div>
        <div className="footer-text">Made with ❤️ • Dark Gold Theme</div>
      </div>
    </footer>
  );
};

export default Footer;