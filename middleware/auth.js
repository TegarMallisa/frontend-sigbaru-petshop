// middleware/auth.js
export default defineNuxtRouteMiddleware((to, from) => {
    const { isAuthenticated } = useAuth();
  
    // Jika halaman yang akan dituju bukan login dan pengguna belum terautentikasi
    if (!isAuthenticated() && to.name !== 'login') {
      // Redirect ke halaman login
      return navigateTo('/login');
    }
  });
  