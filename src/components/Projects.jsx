import ProjectCard from './ProjectCard';
import '../styles/Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Ohmyfood',
      description: 'Dynamisez une page web avec des animations CSS',
      image: '/ohmyfood.png',
      technologies: ['HTML', 'CSS'],
      link: 'https://pacifistera.github.io/ohmyfood/',
    },
    {
      title: 'Booki',
      description:
        "Créer la page d'accueil d'une agence de voyage avec HTML & CSS",
      image: '/booki.png',
      technologies: ['HTML', 'CSS'],
      link: 'https://pacifistera.github.io/booki/',
    },
    {
      title: 'Fisheye',
      description:
        'Créer un site accessible pour une plateforme de photographes',
      image: '/fisheye.png',
      technologies: ['JavaScript', 'HTML', 'CSS'],
      link: 'https://pacifistera.github.io/Fisheye/',
    },
    {
      title: 'Les petits plats',
      description: 'Développer un algorithme de recherche en JavaScript',
      image: '/petitplat.png',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://pacifistera.github.io/les-petits-plats/',
    },
    {
      title: 'Kasa',
      description: 'Développer une application Web avec React et React Router',
      image: '/kasa.png',
      technologies: ['HTML', 'CSS', 'React', 'Vite'],
      link: 'https://pacifistera.github.io/Sportsee/',
    },
    {
      title: 'Sportsee',
      description: 'Développer un tableau de bord analytics avec React ',
      image: '/sportsee.png',
      technologies: ['HTML', 'CSS', 'React', 'Vite'],
      link: 'https://pacifistera.github.io/Sportsee/',
    },
    {
      title: 'Argentbank',
      description:
        'Utiliser une API pour un compte utilisateur bancaire avec React ',
      image: '/argentbank.png',
      technologies: ['HTML', 'CSS', 'React', 'Vite', 'Redux', 'API'],
      link: 'https://pacifistera.github.io/ArgentBank/',
    },
    {
      title: 'WealthHealth',
      description: 'Faire passer une librairie jQuery vers React ',
      image: '/wealth.png',
      technologies: ['HTML', 'CSS', 'React', 'Vite', 'Redux', 'API'],
      link: 'https://pacifistera.github.io/HRNETREACT/',
    },
  ];

  return (
    <section id="projets" className="section">
      <div className="container">
        <h2 className="section-title">Projets</h2>
        <p className="section-description">
          Découvrez mes réalisations et projets personnels
        </p>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
