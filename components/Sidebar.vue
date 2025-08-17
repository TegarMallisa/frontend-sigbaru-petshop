<template>
  <div
    :class="[
      'flex flex-col shadow-lg relative bg-white', 
      { 
        'w-[70px] h-screen': isSidebarCollapsed && !isMobile, 
        'w-[250px] h-screen': !isSidebarCollapsed && !isMobile,
        'w-[250px] h-screen fixed top-0 left-0 z-50': isMobile
      }
    ]"
    @mouseenter="!isMobile && (isSidebarHovered = true)"
    @mouseleave="!isMobile && handleSidebarMouseLeave()"
  >
    <!-- Header Sidebar -->
    <div class="flex justify-between h-20 p-5 items-center mx-1 sticky top-0 z-10 bg-white">
      <div v-if="!isSidebarCollapsed || isMobile" class="flex items-center space-x-1">
        <img src="/sidebar-logo.png" alt="Logo" class="h-11 -mt-1 object-cover" />
        <img src="/instansi.png" alt="Bambu Runcing" class="h-6 mt-2 object-cover" />
      </div>
      <div
        :class="['cursor-pointer mt-4 text-2xl', { 'ml-auto': !isSidebarCollapsed || isMobile, 'mx-auto': isSidebarCollapsed && !isMobile }]"
        @click="isMobile ? closeMobileMenu() : toggleSidebar()"
      >
        <Icon :name="isMobile ? 'mdi:close' : 'mdi:menu'" />
      </div>
    </div>

    <!-- Menu Items -->
    <div class="flex-1 overflow-y-auto scrollbar-container mb-10">
      <ul class="space-y-1 mt-4 mx-4 text-[15px]">
        <li
          v-for="(item, index) in menuItems"
          :key="item.name"
          class="relative flex flex-col cursor-pointer text-gray-600 mt-1"
          @mouseenter="isSidebarCollapsed && !isMobile ? handleMenuHover(item, index, $event) : null"
          @mouseleave="isSidebarCollapsed && !isMobile ? handleMenuLeave() : null"
        >
          <template v-if="item.submenu && item.submenu.length > 0">
            <!-- Menu with submenu -->
            <div 
              :class="[
                'flex items-center justify-between w-full py-[10px] px-3 rounded-md',
                'hover:bg-[#F7FAFC]',
                { 'bg-gray-100 text-black': hasActiveSubmenu(item) }
              ]" 
              @click="(isSidebarCollapsed && !isMobile) ? null : toggleSubMenu(item)"
            >
              <div class="flex items-center">
                <Icon :name="item.icon" :class="['w-[18px] h-[18px]', getIconColorClass(item)]" />
                <span v-if="!isSidebarCollapsed || isMobile" class="ml-4 text-sm">{{ item.name }}</span>
              </div>
              <div v-if="!isSidebarCollapsed || isMobile" class="ml-2">
                <Icon 
                  name="stash:chevron-right-solid" 
                  :class="[
                    'w-5 h-5 transition-transform duration-300 ease-in-out align-middle',
                    { 
                      'text-[#1434A4]': item.open,
                      'rotate-90': item.open,
                      'rotate-0': !item.open
                    }
                  ]" 
                />
              </div>
            </div>

            <!-- Submenu container -->
            <div 
              v-if="(!isSidebarCollapsed || isMobile) && item.open"
              class="ml-[38px] mt-1 space-y-1 overflow-hidden"
            >
              <div
                v-for="subItem in item.submenu"
                :key="subItem.name"
                class="flex items-center cursor-pointer rounded-md"
              >
                <router-link 
                  :to="subItem.link" 
                  custom
                  v-slot="{ navigate, isActive }"
                >
                  <div 
                    @click="navigate(); isMobile && closeMobileMenu()" 
                    :class="[
                      'flex items-center w-full p-2 transition-colors duration-200 rounded-md',
                      isActive ? 'text-black bg-gray-100' : 'text-gray-600',
                      'hover:bg-gray-50'
                    ]"
                  >
                    <span class="text-[13px]">{{ subItem.name }}</span>
                  </div>
                </router-link>
              </div>
            </div>
          </template>

          <!-- Regular menu without submenu (with tooltip) -->
          <template v-else>
            <router-link
              :to="item.link"
              :class="[
                'flex items-center w-full py-[10px] px-3 rounded-md relative',
                'hover:bg-[#F7FAFC]',
                { 'bg-gray-100 text-black': isActiveRoute(item.link) }
              ]"
              @click="isMobile && closeMobileMenu()"
            >
              <div class="flex items-center">
                <Icon :name="item.icon" :class="['w-[18px] h-[18px]', getIconColorClass(item)]" />
                <span v-if="!isSidebarCollapsed || isMobile" class="ml-4 text-sm">{{ item.name }}</span>
              </div>
            </router-link>
          </template>
        </li>
      </ul>
    </div>

    <!-- Floating Submenu for collapsed sidebar -->
    <div 
      v-if="isSidebarCollapsed && !isMobile && showFloatingSubmenu && activeSubMenu"
      class="absolute left-[70px] bg-white rounded-md shadow-lg py-2 px-1 z-50 min-w-[180px] cursor-pointer"
      :style="{ top: `${subMenuPosition}px` }"
      @mouseenter="handleFloatingSubmenuEnter"
      @mouseleave="handleFloatingSubmenuLeave"
    >
      <div class="font-medium text-sm px-3 py-2 text-gray-700 border-b border-gray-100">
        {{ activeSubMenu.name }}
      </div>
      <ul class="mt-1 space-y-1">
        <li
          v-for="subItem in activeSubMenu.submenu"
          :key="subItem.name"
          class="hover:bg-gray-50 rounded-md"
        >
          <router-link 
            :to="subItem.link" 
            custom
            v-slot="{ navigate, isActive }"
          >
            <div 
              @click="navigate" 
              :class="[
                'flex items-center w-full p-2 transition-colors duration-200 rounded-md',
                isActive ? 'text-black bg-gray-100' : 'text-gray-600'
              ]"
            >
              <span class="text-[13px]">{{ subItem.name }}</span>
            </div>
          </router-link>
        </li>
      </ul>
    </div>
    
    <!-- Tooltip for regular menu items -->
    <div 
      v-if="isSidebarCollapsed && !isMobile && showTooltip && !activeSubMenu"
      class="absolute left-[70px] bg-white rounded-md shadow-md py-1 px-3 z-50"
      :style="{ top: `${tooltipPosition}px` }"
    >
      <div class="text-sm text-gray-700 whitespace-nowrap">
        {{ tooltipText }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import useAuth from '@/composables/useAuth';

// Props untuk mobile view
const props = defineProps({
  isMobile: {
    type: Boolean,
    default: false
  },
  isMobileMenuOpen: {
    type: Boolean,
    default: false
  }
});

// Emits untuk close mobile menu
const emit = defineEmits(['close-mobile-menu']);

const isSidebarCollapsed = ref(false);
const isSidebarHovered = ref(false);
const route = useRoute();

// Untuk submenu flutuante dan tooltip
const showFloatingSubmenu = ref(false);
const activeSubMenu = ref(null);
const activeMenuIndex = ref(null);
const subMenuPosition = ref(0);
const floatingSubmenuHovered = ref(false);
const submenuTimeout = ref(null);

// Untuk tooltip regular menu
const showTooltip = ref(false);
const tooltipText = ref('');
const tooltipPosition = ref(0);
const tooltipTimeout = ref(null);

// Daftar semua menu dengan properti open diset ke false
const rawMenuItems = [
  { 
    name: 'Dashboard', 
    icon: 'iconamoon:store-light', 
    link: '/', 
    iconColor: 'text-blue-900',
    open: false 
  },
  {
    name: 'Data Master',
    icon: 'tdesign:data',
    iconColor: 'text-green-600',
    open: false,
    submenu: [
      { name: 'Produk', icon: 'ix:product', link: '/master/produk' },
      { name: 'Kategori', icon: 'ic:baseline-category', link: '/master/kategori' },
      { name: 'Jenis Keluar', icon: 'lineicons:exit-up', link: '/master/jenis-keluar' },
      { name: 'Satuan', icon: 'fa6-brands:unity', link: '/master/satuan' },
      { name: 'Supplier', icon: 'material-symbols:store', link: '/master/supplier' },
      { name: 'Karyawan', icon: 'clarity:employee-solid', link: '/master/karyawan' }
    ],
  },
  {
    name: 'Transaksi',
    icon: 'uil:transaction',
    iconColor: 'text-purple-500',
    open: false,
    submenu: [
      { name: 'Produk Masuk', link: '/Transaksi/transaksi-masuk' },
      { name: 'Produk Keluar', link: '/Transaksi/transaksi-keluar' }
    ],
  },
  {
    name: 'Laporan',
    icon: 'mdi:report-box-multiple-outline',
    iconColor: 'text-yellow-500',
    open: false,
    submenu: [
      { name: 'Laporan Masuk', link: '/Laporan/laporan-masuk' },
      { name: 'Laporan Keluar', link: '/Laporan/laporan-keluar' },
      { name: 'Laporan Stok', link: '/Laporan/laporan-stok' }
    ],
  },
  { 
    name: 'Produk Expired', 
    icon: 'hugeicons:package-out-of-stock', 
    link: '/ExpiredBatch', 
    iconColor: 'text-red-500',
    open: false 
  },
  { 
    name: 'Stock Opname', 
    icon: 'mdi:report-box-plus-outline', 
    link: '/Stockopname', 
    iconColor: 'text-yellow-500',
    open: false 
  },
  { 
    name: 'User', 
    icon: 'teenyicons:users-outline', 
    link: '/User', 
    iconColor: 'text-indigo-500',
    open: false 
  },
];

const menuItems = ref([]);
const { fetchUser, authUser } = useAuth();
const username = ref('');
const ROLE = ref('');
const roleDisplay = ref('');

// Helper untuk membuat deep clone dari objek
const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};

// Fungsi untuk mempersiapkan menu berdasarkan role
const prepareMenuItems = () => {
  // Buat deep clone dari raw menu items untuk mencegah mutasi
  const clonedMenuItems = deepClone(rawMenuItems);
  
  if (!ROLE.value) return [];
  
  if (ROLE.value === 'karyawan') {
    // Karyawan (Administrator) dapat akses semua menu kecuali Laporan
    menuItems.value = clonedMenuItems.filter(item => item.name !== 'Laporan');
  } 
  else if (ROLE.value === 'owner') {
    // Owner (Pemilik) hanya dapat akses menu spesifik
    const allowedMenus = ['Dashboard', 'Data Master', 'Laporan'];
    menuItems.value = clonedMenuItems.filter(item => allowedMenus.includes(item.name));
    
    // Filter Data Master submenu
    const dataMasterMenu = menuItems.value.find(item => item.name === 'Data Master');
    if (dataMasterMenu) {
      const allowedSubmenus = ['Produk', 'Supplier', 'Karyawan'];
      dataMasterMenu.submenu = dataMasterMenu.submenu.filter(subItem => 
        allowedSubmenus.includes(subItem.name)
      );
    }
    
    // Tambah item ke Laporan untuk owner
    const laporanMenu = menuItems.value.find(item => item.name === 'Laporan');
    if (laporanMenu) {
      laporanMenu.submenu = [
        ...laporanMenu.submenu,
        { name: 'Laporan Produk Expired', link: '/ExpiredBatch' },
        { name: 'Laporan Stock Opname', link: '/Stockopname' }
      ];
    }
  } else {
    // Default untuk role lain
    menuItems.value = clonedMenuItems;
  }
  
  // Check active route dan otomatis buka submenu yang sesuai
  menuItems.value.forEach(item => {
    if (item.submenu && item.submenu.some(subItem => route.path.startsWith(subItem.link))) {
      item.open = true;
    }
  });
};

const toggleSidebar = () => {
  if (!props.isMobile) {
    isSidebarCollapsed.value = !isSidebarCollapsed.value;
    if (isSidebarCollapsed.value) {
      closeFloatingSubmenu();
    }
  }
};

// Function to close mobile menu
const closeMobileMenu = () => {
  emit('close-mobile-menu');
};

const toggleSubMenu = (item) => {
  // Toggle submenu dengan performa yang lebih baik
  item.open = !item.open;
};

const isActiveRoute = (link) => {
  return route.path === link;
};

// Function to check if any submenu item is active
const hasActiveSubmenu = (item) => {
  if (!item.submenu) return false;
  return item.submenu.some(subItem => route.path === subItem.link);
};

const getIconColorClass = (item) => {
  return item.iconColor || '';
};

// Handlers untuk submenu floating dan tooltip
const handleMenuHover = (item, index, event) => {
  // Clear pending timeouts
  if (submenuTimeout.value) {
    clearTimeout(submenuTimeout.value);
    submenuTimeout.value = null;
  }
  
  if (tooltipTimeout.value) {
    clearTimeout(tooltipTimeout.value);
    tooltipTimeout.value = null;
  }
  
  // Hitung posisi berdasarkan elemen DOM
  const menuElement = event.currentTarget;
  const menuRect = menuElement.getBoundingClientRect();
  const position = menuRect.top;
  
  if (item.submenu && item.submenu.length > 0) {
    // Menu dengan submenu
    activeSubMenu.value = item;
    activeMenuIndex.value = index;
    subMenuPosition.value = position;
    showFloatingSubmenu.value = true;
    showTooltip.value = false;
  } else {
    // Menu tanpa submenu, tampilkan tooltip
    tooltipText.value = item.name;
    tooltipPosition.value = position;
    activeSubMenu.value = null;
    showFloatingSubmenu.value = false;
    showTooltip.value = true;
  }
};

const handleMenuLeave = () => {
  if (floatingSubmenuHovered.value) return;
  
  submenuTimeout.value = setTimeout(() => {
    if (!floatingSubmenuHovered.value) {
      closeFloatingSubmenu();
    }
  }, 300);
  
  tooltipTimeout.value = setTimeout(() => {
    showTooltip.value = false;
  }, 150);
};

const handleFloatingSubmenuEnter = () => {
  floatingSubmenuHovered.value = true;
  if (submenuTimeout.value) {
    clearTimeout(submenuTimeout.value);
    submenuTimeout.value = null;
  }
};

const handleFloatingSubmenuLeave = () => {
  floatingSubmenuHovered.value = false;
  closeFloatingSubmenu();
};

const handleSidebarMouseLeave = () => {
  isSidebarHovered.value = false;
  if (isSidebarCollapsed.value) {
    handleMenuLeave();
    showTooltip.value = false;
  }
};

const closeFloatingSubmenu = () => {
  showFloatingSubmenu.value = false;
  showTooltip.value = false;
  activeSubMenu.value = null;
  activeMenuIndex.value = null;
};

// Tutup submenu floating saat sidebar berubah
watch(isSidebarCollapsed, (newValue) => {
  if (!newValue) {
    closeFloatingSubmenu();
  }
});

onMounted(async () => {
  await fetchUser();
  if (authUser.value) {
    username.value = authUser.value.username;
    ROLE.value = authUser.value.ROLE;
    if (ROLE.value === 'karyawan') roleDisplay.value = 'Administrator';
    else if (ROLE.value === 'owner') roleDisplay.value = 'Pemilik';
    else roleDisplay.value = ROLE.value;
    
    // Mempersiapkan menu berdasarkan role
    prepareMenuItems();
  }
});
</script>

<style scoped>
.scrollbar-container {
  overflow-y: hidden;
  position: relative;
  height: calc(100vh - 5rem); /* Height header dikurangi dari total viewport */
}

.scrollbar-container:hover {
  overflow-y: auto;
}

/* Custom scrollbar style */
.scrollbar-container::-webkit-scrollbar {
  width: 7px;
}

.scrollbar-container::-webkit-scrollbar-thumb {
  background-color: #aaa;
  border-radius: 7px;
}

.scrollbar-container::-webkit-scrollbar-track {
  background-color: transparent;
}

.scrollbar-container::-webkit-scrollbar-button {
  display: none;
}

.sidebar-hovered .scrollbar-container::-webkit-scrollbar-thumb {
  background-color: #888;
}

/* Media queries untuk responsive */
@media (max-width: 768px) {
  .scrollbar-container {
    height: calc(100vh - 5rem);
    max-height: calc(100vh - 5rem);
  }
}
</style>