// composables/useLaporanKeluar.js
import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useLaporanKeluar = () => {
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
  
  // Fungsi untuk mengambil data laporan transaksi keluar
  const getLaporanKeluar = async (page, limit, search, startDate, endDate) => {
    try {
      const response = await api.get('/api/laporan-keluar', {
        params: {
          page,
          limit,
          search,
          start_date: startDate,
          end_date: endDate
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching laporan transaksi keluar:', error);
      throw error;
    }
  };

  // Fungsi untuk export laporan PDF
  const exportLaporanKeluarPdf = async (startDate, endDate, search) => {
    try {
      const response = await api.get('/api/laporan-keluar/export-pdf', {
        params: { 
          start_date: startDate, 
          end_date: endDate, 
          search
        },
        responseType: 'blob'
      });
      return response.data;
    } catch (error) {
      console.error('Error exporting PDF laporan keluar:', error);
      throw error;
    }
  };

  return {
    getLaporanKeluar,
    exportLaporanKeluarPdf
  };
};