import React from 'react';
import ProjectCard from './ProjectCard';
import './ProjectList.css';

function ProjectList({ projects }) {
  if (projects.length === 0) {
    return <div className="no-projects"><p>No projects match your search. Try a different keyword or add a new project!</p></div>;
  }
  return (
    <div className="project-grid">
      {projects.map(project => <ProjectCard key={project.id} project={project} />)}
    </div>
  );
}

export default ProjectList;