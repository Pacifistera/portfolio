import '../styles/ProjectCard.css';

const ProjectCard = ({ title, description, image, technologies, link }) => {
  console.log('Link value:', link); // Pour déboguer

  const handleClick = (e) => {
    e.preventDefault();
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="project-card">
      <div className="project-image-container">
        <img src={image} alt={title} />
      </div>
      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        <div className="project-technologies">
          {technologies.map((tech, index) => (
            <span key={index} className="technology-tag">
              {tech}
            </span>
          ))}
        </div>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
          }}
        >
          Voir le projet →
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
