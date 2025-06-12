import '../styles/About.css';

const About = () => {
  return (
    <section id="a-propos" className="section">
      <div className="container">
        <h2 className="section-title">À Propos</h2>
        <p className="section-description">
          Découvrez mon parcours et ma vision du développement web
        </p>

        <div className="about-content">
          <div className="about-image">
            <div className="image-container">
              <img src="/profile.jpg" alt="Max Deroubaix" />
              <div className="image-overlay"></div>
            </div>
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Années d'expérience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Projets réalisés</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Satisfaction client</span>
              </div>
            </div>
          </div>

          <div className="about-text">
            <div className="about-card main-card">
              <div className="card-header">
                <i className="fas fa-user-circle"></i>
                <h3>Mon Parcours</h3>
              </div>
              <p>
                Fort d'une expérience en tant que chef de projet multimédia,
                j'ai développé une expertise solide dans la gestion de projets
                et la coordination d'équipes. Cette expérience m'a permis
                d'acquérir une vision globale des projets web et une
                compréhension approfondie des besoins clients.
              </p>
              <p>
                Aujourd'hui, je me spécialise dans le développement front-end,
                combinant mes compétences en gestion de projet avec une passion
                pour la création d'interfaces web modernes et performantes.
              </p>
            </div>

            <div className="about-cards-grid">
              <div className="about-card">
                <div className="card-header">
                  <i className="fas fa-lightbulb"></i>
                  <h3>Ma Vision</h3>
                </div>
                <ul className="vision-list">
                  <li>
                    <i className="fas fa-check"></i>
                    <span>Des interfaces intuitives et accessibles</span>
                  </li>
                  <li>
                    <i className="fas fa-check"></i>
                    <span>Une expérience utilisateur optimale</span>
                  </li>
                  <li>
                    <i className="fas fa-check"></i>
                    <span>
                      Des performances et une qualité de code irréprochables
                    </span>
                  </li>
                  <li>
                    <i className="fas fa-check"></i>
                    <span>Une collaboration efficace avec les équipes</span>
                  </li>
                </ul>
              </div>

              <div className="about-card">
                <div className="card-header">
                  <i className="fas fa-bullseye"></i>
                  <h3>Mes Objectifs</h3>
                </div>
                <p>
                  Je m'efforce constamment d'améliorer mes compétences
                  techniques et de rester à la pointe des dernières technologies
                  web. Mon objectif est de créer des solutions web innovantes
                  qui répondent parfaitement aux besoins des utilisateurs tout
                  en respectant les meilleures pratiques du développement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
