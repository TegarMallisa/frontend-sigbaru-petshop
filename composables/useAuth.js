// composables/useAuth.js
import { useCookie } from '#app';
import { useState } from 'nuxt/app';

export default function useAuth() {
  const authToken = useCookie('auth_token');
  const authUser = useState('authUser', () => null);

  const getToken = () => {
    return authToken.value;
  };

  const setToken = (token) => {
    authToken.value = token;
    // Set cookie untuk kompatibilitas client-side
    if (process.client) {
      document.cookie = `auth_token=${token}; path=/; max-age=${7 * 24 * 60 * 60}; sameSite=Lax${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
    }
  };

  const removeToken = () => {
    authToken.value = null;
    if (process.client) {
      document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
  };

  const isAuthenticated = () => {
    return !!authToken.value;
  };

  const login = async (form) => {
    try {
      const { data } = await useNuxtApp().$axios.post('/api/auth/login', form);
      setToken(data.token);
      await fetchUser();
      return data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  };

  const logout = () => {
    removeToken();
    authUser.value = null;
    if (process.client) {
      const router = useRouter();
      router.push('/login');
    }
  };

  const fetchUser = async () => {
    try {
      const { data } = await useNuxtApp().$axios.get('/api/auth/me');
      authUser.value = data.user;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user');
    }
  };

  return {
    getToken,
    setToken,
    removeToken,
    isAuthenticated,
    login,
    logout,
    authUser,
    fetchUser
  };
}
