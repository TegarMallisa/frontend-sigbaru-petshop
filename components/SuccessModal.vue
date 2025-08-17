<!-- SuccessModal (Updated with title prop)-->
<template>
  <div class="fixed top-4 right-8 z-50">
    <div 
      class="relative bg-white rounded-lg p-[17px] shadow-lg border-l-4 border-green-500 flex items-center w-[310px] opacity-0 transform translate-y-[-20px]"
      :class="{'success-modal-show': isVisible}"
    >
      <!-- Tombol tutup -->
      <button
        @click="closeModal"
        class="absolute top-2 right-3 text-gray-400 hover:text-gray-600 focus:outline-none"
      >
        <Icon name="mdi:close" class="h-4 w-4" />
      </button>

      <div class="bg-green-100 rounded-full p-1 mr-3">
        <Icon name="mdi:check-circle" class="text-green-500 h-8 w-8 align-middle" />
      </div>
      <div>
        <h3 class="font-semibold text-gray-800">{{ title }}</h3>
        <p class="text-gray-600 text-[13px]">{{ message }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: 'Sukses!'
  },
  message: {
    type: String,
    default: 'Operasi berhasil dilakukan'
  },
  duration: {
    type: Number,
    default: 5000 // 5 detik
  }
});

const emit = defineEmits(['close']);
const isVisible = ref(false);

const closeModal = () => {
  isVisible.value = false;
  // Menunggu animasi selesai sebelum menutup modal
  setTimeout(() => {
    emit('close');
  }, 300);
};

onMounted(() => {
  // Trigger animasi masuk
  setTimeout(() => {
    isVisible.value = true;
  }, 10);
  
  // Auto close setelah durasi tertentu
  setTimeout(() => {
    closeModal();
  }, props.duration);
});
</script>

<style scoped>
.success-modal-show {
  opacity: 1;
  transform: translateX(0);
  transition: all 0.3s ease-in-out;
}

/* Animasi keluar */
div[class*="relative"] {
  transition: all 0.3s ease-in-out;
}

div[class*="relative"]:not(.success-modal-show) {
  opacity: 0;
  transform: translateX(100%);
}
</style>