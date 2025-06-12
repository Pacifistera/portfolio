import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticlesBackground from './components/Particles';
import './styles/App.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <h1>Max Deroubaix</h1>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <ParticlesBackground />
      <Navbar />
      <main>
        <section id="accueil" className="section">
          <div className="container">
            <h1 className="hero-title">
              <span className="gradient-text">Max Deroubaix</span>
            </h1>
            <h2 className="hero-subtitle">Développeur Front-end</h2>
            <p className="hero-description">
              Je crée des expériences web modernes et interactives
            </p>
            <div className="hero-cta">
              <a href="#projets" className="btn btn-primary">
                Voir mes projets
              </a>
              <a href="#contact" className="btn btn-secondary">
                Me contacter
              </a>
            </div>
          </div>
        </section>
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
