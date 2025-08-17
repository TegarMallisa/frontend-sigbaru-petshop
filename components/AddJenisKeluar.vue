<template>
  <!-- Modal Overlay -->
  <div v-if="!showSuccessModal" class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
    <!-- Modal Container dengan max-height dan layout flex -->
    <div class="bg-white rounded-lg w-full max-w-md max-h-[90vh] flex flex-col">
      <!-- Header - fixed at top -->
      <div class="px-6 pt-6 pb-4">
        <h3 class="text-lg text-[#000080] font-semibold">
          {{ editData ? 'Edit Jenis Keluar' : 'Tambah Jenis Keluar' }}
        </h3>
      </div>
      
      <!-- Scrollable content area dengan padding untuk scrollbar -->
      <div class="flex-grow overflow-y-auto px-6 scrollbar-container">
        <div class="space-y-4">
          <!-- ID Jenis Keluar (non-editable) -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">ID Jenis Keluar</label>
            <input
              v-model="form.id_jeniskeluar"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
              disabled
            />
          </div>

          <!-- Jenis Keluar -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Jenis Keluar</label>
            <input
              v-model="form.jenis_keluar"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.jenis_keluar }"
              placeholder="Masukkan jenis keluar"
              @input="validateJenisKeluar"
            />
            <p v-if="errors.jenis_keluar" class="text-red-500 text-xs mt-1">{{ errors.jenis_keluar }}</p>
          </div>

          <!-- Fefo Dropdown -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Fefo</label>
            <div class="relative">
              <!-- Fefo Dropdown Header -->
              <div 
                class="flex items-center text-sm justify-between cursor-pointer border border-gray-300 rounded-md px-4 py-2"
                :class="{ 
                  'ring-2 ring-blue-500 border-blue-500': isFefoOpen,
                  'border-red-500': errors.fefo 
                }"
                @click="toggleFefoDropdown"
              >
                <span class="truncate" :class="{ 'text-gray-400': !selectedFefoName }">
                  {{ selectedFefoName || 'Pilih Status Fefo' }}
                </span>
                <Icon 
                  name="heroicons:chevron-down-20-solid"
                  class="w-5 h-5 text-gray-400 transition-transform duration-200"
                  :class="{ 'transform rotate-180': isFefoOpen }"
                />
              </div>
              <p v-if="errors.fefo" class="text-red-500 text-xs mt-1">{{ errors.fefo }}</p>

              <!-- Fefo List Container -->
              <div
                v-show="isFefoOpen"
                class="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg"
              >
                <div
                  v-for="option in fefoOptions"
                  :key="option.value"
                  class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-[13px]"
                  @mousedown="selectFefo(option)"
                >
                  {{ option.label }}
                </div>
              </div>
            </div>
          </div>
          
          <!-- Spasi tambahan di bawah untuk memastikan konten terakhir bisa di-scroll dengan penuh -->
          <div class="h-4"></div>
        </div>
      </div>

      <!-- Action Buttons - fixed at bottom -->
      <div class="px-6 py-4 border-t border-gray-200">
        <div class="flex justify-end space-x-3">
          <button 
            @click="handleCancel" 
            class="px-4 py-1 bg-gray-500 h-9 text-white text-[14px] rounded-md hover:bg-gray-600"
          >
            Batal
          </button>
          <button
            @click="handleSubmit"
            :disabled="isLoading"
            class="px-4 py-1 h-9 text-white text-[14px] rounded-md hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
            :class="isValid ? 'bg-blue-600' : 'bg-gray-400 cursor-not-allowed'"
          >
            <span v-if="!isLoading">{{ editData ? 'Perbarui' : 'Simpan' }}</span>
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
import { reactive, ref, computed, watch, onMounted } from 'vue';
import { useJenisKeluar } from '@/composables/useJenisKeluar';
import SuccessModal from '@/components/SuccessModal.vue';

const props = defineProps({
  editData: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close', 'saved']);

const { getNextJenisKeluarId, createJenisKeluar, updateJenisKeluar } = useJenisKeluar();

const isEditing = computed(() => props.editData !== null);
const isLoading = ref(false);
const showSuccessModal = ref(false);
const successMessage = ref('');

// Fefo dropdown
const isFefoOpen = ref(false);
const selectedFefoName = ref('');
const fefoOptions = [
  { value: 'aktif', label: 'Aktif' },
  { value: 'nonaktif', label: 'Nonaktif' }
];

const form = reactive({
  id_jeniskeluar: '',
  jenis_keluar: '',
  fefo: ''
});

const errors = reactive({
  jenis_keluar: '',
  fefo: ''
});

// Validation functions
const validateJenisKeluar = () => {
  if (!form.jenis_keluar) {
    errors.jenis_keluar = 'Jenis Keluar harus diisi';
    return false;
  }
  errors.jenis_keluar = '';
  return true;
};

const validateFefo = () => {
  if (!form.fefo) {
    errors.fefo = 'Status Fefo harus dipilih';
    return false;
  }
  errors.fefo = '';
  return true;
};

// Watch effects for validation
watch(() => form.jenis_keluar, () => { if (errors.jenis_keluar) validateJenisKeluar(); });
watch(() => form.fefo, () => { if (errors.fefo) validateFefo(); });

// Fefo selection functions
const toggleFefoDropdown = () => {
  isFefoOpen.value = !isFefoOpen.value;
};

const selectFefo = (option) => {
  form.fefo = option.value;
  selectedFefoName.value = option.label;
  isFefoOpen.value = false;
  validateFefo();
};

// Computed property to check if the form is valid
const isValid = computed(() => {
  return form.jenis_keluar && form.fefo && !errors.jenis_keluar && !errors.fefo;
});

// Submit handler
const handleSubmit = async () => {
  // Validate all fields
  const isJenisKeluarValid = validateJenisKeluar();
  const isFefoValid = validateFefo();
  
  if (!isValid.value) {
    return;
  }
  
  isLoading.value = true;
  
  try {
    if (isEditing.value) {
      // Update jenis keluar
      await updateJenisKeluar(form.id_jeniskeluar, {
        jenis_keluar: form.jenis_keluar,
        fefo: form.fefo
      });
      showSuccess('Jenis Keluar berhasil diperbarui');
    } else {
      // Create jenis keluar
      await createJenisKeluar(form);
      showSuccess('Jenis Keluar berhasil ditambahkan');
    }
    
    // Emit saved event sebelum menampilkan modal success
    emit('saved');
    
  } catch (error) {
    console.error("Error saving jenis keluar:", error);
    alert("Gagal menyimpan Jenis Keluar. Silakan coba lagi.");
    isLoading.value = false;
  }
};

// Success modal functions
const showSuccess = (message) => {
  successMessage.value = message;
  showSuccessModal.value = true;
};

const closeSuccessModal = () => {
  showSuccessModal.value = false;
  emit('close');
};

// Cancel handler
const handleCancel = () => {
  emit('close');
};

// Initialization
onMounted(async () => {
  if (isEditing.value) {
    // Populate form for editing
    form.id_jeniskeluar = props.editData.id_jeniskeluar;
    form.jenis_keluar = props.editData.jenis_keluar || '';
    form.fefo = props.editData.fefo || 'aktif';
    
    // Set fefo value and display name
    const fefoOption = fefoOptions.find(f => f.value === form.fefo);
    if (fefoOption) {
      selectedFefoName.value = fefoOption.label;
    }
  } else {
    try {
      const response = await getNextJenisKeluarId();
      form.id_jeniskeluar = response.next_jeniskeluar_id;
      // Set default fefo to aktif
      form.fefo = 'aktif';
      selectedFefoName.value = 'Aktif';
    } catch (error) {
      console.error('Gagal mendapatkan ID Jenis Keluar:', error);
      alert('Gagal mendapatkan ID Jenis Keluar');
    }
  }
});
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