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
        <h1>LAPORAN TRANSAKSI PRODUK KELUAR</h1>
        <div class="divider"></div>
        <p class="periode">Periode: {{ formatDate(startDate) }} - {{ formatDate(endDate) }}</p>
      </div>

      <div class="print-table">
        <table>
          <thead>
            <tr>
              <th class="col-no">No.</th>
              <th class="col-date">Tanggal Keluar</th>
              <th class="col-exp-id">Exp ID</th>
              <th class="col-employee">Nama Karyawan</th>
              <th class="col-product-id">ID Produk</th>
              <th class="col-product-name">Nama Produk</th>
              <th class="col-unit">Satuan</th>
              <th class="col-exp-date">Tanggal Expired</th>
              <th class="col-type">Jenis Keluar</th>
              <th class="col-qty">Jumlah Keluar</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in allData" :key="item.exp_id + '-' + item.produk_id">
              <td class="center">{{ index + 1 }}</td>
              <td>{{ item.tanggal_keluar }}</td>
              <td>{{ item.exp_id }}</td>
              <td>{{ item.nama_karyawan }}</td>
              <td>{{ item.produk_id }}</td>
              <td>{{ item.nama_produk }}</td>
              <td>{{ item.nama_satuan }}</td>
              <td>{{ item.tanggal_expired }}</td>
              <td>{{ item.jenis_keluar }}</td>
              <td class="center">{{ item.jumlah_keluar }}</td>
            </tr>
            <tr class="summary-row">
              <td colspan="9" class="total-label">Total</td>
              <td class="center">{{ printTotals.total_jumlah_keluar }}</td>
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
import { useLaporanKeluar } from '@/composables/useLaporanKeluar';
import useAuth from '@/composables/useAuth';

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  totals: {
    type: Object,
    default: () => ({ total_jumlah_keluar: 0 })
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

const { getLaporanKeluar } = useLaporanKeluar();
const { authUser } = useAuth();
const allData = ref([]);
const printTotals = ref({ total_jumlah_keluar: 0 });
const isLoading = ref(false);
const userData = ref({});
const logoBase64 = ref('');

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

// Fungsi untuk mengkonversi gambar ke Base64
const imageToBase64 = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function() {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = this.naturalWidth;
      canvas.height = this.naturalHeight;
      ctx.drawImage(this, 0, 0);
      const dataURL = canvas.toDataURL('image/png');
      resolve(dataURL);
    };
    img.onerror = reject;
    img.src = src;
  });
};

const fetchAllData = async () => {
  if (!props.startDate || !props.endDate) return;
  try {
    isLoading.value = true;
    const response = await getLaporanKeluar(1, "all", props.search, props.startDate, props.endDate);
    allData.value = response.laporan;
    printTotals.value = response.totals;
    isLoading.value = false;
  } catch (error) {
    console.error('Error fetching all data for printing:', error);
    allData.value = props.data;
    printTotals.value = props.totals;
    isLoading.value = false;
  }
};

// Styling yang konsisten untuk print dan PDF
const getConsistentStyles = () => {
  return `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 12px;
      line-height: 1.4;
      color: #2c3e50;
      margin: 0;
      padding: 15mm;
      background: white;
    }
    
    .print-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
      border-bottom: 2px solid #2c3e50;
      padding-bottom: 15px;
    }
    
    .logo-container {
      flex: 0 0 100px;
    }
    
    .logo {
      max-height: 80px;
      width: auto;
      display: block;
    }
    
    .company-info {
      flex: 2;
      padding-left: 20px;
    }
    
    .company-info h2 {
      font-size: 18px;
      font-weight: bold;
      color: #2c3e50;
      margin-bottom: 8px;
      text-transform: uppercase;
    }
    
    .company-info p {
      font-size: 11px;
      color: #7f8c8d;
      margin-bottom: 3px;
    }
    
    .date-container {
      flex: 1;
      text-align: right;
      font-size: 11px;
      color: #7f8c8d;
    }
    
    .print-title {
      text-align: center;
      margin: 20px 0;
    }
    
    .print-title h1 {
      font-size: 20px;
      font-weight: bold;
      color: #2c3e50;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .divider {
      width: 100px;
      height: 3px;
      background: #3498db;
      margin: 0 auto 10px;
    }
    
    .periode {
      font-size: 11px;
      color: #7f8c8d;
      background: #f8f9fa;
      padding: 5px 12px;
      border-radius: 15px;
      display: inline-block;
    }
    
    .print-table {
      margin-bottom: 30px;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10px;
      table-layout: fixed;
    }
    
    th, td {
      border: 1px solid #ddd;
      padding: 6px 4px;
      text-align: left;
      vertical-align: middle;
      word-wrap: break-word;
      overflow: hidden;
    }
    
    /* Konsisten column widths */
    .col-no { width: 5%; }
    .col-date { width: 11%; }
    .col-exp-id { width: 8%; }
    .col-employee { width: 12%; }
    .col-product-id { width: 8%; }
    .col-product-name { width: 18%; }
    .col-unit { width: 8%; }
    .col-exp-date { width: 11%; }
    .col-type { width: 9%; }
    .col-qty { width: 8%; }
    
    th {
      background-color: #3498db;
      color: white;
      font-weight: bold;
      text-transform: uppercase;
      font-size: 9px;
      text-align: center;
    }
    
    tbody tr:nth-child(even) {
      background-color: #f9f9f9;
    }
    
    .center {
      text-align: center;
    }
    
    .summary-row {
      font-weight: bold;
      background-color: #ecf0f1 !important;
      font-size: 11px;
    }
    
    .total-label {
      text-align: right;
      font-style: italic;
    }
    
    .print-footer {
      margin-top: 30px;
      display: flex;
      justify-content: flex-start;
    }
    
    .signature {
      width: 200px;
      text-align: center;
      font-size: 11px;
    }
    
    .signature-line {
      border-bottom: 1px solid #2c3e50;
      margin: 60px auto 8px;
      width: 150px;
    }
    
    @page {
      size: A4;
      margin: 15mm;
    }
    
    @media print {
      body {
        margin: 0;
        padding: 15mm;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      
      table {
        page-break-inside: auto;
      }
      
      tr {
        page-break-inside: avoid;
        page-break-after: auto;
      }
      
      thead {
        display: table-header-group;
      }
      
      .print-footer {
        page-break-inside: avoid;
      }
    }
  `;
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
      <title>Laporan Transaksi Produk Keluar</title>
      <style>
        ${getConsistentStyles()}
      </style>
    </head>
    <body>
      ${printContent.innerHTML}
    </body>
    </html>
  `);

  printWindow.document.close();
  
  // Tunggu sampai gambar selesai dimuat
  printWindow.onload = function () {
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
      printWindow.onafterprint = function () {
        printWindow.close();
      };
    }, 500);
  };
  
  printContent.style.display = originalDisplay;
};

// Fungsi Export PDF yang diperbaiki dengan margin dan ukuran kolom yang disesuaikan
const exportPdf = async () => {
  // Load jsPDF library
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
  script.onload = async () => {
    await generatePdf();
  };
  document.head.appendChild(script);
};

const generatePdf = async () => {
  await fetchAllData();
  userData.value = authUser.value || {};

  // Convert logo to base64 jika belum ada
  if (!logoBase64.value) {
    try {
      logoBase64.value = await imageToBase64('/logo.png');
    } catch (error) {
      console.warn('Logo tidak dapat dimuat:', error);
      logoBase64.value = null;
    }
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  // Mengurangi margin untuk PDF agar lebih luas
  const margin = 8;  // Dikurangi dari 15 menjadi 8
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - (margin * 2);

  let currentY = margin;

  // Header Section
  if (logoBase64.value) {
    try {
      doc.addImage(logoBase64.value, 'PNG', margin, currentY, 20, 16);  // Ukuran logo diperkecil
    } catch (error) {
      console.warn('Error adding logo to PDF:', error);
    }
  }

  // Company Info
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);  // Dikurangi dari 16
  doc.setTextColor(44, 62, 80);
  doc.text('BAMBU RUNCING PETSHOP', margin + 25, currentY + 6);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);  // Dikurangi dari 9
  doc.setTextColor(127, 140, 141);
  doc.text('Jl.Wates No.Km 5, RW.5, Ambarketawang, Gamping, Kab. Sleman, DIY', margin + 25, currentY + 11);
  doc.text('Telp: 0838-6764-0588 | Email: bamburuncing@gmail.com', margin + 25, currentY + 15);

  // Date
  doc.text(`Tanggal Cetak: ${currentDate.value}`, pageWidth - margin - 35, currentY + 6);

  currentY += 20;

  // Header line
  doc.setLineWidth(0.5);
  doc.setDrawColor(44, 62, 80);
  doc.line(margin, currentY, pageWidth - margin, currentY);
  
  currentY += 8;

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);  // Dikurangi dari 18
  doc.setTextColor(44, 62, 80);
  doc.text('LAPORAN TRANSAKSI PRODUK KELUAR', pageWidth / 2, currentY, { align: 'center' });

  currentY += 4;

  // Blue divider
  doc.setLineWidth(2);
  doc.setDrawColor(52, 152, 219);
  doc.line(pageWidth / 2 - 20, currentY, pageWidth / 2 + 20, currentY);

  currentY += 6;

  // Period
  const periode = `${formatDate(props.startDate)} - ${formatDate(props.endDate)}`;
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(127, 140, 141);
  doc.text(`Periode: ${periode}`, pageWidth / 2, currentY, { align: 'center' });

  currentY += 12;

  // Table dengan proporsi kolom yang disesuaikan untuk menghindari terpotong
  const headers = ['No.', 'Tgl Keluar', 'Exp ID', 'Karyawan', 'ID Prod', 'Nama Produk', 'Satuan', 'Tgl Exp', 'Jenis', 'Jml'];
  
  // Proporsi kolom yang dioptimalkan untuk PDF dengan margin yang lebih kecil
  const totalTableWidth = contentWidth;
  const columnWidths = [
    totalTableWidth * 0.05,  // No: 5%
    totalTableWidth * 0.11,  // Tgl Keluar: 11%
    totalTableWidth * 0.08,  // Exp ID: 8%
    totalTableWidth * 0.12,  // Karyawan: 12%
    totalTableWidth * 0.08,  // ID Prod: 8%
    totalTableWidth * 0.18,  // Nama Produk: 18%
    totalTableWidth * 0.08,  // Satuan: 8%
    totalTableWidth * 0.11,  // Tgl Exp: 11%
    totalTableWidth * 0.09,  // Jenis: 9%
    totalTableWidth * 0.10   // Jml: 10%
  ];
  
  const rowHeight = 7;  // Dikurangi dari 8

  // Table header
  doc.setFillColor(52, 152, 219);
  doc.rect(margin, currentY, contentWidth, rowHeight, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);  // Dikurangi dari 8
  doc.setTextColor(255, 255, 255);
  
  let currentX = margin;
  headers.forEach((header, index) => {
    doc.text(header, currentX + columnWidths[index] / 2, currentY + 4.5, { align: 'center' });
    currentX += columnWidths[index];
  });

  currentY += rowHeight;

  // Table data
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);  // Dikurangi dari 8

  allData.value.forEach((item, index) => {
    // Check if we need a new page
    if (currentY > pageHeight - 30) {
      doc.addPage();
      currentY = margin;
      
      // Redraw header on new page
      doc.setFillColor(52, 152, 219);
      doc.rect(margin, currentY, contentWidth, rowHeight, 'F');
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(255, 255, 255);
      currentX = margin;
      headers.forEach((header, idx) => {
        doc.text(header, currentX + columnWidths[idx] / 2, currentY + 4.5, { align: 'center' });
        currentX += columnWidths[idx];
      });
      
      currentY += rowHeight;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
    }

    // Alternate row colors
    if (index % 2 === 0) {
      doc.setFillColor(249, 249, 249);
      doc.rect(margin, currentY, contentWidth, rowHeight, 'F');
    }

    // Row data dengan text yang lebih dipersingkat
    currentX = margin;
    const rowData = [
      (index + 1).toString(),
      item.tanggal_keluar.substring(0, 8),  // Potong tanggal jadi lebih pendek
      item.exp_id.length > 8 ? item.exp_id.substring(0, 6) + '..' : item.exp_id,
      item.nama_karyawan.length > 10 ? item.nama_karyawan.substring(0, 8) + '..' : item.nama_karyawan,
      item.produk_id.length > 8 ? item.produk_id.substring(0, 6) + '..' : item.produk_id,
      item.nama_produk.length > 12 ? item.nama_produk.substring(0, 10) + '..' : item.nama_produk,
      item.nama_satuan?.length > 6 ? item.nama_satuan.substring(0, 4) + '..' : item.nama_satuan || '-',
      item.tanggal_expired ? item.tanggal_expired.substring(0, 8) : '-',
      item.jenis_keluar.length > 8 ? item.jenis_keluar.substring(0, 6) + '..' : item.jenis_keluar,
      item.jumlah_keluar.toString()
    ];

    rowData.forEach((data, idx) => {
      doc.setTextColor(44, 62, 80);

      const align = [0, 9].includes(idx) ? 'center' : 'left';
      const textX = align === 'center' ? currentX + columnWidths[idx] / 2 : currentX + 1;
      
      doc.text(data, textX, currentY + 4.5, { align });
      currentX += columnWidths[idx];
    });

    currentY += rowHeight;
  });

  // Summary row
  if (currentY > pageHeight - 25) {
    doc.addPage();
    currentY = margin;
  }

  doc.setFillColor(236, 240, 241);
  doc.rect(margin, currentY, contentWidth, rowHeight, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(44, 62, 80);

  // Total label
  currentX = margin;
  for (let i = 0; i < 9; i++) {
    currentX += columnWidths[i];
  }
  doc.text('Total', currentX - 1, currentY + 4.5, { align: 'right' });

  // Total jumlah
  doc.text(printTotals.value.total_jumlah_keluar.toString(), currentX + columnWidths[9] / 2, currentY + 4.5, { align: 'center' });

  currentY += rowHeight + 12;

  // Footer
  if (currentY > pageHeight - 25) {
    doc.addPage();
    currentY = margin + 15;
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(127, 140, 141);
  doc.text('Dicetak Oleh:', margin, currentY);
  doc.text(`${userData.value.nama || ''}`, margin, currentY + 15);
  doc.text(`(${userRoleDisplay.value})`, margin, currentY + 20);

  // Save PDF
  const fileName = `LaporanTransaksiKeluar_${props.startDate}_${props.endDate}.pdf`;
  doc.save(fileName);
};

onMounted(async () => {
  // Mengambil data user dari authUser
  if (authUser.value) {
    userData.value = authUser.value;
  }
  
  // Preload logo as base64
  try {
    logoBase64.value = await imageToBase64('/logo.png');
  } catch (error) {
    console.warn('Logo tidak dapat dimuat:', error);
  }
});

defineExpose({ print, exportPdf });
</script>

<style scoped>
.print-only {
  display: none;
}

/* Styling yang konsisten dengan fungsi print dan PDF */
.print-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  border-bottom: 2px solid #2c3e50;
  padding-bottom: 15px;
}

.logo-container {
  flex: 0 0 100px;
}

.logo {
  max-height: 80px;
  width: auto;
  display: block;
}

.company-info {
  flex: 2;
  padding-left: 20px;
}

.company-info h2 {
  font-size: 18px;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 8px;
  text-transform: uppercase;
}

.company-info p {
  font-size: 11px;
  color: #7f8c8d;
  margin-bottom: 3px;
}

.date-container {
  flex: 1;
  text-align: right;
  font-size: 11px;
  color: #7f8c8d;
}

.print-title {
  text-align: center;
  margin: 20px 0;
}

.print-title h1 {
  font-size: 20px;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.divider {
  width: 100px;
  height: 3px;
  background: #3498db;
  margin: 0 auto 10px;
}

.periode {
  font-size: 11px;
  color: #7f8c8d;
  background: #f8f9fa;
  padding: 5px 12px;
  border-radius: 15px;
  display: inline-block;
}

.print-table {
  margin-bottom: 30px;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 10px;
  table-layout: fixed;
}

th, td {
  border: 1px solid #ddd;
  padding: 6px 4px;
  text-align: left;
  vertical-align: middle;
  word-wrap: break-word;
  overflow: hidden;
}

/* Konsisten column widths */
.col-no { width: 5%; }
.col-date { width: 11%; }
.col-exp-id { width: 8%; }
.col-employee { width: 12%; }
.col-product-id { width: 8%; }
.col-product-name { width: 18%; }
.col-unit { width: 8%; }
.col-exp-date { width: 11%; }
.col-type { width: 9%; }
.col-qty { width: 8%; }

th {
  background-color: #3498db;
  color: white;
  font-weight: bold;
  text-transform: uppercase;
  font-size: 9px;
  text-align: center;
}

tbody tr:nth-child(even) {
  background-color: #f9f9f9;
}

.center {
  text-align: center;
}

.summary-row {
  font-weight: bold;
  background-color: #ecf0f1 !important;
  font-size: 11px;
}

.total-label {
  text-align: right;
  font-style: italic;
}

.print-footer {
  margin-top: 30px;
  display: flex;
  justify-content: flex-start;
}

.signature {
  width: 200px;
  text-align: center;
  font-size: 11px;
}

.signature-line {
  border-bottom: 1px solid #2c3e50;
  margin: 60px auto 8px;
  width: 150px;
}

@media print {
  .print-only {
    display: block;
  }
}
</style>