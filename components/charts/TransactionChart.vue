<!-- components/TransactionChart -->
<template>
  <div class="bg-[#172b4d] p-3 sm:p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow">
    <div class="flex flex-col sm:flex-row justify-between items-start mb-4 sm:mb-6 gap-2 sm:gap-0">
      <!-- Kolom kiri untuk teks -->
      <div class="flex flex-col">
        <span class="text-[9px] sm:text-[11px] font-semibold text-gray-400 mb-[2px]">OVERVIEW</span>
        <h3 class="text-xs sm:text-sm font-semibold text-white">Total Transaksi Produk</h3>
      </div>
      
      <!-- Kolom kanan untuk filter tahun -->
      <div class="flex items-center text-[10px] sm:text-xs">
        <label for="year-select" class="mr-2 text-white font-semibold">Tahun:</label>
        <select
          id="year-select"
          v-model="selectedYear"
          @change="$emit('year-change', selectedYear)"
          class="border border-gray-300 rounded-md px-2 py-1 sm:px-3 sm:py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-[10px] sm:text-xs"
        >
          <option v-for="year in availableYears" :key="year" :value="year">
            {{ year }}
          </option>
        </select>
      </div>
    </div>
    
    <div class="chart-container">
      <!-- Fixed Legend -->
      <div class="chart-legend">
        <div class="legend-item">
          <div class="legend-color" style="background-color: #A9A9FF;"></div>
          <span class="text-[10px] sm:text-xs text-white">Transaksi Masuk</span>
        </div>
        <div class="legend-item">
          <div class="legend-color" style="background-color: #FF9999;"></div>
          <span class="text-[10px] sm:text-xs text-white">Transaksi Keluar</span>
        </div>
      </div>
      
      <!-- Scrollable Chart -->
      <div class="chart-scroll-container">
        <div class="chart-wrapper" :style="{ width: chartWidth + 'px' }">
          <Bar v-if="chartData" :data="chartData" :options="chartOptions" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

// Mengatur font default untuk semua grafik menjadi Poppins
ChartJS.defaults.font.family = "'Poppins', sans-serif";

const props = defineProps({
  inboundData: {
    type: Array,
    required: true,
    default: () => Array(12).fill(0)
  },
  outboundData: {
    type: Array,
    required: true,
    default: () => Array(12).fill(0)
  },
  currentYear: {
    type: Number,
    default: () => new Date().getFullYear()
  },
  startYear: {
    type: Number,
    default: 2020 // Atur sesuai tahun awal bisnis
  }
});

const emit = defineEmits(['year-change']);

// Daftar nama bulan dalam Bahasa Indonesia
const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'
];

// Referensi untuk screen width
const screenWidth = ref(0);

// Menentukan lebar minimum untuk setiap bulan pada grafik berdasarkan screenWidth
const monthWidth = computed(() => {
  // Gunakan lebar yang lebih kecil untuk mobile
  return screenWidth.value < 640 ? 40 : 80; 
});

const chartWidth = computed(() => {
  return Math.max(months.length * monthWidth.value, screenWidth.value < 640 ? 300 : 600);
});

// Data dan opsi untuk chart
const chartData = computed(() => {
  return {
    labels: months,
    datasets: [
      {
        label: 'Transaksi Masuk',
        backgroundColor: '#A9A9FF',
        data: props.inboundData,
        borderRadius: 5,
        barThickness: screenWidth.value < 640 ? 12 : 20
      },
      {
        label: 'Transaksi Keluar',
        backgroundColor: '#FF9999',
        data: props.outboundData,
        borderRadius: 6,
        barThickness: screenWidth.value < 640 ? 12 : 20
      }
    ]
  };
});

const chartOptions = computed(() => {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Menyembunyikan legend bawaan, karena kita sudah membuat legend sendiri
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Total: ${context.raw} transaksi`;
          }
        },
        titleFont: {
          family: "'Poppins', sans-serif",
          size: screenWidth.value < 640 ? 10 : 12
        },
        bodyFont: {
          family: "'Poppins', sans-serif",
          size: screenWidth.value < 640 ? 10 : 12
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: 'rgba(255, 255, 255, 0.1)',
          drawBorder: false
        },
        ticks: {
          precision: 0, // Hanya menampilkan angka bulat
          font: {
            family: "'Poppins', sans-serif",
            size: screenWidth.value < 640 ? 8 : 12
          },
          color: '#D0D0D0'
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            family: "'Poppins', sans-serif",
            size: screenWidth.value < 640 ? 8 : 12
          },
          color: '#D0D0D0'
        }
      }
    }
  };
});

// Tentukan tahun yang tersedia (dari tahun mulai hingga tahun saat ini)
const availableYears = computed(() => {
  const years = [];
  const currentYear = new Date().getFullYear();
  for (let year = currentYear; year >= props.startYear; year--) {
    years.push(year);
  }
  return years;
});

const selectedYear = ref(props.currentYear);

// Handle window resize
const handleResize = () => {
  // Update screenWidth dengan nilai window.innerWidth saat ini
  if (typeof window !== 'undefined') {
    screenWidth.value = window.innerWidth;
  }
};

// Ketika komponen dipasang, atur tahun yang dipilih dan listener untuk resize
onMounted(() => {
  selectedYear.value = props.currentYear;
  
  // Inisialisasi screenWidth dengan window.innerWidth saat mounting
  if (typeof window !== 'undefined') {
    screenWidth.value = window.innerWidth;
    window.addEventListener('resize', handleResize);
  }
});

// Bersihkan listener saat komponen dilepas
onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', handleResize);
  }
});

// Watch untuk perubahan currentYear dari parent
watch(() => props.currentYear, (newValue) => {
  selectedYear.value = newValue;
});
</script>

<style scoped>
/* Import font Poppins jika belum ada di aplikasi Anda */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');

.chart-container {
  position: relative;
  font-family: 'Poppins', sans-serif;
}

.chart-legend {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 10px;
  position: relative;
  z-index: 2;
  font-family: 'Poppins', sans-serif;
}

@media (min-width: 640px) {
  .chart-legend {
    gap: 24px;
    margin-bottom: 13px;
  }
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

@media (min-width: 640px) {
  .legend-item {
    gap: 8px;
  }
}

.legend-color {
  width: 16px;
  height: 8px;
  border-radius: 2px;
}

@media (min-width: 640px) {
  .legend-color {
    width: 20px;
    height: 10px;
  }
}

.chart-scroll-container {
  position: relative;
  height: 250px;
  overflow: hidden;
}

@media (min-width: 640px) {
  .chart-scroll-container {
    height: 350px;
  }
}

.chart-scroll-container:hover {
  overflow-x: auto;
}

/* Styling untuk scrollbar */
.chart-scroll-container::-webkit-scrollbar {
  height: 6px;
}

@media (min-width: 640px) {
  .chart-scroll-container::-webkit-scrollbar {
    height: 8px;
  }
}

.chart-scroll-container::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

.chart-scroll-container::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
}

.chart-scroll-container::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

.chart-wrapper {
  height: 100%;
  min-width: 100%;
}
</style>