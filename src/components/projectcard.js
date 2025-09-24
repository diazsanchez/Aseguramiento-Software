import React from 'react';

export default function ProjectCard({ project }){
  return (
    <article className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p><strong>Tecnologías:</strong> {project.tech.join(', ')}</p>
      <div className="card-links">
        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Demo</a>}
        {project.repo && <a href={project.repo} target="_blank" rel="noreferrer">Código</a>}
      </div>
    </article>
  );
}
