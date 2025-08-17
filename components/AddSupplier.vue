<!-- Component AddSupplier -->
<template>
  <!-- Modal Overlay -->
  <div v-if="!showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
    <!-- Modal Container -->
    <div class="bg-white rounded-lg p-6 w-full max-w-md">
      <h3 class="text-lg text-[#000080] font-semibold mb-5">
        {{ editMode ? 'Edit Supplier' : 'Tambah Supplier' }}
      </h3>
      
      <div class="space-y-4">
        <!-- ID Supplier (non-editable) -->
        <div>
          <label class="block text-[13px] font-semibold text-gray-700 mb-1">ID Supplier</label>
          <input
            v-model="form.supplier_id"
            type="text"
            class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
            disabled
          />
        </div>

        <!-- Nama Supplier -->
        <div>
          <label class="block text-[13px] font-semibold text-gray-700 mb-1">Nama Supplier</label>
          <input
            v-model="form.nama_supplier"
            type="text"
            class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            :class="{ 'border-red-500': errors.nama_supplier }"
            placeholder="Masukkan nama supplier"
            @input="clearError('nama_supplier')"
          />
          <p v-if="errors.nama_supplier" class="text-red-500 text-xs mt-1">{{ errors.nama_supplier }}</p>
        </div>

        <!-- Alamat Supplier -->
        <div>
          <label class="block text-[13px] font-semibold text-gray-700 mb-1">Alamat Supplier</label>
          <textarea
            v-model="form.alamat_supplier"
            class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            :class="{ 'border-red-500': errors.alamat_supplier }"
            placeholder="Masukkan alamat supplier"
            @input="clearError('alamat_supplier')"
          ></textarea>
          <p v-if="errors.alamat_supplier" class="text-red-500 text-xs mt-1">{{ errors.alamat_supplier }}</p>
        </div>

        <!-- Telepon Supplier -->
        <div>
          <label class="block text-[13px] font-semibold text-gray-700 mb-1">Telepon Supplier</label>
          <input
            v-model="form.telepon_supplier"
            type="text"
            pattern="\d*"
            class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            :class="{ 'border-red-500': errors.telepon_supplier }"
            placeholder="Masukkan telepon supplier"
            @input="validateNumericInput('telepon_supplier')"
          />
          <p v-if="errors.telepon_supplier" class="text-red-500 text-xs mt-1">{{ errors.telepon_supplier }}</p>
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
import { useSupplier } from '@/composables/useSupplier';
import SuccessModal from '@/components/SuccessModal.vue';

const props = defineProps({
  editData: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close', 'saved']);

const { getNextSupplierId, createSupplier, updateSupplier } = useSupplier();

// State utama
const editMode = ref(false);
const form = ref({
  supplier_id: '',
  nama_supplier: '',
  alamat_supplier: '',
  telepon_supplier: '',
  status: 'Aktif'
});
const isLoading = ref(false);

// Success modal state
const showSuccessModal = ref(false);
const successMessage = ref('');

// Validasi errors
const errors = ref({
  nama_supplier: '',
  alamat_supplier: '',
  telepon_supplier: ''
});

// Computed untuk memeriksa form sudah terisi
const isFormFilled = computed(() => {
  return form.value.nama_supplier.trim() !== '' && 
         form.value.alamat_supplier.trim() !== '' && 
         form.value.telepon_supplier.trim() !== '';
});

// Validate numeric input for telephone
const validateNumericInput = (field) => {
  // Remove non-numeric characters
  form.value[field] = form.value[field].replace(/\D/g, '');
  clearError(field);
};

// Watch untuk menghapus error saat input berubah
watch(() => form.value.nama_supplier, (val) => {
  if (val && val.trim() !== '') {
    errors.value.nama_supplier = '';
  }
});

watch(() => form.value.alamat_supplier, (val) => {
  if (val && val.trim() !== '') {
    errors.value.alamat_supplier = '';
  }
});

watch(() => form.value.telepon_supplier, (val) => {
  if (val && val.trim() !== '') {
    errors.value.telepon_supplier = '';
  }
});

onMounted(async () => {
  // Mode edit or tambah?
  if (props.editData) {
    editMode.value = true;
    
    // Setup form data
    form.value = { 
      ...props.editData,
      status: props.editData.status || 'Aktif'
    };
  } else {
    editMode.value = false;
    // Dapatkan next supplier ID
    try {
      const { next_supplier_id } = await getNextSupplierId();
      form.value.supplier_id = next_supplier_id;
    } catch (error) {
      console.error("Error mendapatkan ID supplier:", error);
    }
  }
});

const handleSubmit = async () => {
  let isValid = true;
  
  // Reset errors
  errors.value = {
    nama_supplier: '',
    alamat_supplier: '',
    telepon_supplier: ''
  };

  // Validate nama supplier
  if (!form.value.nama_supplier || form.value.nama_supplier.trim() === '') {
    errors.value.nama_supplier = 'Nama supplier wajib diisi';
    isValid = false;
  }

  // Validate alamat supplier
  if (!form.value.alamat_supplier || form.value.alamat_supplier.trim() === '') {
    errors.value.alamat_supplier = 'Alamat supplier wajib diisi';
    isValid = false;
  }

  // Validate telepon supplier
  if (!form.value.telepon_supplier || form.value.telepon_supplier.trim() === '') {
    errors.value.telepon_supplier = 'Telepon supplier wajib diisi';
    isValid = false;
  }

  // If not valid, stop further processing but keep button clickable
  if (!isValid) return;
  
  isLoading.value = true;

  try {
    if (!editMode.value) {
      // CREATE
      await createSupplier(form.value);
      showSuccess('Berhasil Simpan Supplier');
    } else {
      // UPDATE
      await updateSupplier(form.value.supplier_id, {
        nama_supplier: form.value.nama_supplier,
        alamat_supplier: form.value.alamat_supplier,
        telepon_supplier: form.value.telepon_supplier
      });
      showSuccess('Berhasil Perbarui Supplier');
    }
    
    // Emit saved event sebelum menampilkan modal success
    // agar parent component bisa melakukan refresh data terlebih dahulu
    emit('saved');
    
  } catch (error) {
    console.error('Error saving supplier:', error);
    alert('Gagal menyimpan supplier. Silakan coba lagi.');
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
  emit('close');  // Tutup modal form setelah success modal ditutup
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