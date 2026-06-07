// ============================================
// Service: SittaAPI
// Menangani akses data untuk aplikasi SITTA UT.
// Membaca data secara dinamis dari data/dataBahanAjar.json.
// Jika dibuka tanpa server lokal (CORS error pada file://),
// system akan menggunakan fallbackData agar aplikasi tetap jalan.
// ============================================

(function (window) {
  // Fallback data — digunakan saat fetch JSON gagal (misal: dibuka via file://)
  var fallbackData = {
    "upbjjList": [
      "Jakarta",
      "Surabaya",
      "Makassar",
      "Padang",
      "Denpasar",
      "Bandung",
      "Semarang",
      "Medan"
    ],
    "kategoriList": [
      "MK Wajib",
      "MK Pilihan",
      "Praktikum",
      "Problem-Based"
    ],
    "pengirimanList": [
      { "kode": "REG", "nama": "Reguler (3-5 hari)" },
      { "kode": "EXP", "nama": "Ekspres (1-2 hari)" }
    ],
    "paket": [
      {
        "kode": "PAKET-UT-001",
        "nama": "PAKET IPS Dasar",
        "isi": ["EKMA4116", "EKMA4115"],
        "harga": 120000
      },
      {
        "kode": "PAKET-UT-002",
        "nama": "PAKET IPA Dasar",
        "isi": ["BIOL4201", "FISIP4001"],
        "harga": 140000
      },
      {
        "kode": "PAKET-UT-003",
        "nama": "PAKET Teknik Informatika",
        "isi": ["MSIM4101", "MSIM4205"],
        "harga": 160000
      }
    ],
    "stok": [
      {
        "kode": "EKMA4116",
        "judul": "Pengantar Manajemen",
        "kategori": "MK Wajib",
        "upbjj": "Jakarta",
        "lokasiRak": "R1-A3",
        "harga": 65000,
        "qty": 28,
        "safety": 20,
        "catatanHTML": "<em>Edisi 2024, cetak ulang</em>"
      },
      {
        "kode": "EKMA4115",
        "judul": "Pengantar Akuntansi",
        "kategori": "MK Wajib",
        "upbjj": "Jakarta",
        "lokasiRak": "R1-A4",
        "harga": 60000,
        "qty": 7,
        "safety": 15,
        "catatanHTML": "<strong>Cover baru</strong>"
      },
      {
        "kode": "BIOL4201",
        "judul": "Biologi Umum (Praktikum)",
        "kategori": "Praktikum",
        "upbjj": "Surabaya",
        "lokasiRak": "R3-B2",
        "harga": 80000,
        "qty": 12,
        "safety": 10,
        "catatanHTML": "Butuh <u>pendingin</u> untuk kit basah"
      },
      {
        "kode": "FISIP4001",
        "judul": "Dasar-Dasar Sosiologi",
        "kategori": "MK Pilihan",
        "upbjj": "Makassar",
        "lokasiRak": "R2-C1",
        "harga": 55000,
        "qty": 2,
        "safety": 8,
        "catatanHTML": "Stok <i>menipis</i>, prioritaskan reorder"
      },
      {
        "kode": "MSIM4101",
        "judul": "Pengantar Sistem Informasi",
        "kategori": "MK Wajib",
        "upbjj": "Bandung",
        "lokasiRak": "R4-D1",
        "harga": 72000,
        "qty": 35,
        "safety": 15,
        "catatanHTML": "Edisi terbaru <strong>2025</strong>"
      },
      {
        "kode": "MSIM4205",
        "judul": "Basis Data",
        "kategori": "MK Wajib",
        "upbjj": "Semarang",
        "lokasiRak": "R4-D3",
        "harga": 68000,
        "qty": 0,
        "safety": 10,
        "catatanHTML": "<span style='color:red'>Stok habis, menunggu cetak ulang</span>"
      },
      {
        "kode": "LING1101",
        "judul": "Pengantar Ilmu Lingkungan (Praktikum)",
        "kategori": "Praktikum",
        "upbjj": "Denpasar",
        "lokasiRak": "R5-E2",
        "harga": 90000,
        "qty": 18,
        "safety": 12,
        "catatanHTML": "Termasuk <em>kit lapangan</em>"
      },
      {
        "kode": "MKDU4110",
        "judul": "Bahasa Indonesia",
        "kategori": "MK Wajib",
        "upbjj": "Medan",
        "lokasiRak": "R1-A1",
        "harga": 50000,
        "qty": 45,
        "safety": 20,
        "catatanHTML": "Edisi revisi <em>2024</em>, distribusi nasional"
      }
    ],
    "tracking": [
      {
        "DO2025-001": {
          "nim": "123456789",
          "nama": "Rina Wulandari",
          "status": "Dalam Perjalanan",
          "ekspedisi": "Reguler (3-5 hari)",
          "tanggalKirim": "25 Agustus 2025",
          "paket": "PAKET-UT-001",
          "total": 120000,
          "perjalanan": [
            { "waktu": "2025-08-25 10:12:20", "keterangan": "Penerimaan di Loket: TANGSEL" }
          ]
        }
      }
    ]
  };

  var SittaAPI = {
    fetchData: function () {
      return fetch('data/dataBahanAjar.json')
        .then(function (response) {
          if (!response.ok) {
            throw new Error('Respons jaringan bermasalah.');
          }
          return response.json();
        })
        .catch(function (error) {
          console.warn('[SittaAPI] Tidak dapat memuat JSON secara dinamis (biasanya karena CORS pada file://). Menggunakan local fallback data.', error);
          // Return deep copy dari fallback data
          return JSON.parse(JSON.stringify(fallbackData));
        });
    }
  };

  window.SittaAPI = SittaAPI;
})(window);
