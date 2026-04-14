import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';

export const useMyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { currentUser } = useAuth();

  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Due Date'); // Due Date, Priority, Recently Updated

  const getMyTasks = async () => {
    if (!currentUser) return;
    
    try {
      setLoading(true);
      setError(null);

      const storedTasks = localStorage.getItem('tasks');
      const allTasks = storedTasks ? JSON.parse(storedTasks) : [];
      
      const myTasks = allTasks.filter(task => task.assigned_to === currentUser.id);

      setTasks(myTasks);
    } catch (err) {
      console.error('Error fetching my tasks:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMyTasks();
  }, [currentUser]);

  const filteredAndSortedTasks = useMemo(() => {
    let result = tasks.filter(task => {
      const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
      const matchesSearch = !searchQuery || 
        task.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchQuery.toLowerCase());
        
      return matchesStatus && matchesPriority && matchesSearch;
    });

    result.sort((a, b) => {
      if (sortBy === 'Due Date') {
        if (!a.due_date) return 1;
        if (!b.due_date) return -1;
        return new Date(a.due_date) - new Date(b.due_date);
      }
      if (sortBy === 'Priority') {
        const priorityWeight = { 'High': 3, 'Medium': 2, 'Low': 1 };
        return (priorityWeight[b.priority] || 0) - (priorityWeight[a.priority] || 0);
      }
      if (sortBy === 'Recently Updated') {
        return new Date(b.updated) - new Date(a.updated);
      }
      return 0;
    });

    return result;
  }, [tasks, statusFilter, priorityFilter, searchQuery, sortBy]);

  return {
    tasks: filteredAndSortedTasks,
    allTasks: tasks,
    loading,
    error,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    refetch: getMyTasks
  };
};