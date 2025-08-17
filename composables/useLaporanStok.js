// composables/useLaporanStok.js
import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useLaporanStok = () => {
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

  // Fungsi untuk mendapatkan data laporan stok
  // dengan parameter page, limit, search, startDate, endDate
  const getLaporanStok = async (page, limit, search, startDate, endDate) => {
    try {
      const response = await api.get('/api/laporan-stok', {
        params: {
          page,
          limit,
          search,
          start_date: startDate,
          end_date: endDate
        }
      });
      return response.data; // { laporan, pagination }
    } catch (error) {
      console.error('Error fetching laporan stok:', error);
      throw error;
    }
  };

  // Fungsi untuk export PDF laporan stok (selalu menggunakan semua data)
  const exportLaporanStokPdf = async (startDate, endDate, search) => {
    try {
      const response = await api.get('/api/laporan-stok/export-pdf', {
        params: {
          start_date: startDate,
          end_date: endDate,
          search
        },
        responseType: 'blob'  // agar kita mendapatkan file biner (PDF)
      });
      return response.data;   // blob
    } catch (error) {
      console.error('Error exporting PDF laporan stok:', error);
      throw error;
    }
  };

  return { getLaporanStok, exportLaporanStokPdf };
};