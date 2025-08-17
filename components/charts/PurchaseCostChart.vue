<!-- PurchaseCostChart.vue -->
<template>
  <div class="bg-white p-3 sm:p-4 md:p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow">
    <div class="flex justify-between items-start mb-4 sm:mb-6">
      <div class="flex flex-col">
        <span class="text-[9px] sm:text-[11px] font-semibold text-gray-400 mb-[2px]">PERFORMANCE</span>
        <h3 class="text-xs sm:text-sm font-semibold text-[#000080]">Total Biaya Pembelian Produk</h3>
      </div>
    </div>
    
    <div class="chart-container">      
      <!-- Scrollable Chart -->
      <div class="chart-scroll-container">
        <div class="chart-wrapper" :style="{ width: chartWidth + 'px' }">
          <Line v-if="chartData" :data="chartData" :options="chartOptions" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed, onMounted, onUnmounted } from 'vue';
import { Line } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, LineElement, PointElement, CategoryScale, LinearScale } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, LineElement, PointElement, CategoryScale, LinearScale);

const props = defineProps({
  costData: {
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
    default: 2020
  }
});

const emit = defineEmits(['year-change']);

// Daftar nama bulan dalam Bahasa Indonesia
const months = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

// Referensi untuk screen width
const screenWidth = ref(0);

// Menentukan lebar minimum untuk setiap bulan pada grafik
const monthWidth = computed(() => {
  // Responsive width based on screen size (smaller on mobile)
  return screenWidth.value < 640 ? 50 : (screenWidth.value < 768 ? 60 : 80);
});

const chartWidth = computed(() => {
  return Math.max(months.length * monthWidth.value, 300);
});

// Format angka ke format rupiah
const formatRupiah = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};

// Data dan opsi untuk chart
const chartData = computed(() => {
  return {
    labels: months,
    datasets: [
      {
        label: 'Total Biaya',
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        data: props.costData,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#4CAF50',
        pointBorderColor: '#fff',
        pointRadius: screenWidth.value < 640 ? 3 : (screenWidth.value < 768 ? 4 : 5),
        pointHoverRadius: screenWidth.value < 640 ? 5 : (screenWidth.value < 768 ? 6 : 7)
      }
    ]
  };
});

const chartOptions = computed(() => {
  const baseFontSize = screenWidth.value < 640 ? 8 : (screenWidth.value < 768 ? 10 : 12);
  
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
            return `Biaya: ${formatRupiah(context.raw)}`;
          }
        },
        titleFont: {
          size: baseFontSize
        },
        bodyFont: {
          size: baseFontSize
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          drawBorder: false
        },
        ticks: {
          callback: function(value) {
            // For small screens, abbreviate large numbers
            if (screenWidth.value < 640 && value >= 1000000) {
              return formatRupiah(value/1000000) + ' Jt';
            }
            return formatRupiah(value);
          },
          font: {
            size: baseFontSize
          }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: baseFontSize
          }
        }
      }
    }
  };
});

// Tentukan tahun yang tersedia
const availableYears = computed(() => {
  const years = [];
  const currentYear = new Date().getFullYear();
  for (let year = currentYear; year >= props.startYear; year--) {
    years.push(year);
  }
  return years;
});

const selectedYear = ref(props.currentYear);

// Update chart dimensions on window resize
const handleResize = () => {
  // Update screenWidth with current window width
  if (typeof window !== 'undefined') {
    screenWidth.value = window.innerWidth;
  }
};

// Ketika komponen dipasang, atur tahun yang dipilih dan add resize listener
onMounted(() => {
  selectedYear.value = props.currentYear;
  
  // Initialize screenWidth on component mount
  if (typeof window !== 'undefined') {
    screenWidth.value = window.innerWidth;
    window.addEventListener('resize', handleResize);
  }
});

// Cleanup event listener on component unmount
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
.chart-container {
  position: relative;
}

.chart-scroll-container {
  position: relative;
  height: 220px;
  overflow: hidden;
}

@media (min-width: 640px) {
  .chart-scroll-container {
    height: 300px;
  }
}

@media (min-width: 768px) {
  .chart-scroll-container {
    height: 379px;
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
  background: #f1f1f1;
  border-radius: 10px;
}

.chart-scroll-container::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 10px;
}

.chart-scroll-container::-webkit-scrollbar-thumb:hover {
  background: #a1a1a1;
}

.chart-wrapper {
  height: 100%;
  min-width: 100%;
}
</style>