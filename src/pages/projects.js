import React from 'react';
import projects from '../data/projects';
import ProjectCard from '../components/projectcard';

export default function Projects(){
  return (
    <section className="projects container">
      <h2>Proyectos</h2>
      <div className="project-grid">
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  );
}
