// ============================================
// SITTA - Vue Global Filters
// Tugas Praktik 3 — Vue Component & Template
// ============================================
// Filter digunakan untuk formatting data teks
// Penggunaan: {{ value | namaFilter }}

// === Filter 1: rupiah ===
// Memformat angka menjadi format mata uang Rupiah Indonesia
// Contoh: {{ 65000 | rupiah }} => "Rp 65.000"
Vue.filter('rupiah', function (value) {
  if (value === null || value === undefined || value === '') return 'Rp 0';
  return 'Rp ' + Number(value).toLocaleString('id-ID');
});

// === Filter 2: tanggal ===
// Memformat string tanggal (YYYY-MM-DD) menjadi format Indonesia
// Contoh: {{ "2025-08-25" | tanggal }} => "25 Agustus 2025"
Vue.filter('tanggal', function (value) {
  if (!value) return '-';
  var bulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  var parts = value.split('-');
  if (parts.length < 3) return value;
  var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear();
});

// === Filter 3: uppercase ===
// Mengubah teks menjadi huruf kapital semua
// Contoh: {{ "jakarta" | uppercase }} => "JAKARTA"
Vue.filter('uppercase', function (value) {
  if (!value) return '';
  return String(value).toUpperCase();
});

// === Filter 4: capitalize ===
// Mengubah huruf pertama setiap kata menjadi kapital
// Contoh: {{ "bahan ajar" | capitalize }} => "Bahan Ajar"
Vue.filter('capitalize', function (value) {
  if (!value) return '';
  return String(value).replace(/\b\w/g, function (char) {
    return char.toUpperCase();
  });
});

// === Filter 5: truncate ===
// Memotong teks panjang dan menambahkan "..."
// Contoh: {{ "teks panjang sekali" | truncate(10) }} => "teks panja..."
Vue.filter('truncate', function (value, length) {
  if (!value) return '';
  length = length || 30;
  if (value.length <= length) return value;
  return value.substring(0, length) + '...';
});

// === Filter 6: satuan ===
// Menambahkan kata "buah" pada kuantitas
// Contoh: {{ 28 | satuan }} => "28 buah"
Vue.filter('satuan', function (value) {
  if (value === undefined || value === null) return '0 buah';
  return value + ' buah';
});
