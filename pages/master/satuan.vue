<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[260px] sm:h-[240px] flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-8 pt-[85px] sm:pt-0">
      <!-- Title dan Breadcrumb - rata kiri pada semua perangkat -->
      <div class="flex items-center space-x-2 sm:space-x-3 mt-1">
        <Icon name="fa6-brands:unity" class="text-white h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
        <div class="flex items-center space-x-2 sm:space-x-4 overflow-hidden">
          <span class="text-white text-base sm:text-lg font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Satuan</span>
          <div class="h-[20px] sm:h-[23px] border-l border-white ml-2 sm:ml-4 flex-shrink-0"></div>
          <Breadcrumb
            :menu="'Data Master'"
            :pathSubMenu="'/master/satuan'"
            :subMenu="'Data Satuan'"
          />
        </div>
      </div>
      
      <!-- Button Tambah Satuan - pada mobile akan berada di baris kedua tetapi tetap rata kanan -->
      <div class="sm:ml-auto mt-[22px] sm:mt-1 sm:self-auto w-full sm:w-auto flex sm:justify-end">
        <button
          @click="openAddSatuanModal"
          class="bg-white text-[#1434A4] py-1.5 sm:py-2 px-2 sm:px-2 rounded-md shadow-md font-semibold focus:outline-none flex items-center space-x-1 text-[10px] sm:text-xs transition-transform duration-300 ease-in-out hover:translate-y-[-1px] hover:shadow-lg"
        >
          <Icon name="ic:round-add" class="text-[#1434A4] h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
          <span class="whitespace-nowrap overflow-hidden text-ellipsis"> Satuan</span>
        </button>
      </div>
    </div>

    <!-- Container Utama untuk Content -->
    <div class="relative -mt-[73px] mx-4 sm:mx-8">
      <!-- Tabel Satuan Container -->
      <div class="grid grid-cols-1 gap-3 sm:gap-6">
        <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080] whitespace-nowrap overflow-hidden text-ellipsis">Data Satuan</h2>
          </div>
          <!-- Garis separator yang memenuhi lebar full -->
          <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>

          <!-- Filter & Search -->
          <div class="flex flex-col sm:flex-row justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
            <div class="flex items-center space-x-2 sm:space-x-3 text-gray-700 font-semibold">
              <span class="text-[11px] sm:text-[13px]">Menampilkan:</span>
              <select v-model="itemsPerPage" @change="fetchSatuan" class="p-1 outline-none border border-gray-300 rounded-md text-xs sm:text-sm">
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
                placeholder="Cari satuan..."
                class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full sm:w-auto"
                @input="fetchSatuan"
              />
            </div>
          </div>

          <!-- Tabel Satuan dengan thead yang memenuhi lebar full -->
          <div class="-mx-4 sm:-mx-8 overflow-x-auto">
            <div class="min-w-full">
              <table class="min-w-full border-collapse table-auto">
                <thead>
                  <tr class="bg-[rgb(247,250,252)] text-left">
                    <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">No</th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[120px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('satuan_id')">
                        <span class="min-w-[60px] whitespace-nowrap overflow-hidden text-ellipsis">ID Satuan</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'satuan_id' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'satuan_id' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[120px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('nama_satuan')">
                        <span class="min-w-[60px] whitespace-nowrap overflow-hidden text-ellipsis">Nama Satuan</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'nama_satuan' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'nama_satuan' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 text-center whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="satuanList.length === 0">
                    <td colspan="4" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                      Data Belum Tersedia
                    </td>
                  </tr>
                  <tr v-for="(satuan, index) in sortedSatuan" :key="satuan.satuan_id" class="hover:bg-gray-50">
                    <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ satuan.satuan_id }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ satuan.nama_satuan }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm">
                      <div class="flex space-x-1 sm:space-x-2 justify-center">
                        <button @click="openEditModal(satuan)" class="bg-blue-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-blue-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="tabler:edit" class="h-3 w-3 sm:h-4 sm:w-4" />
                        </button>
                        <button @click="deleteSatuanAction(satuan.satuan_id)" class="bg-red-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-red-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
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

    <!-- Modal: AddSatuan -->
    <AddSatuan
      v-if="showAddSatuanModal"
      :edit-data="editData"
      @close="closeAddSatuanModal"
      @saved="handleSatuanSaved"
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
import { useSatuan } from '@/composables/useSatuan';
import SuccessModal from '@/components/SuccessModal.vue';

const { getSatuanFilter, deleteSatuan } = useSatuan();

const satuanList = ref([]);
const searchQuery = ref('');
const itemsPerPage = ref(5);
const currentPage = ref(1);
const totalPages = ref(1);
const totalItems = ref(0);

// Sorting parameters
const sortField = ref('');
const sortDirection = ref('asc');

// Modal untuk AddSatuan dan DeleteData
const showAddSatuanModal = ref(false);
const editData = ref(null);
const showDeleteModal = ref(false);
const deleteMessage = ref("");
const deleteTargetId = ref("");

// Success modal
const showSuccessModal = ref(false);
const successMessage = ref('');

// Watch untuk reset halaman saat pencarian
watch(searchQuery, () => {
  currentPage.value = 1;
  fetchSatuan();
});

// Lifecycle hook
onMounted(() => {
  fetchSatuan();
});

// Fetch data satuan
const fetchSatuan = async () => {
  try {
    const data = await getSatuanFilter(currentPage.value, itemsPerPage.value, searchQuery.value);
    satuanList.value = data.satuan;
    totalPages.value = data.pagination.totalPages;
    totalItems.value = data.pagination.total;
  } catch (error) {
    console.error('Error fetching satuan:', error);
  }
};

// Success modal methods
const showSuccess = (message) => {
  successMessage.value = message;
  showSuccessModal.value = true;
};

const closeSuccessModal = () => {
  showSuccessModal.value = false;
};

// Sorting functions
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

// Computed untuk data tersortir
const sortedSatuan = computed(() => {
  if (!sortField.value) return satuanList.value;
  
  return [...satuanList.value].sort((a, b) => {
    let comparison = 0;
    
    // Sorting berdasarkan jenis data
    if (sortField.value === 'satuan_id') {
      // Ekstrak angka dari ID satuan (asumsikan format S001, S002, dll)
      const numA = parseInt(a[sortField.value].replace(/\D/g, ''));
      const numB = parseInt(b[sortField.value].replace(/\D/g, ''));
      comparison = numA - numB;
    } else {
      // Sort berdasarkan huruf untuk nama
      const valA = a[sortField.value]?.toLowerCase() || '';
      const valB = b[sortField.value]?.toLowerCase() || '';
      if (valA < valB) comparison = -1;
      if (valA > valB) comparison = 1;
    }
    
    // Reverse order jika descending
    return sortDirection.value === 'asc' ? comparison : -comparison;
  });
});

// Computed untuk info entries
const firstItemIndex = computed(() => {
  if (satuanList.value.length === 0) return 0;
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
    fetchSatuan();
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    fetchSatuan();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    fetchSatuan();
  }
};

// Modal handlers
const openAddSatuanModal = () => {
  editData.value = null; // Mode tambah
  showAddSatuanModal.value = true;
};

const closeAddSatuanModal = () => {
  showAddSatuanModal.value = false;
};

const handleSatuanSaved = async () => {
  // Refresh data langsung saat event saved dipanggil
  await fetchSatuan();
  
  // Modal form akan ditutup oleh event close dari AddSatuan
  // SuccessModal akan ditampilkan dari dalam komponen AddSatuan
};

const openEditModal = (satuan) => {
  editData.value = { ...satuan }; // Mode edit
  showAddSatuanModal.value = true;
};

// Delete satuan: tampilkan modal DeleteData dengan pesan dinamis
const deleteSatuanAction = (satuan_id) => {
  const satuanItem = satuanList.value.find(item => item.satuan_id === satuan_id);
  deleteTargetId.value = satuan_id;
  deleteMessage.value = `Apakah Anda yakin ingin menghapus satuan ${satuanItem ? satuanItem.nama_satuan : ''}?`;
  showDeleteModal.value = true;
};

const handleDeleteConfirm = async () => {
  try {
    await deleteSatuan(deleteTargetId.value);
    showDeleteModal.value = false;
    
    // Fetch data SEBELUM menampilkan success modal
    await fetchSatuan();
    
    // Jika halaman saat ini kosong dan currentPage > 1, kembalikan ke halaman sebelumnya
    if (satuanList.value.length === 0 && currentPage.value > 1) {
      currentPage.value--;
      await fetchSatuan();
    }
    
    // Tampilkan success modal setelah data ter-refresh
    showSuccessModal.value = true;
    successMessage.value = "Data Satuan Berhasil Dihapus";
  } catch (error) {
    alert(
      error.response && error.response.data && error.response.data.message
        ? error.response.data.message
        : "Gagal menghapus satuan."
    );
    showDeleteModal.value = false;
  }
};

const handleDeleteCancel = () => {
  showDeleteModal.value = false;
};
</script>