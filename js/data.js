// ============================================
// SITTA - Data Bahan Ajar
// Tugas Praktik 3 — Vue Component & Template
// ============================================
// Data ini digunakan oleh semua halaman sebagai sumber data utama

var dataBahanAjar = {

  // Daftar UPBJJ (Unit Program Belajar Jarak Jauh)
  upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar", "Bandung", "Semarang", "Medan"],

  // Daftar Kategori Bahan Ajar
  kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],

  // Jenis Pengiriman
  pengirimanList: [
    { kode: "REG", nama: "Reguler (3-5 hari)", biaya: 15000 },
    { kode: "EXP", nama: "Ekspres (1-2 hari)", biaya: 30000 },
    { kode: "SAME", nama: "Same Day", biaya: 50000 }
  ],

  // Daftar Paket Bahan Ajar
  paket: [
    { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116", "EKMA4115"], harga: 120000 },
    { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201", "FISIP4001"], harga: 140000 },
    { kode: "PAKET-UT-003", nama: "PAKET Teknik Informatika", isi: ["MSIM4101", "MSIM4205"], harga: 160000 }
  ],

  // Stok Bahan Ajar (diperbanyak dari Tugas 2)
  stok: [
    {
      kode: "EKMA4116",
      judul: "Pengantar Manajemen",
      kategori: "MK Wajib",
      upbjj: "Jakarta",
      lokasiRak: "R1-A3",
      harga: 65000,
      qty: 28,
      safety: 20,
      catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
    },
    {
      kode: "EKMA4115",
      judul: "Pengantar Akuntansi",
      kategori: "MK Wajib",
      upbjj: "Jakarta",
      lokasiRak: "R1-A4",
      harga: 60000,
      qty: 7,
      safety: 15,
      catatanHTML: "<strong>Cover baru</strong>"
    },
    {
      kode: "BIOL4201",
      judul: "Biologi Umum (Praktikum)",
      kategori: "Praktikum",
      upbjj: "Surabaya",
      lokasiRak: "R3-B2",
      harga: 80000,
      qty: 12,
      safety: 10,
      catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
    },
    {
      kode: "FISIP4001",
      judul: "Dasar-Dasar Sosiologi",
      kategori: "MK Pilihan",
      upbjj: "Makassar",
      lokasiRak: "R2-C1",
      harga: 55000,
      qty: 2,
      safety: 8,
      catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
    },
    {
      kode: "MSIM4101",
      judul: "Pengantar Sistem Informasi",
      kategori: "MK Wajib",
      upbjj: "Bandung",
      lokasiRak: "R4-D1",
      harga: 72000,
      qty: 35,
      safety: 15,
      catatanHTML: "Edisi terbaru <strong>2025</strong>"
    },
    {
      kode: "MSIM4205",
      judul: "Basis Data",
      kategori: "MK Wajib",
      upbjj: "Semarang",
      lokasiRak: "R4-D3",
      harga: 68000,
      qty: 0,
      safety: 10,
      catatanHTML: "<span style='color:red'>Stok habis, menunggu cetak ulang</span>"
    },
    {
      kode: "LING1101",
      judul: "Pengantar Ilmu Lingkungan (Praktikum)",
      kategori: "Praktikum",
      upbjj: "Denpasar",
      lokasiRak: "R5-E2",
      harga: 90000,
      qty: 18,
      safety: 12,
      catatanHTML: "Termasuk <em>kit lapangan</em>"
    },
    {
      kode: "MKDU4110",
      judul: "Bahasa Indonesia",
      kategori: "MK Wajib",
      upbjj: "Medan",
      lokasiRak: "R1-A1",
      harga: 50000,
      qty: 45,
      safety: 20,
      catatanHTML: "Edisi revisi <em>2024</em>, distribusi nasional"
    }
  ],

  // Simulasi data tracking Delivery Order
  tracking: {
    "DO2025-0001": {
      nim: "123456789",
      nama: "Rina Wulandari",
      status: "Dalam Perjalanan",
      ekspedisi: "JNE",
      tanggalKirim: "2025-08-25",
      paket: "PAKET-UT-001",
      total: 135000,
      upbjj: "Jakarta",
      alamat: "Jl. Merpati No. 12, Tangerang Selatan",
      perjalanan: [
        { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
        { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
        { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
      ]
    },
    "DO2025-0002": {
      nim: "987654321",
      nama: "Budi Santoso",
      status: "Diproses",
      ekspedisi: "SiCepat",
      tanggalKirim: "2025-09-01",
      paket: "PAKET-UT-002",
      total: 170000,
      upbjj: "Surabaya",
      alamat: "Jl. Raya Darmo No. 45, Surabaya",
      perjalanan: [
        { waktu: "2025-09-01 09:30:00", keterangan: "Pesanan diterima dan sedang diproses" }
      ]
    },
    "DO2025-0003": {
      nim: "456789123",
      nama: "Siti Nurhaliza",
      status: "Tiba di Tujuan",
      ekspedisi: "JNE",
      tanggalKirim: "2025-07-15",
      paket: "PAKET-UT-003",
      total: 190000,
      upbjj: "Bandung",
      alamat: "Jl. Dago No. 88, Bandung",
      perjalanan: [
        { waktu: "2025-07-15 08:00:00", keterangan: "Penerimaan di Loket: BANDUNG" },
        { waktu: "2025-07-15 14:30:00", keterangan: "Tiba di Hub: BANDUNG" },
        { waktu: "2025-07-16 10:00:00", keterangan: "Diteruskan ke Kantor Tujuan" },
        { waktu: "2025-07-16 16:45:00", keterangan: "Paket telah tiba di tujuan" }
      ]
    }
  }
};
