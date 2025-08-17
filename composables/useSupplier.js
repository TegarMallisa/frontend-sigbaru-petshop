import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export const useSupplier = () => {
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

  // Fungsi untuk mendapatkan supplier dengan filter, limit, dan page
  const getSupplierFilter = async (page = 1, limit = 10, search = '', status = '') => {
    try {
      const response = await api.post(`/api/master/getsupplier-filter?page=${page}&limit=${limit}`, { search, status });
      return response.data;
    } catch (error) {
      console.error('Error fetching supplier with filter:', error);
      throw error;
    }
  };

  // Fungsi untuk menambahkan supplier
  const createSupplier = async (supplierData) => {
    try {
      const response = await api.post('/api/master/supplier', supplierData);
      return response.data;
    } catch (error) {
      console.error('Error creating supplier:', error);
      throw error;
    }
  };

  // Fungsi untuk mendapatkan supplier_id berikutnya
  const getNextSupplierId = async () => {
    try {
      const response = await api.get('/api/master/next-supplier-id');
      return response.data;
    } catch (error) {
      console.error('Error fetching next supplier ID:', error);
      throw error;
    }
  };

  // Fungsi untuk update supplier (update nama, alamat, telepon)
  const updateSupplier = async (supplier_id, data) => {
    try {
      const response = await api.put(`/api/master/supplier/${supplier_id}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating supplier:', error);
      throw error;
    }
  };

  // Fungsi untuk soft delete supplier (ubah status dari Aktif menjadi Nonaktif)
  const deleteSupplier = async (supplier_id) => {
    try {
      const response = await api.delete(`/api/master/supplier/${supplier_id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting supplier:', error);
      throw error;
    }
  };

  return {
    getSupplierFilter,
    createSupplier,
    getNextSupplierId,
    updateSupplier,
    deleteSupplier,
  };
};
