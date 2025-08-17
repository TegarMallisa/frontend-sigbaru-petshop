<!-- components/PrintLaporanExpired.vue -->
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
        <h1>LAPORAN PRODUK EXPIRED</h1>
        <div class="divider"></div>
        <p class="periode">
          Tanggal Expired: {{ 
            startDate && endDate ? 
              `${formatDate(startDate)} - ${formatDate(endDate)}` : 
              startDate ? 
                formatDate(startDate) : 
                'Semua' 
          }}
        </p>
      </div>

      <div class="print-table">
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Exp ID</th>
              <th>Nama Produk</th>
              <th>Jumlah</th>
              <th>Tanggal Expired</th>
              <th>Jangka Waktu</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in allData" :key="item.exp_id">
              <td class="center">{{ index + 1 }}</td>
              <td>{{ item.exp_id }}</td>
              <td>{{ item.nama_produk }}</td>
              <td class="center">{{ item.jumlah }}</td>
              <td>{{ item.tanggal_expired }}</td>
              <td :class="{
                'expired': item.jangka_waktu <= 0,
                'near-expired': item.jangka_waktu > 0 && item.jangka_waktu <= 30,
                'center': true
              }">{{ item.jangka_waktu }} Hari</td>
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
import { useExpiredBatch } from '@/composables/useExpiredBatch';
import useAuth from '@/composables/useAuth';

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  startDate: {
    type: String,
    default: null
  },
  endDate: {
    type: String,
    default: null
  },
  search: {
    type: String,
    default: ""
  },
  jangkaWaktu: {
    type: Number,
    default: null
  }
});

const { getProdukExpired } = useExpiredBatch();
const { authUser } = useAuth();
const allData = ref([]);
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
  try {
    isLoading.value = true;
    
    // Format tanggal untuk API
    const formattedStartDate = props.startDate || null;
    const formattedEndDate = props.endDate || null;
    
    // Jika ada filter tanggal, atur jangkaWaktu ke null
    const jangkaWaktuParam = (formattedStartDate || formattedEndDate) ? null : props.jangkaWaktu;
    
    const data = await getProdukExpired(
      1, 
      'all',
      props.search,
      jangkaWaktuParam,
      formattedStartDate,
      formattedEndDate
    );
    
    allData.value = data.produkExpired;
    isLoading.value = false;
  } catch (error) {
    console.error('Error fetching all data for printing:', error);
    allData.value = props.data;
    isLoading.value = false;
  }
};

// Fungsi print dengan styling yang sama seperti PDF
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
      <title>Laporan Produk Expired</title>
      <style>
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
        }
        
        th, td {
          border: 1px solid #ddd;
          padding: 8px 6px;
          text-align: left;
          vertical-align: middle;
        }
        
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
        
        .expired {
          color: #e74c3c;
          font-weight: bold;
        }
        
        .near-expired {
          color: #f39c12;
          font-weight: bold;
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
          margin: 10mm;
        }
        
        @media print {
          body {
            margin: 0;
            padding: 10mm;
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

// Fungsi Export PDF yang diperbaiki dengan styling konsisten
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

  // Set margin yang konsisten
  const margin = 15;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - (margin * 2);

  let currentY = margin;

  // Header Section
  if (logoBase64.value) {
    try {
      doc.addImage(logoBase64.value, 'PNG', margin, currentY, 25, 20);
    } catch (error) {
      console.warn('Error adding logo to PDF:', error);
    }
  }

  // Company Info
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(44, 62, 80);
  doc.text('BAMBU RUNCING PETSHOP', margin + 30, currentY + 8);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(127, 140, 141);
  doc.text('Jl.Wates No.Km 5, RW.5, Ambarketawang, Gamping, Kab. Sleman, DIY', margin + 30, currentY + 14);
  doc.text('Telp: 0838-6764-0588 | Email: bamburuncing@gmail.com', margin + 30, currentY + 18);

  // Date
  doc.text(`Tanggal Cetak: ${currentDate.value}`, pageWidth - margin - 40, currentY + 8);

  currentY += 25;

  // Header line
  doc.setLineWidth(0.5);
  doc.setDrawColor(44, 62, 80);
  doc.line(margin, currentY, pageWidth - margin, currentY);
  
  currentY += 10;

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(44, 62, 80);
  doc.text('LAPORAN PRODUK EXPIRED', pageWidth / 2, currentY, { align: 'center' });

  currentY += 5;

  // Blue divider
  doc.setLineWidth(2);
  doc.setDrawColor(52, 152, 219);
  doc.line(pageWidth / 2 - 25, currentY, pageWidth / 2 + 25, currentY);

  currentY += 8;

  // Period
  const periode = props.startDate && props.endDate ? 
    `${formatDate(props.startDate)} - ${formatDate(props.endDate)}` : 
    props.startDate ? 
      formatDate(props.startDate) : 
      'Semua';
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(127, 140, 141);
  doc.text(`Tanggal Expired: ${periode}`, pageWidth / 2, currentY, { align: 'center' });

  currentY += 15;

  // Table
  const headers = ['No.', 'Exp ID', 'Nama Produk', 'Jumlah', 'Tanggal Expired', 'Jangka Waktu'];
  const columnWidths = [12, 20, 45, 18, 30, 25];
  const rowHeight = 8;

  // Table header
  doc.setFillColor(52, 152, 219);
  doc.rect(margin, currentY, contentWidth, rowHeight, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  
  let currentX = margin;
  headers.forEach((header, index) => {
    doc.text(header, currentX + columnWidths[index] / 2, currentY + 5, { align: 'center' });
    currentX += columnWidths[index];
  });

  currentY += rowHeight;

  // Table data
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);

  allData.value.forEach((item, index) => {
    // Check if we need a new page
    if (currentY > pageHeight - 40) {
      doc.addPage();
      currentY = margin;
      
      // Redraw header on new page
      doc.setFillColor(52, 152, 219);
      doc.rect(margin, currentY, contentWidth, rowHeight, 'F');
      
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(255, 255, 255);
      currentX = margin;
      headers.forEach((header, idx) => {
        doc.text(header, currentX + columnWidths[idx] / 2, currentY + 5, { align: 'center' });
        currentX += columnWidths[idx];
      });
      
      currentY += rowHeight;
      doc.setFont('helvetica', 'normal');
    }

    // Alternate row colors
    if (index % 2 === 0) {
      doc.setFillColor(249, 249, 249);
      doc.rect(margin, currentY, contentWidth, rowHeight, 'F');
    }

    // Row data
    currentX = margin;
    const rowData = [
      (index + 1).toString(),
      item.exp_id,
      item.nama_produk.length > 25 ? item.nama_produk.substring(0, 22) + '...' : item.nama_produk,
      item.jumlah.toString(),
      item.tanggal_expired,
      `${item.jangka_waktu} Hari`
    ];

    rowData.forEach((data, idx) => {
      // Set color for jangka waktu
      if (idx === 5) {
        if (item.jangka_waktu <= 0) {
          doc.setTextColor(231, 76, 60);
        } else if (item.jangka_waktu <= 30) {
          doc.setTextColor(243, 156, 18);
        } else {
          doc.setTextColor(44, 62, 80);
        }
      } else {
        doc.setTextColor(44, 62, 80);
      }

      const align = [0, 3, 5].includes(idx) ? 'center' : 'left';
      const textX = align === 'center' ? currentX + columnWidths[idx] / 2 : currentX + 2;
      
      doc.text(data, textX, currentY + 5, { align });
      currentX += columnWidths[idx];
    });

    currentY += rowHeight;
  });

  // Footer
  currentY += 15;
  if (currentY > pageHeight - 30) {
    doc.addPage();
    currentY = margin + 20;
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(127, 140, 141);
  doc.text('Dicetak Oleh:', margin, currentY);
  doc.text(`${userData.value.nama || ''}`, margin, currentY + 20);
  doc.text(`(${userRoleDisplay.value})`, margin, currentY + 25);

  // Save PDF
  const fileName = `LaporanProdukExpired_${new Date().toISOString().split('T')[0]}.pdf`;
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

@media print {
  .print-only {
    display: block;
  }
}
</style>