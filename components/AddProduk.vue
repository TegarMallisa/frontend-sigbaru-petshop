<!-- Component AddProduk -->
<template>
  <!-- Modal Overlay -->
  <div v-if="!showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
    <!-- Modal Container dengan max-height dan layout flex -->
    <div class="bg-white rounded-lg w-full max-w-md max-h-[90vh] flex flex-col">
      <!-- Header - fixed at top -->
      <div class="px-6 pt-6 pb-4">
        <h3 class="text-lg text-[#000080] font-semibold">
          {{ editMode ? 'Edit Produk' : 'Tambah Produk' }}
        </h3>
      </div>
      
      <!-- Scrollable content area dengan padding untuk scrollbar -->
      <div class="flex-grow overflow-y-auto px-6 scrollbar-container">
        <div class="space-y-4">
          <!-- ID Produk (non-editable) -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">ID Produk</label>
            <input
              v-model="form.produk_id"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
              disabled
            />
          </div>

          <!-- Nama Produk -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Nama Produk</label>
            <input
              v-model="form.nama_produk"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.nama_produk }"
              placeholder="Masukkan nama produk"
            />
            <p v-if="errors.nama_produk" class="text-red-500 text-xs mt-1">{{ errors.nama_produk }}</p>
          </div>

          <!-- Dropdown Kategori dengan Search -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Kategori</label>
            <div class="relative">
              <!-- Kategori Dropdown Header -->
              <div 
                class="flex items-center text-sm justify-between cursor-pointer border border-gray-300 rounded-md px-4 py-2"
                :class="{ 
                  'ring-2 ring-blue-500 border-blue-500': isKategoriOpen,
                  'border-red-500': errors.kategori_id 
                }"
                @click="toggleKategoriDropdown"
              >
                <span class="truncate" :class="{ 'text-gray-400': !selectedKategoriName }">
                  {{ selectedKategoriName || 'Pilih Kategori' }}
                </span>
                <Icon 
                  name="heroicons:chevron-down-20-solid"
                  class="w-5 h-5 text-gray-400 transition-transform duration-200"
                  :class="{ 'transform rotate-180': isKategoriOpen }"
                />
              </div>
              <p v-if="errors.kategori_id" class="text-red-500 text-xs mt-1">{{ errors.kategori_id }}</p>

              <!-- Kategori List Container -->
              <div
                v-show="isKategoriOpen"
                class="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg flex flex-col"
                style="max-height: 300px;"
              >
                <!-- Bagian Search Kategori -->
                <div class="px-2 py-1 border-b border-gray-200 flex-shrink-0">
                  <div class="flex items-center gap-2">
                    <button
                      v-show="!showKategoriSearch"
                      @click.stop="activateKategoriSearch"
                      class="text-gray-400 hover:text-gray-600 p-1 rounded-md"
                    >
                      <Icon name="heroicons:magnifying-glass-20-solid" class="w-4 h-4 align-middle" />
                    </button>
                    <input
                      v-show="showKategoriSearch"
                      ref="kategoriSearchInput"
                      v-model="kategoriSearchQuery"
                      type="text"
                      placeholder="Cari kategori..."
                      class="flex-1 px-2 py-1 m-1 text-[13px] border-none bg-transparent focus:ring-0"
                      @blur="handleKategoriSearchBlur"
                    />
                  </div>
                </div>
                <!-- List Kategori (scroll) -->
                <div class="overflow-y-auto flex-grow" style="max-height: 250px;">
                  <div
                    v-for="kat in filteredKategoriList"
                    :key="kat.kategori_id"
                    class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-[13px]"
                    @mousedown="selectKategori(kat)"
                  >
                    {{ kat.nama_kategori }}
                  </div>
                  <div v-if="filteredKategoriList.length === 0" class="px-4 py-2 text-sm text-gray-500">
                    {{ kategoriSearchQuery ? 'Kategori tidak ditemukan' : 'Tidak ada data kategori' }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Dropdown Satuan dengan Search -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Satuan</label>
            <div class="relative">
              <!-- Satuan Dropdown Header -->
              <div 
                class="flex items-center text-sm justify-between cursor-pointer border border-gray-300 rounded-md px-4 py-2"
                :class="{ 
                  'ring-2 ring-blue-500 border-blue-500': isSatuanOpen,
                  'border-red-500': errors.satuan_id 
                }"
                @click="toggleSatuanDropdown"
              >
                <span class="truncate" :class="{ 'text-gray-400': !selectedSatuanName }">
                  {{ selectedSatuanName || 'Pilih Satuan' }}
                </span>
                <Icon 
                  name="heroicons:chevron-down-20-solid"
                  class="w-5 h-5 text-gray-400 transition-transform duration-200"
                  :class="{ 'transform rotate-180': isSatuanOpen }"
                />
              </div>
              <p v-if="errors.satuan_id" class="text-red-500 text-xs mt-1">{{ errors.satuan_id }}</p>

              <!-- Satuan List Container -->
              <div
                v-show="isSatuanOpen"
                class="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg flex flex-col"
                style="max-height: 300px;"
              >
                <!-- Bagian Search Satuan -->
                <div class="px-2 py-1 border-b border-gray-200 flex-shrink-0">
                  <div class="flex items-center gap-2">
                    <button
                      v-show="!showSatuanSearch"
                      @click.stop="activateSatuanSearch"
                      class="text-gray-400 hover:text-gray-600 p-1 rounded-md"
                    >
                      <Icon name="heroicons:magnifying-glass-20-solid" class="w-4 h-4 align-middle" />
                    </button>
                    <input
                      v-show="showSatuanSearch"
                      ref="satuanSearchInput"
                      v-model="satuanSearchQuery"
                      type="text"
                      placeholder="Cari satuan..."
                      class="flex-1 px-2 py-1 m-1 text-[13px] border-none bg-transparent focus:ring-0"
                      @blur="handleSatuanSearchBlur"
                    />
                  </div>
                </div>
                <!-- List Satuan (scroll) -->
                <div class="overflow-y-auto flex-grow" style="max-height: 250px;">
                  <div
                    v-for="sat in filteredSatuanList"
                    :key="sat.satuan_id"
                    class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-[13px]"
                    @mousedown="selectSatuan(sat)"
                  >
                    {{ sat.nama_satuan }}
                  </div>
                  <div v-if="filteredSatuanList.length === 0" class="px-4 py-2 text-sm text-gray-500">
                    {{ satuanSearchQuery ? 'Satuan tidak ditemukan' : 'Tidak ada data satuan' }}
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
import { ref, computed, onMounted, nextTick, watch } from 'vue';
import { useProduk } from '@/composables/useProduk';

const props = defineProps({
  editData: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close', 'saved']);

const { createProduk, updateProduk, getNextProdukId, getKategori, getSatuan } = useProduk();

// State utama
const editMode = ref(false);
const form = ref({
  produk_id: '',
  nama_produk: '',
  kategori_id: '',
  satuan_id: ''
});
const isLoading = ref(false);

// Validasi errors
const errors = ref({
  nama_produk: '',
  kategori_id: '',
  satuan_id: ''
});

// Success modal
const showSuccessModal = ref(false);
const successMessage = ref('');

// Kategori
const kategoriList = ref([]);
const isKategoriOpen = ref(false);
const showKategoriSearch = ref(false);
const kategoriSearchQuery = ref('');
const selectedKategoriName = ref('');
const kategoriSearchInput = ref(null);

// Satuan
const satuanList = ref([]);
const isSatuanOpen = ref(false);
const showSatuanSearch = ref(false);
const satuanSearchQuery = ref('');
const selectedSatuanName = ref('');
const satuanSearchInput = ref(null);

// Watch untuk menghapus error saat input berubah
watch(() => form.value.nama_produk, (val) => {
  if (val && val.trim() !== '') {
    errors.value.nama_produk = '';
  }
});

watch(() => form.value.kategori_id, (val) => {
  if (val) {
    errors.value.kategori_id = '';
  }
});

watch(() => form.value.satuan_id, (val) => {
  if (val) {
    errors.value.satuan_id = '';
  }
});

onMounted(async () => {
  // Fetch daftar kategori & satuan terlebih dahulu
  await fetchKategoriSatuan();
  
  // Mode edit or tambah?
  if (props.editData) {
    editMode.value = true;
    
    // Setup form data
    form.value = { 
      produk_id: props.editData.produk_id,
      nama_produk: props.editData.nama_produk,
    };
    
    // Cari kategori_id berdasarkan nama_kategori dari editData
    const kategori = kategoriList.value.find(
      k => k.nama_kategori === props.editData.nama_kategori
    );
    if (kategori) {
      form.value.kategori_id = kategori.kategori_id;
      selectedKategoriName.value = kategori.nama_kategori;
    }
    
    // Cari satuan_id berdasarkan nama_satuan dari editData
    const satuan = satuanList.value.find(
      s => s.nama_satuan === props.editData.nama_satuan
    );
    if (satuan) {
      form.value.satuan_id = satuan.satuan_id;
      selectedSatuanName.value = satuan.nama_satuan;
    }
  } else {
    editMode.value = false;
    // Dapatkan next produk ID
    const { next_produk_id } = await getNextProdukId();
    form.value.produk_id = next_produk_id;
  }
});

/** FETCH DATA */
const fetchKategoriSatuan = async () => {
  try {
    const [kat, sat] = await Promise.all([
      getKategori(),
      getSatuan()
    ]);
    kategoriList.value = kat;
    satuanList.value = sat;
  } catch (error) {
    console.error("Error fetching kategori & satuan:", error);
    alert("Gagal memuat data kategori/satuan.");
  }
};

/** COMPUTED FILTER */
const filteredKategoriList = computed(() => {
  if (!kategoriSearchQuery.value) return kategoriList.value;
  const query = kategoriSearchQuery.value.toLowerCase();
  return kategoriList.value.filter(k => k.nama_kategori.toLowerCase().includes(query));
});
const filteredSatuanList = computed(() => {
  if (!satuanSearchQuery.value) return satuanList.value;
  const query = satuanSearchQuery.value.toLowerCase();
  return satuanList.value.filter(s => s.nama_satuan.toLowerCase().includes(query));
});

/** KATEGORI METHODS */
const toggleKategoriDropdown = () => {
  isKategoriOpen.value = !isKategoriOpen.value;
  if (isKategoriOpen.value) {
    kategoriSearchQuery.value = '';
    showKategoriSearch.value = false;
  }
};
const activateKategoriSearch = async () => {
  showKategoriSearch.value = true;
  await nextTick();
  kategoriSearchInput.value.focus();
};
const handleKategoriSearchBlur = () => {
  if (kategoriSearchQuery.value.trim() === '') {
    showKategoriSearch.value = false;
  }
};
const selectKategori = (kat) => {
  form.value.kategori_id = kat.kategori_id;
  selectedKategoriName.value = kat.nama_kategori;
  isKategoriOpen.value = false;
};

/** SATUAN METHODS */
const toggleSatuanDropdown = () => {
  isSatuanOpen.value = !isSatuanOpen.value;
  if (isSatuanOpen.value) {
    satuanSearchQuery.value = '';
    showSatuanSearch.value = false;
  }
};
const activateSatuanSearch = async () => {
  showSatuanSearch.value = true;
  await nextTick();
  satuanSearchInput.value.focus();
};
const handleSatuanSearchBlur = () => {
  if (satuanSearchQuery.value.trim() === '') {
    showSatuanSearch.value = false;
  }
};
const selectSatuan = (sat) => {
  form.value.satuan_id = sat.satuan_id;
  selectedSatuanName.value = sat.nama_satuan;
  isSatuanOpen.value = false;
};

/** VALIDATE FORM */
const validateForm = () => {
  let isValid = true;
  errors.value = {
    nama_produk: '',
    kategori_id: '',
    satuan_id: ''
  };

  if (!form.value.nama_produk || form.value.nama_produk.trim() === '') {
    errors.value.nama_produk = 'Nama produk wajib diisi';
    isValid = false;
  }

  if (!form.value.kategori_id) {
    errors.value.kategori_id = 'Kategori wajib dipilih';
    isValid = false;
  }

  if (!form.value.satuan_id) {
    errors.value.satuan_id = 'Satuan wajib dipilih';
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
      await createProduk(form.value);
      showSuccess('Data produk berhasil disimpan');
    } else {
      // UPDATE
      await updateProduk(form.value.produk_id, {
        nama_produk: form.value.nama_produk,
        kategori_id: form.value.kategori_id,
        satuan_id: form.value.satuan_id
      });
      showSuccess('Data produk berhasil diperbarui'); // Pesan yang berbeda untuk update
    }
    
    // Emit saved event sebelum menampilkan modal success
    // agar parent component bisa melakukan refresh data terlebih dahulu
    emit('saved');
    
  } catch (error) {
    console.error('Error saving produk:', error);
    alert('Gagal menyimpan produk. Silakan coba lagi.');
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