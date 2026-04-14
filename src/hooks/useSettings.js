import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';

export const useSettings = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { currentUser, updateUser } = useAuth();

  const getSettings = async () => {
    if (!currentUser) return null;
    return currentUser;
  };

  const updateSettings = async (settingsData) => {
    setLoading(true);
    try {
      const updatedUser = await updateUser(settingsData);
      return { success: true, record: updatedUser };
    } catch (err) {
      console.error('Error updating settings:', err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return {
    getSettings,
    updateSettings,
    loading,
    error
  };
};