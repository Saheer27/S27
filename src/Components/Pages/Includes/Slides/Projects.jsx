import { ProjectCard } from "../Layouts/ProjectCard";
import { projects_list } from "../../../Constants/QA";

const Projects = ({projectSection}) => {
  return (
    <section
      className="projects"
      ref={projectSection}
      data-aos="fade-up"
      data-aos-anchor-placement="top-bottom"
    >
      <div className="container">
        <h3 className="heading">Projects</h3>
        <div className="project-card-container">
          {projects_list.map((project) => (
            <div className="project-col" key={project.id}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
