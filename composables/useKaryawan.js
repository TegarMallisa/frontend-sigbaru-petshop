import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useKaryawan = () => {
  const config = useRuntimeConfig();
  const API_BASE_URL = config.public.apiBaseUrl;
  const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const { getToken } = useAuth();
  const token = getToken();
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  // Fungsi untuk mendapatkan karyawan dengan filter, limit, dan page
  const getKaryawanFilter = async (page = 1, limit = 10, search = '', status_karyawan = '') => {
    try {
      const response = await api.post(`/api/master/getkaryawan-filter?page=${page}&limit=${limit}`, { search, status_karyawan });
      return response.data;
    } catch (error) {
      console.error('Error fetching karyawan with filter:', error);
      throw error;
    }
  };

  // Fungsi untuk menambahkan karyawan
  const createKaryawan = async (karyawanData) => {
    try {
      const response = await api.post('/api/master/karyawan', karyawanData);
      return response.data;
    } catch (error) {
      console.error('Error creating karyawan:', error);
      throw error;
    }
  };

  // Fungsi untuk mendapatkan karyawan_id berikutnya
  const getNextKaryawanId = async () => {
    try {
      const response = await api.get('/api/master/next-karyawan-id');
      return response.data;
    } catch (error) {
      console.error('Error fetching next karyawan ID:', error);
      throw error;
    }
  };

  // Fungsi untuk update karyawan
  const updateKaryawan = async (karyawan_id, data) => {
    try {
      const response = await api.put(`/api/master/karyawan/${karyawan_id}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating karyawan:', error);
      throw error;
    }
  };

  // Fungsi untuk soft delete karyawan (ubah status_karyawan menjadi 'nonaktif')
  const deleteKaryawan = async (karyawan_id) => {
    try {
      const response = await api.delete(`/api/master/karyawan/${karyawan_id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting karyawan:', error);
      throw error;
    }
  };

  return {
    getKaryawanFilter,
    createKaryawan,
    getNextKaryawanId,
    updateKaryawan,
    deleteKaryawan,
  };
};
