<!-- Component AddProdukMasuk -->
<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
    <!-- Modal Container dengan max-height dan layout flex -->
    <div class="bg-white rounded-lg w-full max-w-md max-h-[90vh] flex flex-col">
      <!-- Header - fixed at top -->
      <div class="px-6 pt-6 pb-4">
        <h3 class="text-lg text-[#000080] font-semibold">
          {{ editData ? 'Edit Produk Masuk' : 'Tambah Produk Masuk' }}
        </h3>
      </div>
      
      <!-- Scrollable content area dengan padding untuk scrollbar -->
      <div class="flex-grow overflow-y-auto px-6 scrollbar-container">
        <div class="space-y-4">
          <!-- Dropdown Produk dengan Search -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Nama Produk</label>
            <div class="relative">
              <!-- Produk Dropdown Header -->
              <div 
                class="flex items-center text-sm justify-between cursor-pointer border border-gray-300 rounded-md px-4 py-2"
                :class="{ 
                  'ring-2 ring-blue-500 border-blue-500': isDropdownOpen,
                  'border-red-500': errors.produk_id && touchedFields.produk_id
                }"
                @click="toggleDropdown(); touchField('produk_id')"
              >
                <span class="truncate" :class="{ 'text-gray-400': !selectedProdukName }">
                  {{ selectedProdukName || 'Pilih Produk' }}
                </span>
                <Icon 
                  name="heroicons:chevron-down-20-solid"
                  class="w-5 h-5 text-gray-400 transition-transform duration-200"
                  :class="{ 'transform rotate-180': isDropdownOpen }"
                />
              </div>
              <div v-if="errors.produk_id && touchedFields.produk_id" class="text-red-500 text-xs mt-1">
                {{ errors.produk_id }}
              </div>

              <!-- Produk List Container -->
              <div
                v-show="isDropdownOpen"
                class="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg flex flex-col"
                style="max-height: 300px;"
              >
                <!-- Bagian Search -->
                <div class="px-2 py-1 border-b border-gray-200 flex-shrink-0">
                  <div class="flex items-center gap-2">
                    <button
                      v-show="!showSearchInput"
                      @click.stop="activateSearch"
                      class="text-gray-400 hover:text-gray-600 p-1 rounded-md"
                    >
                      <Icon name="heroicons:magnifying-glass-20-solid" class="w-4 h-4 align-middle" />
                    </button>
                    <input
                      v-show="showSearchInput"
                      ref="searchInput"
                      v-model="searchQuery"
                      type="text"
                      placeholder="Cari produk..."
                      class="flex-1 px-2 py-1 m-1 text-[13px] border-none bg-transparent focus:ring-0"
                      @blur="handleSearchBlur"
                    />
                  </div>
                </div>

                <!-- List Produk (scroll) -->
                <div class="overflow-y-auto flex-grow" style="max-height: 250px;">
                  <div
                    v-for="produk in filteredProdukList"
                    :key="produk.produk_id"
                    class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-[13px]"
                    @mousedown="selectProduk(produk)"
                  >
                    {{ produk.nama_produk }}
                  </div>
                  <div v-if="filteredProdukList.length === 0" class="px-4 py-2 text-sm text-gray-500">
                    {{ searchQuery ? 'Produk tidak ditemukan' : 'Tidak ada data produk' }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- ID Produk -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">ID Produk</label>
            <input 
              v-model="form.id_produk" 
              type="text" 
              class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
              disabled
            >
          </div>

          <!-- Satuan -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Satuan</label>
            <input 
              v-model="form.satuan" 
              type="text" 
              class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
              disabled
            >
          </div>

          <!-- Tanggal Expired -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Tanggal Expired</label>
            <div class="relative">
              <input 
                ref="dateInput"
                v-model="form.tanggal_expired" 
                type="date" 
                class="w-full p-2 border text-sm border-gray-300 rounded-md pr-q cursor-pointer"
                :class="{ 'border-red-500': errors.tanggal_expired && touchedFields.tanggal_expired }"
                @click="openDatePicker(); touchField('tanggal_expired')"
                @input="clearError('tanggal_expired')"
              >
              <div v-if="errors.tanggal_expired && touchedFields.tanggal_expired" class="text-red-500 text-xs mt-1">
                {{ errors.tanggal_expired }}
              </div>
            </div>
          </div>
          
          <!-- Jumlah Masuk -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Jumlah Masuk</label>
            <input 
              v-model.number="form.jumlah_masuk" 
              type="number" 
              min="0" 
              class="w-full p-2 border text-sm border-gray-300 rounded-md"
              :class="{ 'border-red-500': errors.jumlah_masuk && touchedFields.jumlah_masuk }"
              @input="clearError('jumlah_masuk')"
              @focus="touchField('jumlah_masuk')"
            >
            <div v-if="errors.jumlah_masuk && touchedFields.jumlah_masuk" class="text-red-500 text-xs mt-1">
              {{ errors.jumlah_masuk }}
            </div>
          </div>
          
          <!-- Harga Beli -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Harga Beli</label>
            <div class="relative">
              <input 
                v-model="displayHargaBeli"
                type="text" 
                class="w-full p-2 pl-8 border text-sm border-gray-300 rounded-md"
                :class="{ 'border-red-500': errors.harga_beli && touchedFields.harga_beli }"
                @input="handleHargaInput"
                @focus="touchField('harga_beli')"
                placeholder="0"
              >
              <span class="absolute left-3 top-1/2 -translate-y-1/2 text-sm pointer-events-none">
                Rp
              </span>
            </div>
            <div v-if="errors.harga_beli && touchedFields.harga_beli" class="text-red-500 text-xs mt-1">
              {{ errors.harga_beli }}
            </div>
          </div>

          <!-- Subtotal -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Subtotal</label>
            <input 
              :value="'Rp ' + subTotal.toLocaleString('id-ID')"
              type="text" 
              class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
              disabled
            >
          </div>
          
          <!-- Spasi tambahan di bawah untuk memastikan konten terakhir bisa di-scroll dengan penuh -->
          <div class="h-4"></div>
        </div>
      </div>

      <!-- Action Buttons - fixed at bottom -->
      <div class="px-6 py-4 border-t border-gray-200">
        <div class="flex justify-end space-x-3">
          <button @click="close" class="px-4 py-1 bg-gray-500 h-9 text-white text-[14px] rounded-md hover:bg-gray-600">
            Batal
          </button>
          <button 
            @click="save" 
            class="px-4 py-1 h-9 text-white text-[14px] rounded-md"
            :class="formIsValid ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-400'"
          >
            {{ editData ? 'Perbarui' : 'Tambah' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue';

const props = defineProps({
  produkList: Array,
  editData: Object
});

const emit = defineEmits(['close', 'save']);

// Refs
const searchQuery = ref('');
const isDropdownOpen = ref(false);
const showSearchInput = ref(false);
const searchInput = ref(null);
const selectedProdukName = ref('');
const dateInput = ref(null);

// Form State
const form = ref({
  produk_id: '',
  id_produk: '',
  nama_produk: '',
  satuan: '',
  tanggal_expired: '',
  jumlah_masuk: 0,
  harga_beli: 0,
  sub_total: 0
});

// Validation State
const errors = ref({
  produk_id: '',
  tanggal_expired: '',
  jumlah_masuk: '',
  harga_beli: ''
});

const touchedFields = ref({
  produk_id: false,
  tanggal_expired: false,
  jumlah_masuk: false,
  harga_beli: false
});

const displayHargaBeli = ref('');

// Computed Properties
const filteredProdukList = computed(() => {
  if (!searchQuery.value) return props.produkList;
  
  const query = searchQuery.value.toLowerCase();
  return props.produkList.filter(produk => 
    produk.nama_produk.toLowerCase().includes(query)
  );
});

const subTotal = computed(() => {
  return form.value.harga_beli * form.value.jumlah_masuk;
});

const formIsValid = computed(() => {
  return !!(
    form.value.produk_id && 
    form.value.tanggal_expired && 
    form.value.jumlah_masuk > 0 && 
    form.value.harga_beli > 0
  );
});

// Methods
const toggleDropdown = async () => {
  isDropdownOpen.value = !isDropdownOpen.value;
  if (isDropdownOpen.value) {
    searchQuery.value = '';
    showSearchInput.value = false;
  }
};

const activateSearch = async () => {
  showSearchInput.value = true;
  await nextTick();
  searchInput.value.focus();
};

const handleSearchBlur = () => {
  if (searchQuery.value.trim() === '') {
    showSearchInput.value = false;
  }
};

const selectProduk = (produk) => {
  form.value.produk_id = produk.produk_id;
  selectedProdukName.value = produk.nama_produk;
  searchQuery.value = '';
  showSearchInput.value = false;
  updateProductInfo();
  isDropdownOpen.value = false;
  clearError('produk_id');
};

const updateProductInfo = () => {
  const selectedProduct = props.produkList.find(p => p.produk_id === form.value.produk_id);
  if (selectedProduct) {
    form.value.id_produk = selectedProduct.produk_id;
    form.value.nama_produk = selectedProduct.nama_produk;
    form.value.satuan = selectedProduct.nama_satuan;
  } else {
    form.value.id_produk = '';
    form.value.nama_produk = '';
    form.value.satuan = '';
  }
};

const handleHargaInput = (event) => {
  const cleanedValue = event.target.value.replace(/\D/g, '');
  form.value.harga_beli = parseInt(cleanedValue) || 0;
  displayHargaBeli.value = cleanedValue;
  clearError('harga_beli');
};

const openDatePicker = () => {
  dateInput.value.showPicker();
};

const close = () => {
  emit('close');
};

const touchField = (field) => {
  touchedFields.value[field] = true;
};

const clearError = (field) => {
  errors.value[field] = '';
};

const validateForm = () => {
  // Reset errors
  errors.value = {
    produk_id: '',
    tanggal_expired: '',
    jumlah_masuk: '',
    harga_beli: ''
  };
  
  // Set all fields as touched
  touchedFields.value = {
    produk_id: true,
    tanggal_expired: true,
    jumlah_masuk: true,
    harga_beli: true
  };
  
  let isValid = true;
  
  // Validasi nama produk
  if (!form.value.produk_id) {
    errors.value.produk_id = 'Nama produk harus dipilih';
    isValid = false;
  }
  
  // Validasi tanggal expired
  if (!form.value.tanggal_expired) {
    errors.value.tanggal_expired = 'Tanggal expired harus diisi';
    isValid = false;
  }
  
  // Validasi jumlah masuk
  if (!form.value.jumlah_masuk || form.value.jumlah_masuk <= 0) {
    errors.value.jumlah_masuk = 'Jumlah masuk harus lebih dari 0';
    isValid = false;
  }
  
  // Validasi harga beli
  if (!form.value.harga_beli || form.value.harga_beli <= 0) {
    errors.value.harga_beli = 'Harga beli harus lebih dari 0';
    isValid = false;
  }
  
  return isValid;
};

const save = () => {
  if (!validateForm()) {
    return;
  }
  
  const data = {
    ...form.value,
    sub_total: subTotal.value
  };
  emit('save', data);
  close();
};

const handleClickOutside = (event) => {
  const dropdown = event.target.closest('.relative');
  if (!dropdown && isDropdownOpen.value) {
    isDropdownOpen.value = false;
  }
};

// Lifecycle Hooks
onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  if (props.editData) {
    form.value = { ...props.editData };
    displayHargaBeli.value = props.editData.harga_beli.toString();
    const selectedProduk = props.produkList.find(p => p.produk_id === form.value.produk_id);
    if (selectedProduk) {
      selectedProdukName.value = selectedProduk.nama_produk;
    }
  }
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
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