import { useState } from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#accueil" className="logo">
          PORTEFOLIO
        </a>

        <ul className="nav-links">
          <li>
            <a href="#accueil">Accueil</a>
          </li>
          <li>
            <a href="#a-propos">À Propos</a>
          </li>
          <li>
            <a href="#projets">Projets</a>
          </li>
          <li>
            <a href="#competences">Compétences</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-nav-links">
          <a href="#accueil" onClick={toggleMobileMenu}>
            Accueil
          </a>
          <a href="#a-propos" onClick={toggleMobileMenu}>
            À Propos
          </a>
          <a href="#projets" onClick={toggleMobileMenu}>
            Projets
          </a>
          <a href="#competences" onClick={toggleMobileMenu}>
            Compétences
          </a>
          <a href="#contact" onClick={toggleMobileMenu}>
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
