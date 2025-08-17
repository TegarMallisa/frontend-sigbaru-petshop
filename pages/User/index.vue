<!-- pages/User/index.vue -->
<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[260px] sm:h-[240px] flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-8 pt-[85px] sm:pt-0">
      <!-- Title dan Breadcrumb - rata kiri pada semua perangkat -->
      <div class="flex items-center space-x-2 sm:space-x-3 mt-1">
        <Icon name="fa6-solid:user" class="text-white h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
        <div class="flex items-center space-x-2 sm:space-x-4 overflow-hidden">
          <span class="text-white text-[15px] sm:text-lg font-semibold whitespace-nowrap overflow-hidden text-ellipsis">User</span>
          <div class="h-[20px] sm:h-[23px] border-l border-white ml-2 sm:ml-4 flex-shrink-0"></div>
          <Breadcrumb
            :menu="'Data User'"
          />
        </div>
      </div>
      
      <!-- Button Tambah User - pada mobile akan berada di baris kedua tetapi tetap rata kanan -->
      <div class="sm:ml-auto mt-[22px] sm:mt-1 sm:self-auto w-full sm:w-auto flex sm:justify-end">
        <button
          @click="openAddUserModal"
          class="bg-white text-[#1434A4] py-1.5 sm:py-2 px-2 sm:px-2 rounded-md shadow-md font-semibold focus:outline-none flex items-center space-x-1 text-[10px] sm:text-xs transition-transform duration-300 ease-in-out hover:translate-y-[-1px] hover:shadow-lg"
        >
          <Icon name="ic:round-add" class="text-[#1434A4] h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
          <span class="whitespace-nowrap overflow-hidden text-ellipsis"> User</span>
        </button>
      </div>
    </div>

    <!-- Container Utama untuk Content -->
    <div class="relative -mt-[73px] mx-4 sm:mx-8">
      <!-- Tabel User Container -->
      <div class="grid grid-cols-1 gap-3 sm:gap-6">
        <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080] whitespace-nowrap overflow-hidden text-ellipsis">Data User</h2>
          </div>
          <!-- Garis separator yang memenuhi lebar full -->
          <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>

          <!-- Filter & Search -->
          <div class="flex flex-col sm:flex-row justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
            <div class="flex items-center space-x-2 sm:space-x-3 text-gray-700 font-semibold">
              <span class="text-[11px] sm:text-[13px]">Menampilkan:</span>
              <select v-model="itemsPerPage" @change="fetchUsers" class="p-1 outline-none border border-gray-300 rounded-md text-xs sm:text-sm">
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
                placeholder="Cari user..."
                class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full sm:w-auto"
                @input="fetchUsers"
              />
            </div>
          </div>

          <!-- Tabel User dengan thead yang memenuhi lebar full -->
          <div class="-mx-4 sm:-mx-8 overflow-x-auto">
            <div class="min-w-full">
              <table class="min-w-full border-collapse table-auto">
                <thead>
                  <tr class="bg-[rgb(247,250,252)] text-left">
                    <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      No
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[80px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('user_id')">
                        <span class="min-w-[40px] whitespace-nowrap overflow-hidden text-ellipsis">ID User</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'user_id' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'user_id' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[100px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('nama')">
                        <span class="min-w-[30px] whitespace-nowrap overflow-hidden text-ellipsis">Nama</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'nama' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'nama' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[100px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('username')">
                        <span class="min-w-[50px] whitespace-nowrap overflow-hidden text-ellipsis">Username</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'username' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'username' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[120px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('email')">
                        <span class="min-w-[30px] whitespace-nowrap overflow-hidden text-ellipsis">Email</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'email' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'email' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[100px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('no_whatsapp')">
                        <span class="min-w-[60px] whitespace-nowrap overflow-hidden text-ellipsis">No. Whatsapp</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'no_whatsapp' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'no_whatsapp' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap max-w-[80px]">
                      <div class="flex items-center cursor-pointer overflow-hidden" @click="sortColumn('ROLE')">
                        <span class="min-w-[30px] whitespace-nowrap overflow-hidden text-ellipsis">Role</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'ROLE' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'ROLE' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 text-center whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="users.length === 0">
                    <td colspan="8" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                      Data Belum Tersedia
                    </td>
                  </tr>
                  <tr v-for="(user, index) in sortedUsers" :key="user.user_id" class="hover:bg-gray-50">
                    <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ user.user_id }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ user.nama || '-' }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ user.username }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ user.email }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ user.no_whatsapp || '-' }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ user.ROLE }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm">
                      <div class="flex space-x-1 sm:space-x-2 justify-center">
                        <button @click="editUser(user)" class="bg-blue-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-blue-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="ic:sharp-edit" class="h-3 w-3 sm:h-4 sm:w-4" />
                        </button>
                        <button @click="openDeleteModal(user.user_id)" class="bg-red-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-red-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="ic:sharp-delete" class="h-3 w-3 sm:h-4 sm:w-4" />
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
            
            <!-- Pagination (Yang sudah dimodifikasi tanpa transition) -->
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

    <!-- Modal: AddUser -->
    <AddUser
      v-if="showAddUserModal"
      :editData="selectedUser"
      @close="closeAddUserModal"
      @saved="handleUserSaved"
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
import { useUser } from '@/composables/useUser';
import { useRouter } from 'vue-router';
import SuccessModal from '@/components/SuccessModal.vue';

const router = useRouter();
const { getAllUsers, deleteUser } = useUser();

const users = ref([]);
const searchQuery = ref('');
const itemsPerPage = ref(5);
const currentPage = ref(1);
const totalPages = ref(1);
const totalItems = ref(0);

// Success modal
const showSuccessModal = ref(false);
const successMessage = ref('');

// Sorting parameters
const sortField = ref('');
const sortDirection = ref('asc');

// Modal states
const showAddUserModal = ref(false);
const selectedUser = ref(null);
const showDeleteModal = ref(false);
const deleteMessage = ref("");
const deleteTargetId = ref("");

// Watch effects
watch(searchQuery, () => {
  currentPage.value = 1;
  fetchUsers();
});

watch(itemsPerPage, () => {
  currentPage.value = 1;
  fetchUsers();
});

// Fetch users data
const fetchUsers = async () => {
  try {
    const data = await getAllUsers(currentPage.value, itemsPerPage.value, searchQuery.value);
    users.value = data.users;
    totalPages.value = data.pagination.totalPages;
    totalItems.value = data.pagination.total;
  } catch (error) {
    console.error("Error fetching users:", error);
  }
};

// Sorting function
const sortColumn = (field) => {
  if (sortField.value === field) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc';
  } else {
    sortField.value = field;
    sortDirection.value = 'asc';
  }
};

// Computed properties
const sortedUsers = computed(() => {
  if (!sortField.value) return users.value;
  
  return [...users.value].sort((a, b) => {
    let comparison = 0;
    
    if (sortField.value === 'user_id') {
      const numA = parseInt(a[sortField.value].replace(/\D/g, ''));
      const numB = parseInt(b[sortField.value].replace(/\D/g, ''));
      comparison = numA - numB;
    } else {
      const valA = a[sortField.value]?.toLowerCase() || '';
      const valB = b[sortField.value]?.toLowerCase() || '';
      if (valA < valB) comparison = -1;
      if (valA > valB) comparison = 1;
    }
    
    return sortDirection.value === 'asc' ? comparison : -comparison;
  });
});

const firstItemIndex = computed(() => {
  if (users.value.length === 0) return 0;
  return (currentPage.value - 1) * itemsPerPage.value + 1;
});

const lastItemIndex = computed(() => {
  const lastIndex = currentPage.value * itemsPerPage.value;
  return Math.min(lastIndex, totalItems.value);
});

const paginationRange = computed(() => {
  if (totalPages.value <= 3) {
    return [...Array(totalPages.value)].map((_, i) => i + 1);
  }
  
  if (currentPage.value === 1) {
    return [1, 2, 3];
  }
  
  if (currentPage.value === totalPages.value) {
    return [totalPages.value - 2, totalPages.value - 1, totalPages.value];
  }
  
  return [currentPage.value - 1, currentPage.value, currentPage.value + 1];
});

// Pagination methods
const goToPage = (page) => {
  if (page !== '...') {
    currentPage.value = page;
    fetchUsers();
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    fetchUsers();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    fetchUsers();
  }
};

// Modal handlers
const openAddUserModal = () => {
  selectedUser.value = null;
  showAddUserModal.value = true;
};

const closeAddUserModal = () => {
  showAddUserModal.value = false;
  selectedUser.value = null;
};

const handleUserSaved = async () => {
  await fetchUsers();
};

// Success modal handlers
const closeSuccessModal = () => {
  showSuccessModal.value = false;
};

const editUser = (user) => {
  selectedUser.value = { ...user };
  showAddUserModal.value = true;
};

const openDeleteModal = (user_id) => {
  const user = users.value.find(u => u.user_id === user_id);
  deleteTargetId.value = user_id;
  deleteMessage.value = `Apakah Anda yakin ingin menghapus user ${user ? user.username : ''}?`;
  showDeleteModal.value = true;
};

const handleDeleteConfirm = async () => {
  try {
    await deleteUser(deleteTargetId.value);
    showDeleteModal.value = false;
    
    // Fetch data sebelum menampilkan modal sukses
    await fetchUsers();
    
    // Jika halaman kosong dan halaman lebih dari 1, kembali ke halaman sebelumnya
    if (users.value.length === 0 && currentPage.value > 1) {
      currentPage.value--;
      await fetchUsers();
    }
    
    // Tampilkan success modal
    showSuccessModal.value = true;
    successMessage.value = "User berhasil dihapus!";
  } catch (error) {
    alert(
      error.response && error.response.data && error.response.data.message
        ? error.response.data.message
        : "Gagal menghapus user."
    );
    showDeleteModal.value = false;
  }
};

const handleDeleteCancel = () => {
  showDeleteModal.value = false;
};

onMounted(() => {
  fetchUsers();
});
</script>