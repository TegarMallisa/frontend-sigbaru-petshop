import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useJenisKeluar = () => {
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

  // Fungsi untuk mendapatkan jenis_keluar dengan filter, limit, dan page
  const getJenisKeluarFilter = async (page = 1, limit = 10, search = '') => {
    try {
      const response = await api.post(`/api/master/getjeniskeluar-filter?page=${page}&limit=${limit}`, { search });
      return response.data;
    } catch (error) {
      console.error('Error fetching jenis keluar with filter:', error);
      throw error;
    }
  };

  // Fungsi untuk menambahkan jenis keluar
  const createJenisKeluar = async (jenisKeluarData) => {
    try {
      const response = await api.post('/api/master/jeniskeluar', jenisKeluarData);
      return response.data;
    } catch (error) {
      console.error('Error creating jenis keluar:', error);
      throw error;
    }
  };

  // Fungsi untuk mendapatkan jenis_keluar_id berikutnya
  const getNextJenisKeluarId = async () => {
    try {
      const response = await api.get('/api/master/next-jeniskeluar-id');
      return response.data;
    } catch (error) {
      console.error('Error fetching next jenis keluar ID:', error);
      throw error;
    }
  };

  // Fungsi untuk update jenis keluar (hanya update field jenis_keluar dan fefo)
  const updateJenisKeluar = async (id_jeniskeluar, data) => {
    try {
      const response = await api.put(`/api/master/jeniskeluar/${id_jeniskeluar}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating jenis keluar:', error);
      throw error;
    }
  };

  // Fungsi untuk soft delete jenis keluar
  const deleteJenisKeluar = async (id_jeniskeluar) => {
    try {
      const response = await api.delete(`/api/master/jeniskeluar/${id_jeniskeluar}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting jenis keluar:', error);
      throw error;
    }
  };

  return {
    getJenisKeluarFilter,
    createJenisKeluar,
    getNextJenisKeluarId,
    updateJenisKeluar,
    deleteJenisKeluar,
  };
};
