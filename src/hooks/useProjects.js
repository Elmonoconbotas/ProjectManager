import { useState, useEffect } from 'react';

export const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const storedProjects = localStorage.getItem('projects');
      const allProjects = storedProjects ? JSON.parse(storedProjects) : [];
      
      let filtered = allProjects;
      if (statusFilter !== 'All') {
        filtered = allProjects.filter(project => project.status === statusFilter);
      }
      
      // Sort by updated descending (assuming updated is a date string)
      filtered.sort((a, b) => new Date(b.updated) - new Date(a.updated));
      
      setProjects(filtered);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [statusFilter]);

  const filteredProjects = projects.filter(project => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      project.name?.toLowerCase().includes(query) ||
      project.description?.toLowerCase().includes(query)
    );
  });

  const createProject = async (data) => {
    try {
      const storedUser = localStorage.getItem('user');
      const currentUser = storedUser ? JSON.parse(storedUser) : null;
      
      if (!currentUser) throw new Error('User not authenticated');
      
      const newProject = {
        ...data,
        id: 'project-' + Date.now(),
        created_by: currentUser.id,
        updated: new Date().toISOString(),
        created: new Date().toISOString()
      };
      
      const storedProjects = localStorage.getItem('projects');
      const allProjects = storedProjects ? JSON.parse(storedProjects) : [];
      allProjects.push(newProject);
      localStorage.setItem('projects', JSON.stringify(allProjects));
      
      await fetchProjects();
      return newProject;
    } catch (err) {
      console.error('Error creating project:', err);
      throw err;
    }
  };

  return {
    projects: filteredProjects,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    createProject,
    refetch: fetchProjects
  };
};