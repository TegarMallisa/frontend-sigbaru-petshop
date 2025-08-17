import axios from 'axios';

export default defineNuxtPlugin(nuxtApp => {
  const config = useRuntimeConfig();
  
  const api = axios.create({
    baseURL: config.public.apiBaseUrl,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  api.interceptors.request.use((config) => {
    if (process.client) {
      const authToken = useCookie('auth_token');
      if (authToken.value) {
        config.headers.Authorization = `Bearer ${authToken.value}`;
      }
    }
    return config;
  });

  nuxtApp.provide('axios', api);
});