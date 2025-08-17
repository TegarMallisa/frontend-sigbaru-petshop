<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[245px] sm:h-[240px] flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-8 pt-[85px] sm:pt-0">
      <!-- Title dan Breadcrumb - Untuk tampilan desktop tetap seperti aslinya -->
      <div class="hidden sm:flex items-center space-x-2 sm:space-x-3 mt-1">
        <Icon name="mingcute:inventory-fill" class="text-white h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
        <div class="flex items-center space-x-2 sm:space-x-4 overflow-hidden">
          <span class="text-white text-[15px] sm:text-lg font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
            {{ ROLE === 'owner' ? 'Laporan Stock Opname' : 'Stock Opname' }}
          </span>
          <div class="h-[20px] sm:h-[23px] border-l border-white ml-2 sm:ml-4 flex-shrink-0"></div>
          <Breadcrumb
            v-if="ROLE === 'owner'"
            :menu="'Laporan'"
            :pathSubMenu="'/Laporan/stockopname'"
            :subMenu="'Laporan Stock Opname'"
          />
          <Breadcrumb
            v-else
            :menu="'Stock Opname'"
          />
        </div>
      </div>
      
      <!-- Mobile version (rearranged elements) -->
      <div class="flex flex-col sm:hidden w-full -mt-3">
        <!-- Breadcrumb di atas pada mobile -->
        <div class="flex items-center mb-5">
          <Breadcrumb
            v-if="ROLE === 'owner'"
            :menu="'Laporan'"
            :pathSubMenu="'/Laporan/stockopname'"
            :subMenu="'Laporan Stock Opname'"
          />
          <Breadcrumb
            v-else
            :menu="'Stock Opname'"
          />
        </div>
        <!-- Title dan Button pada baris yang sama untuk mobile -->
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <Icon name="mingcute:inventory-fill" class="text-white h-5 w-5 flex-shrink-0" />
            <span class="text-white text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
              {{ ROLE === 'owner' ? 'Laporan Stock Opname' : 'Stock Opname' }}
            </span>
          </div>
          <!-- Button Add untuk non-owner saja -->
          <button
            v-if="ROLE !== 'owner'"
            @click="goToAddStockOpname"
            class="bg-white text-[#1434A4] py-1.5 px-2 rounded-md shadow-md font-semibold focus:outline-none flex items-center space-x-1 text-[10px] transition-transform duration-300 ease-in-out hover:translate-y-[-1px] hover:shadow-lg"
          >
            <Icon name="ic:round-add" class="text-[#1434A4] h-3 w-3" />
            <span>Stock Opname</span>
          </button>
        </div>
      </div>
      
      <!-- Button Desktop - Add untuk non-owner saja -->
      <div class="hidden sm:flex sm:ml-auto mt-1 sm:self-auto sm:w-auto sm:justify-end">
        <button
          v-if="ROLE !== 'owner'"
          @click="goToAddStockOpname"
          class="bg-white text-[#1434A4] py-2 px-2 rounded-md shadow-md font-semibold focus:outline-none flex items-center space-x-1 text-xs transition-transform duration-300 ease-in-out hover:translate-y-[-1px] hover:shadow-lg"
        >
          <Icon name="ic:round-add" class="text-[#1434A4] h-4 w-4" />
          <span>Stock Opname</span>
        </button>
      </div>
    </div>

    <!-- Container Periode untuk Role Owner -->
    <div v-if="ROLE === 'owner'" class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 -mt-[73px] mx-4 sm:mx-8 rounded-md">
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
            @click="printStockOpname"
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
    <div class="relative" :class="[
      ROLE === 'owner' ? 'mx-4 sm:mx-8' : '-mt-[73px] mx-4 sm:mx-8',
      ROLE === 'owner' ? 'mt-6 mb-9' : ''
    ]">
      <!-- Tabel Stock Opname Container -->
      <div class="grid grid-cols-1 gap-3 sm:gap-6">
        <div v-if="ROLE !== 'owner' || (ROLE === 'owner' && dataVisible)" class="bg-white shadow-md px-4 sm:px-8 py-4 sm:py-5 rounded-md overflow-hidden">
          <div class="flex justify-between items-center mb-3 sm:mb-4">
            <h2 class="text-base sm:text-lg font-semibold text-[#000080]">Tabel Stock Opname</h2>
          </div>
          <!-- Garis separator yang memenuhi lebar full -->
          <div class="border-t border-gray-300 mb-3 sm:mb-4 -mx-4 sm:-mx-8"></div>

          <!-- Filter & Search - Responsive Layout -->
          <div class="flex flex-col sm:flex-row justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
            <!-- Menampilkan (limit) -->
            <div class="flex items-center space-x-2 sm:space-x-3 text-gray-700 font-semibold">
              <span class="text-[11px] sm:text-[13px]">Menampilkan:</span>
              <select v-model="itemsPerPage" @change="fetchStockOpname" class="p-1 outline-none border border-gray-300 rounded-md text-xs sm:text-sm">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
                <option value="100">100</option>
                <option value="all">Semua</option>
              </select>
              <span class="text-xs sm:text-sm">Data</span>
            </div>
            
            <!-- Date range inputs untuk mobile - dipindahkan ke atas search (untuk non-owner) -->
            <div v-if="ROLE !== 'owner'" class="flex sm:hidden items-center space-x-2 mb-2">
              <input 
                type="date" 
                v-model="startDate"
                @change="fetchStockOpname"
                class="p-1 border border-gray-300 rounded-md text-xs outline-none focus:ring-1 focus:ring-gray-500 w-1/2"
              />
              <span class="text-xs">s/d</span>
              <input 
                type="date" 
                v-model="endDate"
                @change="fetchStockOpname"
                class="p-1 border border-gray-300 rounded-md text-xs outline-none focus:ring-1 focus:ring-gray-500 w-1/2"
              />
            </div>
            
            <!-- Kontainer untuk date range dan search pada tampilan desktop -->
            <div class="flex sm:space-x-4 items-center">
              <!-- Date range inputs - untuk desktop, sekarang berada di sebelah kiri search (untuk non-owner) -->
              <div v-if="ROLE !== 'owner'" class="hidden sm:flex items-center space-x-2">
                <input 
                  type="date" 
                  v-model="startDate"
                  @change="fetchStockOpname"
                  class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500"
                />
                <span class="text-xs sm:text-sm">s/d</span>
                <input 
                  type="date" 
                  v-model="endDate"
                  @change="fetchStockOpname"
                  class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500"
                />
              </div>
              
              <!-- Search input - sekarang di bawah date range pada mobile dan sebelah kanan date range pada desktop -->
              <div class="flex items-center w-full sm:w-auto">
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Cari ID/Karyawan/Produk..."
                  class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full"
                  @input="ROLE === 'owner' ? null : fetchStockOpname()"
                />
              </div>
            </div>
          </div>

          <!-- Tabel Stock Opname dengan thead yang memenuhi lebar full -->
          <div class="-mx-4 sm:-mx-8 table-scroll-container">
            <div class="min-w-full table-wrapper">
              <table class="min-w-full border-collapse table-auto">
                <thead>
                  <tr class="bg-[rgb(247,250,252)] text-left">
                    <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('opname_id')">
                        <span>ID Opname</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'opname_id' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'opname_id' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('tanggal_opname')">
                        <span>Tanggal Opname</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'tanggal_opname' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'tanggal_opname' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('nama_karyawan')">
                        <span>Karyawan</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'nama_karyawan' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'nama_karyawan' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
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
                      <div class="flex items-center cursor-pointer" @click="sortColumn('stok_fisik')">
                        <span>Stok Fisik</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'stok_fisik' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'stok_fisik' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('stok_sistem')">
                        <span>Stok Sistem</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'stok_sistem' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'stok_sistem' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('selisih')">
                        <span>Selisih</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'selisih' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'selisih' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                      <div class="flex items-center cursor-pointer" @click="sortColumn('keterangan')">
                        <span>Keterangan</span>
                        <span class="ml-1 flex-shrink-0">
                          <Icon v-if="sortField === 'keterangan' && sortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else-if="sortField === 'keterangan' && sortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                          <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                        </span>
                      </div>
                    </th>
                    <th v-if="ROLE !== 'owner'" class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 text-center whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="stockOpnameData.length === 0">
                    <td :colspan="ROLE === 'owner' ? 8 : 9" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                      Data Stock Opname tidak tersedia
                    </td>
                  </tr>
                  <tr v-for="item in sortedStockOpnameData" :key="item.opname_id" class="hover:bg-gray-50">
                    <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ item.opname_id }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.tanggal_opname }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.nama_karyawan }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.nama_produk }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.stok_fisik }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.stok_sistem }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.selisih }}</td>
                    <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ item.keterangan }}</td>
                    <td v-if="ROLE !== 'owner'" class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm">
                      <div class="flex space-x-1 sm:space-x-2 justify-center">
                        <button @click="editStock(item.opname_id)" class="bg-blue-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-blue-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                          <Icon name="tabler:edit" class="h-3 w-3 sm:h-4 sm:w-4" />
                        </button>
                        <button @click="openDeleteModal(item.opname_id)" class="bg-red-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-red-600 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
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
            
            <!-- Pagination - sembunyikan jika menampilkan semua data -->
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
    
    <!-- Komponen Konfirmasi Delete -->
    <DeleteData 
      v-if="showDeleteModal" 
      :message="deleteMessage" 
      @confirm="handleDeleteConfirm" 
      @cancel="handleDeleteCancel" 
    />

    <!-- Komponen Cetak -->
    <PrintStockOpname 
      ref="printComponent"
      :data="sortedStockOpnameData"
      :startDate="startDate"
      :endDate="endDate"
      :search="searchQuery"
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
import { ref, computed, watch, onMounted } from 'vue';
import { useStockOpname } from '@/composables/useStockOpname';
import { useRouter, useRoute } from 'vue-router';
import useAuth from '@/composables/useAuth';

definePageMeta({
  middleware: 'auth' // Menambahkan middleware auth di halaman ini
});

const router = useRouter();
const route = useRoute();
const { getAllStockOpname, deleteStockOpname, getAllStockOpnameForPrint } = useStockOpname();
const { fetchUser, authUser } = useAuth();

const stockOpnameData = ref([]);
const currentPage = ref(1);
const itemsPerPage = ref(5); // Default items per page
const totalPages = ref(1);
const totalItems = ref(0);
const searchQuery = ref('');
const startDate = ref('');
const endDate = ref('');
const ROLE = ref('');
const dataVisible = ref(false); // Flag untuk owner mode, menampilkan data hanya setelah klik Tampilkan

// Sorting parameters
const sortField = ref('');
const sortDirection = ref('asc');

// Success modal state
const showSuccessModal = ref(false);
const successMessage = ref('');

const fetchStockOpname = async () => {
  try {
    // Untuk owner, hanya mengambil data jika tombol Tampilkan sudah diklik
    if (ROLE.value === 'owner' && !dataVisible.value) {
      return;
    }
    
    const response = await getAllStockOpname(
      currentPage.value, 
      itemsPerPage.value, 
      searchQuery.value, 
      startDate.value, 
      endDate.value
    );
    
    stockOpnameData.value = response.stockData;
    totalPages.value = response.pagination.totalPages;
    totalItems.value = response.pagination.total;
  } catch (error) {
    console.error("Error fetching stock opname:", error);
    stockOpnameData.value = [];
  }
};

// Fungsi untuk tampilkan laporan (untuk owner)
const tampilkanLaporan = () => {
  if (!startDate.value || !endDate.value) {
    alert('Silakan masukkan periode laporan terlebih dahulu.');
    return;
  }
  
  dataVisible.value = true;
  currentPage.value = 1;
  fetchStockOpname();
};

// Fungsi untuk membuka kalender saat input date diklik (untuk owner)
const openCalendar = (event) => {
  event.target.showPicker();
};

// Watch: Reset halaman saat melakukan pencarian
watch(searchQuery, () => {
  currentPage.value = 1;
  if (ROLE.value === 'owner') {
    if (dataVisible.value) {
      fetchStockOpname();
    }
  } else {
    fetchStockOpname();
  }
});

// Watch untuk perubahan tanggal
watch([startDate, endDate], () => {
  if (ROLE.value === 'owner') {
    // Untuk owner, reset tampilan data laporan saat periode berubah
    dataVisible.value = false;
    currentPage.value = 1;
  } else {
    // Untuk non-owner, langsung update data
    if (startDate.value && endDate.value && startDate.value > endDate.value) {
      [startDate.value, endDate.value] = [endDate.value, startDate.value];
    }
    currentPage.value = 1;
    fetchStockOpname();
  }
});

// Watch untuk perubahan items per page
watch(itemsPerPage, () => {
  currentPage.value = 1;
  fetchStockOpname();
});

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

const parseDateString = (dateStr) => {
  // Parse date string in dd/mm/yyyy format
  const [day, month, year] = dateStr.split('/');
  return new Date(year, month - 1, day);
};

// Computed untuk mengurutkan data stockopname berdasarkan kolom terpilih
const sortedStockOpnameData = computed(() => {
  if (!sortField.value) return stockOpnameData.value;
  
  return [...stockOpnameData.value].sort((a, b) => {
    let comparison = 0;
    
    // Sorting berdasarkan jenis data
    if (['stok_fisik', 'stok_sistem', 'selisih'].includes(sortField.value)) {
      // Sort berdasarkan angka
      comparison = parseFloat(a[sortField.value]) - parseFloat(b[sortField.value]);
    } 
    else if (sortField.value === 'tanggal_opname') {
      const dateA = parseDateString(a[sortField.value]);
      const dateB = parseDateString(b[sortField.value]);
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

// Computed properties untuk info entries
const firstItemIndex = computed(() => {
  if (stockOpnameData.value.length === 0) return 0;
  if (itemsPerPage.value === 'all') return 1;
  return (currentPage.value - 1) * parseInt(itemsPerPage.value) + 1;
});

const lastItemIndex = computed(() => {
  if (itemsPerPage.value === 'all') return totalItems.value;
  const lastIndex = currentPage.value * parseInt(itemsPerPage.value);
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
    fetchStockOpname();
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    fetchStockOpname();
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
    fetchStockOpname();
  }
};

const goToAddStockOpname = () => {
  // Untuk mode tambah stock opname
  router.push('/Stockopname/add-stockopname');
};

const printComponent = ref(null);

const printStockOpname = () => {
  if (ROLE.value === 'owner' && (!startDate.value || !endDate.value)) {
    alert('Silakan masukkan periode laporan terlebih dahulu.');
    return;
  }
  
  // Panggil method print pada komponen PrintStockOpname
  printComponent.value.print();
};

const editStock = (opname_id) => {
  // Untuk mode edit: arahkan ke halaman add-stockopname dengan mode edit dan parameter opname_id
  router.push({ path: '/Stockopname/add-stockopname', query: { edit: true, id: opname_id } });
};

const showDeleteModal = ref(false);
const deleteMessage = ref('');
const deleteTargetId = ref('');

const openDeleteModal = (opname_id) => {
  deleteTargetId.value = opname_id;
  deleteMessage.value = `Apakah Anda yakin ingin menghapus Opname ID ${opname_id}?`;
  showDeleteModal.value = true;
};

const handleDeleteConfirm = async () => {
  try {
    await deleteStockOpname(deleteTargetId.value);
    showSuccessModal.value = true;
    successMessage.value = 'Stock Opname berhasil dihapus';
    showDeleteModal.value = false;
    fetchStockOpname();
  } catch (error) {
    console.error('Gagal menghapus stock opname:', error);
    alert('Gagal menghapus data');
    showDeleteModal.value = false;
  }
};

const handleDeleteCancel = () => {
  showDeleteModal.value = false;
};

// Handle success modal dari halaman add-stock-opname
const checkQueryParams = () => {
  if (route.query.showSuccess === 'true') {
    showSuccessModal.value = true;
    
    // Set pesan berdasarkan jenis operasi
    if (route.query.action === 'update') {
      successMessage.value = 'Update Data Stock Opname Berhasil';
    } else {
      successMessage.value = 'Simpan Data Stock Opname Berhasil';
    }
    
    // Clear query params setelah menampilkan modal
    router.replace({ path: route.path });
  }
};

const closeSuccessModal = () => {
  showSuccessModal.value = false;
};

onMounted(async () => {
  // Ambil data user terlebih dahulu untuk menentukan hak akses
  await fetchUser();
  if (authUser.value) {
    ROLE.value = authUser.value.ROLE;
  }
  
  // Jika bukan owner, langsung ambil data stock opname
  // Jika owner, tampilkan form periode dan tunggu user klik "Tampilkan"
  if (ROLE.value !== 'owner') {
    // Untuk non-owner, langsung fetch data
    fetchStockOpname();
  }
  // Jika owner, tidak perlu melakukan apapun, tunggu user input periode
  
  // Cek apakah ada parameter query untuk success modal
  checkQueryParams();
});
</script>

<style scoped>
/* Styling untuk container tabel dan scrollbar */
.table-scroll-container {
  overflow: hidden;
  position: relative;
}

.table-scroll-container:hover {
  overflow-x: auto;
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