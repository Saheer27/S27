export const ProjectCard = ({ title, desc, tech, link }) => {
  return (
    <div className="project-card">
      <h3 className="project-title">{title}</h3>

      <p className="project-desc">{desc}</p>

      <div className="project-tech">
        {tech.map((t) => (
          <span key={t} className="tech-chip">
            {t}
          </span>
        ))}
      </div>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
      >
        View Project →
      </a>
    </div>
  );
};
