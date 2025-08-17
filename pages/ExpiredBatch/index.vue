<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[245px] sm:h-[240px] flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-8 pt-[85px] sm:pt-0">
      <!-- Title dan Breadcrumb - Untuk tampilan desktop -->
      <div class="hidden sm:flex items-center space-x-3 mt-1">
        <Icon name="healthicons:rdt-result-out-stock" class="text-white h-10 w-10 -mt-2 -mr-[2px]" />
        <div class="flex items-center space-x-4">
          <span class="text-white text-lg font-semibold">{{ ROLE === 'owner' ? 'Laporan Produk Expired' : 'Produk Expired' }}</span>
          <div class="h-[23px] border-l border-white ml-4"></div>
          <Breadcrumb
            v-if="ROLE === 'owner'"
            :menu="'Laporan'"
            :pathSubMenu="'/Laporan/expiredbatch'"
            :subMenu="'Laporan Produk Expired'"
          />
          <Breadcrumb
            v-else
            :pathMenu="'/ExpiredBatch'"
            :menu="'Data Produk Expired'"
          />
        </div>
      </div>
      
      <!-- Mobile version (rearranged elements) -->
      <div class="flex flex-col sm:hidden w-full -mt-3">
        <!-- Breadcrumb di atas pada mobile -->
        <div class="flex items-center mb-5">
          <Breadcrumb
            v-if="ROLE === 'owner'"
            :menu="'Laporan'"
            :pathSubMenu="'/Laporan/expiredbatch'"
            :subMenu="'Laporan Produk Expired'"
          />
          <Breadcrumb
            v-else
            :menu="'Expired Batch'"
            :pathSubMenu="'/ExpiredBatch'"
            :subMenu="'Data Produk Kadaluarsa'"
          />
        </div>
        <!-- Title pada baris yang sama untuk mobile -->
        <div class="flex items-center space-x-2">
          <Icon name="healthicons:rdt-result-out-stock" class="text-white h-5 w-5 flex-shrink-0" />
          <span class="text-white text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">{{ ROLE === 'owner' ? 'Laporan Produk Expired' : 'Expired Batch' }}</span>
        </div>
      </div>
    </div>

    <!-- Container Filter Jangka Waktu & Tombol -->
    <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 -mt-[73px] mx-4 sm:mx-8 rounded-md">
      <div class="mb-3 sm:mb-4">
        <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Filter Produk Expired</h2>
      </div>
      <!-- Garis separator -->
      <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>

      <!-- Responsive layout untuk filter periode dan tombol -->
      <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-center px-1 py-2 sm:py-4">
        <!-- Filter Periode dengan layout responsive -->
        <div class="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-7">
          <!-- Tanggal Awal -->
          <div class="flex flex-col space-y-1">
            <label class="text-xs sm:text-sm font-semibold text-gray-700">Tanggal Awal</label>
            <div class="relative">
              <input 
                type="date" 
                v-model="startDate" 
                class="p-1 sm:p-2 border border-gray-300 rounded-md w-full sm:w-64 outline-none focus:ring-inset focus:ring-2 focus:ring-blue-500 cursor-pointer text-xs sm:text-sm" 
                @click="openCalendar" 
              />
            </div>
          </div>
          
          <!-- Tanggal Akhir -->
          <div class="flex flex-col space-y-1">
            <label class="text-xs sm:text-sm font-semibold text-gray-700">Tanggal Akhir</label>
            <div class="relative">
              <input 
                type="date" 
                v-model="endDate" 
                :min="startDate"
                class="p-1 sm:p-2 border border-gray-300 rounded-md w-full sm:w-64 outline-none focus:ring-inset focus:ring-2 focus:ring-blue-500 cursor-pointer text-xs sm:text-sm" 
                @click="openCalendar" 
              />
            </div>
          </div>
        </div>
        
        <!-- Tombol Aksi - responsive dan sejajar dari atas ke bawah pada mobile -->
        <div class="flex flex-col sm:flex-row gap-2 sm:gap-4 sm:mt-5">
          <button 
            v-if="produkExpired.length > 0" 
            @click="exportPdfFromFrontend"
            class="bg-red-600 text-white py-2 sm:py-[10px] px-3 rounded-md shadow-md hover:bg-red-700 focus:outline-none flex items-center justify-center space-x-1 text-xs sm:text-sm w-full sm:w-auto"
          >
            <Icon name="ant-design:file-pdf-outlined" class="text-white w-4 h-4 sm:w-5 sm:h-5 align-middle" />
            <span>Export PDF</span>
          </button>
          <button 
            v-if="produkExpired.length > 0" 
            @click="printProdukExpired"
            class="bg-yellow-500 text-white py-2 sm:py-[10px] px-3 rounded-md shadow-md hover:bg-yellow-600 focus:outline-none flex items-center justify-center space-x-1 text-xs sm:text-sm w-full sm:w-auto"
          >
            <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Cetak</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Container Utama untuk Content -->
    <div class="relative mx-4 sm:mx-8">
      <!-- Tabel Produk Expired Container -->
      <div class="grid grid-cols-1 gap-3 sm:gap-6 mt-6 mb-9">
        <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Tabel Produk Expired</h2>
          </div>
          <!-- Garis separator yang memenuhi lebar full -->
          <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>

          <!-- Filter & Search - Responsive Layout -->
          <div class="flex flex-col sm:flex-row justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
            <!-- Menampilkan (limit) -->
            <div class="flex items-center space-x-2 sm:space-x-3 text-gray-700 font-semibold">
              <span class="text-[11px] sm:text-[13px]">Menampilkan:</span>
              <select 
                v-model="itemsPerPage" 
                @change="fetchProdukExpired" 
                class="p-1 outline-none border border-gray-300 rounded-md text-xs sm:text-sm"
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
                <option value="100">100</option>
                <option value="all">Semua</option>
              </select>
              <span class="text-xs sm:text-sm">Data</span>
            </div>

            <!-- Search input - responsive -->
            <div class="flex items-center space-x-2 w-full sm:w-auto">
              <input 
                type="number" 
                v-model="jangkaWaktu" 
                placeholder="Jangka Waktu (Hari)"
                class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full sm:w-auto" 
              />
              <input 
                type="text" 
                v-model="searchQuery" 
                placeholder="Cari Nama Produk..."
                class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full sm:w-auto" 
              />
            </div>
          </div>

          <!-- Tabel Produk Expired dengan responsive scroll container -->
          <div class="-mx-4 sm:-mx-8 table-scroll-container">
            <div class="min-w-full table-wrapper">
              <table class="min-w-full border-collapse table-auto">
                <colgroup>
                  <col style="width: 15%;" /> <!-- Exp ID -->
                  <col style="width: 30%;" /> <!-- Nama Produk -->
                  <col style="width: 15%;" /> <!-- Jumlah -->
                  <col style="width: 20%;" /> <!-- Tanggal Expired -->
                  <col style="width: 20%;" /> <!-- Jangka Waktu -->
                </colgroup>
                <thead>
                  <tr class="bg-[rgb(247,250,252)] text-left">
                    <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('exp_id')">
                        <span>Exp ID</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'exp_id' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'exp_id' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('nama_produk')">
                        <span>Nama Produk</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'nama_produk' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'nama_produk' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('jumlah')">
                        <span>Jumlah</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'jumlah' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'jumlah' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('tanggal_expired')">
                        <span>Tanggal Expired</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'tanggal_expired' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'tanggal_expired' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('jangka_waktu')">
                        <span>Jangka Waktu</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'jangka_waktu' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'jangka_waktu' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="produkExpired.length === 0">
                    <td colspan="5" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                      Data Belum Tersedia
                    </td>
                  </tr>
                  <tr v-for="(item, index) in sortedProdukExpired" :key="item.exp_id" class="hover:bg-gray-50">
                    <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ item.exp_id }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.nama_produk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.jumlah }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.tanggal_expired }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">
                      <span :class="{
                        'text-red-600': item.jangka_waktu <= 0,
                        'text-yellow-600': item.jangka_waktu > 0 && item.jangka_waktu <= 30,
                        'text-green-600': item.jangka_waktu > 30
                      }">
                        {{ item.jangka_waktu }} Hari
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Pagination dan Info Entries - layout responsive (hanya tampilkan jika tidak menampilkan semua data) -->
          <div v-if="itemsPerPage !== 'all'" class="flex flex-col sm:flex-row justify-between items-center mt-3 sm:mt-5 gap-3 sm:gap-0">
            <!-- Info entries -->
            <div class="text-xs sm:text-sm text-[#1434A4]">
              Showing {{ firstItemIndex }} to {{ lastItemIndex }} of {{ totalItems }} entries
            </div>
            
            <!-- Pagination -->
            <div class="flex space-x-1 sm:space-x-2">
              <button 
                @click="previousPage" 
                :disabled="currentPage === 1" 
                class="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all duration-300 text-xs sm:text-sm"
              >
                <span>&lt;</span>
              </button>
              <div class="flex space-x-1 sm:space-x-2">
                <button 
                  v-for="page in paginationRange" 
                  :key="page"
                  @click="goToPage(page)"
                  :class="{
                    'bg-[#1434A4] text-white shadow-md': currentPage === page, 
                    'bg-transparent border border-gray-300': currentPage !== page,
                    'cursor-default': page === '...'
                  }"
                  class="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full text-xs sm:text-sm transition-all duration-300"
                >
                  {{ page }}
                </button>
              </div>
              <button 
                @click="nextPage" 
                :disabled="currentPage === totalPages" 
                class="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all duration-300 text-xs sm:text-sm"
              >
                <span>&gt;</span>
              </button>
            </div>
          </div>
          
          <!-- Info ketika menampilkan semua data -->
          <div v-else class="mt-3 sm:mt-5 text-xs sm:text-sm text-[#1434A4]">
            Menampilkan semua data ({{ totalItems }} entries)
          </div>
        </div>
      </div>
    </div>
    
    <!-- Komponen Print Laporan Expired -->
    <PrintLaporanExpired 
      ref="printLaporanExpired"
      :data="sortedProdukExpired"
      :startDate="startDate"
      :endDate="endDate"
      :search="searchQuery"
      :jangkaWaktu="jangkaWaktu"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useExpiredBatch } from '@/composables/useExpiredBatch';
import useAuth from '@/composables/useAuth';

definePageMeta({
  middleware: 'auth' // Menambahkan middleware auth di halaman ini
});

const { getProdukExpired } = useExpiredBatch();
const { fetchUser, authUser } = useAuth();

const produkExpired = ref([]);
const currentPage = ref(1);
const itemsPerPage = ref(5);
const totalPages = ref(0);
const totalItems = ref(0);
const searchQuery = ref('');
const jangkaWaktu = ref(null);
// Date filter variables
const startDate = ref(null);
const endDate = ref(null);
// Role pengguna
const ROLE = ref('');

// Sorting parameters
const sortField = ref('');
const sortDirection = ref('asc');

// Referensi ke komponen cetak
const printLaporanExpired = ref(null);

const fetchProdukExpired = async () => {
  try {
    // Format tanggal untuk API
    const formattedStartDate = startDate.value ? formatDateForAPI(startDate.value) : null;
    const formattedEndDate = endDate.value ? formatDateForAPI(endDate.value) : null;
    
    // Jika ada filter tanggal, atur jangkaWaktu ke null
    const jangkaWaktuParam = (formattedStartDate || formattedEndDate) ? null : jangkaWaktu.value;
    
    const data = await getProdukExpired(
      currentPage.value,
      itemsPerPage.value,
      searchQuery.value,
      jangkaWaktuParam,
      formattedStartDate,
      formattedEndDate,
      sortField.value,
      sortDirection.value
    );
    produkExpired.value = data.produkExpired;
    totalPages.value = data.pagination.totalPages;
    totalItems.value = data.pagination.total;
  } catch (error) {
    console.error('Error fetching produk expired:', error);
    produkExpired.value = [];
    totalPages.value = 0;
    totalItems.value = 0;
  }
};

// Fungsi untuk membuka kalender saat input date diklik
const openCalendar = (event) => {
  event.target.showPicker();
};

// Helper function to format date for API
const formatDateForAPI = (dateString) => {
  return dateString; // Nuxt's date input returns YYYY-MM-DD format which is already compatible
};

// Panggil fetchProdukExpired saat komponen dimuat
onMounted(async () => {
  // Ambil data user terlebih dahulu untuk menentukan role
  await fetchUser();
  if (authUser.value) {
    ROLE.value = authUser.value.ROLE;
  }
  
  fetchProdukExpired();
});

// Watcher untuk tanggal mulai dan tanggal selesai
watch([startDate, endDate], () => {
  // Reset current page pada setiap perubahan filter
  currentPage.value = 1;
  // Kosongkan endDate jika startDate dikosongkan
  if (!startDate.value) {
    endDate.value = null;
  }
  // Pastikan endDate tidak lebih awal dari startDate
  if (startDate.value && endDate.value && endDate.value < startDate.value) {
    endDate.value = startDate.value;
  }
  fetchProdukExpired();
});

// Watcher untuk jangka waktu
watch(jangkaWaktu, () => {
  // Reset current page pada setiap perubahan filter
  currentPage.value = 1;
  // Jika jangka waktu diisi, kosongkan date filter
  if (jangkaWaktu.value) {
    startDate.value = null;
    endDate.value = null;
  }
  fetchProdukExpired();
});

// Watcher untuk search query
watch(searchQuery, () => {
  currentPage.value = 1;
  fetchProdukExpired();
});

// Watcher untuk items per page
watch(itemsPerPage, () => {
  currentPage.value = 1;
  fetchProdukExpired();
});

const route = useRoute();

// Tambahkan watcher untuk route query
watch(() => route.query.jangkaWaktu, (newValue) => {
  if (newValue) {
    jangkaWaktu.value = Number(newValue);
    // Reset date filters
    startDate.value = null;
    endDate.value = null;
    fetchProdukExpired();
  }
}, { immediate: true });

// Fungsi untuk sorting kolom
const sortColumn = (field) => {
  if (sortField.value === field) {
    // Jika field yang sama diklik, ubah arah pengurutan
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc';
  } else {
    // Jika field berbeda, set field baru dan arah ke ascending
    sortField.value = field;
    sortDirection.value = 'asc';
  }
  
  // Panggil fetchProdukExpired dengan parameter sorting
  fetchProdukExpired();
};

// Computed untuk mengurutkan data produk expired dari seluruh data
const sortedProdukExpired = computed(() => {
  if (!sortField.value) return produkExpired.value;

  // Lakukan sorting pada seluruh data
  const sortedData = [...produkExpired.value].sort((a, b) => {
    let comparison = 0;

    // Sorting berdasarkan jenis data
    if (['jumlah', 'jangka_waktu'].includes(sortField.value)) {
      // Sort berdasarkan angka
      comparison = parseFloat(a[sortField.value]) - parseFloat(b[sortField.value]);
    } else {
      // Sort berdasarkan string
      const valA = a[sortField.value]?.toLowerCase() || '';
      const valB = b[sortField.value]?.toLowerCase() || '';
      if (valA < valB) comparison = -1;
      if (valA > valB) comparison = 1;
    }

    // Reverse order jika descending
    return sortDirection.value === 'asc' ? comparison : -comparison;
  });

  return sortedData;
});

// Computed properties untuk info entries
const firstItemIndex = computed(() => {
  if (produkExpired.value.length === 0) return 0;
  return (currentPage.value - 1) * (itemsPerPage.value === 'all' ? 0 : itemsPerPage.value) + 1;
});

const lastItemIndex = computed(() => {
  if (itemsPerPage.value === 'all') return totalItems.value;
  const lastIndex = currentPage.value * itemsPerPage.value;
  return Math.min(lastIndex, totalItems.value);
});

// Pagination Range dengan maksimal 5 angka halaman
const paginationRange = computed(() => {
  const range = [];
  const pageCount = totalPages.value;
  const pageGroup = 5;
  let start = Math.max(currentPage.value - Math.floor(pageGroup / 2), 1);
  let end = Math.min(start + pageGroup - 1, pageCount);
  if (end - start < pageGroup - 1) {
    start = Math.max(end - pageGroup + 1, 1);
  }
  for (let i = start; i <= end; i++) {
    range.push(i);
  }
  if (start > 2) {
    range.unshift(1, '...');
  } else if (start === 2) {
    range.unshift(1);
  }
  if (end < pageCount - 1) {
    range.push('...', pageCount);
  } else if (end === pageCount - 1) {
    range.push(pageCount);
  }
  return range;
});

// Navigasi halaman
const goToPage = (page) => {
  if (page !== '...') {
    currentPage.value = page;
    fetchProdukExpired();
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    fetchProdukExpired();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    fetchProdukExpired();
  }
};

// Export PDF dari Frontend - menggunakan komponen PrintLaporanExpired
const exportPdfFromFrontend = () => {
  printLaporanExpired.value.exportPdf();
};

// Cetak Laporan Produk Expired - menggunakan komponen PrintLaporanExpired
const printProdukExpired = () => {
  printLaporanExpired.value.print();
};
</script>

<style scoped>
/* Styling untuk container tabel dan scrollbar */
.table-scroll-container {
  overflow-x: auto;
  position: relative;
}

@media (min-width: 640px) {
  .table-scroll-container {
    overflow: hidden;
  }
  
  .table-scroll-container:hover {
    overflow-x: auto;
  }
}

/* Styling untuk scrollbar */
.table-scroll-container::-webkit-scrollbar {
  height: 6px;
}

@media (min-width: 640px) {
  .table-scroll-container::-webkit-scrollbar {
    height: 8px;
  }
}

.table-scroll-container::-webkit-scrollbar-track {
  background: rgba(229, 231, 235, 0.3);
  border-radius: 10px;
}

.table-scroll-container::-webkit-scrollbar-thumb {
  background: rgba(156, 163, 175, 0.5);
  border-radius: 10px;
}

.table-scroll-container::-webkit-scrollbar-thumb:hover {
  background: rgba(107, 114, 128, 0.7);
}

.table-wrapper {
  min-width: 100%;
}
</style>