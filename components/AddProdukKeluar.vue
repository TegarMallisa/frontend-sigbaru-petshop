<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
    <!-- Modal Container dengan max-height dan layout flex -->
    <div class="bg-white rounded-lg w-full max-w-md max-h-[90vh] flex flex-col">
      <!-- Header - fixed at top -->
      <div class="px-6 pt-6 pb-4">
        <h3 class="text-lg text-[#000080] font-semibold">
          {{ editData ? 'Edit Produk Keluar' : 'Tambah Produk Keluar' }}
        </h3>
      </div>
      
      <!-- Scrollable content area dengan padding untuk scrollbar -->
      <div class="flex-grow overflow-y-auto px-6 scrollbar-container">
        <div class="space-y-4">
          <!-- Dropdown Produk dengan Search -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Nama Produk</label>
            <div class="relative">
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

              <div
                v-show="isDropdownOpen"
                class="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg flex flex-col"
                style="max-height: 300px;"
              >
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

          <!-- Sisa Stok -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Sisa Stok</label>
            <input
              v-model="availableStock"
              type="number"
              class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
              disabled
            >
          </div>

          <!-- Jumlah Keluar -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Jumlah Keluar</label>
            <input 
              v-model.number="form.jumlah_keluar" 
              type="number" 
              min="0" 
              class="w-full p-2 border text-sm border-gray-300 rounded-md"
              :class="{ 'border-red-500': errors.jumlah_keluar && touchedFields.jumlah_keluar }"
              @input="clearError('jumlah_keluar')"
              @focus="touchField('jumlah_keluar')"
            >
            <div v-if="errors.jumlah_keluar && touchedFields.jumlah_keluar" class="text-red-500 text-xs mt-1">
              {{ errors.jumlah_keluar }}
            </div>
          </div>

          <!-- Exp ID untuk FEFO nonaktif -->
          <div v-if="fefo === 'nonaktif'">
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Exp ID</label>
            <div class="relative">
              <div 
                class="flex items-center text-sm justify-between cursor-pointer border border-gray-300 rounded-md px-4 py-2"
                :class="{ 
                  'ring-2 ring-blue-500 border-blue-500': isExpDropdownOpen,
                  'border-red-500': errors.exp_id && touchedFields.exp_id
                }"
                @click="handleExpDropdownClick(); touchField('exp_id')"
              >
                <span class="truncate" :class="{ 'text-gray-400': !selectedExpId }">
                  {{ selectedExpId || 'Pilih Exp ID' }}
                </span>
                <Icon 
                  name="heroicons:chevron-down-20-solid"
                  class="w-5 h-5 text-gray-400 transition-transform duration-200"
                  :class="{ 'transform rotate-180': isExpDropdownOpen }"
                />
              </div>
              <div v-if="errors.exp_id && touchedFields.exp_id" class="text-red-500 text-xs mt-1">
                {{ errors.exp_id }}
              </div>

              <div
                v-show="isExpDropdownOpen"
                class="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg"
              >
                <div class="px-2 py-1 border-b border-gray-200">
                  <div class="flex items-center gap-2">
                    <button
                      v-show="!showExpSearchInput"
                      @click.stop="activateExpSearch"
                      class="text-gray-400 hover:text-gray-600 p-1 rounded-md"
                    >
                      <Icon name="heroicons:magnifying-glass-20-solid" class="w-4 h-4 align-middle" />
                    </button>
                    <input
                      v-show="showExpSearchInput"
                      ref="expSearchInput"
                      v-model="expSearchQuery"
                      type="text"
                      placeholder="Cari Exp ID..."
                      class="flex-1 px-2 py-1 m-1 text-[13px] border-none bg-transparent focus:ring-0"
                      @blur="handleExpSearchBlur"
                    />
                  </div>
                </div>

                <div class="max-h-48 overflow-y-auto">
                  <div
                    v-for="option in filteredExpOptions"
                    :key="option.exp_id"
                    class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-[13px]"
                    @mousedown="selectExp(option)"
                  >
                    {{ option.exp_id }} - (Stok: {{ option.jumlah }})
                  </div>
                  <div v-if="filteredExpOptions.length === 0" class="px-4 py-2 text-sm text-gray-500">
                    {{ expSearchQuery ? 'Exp ID tidak ditemukan' : 'Tidak ada data Exp ID' }}
                  </div>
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
import { ref, computed, onMounted, onBeforeUnmount, nextTick, watch } from 'vue';
import { useTransaksiKeluar } from '@/composables/useTransaksiKeluar';

const props = defineProps({
  produkList: Array,
  editData: Object,
  fefo: { type: String, default: 'aktif' }
});

const emit = defineEmits(['close', 'save']);

// Refs for dropdowns
const searchQuery = ref('');
const isDropdownOpen = ref(false);
const showSearchInput = ref(false);
const searchInput = ref(null);
const selectedProdukName = ref('');

// Refs for exp dropdown
const isExpDropdownOpen = ref(false);
const showExpSearchInput = ref(false);
const expSearchInput = ref(null);
const expSearchQuery = ref('');
const selectedExpId = ref('');
const expOptions = ref([]);

// Form state
const form = ref({
  produk_id: '',
  id_produk: '',
  nama_produk: '',
  satuan: '',
  jumlah_keluar: 0,
  exp_id: ''
});

// Validation state
const errors = ref({
  produk_id: '',
  jumlah_keluar: '',
  exp_id: ''
});

const touchedFields = ref({
  produk_id: false,
  jumlah_keluar: false,
  exp_id: false
});

const availableStock = ref(0);

// Composables
const { getTotalStok, getStokDetail } = useTransaksiKeluar();

// Computed properties
const filteredProdukList = computed(() => {
  if (!searchQuery.value) return props.produkList;
  const query = searchQuery.value.toLowerCase();
  return props.produkList.filter(produk => 
    produk.nama_produk.toLowerCase().includes(query)
  );
});

const filteredExpOptions = computed(() => {
  if (!expSearchQuery.value) return expOptions.value;
  const query = expSearchQuery.value.toLowerCase();
  return expOptions.value.filter(option => 
    option.exp_id.toLowerCase().includes(query)
  );
});

const formIsValid = computed(() => {
  const baseValidation = !!(
    form.value.produk_id && 
    form.value.jumlah_keluar > 0 &&
    form.value.jumlah_keluar <= availableStock.value
  );
  
  if (props.fefo === 'nonaktif') {
    return baseValidation && !!form.value.exp_id;
  }
  
  return baseValidation;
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

const selectProduk = async (produk) => {
  form.value.produk_id = produk.produk_id;
  form.value.id_produk = produk.produk_id;
  form.value.nama_produk = produk.nama_produk;
  form.value.satuan = produk.nama_satuan;
  selectedProdukName.value = produk.nama_produk;
  
  searchQuery.value = '';
  showSearchInput.value = false;
  isDropdownOpen.value = false;
  clearError('produk_id');
  
  // Reset exp_id when product changes
  form.value.exp_id = '';
  selectedExpId.value = '';
  errors.value.exp_id = '';

  try {
    availableStock.value = Number(await getTotalStok(produk.produk_id));
    
    if (props.fefo === 'nonaktif') {
      const result = await getStokDetail(produk.produk_id);
      expOptions.value = result;
    }
  } catch (err) {
    console.error('Error fetching product details:', err);
  }
};

// Exp ID dropdown methods
const handleExpDropdownClick = () => {
  if (!form.value.produk_id) {
    errors.value.exp_id = 'Pilih produk terlebih dahulu';
    return;
  }
  isExpDropdownOpen.value = !isExpDropdownOpen.value;
  if (isExpDropdownOpen.value) {
    expSearchQuery.value = '';
    showExpSearchInput.value = false;
  }
};

const activateExpSearch = async () => {
  showExpSearchInput.value = true;
  await nextTick();
  expSearchInput.value.focus();
};

const handleExpSearchBlur = () => {
  if (expSearchQuery.value.trim() === '') {
    showExpSearchInput.value = false;
  }
};

const selectExp = (option) => {
  selectedExpId.value = option.exp_id;
  form.value.exp_id = option.exp_id;
  expSearchQuery.value = '';
  showExpSearchInput.value = false;
  isExpDropdownOpen.value = false;
  clearError('exp_id');
};

const touchField = (field) => {
  touchedFields.value[field] = true;
};

const clearError = (field) => {
  errors.value[field] = '';
};

const validateForm = () => {
  errors.value = {
    produk_id: '',
    jumlah_keluar: '',
    exp_id: ''
  };
  
  touchedFields.value = {
    produk_id: true,
    jumlah_keluar: true,
    exp_id: true
  };
  
  let isValid = true;
  
  if (!form.value.produk_id) {
    errors.value.produk_id = 'Nama produk harus dipilih';
    isValid = false;
  }
  
  if (!form.value.jumlah_keluar || form.value.jumlah_keluar <= 0) {
    errors.value.jumlah_keluar = 'Jumlah keluar harus lebih dari 0';
    isValid = false;
  } else if (form.value.jumlah_keluar > availableStock.value) {
    errors.value.jumlah_keluar = 'Jumlah keluar melebihi stok yang tersedia';
    isValid = false;
  }
  
  if (props.fefo === 'nonaktif' && !form.value.exp_id) {
    errors.value.exp_id = 'Exp ID harus dipilih';
    isValid = false;
  }
  
  return isValid;
};

const close = () => {
  emit('close');
};

const save = () => {
  if (!validateForm()) {
    return;
  }
  
  emit('save', { ...form.value });
  close();
};

const handleClickOutside = (event) => {
  const dropdown = event.target.closest('.relative');
  if (!dropdown) {
    if (isDropdownOpen.value) isDropdownOpen.value = false;
    if (isExpDropdownOpen.value) isExpDropdownOpen.value = false;
  }
};

// Lifecycle hooks
onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  
  if (props.editData) {
    form.value = { ...props.editData };
    selectedProdukName.value = props.editData.nama_produk;
    if (props.editData.exp_id) {
      selectedExpId.value = props.editData.exp_id;
    }
    
    if (form.value.produk_id) {
      getTotalStok(form.value.produk_id)
        .then(stock => {
          availableStock.value = Number(stock);
        })
        .catch(err => console.error(err));
      
      if (props.fefo === 'nonaktif') {
        getStokDetail(form.value.produk_id)
          .then(result => {
            expOptions.value = result;
          })
          .catch(err => console.error(err));
      }
    }
  }
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
});

// Watchers
watch([() => form.value.jumlah_keluar, () => availableStock.value], 
  ([newJumlah, newStock]) => {
    if (newJumlah > newStock) {
      errors.value.jumlah_keluar = 'Jumlah keluar melebihi stok yang tersedia';
    } else {
      clearError('jumlah_keluar');
    }
  }
);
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