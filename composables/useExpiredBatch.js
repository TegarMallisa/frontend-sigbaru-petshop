// composables/useExpiredBatch.js
import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useExpiredBatch = () => {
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

  // Fungsi untuk mendapatkan produk expired
  const getProdukExpired = async (
    page = 1, 
    limit = 5, 
    search = '', 
    jangkaWaktu = null,
    startDate = null,
    endDate = null,
    sortBy = '',
    sortDirection = 'asc'
  ) => {
    try {
      const response = await api.post(`/api/master/getproduk-expired?page=${page}&limit=${limit}&sortBy=${sortBy}&sortDirection=${sortDirection}`, { 
        search,
        jangkaWaktu,
        startDate,
        endDate
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching produk expired:', error);
      throw error;
    }
  };

  // Fungsi untuk export PDF produk expired (selalu menggunakan 'all' untuk limit)
  const exportProdukExpiredPdf = async (jangkaWaktu = null, search = '', startDate = null, endDate = null) => {
    try {
      const response = await api.get('/api/master/export-produk-expired', {
        params: {
          jangkaWaktu,
          search,
          startDate,
          endDate
        },
        responseType: 'blob'
      });
      return response.data;
    } catch (error) {
      console.error('Error exporting produk expired PDF:', error);
      throw error;
    }
  };

  return {
    getProdukExpired,
    exportProdukExpiredPdf
  };
};