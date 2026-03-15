import { profile } from "../data/profile";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h3>Projetos</h3>

        <div className="cards-grid">
          {profile.projects.map((project) => (
            <article className="card project-card" key={project.title}>
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
              )}

              <h4>{project.title}</h4>
              <p>{project.description}</p>

              <div className="tags">
                {project.stack.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>

              {project.github && (
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}