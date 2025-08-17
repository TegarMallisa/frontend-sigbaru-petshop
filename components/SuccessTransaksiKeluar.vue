<!-- components/SuccessTransaksiKeluar.vue -->
<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white rounded-lg p-6 w-full max-w-2xl shadow-xl">
      <div class="flex flex-col items-center mb-4">
        <div class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-2">
          <Icon name="fluent:checkmark-24-filled" class="w-8 h-8 text-green-500" />
        </div>
        <h3 class="text-xl font-semibold text-green-600">Transaksi Produk Keluar Berhasil!</h3>
      </div>
      
      <p class="text-gray-700 mb-4 text-center">
        Transaksi dengan ID: <span class="font-bold">{{ idKeluar }}</span> telah berhasil disimpan.
      </p>
      
      <div class="border-t border-gray-200 my-4"></div>
      
      <div class="mb-4">
        <h4 class="font-semibold text-gray-800 mb-2">Detail Produk yang Dikeluarkan:</h4>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Exp ID</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nama Produk</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jumlah</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tanggal Expired</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="(item, index) in fefoData" :key="index">
                <td class="px-6 py-4 whitespace-nowrap">{{ item.exp_id }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ item.nama_produk }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ item.jumlah_keluar }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ item.tanggal_expired }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div class="flex justify-between mt-6">
        <button @click="printReceipt" class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 flex items-center">
          <Icon name="material-symbols:print" class="mr-2" />
          Cetak
        </button>
        <button @click="closeModal" class="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600">
          Tutup
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { ref, onMounted } from 'vue';
import { useTransaksiKeluar } from '@/composables/useTransaksiKeluar';

const props = defineProps({
  idKeluar: {
    type: String,
    required: true
  },
  fefoData: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['close']);
const router = useRouter();
const { getDetailTransaksiKeluar } = useTransaksiKeluar();
const detailTransaksi = ref(null);

onMounted(async () => {
  try {
    // Mengambil data detail transaksi untuk mendapatkan nama karyawan
    const response = await getDetailTransaksiKeluar(props.idKeluar);
    detailTransaksi.value = response;
  } catch (error) {
    console.error('Error fetching transaction details:', error);
  }
});

const closeModal = () => {
  emit('close');
  router.push('/transaksi/transaksi-keluar');
};

const printReceipt = () => {
  const printWindow = window.open('', '_blank');
  const namaKaryawan = detailTransaksi.value?.nama_karyawan || 'Karyawan';
  const tanggalTransaksi = detailTransaksi.value?.tanggal_keluar || new Date().toLocaleDateString('id-ID');
  
  // Buat konten yang akan dicetak dengan ukuran struk 80mm
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Struk Transaksi Keluar ${props.idKeluar}</title>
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
        
        .penanggung-jawab {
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
            <span>${props.idKeluar}</span>
          </div>
          <div class="info-row">
            <span>Tanggal Masuk:</span>
            <span>${tanggalTransaksi}</span>
          </div>
          <div class="info-row">
            <span>Karyawan:</span>
            <span>${namaKaryawan}</span>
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
            ${props.fefoData.map((item) => `
              <tr>
                <td>${item.nama_produk}</td>
                <td>${item.exp_id}</td>
                <td>${item.jumlah_keluar}</td>
                <td>${item.tanggal_expired || '-'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div class="signature-area">
          <div class="penanggung-jawab">Penanggung Jawab</div>
          <div class="signature-line"></div>
          <div>${namaKaryawan}</div>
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
    // printWindow.close();
  };
};
</script>