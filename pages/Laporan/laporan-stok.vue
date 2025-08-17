<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[245px] sm:h-[240px] flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-8 pt-[85px] sm:pt-0">
      <!-- Title dan Breadcrumb - Untuk tampilan desktop tetap seperti aslinya -->
      <div class="hidden sm:flex items-center space-x-3 mt-1">
        <Icon name="lucide:clipboard-list" class="text-white h-6 w-6" />
        <div class="flex items-center space-x-4">
          <span class="text-white text-lg font-semibold">Laporan Stok Produk</span>
          <div class="h-[23px] border-l border-white ml-4"></div>
          <Breadcrumb :menu="'Laporan'" :pathSubMenu="'/Laporan/laporan-stok'" :subMenu="'Data Laporan Stok'" />
        </div>
      </div>
      
      <!-- Mobile version (rearranged elements) -->
      <div class="flex flex-col sm:hidden w-full -mt-3">
        <!-- Breadcrumb di atas pada mobile -->
        <div class="flex items-center mb-5">
          <Breadcrumb :menu="'Laporan'" :pathSubMenu="'/Laporan/laporan-stok'" :subMenu="'Data Laporan Stok'" />
        </div>
        <!-- Title pada baris yang sama untuk mobile -->
        <div class="flex items-center space-x-2">
          <Icon name="lucide:clipboard-list" class="text-white h-5 w-5 flex-shrink-0" />
          <span class="text-white text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Laporan Stok Produk</span>
        </div>
      </div>
    </div>

    <!-- Container Filter Periode & Tombol Tampilkan -->
    <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 -mt-[73px] mx-4 sm:mx-8 rounded-md">
      <div class="mb-3 sm:mb-4">
        <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Periode Laporan</h2>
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
                class="p-1 sm:p-2 border border-gray-300 rounded-md w-full sm:w-64 outline-none focus:ring-inset focus:ring-2 focus:ring-blue-500 cursor-pointer text-xs sm:text-sm" 
                @click="openCalendar" 
              />
            </div>
          </div>
        </div>
        
        <!-- Tombol Aksi - responsive dan sejajar dari atas ke bawah pada mobile -->
        <div class="flex flex-col sm:flex-row gap-2 sm:gap-4 sm:mt-5">
          <button 
            @click="tampilkanLaporan"
            class="bg-blue-600 text-white py-2 sm:py-[10px] px-4 rounded-md shadow-md hover:bg-blue-700 focus:outline-none text-xs sm:text-sm w-full sm:w-auto"
          >
            Tampilkan
          </button>
          <button 
            v-if="dataVisible" 
            @click="exportPdfFromFrontend"
            class="bg-red-600 text-white py-2 sm:py-[10px] px-3 rounded-md shadow-md hover:bg-red-700 focus:outline-none flex items-center justify-center space-x-1 text-xs sm:text-sm w-full sm:w-auto"
          >
            <Icon name="ant-design:file-pdf-outlined" class="text-white w-4 h-4 sm:w-5 sm:h-5 align-middle" />
            <span>Export PDF</span>
          </button>
          <button 
            v-if="dataVisible" 
            @click="printLaporan"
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
      <!-- Tabel Laporan Stok Container -->
      <div class="grid grid-cols-1 gap-3 sm:gap-6 mt-6">
        <div v-if="dataVisible" class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Tabel Laporan Stok</h2>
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
                @change="fetchLaporanStok" 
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
            <div class="flex items-center w-full sm:w-auto">
              <input 
                type="text" 
                v-model="searchQuery" 
                placeholder="Cari berdasarkan ID atau Nama Produk..."
                class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full" 
              />
            </div>
          </div>

          <!-- Tabel Laporan dengan responsive scroll container -->
          <div class="-mx-4 sm:-mx-8 table-scroll-container">
            <div class="min-w-full table-wrapper">
              <table class="min-w-full border-collapse table-auto">
                <thead>
                  <tr class="bg-[rgb(247,250,252)] text-left">
                    <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('produk_id')">
                        <span>ID Produk</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'produk_id' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'produk_id' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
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
                      <div class="flex items-center cursor-pointer" @click="sortColumn('nama_satuan')">
                        <span>Satuan</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'nama_satuan' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'nama_satuan' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('stok_awal')">
                        <span>Stok Awal</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'stok_awal' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'stok_awal' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('jumlah_masuk')">
                        <span>Jumlah Masuk</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'jumlah_masuk' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'jumlah_masuk' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('jumlah_keluar')">
                        <span>Jumlah Keluar</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'jumlah_keluar' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'jumlah_keluar' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('stok_akhir')">
                        <span>Stok Akhir</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'stok_akhir' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'stok_akhir' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="sortedLaporan.length === 0">
                    <td colspan="7" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                      Data laporan tidak tersedia
                    </td>
                  </tr>
                  <tr v-for="(item, index) in sortedLaporan" :key="item.produk_id" class="hover:bg-gray-50">
                    <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ item.produk_id }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.nama_produk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.nama_satuan }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.stok_awal }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.jumlah_masuk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.jumlah_keluar }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.stok_akhir }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Pagination dan Info Entries - layout responsive -->
          <div class="flex flex-col sm:flex-row justify-between items-center mt-3 sm:mt-5 gap-3 sm:gap-0">
            <!-- Info entries -->
            <div class="text-xs sm:text-sm text-[#1434A4]">
              Showing {{ firstItemIndex }} to {{ lastItemIndex }} of {{ totalItems }} entries
            </div>
            
            <!-- Pagination - hanya tampilkan jika bukan tampilan "all" -->
            <div v-if="itemsPerPage !== 'all'" class="flex space-x-1 sm:space-x-2">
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
        </div>
      </div>
    </div>
    <!-- Komponen Cetak -->
    <PrintLaporanStok 
      ref="printComponent"
      :data="sortedLaporan"
      :startDate="startDate"
      :endDate="endDate"
      :search="searchQuery"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useLaporanStok } from '@/composables/useLaporanStok';
import { useRouter } from 'vue-router';

definePageMeta({
  middleware: 'auth' // Menambahkan middleware auth di halaman ini
});

const router = useRouter();
const { getLaporanStok } = useLaporanStok();

const laporan = ref([]);
const currentPage = ref(1);
const itemsPerPage = ref(5);
const totalPages = ref(0);
const totalItems = ref(0);
const searchQuery = ref('');
const startDate = ref('');
const endDate = ref('');

// Referensi ke komponen cetak
const printComponent = ref(null);

// Sorting parameters
const sortField = ref('');
const sortDirection = ref('asc');

// Flag untuk menampilkan data laporan setelah user klik tombol "Tampilkan"
const dataVisible = ref(false);

// Fungsi untuk membuka kalender saat input date diklik
const openCalendar = (event) => {
  event.target.showPicker();
};

const fetchLaporanStok = async () => {
  if (!startDate.value || !endDate.value) {
    laporan.value = [];
    totalPages.value = 0;
    totalItems.value = 0;
    dataVisible.value = false;
    return;
  }
  try {
    const data = await getLaporanStok(
      currentPage.value,
      itemsPerPage.value,
      searchQuery.value,
      startDate.value,
      endDate.value
    );
    laporan.value = data.laporan;
    totalPages.value = data.pagination.totalPages;
    totalItems.value = data.pagination.total;
  } catch (error) {
    console.error('Error fetching laporan stok:', error);
    laporan.value = [];
    totalPages.value = 0;
    totalItems.value = 0;
  }
};

const tampilkanLaporan = () => {
  if (!startDate.value || !endDate.value) {
    alert('Silakan masukkan periode laporan terlebih dahulu.');
    return;
  }
  dataVisible.value = true;
  currentPage.value = 1;
  fetchLaporanStok();
};

watch(searchQuery, () => {
  if (dataVisible.value) {
    currentPage.value = 1;
    fetchLaporanStok();
  }
});

watch([startDate, endDate], () => {
  // Jika periode berubah, reset tampilan data laporan
  dataVisible.value = false;
  currentPage.value = 1;
});

watch(itemsPerPage, () => {
  if (dataVisible.value) {
    currentPage.value = 1;
    fetchLaporanStok();
  }
});

const sortColumn = (field) => {
  if (sortField.value === field) {
    // Jika field yang sama diklik, ubah arah pengurutan
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc';
  } else {
    // Jika field berbeda, set field baru dan arah ke ascending
    sortField.value = field;
    sortDirection.value = 'asc';
  }
  
  // Jika datanya sudah ditampilkan, lakukan fetch dengan parameter sorting
  if (dataVisible.value) {
    fetchLaporanStok();
  }
};

// Computed untuk mengurutkan data laporan berdasarkan kolom terpilih
const sortedLaporan = computed(() => {
  if (!sortField.value) return laporan.value;

  return [...laporan.value].sort((a, b) => {
    let comparison = 0;

    // Sorting berdasarkan jenis data
    if (['stok_awal', 'jumlah_masuk', 'jumlah_keluar', 'stok_akhir'].includes(sortField.value)) {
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
});

// Computed properties untuk info entries
const firstItemIndex = computed(() => {
  if (laporan.value.length === 0) return 0;
  if (itemsPerPage.value === 'all') return 1;
  return (currentPage.value - 1) * itemsPerPage.value + 1;
});

const lastItemIndex = computed(() => {
  if (itemsPerPage.value === 'all') return totalItems.value;
  const lastIndex = currentPage.value * itemsPerPage.value;
  return Math.min(lastIndex, totalItems.value);
});

// Pagination Range dengan maksimal 3 angka halaman (seperti ExpiredBatch)
const paginationRange = computed(() => {
  if (totalPages.value <= 3) {
    // Jika total halaman 3 atau kurang, tampilkan semua
    return [...Array(totalPages.value)].map((_, i) => i + 1);
  }
  
  // Jika halaman saat ini berada di awal (halaman 1)
  if (currentPage.value === 1) {
    return [1, 2, 3];
  }
  
  // Jika halaman saat ini berada di akhir
  if (currentPage.value === totalPages.value) {
    return [totalPages.value - 2, totalPages.value - 1, totalPages.value];
  }
  
  // Untuk kasus lainnya, tampilkan current page di tengah
  return [currentPage.value - 1, currentPage.value, currentPage.value + 1];
});

const goToPage = (page) => {
  if (page !== '...') {
    currentPage.value = page;
    fetchLaporanStok();
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    fetchLaporanStok();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    fetchLaporanStok();
  }
};

// Export PDF dari Frontend - menggunakan komponen PrintLaporanStok
const exportPdfFromFrontend = () => {
  if (!startDate.value || !endDate.value) {
    alert('Silakan masukkan periode laporan terlebih dahulu.');
    return;
  }
  printComponent.value.exportPdf();
};

// Fungsi untuk cetak laporan menggunakan komponen
const printLaporan = () => {
  if (!startDate.value || !endDate.value) {
    alert('Silakan masukkan periode laporan terlebih dahulu.');
    return;
  }
  
  // Panggil method print pada komponen PrintLaporanStok
  printComponent.value.print();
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