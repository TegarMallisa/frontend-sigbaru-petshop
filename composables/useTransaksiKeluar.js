// composables/useTransaksiKeluar.js
import useAuth from '@/composables/useAuth'
import axios from 'axios'
import { useRuntimeConfig } from '#app'

export const useTransaksiKeluar = () => {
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

  // Mengambil ID Keluar berikutnya, misalnya TK001, TK002, dll.
  const getNextIdKeluar = async () => {
    try {
      const response = await api.get('/api/transaksi-keluar/next-id-keluar')
      return response.data // Contoh: { next_id_keluar: "TK005" }
    } catch (error) {
      console.error('Error fetching next ID Keluar:', error)
      throw error
    }
  }

  // Mengambil daftar karyawan (untuk dropdown penerima)
  const getKaryawan = async () => {
    try {
      const response = await api.get('/api/master/getallkaryawan')
      return response.data
    } catch (error) {
      console.error('Error fetching karyawan:', error)
      throw error
    }
  }

  // Mengambil daftar jenis keluar (termasuk nilai fefo)
  const getJenisKeluarDropdown = async () => {
    try {
      const response = await api.get('/api/master/getjeniskeluar-dropdown')
      return response.data
    } catch (error) {
      console.error('Error fetching jenis keluar:', error)
      throw error
    }
  }

  // Mengambil daftar produk (untuk dropdown produk)
  const getProduk = async () => {
    try {
      const response = await api.get('/api/master/getproduk-dropdown')
      return response.data
    } catch (error) {
      console.error('Error fetching produk:', error)
      throw error
    }
  }

  // Membuat transaksi produk keluar
  const createTransaksiKeluar = async (data) => {
    try {
      const response = await api.post('/api/transaksi-keluar/add-transaksi-keluar', data)
      return response.data
    } catch (error) {
      console.error('Error creating transaksi keluar:', error)
      throw error
    }
  }

  // Mengambil total stok produk (dari endpoint gettotalstok)
  const getTotalStok = async (produk_id) => {
    try {
      const response = await api.get(`/api/master/gettotalstok/${produk_id}`)
      // Response: { produk_id, total_stok }
      return response.data.total_stok
    } catch (error) {
      console.error('Error fetching total stok:', error)
      throw error
    }
  }

  // Mengambil detail stok produk (dari endpoint getstokdetail)
  const getStokDetail = async (produk_id) => {
    try {
      const response = await api.get(`/api/master/getstokdetail/${produk_id}`)
      return response.data // Array: [{ exp_id, jumlah, tanggal_expired }, ...]
    } catch (error) {
      console.error('Error fetching stok detail:', error)
      throw error
    }
  }

  // Parameter: page, limit, search, startDate, endDate, sortBy, sortOrder
  const getAllTransaksiKeluar = async (page, limit, search, startDate, endDate, sortBy, sortOrder) => {
    try {
      const response = await api.get('/api/transaksi-keluar/getall-transaksi-keluar', {
        params: { 
          page, 
          limit, 
          search, 
          start_date: startDate, 
          end_date: endDate,
          sort_by: sortBy,
          sort_order: sortOrder
        }
      })
      return response.data
    } catch (error) {
      console.error('Error fetching transaksi keluar:', error)
      throw error
    }
  }

  // Mengambil detail transaksi keluar berdasarkan id_keluar
  const getDetailTransaksiKeluar = async (id_keluar, options = {}) => {
    try {
      const { page, limit, search, sortBy, sortOrder } = options;
      
      const response = await api.get(`/api/transaksi-keluar/detail/${id_keluar}`, {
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
      console.error("Error fetching detail transaksi keluar:", error);
      throw error;
    }
  }

  // Tambahkan fungsi baru untuk mendapatkan rekomendasi FEFO
  const getFefoRecommendation = async (id_keluar) => {
    try {
      const response = await api.get(`/api/transaksi-keluar/fefo-recommendation/${id_keluar}`)
      return response.data // Array of product data with FEFO recommendation
    } catch (error) {
      console.error('Error fetching FEFO recommendation:', error)
      throw error
    }
  }

  return {
    getNextIdKeluar,
    getKaryawan,
    getJenisKeluarDropdown,
    getProduk,
    createTransaksiKeluar,
    getTotalStok,
    getStokDetail,
    getDetailTransaksiKeluar,
    getAllTransaksiKeluar,
    getFefoRecommendation
  }
}