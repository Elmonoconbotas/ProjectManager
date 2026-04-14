import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';

export const useTasks = (projectId = null) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);

      let filter = '';
      if (projectId) {
        filter = `project = "${projectId}"`;
      }

      const records = await pb.collection('tasks').getFullList({
        filter,
        sort: '-created',
        expand: 'project,assigned_to',
        $autoCancel: false
      });

      setTasks(records);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  const createTask = async (data) => {
    try {
      const record = await pb.collection('tasks').create(data, { $autoCancel: false });
      await fetchTasks();
      return record;
    } catch (err) {
      console.error('Error creating task:', err);
      throw err;
    }
  };

  const updateTask = async (id, data) => {
    try {
      const record = await pb.collection('tasks').update(id, data, { $autoCancel: false });
      await fetchTasks();
      return record;
    } catch (err) {
      console.error('Error updating task:', err);
      throw err;
    }
  };

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    refetch: fetchTasks
  };
};