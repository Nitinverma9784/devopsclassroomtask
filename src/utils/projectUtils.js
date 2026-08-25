export function getProjects(projects, filters = {}) {
    let filteredProjects = [...projects];

    // Project Search (case-insensitive)
    if (filters.search) {
        const query = filters.search.toLowerCase().trim();
        filteredProjects = filteredProjects.filter(project =>
            project.name.toLowerCase().includes(query)
        );
    }

    return filteredProjects.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}