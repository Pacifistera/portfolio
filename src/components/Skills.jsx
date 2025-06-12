import { useEffect, useRef } from 'react';
import '../styles/Skills.css';

const Skills = () => {
  const skillsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillItems = entry.target.querySelectorAll('.skill-item');
            skillItems.forEach((item) => {
              item.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, []);

  const technicalSkills = [
    { name: 'React', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'HTML5', level: 90 },
    { name: 'CSS3', level: 85 },
    { name: 'Git', level: 75 },
  ];

  const softSkills = [
    'Chef de Projet Multimédia',
    "Gestion d'équipe",
    'Planification de projet',
    'Communication client',
    'Résolution de problèmes',
    'Adaptabilité',
  ];

  const certifications = [
    {
      title: 'Développeur Front-end',
      school: 'OpenClassrooms',
      date: 'Mai 2025',
      description: 'Formation complète en développement web front-end',
    },
  ];

  return (
    <section id="competences" className="section">
      <div className="container">
        <h2 className="section-title">Mes Compétences</h2>
        <p className="section-description">
          Un aperçu de mes compétences techniques et professionnelles
        </p>

        <div className="skills-content" ref={skillsRef}>
          <div className="skills-section">
            <h3 className="skills-subtitle">Compétences Techniques</h3>
            <div className="skills-grid">
              {technicalSkills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      style={{ '--width': `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-section">
            <h3 className="skills-subtitle">Soft Skills</h3>
            <div className="soft-skills-grid">
              {softSkills.map((skill, index) => (
                <div key={index} className="soft-skill-item">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="skills-section">
            <h3 className="skills-subtitle">Certifications</h3>
            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <div key={index} className="certification-item">
                  <h4>{cert.title}</h4>
                  <p className="certification-school">{cert.school}</p>
                  <p className="certification-date">{cert.date}</p>
                  <p className="certification-description">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
