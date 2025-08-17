<!-- components/SuccessTransaksiMasuk.vue -->
<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-0">
    <div class="bg-white rounded-lg p-4 sm:p-6 w-full max-w-xs sm:max-w-2xl shadow-xl max-h-screen overflow-y-auto">
      <div class="flex flex-col items-center mb-4">
        <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-green-100 flex items-center justify-center mb-2">
          <Icon name="fluent:checkmark-24-filled" class="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
        </div>
        <h3 class="text-lg sm:text-xl font-semibold text-green-600 text-center">Transaksi Produk Masuk Berhasil!</h3>
      </div>
      
      <p class="text-gray-700 mb-4 text-center text-sm sm:text-base">
        Transaksi dengan ID: <span class="font-bold break-all">{{ idTransaksi }}</span> telah berhasil disimpan.
      </p>
      
      <div class="border-t border-gray-200 my-4"></div>
      
      <div class="mb-4">
        <h4 class="font-semibold text-gray-800 mb-2 text-sm sm:text-base">Detail Produk yang Masuk:</h4>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200 text-xs sm:text-sm">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-2 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Exp ID</th>
                <th class="px-2 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nama Produk</th>
                <th class="px-2 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jumlah</th>
                <th class="px-2 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tanggal Expired</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="item in expBatchDetails" :key="item.exp_id">
                <td class="px-2 sm:px-6 py-4 whitespace-nowrap text-xs sm:text-sm">{{ item.exp_id }}</td>
                <td class="px-2 sm:px-6 py-4 whitespace-nowrap text-xs sm:text-sm">
                  <div class="max-w-20 sm:max-w-none truncate sm:whitespace-nowrap">{{ item.nama_produk }}</div>
                </td>
                <td class="px-2 sm:px-6 py-4 whitespace-nowrap text-xs sm:text-sm">{{ item.jumlah_masuk }}</td>
                <td class="px-2 sm:px-6 py-4 whitespace-nowrap text-xs sm:text-sm">{{ formatDate(item.tanggal_expired) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div class="flex flex-col sm:flex-row justify-between mt-6 gap-3 sm:gap-0">
        <button @click="printReceipt" class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 flex items-center justify-center text-sm sm:text-base">
          <Icon name="material-symbols:print" class="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
          Cetak
        </button>
        <button @click="close" class="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 text-sm sm:text-base">
          Tutup
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { ref, onMounted, computed } from 'vue';
import { useTransaksiMasuk } from '@/composables/useTransaksiMasuk';

const props = defineProps({
  expBatchDetails: {
    type: Array,
    required: true
  },
  idMasuk: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['close']);
const router = useRouter();
const { getDetailTransaksiMasuk } = useTransaksiMasuk();
const detailTransaksi = ref(null);
const isLoading = ref(true);

// ID transaksi: gunakan dari prop atau dari detailTransaksi
const idTransaksi = computed(() => {
  return props.idMasuk || (detailTransaksi.value ? detailTransaksi.value.id_masuk : '');
});

onMounted(async () => {
  try {
    // Mengambil data detail transaksi untuk mendapatkan nama penerima dan supplier
    if (idTransaksi.value) {
      const response = await getDetailTransaksiMasuk(idTransaksi.value);
      detailTransaksi.value = response;
    }
  } catch (error) {
    console.error('Error fetching transaction details:', error);
  } finally {
    isLoading.value = false;
  }
});

const close = () => {
  emit('close');
  router.push('/Transaksi/transaksi-masuk');
};

const formatDate = (dateString) => {
  // Jika tanggal sudah dalam format dd/mm/yyyy, kita bisa langsung mengembalikannya
  if (dateString && dateString.includes('/')) return dateString;
  
  // Jika format tanggal masih yyyy-mm-dd, ubah formatnya
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

const printReceipt = () => {
  // Pastikan detail transaksi sudah dimuat
  if (isLoading.value) {
    alert('Mohon tunggu, data transaksi sedang dimuat...');
    return;
  }

  const printWindow = window.open('', '_blank');
  
  // Gunakan data dari detailTransaksi jika tersedia
  const idTransaksiPrint = idTransaksi.value || '-';
  const tanggalTransaksi = detailTransaksi.value?.tanggal_masuk || new Date().toLocaleDateString('id-ID');
  const namaPenerima = detailTransaksi.value?.penerima || 'Penerima';
  const namaSupplier = detailTransaksi.value?.supplier || 'Supplier';
  
  // Buat konten yang akan dicetak dengan ukuran struk 80mm
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Struk Transaksi Masuk ${idTransaksiPrint}</title>
      <style>
        @media print {
          @page {
            width: 80mm;
            height: 110mm; /* Membuat tinggi menyesuaikan konten */
            margin: 0;
          }
          body {
            width: 80mm;
            height: 110mm; /* Membuat tinggi menyesuaikan konten */
            margin: 0;
            padding: 0;
          }
        }
        
        body {
          font-family: Arial, sans-serif;
          font-size: 8pt;
          margin: 0;
          padding: 5mm;
          box-sizing: border-box;
          width: 80mm;
          height: 110mm; /* Membuat tinggi menyesuaikan konten */
          display: flex;
          flex-direction: column;
        }
        
        .receipt {
          width: 70mm;
          height: auto; /* Membuat tinggi menyesuaikan konten */
        }
        
        .header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 3mm;
          border-bottom: 1px dashed #000;
          padding-bottom: 3mm;
        }
        
        .logo {
          width: 16mm;
          height: auto;
        }
        
        .company-info {
          max-width: 65%;
          text-align: left;
        }
        
        .company-name {
          font-weight: bold;
          font-size: 9pt;
          margin-bottom: 1mm;
        }
        
        .transaction-info {
          margin-bottom: 3mm;
          border-bottom: 1px dashed #000;
          padding-bottom: 3mm;
        }
        
        .info-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1mm;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 3mm;
          font-size: 7pt;
          table-layout: fixed;
        }
        
        th, td {
          text-align: left;
          padding: 1mm;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        th {
          border-bottom: 1px solid #ddd;
        }
        
        tr:not(:last-child) td {
          border-bottom: 1px dotted #ddd;
        }
        
        .signature-area {
          margin-top: 5mm;
          text-align: center;
        }
        
        .penerima {
          text-align: center;
          font-weight: bold;
          margin-bottom: 15mm; /* Memberikan jarak yang lebih antara teks dan garis tanda tangan */
        }
        
        .signature-line {
          margin: 0 auto;
          width: 40mm;
          border-bottom: 1px solid #000;
          margin-bottom: 2mm;
        }
        
        .print-date {
          margin-top: 5mm;
          text-align: right;
          font-size: 6pt;
          color: #666;
        }
      </style>
    </head>
    <body>
      <div class="receipt">
        <div class="header">
          <div class="company-info">
            <div class="company-name">BAMBU RUNCING PETSHOP</div>
            <div>Jl.Wates No.Km 5, Sleman, DIY</div>
            <div>Telp: 0838-6764-0588</div>
            <div>Email: petshop@gmail.com</div>
          </div>
          <img src="/logo.png" class="logo" alt="Logo Perusahaan">
        </div>
        
        <div class="transaction-info">
          <div class="info-row">
            <span>ID Transaksi:</span>
            <span>${idTransaksiPrint}</span>
          </div>
          <div class="info-row">
            <span>Tanggal Masuk:</span>
            <span>${tanggalTransaksi}</span>
          </div>
          <div class="info-row">
            <span>Penerima:</span>
            <span>${namaPenerima}</span>
          </div>
          <div class="info-row">
            <span>Supplier:</span>
            <span>${namaSupplier}</span>
          </div>
        </div>
        
        <table>
          <thead>
            <tr>
              <th>Produk</th>
              <th>Exp ID</th>
              <th>Jumlah</th>
              <th>Tgl. Exp</th>
            </tr>
          </thead>
          <tbody>
            ${props.expBatchDetails.map((item) => `
              <tr>
                <td>${item.nama_produk || '-'}</td>
                <td>${item.exp_id || '-'}</td>
                <td>${item.jumlah_masuk || '-'}</td>
                <td>${formatDate(item.tanggal_expired) || '-'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div class="signature-area">
          <div class="penerima">Penerima</div>
          <div class="signature-line"></div>
          <div>${namaPenerima}</div>
        </div>
        
        <div class="print-date">
          Dicetak pada: ${new Date().toLocaleDateString('id-ID')} ${new Date().toLocaleTimeString('id-ID')}
        </div>
      </div>
    </body>
    </html>
  `;
  
  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
  
  // Tunggu hingga konten dimuat sepenuhnya
  printWindow.onload = function() {
    printWindow.print();
    // printWindow.close(); // Opsional: tutup jendela setelah print dialog
  };
};
</script>