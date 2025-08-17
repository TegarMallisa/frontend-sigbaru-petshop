// Kode pada composables/useDashboard.js:
import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';
import { ref } from 'vue';

export const useDashboard = () => {
  const config = useRuntimeConfig();
  const API_BASE_URL = config.public.apiBaseUrl;
  
  const dashboardData = ref(null);
  const monthlyTransactions = ref(null);
  const loading = ref(false);
  const error = ref(null);
  
  // Membuat instance axios dengan konfigurasi dasar
  const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Menambahkan token autentikasi
  const { getToken } = useAuth();
  const token = getToken();

  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  // Mendapatkan data dashboard
  const getDashboardData = async (tahun = null) => {
    loading.value = true;
    error.value = null;
    
    try {
      const params = tahun ? { tahun } : {};
      const response = await api.get('/api/dashboard', { params });
      dashboardData.value = response.data.data;
      return dashboardData.value;
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      error.value = err.message || 'Terjadi kesalahan saat mengambil data dashboard';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Mendapatkan data transaksi bulanan 
  const getMonthlyTransactions = async (tahun = null) => {
    loading.value = true;
    error.value = null;
    
    try {
      const params = tahun ? { tahun } : {};
      const response = await api.get('/api/dashboard/monthly-transactions', { params });
      monthlyTransactions.value = response.data.data;
      return monthlyTransactions.value;
    } catch (err) {
      console.error('Error fetching monthly transactions:', err);
      error.value = err.message || 'Terjadi kesalahan saat mengambil data transaksi bulanan';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Mendapatkan data produk yang sudah expired (menggantikan mendekati expired)
  const getExpiredProducts = async (page = 1, limit = 5, search = '', sortBy = 'tanggal_expired', sortDirection = 'DESC') => {
    try {
      const params = {
        page,
        limit,
        search,
        sortBy,
        sortDirection
      };
      
      const response = await api.get('/api/dashboard/expired-products', { params });
      return {
        data: response.data.data,
        meta: response.data.meta
      };
    } catch (err) {
      console.error('Error fetching expired products:', err);
      return {
        data: [],
        meta: {
          page: 1,
          limit,
          total_items: 0,
          total_pages: 1
        }
      };
    }
  };

  return {
    dashboardData,
    monthlyTransactions,
    loading,
    error,
    getDashboardData,
    getMonthlyTransactions,
    getExpiredProducts
  };
};