<template>
  <div class="flex flex-col">
    <!-- Panel Header -->
    <div class="bg-gradient-to-tr from-[#1434A4] to-[#5D3FD3] h-[370px] flex items-center px-4 sm:px-8">
      <div class="flex flex-col sm:flex-row sm:items-center -mt-[160px] sm:-mt-[127px]">
        <div class="hidden sm:flex items-center space-x-2 sm:space-x-3">
          <Icon name="iconamoon:store-fill" class="text-white h-4 w-4 sm:h-6 sm:w-6" />
          <div class="flex items-center space-x-2 sm:space-x-4">
            <span class="text-white text-[15px] sm:text-lg font-semibold">Dashboard</span>
            <div class="h-[23px] border-l border-white ml-2 sm:ml-4"></div>
            <Breadcrumb
              :menu="'Dashboard'"
            />
          </div>
        </div>
        
        <!-- Mobile version (rearranged elements) -->
        <div class="flex flex-col space-y-2 sm:hidden">
          <div class="flex items-center">
            <Breadcrumb
              :menu="'Dashboard'"
            />
          </div>
          <div class="flex items-center space-x-2">
            <Icon name="iconamoon:store-fill" class="text-white h-4 w-4" />
            <span class="text-white text-[15px] font-semibold">Dashboard</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Dashboard Content Container with Relative Position -->
    <div class="relative -mt-[223px] sm:-mt-[203px] mx-4 sm:mx-8">
      <!-- Loading State for Initial Dashboard Load Only -->
      <div v-if="initialLoading" class="absolute inset-0 flex justify-center items-start z-20">
        <div class="bg-white p-4 sm:p-8 rounded-lg shadow-md mt-8">
          <div class="flex items-center justify-center">
            <div class="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
          <p class="text-center mt-4 text-sm sm:text-base text-gray-600">Memuat data dashboard...</p>
        </div>
      </div>

      <!-- Error State for Initial Dashboard Load Only -->
      <div v-else-if="error" class="absolute inset-0 flex justify-center items-start z-20">
        <div class="bg-white p-4 sm:p-8 rounded-lg shadow-md mt-8">
          <div class="text-center text-red-500">
            <Icon name="mdi:alert-circle" class="h-8 w-8 sm:h-12 sm:w-12 mx-auto" />
            <p class="mt-4 text-sm sm:text-base">{{ error }}</p>
            <button @click="fetchDashboardData" class="mt-4 bg-blue-500 text-white px-3 py-1 sm:px-4 sm:py-2 text-sm sm:text-base rounded-md">
              Coba Lagi
            </button>
          </div>
        </div>
      </div>

      <!-- Dashboard Content - always rendered but opacity controlled by loading/error -->
      <div :class="{'opacity-0': initialLoading || error, 'opacity-100': !initialLoading && !error}" class="transition-opacity duration-300">
        <!-- Grid layout yang dimodifikasi untuk menampilkan 5 dashboard content dalam 1 baris -->
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          <!-- Container 1: Total Produk (Selalu Tampil) -->
          <div class="bg-white p-3 sm:p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-gray-500 text-xs sm:text-sm font-medium">Total Produk</h3>
                <p class="text-xl sm:text-2xl font-semibold text-[#000080] mt-1">{{ dashboardData?.totalProduk || 0 }}</p>
                <p class="text-xs text-gray-500 mt-1 sm:mt-2">
                  <span :class="getPercentageClass(dashboardData?.percentChanges?.totalProduk)">
                    {{ getPercentageIcon(dashboardData?.percentChanges?.totalProduk) }} 
                    {{ Math.abs(dashboardData?.percentChanges?.totalProduk || 0) }}%
                  </span> 
                  dari bulan lalu
                </p>
              </div>
              <div class="bg-gradient-to-tr from-blue-400 to-blue-600 p-2 sm:p-3 rounded-full w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center">
                <Icon name="fa6-solid:box" class="text-white h-5 w-5 sm:h-6 sm:w-6" />
              </div>
            </div>
          </div>

          <!-- Container 2: Total Produk Expired (Selalu tampil untuk semua role) -->
          <!-- <div class="bg-white p-3 sm:p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-gray-500 text-xs sm:text-sm font-medium">Total Produk Expired</h3>
                <p class="text-xl sm:text-2xl font-semibold text-[#000080] mt-1">{{ dashboardData?.totalProdukExpired || 0 }}</p>
                <p class="text-xs text-gray-500 mt-1 sm:mt-2">
                  <span :class="getPercentageClass(dashboardData?.percentChanges?.totalProdukExpired)">
                    {{ getPercentageIcon(dashboardData?.percentChanges?.totalProdukExpired) }} 
                    {{ Math.abs(dashboardData?.percentChanges?.totalProdukExpired || 0) }}%
                  </span> 
                  dari bulan lalu
                </p>
              </div>
              <div class="bg-gradient-to-tr from-amber-400 to-amber-600 p-2 sm:p-3 rounded-full w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center">
                <Icon name="fa6-solid:calendar-xmark" class="text-white h-5 w-5 sm:h-6 sm:w-6" />
              </div>
            </div>
          </div> -->

          <!-- Container 3: Stok Hampir Habis (selalu tampil di semua role) -->
          <div class="bg-white p-3 sm:p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-gray-500 text-xs sm:text-sm font-medium">Stok Hampir Habis</h3>
                <p class="text-xl sm:text-2xl font-semibold text-[#000080] mt-1">{{ dashboardData?.totalStokHampirHabis || 0 }}</p>
                <p class="text-xs text-gray-500 mt-1 sm:mt-2">
                  <span :class="getPercentageClass(dashboardData?.percentChanges?.totalStokHampirHabis)">
                    {{ getPercentageIcon(dashboardData?.percentChanges?.totalStokHampirHabis) }} 
                    {{ Math.abs(dashboardData?.percentChanges?.totalStokHampirHabis || 0) }}%
                  </span>
                  dari bulan lalu
                </p>
              </div>
              <div class="bg-gradient-to-tr from-red-400 to-red-600 p-2 sm:p-3 rounded-full w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center">
                <Icon name="fa6-solid:triangle-exclamation" class="text-white h-5 w-5 sm:h-6 sm:w-6" />
              </div>
            </div>
          </div>

          <!-- Container 4: Total Supplier (hanya untuk owner) -->
          <div v-if="userRole === 'owner'" class="bg-white p-3 sm:p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-gray-500 text-xs sm:text-sm font-medium">Total Supplier</h3>
                <p class="text-xl sm:text-2xl font-semibold text-[#000080] mt-1">{{ dashboardData?.totalSupplier || 0 }}</p>
                <p class="text-xs text-gray-500 mt-1 sm:mt-2">
                  <span :class="getPercentageClass(dashboardData?.percentChanges?.totalSupplier)">
                    {{ getPercentageIcon(dashboardData?.percentChanges?.totalSupplier) }} 
                    {{ Math.abs(dashboardData?.percentChanges?.totalSupplier || 0) }}%
                  </span> 
                  dari bulan lalu
                </p>
              </div>
              <div class="bg-gradient-to-tr from-green-400 to-green-600 p-2 sm:p-3 rounded-full w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center">
                <Icon name="material-symbols:store" class="text-white h-5 w-5 sm:h-6 sm:w-6" />
              </div>
            </div>
          </div>

          <!-- Total Produk Masuk (untuk karyawan) -->
          <div v-if="userRole === 'karyawan'" class="bg-white p-3 sm:p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-gray-500 text-xs sm:text-sm font-medium">Total Produk Masuk</h3>
                <p class="text-xl sm:text-2xl font-semibold text-[#000080] mt-1">{{ dashboardData?.totalProdukMasuk || 0 }}</p>
                <p class="text-xs text-gray-500 mt-1 sm:mt-2">
                  <span :class="getPercentageClass(dashboardData?.percentChanges?.totalProdukMasuk)">
                    {{ getPercentageIcon(dashboardData?.percentChanges?.totalProdukMasuk) }} 
                    {{ Math.abs(dashboardData?.percentChanges?.totalProdukMasuk || 0) }}%
                  </span>
                  dari bulan lalu
                </p>
              </div>
              <div class="bg-gradient-to-tr from-purple-400 to-purple-600 p-2 sm:p-3 rounded-full w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center">
                <Icon name="solar:inbox-in-bold" class="text-white h-5 w-5 sm:h-6 sm:w-6" />
              </div>
            </div>
          </div>

          <!-- Total Karyawan (khusus owner) -->
          <div v-if="userRole === 'owner'" class="bg-white p-3 sm:p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-gray-500 text-xs sm:text-sm font-medium">Total Karyawan</h3>
                <p class="text-xl sm:text-2xl font-semibold text-[#000080] mt-1">{{ dashboardData?.totalKaryawan || 0 }}</p>
                <p class="text-xs text-gray-500 mt-1 sm:mt-2">
                  <span :class="getPercentageClass(dashboardData?.percentChanges?.totalKaryawan)">
                    {{ getPercentageIcon(dashboardData?.percentChanges?.totalKaryawan) }} 
                    {{ Math.abs(dashboardData?.percentChanges?.totalKaryawan || 0) }}%
                  </span> 
                  dari bulan lalu
                </p>
              </div>
              <div class="bg-gradient-to-tr from-indigo-400 to-indigo-600 p-2 sm:p-3 rounded-full w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center">
                <Icon name="clarity:employee-solid" class="text-white h-5 w-5 sm:h-6 sm:w-6" />
              </div>
            </div>
          </div>

          <!-- Total Produk Keluar (khusus karyawan) -->
          <div v-if="userRole === 'karyawan'" class="bg-white p-3 sm:p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-gray-500 text-xs sm:text-sm font-medium">Total Produk Keluar</h3>
                <p class="text-xl sm:text-2xl font-semibold text-[#000080] mt-1">{{ dashboardData?.totalProdukKeluar || 0 }}</p>
                <p class="text-xs text-gray-500 mt-1 sm:mt-2">
                  <span :class="getPercentageClass(dashboardData?.percentChanges?.totalProdukKeluar)">
                    {{ getPercentageIcon(dashboardData?.percentChanges?.totalProdukKeluar) }} 
                    {{ Math.abs(dashboardData?.percentChanges?.totalProdukKeluar || 0) }}%
                  </span>
                  dari bulan lalu
                </p>
              </div>
              <div class="bg-gradient-to-tr from-teal-400 to-teal-600 p-2 sm:p-3 rounded-full w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center">
                <Icon name="solar:inbox-out-bold" class="text-white h-5 w-5 sm:h-6 sm:w-6" />
              </div>
            </div>
          </div>
        </div>

        <!-- Grafik Section -->
        <div class="my-6 grid grid-cols-1 lg:grid-cols-5 gap-3 sm:gap-6">
          <!-- Grafik Transaksi (60% width) -->
          <div class="lg:col-span-3">
            <ChartsTransactionChart 
              :inbound-data="dashboardData?.monthlyProdukMasuk || Array(12).fill(0)"
              :outbound-data="dashboardData?.monthlyProdukKeluar || Array(12).fill(0)"
              :current-year="selectedYear"
              @year-change="changeTransactionYear"
            />
          </div>
          
          <!-- Grafik Biaya Pembelian (40% width) -->
          <div class="lg:col-span-2">
            <ChartsPurchaseCostChart 
              :cost-data="dashboardData?.monthlyPurchaseCost || Array(12).fill(0)"
              :current-year="selectedYear"
            />
          </div>

          <!-- Tabel Produk Expired - sekarang berada di dalam container yang sama dengan grafik -->
          <div class="lg:col-span-5 mt-2">
            <div class="bg-white shadow-sm hover:shadow-md transition-shadow px-4 sm:px-8 py-5 rounded-md overflow-hidden w-full">
              <div class="flex justify-between items-center mb-4">
                <h2 class="font-semibold text-[#000080] text-sm sm:text-base">Tabel Produk Expired</h2>
              </div>
              <!-- Garis separator -->
              <div class="border-t border-gray-300 mb-4 -mx-4 sm:-mx-8"></div>

              <!-- Filter & Search -->
              <div class="flex flex-col sm:flex-row justify-between mb-4 gap-2 sm:gap-0">
                <div class="flex items-center space-x-2 sm:space-x-3 text-gray-700 font-semibold">
                  <span class="text-[11px] sm:text-[13px]">Menampilkan:</span>
                  <select v-model="expiredItemsPerPage" @change="fetchExpiredProducts" class="p-1 outline-none border border-gray-300 rounded-md text-xs sm:text-sm">
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                  </select>
                  <span class="text-xs sm:text-sm">Data</span>
                </div>
                <div class="flex items-center space-x-2">
                  <input
                    v-model="expiredSearchQuery"
                    type="text"
                    placeholder="Cari produk..."
                    class="p-1 sm:p-2 border border-gray-300 rounded-md text-xs sm:text-sm outline-none focus:ring-1 focus:ring-gray-500 w-full sm:w-auto"
                    @input="handleExpiredSearch"
                  />
                </div>
              </div>

              <div class="-mx-4 sm:-mx-8 overflow-x-auto">
                <div class="min-w-full">
                  <table class="min-w-full border-collapse table-fixed">
                    <colgroup>
                      <col style="width: 15%;" /> <!-- Batch ID -->
                      <col style="width: 15%;" /> <!-- Produk ID -->
                      <col style="width: 30%;" /> <!-- Nama Produk -->
                      <col style="width: 10%;" /> <!-- Jumlah -->
                      <col style="width: 15%;" /> <!-- Tanggal Expired -->
                      <col style="width: 15%;" /> <!-- Hari Expired -->
                    </colgroup>
                    <thead>
                      <tr class="bg-[rgb(247,250,252)] text-left">
                        <th class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                          <div class="flex items-center cursor-pointer" @click="sortExpiredColumn('exp_id')">
                            <span class="min-w-[40px]">Exp ID</span>
                            <span class="ml-1 flex-shrink-0">
                              <Icon v-if="expiredSortField === 'exp_id' && expiredSortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else-if="expiredSortField === 'exp_id' && expiredSortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                            </span>
                          </div>
                        </th>
                        <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                          <div class="flex items-center cursor-pointer" @click="sortExpiredColumn('produk_id')">
                            <span class="min-w-[60px]">Produk ID</span>
                            <span class="ml-1 flex-shrink-0">
                              <Icon v-if="expiredSortField === 'produk_id' && expiredSortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else-if="expiredSortField === 'produk_id' && expiredSortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                            </span>
                          </div>
                        </th>
                        <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                          <div class="flex items-center cursor-pointer" @click="sortExpiredColumn('nama_produk')">
                            <span class="min-w-[80px]">Nama Produk</span>
                            <span class="ml-1 flex-shrink-0">
                              <Icon v-if="expiredSortField === 'nama_produk' && expiredSortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else-if="expiredSortField === 'nama_produk' && expiredSortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                            </span>
                          </div>
                        </th>
                        <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                          <div class="flex items-center cursor-pointer" @click="sortExpiredColumn('jumlah')">
                            <span>Stok</span>
                            <span class="ml-1 flex-shrink-0">
                              <Icon v-if="expiredSortField === 'jumlah' && expiredSortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else-if="expiredSortField === 'jumlah' && expiredSortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                            </span>
                          </div>
                        </th>
                        <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                          <div class="flex items-center cursor-pointer" @click="sortExpiredColumn('tanggal_expired')">
                            <span class="min-w-[90px]">Tanggal Expired</span>
                            <span class="ml-1 flex-shrink-0">
                              <Icon v-if="expiredSortField === 'tanggal_expired' && expiredSortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else-if="expiredSortField === 'tanggal_expired' && expiredSortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                            </span>
                          </div>
                        </th>
                        <th class="py-2 px-2 sm:px-4 border-b font-semibold text-[10px] sm:text-xs text-gray-700 whitespace-nowrap">
                          <div class="flex items-center cursor-pointer" @click="sortExpiredColumn('days_expired')">
                            <span class="min-w-[60px]">Hari Expired</span>
                            <span class="ml-1 flex-shrink-0">
                              <Icon v-if="expiredSortField === 'days_expired' && expiredSortDirection === 'asc'" name="mdi:arrow-up" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else-if="expiredSortField === 'days_expired' && expiredSortDirection === 'desc'" name="mdi:arrow-down" class="h-3 w-3 sm:h-4 sm:w-4" />
                              <Icon v-else name="vaadin:sort" class="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 align-middle" />
                            </span>
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-if="expiredProducts.length === 0">
                        <td colspan="6" class="py-4 text-center text-xs sm:text-sm text-gray-500">
                          Tidak ada produk yang sudah expired
                        </td>
                      </tr>
                      <tr v-for="product in expiredProducts" :key="product.exp_id" class="hover:bg-gray-50">
                        <td class="py-2 pl-4 sm:pl-8 pr-2 sm:pr-4 border-b text-xs sm:text-sm truncate">{{ product.exp_id }}</td>
                        <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ product.produk_id }}</td>
                        <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ product.nama_produk }}</td>
                        <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ product.jumlah }}</td>
                        <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm truncate">{{ product.tanggal_expired }}</td>
                        <td class="py-2 px-2 sm:px-4 border-b text-xs sm:text-sm">
                          <span class="text-red-600 font-medium">
                            {{ product.days_expired }} hari
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <!-- Pagination dan Info Entries (Selalu ditampilkan) -->
              <div class="flex flex-col sm:flex-row justify-between items-center mt-5 gap-3 sm:gap-0">
                <!-- Info entries -->
                <div class="text-xs sm:text-sm text-[#1434A4]">
                  Showing {{ expiredFirstItemIndex }} to {{ expiredLastItemIndex }} of {{ expiredTotalItems }} entries
                </div>
                
                <!-- Pagination -->
                <div class="flex space-x-1 sm:space-x-2">
                  <button 
                    @click="previousExpiredPage" 
                    :disabled="expiredCurrentPage === 1" 
                    class="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all duration-300 text-xs sm:text-sm"
                  >
                    <span>&lt;</span>
                  </button>
                  <div class="flex space-x-1 sm:space-x-2">
                    <button 
                      v-for="page in expiredPaginationRange" 
                      :key="page"
                      @click="goToExpiredPage(page)"
                      :class="{
                        'bg-[#1434A4] text-white shadow-md': expiredCurrentPage === page, 
                        'bg-transparent border border-gray-300': expiredCurrentPage !== page,
                        'cursor-default': page === '...'
                      }"
                      class="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full text-xs sm:text-sm transition-all duration-300"
                    >
                      {{ page }}
                    </button>
                  </div>
                  <button 
                    @click="nextExpiredPage" 
                    :disabled="expiredCurrentPage === expiredTotalPages" 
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
    </div>
    
    <!-- Success Modal untuk login -->
    <SuccessModal 
      v-if="showLoginSuccess" 
      :title="'Berhasil Login'"
      :message="loginSuccessMessage"
      @close="closeLoginSuccessModal"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import useAuth from '@/composables/useAuth';
import { useDashboard } from '@/composables/useDashboard';

definePageMeta({
  middleware: 'auth'
});

const { authUser } = useAuth();
const { 
  dashboardData, 
  loading, 
  error, 
  getDashboardData,
  getExpiredProducts 
} = useDashboard();

// Variabel untuk dashboard utama
const showLoginSuccess = ref(false);
const loginSuccessMessage = computed(() => `Selamat Datang ${authUser.value?.nama || authUser.value?.username}`);
const selectedYear = ref(new Date().getFullYear());
const initialLoading = ref(true);

// Variabel untuk tabel produk expired
const expiredProducts = ref([]);
const expiredCurrentPage = ref(1);
const expiredTotalPages = ref(1);
const expiredTotalItems = ref(0);
const expiredItemsPerPage = ref(5);
const expiredSearchQuery = ref('');
const expiredSortField = ref('tanggal_expired');
const expiredSortDirection = ref('desc');
const expiredSearchTimeout = ref(null);

// Mengubah userRole menjadi computed property agar selalu ter-update
const userRole = computed(() => {
  return authUser.value?.ROLE || '';
});

// Fungsi untuk dashboard utama
const getPercentageClass = (percentage) => {
  if (!percentage) return 'text-gray-500';
  return percentage >= 0 ? 'text-green-500 font-medium' : 'text-red-500 font-medium';
};

const getPercentageIcon = (percentage) => {
  if (!percentage) return '';
  return percentage >= 0 ? '↑' : '↓';
};

const fetchDashboardData = async (tahun = null) => {
  try {
    await getDashboardData(tahun);
  } catch (err) {
    console.error('Error fetching dashboard data:', err);
  } finally {
    initialLoading.value = false;
  }
};

const changeTransactionYear = (year) => {
  selectedYear.value = year;
  fetchDashboardData(year);
};

// Fungsi untuk tabel produk expired
const fetchExpiredProducts = async () => {
  try {
    const result = await getExpiredProducts(
      expiredCurrentPage.value,
      expiredItemsPerPage.value,
      expiredSearchQuery.value,
      expiredSortField.value,
      expiredSortDirection.value
    );
    
    // Mengupdate data tabel tanpa menampilkan loading state
    expiredProducts.value = result.data || [];
    expiredTotalPages.value = result.meta?.total_pages || 1;
    expiredTotalItems.value = result.meta?.total_items || 0;
  } catch (error) {
    console.error('Error fetching expired products:', error);
    // Jika terjadi error, tetap tampilkan tabel kosong
    expiredProducts.value = [];
    expiredTotalPages.value = 1;
    expiredTotalItems.value = 0;
  }
};

const handleExpiredSearch = () => {
  // Debounce untuk menghindari terlalu banyak request
  if (expiredSearchTimeout.value) {
    clearTimeout(expiredSearchTimeout.value);
  }
  
  expiredSearchTimeout.value = setTimeout(() => {
    expiredCurrentPage.value = 1;
    fetchExpiredProducts();
  }, 300);
};

const sortExpiredColumn = (field) => {
  if (expiredSortField.value === field) {
    expiredSortDirection.value = expiredSortDirection.value === 'asc' ? 'desc' : 'asc';
  } else {
    expiredSortField.value = field;
    expiredSortDirection.value = 'desc';
  }
  fetchExpiredProducts();
};

// Pagination untuk tabel produk expired
const previousExpiredPage = () => {
  if (expiredCurrentPage.value > 1) {
    expiredCurrentPage.value--;
    fetchExpiredProducts();
  }
};

const nextExpiredPage = () => {
  if (expiredCurrentPage.value < expiredTotalPages.value) {
    expiredCurrentPage.value++;
    fetchExpiredProducts();
  }
};

const goToExpiredPage = (page) => {
  if (page !== '...') {
    expiredCurrentPage.value = page;
    fetchExpiredProducts();
  }
};

// Computed properties untuk info entries
const expiredFirstItemIndex = computed(() => {
  if (expiredProducts.value.length === 0) return 0;
  return (expiredCurrentPage.value - 1) * expiredItemsPerPage.value + 1;
});

const expiredLastItemIndex = computed(() => {
  const lastIndex = expiredCurrentPage.value * expiredItemsPerPage.value;
  return Math.min(lastIndex, expiredTotalItems.value);
});

// Pagination Range dengan maksimal 3 angka halaman
const expiredPaginationRange = computed(() => {
  if (expiredTotalPages.value <= 3) {
    // Jika total halaman 3 atau kurang, tampilkan semua
    return [...Array(expiredTotalPages.value)].map((_, i) => i + 1);
  }
  
  // Jika halaman saat ini berada di awal (halaman 1)
  if (expiredCurrentPage.value === 1) {
    return [1, 2, 3];
  }
  
  // Jika halaman saat ini berada di akhir
  if (expiredCurrentPage.value === expiredTotalPages.value) {
    return [expiredTotalPages.value - 2, expiredTotalPages.value - 1, expiredTotalPages.value];
  }
  
  // Untuk kasus lainnya, tampilkan current page di tengah
  return [expiredCurrentPage.value - 1, expiredCurrentPage.value, expiredCurrentPage.value + 1];
});

// Watch untuk perubahan itemsPerPage
watch(expiredItemsPerPage, () => {
  expiredCurrentPage.value = 1;
  fetchExpiredProducts();
});

onMounted(async () => {
  // Mengambil data dashboard untuk tahun saat ini
  await fetchDashboardData(selectedYear.value);
  
  // Mengambil data produk yang sudah expired (setelah dashboard dimuat)
  fetchExpiredProducts();
  
  // Periksa login success
  const justLoggedIn = localStorage.getItem('justLoggedIn');
  if (justLoggedIn === 'true') {
    showLoginSuccess.value = true;
    localStorage.removeItem('justLoggedIn');
  }
});

const closeLoginSuccessModal = () => {
  showLoginSuccess.value = false;
};
</script>