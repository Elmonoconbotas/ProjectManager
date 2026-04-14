import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';

export const useProfile = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { currentUser, updateUser } = useAuth();

  const getProfile = async () => {
    if (!currentUser) return null;
    return currentUser;
  };

  const updateProfile = async (data) => {
    setLoading(true);
    try {
      const record = await updateUser(data);
      return { success: true, record };
    } catch (err) {
      console.error('Error updating profile:', err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (oldPassword, password, passwordConfirm) => {
    setLoading(true);
    try {
      // Simulate password change - in a real app, validate old password
      if (password !== passwordConfirm) {
        throw new Error('Passwords do not match');
      }
      // In localStorage, we don't store passwords, so just return success
      return { success: true };
    } catch (err) {
      console.error('Error changing password:', err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const uploadAvatar = async (file) => {
    setLoading(true);
    try {
      // Simulate avatar upload - in a real app, upload to server
      const avatarUrl = URL.createObjectURL(file); // Temporary URL for demo
      const record = await updateUser({ avatar: avatarUrl });
      return { success: true, record };
    } catch (err) {
      console.error('Error uploading avatar:', err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return {
    getProfile,
    updateProfile,
    changePassword,
    uploadAvatar,
    loading,
    error
  };
};