import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const { currentUser } = useAuth();

  const getAllUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const storedProjects = localStorage.getItem('projects');
      const projectsData = storedProjects ? JSON.parse(storedProjects) : [];
      
      const storedTasks = localStorage.getItem('tasks');
      const tasksData = storedTasks ? JSON.parse(storedTasks) : [];

      // Extract unique user IDs from projects and tasks
      const userIds = new Set();
      projectsData.forEach(p => {
        if (p.created_by) userIds.add(p.created_by);
        if (Array.isArray(p.members)) p.members.forEach(m => userIds.add(m));
      });
      tasksData.forEach(t => {
        if (t.assigned_to) userIds.add(t.assigned_to);
        if (t.created_by) userIds.add(t.created_by);
      });
      if (currentUser) userIds.add(currentUser.id);

      // Create user objects (mock data since we don't have full user list)
      const usersData = Array.from(userIds).map(id => ({
        id,
        name: id === currentUser?.id ? currentUser.name : `User ${id.slice(-4)}`,
        email: id === currentUser?.id ? currentUser.email : `${id.slice(-4)}@example.com`,
        status: 'Active'
      }));

      setUsers(usersData);
      setProjects(projectsData);
      setTasks(tasksData);
    } catch (err) {
      console.error('Error fetching users data:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  const getProjectCount = (userId) => {
    return projects.filter(p => 
      p.created_by === userId || 
      (Array.isArray(p.members) && p.members.includes(userId)) ||
      p.members === userId
    ).length;
  };

  const getTaskCount = (userId) => {
    return tasks.filter(t => t.assigned_to === userId).length;
  };

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = !searchQuery || 
        user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || user.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    }).map(user => ({
      ...user,
      projectCount: getProjectCount(user.id),
      taskCount: getTaskCount(user.id)
    }));
  }, [users, projects, tasks, searchQuery, statusFilter]);

  return {
    users: filteredUsers,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    refetch: getAllUsers
  };
};