import useAuth from '@/composables/useAuth';
import axios from 'axios';
import { useRuntimeConfig } from '#app';

export function useNotifikasi() {
  const config = useRuntimeConfig();
  const API_BASE_URL = config.public.apiBaseUrl;
  
  const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const { getToken, authUser } = useAuth();
  const token = getToken();

  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  // Helper untuk mendapatkan user_id yang sedang aktif
  const getUserId = () => {
    return authUser.value?.user_id;
  };

  // Mengambil semua notifikasi dengan user_id
  const getNotifikasi = async (limit = 10, offset = 0) => {
    try {
      const user_id = getUserId();
      
      if (!user_id) {
        console.warn('User ID tidak tersedia, tidak dapat mengambil notifikasi');
        return { notifikasi: [], unreadCount: 0 };
      }
      
      const response = await api.get(`/api/notifikasi`, {
        params: { limit, offset, user_id }
      });
      
      return response.data;
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return { notifikasi: [], unreadCount: 0 };
    }
  };

  // Mendapatkan jumlah notifikasi yang belum dibaca dengan user_id
  const getUnreadCount = async () => {
    try {
      const user_id = getUserId();
      
      if (!user_id) {
        console.warn('User ID tidak tersedia, tidak dapat mengambil jumlah notifikasi');
        return 0;
      }
      
      const response = await api.get('/api/notifikasi/unread-count', {
        params: { user_id }
      });
      
      return response.data.unreadCount;
    } catch (error) {
      console.error('Error fetching unread count:', error);
      return 0;
    }
  };

  // Menandai notifikasi sebagai telah dibaca dan redirect ke halaman terkait
  const readAndRedirect = async (notifikasiId, redirectUrl) => {
    try {
      const user_id = getUserId();
      
      if (!user_id) {
        console.warn('User ID tidak tersedia, tidak dapat menandai notifikasi');
        return { success: false };
      }
      
      await api.put(`/api/notifikasi/mark-read/${notifikasiId}`, { user_id });
      return { success: true, redirectUrl };
    } catch (error) {
      console.error('Error marking notification as read:', error);
      return { success: false };
    }
  };

  // Menandai semua notifikasi sebagai telah dibaca
  const markAllAsRead = async () => {
    try {
      const user_id = getUserId();
      
      if (!user_id) {
        console.warn('User ID tidak tersedia, tidak dapat menandai semua notifikasi');
        return { success: false };
      }
      
      const response = await api.put('/api/notifikasi/mark-all-read', { user_id });
      return response.data;
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      return { success: false };
    }
  };

  // Menghapus notifikasi
  const deleteNotifikasi = async (notifikasiId) => {
    try {
      const user_id = getUserId();
      
      if (!user_id) {
        console.warn('User ID tidak tersedia, tidak dapat menghapus notifikasi');
        return { success: false };
      }
      
      const response = await api.delete(`/api/notifikasi/${notifikasiId}`, {
        data: { user_id } // Kirim user_id dalam body karena ini request DELETE
      });
      
      return response.data;
    } catch (error) {
      console.error('Error deleting notification:', error);
      return { success: false };
    }
  };

  // Menghapus semua notifikasi
  const deleteAllNotifikasi = async () => {
    try {
      const user_id = getUserId();
      
      if (!user_id) {
        console.warn('User ID tidak tersedia, tidak dapat menghapus semua notifikasi');
        return { success: false };
      }
      
      const response = await api.delete('/api/notifikasi', {
        data: { user_id } // Kirim user_id dalam body karena ini request DELETE
      });
      
      return response.data;
    } catch (error) {
      console.error('Error deleting all notifications:', error);
      return { success: false };
    }
  };

  // Memeriksa dan membuat notifikasi baru (biasanya dijalankan oleh cron job)
  const checkAndCreateNotifications = async () => {
    try {
      const response = await api.post('/api/notifikasi/check');
      return response.data;
    } catch (error) {
      console.error('Error checking for new notifications:', error);
      throw error;
    }
  };

  return {
    getNotifikasi,
    getUnreadCount,
    readAndRedirect,
    markAllAsRead,
    deleteNotifikasi,
    deleteAllNotifikasi,
    checkAndCreateNotifications
  };
}