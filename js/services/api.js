// ============================================
// Service: SittaAPI
// Menangani akses data untuk aplikasi SITTA UT.
// Membaca data secara dinamis dari data/dataBahanAjar.json.
// Jika dibuka tanpa server lokal (CORS error pada file://),
// system akan menggunakan fallback local data agar aplikasi tetap jalan.
// ============================================

(function (window) {
  var fallbackData = {
    "upbjjList": [
      "Jakarta",
      "Surabaya",
      "Makassar",
      "Padang",
      "Denpasar"
    ],
    "kategoriList": [
      "MK Wajib",
      "MK Pilihan",
      "Praktikum",
      "Problem-Based"
    ],
    "pengirimanList": [
      {
        "kode": "REG",
        "nama": "Reguler (3-5 hari)"
      },
      {
        "kode": "EXP",
        "nama": "Ekspres (1-2 hari)"
      }
    ],
    "paket": [
      {
        "kode": "PAKET-UT-001",
        "nama": "PAKET IPS Dasar",
        "isi": [
          "EKMA4116",
          "EKMA4115"
        ],
        "harga": 120000
      },
      {
        "kode": "PAKET-UT-002",
        "nama": "PAKET IPA Dasar",
        "isi": [
          "BIOL4201",
          "FISIP4001"
        ],
        "harga": 140000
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
            {
              "waktu": "2025-08-25 10:12:20",
              "keterangan": "Penerimaan di Loket: TANGSEL"
            }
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
