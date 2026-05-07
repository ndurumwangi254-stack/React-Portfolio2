import React, { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import AddProjectForm from './components/AddProjectForm';
import ProjectList from './components/ProjectList';

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: 'Brand Identity for Luna Cafe', description: 'Logo, colour palette, and packaging design for a local coffee shop.', imageUrl: 'https://via.placeholder.com/300x200?text=Luna+Cafe' },
    { id: 2, title: 'Website Redesign – TechStart', description: 'Modern responsive website for a tech startup, built with React.', imageUrl: 'https://via.placeholder.com/300x200?text=TechStart' },
    { id: 3, title: 'Mobile App – FitTrack', description: 'UI/UX design and prototype for a fitness tracking app.', imageUrl: 'https://via.placeholder.com/300x200?text=FitTrack' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const addProject = (newProject) => {
    const newId = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;
    setProjects([...projects, { ...newProject, id: newId }]);
  };

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Creative Portfolio</h1>
        <p>Showcasing our best work</p>
      </header>
      <main>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <AddProjectForm onAddProject={addProject} />
        <ProjectList projects={filteredProjects} />
      </main>
      <footer className="app-footer">
        <p>&copy; 2025 Creative Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;