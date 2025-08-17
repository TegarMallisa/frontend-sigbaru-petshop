<template>
  <!-- Overlay dengan z-index yang lebih tinggi -->
  <div class="fixed inset-0 bg-black bg-opacity-50 z-[100] flex items-center justify-center p-4" @click="handleOverlayClick">
    <!-- Modal -->
    <div class="bg-white rounded-lg shadow-xl max-w-sm w-full mx-4 transform transition-all" @click.stop>
      <!-- Header -->
      <div class="p-6 pb-2">
        <div class="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
          <Icon name="mdi:logout" class="text-red-600 text-2xl" />
        </div>
        <h3 class="text-lg font-semibold text-gray-900 text-center mb-2">
          Konfirmasi Logout
        </h3>
        <p class="text-sm text-gray-600 text-center">
          Apakah Anda yakin ingin keluar dari aplikasi?
        </p>
      </div>
      
      <!-- Footer dengan tombol -->
      <div class="px-6 py-4 bg-gray-50 rounded-b-lg flex gap-3">
        <button 
          @click="$emit('cancel')"
          class="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          Batal
        </button>
        <button 
          @click="$emit('confirm')"
          class="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
        >
          Ya, Keluar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';

// Define emits
const emit = defineEmits(['confirm', 'cancel']);

// Handle overlay click (clicking outside modal)
const handleOverlayClick = () => {
  emit('cancel');
};

// Prevent body scroll when modal is open
onMounted(() => {
  document.body.style.overflow = 'hidden';
});

onUnmounted(() => {
  document.body.style.overflow = '';
});
</script>

<style scoped>
/* Additional styling if needed */
.transform {
  transform: scale(1);
}

/* Animation for modal appearance */
@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.transform {
  animation: modalFadeIn 0.2s ease-out;
}
</style>