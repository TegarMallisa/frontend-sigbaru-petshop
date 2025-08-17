// composables/useUser.js
import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useUser = () => {
  const config = useRuntimeConfig();
  const API_BASE_URL = config.public.apiBaseUrl;
  
  const api = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' }
  });
  
  const { getToken } = useAuth();
  const token = getToken();
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
  
  // Mengambil semua data user dengan dukungan limit, page, dan search (sesuaikan dengan backend)
  const getAllUsers = async (page, limit, search) => {
    try {
      const response = await api.get('/api/auth/users', {
        params: { page, limit, search }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  };
  
  // Mengambil user_id berikutnya
  const getNextUserId = async () => {
    try {
      const response = await api.get('/api/auth/next-user-id');
      return response.data;
    } catch (error) {
      console.error('Error fetching next user ID:', error);
      throw error;
    }
  };

  const createUser = async (userData) => {
    try {
      const response = await api.post('/api/auth/register', userData);
      return response.data;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  };

  const updateUser = async (user_id, userData) => {
    try {
      const response = await api.put(`/api/auth/user/${user_id}`, userData);
      return response.data;
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  };

  // Fungsi untuk menghapus user berdasarkan user_id
  const deleteUser = async (user_id) => {
    try {
      const response = await api.delete(`/api/auth/user/${user_id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  };
  
  return { getAllUsers, getNextUserId, createUser, updateUser, deleteUser };
};
