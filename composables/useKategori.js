import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useKategori = () => {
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

  // Fungsi untuk mendapatkan kategori dengan filter, limit, dan page
  const getKategoriFilter = async (page = 1, limit = 10, search = '') => {
    try {
      const response = await api.post('/api/master/getkategori-filter?page=' + page + '&limit=' + limit, { search });
      return response.data;
    } catch (error) {
      console.error('Error fetching categories with filter:', error);
      throw error;
    }
  };

  // Fungsi untuk menambahkan kategori
  const createKategori = async (kategoriData) => {
    try {
      const response = await api.post('/api/master/kategori', kategoriData);
      return response.data;
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  };

  // Fungsi untuk mendapatkan kategori_id berikutnya
  const getNextKategoriId = async () => {
    try {
      const response = await api.get('/api/master/next-kategori-id');
      return response.data;
    } catch (error) {
      console.error('Error fetching next category ID:', error);
      throw error;
    }
  };

  // Fungsi untuk update kategori (tanpa update field lainnya, misalnya hanya update nama kategori)
  const updateKategori = async (kategori_id, data) => {
    try {
      const response = await api.put(`/api/master/kategori/${kategori_id}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating category:', error);
      throw error;
    }
  };

  // Fungsi untuk delete (soft delete) kategori
  const deleteKategori = async (kategori_id) => {
    try {
      const response = await api.delete(`/api/master/kategori/${kategori_id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting category:', error);
      throw error;
    }
  };

  return {
    getKategoriFilter,
    createKategori,
    getNextKategoriId,
    updateKategori,
    deleteKategori
  };
};
