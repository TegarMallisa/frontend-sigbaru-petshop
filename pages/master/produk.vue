<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[245px] sm:h-[240px] flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-8 pt-[85px] sm:pt-0">
      <!-- Title dan Breadcrumb - Untuk tampilan desktop tetap seperti aslinya -->
      <div class="hidden sm:flex items-center space-x-2 sm:space-x-3 mt-1">
        <Icon name="ix:product" class="text-white h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
        <div class="flex items-center space-x-2 sm:space-x-4 overflow-hidden">
          <span class="text-white text-[15px] sm:text-lg font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Produk</span>
          <div class="h-[20px] sm:h-[23px] border-l border-white ml-2 sm:ml-4 flex-shrink-0"></div>
          <Breadcrumb
            :menu="'Data Master'"
            :pathSubMenu="'/master/Produk'"
            :subMenu="'Data Produk'"
          />
        </div>
      </div>
      
      <!-- Mobile version (rearranged elements) -->
      <div class="flex flex-col sm:hidden w-full -mt-3">
        <!-- Breadcrumb di atas pada mobile -->
        <div class="flex items-center mb-5">
          <Breadcrumb
            :menu="'Data Master'"
            :pathSubMenu="'/master/Produk'"
            :subMenu="'Data Produk'"
          />
        </div>
        <!-- Title dan Button pada baris yang sama untuk mobile -->
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <Icon name="ix:product" class="text-white h-5 w-5 flex-shrink-0" />
            <span class="text-white text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Produk</span>
          </div>
          <!-- Button Tambah Produk - pada mobile berada di sebelah kanan title -->
          <button
            @click="openAddProdukModal"
            class="bg-white text-[#1434A4] py-1.5 px-2 rounded-md shadow-md font-semibold focus:outline-none flex items-center space-x-1 text-[10px] transition-transform duration-300 ease-in-out hover:translate-y-[-1px] hover:shadow-lg"
          >
            <Icon name="ic:round-add" class="text-[#1434A4] h-3 w-3" />
            <span> Produk</span>
          </button>
        </div>
      </div>
      
      <!-- Button Tambah Produk - tetap di kanan untuk desktop -->
      <div class="hidden sm:flex sm:ml-auto mt-1 sm:self-auto sm:w-auto sm:justify-end">
        <button
          @click="openAddProdukModal"
          class="bg-white text-[#1434A4] py-2 px-2 rounded-md shadow-md font-semibold focus:outline-none flex items-center space-x-1 text-xs transition-transform duration-300 ease-in-out hover:translate-y-[-1px] hover:shadow-lg"
        >
          <Icon name="ic:round-add" class="text-[#1434A4] h-4 w-4" />
          <span> Produk</span>
        </button>
      </div>
    </div>

    <!-- Container Utama untuk Content (seperti di page index) -->
    <div class="relative -mt-[73px] mx-4 sm:mx-8">
      <!-- Tabel Produk Container -->
      <div class="grid grid-cols-1 gap-3 sm:gap-6">
        <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Tabel Produk</h2>
          </div>
          <!-- Garis separator yang memenuhi lebar full -->
          <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>

          <!-- Filter & Search -->
          <div class="flex flex-col sm:flex-row justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
            <div class="flex items-center space-x-2 sm:space-x-3 text-gray-700 font-semibold">
              <span class="text-[11px] sm:text-[13px]">Menampilkan:</span>
              <select v-model="itemsPerPage" @change="fetchProducts" class="p-1 outline-none border border-gray-300 rounded-md text-xs sm:text-sm">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
              <span class="text-xs sm:text-sm">Data</span>
            </div>
            <div class="flex items-center space-x-2">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Cari produk..."
                class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full sm:w-auto"
                @input="fetchProducts"
              />
            </div>
          </div>

          <!-- Tabel Produk dengan thead yang memenuhi lebar full -->
          <div class="-mx-4 sm:-mx-8 overflow-x-auto">
            <div class="min-w-full">
              <table class="min-w-full border-collapse table-auto">
                <thead>
                  <tr class="bg-[rgb(247,250,252)] text-left">
                    <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('produk_id')">
                        <span class="min-w-[60px]">ID Produk</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'produk_id' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'produk_id' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('nama_produk')">
                        <span class="min-w-[80px]">Nama Produk</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'nama_produk' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'nama_produk' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('nama_satuan')">
                        <span class="min-w-[40px]">Satuan</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'nama_satuan' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'nama_satuan' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('nama_kategori')">
                        <span class="min-w-[60px]">Kategori</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'nama_kategori' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'nama_kategori' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('total_stok')">
                        <span class="min-w-[30px]">Stok</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'total_stok' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'total_stok' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 text-center whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="products.length === 0">
                    <td colspan="6" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                      Data Belum Tersedia
                    </td>
                  </tr>
                  <tr v-for="product in products" :key="product.produk_id" class="hover:bg-gray-50">
                    <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ product.produk_id }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ product.nama_produk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ product.nama_satuan }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ product.nama_kategori }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ product.total_stok }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm">
                      <div class="flex space-x-1 sm:space-x-2 justify-center">
                        <button @click="openEditModal(product)" class="bg-blue-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-blue-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="tabler:edit" class="h-3 w-3 sm:h-4 sm:w-4" />
                        </button>
                        <button @click="deleteProduct(product.produk_id)" class="bg-red-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-red-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="tabler:trash" class="h-3 w-3 sm:h-4 sm:w-4" />
                        </button>
                        <button @click="viewProduct(product.produk_id)" class="bg-green-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-green-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="tabler:eye-filled" class="h-3 w-3 sm:h-4 sm:w-4" />
                        </button>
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
            
            <!-- Pagination (Tanpa transition) -->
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

    <!-- Modal: AddProduk -->
    <AddProduk
      v-if="showAddProdukModal"
      :edit-data="editData"
      @close="closeAddProdukModal"
      @saved="handleProdukSaved"
    />

    <!-- Modal: DeleteData -->
    <DeleteData
      v-if="showDeleteModal"
      title="Konfirmasi Hapus"
      :message="deleteMessage"
      @confirm="handleDeleteConfirm"
      @cancel="handleDeleteCancel"
    />

    <!-- Success Modal -->
    <SuccessModal
      v-if="showSuccessModal"
      :message="successMessage"
      @close="closeSuccessModal"
    />
  </div>
</template>

<script setup>
definePageMeta({
  middleware: 'auth' // Menambahkan middleware auth di halaman ini
});

import { ref, computed, watch, onMounted } from 'vue';
import { useProduk } from '@/composables/useProduk';
import { useRouter } from 'vue-router';
import SuccessModal from '@/components/SuccessModal.vue';

const router = useRouter();
const { getProduk, deleteProduk } = useProduk();

const products = ref([]);
const searchQuery = ref('');
const itemsPerPage = ref(5); // Default items per page
const currentPage = ref(1);
const totalPages = ref(1);
const totalItems = ref(0);

// Success modal
const showSuccessModal = ref(false);
const successMessage = ref('');

// Sorting parameters - default to descending by produk_id
const sortField = ref('produk_id');
const sortDirection = ref('desc');

// Modal untuk AddProduk dan DeleteData
const showAddProdukModal = ref(false);
const editData = ref(null);
const showDeleteModal = ref(false);
const deleteMessage = ref("");
const deleteTargetId = ref("");

// Watch: Reset halaman saat melakukan pencarian
watch(searchQuery, () => {
  currentPage.value = 1;
  fetchProducts();
});

// Lifecycle: Fetch data ketika komponen dimounting
onMounted(() => {
  fetchProducts();
});

// Methods fetch data dengan server-side sorting
const fetchProducts = async () => {
  try {
    const sortBy = sortField.value || 'produk_id';
    const sortOrder = sortDirection.value === 'asc' ? 'ASC' : 'DESC';
    
    const data = await getProduk(
      currentPage.value, 
      itemsPerPage.value, 
      searchQuery.value,
      sortBy,
      sortOrder
    );
    
    products.value = data.produk;
    totalPages.value = data.pagination.totalPages;
    totalItems.value = data.pagination.total;
  } catch (error) {
    console.error('Error fetching products:', error);
  }
};

// Show success modal
const showSuccess = (message) => {
  successMessage.value = message;
  showSuccessModal.value = true;
};

const closeSuccessModal = () => {
  showSuccessModal.value = false;
};

// Sorting functions - menggunakan server-side sorting
const sortColumn = (field) => {
  if (sortField.value === field) {
    // Jika field yang sama diklik, ubah arah pengurutan
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc';
  } else {
    // Jika field berbeda, set field baru dan arah ke descending (default)
    sortField.value = field;
    sortDirection.value = 'desc';
  }
  
  // Reset ke halaman pertama dan fetch data baru
  currentPage.value = 1;
  fetchProducts();
};

// Computed properties untuk info entries
const firstItemIndex = computed(() => {
  if (products.value.length === 0) return 0;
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
  
  // Untuk kasus lainnya, tampilkan current page di tengah (jika memungkinkan)
  return [currentPage.value - 1, currentPage.value, currentPage.value + 1];
});

const goToPage = (page) => {
  if (page !== '...') {
    currentPage.value = page;
    fetchProducts();
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    fetchProducts();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    fetchProducts();
  }
};

// Modal handler untuk AddProduk
const openAddProdukModal = () => {
  editData.value = null; // Mode tambah
  showAddProdukModal.value = true;
};

const closeAddProdukModal = () => {
  showAddProdukModal.value = false;
};

const handleProdukSaved = async () => {
  // Refresh data langsung saat event saved dipanggil
  // tanpa menunggu modal success ditutup
  await fetchProducts();
  
  // Modal form akan ditutup oleh event close dari AddProduk
  // Modal success akan muncul dengan pesan yang sesuai di AddProduk
};

// Edit produk
const openEditModal = (product) => {
  editData.value = { ...product }; // Mode edit
  showAddProdukModal.value = true;
};

// Delete produk: tampilkan modal DeleteData dengan pesan dinamis
const deleteProduct = (produk_id) => {
  const prod = products.value.find(p => p.produk_id === produk_id);
  deleteTargetId.value = produk_id;
  deleteMessage.value = `Apakah Anda yakin ingin menghapus produk ${prod ? prod.nama_produk : ''}?`;
  showDeleteModal.value = true;
};

const handleDeleteConfirm = async () => {
  try {
    await deleteProduk(deleteTargetId.value);
    showDeleteModal.value = false;
    
    // Fetch data SEBELUM menampilkan success modal
    await fetchProducts();
    
    // Jika halaman saat ini kosong dan currentPage > 1, kembalikan ke halaman sebelumnya
    if (products.value.length === 0 && currentPage.value > 1) {
      currentPage.value--;
      await fetchProducts();
    }
    
    // Tampilkan success modal setelah data ter-refresh
    showSuccessModal.value = true;
    successMessage.value = "Data produk berhasil dihapus";
  } catch (error) {
    alert(
      error.response && error.response.data && error.response.data.message
        ? error.response.data.message
        : "Gagal menghapus produk."
    );
    showDeleteModal.value = false;
  }
};

const handleDeleteCancel = () => {
  showDeleteModal.value = false;
};

// Detail produk
const viewProduct = (produk_id) => {
  router.push(`/master/detail-produk/${produk_id}`);
};
</script>