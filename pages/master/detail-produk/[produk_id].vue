<!-- /master/detail-produk/[produk.id].vue -->
<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[240px] flex items-center px-8">
      <div class="flex items-center space-x-3 mt-1">
        <Icon name="ix:product" class="text-white h-6 w-6" />
        <div class="flex items-center space-x-4">
          <span class="text-white text-lg font-semibold">Detail Produk</span>
          <div class="h-[23px] border-l border-white ml-4"></div>
          <Breadcrumb
            :menu="'Data Master'"
            :pathSubMenu="'/master/produk'"
            :subMenu="'Data Produk'"
            :pathSubSubMenu="'/master/detail-produk/' + route.params.produk_id"
            :subSubMenu="'Detail Produk'"
          />
        </div>
      </div>
    </div>

    <!-- Container Table Detail Produk -->
    <div class="bg-white shadow-md px-8 py-5 -mt-[73px] mx-8 rounded-md overflow-hidden">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-lg font-semibold text-[#000080]">Tabel Detail Produk</h2>
      </div>
      <!-- Garis separator -->
      <div class="border-t border-gray-300 mb-4 -mx-8"></div>

      <!-- Filter & Search -->
      <div class="flex justify-between mb-4">
        <div class="flex items-center space-x-3 text-gray-700 font-semibold">
          <span class="text-[13px]">Menampilkan:</span>
          <select v-model="itemsPerPage" @change="fetchDetails" class="p-1 outline-none border border-gray-300 rounded-md text-sm">
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <span class="text-sm">Data</span>
        </div>
        <div class="flex items-center space-x-2">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari detail..."
            class="p-2 border border-gray-300 rounded-md text-sm outline-none focus:ring-1 focus:ring-gray-500"
            @input="debouncedFetch"
          />
        </div>
      </div>

      <!-- Tabel Detail Produk -->
      <div class="-mx-8 overflow-x-auto">
        <table class="min-w-full border-collapse">
          <thead>
            <tr class="bg-[rgb(247,250,252)] text-left">
              <th class="py-2 pl-8 pr-4 border-b font-semibold text-xs text-gray-700">
                <div class="flex items-center cursor-pointer" @click="sortColumn('exp_id')">
                  Exp ID
                  <span class="ml-1">
                    <Icon v-if="sortField === 'exp_id' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-4 w-4" />
                    <Icon v-else-if="sortField === 'exp_id' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-4 w-4" />
                    <Icon v-else name="vaadin:sort" class="h-4 w-4 text-gray-400 align-middle" />
                  </span>
                </div>
              </th>
              <th class="py-2 px-4 border-b font-semibold text-xs text-gray-700">
                <div class="flex items-center cursor-pointer" @click="sortColumn('nama_produk')">
                  Nama Produk
                  <span class="ml-1">
                    <Icon v-if="sortField === 'nama_produk' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-4 w-4" />
                    <Icon v-else-if="sortField === 'nama_produk' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-4 w-4" />
                    <Icon v-else name="vaadin:sort" class="h-4 w-4 text-gray-400 align-middle" />
                  </span>
                </div>
              </th>
              <th class="py-2 px-4 border-b font-semibold text-xs text-gray-700">
                <div class="flex items-center cursor-pointer" @click="sortColumn('jumlah')">
                  Jumlah
                  <span class="ml-1">
                    <Icon v-if="sortField === 'jumlah' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-4 w-4" />
                    <Icon v-else-if="sortField === 'jumlah' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-4 w-4" />
                    <Icon v-else name="vaadin:sort" class="h-4 w-4 text-gray-400 align-middle" />
                  </span>
                </div>
              </th>
              <th class="py-2 px-4 border-b font-semibold text-xs text-gray-700">
                <div class="flex items-center cursor-pointer" @click="sortColumn('tanggal_expired')">
                  Tanggal Expired
                  <span class="ml-1">
                    <Icon v-if="sortField === 'tanggal_expired' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-4 w-4" />
                    <Icon v-else-if="sortField === 'tanggal_expired' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-4 w-4" />
                    <Icon v-else name="vaadin:sort" class="h-4 w-4 text-gray-400 align-middle" />
                  </span>
                </div>
              </th>
              <th class="py-2 px-4 border-b font-semibold text-xs text-gray-700">
                <div class="flex items-center cursor-pointer" @click="sortColumn('jangka_waktu')">
                  Jangka Waktu
                  <span class="ml-1">
                    <Icon v-if="sortField === 'jangka_waktu' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-4 w-4" />
                    <Icon v-else-if="sortField === 'jangka_waktu' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-4 w-4" />
                    <Icon v-else name="vaadin:sort" class="h-4 w-4 text-gray-400 align-middle" />
                  </span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="isLoading">
              <td colspan="5" class="py-4 text-center text-sm text-gray-500">
                <div class="flex justify-center">
                  <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-800"></div>
                </div>
              </td>
            </tr>
            <tr v-else-if="detailsToShow.length === 0">
              <td colspan="5" class="py-4 text-center text-sm text-gray-500">
                Data Belum Tersedia
              </td>
            </tr>
            <tr v-for="detail in detailsToShow" :key="detail.exp_id">
              <td class="py-2 pl-8 pr-4 border-b text-sm truncate">{{ detail.exp_id }}</td>
              <td class="py-2 px-4 border-b text-sm truncate">{{ detail.nama_produk }}</td>
              <td class="py-2 px-4 border-b text-sm truncate">{{ detail.jumlah }}</td>
              <td class="py-2 px-4 border-b text-sm truncate">{{ detail.tanggal_expired }}</td>
              <td class="py-2 px-4 border-b text-sm truncate" :class="getJangkaWaktuClass(detail.jangka_waktu)">
                {{ formatJangkaWaktu(detail.jangka_waktu) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination dan Info Entries -->
      <div class="flex justify-between items-center mt-5">
        <!-- Info entries -->
        <div class="text-sm text-[#1434A4]">
          Showing {{ firstItemIndex }} to {{ lastItemIndex }} of {{ totalItems }} entries
        </div>
        
        <!-- Pagination -->
        <div class="flex space-x-2">
          <button 
            @click="previousPage" 
            :disabled="currentPage === 1" 
            class="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all duration-300"
          >
            <span>&lt;</span>
          </button>
          <!-- Removed Transition-group and replaced with simple div -->
          <div class="flex space-x-2">
            <button 
              v-for="page in paginationRange" 
              :key="page"
              @click="goToPage(page)"
              :class="{
                'bg-[#1434A4] text-white shadow-md': currentPage === page, 
                'bg-transparent border border-gray-300': currentPage !== page,
                'cursor-default': page === '...'
              }"
              class="w-8 h-8 flex items-center justify-center rounded-full text-sm transition-all duration-300"
            >
              {{ page }}
            </button>
          </div>
          <button 
            @click="nextPage" 
            :disabled="currentPage === totalPages" 
            class="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all duration-300"
          >
            <span>&gt;</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useProduk } from '@/composables/useProduk';

definePageMeta({
  middleware: 'auth' // Menambahkan middleware auth di halaman ini
});

const route = useRoute();
const { getDetailProdukById } = useProduk();

const allDetails = ref([]); // Menyimpan semua data dari server
const detailsToShow = ref([]); // Data yang ditampilkan di tabel setelah filtering & pagination
const searchQuery = ref('');
const itemsPerPage = ref(5);
const currentPage = ref(1);
const totalPages = ref(1);
const totalItems = ref(0);
const isLoading = ref(false);

// Sorting parameters
const sortField = ref('tanggal_expired');
const sortDirection = ref('asc');

// Debounce function for search input
let searchTimeout = null;
const debouncedFetch = () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    currentPage.value = 1;
    applyFiltersAndPagination();
  }, 400);
};

// Format jangka waktu
const formatJangkaWaktu = (days) => {
  if (days === null || days === undefined) return '-';
  
  if (days === 0) return 'Hari ini';
  if (days < 0) return `${Math.abs(days)} hari yang lalu`;
  return `${days} hari`;
};

// Get class for jangka waktu
const getJangkaWaktuClass = (days) => {
  if (days === null || days === undefined) return '';
  
  if (days < 0) return 'text-red-600 font-medium'; // Sudah expired
  if (days === 0) return 'text-orange-500 font-medium'; // Hari ini
  if (days <= 7) return 'text-orange-400 font-medium'; // Kurang dari 7 hari
  if (days <= 30) return 'text-yellow-500 font-medium'; // Kurang dari 30 hari
  return 'font-medium'; // Lebih dari 30 hari
};

// Fungsi untuk menerapkan filter dan pagination
const applyFiltersAndPagination = () => {
  let filtered = [...allDetails.value];
  
  // Terapkan filter pencarian jika ada
  if (searchQuery.value) {
    filtered = filtered.filter(detail => 
      detail.exp_id?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      detail.nama_produk?.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }
  
  // Update total untuk pagination
  totalItems.value = filtered.length;
  totalPages.value = Math.ceil(totalItems.value / itemsPerPage.value);
  
  // Terapkan pagination
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  detailsToShow.value = filtered.slice(start, end);
};

// Fetch data with server-side sorting
const fetchDetails = async () => {
  try {
    isLoading.value = true;
    const produk_id = route.params.produk_id;
    
    // Fetch data dengan server-side sorting
    const data = await getDetailProdukById(
      produk_id,
      sortField.value,
      sortDirection.value
    );
    
    // Simpan semua data dari server ke state
    allDetails.value = data || [];
    
    // Terapkan filter dan pagination
    applyFiltersAndPagination();
  } catch (error) {
    console.error('Error fetching details:', error);
    allDetails.value = [];
    detailsToShow.value = [];
    totalItems.value = 0;
    totalPages.value = 0;
  } finally {
    isLoading.value = false;
  }
};

// Sorting function - server-side
const sortColumn = (field) => {
  if (sortField.value === field) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc';
  } else {
    sortField.value = field;
    sortDirection.value = 'asc';
  }
  
  // Reset to page 1 when sorting changes
  currentPage.value = 1;
  
  // Refetch data with new sorting parameters
  fetchDetails();
};

// Watch for changes in searchQuery to apply filters
watch(searchQuery, () => {
  // debouncedFetch dipanggil pada event @input
});

// Watch for changes in itemsPerPage
watch(itemsPerPage, () => {
  currentPage.value = 1;
  applyFiltersAndPagination();
});

// Computed properties untuk info entries
const firstItemIndex = computed(() => {
  if (totalItems.value === 0) return 0;
  return (currentPage.value - 1) * itemsPerPage.value + 1;
});

const lastItemIndex = computed(() => {
  const lastIndex = currentPage.value * itemsPerPage.value;
  return Math.min(lastIndex, totalItems.value);
});

// Pagination Range
const paginationRange = computed(() => {
  if (totalPages.value <= 5) {
    return [...Array(totalPages.value)].map((_, i) => i + 1);
  }
  
  if (currentPage.value <= 3) {
    return [1, 2, 3, 4, '...', totalPages.value];
  }
  
  if (currentPage.value >= totalPages.value - 2) {
    return [1, '...', totalPages.value - 3, totalPages.value - 2, totalPages.value - 1, totalPages.value];
  }
  
  return [1, '...', currentPage.value - 1, currentPage.value, currentPage.value + 1, '...', totalPages.value];
});

// Navigation methods
const goToPage = (page) => {
  if (page !== '...') {
    currentPage.value = page;
    applyFiltersAndPagination();
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    applyFiltersAndPagination();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    applyFiltersAndPagination();
  }
};

onMounted(() => {
  fetchDetails();
});
</script>