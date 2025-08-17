<!-- components/PrintStockOpname.vue -->
<template>
  <div>
    <div id="print-content" class="print-only">
      <div class="print-header">
        <div class="logo-container">
          <img src="/logo.png" alt="Logo Perusahaan" class="logo" />
        </div>
        <div class="company-info">
          <h2>Bambu Runcing Petshop</h2>
          <p>Jl.Wates No.Km 5, RW.5, Ambarketawang, Gamping, Kab. Sleman, DIY</p>
          <p>Telp: 0838-6764-0588 | Email: bamburuncing@gmail.com</p>
        </div>
        <div class="date-container">
          <p><strong>Tanggal Cetak:</strong> {{ currentDate }}</p>
        </div>
      </div>

      <div class="print-title">
        <h1>LAPORAN STOCK OPNAME</h1>
        <div class="divider"></div>
        <p class="periode">Periode: {{ formatDate(startDate) }} - {{ formatDate(endDate) }}</p>
      </div>

      <div class="print-table">
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>ID Opname</th>
              <th>Tanggal Opname</th>
              <th>Karyawan</th>
              <th>Nama Produk</th>
              <th>Stok Fisik</th>
              <th>Stok Sistem</th>
              <th>Selisih</th>
              <th>Keterangan</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in allData" :key="item.opname_id">
              <td>{{ index + 1 }}</td>
              <td>{{ item.opname_id }}</td>
              <td>{{ item.tanggal_opname }}</td>
              <td>{{ item.nama_karyawan }}</td>
              <td>{{ item.nama_produk }}</td>
              <td class="center">{{ item.stok_fisik }}</td>
              <td class="center">{{ item.stok_sistem }}</td>
              <td class="center">{{ item.selisih }}</td>
              <td>{{ item.keterangan }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="print-footer">
        <div class="signature">
          <p>Dicetak Oleh:</p>
          <div class="signature-line"></div>
          <p>{{ userData.nama }}</p>
          <p>({{ userRoleDisplay }})</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useStockOpname } from '@/composables/useStockOpname';
import useAuth from '@/composables/useAuth';

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  startDate: {
    type: String,
    required: true
  },
  endDate: {
    type: String,
    required: true
  },
  search: {
    type: String,
    default: ""
  }
});

const { getAllStockOpnameForPrint } = useStockOpname();
const { authUser } = useAuth();
const allData = ref([]);
const isLoading = ref(false);
const userData = ref({});

const currentDate = computed(() => {
  const now = new Date();
  return now.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
});

const userRoleDisplay = computed(() => {
  if (!userData.value || !userData.value.ROLE) return '';
  return userData.value.ROLE === 'owner' ? 'Pemilik' : userData.value.ROLE === 'karyawan' ? 'Admin' : userData.value.ROLE;
});

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
};

const fetchAllData = async () => {
  if (!props.startDate || !props.endDate) return;
  try {
    isLoading.value = true;
    const data = await getAllStockOpnameForPrint(props.search, props.startDate, props.endDate);
    allData.value = data;
    isLoading.value = false;
  } catch (error) {
    console.error('Error fetching all data for printing:', error);
    allData.value = props.data;
    isLoading.value = false;
  }
};

const print = async () => {
  await fetchAllData();
  
  // Memastikan data user telah diambil
  userData.value = authUser.value || {};
  
  const printContent = document.getElementById('print-content');
  const originalDisplay = printContent.style.display;
  printContent.style.display = 'block';

  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <html>
    <head>
      <title>Laporan Stock Opname</title>
      <style>
        body {
          font-family: 'Calibri', 'Arial', sans-serif;
          margin: 10px;
          color: #2c3e50;
          line-height: 1.4;
        }
        .print-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          border-bottom: 3px double #2c3e50;
          padding-bottom: 10px;
        }
        .logo-container {
          flex: 0 0 100px;
        }
        .logo {
          max-height: 90px;
          width: auto;
        }
        .company-info {
          flex: 2;
        }
        .company-info h2 {
          margin: 0 0 5px 0;
          color: #2c3e50;
          font-size: 20px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .company-info p {
          margin: 2px 0;
          color: #7f8c8d;
          font-size: 12px;
        }
        .date-container {
          flex: 1;
          text-align: right;
          font-size: 12px;
          color: #7f8c8d;
        }
        .print-title {
          text-align: center;
          margin: 15px 0;
        }
        .print-title h1 {
          color: #2c3e50;
          margin: 0 0 5px 0;
          font-size: 22px;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .divider {
          width: 120px;
          height: 3px;
          background: #3498db;
          margin: 8px auto 10px;
        }
        .periode {
          font-size: 12px;
          color: #7f8c8d;
          font-style: normal;
          background: #f5f5f5;
          padding: 3px 10px;
          border-radius: 12px;
          display: inline-block;
        }
        .print-table {
          margin-bottom: 20px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        th, td {
          border: 1px solid #ddd;
          padding: 6px 4px;
          text-align: left;
          font-size: 11px;
        }
        th {
          background-color: #3498db;
          color: white;
          font-weight: 600;
          text-transform: uppercase;
          font-size: 10px;
          letter-spacing: 0.5px;
        }
        td {
          color: #2c3e50;
        }
        tr:nth-child(even) {
          background-color: #f9f9f9;
        }
        .currency {
          text-align: right;
        }
        .center {
          text-align: center;
        }
        .print-footer {
          display: flex;
          justify-content: flex-start;
          margin-top: 20px;
          font-size: 12px;
          color: #7f8c8d;
          position: relative;
        }
        .signature {
          width: 200px;
          text-align: center;
        }
        .signature-line {
          border-bottom: 1px solid #2c3e50;
          margin: 70px 0 4px;
          width: 160px;
          margin-left: auto;
          margin-right: auto;
        }
        @media print {
          body {
            margin: 0;
            padding: 10mm 5mm;
          }
          @page {
            size: A4;
            margin: 5mm;
          }
          html {
            overflow: hidden;
          }
          body {
            overflow: visible;
            height: auto;
            position: static;
          }
          /* Menghilangkan header dan footer bawaan browser */
          @page :left {
            margin: 5mm;
          }
          @page :right {
            margin: 5mm;
          }
          /* Menghilangkan watermark atau header/footer browser */
          html, body {
            -webkit-print-color-adjust: exact;
          }
          table { page-break-inside: auto; }
          tr { page-break-inside: avoid; page-break-after: auto; }
          thead { display: table-header-group; }
          .print-footer {
            margin-top: 20px;
            page-break-inside: avoid;
            page-break-after: avoid;
          }
          /* Menghilangkan halaman kosong */
          div {
            page-break-inside: avoid;
          }
        }
      </style>
    </head>
    <body>
      ${printContent.innerHTML}
    </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.onload = function () {
    printWindow.focus();
    printWindow.print();
    printWindow.onafterprint = function () {
      printWindow.close();
    };
  };
  printContent.style.display = originalDisplay;
};

onMounted(() => {
  // Mengambil data user dari authUser
  if (authUser.value) {
    userData.value = authUser.value;
  }
});

defineExpose({ print });
</script>

<style scoped>
.print-only {
  display: none;
}

@media print {
  .print-only {
    display: block;
  }
}
</style>