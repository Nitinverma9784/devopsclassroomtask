import React, { useState } from 'react';
import { getProjects } from '../utils/projectUtils';

function ProjectList({ projects = [] }) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProjects = getProjects(projects, { search: searchTerm });

    return (
        <div className="project-section">
            <div className="project-search">
                <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {filteredProjects.length === 0 ? (
                <p className="empty-message">No projects found.</p>
            ) : (
                <div className="list-container project-list">
                    {filteredProjects.map(project => (
                        <div key={project.id} className="list-item card">
                            <div className="card-header">
                                <h3>{project.name}</h3>
                                <span className={`badge status-${project.status.toLowerCase()}`}>
                                    {project.status}
                                </span>
                            </div>
                            <div className="card-body">
                                <p><strong>Category:</strong> {project.category}</p>
                                <p><strong>Owner:</strong> {project.owner}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProjectList;