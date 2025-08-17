<!-- Page Transaksi Masuk -->
<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[245px] sm:h-[240px] flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-8 pt-[85px] sm:pt-0">
      <!-- Title dan Breadcrumb - Untuk tampilan desktop tetap seperti aslinya -->
      <div class="hidden sm:flex items-center space-x-2 sm:space-x-3 mt-1">
        <Icon name="fa-solid:sign-in-alt" class="text-white h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
        <div class="flex items-center space-x-2 sm:space-x-4 overflow-hidden">
          <span class="text-white text-[15px] sm:text-lg font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Transaksi Masuk</span>
          <div class="h-[20px] sm:h-[23px] border-l border-white ml-2 sm:ml-4 flex-shrink-0"></div>
          <Breadcrumb
            :menu="'Transaksi'"
            :pathSubMenu="'/transaksi/transaksi-masuk'"
            :subMenu="'Produk Masuk'"
          />
        </div>
      </div>
      
      <!-- Mobile version (rearranged elements) -->
      <div class="flex flex-col sm:hidden w-full -mt-3">
        <!-- Breadcrumb di atas pada mobile -->
        <div class="flex items-center mb-5">
          <Breadcrumb
            :menu="'Transaksi'"
            :pathSubMenu="'/transaksi/transaksi-masuk'"
            :subMenu="'Produk Masuk'"
          />
        </div>
        <!-- Title dan Button pada baris yang sama untuk mobile -->
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <Icon name="fa-solid:sign-in-alt" class="text-white h-5 w-5 flex-shrink-0" />
            <span class="text-white text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Transaksi Masuk</span>
          </div>
          <!-- Button Tambah Transaksi Masuk - pada mobile berada di sebelah kanan title -->
          <button
            @click="goToAddTransaksiMasuk"
            class="bg-white text-[#1434A4] py-1.5 px-2 rounded-md shadow-md font-semibold focus:outline-none flex items-center space-x-1 text-[10px] transition-transform duration-300 ease-in-out hover:translate-y-[-1px] hover:shadow-lg"
          >
            <Icon name="ic:round-add" class="text-[#1434A4] h-3 w-3" />
            <span>Transaksi Masuk</span>
          </button>
        </div>
      </div>
      
      <!-- Button Tambah Transaksi Masuk - tetap di kanan untuk desktop -->
      <div class="hidden sm:flex sm:ml-auto mt-1 sm:self-auto sm:w-auto sm:justify-end">
        <button
          @click="goToAddTransaksiMasuk"
          class="bg-white text-[#1434A4] py-2 px-2 rounded-md shadow-md font-semibold focus:outline-none flex items-center space-x-1 text-xs transition-transform duration-300 ease-in-out hover:translate-y-[-1px] hover:shadow-lg"
        >
          <Icon name="ic:round-add" class="text-[#1434A4] h-4 w-4" />
          <span>Transaksi Masuk</span>
        </button>
      </div>
    </div>

    <!-- Container Utama untuk Content -->
    <div class="relative -mt-[73px] mx-4 sm:mx-8">
      <!-- Tabel Transaksi Masuk Container -->
      <div class="grid grid-cols-1 gap-3 sm:gap-6">
        <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Tabel Transaksi Masuk</h2>
          </div>
          <!-- Garis separator yang memenuhi lebar full -->
          <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>

          <!-- Filter & Search - Responsive Layout -->
          <div class="flex flex-col sm:flex-row justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
            <!-- Menampilkan (limit) -->
            <div class="flex items-center space-x-2 sm:space-x-3 text-gray-700 font-semibold">
              <span class="text-[11px] sm:text-[13px]">Menampilkan:</span>
              <select v-model="itemsPerPage" @change="fetchTransactions" class="p-1 outline-none border border-gray-300 rounded-md text-xs sm:text-sm">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
              <span class="text-xs sm:text-sm">Data</span>
            </div>
            
            <!-- Date range inputs untuk mobile - dipindahkan ke atas search -->
            <div class="flex sm:hidden items-center space-x-2 mb-2">
              <input 
                type="date" 
                v-model="startDate"
                @change="fetchTransactions"
                class="p-1 border border-gray-300 rounded-md text-xs outline-none focus:ring-1 focus:ring-gray-500 w-1/2"
              />
              <span class="text-xs">s/d</span>
              <input 
                type="date" 
                v-model="endDate"
                @change="fetchTransactions"
                class="p-1 border border-gray-300 rounded-md text-xs outline-none focus:ring-1 focus:ring-gray-500 w-1/2"
              />
            </div>
            
            <!-- Kontainer untuk date range dan search pada tampilan desktop -->
            <div class="flex sm:space-x-4 items-center">
              <!-- Date range inputs - untuk desktop, sekarang berada di sebelah kiri search -->
              <div class="hidden sm:flex items-center space-x-2">
                <input 
                  type="date" 
                  v-model="startDate"
                  @change="fetchTransactions"
                  class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500"
                />
                <span class="text-xs sm:text-sm">s/d</span>
                <input 
                  type="date" 
                  v-model="endDate"
                  @change="fetchTransactions"
                  class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500"
                />
              </div>
              
              <!-- Search input - sekarang di bawah date range pada mobile dan sebelah kanan date range pada desktop -->
              <div class="flex items-center w-full sm:w-auto">
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Cari..."
                  class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full"
                  @input="debouncedFetch"
                />
              </div>
            </div>
          </div>

          <!-- Tabel Transaksi Masuk dengan thead yang memenuhi lebar full -->
          <div class="-mx-4 sm:-mx-8 overflow-x-auto">
            <div class="min-w-full">
              <table class="min-w-full border-collapse table-auto">
                <thead>
                  <tr class="bg-[rgb(247,250,252)] text-left">
                    <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('tanggal_masuk')">
                        <span>Tanggal Masuk</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'tanggal_masuk' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'tanggal_masuk' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('id_masuk')">
                        <span>ID Masuk</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'id_masuk' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'id_masuk' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('nama_supplier')">
                        <span>Supplier</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'nama_supplier' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'nama_supplier' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('penerima')">
                        <span>Penerima</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'penerima' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'penerima' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('jumlah_produk')">
                        <span>Jumlah</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'jumlah_produk' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'jumlah_produk' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('total')">
                        <span>Total Harga</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'total' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'total' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 text-center whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="isLoading">
                    <td colspan="7" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                      <div class="flex justify-center">
                        <div class="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-blue-800"></div>
                      </div>
                    </td>
                  </tr>
                  <tr v-else-if="transactions.length === 0">
                    <td colspan="7" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                      Data Belum Tersedia
                    </td>
                  </tr>
                  <tr v-for="transaction in transactions" :key="transaction.id_masuk" class="hover:bg-gray-50">
                    <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ transaction.tanggal_masuk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ transaction.id_masuk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ transaction.nama_supplier }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ transaction.penerima }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ transaction.jumlah_produk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">Rp {{ formatCurrency(transaction.total) }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm">
                      <div class="flex space-x-1 sm:space-x-2 justify-center">
                        <NuxtLink :to="`/Transaksi/detail-transaksi-masuk/${transaction.id_masuk}`" 
                          class="bg-green-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-green-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="tabler:eye-filled" class="h-3 w-3 sm:h-4 sm:w-4" />
                        </NuxtLink>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Pagination dan Info Entries -->
          <div class="flex flex-col sm:flex-row justify-between items-center mt-3 sm:mt-5 gap-3 sm:gap-0">
            <!-- Info entries -->
            <div class="text-xs sm:text-sm text-[#1434A4]">
              Showing {{ firstItemIndex }} to {{ lastItemIndex }} of {{ totalItems }} entries
            </div>
            
            <!-- Pagination (Tanpa Transition) -->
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
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useTransaksiMasuk } from '@/composables/useTransaksiMasuk';
import { useRouter } from 'vue-router';

definePageMeta({
  middleware: 'auth' // Menambahkan middleware auth di halaman ini
});

const router = useRouter();
const { getAllTransaksiMasuk } = useTransaksiMasuk();

const transactions = ref([]);
const searchQuery = ref('');
const itemsPerPage = ref(5); // Default items per page
const currentPage = ref(1);
const totalPages = ref(1);
const totalItems = ref(0);
const startDate = ref('');
const endDate = ref('');
const isLoading = ref(false);

// Sorting parameters
const sortField = ref('id_masuk');
const sortDirection = ref('asc');

// Format angka currency
const formatCurrency = (value) => {
  return new Intl.NumberFormat('id-ID').format(value);
};

// Debounce function untuk mencari
let searchTimeout = null;
const debouncedFetch = () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    currentPage.value = 1;
    fetchTransactions();
  }, 400);
};

// Watch untuk reset halaman saat melakukan pencarian
watch(searchQuery, () => {
  // Tidak perlu memanggil fetchTransactions di sini, karena sudah menggunakan debounce
});

// Watch untuk perubahan tanggal
watch([startDate, endDate], () => {
  if (startDate.value && endDate.value && startDate.value > endDate.value) {
    [startDate.value, endDate.value] = [endDate.value, startDate.value];
  }
  currentPage.value = 1;
  fetchTransactions();
});

// Watch untuk perubahan items per page
watch(itemsPerPage, () => {
  currentPage.value = 1;
  fetchTransactions();
});

// Lifecycle: Fetch data ketika komponen dimounting
onMounted(() => {
  fetchTransactions();
});

// Methods fetch data
const fetchTransactions = async () => {
  try {
    isLoading.value = true;
    const response = await getAllTransaksiMasuk(
      currentPage.value,
      itemsPerPage.value,
      searchQuery.value,
      startDate.value,
      endDate.value,
      sortField.value,
      sortDirection.value
    );
    
    transactions.value = response.transactions;
    totalPages.value = response.pagination.totalPages;
    totalItems.value = response.pagination.total;
  } catch (error) {
    console.error('Error fetching transactions:', error);
    transactions.value = [];
  } finally {
    isLoading.value = false;
  }
};

// Sorting function
const sortColumn = (field) => {
  if (sortField.value === field) {
    // Jika field yang sama diklik, ubah arah pengurutan
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc';
  } else {
    // Jika field berbeda, set field baru dan arah ke ascending
    sortField.value = field;
    sortDirection.value = 'asc';
  }
  fetchTransactions();
};

// Computed properties untuk info entries
const firstItemIndex = computed(() => {
  if (transactions.value.length === 0) return 0;
  return (currentPage.value - 1) * itemsPerPage.value + 1;
});

const lastItemIndex = computed(() => {
  const lastIndex = currentPage.value * itemsPerPage.value;
  return Math.min(lastIndex, totalItems.value);
});

// Pagination Range dengan perbaikan untuk menampilkan lebih banyak halaman
const paginationRange = computed(() => {
  if (totalPages.value <= 5) {
    // Jika total halaman 5 atau kurang, tampilkan semua
    return [...Array(totalPages.value)].map((_, i) => i + 1);
  }
  
  // Jika halaman saat ini berada di awal
  if (currentPage.value <= 3) {
    return [1, 2, 3, 4, '...', totalPages.value];
  }
  
  // Jika halaman saat ini berada di akhir
  if (currentPage.value >= totalPages.value - 2) {
    return [1, '...', totalPages.value - 3, totalPages.value - 2, totalPages.value - 1, totalPages.value];
  }
  
  // Untuk kasus lainnya, tampilkan current page di tengah
  return [1, '...', currentPage.value - 1, currentPage.value, currentPage.value + 1, '...', totalPages.value];
});

const goToPage = (page) => {
  if (page !== '...') {
    currentPage.value = page;
    fetchTransactions();
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    fetchTransactions();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    fetchTransactions();
  }
};

const goToAddTransaksiMasuk = () => {
  router.push('/transaksi/add-transaksi-masuk');
};
</script>