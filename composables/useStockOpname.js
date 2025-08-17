import useAuth from '@/composables/useAuth'
import axios from 'axios'
import { useRuntimeConfig } from '#app'

export const useStockOpname = () => {
  const config = useRuntimeConfig()
  const API_BASE_URL = config.public.apiBaseUrl

  const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json'
    }
  })

  const { getToken } = useAuth()
  const token = getToken()
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
  }

  const getNextIdOpname = async () => {
    const res = await api.get('/api/stockopname/next-id-opname')
    return res.data
  }

  const createStockOpname = async (data) => {
    const res = await api.post('/api/stockopname/create-stockopname', data)
    return res.data
  }

  // Fungsi baru: mengambil seluruh data stock opname dengan filter dan pagination
  const getAllStockOpname = async (page, limit, search, startDate, endDate) => {
    try {
      const response = await api.get('/api/stockopname/getall-stockopname', {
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
      console.error('Error fetching stock opname:', error);
      throw error;
    }
  };
  
  // Fungsi untuk mengambil semua data stock opname (tanpa paginasi)
  const getAllStockOpnameForPrint = async (search, startDate, endDate) => {
    try {
      const response = await api.get('/api/stockopname/getall-stockopname', {
        params: {
          page: 1,
          limit: 'all',
          search,
          start_date: startDate,
          end_date: endDate
        }
      });
      return response.data.stockData;
    } catch (error) {
      console.error('Error fetching stock opname for print:', error);
      throw error;
    }
  };

  // Fungsi baru untuk menghapus stock opname (pastikan backend menyediakan endpoint DELETE /api/stockopname/:id)
  const deleteStockOpname = async (id) => {
    try {
      const response = await api.delete(`/api/stockopname/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting stock opname:', error);
      throw error;
    }
  };

  // Fungsi baru: mengambil detail stock opname berdasarkan opname_id
  const getDetailStockOpname = async (id) => {
    try {
      const response = await api.get(`/api/stockopname/detail/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching detail stock opname:', error);
      throw error;
    }
  };

  const updateStockOpname = async (data) => {
    try {
      const response = await api.put('/api/stockopname/update-stockopname', data);
      return response.data;
    } catch (error) {
      console.error('Error updating stock opname:', error);
      throw error;
    }
  };

  return {
    updateStockOpname,
    getNextIdOpname,
    createStockOpname,
    getAllStockOpname,
    getAllStockOpnameForPrint,
    deleteStockOpname,
    getDetailStockOpname
  }
}