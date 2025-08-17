<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[245px] sm:h-[240px] flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-8 pt-[85px] sm:pt-0">
      <!-- Title dan Breadcrumb - Untuk tampilan desktop -->
      <div class="hidden sm:flex items-center space-x-3 mt-1">
        <Icon name="mingcute:inventory-fill" class="text-white h-6 w-6" />
        <div class="flex items-center space-x-4">
          <span class="text-white text-lg font-semibold">Stock Opname</span>
          <div class="h-[23px] border-l border-white ml-4"></div>
          <Breadcrumb
            :pathMenu="'/Stockopname'"
            :menu="'Stock Opname'"
            :pathSubMenu="'/Stockopname/add-stockopname'"
            :subMenu="'Tambah Stock Opname'"
          />
        </div>
      </div>
      
      <!-- Mobile version (rearranged elements) -->
      <div class="flex flex-col sm:hidden w-full -mt-3">
        <!-- Breadcrumb di atas pada mobile -->
        <div class="flex items-center mb-5">
          <Breadcrumb
            :pathMenu="'/Stockopname'"
            :menu="'Stock Opname'"
            :pathSubMenu="'/Stockopname/add-stockopname'"
            :subMenu="'Tambah Stock Opname'"
          />
        </div>
        <!-- Title pada baris yang sama untuk mobile -->
        <div class="flex items-center space-x-2">
          <Icon name="mingcute:inventory-fill" class="text-white h-5 w-5 flex-shrink-0" />
          <span class="text-white text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Stock Opname</span>
        </div>
      </div>
    </div>

    <!-- Container Form -->
    <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 -mt-[73px] mx-4 sm:mx-8 rounded-md">
      <div class="mb-3 sm:mb-4">
        <h2 class="text-base sm:text-lg font-semibold text-[#000080]">{{ isEditMode ? 'Edit Stock Opname' : 'Tambah Stock Opname' }}</h2>
      </div>
      <!-- Garis separator yang memenuhi lebar full -->
      <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
        <div>
          <label class="block text-xs sm:text-[13px] font-semibold text-gray-700">ID Opname</label>
          <input 
            v-model="form.opname_id" 
            type="text" 
            class="mt-1 w-full p-2 border text-xs sm:text-sm border-gray-300 rounded-md disabled:bg-gray-100" 
            disabled
          >
        </div>
        <div>
          <label class="block text-xs sm:text-[13px] font-semibold text-gray-700">Tanggal Opname</label>
          <div class="relative">
            <input 
              v-model="form.tanggal_opname" 
              type="date" 
              :max="today" 
              class="mt-1 w-full p-2 border text-xs sm:text-sm border-gray-300 rounded-md"
              :class="{ 'border-red-500': errors.tanggal_opname && showErrors }"
              @input="clearError('tanggal_opname')"
            >
            <div class="absolute top-0 bottom-0 right-0 flex items-center pointer-events-none pr-3">
              <Icon name="heroicons:calendar" class="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
            </div>
          </div>
          <p v-if="errors.tanggal_opname && showErrors" class="text-red-500 text-xs mt-1">{{ errors.tanggal_opname }}</p>
        </div>
        <div>
          <label class="block text-xs sm:text-[13px] font-semibold text-gray-700">Karyawan</label>
          <div class="relative">
            <div 
              class="mt-1 flex items-center text-xs sm:text-sm justify-between cursor-pointer border border-gray-300 rounded-md w-full shadow-sm py-2 px-3"
              :class="{ 
                'ring-2 ring-blue-500 border-blue-500': isKaryawanOpen,
                'border-red-500': errors.karyawan_id && showErrors 
              }"
              @click="toggleKaryawanDropdown"
            >
              <span class="truncate" :class="{ 'text-gray-400': !form.karyawan_id }">
                {{ selectedKaryawanName || 'Pilih Karyawan' }}
              </span>
              <Icon 
                name="heroicons:chevron-down-20-solid"
                class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 transition-transform duration-200"
                :class="{ 'transform rotate-180': isKaryawanOpen }"
              />
            </div>

            <!-- Karyawan dropdown -->
            <div
              v-show="isKaryawanOpen"
              class="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg flex flex-col"
              style="max-height: 150px;"
            >
              <!-- Search box -->
              <div class="px-2 py-1 border-b border-gray-200 flex-shrink-0">
                <div class="flex items-center gap-2">
                  <button
                    v-show="!showKaryawanSearch"
                    @click.stop="activateKaryawanSearch"
                    class="text-gray-400 hover:text-gray-600 p-1 rounded-md"
                  >
                    <Icon name="heroicons:magnifying-glass-20-solid" class="w-3 h-3 sm:w-4 sm:h-4 align-middle" />
                  </button>
                  <input
                    v-show="showKaryawanSearch"
                    ref="karyawanSearchInput"
                    v-model="karyawanSearchQuery"
                    type="text"
                    placeholder="Cari karyawan..."
                    class="flex-1 px-2 py-1 m-1 text-xs sm:text-[13px] border-none bg-transparent focus:ring-0"
                    @blur="handleKaryawanSearchBlur"
                  />
                </div>
              </div>
              
              <!-- Karyawan list -->
              <div class="overflow-y-auto flex-grow" style="max-height: 250px;">
                <div
                  v-for="karyawan in filteredKaryawanList"
                  :key="karyawan.karyawan_id"
                  class="px-3 sm:px-4 py-2 hover:bg-blue-50 cursor-pointer text-xs sm:text-[13px]"
                  @mousedown="selectKaryawan(karyawan)"
                >
                  {{ karyawan.nama_karyawan }}
                </div>
                <div v-if="filteredKaryawanList.length === 0" class="px-3 sm:px-4 py-2 text-xs sm:text-sm text-gray-500">
                  {{ karyawanSearchQuery ? 'Karyawan tidak ditemukan' : 'Tidak ada data karyawan' }}
                </div>
              </div>
            </div>
          </div>
          <p v-if="errors.karyawan_id && showErrors" class="text-red-500 text-xs mt-1">{{ errors.karyawan_id }}</p>
        </div>
        <div>
          <label class="block text-xs sm:text-[13px] font-semibold text-gray-700">Produk</label>
          <div class="relative">
            <div 
              class="mt-1 flex items-center text-xs sm:text-sm justify-between cursor-pointer border border-gray-300 rounded-md w-full shadow-sm py-2 px-3"
              :class="{ 
                'ring-2 ring-blue-500 border-blue-500': isProdukOpen,
                'border-red-500': errors.produk_id && showErrors 
              }"
              @click="toggleProdukDropdown"
            >
              <span class="truncate" :class="{ 'text-gray-400': !form.produk_id }">
                {{ selectedProdukName || 'Pilih Produk' }}
              </span>
              <Icon 
                name="heroicons:chevron-down-20-solid"
                class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 transition-transform duration-200"
                :class="{ 'transform rotate-180': isProdukOpen }"
              />
            </div>

            <!-- Produk dropdown -->
            <div
              v-show="isProdukOpen"
              class="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg flex flex-col"
              style="max-height: 150px;"
            >
              <!-- Search box -->
              <div class="px-2 py-1 border-b border-gray-200 flex-shrink-0">
                <div class="flex items-center gap-2">
                  <button
                    v-show="!showProdukSearch"
                    @click.stop="activateProdukSearch"
                    class="text-gray-400 hover:text-gray-600 p-1 rounded-md"
                  >
                    <Icon name="heroicons:magnifying-glass-20-solid" class="w-3 h-3 sm:w-4 sm:h-4 align-middle" />
                  </button>
                  <input
                    v-show="showProdukSearch"
                    ref="produkSearchInput"
                    v-model="produkSearchQuery"
                    type="text"
                    placeholder="Cari produk..."
                    class="flex-1 px-2 py-1 m-1 text-xs sm:text-[13px] border-none bg-transparent focus:ring-0"
                    @blur="handleProdukSearchBlur"
                  />
                </div>
              </div>
              
              <!-- Produk list -->
              <div class="overflow-y-auto flex-grow" style="max-height: 250px;">
                <div
                  v-for="produk in filteredProdukList"
                  :key="produk.produk_id"
                  class="px-3 sm:px-4 py-2 hover:bg-blue-50 cursor-pointer text-xs sm:text-[13px]"
                  @mousedown="selectProduk(produk)"
                >
                  {{ produk.nama_produk }}
                </div>
                <div v-if="filteredProdukList.length === 0" class="px-3 sm:px-4 py-2 text-xs sm:text-sm text-gray-500">
                  {{ produkSearchQuery ? 'Produk tidak ditemukan' : 'Tidak ada data produk' }}
                </div>
              </div>
            </div>
          </div>
          <p v-if="errors.produk_id && showErrors" class="text-red-500 text-xs mt-1">{{ errors.produk_id }}</p>
        </div>
        
        <!-- Stok Sistem, Stok Fisik, dan Selisih dalam satu baris -->
        <div class="col-span-1 sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <div>
            <label class="block text-xs sm:text-[13px] font-semibold text-gray-700">Stok Sistem</label>
            <input 
              v-model="form.stok_sistem" 
              type="number" 
              class="mt-1 w-full p-2 border text-xs sm:text-sm border-gray-300 rounded-md disabled:bg-gray-100" 
              disabled
            >
          </div>
          <div>
            <label class="block text-xs sm:text-[13px] font-semibold text-gray-700">Stok Fisik</label>
            <input 
              v-model.number="form.stok_fisik" 
              type="number" 
              class="mt-1 w-full p-2 border text-xs sm:text-sm border-gray-300 rounded-md"
              :class="{ 'border-red-500': errors.stok_fisik && showErrors }"
              @input="handleStokFisikChange"
            >
            <p v-if="errors.stok_fisik && showErrors" class="text-red-500 text-xs mt-1">{{ errors.stok_fisik }}</p>
          </div>
          <div>
            <label class="block text-xs sm:text-[13px] font-semibold text-gray-700">Selisih</label>
            <input 
              v-model="form.selisih" 
              type="number" 
              class="mt-1 w-full p-2 border text-xs sm:text-sm border-gray-300 rounded-md disabled:bg-gray-100" 
              disabled
            >
          </div>
        </div>
        
        <div class="col-span-1 sm:col-span-2">
          <label class="block text-xs sm:text-[13px] font-semibold text-gray-700">Keterangan</label>
          <textarea 
            v-model="form.keterangan" 
            class="mt-1 w-full p-2 border text-xs sm:text-sm border-gray-300 rounded-md" 
            rows="3" 
            placeholder="Masukkan keterangan (opsional)"
          ></textarea>
        </div>
      </div>
      
      <div class="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-4 mt-4 sm:mt-6">
        <button 
          @click="cancel" 
          class="px-4 sm:px-5 py-2 border border-gray-300 text-xs sm:text-sm rounded-md hover:bg-gray-50 w-full sm:w-auto"
        >
          Batal
        </button>
        <button 
          @click="submitOpname" 
          class="px-4 sm:px-5 py-2 bg-green-500 text-white text-xs sm:text-sm rounded-md hover:bg-green-600 transition-all w-full sm:w-auto"
          :class="{ 'opacity-50 cursor-not-allowed': !isFormValid }"
        >
          Simpan
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue';
import { useStockOpname } from '@/composables/useStockOpname';
import { useTransaksiKeluar } from '@/composables/useTransaksiKeluar';
import { useRouter, useRoute } from 'vue-router';

definePageMeta({
  middleware: 'auth' // Menambahkan middleware auth di halaman ini
});

const router = useRouter();
const route = useRoute();

const { getNextIdOpname, createStockOpname, updateStockOpname, getDetailStockOpname } = useStockOpname();
const { getKaryawan, getProduk, getTotalStok } = useTransaksiKeluar();

// Data dropdown
const karyawanList = ref([]);
const produkList = ref([]);

// Form stock opname
const form = ref({
  opname_id: '',
  tanggal_opname: '',
  karyawan_id: '',
  produk_id: '',
  stok_sistem: 0,
  stok_fisik: 0,
  selisih: 0,
  keterangan: ''
});

// Mode edit
const isEditMode = ref(false);

// Validasi errors
const errors = ref({
  tanggal_opname: '',
  karyawan_id: '',
  produk_id: '',
  stok_fisik: ''
});

const showErrors = ref(false);

// Variabel tanggal maksimum (hari ini)
const today = ref('');
onMounted(() => {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  today.value = `${yyyy}-${mm}-${dd}`;
  form.value.tanggal_opname = today.value; // Set default tanggal hari ini
});

// Karyawan dropdown state dan methods
const isKaryawanOpen = ref(false);
const showKaryawanSearch = ref(false);
const karyawanSearchQuery = ref('');
const karyawanSearchInput = ref(null);
const selectedKaryawanName = computed(() => {
  const selected = karyawanList.value.find(k => k.karyawan_id === form.value.karyawan_id);
  return selected ? selected.nama_karyawan : '';
});

// Produk dropdown state dan methods
const isProdukOpen = ref(false);
const showProdukSearch = ref(false);
const produkSearchQuery = ref('');
const produkSearchInput = ref(null);
const selectedProdukName = computed(() => {
  const selected = produkList.value.find(p => p.produk_id === form.value.produk_id);
  return selected ? selected.nama_produk : '';
});

// Filtered lists
const filteredKaryawanList = computed(() => {
  if (!karyawanSearchQuery.value) return karyawanList.value;
  const query = karyawanSearchQuery.value.toLowerCase();
  return karyawanList.value.filter(k => k.nama_karyawan.toLowerCase().includes(query));
});

const filteredProdukList = computed(() => {
  if (!produkSearchQuery.value) return produkList.value;
  const query = produkSearchQuery.value.toLowerCase();
  return produkList.value.filter(p => p.nama_produk.toLowerCase().includes(query));
});

// Form validation
const validateForm = () => {
  let valid = true;
  errors.value = {
    tanggal_opname: '',
    karyawan_id: '',
    produk_id: '',
    stok_fisik: ''
  };

  if (!form.value.tanggal_opname) {
    errors.value.tanggal_opname = 'Tanggal opname harus diisi';
    valid = false;
  }

  if (!form.value.karyawan_id) {
    errors.value.karyawan_id = 'Karyawan harus dipilih';
    valid = false;
  }

  if (!form.value.produk_id) {
    errors.value.produk_id = 'Produk harus dipilih';
    valid = false;
  }

  if (form.value.stok_fisik === '' || form.value.stok_fisik === null) {
    errors.value.stok_fisik = 'Stok fisik harus diisi';
    valid = false;
  } else if (form.value.stok_fisik < 0) {
    errors.value.stok_fisik = 'Stok fisik tidak boleh negatif';
    valid = false;
  }

  return valid;
};

const isFormValid = computed(() => {
  return form.value.tanggal_opname && 
         form.value.karyawan_id && 
         form.value.produk_id && 
         form.value.stok_fisik !== null && 
         form.value.stok_fisik !== '' &&
         form.value.stok_fisik >= 0;
});

// Karyawan dropdown methods
const toggleKaryawanDropdown = () => {
  isKaryawanOpen.value = !isKaryawanOpen.value;
  if (isKaryawanOpen.value) {
    karyawanSearchQuery.value = '';
    showKaryawanSearch.value = false;
    clearError('karyawan_id');
  }
};

const activateKaryawanSearch = async () => {
  showKaryawanSearch.value = true;
  await nextTick();
  karyawanSearchInput.value.focus();
};

const handleKaryawanSearchBlur = () => {
  if (karyawanSearchQuery.value.trim() === '') {
    showKaryawanSearch.value = false;
  }
};

const selectKaryawan = (karyawan) => {
  form.value.karyawan_id = karyawan.karyawan_id;
  isKaryawanOpen.value = false;
  clearError('karyawan_id');
};

// Produk dropdown methods
const toggleProdukDropdown = () => {
  isProdukOpen.value = !isProdukOpen.value;
  if (isProdukOpen.value) {
    produkSearchQuery.value = '';
    showProdukSearch.value = false;
    clearError('produk_id');
  }
};

const activateProdukSearch = async () => {
  showProdukSearch.value = true;
  await nextTick();
  produkSearchInput.value.focus();
};

const handleProdukSearchBlur = () => {
  if (produkSearchQuery.value.trim() === '') {
    showProdukSearch.value = false;
  }
};

const selectProduk = async (produk) => {
  form.value.produk_id = produk.produk_id;
  isProdukOpen.value = false;
  produkSearchQuery.value = '';
  clearError('produk_id');
  await fetchStok();
};

const handleStokFisikChange = () => {
  hitungSelisih();
  clearError('stok_fisik');
};

const clearError = (field) => {
  if (errors.value[field]) {
    errors.value[field] = '';
  }
};

const fetchStok = async () => {
  if (form.value.produk_id) {
    form.value.stok_sistem = Number(await getTotalStok(form.value.produk_id));
    hitungSelisih();
  }
};

const hitungSelisih = () => {
  if (form.value.stok_fisik !== null && form.value.stok_fisik !== '') {
    form.value.selisih = form.value.stok_fisik - form.value.stok_sistem;
  } else {
    form.value.selisih = 0;
  }
};

// Fungsi batal: saat user klik Batal, kembalikan ke halaman daftar stock opname
const cancel = () => {
  router.push('/Stockopname');
};

const submitOpname = async () => {
  showErrors.value = true;
  if (!validateForm()) {
    return;
  }

  try {
    if (isEditMode.value) {
      await updateStockOpname({ ...form.value });
    } else {
      await createStockOpname({ ...form.value });
    }
    
    // Navigasi ke halaman stock opname dengan parameter query showSuccess=true
    router.push({ 
      path: '/Stockopname', 
      query: { 
        showSuccess: true,
        action: isEditMode.value ? 'update' : 'create'
      } 
    });
  } catch (error) {
    console.error('Gagal menyimpan stock opname:', error);
    alert('Gagal mencatat stock opname.');
  }
};

const fetchInitialData = async () => {
  try {
    if (!route.query.edit) {
      // Mode add: ambil next ID
      const nextIdResponse = await getNextIdOpname();
      form.value.opname_id = nextIdResponse.next_opname_id;
    } else if (route.query.edit && route.query.id) {
      // Mode edit: ambil detail stock opname berdasarkan opname_id
      isEditMode.value = true;
      const detail = await getDetailStockOpname(route.query.id);
      if (detail) {
        form.value = { ...detail };
      }
    }

    karyawanList.value = await getKaryawan();
    produkList.value = await getProduk();

    if (isEditMode.value && form.value.produk_id) {
      const prod = produkList.value.find(p => p.produk_id === form.value.produk_id);
      if (prod) selectedProdukName.value = prod.nama_produk;
    }
    
    if (form.value.produk_id) {
      await fetchStok();
    }
  } catch (error) {
    console.error('Gagal memuat data awal:', error);
    alert('Gagal memuat data awal.');
  }
};

// Close dropdowns when clicking outside
const closeDropdowns = (event) => {
  if (isKaryawanOpen.value && !event.target.closest('.relative')) {
    isKaryawanOpen.value = false;
  }
  if (isProdukOpen.value && !event.target.closest('.relative')) {
    isProdukOpen.value = false;
  }
};

onMounted(() => {
  fetchInitialData();
  document.addEventListener('click', closeDropdowns);
});

// Hapus event listener ketika component destroyed
watch(() => route.path, () => {
  document.removeEventListener('click', closeDropdowns);
});
</script>

<style scoped>
/* Untuk menghilangkan tombol spinner di input type="date" pada beberapa browser */
input[type="date"]::-webkit-calendar-picker-indicator {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>