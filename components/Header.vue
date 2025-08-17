<template>
  <div class="flex justify-between items-center h-[60px] sm:h-[70px] md:h-[80px] px-3 sm:px-5 md:px-8 bg-transparent border-b border-gray-300 border-opacity-20"
       @mouseleave="autoHideDropdowns">
    <!-- Menu icon for mobile -->
    <div class="md:hidden cursor-pointer">
      <Icon name="mdi:menu" class="text-white text-xl sm:text-2xl" @click="$emit('toggle-mobile-menu')" />
    </div>
    
    <!-- Kanan: Notifikasi, Profil dan Dropdown -->
    <div class="relative flex items-center space-x-2 sm:space-x-4 ml-auto">
      <!-- Icon Notifikasi -->
      <div class="cursor-pointer relative" ref="notificationContainer">
        <div @click="toggleNotification" class="flex items-center">
          <Icon name="mingcute:notification-fill" class="text-white text-lg sm:text-xl align-middle" />
          <!-- Badge untuk jumlah notifikasi yang belum dibaca -->
          <div v-if="unreadCount > 0" class="absolute -top-1.5 sm:-top-2 -right-1.5 sm:-right-2 bg-red-500 text-white text-[10px] sm:text-xs rounded-full h-4 sm:h-5 min-w-[16px] sm:min-w-[20px] flex items-center justify-center px-1">
            {{ unreadCount > 99 ? '99+' : unreadCount }}
          </div>
        </div>

        <!-- Dropdown Notifikasi -->
        <div 
          v-show="isNotificationOpen" 
          class="fixed inset-x-3 sm:absolute sm:inset-x-auto sm:right-0 mt-2 sm:w-80 md:w-96 bg-white rounded-md shadow-lg notification-menu z-50"
          @mouseenter="keepNotificationOpen"
          @mouseleave="hideNotification"
        >
          <!-- Pointer Triangle -->
          <div class="dropdown-pointer"></div>
          
          <!-- Header Notifikasi -->
          <div class="flex justify-between items-center border-b p-2 sm:p-3 border-gray-200">
            <h3 class="font-semibold text-sm sm:text-base text-gray-700">Notifikasi</h3>
            <!-- Tombol Edit -->
            <button v-if="!isEditMode" @click="toggleEditMode" class="text-[10px] sm:text-xs text-blue-600 hover:text-blue-800">
              Edit
            </button>
            <button v-else @click="toggleEditMode" class="text-[10px] sm:text-xs text-gray-600 hover:text-gray-800">
              Batal
            </button>
          </div>
          
          <!-- Opsi Bulk Action (muncul hanya dalam mode edit) -->
          <div v-if="isEditMode" class="flex justify-between items-center p-1.5 sm:p-2 bg-gray-50 border-b border-gray-200">
            <div class="flex items-center">
              <input
                type="checkbox"
                :checked="allSelected"
                @change="toggleSelectAll"
                class="mr-1.5 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4 text-blue-600 rounded"
              />
              <span class="text-[10px] sm:text-xs text-gray-600">Pilih Semua</span>
            </div>
            <div class="flex space-x-1 sm:space-x-2">
              <button 
                @click="markSelectedAsRead" 
                class="text-[10px] sm:text-xs text-blue-600 hover:text-blue-800"
                :disabled="selectedNotifications.length === 0"
                :class="{'opacity-50 cursor-not-allowed': selectedNotifications.length === 0}"
              >
                Tandai Telah Dibaca
              </button>
              <div class="h-3 sm:h-4 border-r border-gray-300"></div>
              <button 
                @click="deleteSelected" 
                class="text-[10px] sm:text-xs text-red-600 hover:text-red-800"
                :disabled="selectedNotifications.length === 0"
                :class="{'opacity-50 cursor-not-allowed': selectedNotifications.length === 0}"
              >
                Hapus
              </button>
            </div>
          </div>
          
          <!-- List Notifikasi -->
          <div class="notification-list max-h-[250px] sm:max-h-[350px] overflow-y-auto">
            <div v-if="isLoadingNotifikasi" class="p-3 sm:p-4 text-center text-gray-500 text-xs sm:text-sm">
              <span>Memuat notifikasi...</span>
            </div>
            <div v-else-if="notifikasiList.length === 0" class="p-3 sm:p-4 text-center text-gray-500 text-xs sm:text-sm">
              <span>Tidak ada notifikasi</span>
            </div>
            <div 
              v-else
              v-for="item in notifikasiList" 
              :key="item.notifikasi_id"
              class="border-b border-gray-100 hover:bg-gray-50 transition-colors p-2 sm:p-3 relative flex"
              :class="{ 'bg-blue-50': !item.is_read }"
            >
              <!-- Checkbox (muncul hanya dalam mode edit) -->
              <div v-if="isEditMode" class="mr-2 sm:mr-3 flex items-center">
                <input
                  type="checkbox"
                  v-model="selectedNotifications"
                  :value="item.notifikasi_id"
                  class="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 rounded"
                />
              </div>
              
              <!-- Konten Notifikasi -->
              <div class="flex-1">
                <!-- Titik Indikator Belum Dibaca -->
                <div 
                  v-if="!item.is_read" 
                  class="absolute top-2 sm:top-3 right-2 sm:right-3 h-1.5 sm:h-2 w-1.5 sm:w-2 rounded-full bg-blue-500"
                ></div>
                
                <div @click="handleNotificationClick(item)" class="cursor-pointer">
                  <h4 class="font-medium text-xs sm:text-sm" :class="{'text-blue-700': !item.is_read, 'text-gray-800': item.is_read}">
                    {{ item.judul }}
                  </h4>
                  <p class="text-[11px] sm:text-[13px] text-gray-600 mt-0.5 sm:mt-1">{{ item.pesan }}</p>
                  <p class="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">{{ formatDate(item.tanggal_dibuat) }}</p>
                </div>
                
                <!-- Aksi individual (muncul hanya jika tidak dalam mode edit) -->
                <div v-if="!isEditMode" class="flex mt-1.5 sm:mt-2 justify-end space-x-2">
                  <button 
                    v-if="!item.is_read"
                    @click="markAsRead(item.notifikasi_id)" 
                    class="text-[10px] sm:text-xs text-blue-600 hover:underline"
                  >
                    Tandai Dibaca
                  </button>
                  <button 
                    @click="deleteNotifikasi(item.notifikasi_id)" 
                    class="text-[10px] sm:text-xs text-red-600 hover:underline"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Gambar Profil User -->
      <div class="profile-container" ref="profileContainer">
        <img 
          src="/public/profil-web.png" 
          alt="User Profile" 
          class="h-8 w-8 sm:h-10 sm:w-10 md:h-11 md:w-11 rounded-full object-cover cursor-pointer border border-white border-opacity-25 shadow-md"
          @click="toggleDropdown"
          @mouseenter="showDropdown"
        />

        <!-- Dropdown Menu -->
        <div 
          v-show="isDropdownOpen" 
          class="absolute right-0 mt-2 w-40 sm:w-44 md:w-48 bg-white rounded-md shadow-lg dropdown-menu z-50"
          @mouseenter="keepDropdownOpen"
          @mouseleave="hideDropdown"
        >
          <!-- Pointer Triangle -->
          <div class="dropdown-pointer"></div>
          
          <!-- Profil Info -->
          <div class="flex items-center p-3 sm:p-4 space-x-2 sm:space-x-3">
            <img src="/public/profil-web.png" alt="User Profile" class="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover" />
            <div>
              <div class="text-xs sm:text-sm font-semibold">{{ username }}</div>
              <div class="text-[10px] sm:text-xs text-gray-500">{{ roleDisplay }}</div>
            </div>
          </div>

          <!-- Menu Options -->
          <ul class="py-1 sm:py-2">
            <li @click="showLogoutConfirmation" class="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-100 cursor-pointer flex items-center">
              <Icon name="mdi:logout" class="text-gray-600 mr-2 text-sm" />
              Logout
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <!-- Component Konfirmasi Logout menggunakan Teleport -->
  <Teleport to="body">
    <ConfirmationLogout 
      v-if="isLogoutConfirmationVisible" 
      @confirm="handleLogout" 
      @cancel="hideLogoutConfirmation" 
    />
  </Teleport>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from 'vue';
import { useRouter } from 'vue-router';
import useAuth from '@/composables/useAuth';
import { useNotifikasi } from '@/composables/useNotifikasi';

// Mengambil data user dan fungsi logout dari composable
const { logout, fetchUser, authUser } = useAuth();
const router = useRouter();

// Menambahkan emit untuk toggle mobile menu
const emit = defineEmits(['toggle-mobile-menu']);

// Mengambil fungsi notifikasi
const {
  getNotifikasi,
  getUnreadCount,
  readAndRedirect,
  markAllAsRead: markAllNotificationsAsRead,
  deleteNotifikasi: deleteNotificationAPI,
  deleteAllNotifikasi: deleteAllNotificationsAPI
} = useNotifikasi();

// State untuk notifikasi
const notifikasiList = ref([]);
const unreadCount = ref(0);
const isLoadingNotifikasi = ref(false);
const isEditMode = ref(false);
const selectedNotifications = ref([]);

// State untuk logout confirmation
const isLogoutConfirmationVisible = ref(false);

// State untuk dropdown
const isDropdownOpen = ref(false);
const isNotificationOpen = ref(false);
const username = ref('');
const role = ref('');
const roleDisplay = ref('');
const profileContainer = ref(null);
const notificationContainer = ref(null);
let dropdownTimeout = null;
let notificationTimeout = null;
let isProfileHovered = false;
let isDropdownHovered = false;
let isNotificationHovered = false;

// Computed property untuk cek apakah semua notifikasi dipilih
const allSelected = computed(() => {
  return notifikasiList.value.length > 0 && selectedNotifications.value.length === notifikasiList.value.length;
});

// Toggle mode edit
const toggleEditMode = () => {
  isEditMode.value = !isEditMode.value;
  selectedNotifications.value = []; // Reset seleksi saat toggle mode edit
};

// Toggle pilih semua notifikasi
const toggleSelectAll = () => {
  if (selectedNotifications.value.length === notifikasiList.value.length) {
    selectedNotifications.value = [];
  } else {
    selectedNotifications.value = notifikasiList.value.map(n => n.notifikasi_id);
  }
};

// Tandai notifikasi yang dipilih sebagai telah dibaca
const markSelectedAsRead = async () => {
  if (selectedNotifications.value.length === 0) return;
  
  try {
    isLoadingNotifikasi.value = true;
    
    // Panggil API untuk setiap notifikasi yang dipilih
    const promises = selectedNotifications.value.map(id => readAndRedirect(id, null));
    await Promise.all(promises);
    
    // Update status di array lokal
    selectedNotifications.value.forEach(id => {
      const index = notifikasiList.value.findIndex(n => n.notifikasi_id === id);
      if (index !== -1) {
        notifikasiList.value[index].is_read = 1;
      }
    });
    
    // Reset seleksi dan perbarui unread count
    selectedNotifications.value = [];
    await refreshUnreadCount();
    
    isLoadingNotifikasi.value = false;
  } catch (error) {
    console.error('Error marking selected notifications as read:', error);
    isLoadingNotifikasi.value = false;
  }
};

// Hapus notifikasi yang dipilih
const deleteSelected = async () => {
  if (selectedNotifications.value.length === 0) return;
  
  try {
    isLoadingNotifikasi.value = true;
    
    // Panggil API untuk setiap notifikasi yang dipilih
    const promises = selectedNotifications.value.map(id => deleteNotificationAPI(id));
    await Promise.all(promises);
    
    // Hapus dari array lokal
    notifikasiList.value = notifikasiList.value.filter(n => !selectedNotifications.value.includes(n.notifikasi_id));
    
    // Reset seleksi dan perbarui unread count
    selectedNotifications.value = [];
    await refreshUnreadCount();
    
    isLoadingNotifikasi.value = false;
  } catch (error) {
    console.error('Error deleting selected notifications:', error);
    isLoadingNotifikasi.value = false;
  }
};

// Fungsi untuk memuat daftar notifikasi
const loadNotifications = async () => {
  isLoadingNotifikasi.value = true;
  try {
    const data = await getNotifikasi();
    notifikasiList.value = data.notifikasi;
    unreadCount.value = data.unreadCount;
  } catch (error) {
    console.error('Error loading notifications:', error);
  } finally {
    isLoadingNotifikasi.value = false;
  }
};

// Fungsi untuk memperbarui jumlah notifikasi yang belum dibaca
const refreshUnreadCount = async () => {
  try {
    unreadCount.value = await getUnreadCount();
  } catch (error) {
    console.error('Error refreshing unread count:', error);
  }
};

// Fungsi untuk menampilkan dropdown saat hover
const showDropdown = () => {
  clearTimeout(dropdownTimeout);
  isProfileHovered = true;
  isDropdownOpen.value = true;
  
  // Jika notifikasi terbuka, tutup
  if (isNotificationOpen.value) {
    isNotificationOpen.value = false;
  }
};

// Fungsi untuk menyembunyikan dropdown dengan delay
const hideDropdown = () => {
  isDropdownHovered = false;
  dropdownTimeout = setTimeout(() => {
    if (!isProfileHovered && !isDropdownHovered) {
      isDropdownOpen.value = false;
    }
  }, 100);
};

// Fungsi untuk toggle notification
const toggleNotification = () => {
  if (isNotificationOpen.value) {
    isNotificationOpen.value = false;
    // Reset edit mode when closing notification
    isEditMode.value = false;
    selectedNotifications.value = [];
  } else {
    isNotificationOpen.value = true;
    // Jika dropdown profil terbuka, tutup
    if (isDropdownOpen.value) {
      isDropdownOpen.value = false;
    }
    // Load notifikasi ketika dibuka
    loadNotifications();
  }
};

// Fungsi untuk menjaga notification tetap terbuka
const keepNotificationOpen = () => {
  clearTimeout(notificationTimeout);
  isNotificationHovered = true;
};

// Fungsi untuk menyembunyikan notification
const hideNotification = () => {
  isNotificationHovered = false;
  notificationTimeout = setTimeout(() => {
    if (!isNotificationHovered) {
      isNotificationOpen.value = false;
      // Reset edit mode when closing notification
      isEditMode.value = false;
      selectedNotifications.value = [];
    }
  }, 100);
};

// Fungsi untuk menyembunyikan semua dropdown saat cursor berada di area lain
const autoHideDropdowns = () => {
  isProfileHovered = false;
  if (!isDropdownHovered) {
    dropdownTimeout = setTimeout(() => {
      isDropdownOpen.value = false;
    }, 100);
  }
  
  if (!isNotificationHovered) {
    notificationTimeout = setTimeout(() => {
      isNotificationOpen.value = false;
      // Reset edit mode when closing notification
      isEditMode.value = false;
      selectedNotifications.value = [];
    }, 100);
  }
};

// Fungsi untuk menjaga dropdown tetap terbuka
const keepDropdownOpen = () => {
  clearTimeout(dropdownTimeout);
  isDropdownHovered = true;
};

// Toggle fungsi untuk dropdown (saat klik)
const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
  
  // Jika notifikasi terbuka, tutup
  if (isNotificationOpen.value) {
    isNotificationOpen.value = false;
    // Reset edit mode when closing notification
    isEditMode.value = false;
    selectedNotifications.value = [];
  }
};

// Fungsi untuk menangani klik pada notifikasi
const handleNotificationClick = async (notification) => {
  // Jika dalam mode edit, jangan navigasi ketika mengklik notifikasi
  if (isEditMode.value) return;
  
  try {
    const result = await readAndRedirect(notification.notifikasi_id, notification.redirect_url);
    if (result.success) {
      // Perbarui status di array lokal
      const index = notifikasiList.value.findIndex(n => n.notifikasi_id === notification.notifikasi_id);
      if (index !== -1) {
        notifikasiList.value[index].is_read = 1;
      }
      
      // Perbarui unread count
      refreshUnreadCount();
      
      // Tutup dropdown notifikasi
      isNotificationOpen.value = false;
      
      // Navigasi ke halaman yang ditentukan
      router.push(result.redirectUrl);
    }
  } catch (error) {
    console.error('Error handling notification click:', error);
  }
};

// Fungsi untuk menandai notifikasi sebagai dibaca
const markAsRead = async (notifikasiId) => {
  try {
    await readAndRedirect(notifikasiId, null);
    
    // Update notifikasi di array lokal
    const index = notifikasiList.value.findIndex(n => n.notifikasi_id === notifikasiId);
    if (index !== -1) {
      notifikasiList.value[index].is_read = 1;
    }
    
    // Perbarui unread count
    refreshUnreadCount();
  } catch (error) {
    console.error('Error marking notification as read:', error);
  }
};

// Fungsi untuk menghapus notifikasi
const deleteNotifikasi = async (notifikasiId) => {
  try {
    await deleteNotificationAPI(notifikasiId);
    
    // Hapus dari array lokal
    const index = notifikasiList.value.findIndex(n => n.notifikasi_id === notifikasiId);
    if (index !== -1) {
      // Jika notifikasi belum dibaca, kurangi unread count
      if (!notifikasiList.value[index].is_read) {
        unreadCount.value = Math.max(0, unreadCount.value - 1);
      }
      
      // Hapus dari array
      notifikasiList.value.splice(index, 1);
    }
  } catch (error) {
    console.error('Error deleting notification:', error);
  }
};

// Format tanggal
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  const now = new Date();
  const diffInMs = now - date;
  const diffInHours = diffInMs / (1000 * 60 * 60);
  const diffInDays = diffInHours / 24;
  
  if (diffInHours < 1) {
    return 'Baru saja';
  } else if (diffInHours < 24) {
    return `${Math.floor(diffInHours)} jam yang lalu`;
  } else if (diffInDays < 7) {
    return `${Math.floor(diffInDays)} hari yang lalu`;
  } else {
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  }
};

// Fungsi untuk menampilkan konfirmasi logout
const showLogoutConfirmation = () => {
  isLogoutConfirmationVisible.value = true;
  isDropdownOpen.value = false; // Tutup dropdown saat konfirmasi muncul
};

// Fungsi untuk menyembunyikan konfirmasi logout
const hideLogoutConfirmation = () => {
  isLogoutConfirmationVisible.value = false;
};

// Fungsi untuk logout
const handleLogout = () => {
  isLogoutConfirmationVisible.value = false;
  logout(); // Logout tanpa reload dan redirect langsung ke halaman login
};

// Cleanup resource pada saat komponen di-unmount
onUnmounted(() => {
  if (dropdownTimeout) {
    clearTimeout(dropdownTimeout);
  }
  if (notificationTimeout) {
    clearTimeout(notificationTimeout);
  }
});

// Mengambil data user dan jumlah notifikasi saat komponen dimuat
onMounted(async () => {
  try {
    await fetchUser(); // Memanggil fetchUser untuk mendapatkan data user
    if (authUser.value) {
      username.value = authUser.value.username;  
      role.value = authUser.value.ROLE;  // Ubah dari .role menjadi .ROLE
      
      // Set role display berdasarkan role user
      roleDisplay.value = role.value === 'karyawan' ? 'Administrator' : role.value === 'owner' ? 'Pemilik' : role.value;
    }
    // Ambil jumlah notifikasi yang belum dibaca
    await refreshUnreadCount();
    
    // Set interval untuk memeriksa notifikasi baru setiap 5 menit (300000 ms)
    const notificationInterval = setInterval(refreshUnreadCount, 300000);
    
    // Cleanup interval saat komponen di-unmount
    onUnmounted(() => {
      clearInterval(notificationInterval);
    });
  } catch (error) {
    console.error('Error initializing header component:', error);
  }
});

// Reset selected notifications when edit mode is turned off
watch(isEditMode, (newValue) => {
  if (!newValue) {
    selectedNotifications.value = [];
  }
});
</script>

<style scoped>
/* Styling untuk Dropdown */
.dropdown-menu {
  transition: all 0.3s ease;
  opacity: 0;
  transform: translateY(-10px);
  animation: fadeIn 0.3s ease forwards;
  top: 100%; /* Menjaga dropdown berada tepat di bawah elemen induk */
  right: 0;
  margin-top: 12px; /* Memberikan jarak dari profil ke dropdown, lebih kecil di mobile */
  z-index: 50;
  position: absolute;
}

.notification-menu {
  transition: all 0.3s ease;
  opacity: 0;
  transform: translateY(-10px);
  animation: fadeIn 0.3s ease forwards;
  top: 60px; /* Jarak dari header pada mobile */
  z-index: 50;
}

@media (min-width: 640px) {
  .dropdown-menu {
    margin-top: 15px; /* Lebih besar di layar yang lebih besar */
  }
  
  .notification-menu {
    position: absolute;
    top: 100%; /* Menyesuaikan kembali ke posisi relatif terhadap parent di desktop */
    margin-top: 15px;
  }
}

/* Dropdown pointer (bubble chat style) */
.dropdown-pointer {
  position: absolute;
  top: -6px; /* Posisi di atas dropdown, lebih kecil di mobile */
  right: 10px; /* Posisi di kanan, sejajar dengan avatar */
  width: 12px;
  height: 12px;
  background-color: white;
  transform: rotate(45deg);
  border-radius: 2px;
  z-index: -1; /* Memastikan berada di belakang konten dropdown */
  box-shadow: -2px -2px 5px rgba(0,0,0,0.05);
  display: none; /* Hidden on mobile since we're using fixed positioning */
}

@media (min-width: 640px) {
  .dropdown-pointer {
    display: block; /* Show on larger screens */
    top: -8px;
    right: 12px;
    width: 16px;
    height: 16px;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Container untuk profile dan dropdown */
.profile-container {
  position: relative;
}

/* Scrollbar styling untuk notifikasi */
.notification-list::-webkit-scrollbar {
  width: 4px;
}

@media (min-width: 640px) {
  .notification-list::-webkit-scrollbar {
    width: 6px;
  }
}

.notification-list::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.notification-list::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 10px;
}

.notification-list::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* Styling untuk checkbox */
input[type="checkbox"] {
  cursor: pointer;
}

/* Styling untuk tombol yang disabled */
button:disabled {
  cursor: not-allowed;
}
</style>