// composables/useTransaksiMasuk
import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useTransaksiMasuk = () => {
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

  const getNextIdMasuk = async () => {
    try {
      const response = await api.get('/api/transaksi-masuk/next-id-masuk');
      return response.data;
    } catch (error) {
      console.error('Error fetching next transaction ID:', error);
      throw error;
    }
  };

  const getKaryawan = async () => {
    try {
      const response = await api.get('/api/master/getallkaryawan');
      return response.data;
    } catch (error) {
      console.error('Error fetching employees:', error);
      throw error;
    }
  };

  const getSupplier = async () => {
    try {
      const response = await api.get('/api/master/getallsupplier');
      return response.data;
    } catch (error) {
      console.error('Error fetching suppliers:', error);
      throw error;
    }
  };

  const getProduk = async () => {
    try {
      const response = await api.get('/api/master/getproduk-dropdown');
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  };

  const createTransaksiMasuk = async (data) => {
    try {
      const response = await api.post('/api/transaksi-masuk/add-transaksi-masuk', data);
      return response.data;
    } catch (error) {
      console.error('Error creating transaction:', error);
      throw error;
    }
  };

  const getAllTransaksiMasuk = async (page, limit, search, startDate, endDate, sortBy, sortOrder) => {
    try {
      const response = await api.get('/api/transaksi-masuk/getall-transaksi-masuk', {
        params: { 
          page, 
          limit, 
          search,
          start_date: startDate,
          end_date: endDate,
          sort_by: sortBy,
          sort_order: sortOrder
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching transactions:', error);
      throw error;
    }
  };

  const getDetailTransaksiMasuk = async (id_masuk, options = {}) => {
    try {
      const { page, limit, search, sortBy, sortOrder } = options;
      
      const response = await api.get(`/api/transaksi-masuk/detail/${id_masuk}`, {
        params: { 
          page, 
          limit, 
          search,
          sort_by: sortBy,
          sort_order: sortOrder
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching transaction details:', error);
      throw error;
    }
  };

  return {
    getNextIdMasuk,
    getKaryawan,
    getSupplier,
    getProduk,
    createTransaksiMasuk,
    getAllTransaksiMasuk,
    getDetailTransaksiMasuk
  };
};