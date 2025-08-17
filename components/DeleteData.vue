<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div class="bg-white rounded-lg p-6 w-full max-w-md">
      <h3 class="text-lg font-semibold mb-4">{{ title }}</h3>
      <p class="mb-6">{{ message }}</p>
      <div class="flex justify-end space-x-4">
        <button @click="$emit('cancel')" class="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">
          Batal
        </button>
        <button @click="$emit('confirm')" class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
          Yakin
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: "Konfirmasi Hapus"
  },
  message: {
    type: String,
    default: "Apakah Anda yakin ingin menghapus data ini?"
  }
});
</script>
