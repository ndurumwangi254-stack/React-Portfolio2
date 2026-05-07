import React, { useState } from 'react';
import './AddProjectForm.css';

function AddProjectForm({ onAddProject }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Please fill in title and description.');
      return;
    }
    const finalImageUrl = imageUrl.trim() === '' 
      ? 'https://via.placeholder.com/300x200?text=New+Project' 
      : imageUrl;
    onAddProject({ title, description, imageUrl: finalImageUrl });
    setTitle('');
    setDescription('');
    setImageUrl('');
  };

  return (
    <div className="form-container">
      <h2>Add New Project</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Project Title *</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Description *</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" required />
        </div>
        <div className="form-group">
          <label>Image URL (optional)</label>
          <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
          <small>Leave blank to use a placeholder image.</small>
        </div>
        <button type="submit" className="submit-btn">+ Add Project</button>
      </form>
    </div>
  );
}

export default AddProjectForm;