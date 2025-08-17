<!-- Component AddSatuan -->
<template>
  <!-- Modal Overlay -->
  <div v-if="!showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
    <!-- Modal Container -->
    <div class="bg-white rounded-lg p-6 w-full max-w-md">
      <h3 class="text-lg text-[#000080] font-semibold mb-5">
        {{ editMode ? 'Edit Satuan' : 'Tambah Satuan' }}
      </h3>
      
      <div class="space-y-4">
        <!-- ID Satuan (non-editable) -->
        <div>
          <label class="block text-[13px] font-semibold text-gray-700 mb-1">ID Satuan</label>
          <input
            v-model="form.satuan_id"
            type="text"
            class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
            disabled
          />
        </div>

        <!-- Nama Satuan -->
        <div>
          <label class="block text-[13px] font-semibold text-gray-700 mb-1">Nama Satuan</label>
          <input
            v-model="form.nama_satuan"
            type="text"
            class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            :class="{ 'border-red-500': errors.nama_satuan }"
            placeholder="Masukkan nama satuan"
            @input="clearError('nama_satuan')"
          />
          <p v-if="errors.nama_satuan" class="text-red-500 text-xs mt-1">{{ errors.nama_satuan }}</p>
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
import { useSatuan } from '@/composables/useSatuan';
import SuccessModal from '@/components/SuccessModal.vue';

const props = defineProps({
  editData: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close', 'saved']);

const { getNextSatuanId, createSatuan, updateSatuan } = useSatuan();

// State utama
const editMode = ref(false);
const form = ref({
  satuan_id: '',
  nama_satuan: ''
});
const isLoading = ref(false);

// Validasi errors
const errors = ref({
  nama_satuan: ''
});

// Success modal
const showSuccessModal = ref(false);
const successMessage = ref('');

// Computed untuk memeriksa form sudah terisi
const isFormFilled = computed(() => {
  return form.value.nama_satuan.trim() !== '';
});

// Watch untuk menghapus error saat input berubah
watch(() => form.value.nama_satuan, (val) => {
  if (val && val.trim() !== '') {
    errors.value.nama_satuan = '';
  }
});

onMounted(async () => {
  // Mode edit or tambah?
  if (props.editData) {
    editMode.value = true;
    
    // Setup form data
    form.value = { 
      satuan_id: props.editData.satuan_id,
      nama_satuan: props.editData.nama_satuan
    };
  } else {
    editMode.value = false;
    // Dapatkan next satuan ID
    try {
      const { next_satuan_id } = await getNextSatuanId();
      form.value.satuan_id = next_satuan_id;
    } catch (error) {
      console.error("Error mendapatkan ID satuan:", error);
    }
  }
});

const handleSubmit = async () => {
  let isValid = true;
  
  // Reset errors
  errors.value = {
    nama_satuan: ''
  };

  // Validate nama satuan
  if (!form.value.nama_satuan || form.value.nama_satuan.trim() === '') {
    errors.value.nama_satuan = 'Nama satuan wajib diisi';
    isValid = false;
  }

  // If not valid, stop further processing but keep button clickable
  if (!isValid) return;
  
  isLoading.value = true;

  try {
    if (!editMode.value) {
      // CREATE
      await createSatuan(form.value);
      showSuccess('Data Satuan Berhasil Disimpan');
    } else {
      // UPDATE
      await updateSatuan(form.value.satuan_id, {
        nama_satuan: form.value.nama_satuan
      });
      showSuccess('Data Satuan Berhasil Diperbarui');
    }
    
    // Emit saved event sebelum menampilkan modal success
    // agar parent component bisa melakukan refresh data terlebih dahulu
    emit('saved');
    
  } catch (error) {
    console.error('Error saving satuan:', error);
    alert('Gagal menyimpan satuan. Silakan coba lagi.');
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