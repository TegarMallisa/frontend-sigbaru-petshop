<!-- Component AddKategori -->
<template>
  <!-- Modal Overlay -->
  <div v-if="!showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
    <!-- Modal Container -->
    <div class="bg-white rounded-lg p-6 w-full max-w-md">
      <h3 class="text-lg text-[#000080] font-semibold mb-5">
        {{ editMode ? 'Edit Kategori' : 'Tambah Kategori' }}
      </h3>
      
      <div class="space-y-4">
        <!-- ID Kategori (non-editable) -->
        <div>
          <label class="block text-[13px] font-semibold text-gray-700 mb-1">ID Kategori</label>
          <input
            v-model="form.kategori_id"
            type="text"
            class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
            disabled
          />
        </div>

        <!-- Nama Kategori -->
        <div>
          <label class="block text-[13px] font-semibold text-gray-700 mb-1">Nama Kategori</label>
          <input
            v-model="form.nama_kategori"
            type="text"
            class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            :class="{ 'border-red-500': errors.nama_kategori }"
            placeholder="Masukkan nama kategori"
            @input="clearError('nama_kategori')"
          />
          <p v-if="errors.nama_kategori" class="text-red-500 text-xs mt-1">{{ errors.nama_kategori }}</p>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex justify-end space-x-3 mt-6">
        <button 
          @click="handleCancel" 
          class="px-4 py-1 bg-gray-500 h-9 text-white text-[14px] rounded-md hover:bg-gray-600"
        >
          Batal
        </button>
        <button
          @click="handleSubmit"
          :disabled="isLoading"
          :class="{
            'bg-blue-400': !isFormFilled,
            'bg-blue-600 hover:bg-blue-700': isFormFilled
          }"
          class="px-4 py-1 h-9 text-white text-[14px] rounded-md transition-colors duration-300"
        >
          <span v-if="!isLoading">{{ editMode ? 'Perbarui' : 'Simpan' }}</span>
          <span v-else>Menyimpan...</span>
        </button>
      </div>
    </div>
  </div>

  <!-- Success Modal -->
  <SuccessModal 
    v-if="showSuccessModal" 
    :message="successMessage"
    @close="closeSuccessModal"
  />
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue';
import { useKategori } from '@/composables/useKategori';
import SuccessModal from '@/components/SuccessModal.vue';

const props = defineProps({
  editData: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close', 'saved']);

const { getNextKategoriId, createKategori, updateKategori } = useKategori();

// State utama
const editMode = ref(false);
const form = ref({
  kategori_id: '',
  nama_kategori: ''
});
const isLoading = ref(false);

// Validasi errors
const errors = ref({
  nama_kategori: ''
});

// Success modal
const showSuccessModal = ref(false);
const successMessage = ref('');

// Computed untuk memeriksa form sudah terisi
const isFormFilled = computed(() => {
  return form.value.nama_kategori.trim() !== '';
});

// Watch untuk menghapus error saat input berubah
watch(() => form.value.nama_kategori, (val) => {
  if (val && val.trim() !== '') {
    errors.value.nama_kategori = '';
  }
});

onMounted(async () => {
  // Mode edit or tambah?
  if (props.editData) {
    editMode.value = true;
    
    // Setup form data
    form.value = { 
      kategori_id: props.editData.kategori_id,
      nama_kategori: props.editData.nama_kategori
    };
  } else {
    editMode.value = false;
    // Dapatkan next kategori ID
    try {
      const { next_kategori_id } = await getNextKategoriId();
      form.value.kategori_id = next_kategori_id;
    } catch (error) {
      console.error("Error mendapatkan ID kategori:", error);
    }
  }
});

const handleSubmit = async () => {
  let isValid = true;
  
  // Reset errors
  errors.value = {
    nama_kategori: ''
  };

  // Validate nama kategori
  if (!form.value.nama_kategori || form.value.nama_kategori.trim() === '') {
    errors.value.nama_kategori = 'Nama kategori wajib diisi';
    isValid = false;
  }

  // If not valid, stop further processing but keep button clickable
  if (!isValid) return;
  
  isLoading.value = true;

  try {
    if (!editMode.value) {
      // CREATE
      await createKategori(form.value);
      showSuccess('Data kategori berhasil disimpan');
    } else {
      // UPDATE
      await updateKategori(form.value.kategori_id, {
        nama_kategori: form.value.nama_kategori
      });
      showSuccess('Data kategori berhasil diperbarui');
    }
    
    // Emit saved event sebelum menampilkan modal success
    // agar parent component bisa melakukan refresh data terlebih dahulu
    emit('saved');
    
  } catch (error) {
    console.error('Error saving kategori:', error);
    alert('Gagal menyimpan kategori. Silakan coba lagi.');
    isLoading.value = false;
  }
};

/** SUCCESS MODAL */
const showSuccess = (message) => {
  successMessage.value = message;
  showSuccessModal.value = true;
};

const closeSuccessModal = () => {
  showSuccessModal.value = false;
  emit('close');  // Tutup modal form
};

/** CLEAR ERROR */
const clearError = (field) => {
  errors.value[field] = '';
};

/** CANCEL */
const handleCancel = () => {
  emit('close');
};
</script>