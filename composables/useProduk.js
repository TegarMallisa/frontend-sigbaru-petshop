// composables/useProduk.js
import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useProduk = () => {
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

  const getProduk = async (page = 1, limit = 10, search = '', sortBy = 'produk_id', sortOrder = 'DESC') => {
    try {
      const response = await api.post(`/api/master/getproduk?page=${page}&limit=${limit}&sortBy=${sortBy}&sortOrder=${sortOrder}`, { search });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  };

  const createProduk = async (produkData) => {
    try {
      const response = await api.post('/api/master/produk', produkData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  };

  const getKategori = async () => {
    try {
      const response = await api.get('/api/master/getkategori');
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  };
  
  const getSatuan = async () => {
    try {
      const response = await api.get('/api/master/getsatuan');
      return response.data;
    } catch (error) {
      console.error('Error fetching units:', error);
      throw error;
    }
  };

  // Fetch the next product ID
  const getNextProdukId = async () => {
    try {
      const response = await api.get('/api/master/next-produk-id');
      return response.data;
    } catch (error) {
      console.error('Error fetching next product ID:', error);
      throw error;
    }
  };

  const getDetailProdukById = async (produk_id, sortBy = '', sortOrder = 'DESC') => {
    try {
      const response = await api.get(`/api/master/detail/${produk_id}`, {
        params: {
          sortBy,
          sortOrder
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching detail produk:', error);
      throw error;
    }
  };

  // Fungsi untuk update produk
  const updateProduk = async (produk_id, data) => {
    const response = await api.put(`/api/master/produk/${produk_id}`, data);
    return response.data;
  };
  
  // Fungsi untuk menghapus produk (soft delete)
  const deleteProduk = async (produk_id) => {
    try {
      const response = await api.delete(`/api/master/produk/${produk_id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  };

  return {
    getProduk,
    createProduk,
    updateProduk,
    getKategori,
    getSatuan,
    getNextProdukId,
    getDetailProdukById,
    deleteProduk
  };
};