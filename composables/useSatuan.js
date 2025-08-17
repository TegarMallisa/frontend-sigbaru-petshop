import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useSatuan = () => {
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

  // Fungsi untuk mendapatkan satuan dengan filter, limit, dan page
  const getSatuanFilter = async (page = 1, limit = 10, search = '') => {
    try {
      const response = await api.post(`/api/master/getsatuan-filter?page=${page}&limit=${limit}`, { search });
      return response.data;
    } catch (error) {
      console.error('Error fetching satuan with filter:', error);
      throw error;
    }
  };

  // Fungsi untuk menambahkan satuan
  const createSatuan = async (satuanData) => {
    try {
      const response = await api.post('/api/master/satuan', satuanData);
      return response.data;
    } catch (error) {
      console.error('Error creating satuan:', error);
      throw error;
    }
  };

  // Fungsi untuk mendapatkan satuan_id berikutnya
  const getNextSatuanId = async () => {
    try {
      const response = await api.get('/api/master/next-satuan-id');
      return response.data;
    } catch (error) {
      console.error('Error fetching next satuan ID:', error);
      throw error;
    }
  };

  // Fungsi untuk update satuan (hanya update nama_satuan)
  const updateSatuan = async (satuan_id, data) => {
    try {
      const response = await api.put(`/api/master/satuan/${satuan_id}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating satuan:', error);
      throw error;
    }
  };

  // Fungsi untuk soft delete satuan
  const deleteSatuan = async (satuan_id) => {
    try {
      const response = await api.delete(`/api/master/satuan/${satuan_id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting satuan:', error);
      throw error;
    }
  };

  return {
    getSatuanFilter,
    createSatuan,
    getNextSatuanId,
    updateSatuan,
    deleteSatuan,
  };
};
