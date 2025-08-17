<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[245px] sm:h-[240px] flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-8 pt-[85px] sm:pt-0">
      <!-- Title dan Breadcrumb - Untuk tampilan desktop tetap seperti aslinya -->
      <div class="hidden sm:flex items-center space-x-2 sm:space-x-3 mt-1">
        <Icon name="ix:check-in" class="text-white h-5 w-5 sm:h-7 sm:w-7 flex-shrink-0" />
        <div class="flex items-center space-x-2 sm:space-x-4 overflow-hidden">
          <span class="text-white text-[15px] sm:text-lg font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Detail Transaksi Masuk</span>
          <div class="h-[20px] sm:h-[23px] border-l border-white ml-2 sm:ml-4 flex-shrink-0"></div>
          <Breadcrumb
            :menu="'Transaksi'"
            :pathSubMenu="'/Transaksi/transaksi-masuk'"
            :subMenu="'Produk Masuk'"
            :pathSubSubMenu="'/Transaksi/detail-transaksi-masuk/' + route.params.id_masuk"
            :subSubMenu="'Detail Produk Masuk'"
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
            :subMenu="'Detail Produk Masuk'"
          />
        </div>
        <!-- Title di bawah breadcrumb untuk mobile -->
        <div class="flex items-center space-x-2">
          <Icon name="ix:check-in" class="text-white h-5 w-5 flex-shrink-0" />
          <span class="text-white text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Detail Transaksi Masuk</span>
        </div>
      </div>
    </div>

    <!-- Container Utama untuk Content -->
    <div class="relative -mt-[73px] mx-4 sm:mx-8">
      <!-- Informasi Transaksi Container -->
      <div class="grid grid-cols-1 gap-3 sm:gap-6 mb-3 sm:mb-6">
        <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <!-- <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Informasi Transaksi</h2>
          </div> -->
          
          <!-- Garis separator yang memenuhi lebar full -->
          <!-- <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div> -->
          
          <!-- Grid responsive untuk informasi -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <div>
              <label class="block text-[11px] sm:text-[13px] font-semibold text-gray-700">ID Transaksi</label>
              <input :value="transaction.id_masuk" type="text" class="mt-1 w-full p-1 sm:p-2 border text-xs sm:text-sm border-gray-300 rounded-md disabled:bg-gray-100" disabled>
            </div>
            <div>
              <label class="block text-[11px] sm:text-[13px] font-semibold text-gray-700">Tanggal Masuk</label>
              <input :value="transaction.tanggal_masuk" type="text" class="mt-1 w-full p-1 sm:p-2 border text-xs sm:text-sm border-gray-300 rounded-md disabled:bg-gray-100" disabled>
            </div>
            <div>
              <label class="block text-[11px] sm:text-[13px] font-semibold text-gray-700">Penerima</label>
              <input :value="transaction.penerima" type="text" class="mt-1 w-full p-1 sm:p-2 border text-xs sm:text-sm border-gray-300 rounded-md disabled:bg-gray-100" disabled>
            </div>
            <div>
              <label class="block text-[11px] sm:text-[13px] font-semibold text-gray-700">Supplier</label>
              <input :value="transaction.supplier" type="text" class="mt-1 w-full p-1 sm:p-2 border text-xs sm:text-sm border-gray-300 rounded-md disabled:bg-gray-100" disabled>
            </div>
            <div>
              <label class="block text-[11px] sm:text-[13px] font-semibold text-gray-700">Jumlah Produk</label>
              <input :value="transaction.jumlah_produk" type="text" class="mt-1 w-full p-1 sm:p-2 border text-xs sm:text-sm border-gray-300 rounded-md disabled:bg-gray-100" disabled>
            </div>
            <div>
              <label class="block text-[11px] sm:text-[13px] font-semibold text-gray-700">Total Harga</label>
              <input :value="`Rp ${formatCurrency(transaction.total)}`" type="text" class="mt-1 w-full p-1 sm:p-2 border text-xs sm:text-sm border-gray-300 rounded-md font-semibold text-blue-600 disabled:bg-gray-100" disabled>
            </div>
          </div>
        </div>
      </div>

      <!-- Tabel Detail Produk Container -->
      <div class="grid grid-cols-1 gap-3 mb-7 sm:gap-6">
        <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Detail Produk Masuk</h2>
          </div>
          
          <!-- Garis separator yang memenuhi lebar full -->
          <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>

          <!-- Filter & Search - Responsive Layout -->
          <div class="flex flex-col sm:flex-row justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
            <!-- Menampilkan (limit) -->
            <div class="flex items-center space-x-2 sm:space-x-3 text-gray-700 font-semibold">
              <span class="text-[11px] sm:text-[13px]">Menampilkan:</span>
              <select v-model="itemsPerPage" @change="fetchDetailProduk" class="p-1 outline-none border border-gray-300 rounded-md text-xs sm:text-sm">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
              <span class="text-xs sm:text-sm">Data</span>
            </div>
            
            <!-- Search input -->
            <div class="flex items-center w-full sm:w-auto">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Cari produk..."
                class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full"
                @input="handleSearch"
              />
            </div>
          </div>

          <!-- Tabel Detail Produk - Responsive -->
          <div class="-mx-4 sm:-mx-8 overflow-x-auto">
            <div class="min-w-full">
              <table class="min-w-full border-collapse table-auto">
                <thead>
                  <tr class="bg-[rgb(247,250,252)] text-left">
                    <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center">No</div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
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
                      <div class="flex items-center cursor-pointer" @click="sortColumn('jumlah_masuk')">
                        <span>Jumlah</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'jumlah_masuk' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'jumlah_masuk' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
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
                      <div class="flex items-center cursor-pointer" @click="sortColumn('harga_beli')">
                        <span>Harga</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'harga_beli' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'harga_beli' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('sub_total')">
                        <span>Sub Total</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'sub_total' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'sub_total' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('tanggal_expired')">
                        <span>Expired</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'tanggal_expired' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'tanggal_expired' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="detailProducts.length === 0">
                    <td colspan="9" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                      Data Belum Tersedia
                    </td>
                  </tr>
                  <tr v-for="(detail, index) in sortedAndFilteredDetails" :key="detail.id_detailmasuk" class="hover:bg-gray-50">
                    <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ firstItemIndex + index }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ detail.exp_id || '-' }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ detail.produk_id }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ detail.nama_produk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ detail.jumlah_masuk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ detail.nama_satuan }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">Rp {{ formatCurrency(detail.harga_beli) }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">Rp {{ formatCurrency(detail.sub_total) }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ detail.tanggal_expired }}</td>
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
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useTransaksiMasuk } from '@/composables/useTransaksiMasuk';

definePageMeta({
  middleware: 'auth' // Menambahkan middleware auth di halaman ini
});

const route = useRoute();
const { getDetailTransaksiMasuk } = useTransaksiMasuk();
const transaction = ref({
  details: []
});

// Data untuk tabel dan pagination
const detailProducts = ref([]);
const searchQuery = ref('');
const itemsPerPage = ref(5); // Default items per page
const currentPage = ref(1);
const totalPages = ref(1);
const totalItems = ref(0);

// Sorting parameters
const sortField = ref('');
const sortDirection = ref('asc');

const formatCurrency = (value) => {
  return new Intl.NumberFormat('id-ID').format(value || 0);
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
};

// Watch untuk perubahan searchQuery
watch(searchQuery, () => {
  currentPage.value = 1;
  fetchDetailProduk();
});

// Watch untuk perubahan items per page
watch(itemsPerPage, () => {
  currentPage.value = 1;
  fetchDetailProduk();
});

// Computed untuk detail yang sudah diurutkan dan difilter
const sortedAndFilteredDetails = computed(() => {
  if (!detailProducts.value.length) return [];
  
  let filtered = [...detailProducts.value];
  
  if (!sortField.value) return filtered;
  
  return [...filtered].sort((a, b) => {
    let comparison = 0;
    
    // Sorting berdasarkan jenis data
    if (['jumlah_masuk', 'harga_beli', 'sub_total'].includes(sortField.value)) {
      // Sort berdasarkan angka
      comparison = parseFloat(a[sortField.value] || 0) - parseFloat(b[sortField.value] || 0);
    } 
    else if (sortField.value === 'tanggal_expired') {
      const dateA = a[sortField.value] ? new Date(a[sortField.value].split('/').reverse().join('-')) : new Date('1900-01-01');
      const dateB = b[sortField.value] ? new Date(b[sortField.value].split('/').reverse().join('-')) : new Date('1900-01-01');
      comparison = dateA - dateB;
    }
    else if (['id_detailmasuk', 'exp_id', 'produk_id'].includes(sortField.value)) {
      // Sort berdasarkan ID (numerik dengan prefix)
      const numA = parseInt(a[sortField.value]?.replace(/\D/g, '') || '0');
      const numB = parseInt(b[sortField.value]?.replace(/\D/g, '') || '0');
      comparison = numA - numB;
    }
    else {
      // Sort berdasarkan string
      const valA = a[sortField.value]?.toString().toLowerCase() || '';
      const valB = b[sortField.value]?.toString().toLowerCase() || '';
      if (valA < valB) comparison = -1;
      if (valA > valB) comparison = 1;
    }
    
    // Reverse order jika descending
    return sortDirection.value === 'asc' ? comparison : -comparison;
  });
});

// Computed properties untuk info entries
const firstItemIndex = computed(() => {
  if (detailProducts.value.length === 0) return 0;
  return (currentPage.value - 1) * itemsPerPage.value + 1;
});

const lastItemIndex = computed(() => {
  const lastIndex = currentPage.value * itemsPerPage.value;
  return Math.min(lastIndex, totalItems.value);
});

// Pagination Range dengan maksimal 3 angka halaman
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

const handleSearch = () => {
  currentPage.value = 1;
  fetchDetailProduk();
};

const goToPage = (page) => {
  if (page !== '...') {
    currentPage.value = page;
    fetchDetailProduk();
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    fetchDetailProduk();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    fetchDetailProduk();
  }
};

// Fetch detail transaksi masuk
const fetchDetailProduk = async () => {
  const { id_masuk } = route.params;
  if (!id_masuk) return;
  
  try {
    const options = {
      page: currentPage.value,
      limit: itemsPerPage.value,
      search: searchQuery.value
    };
    
    const response = await getDetailTransaksiMasuk(id_masuk, options);
    
    // Memperbarui data transaksi hanya pada pemanggilan pertama atau jika terjadi perubahan
    if (!transaction.value.id_masuk || transaction.value.id_masuk !== response.id_masuk) {
      transaction.value = {
        id_masuk: response.id_masuk,
        tanggal_masuk: response.tanggal_masuk,
        supplier: response.supplier,
        penerima: response.penerima,
        jumlah_produk: response.jumlah_produk,
        total: response.total
      };
    }
    
    // Update detail produk dengan data pagination
    detailProducts.value = response.details || [];
    totalItems.value = response.pagination?.total || detailProducts.value.length;
    totalPages.value = response.pagination?.totalPages || Math.ceil(totalItems.value / itemsPerPage.value) || 1;
  } catch (error) {
    console.error('Gagal memuat detail transaksi:', error);
    transaction.value = { details: [] };
    detailProducts.value = [];
    totalItems.value = 0;
    totalPages.value = 0;
  }
};

onMounted(() => {
  fetchDetailProduk();
});
</script>

<style scoped>
.overflow-x-auto {
  scrollbar-width: thin;
  scrollbar-color: #c1c1c1 #f1f1f1;
}

.overflow-x-auto::-webkit-scrollbar {
  height: 6px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 10px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background: #a1a1a1;
}

/* Input focus styles */
input:focus, select:focus {
  outline: none;
  border-color: #4a5568;
  box-shadow: 0 0 0 1px rgba(74, 85, 104, 0.2);
}

/* Hover effect for table rows */
tbody tr:hover {
  background-color: rgba(243, 244, 246, 0.5);
  transition: background-color 0.2s ease;
}

/* Truncate text with ellipsis */
.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Responsive grid for smaller screens */
@media (max-width: 640px) {
  .grid-cols-1 {
    grid-template-columns: 1fr;
  }
  
  .text-xs {
    font-size: 0.75rem;
  }
  
  .px-4 {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}

/* Improve mobile touch targets */
@media (max-width: 640px) {
  button {
    min-height: 36px;
    min-width: 36px;
  }
  
  select {
    min-height: 36px;
  }
  
  input {
    min-height: 36px;
  }
}
</style>