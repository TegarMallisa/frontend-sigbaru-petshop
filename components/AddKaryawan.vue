<!-- Component AddKaryawan -->
<template>
  <!-- Modal Overlay -->
  <div v-if="!showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
    <!-- Modal Container dengan max-height dan layout flex -->
    <div class="bg-white rounded-lg w-full max-w-md max-h-[90vh] flex flex-col">
      <!-- Header - fixed at top -->
      <div class="px-6 pt-6 pb-4">
        <h3 class="text-lg text-[#000080] font-semibold">
          {{ editMode ? 'Edit Karyawan' : 'Tambah Karyawan' }}
        </h3>
      </div>
      
      <!-- Scrollable content area dengan padding untuk scrollbar -->
      <div class="flex-grow overflow-y-auto px-6 scrollbar-container">
        <div class="space-y-4">
          <!-- ID Karyawan (non-editable) -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">ID Karyawan</label>
            <input
              v-model="form.karyawan_id"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
              disabled
            />
          </div>

          <!-- Nama Karyawan -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Nama Karyawan</label>
            <input
              v-model="form.nama_karyawan"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.nama_karyawan }"
              placeholder="Masukkan nama karyawan"
            />
            <p v-if="errors.nama_karyawan" class="text-red-500 text-xs mt-1">{{ errors.nama_karyawan }}</p>
          </div>

          <!-- Jabatan -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Jabatan</label>
            <input
              v-model="form.jabatan"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.jabatan }"
              placeholder="Masukkan jabatan"
            />
            <p v-if="errors.jabatan" class="text-red-500 text-xs mt-1">{{ errors.jabatan }}</p>
          </div>

          <!-- No Handphone -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">No Handphone</label>
            <input
              v-model="form.no_handphone"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.no_handphone }"
              placeholder="Masukkan no handphone"
            />
            <p v-if="errors.no_handphone" class="text-red-500 text-xs mt-1">{{ errors.no_handphone }}</p>
          </div>

          <!-- Alamat -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Alamat</label>
            <textarea
              v-model="form.alamat"
              class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.alamat }"
              placeholder="Masukkan alamat"
              rows="3"
            ></textarea>
            <p v-if="errors.alamat" class="text-red-500 text-xs mt-1">{{ errors.alamat }}</p>
          </div>
          
          <!-- Spasi tambahan di bawah untuk memastikan konten terakhir bisa di-scroll dengan penuh -->
          <div class="h-4"></div>
        </div>
      </div>

      <!-- Action Buttons - fixed at bottom -->
      <div class="px-6 py-4 border-t border-gray-200">
        <div class="flex justify-end space-x-3">
          <button @click="handleCancel" class="px-4 py-1 bg-gray-500 h-9 text-white text-[14px] rounded-md hover:bg-gray-600">
            Batal
          </button>
          <button
            @click="handleSubmit"
            :disabled="isLoading"
            class="px-4 py-1 bg-blue-600 h-9 text-white text-[14px] rounded-md hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
          >
            <span v-if="!isLoading">{{ editMode ? 'Perbarui' : 'Simpan' }}</span>
            <span v-else>Menyimpan...</span>
          </button>
        </div>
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
import { ref, computed, onMounted, watch } from 'vue';
import { useKaryawan } from '@/composables/useKaryawan';
import SuccessModal from '@/components/SuccessModal.vue';

const props = defineProps({
  editData: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close', 'saved']);

const { getNextKaryawanId, createKaryawan, updateKaryawan } = useKaryawan();

// State utama
const editMode = ref(false);
const form = ref({
  karyawan_id: '',
  nama_karyawan: '',
  jabatan: '',
  no_handphone: '',
  alamat: '',
  status_karyawan: 'aktif'
});
const isLoading = ref(false);

// Validasi errors
const errors = ref({
  nama_karyawan: '',
  jabatan: '',
  no_handphone: '',
  alamat: ''
});

// Success modal
const showSuccessModal = ref(false);
const successMessage = ref('');

// Watch untuk menghapus error saat input berubah
watch(() => form.value.nama_karyawan, (val) => {
  if (val && val.trim() !== '') {
    errors.value.nama_karyawan = '';
  }
});

watch(() => form.value.jabatan, (val) => {
  if (val && val.trim() !== '') {
    errors.value.jabatan = '';
  }
});

watch(() => form.value.no_handphone, (val) => {
  if (val && val.trim() !== '') {
    errors.value.no_handphone = '';
  }
});

watch(() => form.value.alamat, (val) => {
  if (val && val.trim() !== '') {
    errors.value.alamat = '';
  }
});

onMounted(async () => {
  if (props.editData) {
    editMode.value = true;
    form.value = { ...props.editData };
  } else {
    editMode.value = false;
    try {
      const response = await getNextKaryawanId();
      form.value.karyawan_id = response.next_karyawan_id;
    } catch (error) {
      console.error('Gagal mendapatkan ID karyawan:', error);
      alert('Gagal mendapatkan ID karyawan');
    }
  }
});

/** VALIDATE FORM */
const validateForm = () => {
  let isValid = true;
  errors.value = {
    nama_karyawan: '',
    jabatan: '',
    no_handphone: '',
    alamat: ''
  };

  if (!form.value.nama_karyawan || form.value.nama_karyawan.trim() === '') {
    errors.value.nama_karyawan = 'Nama karyawan wajib diisi';
    isValid = false;
  }

  if (!form.value.jabatan || form.value.jabatan.trim() === '') {
    errors.value.jabatan = 'Jabatan wajib diisi';
    isValid = false;
  }

  if (!form.value.no_handphone || form.value.no_handphone.trim() === '') {
    errors.value.no_handphone = 'No handphone wajib diisi';
    isValid = false;
  }

  if (!form.value.alamat || form.value.alamat.trim() === '') {
    errors.value.alamat = 'Alamat wajib diisi';
    isValid = false;
  }

  return isValid;
};

const handleSubmit = async () => {
  if (!validateForm()) return;
  
  isLoading.value = true;

  try {
    if (!editMode.value) {
      // CREATE
      await createKaryawan(form.value);
      showSuccess('Data karyawan berhasil disimpan');
    } else {
      // UPDATE
      await updateKaryawan(form.value.karyawan_id, {
        nama_karyawan: form.value.nama_karyawan,
        jabatan: form.value.jabatan,
        no_handphone: form.value.no_handphone,
        alamat: form.value.alamat
      });
      showSuccess('Data karyawan berhasil diperbarui');
    }
    
    // Emit saved event sebelum menampilkan modal success
    // agar parent component bisa melakukan refresh data terlebih dahulu
    emit('saved', successMessage.value);
    
  } catch (error) {
    console.error('Error saving karyawan:', error);
    alert('Gagal menyimpan karyawan. Silakan coba lagi.');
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

/** CANCEL */
const handleCancel = () => {
  emit('close');
};
</script>

<style scoped>
/* Modal content scrollbar styling */
.scrollbar-container {
  scrollbar-width: thin;
  scrollbar-color: #c1c1c1 #f1f1f1;
}

.scrollbar-container::-webkit-scrollbar {
  width: 6px;
}

.scrollbar-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
  margin: 4px 0;
}

.scrollbar-container::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 10px;
}

.scrollbar-container::-webkit-scrollbar-thumb:hover {
  background: #a1a1a1;
}
</style>