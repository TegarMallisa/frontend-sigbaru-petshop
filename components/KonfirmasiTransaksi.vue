<template>
  <!-- Overlay -->
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <!-- Modal -->
    <div class="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
      <!-- Header -->
      <div class="px-6 py-4 border-b border-gray-200">
        <h3 class="text-lg font-semibold text-gray-900">Konfirmasi Simpan</h3>
        <p class="text-xs text-gray-500 mt-1">Transaksi yang telah disimpan tidak dapat diubah.</p>
      </div>
      
      <!-- Body -->
      <div class="px-6 py-4">
        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0">
            <Icon name="heroicons:question-mark-circle" class="h-6 w-6 text-yellow-400" />
          </div>
          <div class="flex-1">
            <p class="text-sm text-gray-700">{{ message }}</p>
          </div>
        </div>
      </div>
      
      <!-- Footer -->
      <div class="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
        <button
          @click="$emit('cancel')"
          :disabled="isLoading"
          class="px-4 py-1 bg-gray-500 h-9 text-white text-[14px] rounded-md hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Batal
        </button>
        <button
          @click="$emit('confirm')"
          :disabled="isLoading"
          class="px-4 py-1 bg-blue-600 h-9 text-white text-[14px] rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          <Icon 
            v-if="isLoading" 
            name="svg-spinners:ring-resize" 
            class="h-4 w-4 mr-2" 
          />
          <span>{{ isLoading ? 'Menyimpan...' : 'Ya, Simpan' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    required: true
  },
  isLoading: {
    type: Boolean,
    default: false
  }
});

defineEmits(['confirm', 'cancel']);
</script>