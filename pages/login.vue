<!-- Pages login.vue -->
<template>
  <NuxtLayout>
    <div class="flex justify-center items-center h-screen bg-white relative">
      <!-- Kotak belakang yang sedikit miring dan lebih tinggi -->
      <div class="absolute top-0 left-0 w-full h-2/3 bg-[#0A48B3] transform -skew-y-6 translate-y-[-25%]"></div>

      <!-- Form login -->
      <div class="bg-[#F7FAFC] p-7 sm:p-8 rounded-lg w-[345px] sm:w-[442px] h-flex shadow-lg ring-1 ring-gray-300 z-10">
        <div class="flex justify-center mb-3">
          <img src="/logo.png" alt="Logo Petshop" class="h-24 sm:h-40 w-auto" />
        </div>
        <span class="mb-2 sm:mb-4 text-[16px] sm:text-xl font-bold block text-center text-[#000080]">
          Sistem Informasi Gudang Petshop
        </span>
        <span class="block mb-4 text-[11px] sm:text-[14px] text-center text-gray-600">
          Masukkan kredensial untuk mengakses akun Anda
        </span>

        <form @submit.prevent="submitLogin" class="block">
          <div class="mb-3 sm:mb-4 relative">
            <label for="username" class="mb-1 text-[11px] sm:text-[13px] block font-semibold text-gray-700">Username</label>
            <div class="relative mt-2 rounded-md shadow-sm">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Icon name="solar:user-circle-linear" class="text-gray-600" />
              </div>
              <input
                type="text"
                name="username"
                v-model="form.username"
                class="block w-full text-[12px] rounded-md border-0 py-2 pl-10 pr-20 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset outline-none focus:ring-blue-500 sm:text-sm sm:leading-6"
                placeholder="Masukan Username"
                required
                :disabled="isProcessing"
              />
            </div>
          </div>

          <div class="mb-6 sm:mb-8 relative">
            <label for="password" class="text-[11px] sm:text-[13px] block font-semibold text-gray-700">Password</label>
            <div class="relative mt-2 rounded-md shadow-sm">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Icon name="heroicons:lock-closed" class="text-gray-600" />
              </div>
              <input
                :type="passwordFieldType"
                name="password"
                v-model="form.password"
                class="block w-full text-[12px] rounded-md border-0 py-2 pl-10 pr-20 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset outline-none focus:ring-blue-500 sm:text-sm sm:leading-6"
                placeholder="Masukan Password"
                required
                :disabled="isProcessing"
              />

              <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                <button
                  type="button"
                  class="focus:outline-none"
                  @click="togglePasswordVisibility"
                  :aria-label="passwordVisible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
                  :disabled="isProcessing"
                >
                  <Icon v-if="!passwordVisible" name="heroicons:eye" class="h-3 w-3 sm:h-5 sm:w-5 text-gray-600 align-middle" />
                  <Icon v-else-if="passwordVisible" name="heroicons:eye-slash" class="h-3 w-3 sm:h-5 sm:w-5 text-gray-600 align-middle" />
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            :disabled="isProcessing"
            class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] hover:from-[#0096FF] hover:to-[#0096FF] shadow-inner text-[13px] sm:text-[16px] transition-all duration-200 w-full text-white rounded-lg p-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            aria-label="Login ke akun Anda"
          >
            <span v-if="!isProcessing" class="font-semibold">Login</span>
            <span v-else class="flex items-center">
              <svg class="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
              </svg>
              Loading...
            </span>
          </button>
        </form>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
import { useRouter } from 'vue-router';
import useAuth from '@/composables/useAuth';

definePageMeta({
  layout: 'login',
});

const form = reactive({
  username: '',
  password: '',
});

const passwordVisible = ref(false);
const isProcessing = ref(false);
const router = useRouter();
const { login } = useAuth();

const passwordFieldType = computed(() => {
  return passwordVisible.value ? 'text' : 'password';
});

const togglePasswordVisibility = () => {
  passwordVisible.value = !passwordVisible.value;
};

const submitLogin = async () => {
  isProcessing.value = true;
  try {
    // Login dan fetch user data dalam satu langkah
    const result = await login(form);
    
    // Set flag untuk dashboard mengetahui user baru login
    localStorage.setItem('justLoggedIn', 'true');
    
    // Gunakan navigasi Vue Router daripada full page reload
    router.push('/');
  } catch (error) {
    console.error('Login failed:', error);
    alert('Login gagal. Silakan coba lagi.');
  } finally {
    isProcessing.value = false;
  }
};
</script>