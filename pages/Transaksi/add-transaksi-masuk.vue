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
            :pathSubMenu="'/Transaksi/transaksi-masuk'"
            :subMenu="'Transaksi Masuk'"
            :pathSubSubMenu="'/Transaksi/add-transaksi-masuk'"
            :subSubMenu="'Tambah Transaksi Masuk'"
          />
        </div>
      </div>
      
      <!-- Mobile version (rearranged elements) -->
      <div class="flex flex-col sm:hidden w-full -mt-3">
        <!-- Breadcrumb di atas pada mobile -->
        <div class="flex items-center mb-5">
          <Breadcrumb
            :menu="'Transaksi'"
            :pathSubMenu="'/Transaksi/transaksi-masuk'"
            :subMenu="'Transaksi Masuk'"
            :pathSubSubMenu="'/Transaksi/add-transaksi-masuk'"
            :subSubMenu="'Tambah Transaksi Masuk'"
          />
        </div>
        <!-- Title pada mobile -->
        <div class="flex items-center">
          <Icon name="fa-solid:sign-in-alt" class="text-white h-5 w-5 flex-shrink-0" />
          <span class="text-white text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis ml-2">Transaksi Masuk</span>
        </div>
      </div>
    </div>

    <!-- Container Utama untuk Content -->
    <div class="relative -mt-[73px] mx-4 sm:mx-8">
      <!-- Container Form -->
      <div class="grid grid-cols-1 gap-3 sm:gap-6">
        <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-visible relative z-10">
          <div class="mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Tambah Transaksi Masuk</h2>
          </div>
          <!-- Garis separator yang memenuhi lebar full -->
          <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>
          
          <!-- Form Grid - Responsive -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div>
              <label class="block text-[11px] sm:text-[13px] font-semibold text-gray-700">ID Transaksi</label>
              <input v-model="form.id_masuk" type="text" class="mt-1 w-full p-1.5 sm:p-2 border text-xs sm:text-sm border-gray-300 rounded-md disabled:bg-gray-100" disabled>
            </div>
            <div>
              <label class="block text-[11px] sm:text-[13px] font-semibold text-gray-700">Tanggal Masuk</label>
              <div class="relative">
                <input 
                  v-model="form.tanggal_masuk" 
                  type="date" 
                  :max="maxDate" 
                  class="mt-1 w-full p-1.5 sm:p-2 border text-xs sm:text-sm border-gray-300 rounded-md"
                >
                <div class="absolute top-0 bottom-0 right-0 flex items-center pointer-events-none pr-2 sm:pr-3">
                  <Icon name="heroicons:calendar" class="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                </div>
              </div>
            </div>
            <div>
              <label class="block text-[11px] sm:text-[13px] font-semibold text-gray-700">Penerima</label>
              <div class="relative">
                <div 
                  class="mt-1 flex items-center text-xs sm:text-sm justify-between cursor-pointer border border-gray-300 rounded-md w-full shadow-sm py-1.5 sm:py-2 px-2 sm:px-3"
                  :class="{ 'ring-2 ring-blue-500 border-blue-500': isKaryawanOpen }"
                  @click="toggleKaryawanDropdown"
                >
                  <span class="truncate" :class="{ 'text-gray-400': !form.karyawan_id }">
                    {{ selectedKaryawanName || 'Pilih Penerima' }}
                  </span>
                  <Icon 
                    name="heroicons:chevron-down-20-solid"
                    class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 transition-transform duration-200"
                    :class="{ 'transform rotate-180': isKaryawanOpen }"
                  />
                </div>

                <!-- Karyawan dropdown -->
                <div
                  v-show="isKaryawanOpen"
                  class="absolute z-[9999] mt-1 w-full bg-white border border-gray-300 rounded-md shadow-xl flex flex-col"
                  style="max-height: 180px;"
                >
                  <!-- Search box -->
                  <div class="px-2 py-1 border-b border-gray-200 flex-shrink-0">
                    <div class="flex items-center gap-2">
                      <button
                        v-show="!showKaryawanSearch"
                        @click.stop="activateKaryawanSearch"
                        class="text-gray-400 hover:text-gray-600 p-1 rounded-md"
                      >
                        <Icon name="heroicons:magnifying-glass-20-solid" class="w-3 h-3 sm:w-4 sm:h-4 align-middle" />
                      </button>
                      <input
                        v-show="showKaryawanSearch"
                        ref="karyawanSearchInput"
                        v-model="karyawanSearchQuery"
                        type="text"
                        placeholder="Cari penerima..."
                        class="flex-1 px-2 py-1 m-1 text-[11px] sm:text-[13px] border-none bg-transparent focus:ring-0"
                        @blur="handleKaryawanSearchBlur"
                      />
                    </div>
                  </div>
                  
                  <!-- Karyawan list -->
                  <div class="overflow-y-auto flex-grow" style="max-height: 250px;">
                    <div
                      v-for="karyawan in filteredKaryawanList"
                      :key="karyawan.karyawan_id"
                      class="px-3 sm:px-4 py-1.5 sm:py-2 hover:bg-blue-50 cursor-pointer text-[11px] sm:text-[13px]"
                      @mousedown="selectKaryawan(karyawan)"
                    >
                      {{ karyawan.nama_karyawan }}
                    </div>
                    <div v-if="filteredKaryawanList.length === 0" class="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-500">
                      {{ karyawanSearchQuery ? 'Penerima tidak ditemukan' : 'Tidak ada data penerima' }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <label class="block text-[11px] sm:text-[13px] font-semibold text-gray-700">Supplier</label>
              <div class="relative">
                <div 
                  class="mt-1 flex items-center text-xs sm:text-sm justify-between cursor-pointer border border-gray-300 rounded-md w-full shadow-sm py-1.5 sm:py-2 px-2 sm:px-3"
                  :class="{ 'ring-2 ring-blue-500 border-blue-500': isSupplierOpen }"
                  @click="toggleSupplierDropdown"
                >
                  <span class="truncate" :class="{ 'text-gray-400': !form.supplier_id }">
                    {{ selectedSupplierName || 'Pilih Supplier' }}
                  </span>
                  <Icon 
                    name="heroicons:chevron-down-20-solid"
                    class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 transition-transform duration-200"
                    :class="{ 'transform rotate-180': isSupplierOpen }"
                  />
                </div>

                <!-- Supplier dropdown -->
                <div
                  v-show="isSupplierOpen"
                  class="absolute z-[9999] mt-1 w-full bg-white border border-gray-300 rounded-md shadow-xl flex flex-col"
                  style="max-height: 180px;"
                >
                  <!-- Search box -->
                  <div class="px-2 py-1 border-b border-gray-200 flex-shrink-0">
                    <div class="flex items-center gap-2">
                      <button
                        v-show="!showSupplierSearch"
                        @click.stop="activateSupplierSearch"
                        class="text-gray-400 hover:text-gray-600 p-1 rounded-md"
                      >
                        <Icon name="heroicons:magnifying-glass-20-solid" class="w-3 h-3 sm:w-4 sm:h-4 align-middle" />
                      </button>
                      <input
                        v-show="showSupplierSearch"
                        ref="supplierSearchInput"
                        v-model="supplierSearchQuery"
                        type="text"
                        placeholder="Cari supplier..."
                        class="flex-1 px-2 py-1 m-1 text-[11px] sm:text-[13px] border-none bg-transparent focus:ring-0"
                        @blur="handleSupplierSearchBlur"
                      />
                    </div>
                  </div>
                  
                  <!-- Supplier list -->
                  <div class="overflow-y-auto flex-grow" style="max-height: 250px;">
                    <div
                      v-for="supplier in filteredSupplierList"
                      :key="supplier.supplier_id"
                      class="px-3 sm:px-4 py-1.5 sm:py-2 hover:bg-blue-50 cursor-pointer text-[11px] sm:text-[13px]"
                      @mousedown="selectSupplier(supplier)"
                    >
                      {{ supplier.nama_supplier }}
                    </div>
                    <div v-if="filteredSupplierList.length === 0" class="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-500">
                      {{ supplierSearchQuery ? 'Supplier tidak ditemukan' : 'Tidak ada data supplier' }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            @click="showAddProductModal" 
            class="ml-auto px-3 sm:px-4 py-1 bg-blue-600 h-8 sm:h-9 text-white text-xs sm:text-sm rounded-md hover:bg-blue-700 flex items-center mt-3 sm:mt-4"
          >
            <Icon name="ic:round-add" class="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
            Produk Masuk
          </button>
        </div>
      </div>

      <!-- Container Table (hanya ditampilkan jika ada produk) -->
      <div v-if="temporaryData.length > 0" class="grid grid-cols-1 gap-3 sm:gap-6 mt-3 sm:mt-6 mb-6 sm:mb-9">
        <div class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Tabel Produk Masuk</h2>
          </div>
          <!-- Garis separator yang memenuhi lebar full -->
          <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>
          <div class="-mx-4 sm:-mx-8 overflow-x-auto">
            <div class="min-w-full">
              <table class="min-w-full border-collapse table-auto">
                <thead>
                  <tr class="bg-[rgb(247,250,252)] text-left">
                    <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('id_produk')">
                        <span>ID Produk</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'id_produk' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'id_produk' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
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
                      <div class="flex items-center cursor-pointer" @click="sortColumn('satuan')">
                        <span>Satuan</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'satuan' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'satuan' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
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
                      <div class="flex items-center cursor-pointer" @click="sortColumn('harga_beli')">
                        <span>Harga Beli</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'harga_beli' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'harga_beli' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('sub_total')">
                        <span>Subtotal</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'sub_total' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'sub_total' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 text-center whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, index) in sortedProducts" :key="index" class="hover:bg-gray-50">
                    <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ item.id_produk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.nama_produk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.satuan }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ formatDate(item.tanggal_expired) }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.jumlah_masuk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">Rp. {{ item.harga_beli.toLocaleString('id-ID') }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">Rp. {{ item.sub_total.toLocaleString('id-ID') }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm">
                      <div class="flex space-x-1 sm:space-x-2 justify-center">
                        <button @click="editProduct(index)" class="bg-blue-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-blue-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="tabler:edit" class="h-3 w-3 sm:h-4 sm:w-4" />
                        </button>
                        <button @click="deleteProduct(index)" class="bg-red-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-red-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="tabler:trash" class="h-3 w-3 sm:h-4 sm:w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Total & Buttons (responsive layout) -->
          <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-4 sm:mt-6 gap-3 sm:gap-0">
            <!-- Total di atas buttons pada mobile, di kanan pada desktop -->
            <div class="order-1 sm:order-2 text-center sm:text-right">
              <div class="text-lg sm:text-xl font-bold text-[#000080] py-2 sm:py-3">
                Total: Rp. {{ total.toLocaleString('id-ID') }}
              </div>
            </div>
            
            <!-- Buttons di bawah total pada mobile, di kiri pada desktop -->
            <div class="order-2 sm:order-1 flex flex-col sm:flex-row gap-2 sm:gap-4">
              <button @click="showConfirmDialog" class="bg-green-500 text-white px-4 sm:px-5 py-2 sm:py-[9px] text-xs sm:text-sm rounded-md hover:bg-green-600 w-full sm:w-auto">
                Simpan Transaksi
              </button>
              <button @click="cancelTransaction" class="bg-gray-500 text-white px-4 sm:px-5 py-2 sm:py-[9px] text-xs sm:text-sm rounded-md hover:bg-gray-600 w-full sm:w-auto">
                Batal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Product Modal -->
    <AddProdukMasuk 
      v-if="showModal"
      :produkList="produkList"
      :editData="editData"
      @close="closeModal"
      @save="handleSaveProduct"
    />
    
    <!-- Success Modal -->
    <SuccessTransaksiMasuk
      v-if="showSuccessModal"
      :expBatchDetails="expBatchDetails"
      :idMasuk="form.id_masuk"
      @close="closeSuccessModal"
    />

    <!-- Konfirmasi Modal -->
    <KonfirmasiTransaksi
      v-if="showConfirmModal"
      message="Apakah anda yakin ingin menyimpan transaksi masuk ini?"
      :isLoading="isSubmitting"
      @confirm="confirmSubmitTransaction"
      @cancel="cancelConfirmDialog"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue';
import { useTransaksiMasuk } from '@/composables/useTransaksiMasuk';
import { useRouter } from 'vue-router';

definePageMeta({
  middleware: 'auth' // Menambahkan middleware auth di halaman ini
});

const router = useRouter();
const { getNextIdMasuk, getKaryawan, getSupplier, getProduk, createTransaksiMasuk } = useTransaksiMasuk();

const form = ref({
  id_masuk: '',
  tanggal_masuk: new Date().toISOString().split('T')[0], // Set tanggal hari ini secara default
  karyawan_id: '',
  supplier_id: '',
  total: 0
});

const temporaryData = ref([]);
const showModal = ref(false);
const editData = ref(null);
const editIndex = ref(-1);
const maxDate = ref(new Date().toISOString().split('T')[0]);

// Konfirmasi modal
const showConfirmModal = ref(false);
const isSubmitting = ref(false); // State untuk loading button

// Sorting
const sortField = ref('');
const sortDirection = ref('asc');

// Data untuk success modal
const showSuccessModal = ref(false);
const expBatchDetails = ref([]);

// Data lists
const karyawanList = ref([]);
const supplierList = ref([]);
const produkList = ref([]);

// Karyawan dropdown
const isKaryawanOpen = ref(false);
const showKaryawanSearch = ref(false);
const karyawanSearchQuery = ref('');
const karyawanSearchInput = ref(null);
const selectedKaryawanName = computed(() => {
  const selected = karyawanList.value.find(k => k.karyawan_id === form.value.karyawan_id);
  return selected ? selected.nama_karyawan : '';
});

// Supplier dropdown
const isSupplierOpen = ref(false);
const showSupplierSearch = ref(false);
const supplierSearchQuery = ref('');
const supplierSearchInput = ref(null);
const selectedSupplierName = computed(() => {
  const selected = supplierList.value.find(s => s.supplier_id === form.value.supplier_id);
  return selected ? selected.nama_supplier : '';
});

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
};

// Computed total
const total = computed(() => {
  return temporaryData.value.reduce((sum, item) => sum + item.sub_total, 0);
});

// Filtering for dropdowns
const filteredKaryawanList = computed(() => {
  if (!karyawanSearchQuery.value) return karyawanList.value;
  const query = karyawanSearchQuery.value.toLowerCase();
  return karyawanList.value.filter(k => k.nama_karyawan.toLowerCase().includes(query));
});

const filteredSupplierList = computed(() => {
  if (!supplierSearchQuery.value) return supplierList.value;
  const query = supplierSearchQuery.value.toLowerCase();
  return supplierList.value.filter(s => s.nama_supplier.toLowerCase().includes(query));
});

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

// Computed untuk produk yang sudah diurutkan
const sortedProducts = computed(() => {
  if (!sortField.value) return temporaryData.value;
  
  return [...temporaryData.value].sort((a, b) => {
    let comparison = 0;
    
    // Sorting berdasarkan jenis data
    if (['jumlah_masuk', 'harga_beli', 'sub_total'].includes(sortField.value)) {
      // Sort berdasarkan angka
      comparison = a[sortField.value] - b[sortField.value];
    } 
    else if (sortField.value === 'tanggal_expired') {
      const dateA = new Date(a[sortField.value]);
      const dateB = new Date(b[sortField.value]);
      comparison = dateA - dateB;
    }
    else {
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

// Karyawan dropdown methods
const toggleKaryawanDropdown = () => {
  isKaryawanOpen.value = !isKaryawanOpen.value;
  if (isKaryawanOpen.value) {
    karyawanSearchQuery.value = '';
    showKaryawanSearch.value = false;
    // Close supplier dropdown
    isSupplierOpen.value = false;
  }
};

const activateKaryawanSearch = async () => {
  showKaryawanSearch.value = true;
  await nextTick();
  karyawanSearchInput.value.focus();
};

const handleKaryawanSearchBlur = () => {
  if (karyawanSearchQuery.value.trim() === '') {
    showKaryawanSearch.value = false;
  }
};

const selectKaryawan = (karyawan) => {
  form.value.karyawan_id = karyawan.karyawan_id;
  isKaryawanOpen.value = false;
};

// Supplier dropdown methods
const toggleSupplierDropdown = () => {
  isSupplierOpen.value = !isSupplierOpen.value;
  if (isSupplierOpen.value) {
    supplierSearchQuery.value = '';
    showSupplierSearch.value = false;
    // Close karyawan dropdown
    isKaryawanOpen.value = false;
  }
};

const activateSupplierSearch = async () => {
  showSupplierSearch.value = true;
  await nextTick();
  supplierSearchInput.value.focus();
};

const handleSupplierSearchBlur = () => {
  if (supplierSearchQuery.value.trim() === '') {
    showSupplierSearch.value = false;
  }
};

const selectSupplier = (supplier) => {
  form.value.supplier_id = supplier.supplier_id;
  isSupplierOpen.value = false;
};

// Modal handling
const showAddProductModal = () => {
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  editData.value = null;
  editIndex.value = -1;
};

const closeSuccessModal = () => {
  showSuccessModal.value = false;
  router.push('/Transaksi/transaksi-masuk');
};

// Product handling
const handleSaveProduct = (data) => {
  if (editIndex.value >= 0) {
    temporaryData.value[editIndex.value] = data;
  } else {
    temporaryData.value.push(data);
  }
  closeModal();
};

const editProduct = (index) => {
  editData.value = temporaryData.value[index];
  editIndex.value = index;
  showModal.value = true;
};

const deleteProduct = (index) => {
  temporaryData.value.splice(index, 1);
};

// Konfirmasi handling
const showConfirmDialog = () => {
  showConfirmModal.value = true;
};

const cancelConfirmDialog = () => {
  showConfirmModal.value = false;
};

const confirmSubmitTransaction = () => {
  submitTransaction();
};

// Transaction handling
const submitTransaction = async () => {
  isSubmitting.value = true; // Set loading state
  
  try {
    const payload = {
      ...form.value,
      total: total.value,
      details: temporaryData.value.map(item => ({
        produk_id: item.produk_id,
        jumlah_masuk: item.jumlah_masuk,
        harga_beli: item.harga_beli,
        tanggal_expired: item.tanggal_expired
      }))
    };

    const response = await createTransaksiMasuk(payload);
    
    // Set data untuk success modal
    if (response && response.exp_batch_details) {
      expBatchDetails.value = response.exp_batch_details;
      // Tambahkan ID transaksi saat menampilkan modal sukses
      showConfirmModal.value = false; // Tutup modal konfirmasi
      showSuccessModal.value = true;
    } else {
      showConfirmModal.value = false; // Tutup modal konfirmasi
      router.push('/Transaksi/transaksi-masuk');
    }
  } catch (error) {
    console.error('Error submitting transaction:', error);
  } finally {
    isSubmitting.value = false; // Reset loading state
  }
};

const cancelTransaction = () => {
  router.push('/Transaksi/transaksi-masuk');
};

// Initialization
onMounted(async () => {
  form.value.id_masuk = (await getNextIdMasuk()).next_id_masuk;
  karyawanList.value = await getKaryawan();
  supplierList.value = await getSupplier();
  produkList.value = await getProduk();
  
  // Close any open dropdowns when clicking outside
  document.addEventListener('click', (event) => {
    if (isKaryawanOpen.value && !event.target.closest('.relative')) {
      isKaryawanOpen.value = false;
    }
    if (isSupplierOpen.value && !event.target.closest('.relative')) {
      isSupplierOpen.value = false;
    }
  });
});
</script>

<style scoped>
/* Animasi untuk transisi tampilan */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Untuk menghilangkan tombol spinner di input type="date" pada beberapa browser */
input[type="date"]::-webkit-calendar-picker-indicator {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}
</style>