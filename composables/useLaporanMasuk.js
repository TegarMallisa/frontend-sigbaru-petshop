// composables/useLaporanMasuk.js
import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useLaporanMasuk = () => {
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

  // Fungsi untuk mengambil laporan transaksi masuk sesuai filter dan periode laporan
  const getLaporanMasuk = async (page, limit, search, startDate, endDate, sortField = '', sortDirection = '') => {
    try {
      const response = await api.get('/api/laporan-masuk', {
        params: {
          page,
          limit,
          search,
          start_date: startDate,
          end_date: endDate,
          sort_field: sortField,
          sort_direction: sortDirection
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching laporan transaksi masuk:', error);
      throw error;
    }
  };

  // Fungsi untuk mendapatkan semua data laporan tanpa pagination
  const getAllLaporanMasuk = async (search, startDate, endDate, sortField = '', sortDirection = '') => {
    try {
      const response = await api.get('/api/laporan-masuk', {
        params: {
          page: 1,
          limit: 'all',
          search,
          start_date: startDate,
          end_date: endDate,
          sort_field: sortField,
          sort_direction: sortDirection
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching all laporan transaksi masuk:', error);
      throw error;
    }
  };

  // Fungsi untuk export laporan PDF (selalu mengambil semua data)
  const exportLaporanMasukPdf = async (startDate, endDate, search) => {
    try {
      const response = await api.get('/api/laporan-masuk/export-pdf', {
        params: { start_date: startDate, end_date: endDate, search },
        responseType: 'blob'
      });
      return response.data;
    } catch (error) {
      console.error('Error exporting PDF:', error);
      throw error;
    }
  };

  return { getLaporanMasuk, getAllLaporanMasuk, exportLaporanMasukPdf };
};