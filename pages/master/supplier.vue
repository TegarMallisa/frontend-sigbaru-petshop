<!-- pages/master/supplier.vue -->
<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[260px] sm:h-[240px] flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-8 pt-[85px] sm:pt-0">
      <!-- Title dan Breadcrumb - rata kiri pada semua perangkat -->
      <div class="flex items-center space-x-2 sm:space-x-3 mt-1">
        <Icon name="ic:baseline-business" class="text-white h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
        <div class="flex items-center space-x-2 sm:space-x-4 overflow-hidden">
          <span class="text-white text-base sm:text-lg font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Supplier</span>
          <div class="h-[20px] sm:h-[23px] border-l border-white ml-2 sm:ml-4 flex-shrink-0"></div>
          <Breadcrumb
            :menu="'Data Master'"
            :pathSubMenu="'/master/supplier'"
            :subMenu="'Data Supplier'"
          />
        </div>
      </div>
      
      <!-- Button Tambah Supplier - pada mobile akan berada di baris kedua tetapi tetap rata kanan -->
      <div class="sm:ml-auto mt-[22px] sm:mt-1 sm:self-auto w-full sm:w-auto flex sm:justify-end">
        <button
          @click="openAddSupplierModal"
          class="bg-white text-[#1434A4] py-1.5 sm:py-2 px-2 sm:px-2 rounded-md shadow-md font-semibold focus:outline-none flex items-center space-x-1 text-[10px] sm:text-xs transition-transform duration-300 ease-in-out hover:translate-y-[-1px] hover:shadow-lg"
        >
          <Icon name="ic:round-add" class="text-[#1434A4] h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
          <span class="whitespace-nowrap overflow-hidden text-ellipsis"> Supplier</span>
        </button>
      </div>
    </div>

    <!-- Container Utama untuk Content -->
    <div class="relative -mt-[73px] mx-4 sm:mx-8">
      <!-- Tabel Supplier Container -->
      <div class="grid grid-cols-1 gap-3 sm:gap-6">
        <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080] whitespace-nowrap overflow-hidden text-ellipsis">Data Supplier</h2>
          </div>
          <!-- Garis separator yang memenuhi lebar full -->
          <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>

          <!-- Filter & Search -->
          <div class="flex flex-col sm:flex-row justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
            <div class="flex items-center space-x-2 sm:space-x-3 text-gray-700 font-semibold">
              <span class="text-[11px] sm:text-[13px]">Menampilkan:</span>
              <select v-model="itemsPerPage" @change="fetchSupplier" class="p-1 outline-none border border-gray-300 rounded-md text-xs sm:text-sm">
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
                placeholder="Cari supplier..."
                class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full sm:w-auto"
                @input="fetchSupplier"
              />
            </div>
          </div>

          <!-- Tabel Supplier dengan thead yang memenuhi lebar full -->
          <div class="-mx-4 sm:-mx-8 overflow-x-auto">
            <div class="min-w-full">
              <table class="min-w-full border-collapse table-auto">
                <thead>
                  <tr class="bg-[rgb(247,250,252)] text-left">
                    <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      No
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[100px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('supplier_id')">
                        <span class="min-w-[60px] whitespace-nowrap overflow-hidden text-ellipsis">ID Supplier</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'supplier_id' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'supplier_id' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[120px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('nama_supplier')">
                        <span class="min-w-[60px] whitespace-nowrap overflow-hidden text-ellipsis">Nama Supplier</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'nama_supplier' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'nama_supplier' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[120px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('alamat_supplier')">
                        <span class="min-w-[60px] whitespace-nowrap overflow-hidden text-ellipsis">Alamat Supplier</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'alamat_supplier' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'alamat_supplier' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[80px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('telepon_supplier')">
                        <span class="min-w-[40px] whitespace-nowrap overflow-hidden text-ellipsis">Telepon</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'telepon_supplier' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'telepon_supplier' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 text-center whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="supplierList.length === 0">
                    <td colspan="6" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                      Data Belum Tersedia
                    </td>
                  </tr>
                  <tr v-for="(supplier, index) in sortedSuppliers" :key="supplier.supplier_id" class="hover:bg-gray-50">
                    <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ supplier.supplier_id }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ supplier.nama_supplier }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ supplier.alamat_supplier }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ supplier.telepon_supplier }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm">
                      <div class="flex space-x-1 sm:space-x-2 justify-center">
                        <button @click="editSupplier(supplier)" class="bg-blue-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-blue-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="tabler:edit" class="h-3 w-3 sm:h-4 sm:w-4" />
                        </button>
                        <button @click="deleteSupplierAction(supplier.supplier_id)" class="bg-red-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-red-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="tabler:trash" class="h-3 w-3 sm:h-4 sm:w-4" />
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

    <!-- Modal: AddSupplier -->
    <AddSupplier
      v-if="showAddSupplierModal"
      :edit-data="editData"
      @close="closeAddSupplierModal"
      @saved="handleSupplierSaved"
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
import { useSupplier } from '@/composables/useSupplier';
import SuccessModal from '@/components/SuccessModal.vue';

const { getSupplierFilter, deleteSupplier } = useSupplier();

const supplierList = ref([]);
const searchQuery = ref('');
const itemsPerPage = ref(5);
const currentPage = ref(1);
const totalPages = ref(1);
const totalItems = ref(0);

// Sorting parameters
const sortField = ref('');
const sortDirection = ref('asc');

// Modal untuk AddSupplier dan DeleteData
const showAddSupplierModal = ref(false);
const editData = ref(null);
const showDeleteModal = ref(false);
const deleteMessage = ref("");
const deleteTargetId = ref("");

// Success modal
const showSuccessModal = ref(false);
const successMessage = ref('');

// Watch: Reset halaman saat melakukan pencarian
watch(searchQuery, () => {
  currentPage.value = 1;
  fetchSupplier();
});

// Lifecycle: Fetch data ketika komponen dimounting
onMounted(() => {
  fetchSupplier();
});

// Methods fetch data
const fetchSupplier = async () => {
  try {
    const data = await getSupplierFilter(currentPage.value, itemsPerPage.value, searchQuery.value, 'Aktif');
    supplierList.value = data.supplier;
    totalPages.value = data.pagination.totalPages;
    totalItems.value = data.pagination.total || data.supplier.length;
  } catch (error) {
    console.error('Error fetching suppliers:', error);
  }
};

// Sorting functions
const sortColumn = (field) => {
  if (sortField.value === field) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc';
  } else {
    sortField.value = field;
    sortDirection.value = 'asc';
  }
};

// Computed untuk mengurutkan supplier berdasarkan kolom terpilih
const sortedSuppliers = computed(() => {
  if (!sortField.value) return supplierList.value;
  
  return [...supplierList.value].sort((a, b) => {
    let comparison = 0;
    
    // Sorting berdasarkan jenis data
    if (sortField.value === 'supplier_id') {
      // Ekstrak angka dari ID supplier (asumsikan format S001, S002, dll)
      const numA = parseInt(a[sortField.value].replace(/\D/g, ''));
      const numB = parseInt(b[sortField.value].replace(/\D/g, ''));
      comparison = numA - numB;
    } 
    else {
      // Sort berdasarkan teks untuk nama, alamat, dan telepon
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
  if (supplierList.value.length === 0) return 0;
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

// Pagination methods
const goToPage = (page) => {
  if (page !== '...') {
    currentPage.value = page;
    fetchSupplier();
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    fetchSupplier();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    fetchSupplier();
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

// Modal handler untuk AddSupplier
const openAddSupplierModal = () => {
  editData.value = null; // Mode tambah
  showAddSupplierModal.value = true;
};

// Modal handler untuk edit supplier
const editSupplier = (supplier) => {
  editData.value = { ...supplier }; // Mode edit
  showAddSupplierModal.value = true;
};

const closeAddSupplierModal = () => {
  showAddSupplierModal.value = false;
};

const handleSupplierSaved = async () => {
  // Refresh data langsung saat event saved dipanggil
  await fetchSupplier();
  
  // Modal form akan ditutup oleh event close dari AddSupplier
  // Modal success akan muncul dengan pesan yang sesuai di AddSupplier
};

// Delete supplier: tampilkan modal DeleteData dengan pesan dinamis
const deleteSupplierAction = (supplier_id) => {
  const supplier = supplierList.value.find(s => s.supplier_id === supplier_id);
  deleteTargetId.value = supplier_id;
  deleteMessage.value = `Apakah Anda yakin ingin menghapus supplier ${supplier ? supplier.nama_supplier : ''}?`;
  showDeleteModal.value = true;
};

const handleDeleteConfirm = async () => {
  try {
    await deleteSupplier(deleteTargetId.value);
    showDeleteModal.value = false;
    
    // Fetch data SEBELUM menampilkan success modal
    await fetchSupplier();
    
    // Jika halaman saat ini kosong dan currentPage > 1, kembalikan ke halaman sebelumnya
    if (supplierList.value.length === 0 && currentPage.value > 1) {
      currentPage.value--;
      await fetchSupplier();
    }
    
    // Tampilkan success modal setelah data ter-refresh
    showSuccessModal.value = true;
    successMessage.value = "Berhasil Hapus Supplier";
  } catch (error) {
    alert(
      error.response && error.response.data && error.response.data.message
        ? error.response.data.message
        : "Gagal menghapus supplier."
    );
    showDeleteModal.value = false;
  }
};

const handleDeleteCancel = () => {
  showDeleteModal.value = false;
};
</script>