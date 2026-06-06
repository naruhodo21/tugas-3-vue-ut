// ============================================
// App: Stok Bahan Ajar
// Tugas Praktik 3 — Vue Component & Template
// ============================================

var stokApp = new Vue({
  el: '#app',

  data: function () {
    var d = JSON.parse(JSON.stringify(dataBahanAjar));
    return {
      upbjjList: d.upbjjList,
      kategoriList: d.kategoriList,
      daftarStok: d.stok,
      paketList: d.paket,

      // Filter & pencarian
      cariJudul: '',
      filterKategori: '',
      filterUpbjj: '',
      filterStatus: '',

      // Sorting
      sortKey: 'kode',
      sortAsc: true,

      // Form tambah/edit stok
      showForm: false,
      isEditing: false,
      editIndex: -1,
      form: {
        kode: '',
        judul: '',
        kategori: '',
        upbjj: '',
        lokasiRak: '',
        harga: '',
        qty: '',
        safety: '',
        catatanHTML: ''
      },

      // Detail
      showDetail: false,
      detailItem: null,

      // Notifikasi
      notif: {
        show: false,
        type: 'info',
        message: ''
      }
    };
  },

  computed: {
    // === Computed Property 1: stokFiltered ===
    // Memfilter dan mengurutkan daftar stok berdasarkan kriteria pencarian
    stokFiltered: function () {
      var self = this;
      var hasil = this.daftarStok.filter(function (item) {
        // Filter berdasarkan pencarian judul/kode
        var matchJudul = item.judul.toLowerCase().indexOf(self.cariJudul.toLowerCase()) !== -1 ||
                         item.kode.toLowerCase().indexOf(self.cariJudul.toLowerCase()) !== -1;
        // Filter berdasarkan kategori
        var matchKategori = !self.filterKategori || item.kategori === self.filterKategori;
        // Filter berdasarkan UPBJJ
        var matchUpbjj = !self.filterUpbjj || item.upbjj === self.filterUpbjj;
        // Filter berdasarkan status stok
        var matchStatus = true;
        if (self.filterStatus === 'aman') {
          matchStatus = item.qty > item.safety;
        } else if (self.filterStatus === 'menipis') {
          matchStatus = item.qty > 0 && item.qty <= item.safety;
        } else if (self.filterStatus === 'habis') {
          matchStatus = item.qty === 0;
        }
        return matchJudul && matchKategori && matchUpbjj && matchStatus;
      });

      // Sorting berdasarkan kolom yang dipilih
      var key = self.sortKey;
      var asc = self.sortAsc;
      hasil.sort(function (a, b) {
        var valA = a[key];
        var valB = b[key];
        if (typeof valA === 'string') {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }
        if (valA < valB) return asc ? -1 : 1;
        if (valA > valB) return asc ? 1 : -1;
        return 0;
      });

      return hasil;
    },

    // === Computed Property 2: ringkasanStok ===
    // Menghitung ringkasan statistik stok keseluruhan
    ringkasanStok: function () {
      var total = this.daftarStok.length;
      var aman = 0, menipis = 0, habis = 0, totalQty = 0;

      this.daftarStok.forEach(function (item) {
        totalQty += item.qty;
        if (item.qty === 0) habis++;
        else if (item.qty <= item.safety) menipis++;
        else aman++;
      });

      return { total: total, aman: aman, menipis: menipis, habis: habis, totalQty: totalQty };
    }
  },

  methods: {
    // === Method: sortBy ===
    // Mengatur kolom dan arah sorting
    sortBy: function (key) {
      if (this.sortKey === key) {
        this.sortAsc = !this.sortAsc;
      } else {
        this.sortKey = key;
        this.sortAsc = true;
      }
    },

    // === Method: openAddForm ===
    // Membuka form tambah bahan ajar baru
    openAddForm: function () {
      this.isEditing = false;
      this.editIndex = -1;
      this.form = {
        kode: '', judul: '', kategori: '', upbjj: '',
        lokasiRak: '', harga: '', qty: '', safety: '', catatanHTML: ''
      };
      this.showForm = true;
    },

    // === Method: openEditForm ===
    // Membuka form edit bahan ajar yang ada
    openEditForm: function (index) {
      this.isEditing = true;
      var filteredItem = this.stokFiltered[index];
      // Cari index asli di daftarStok
      var realIndex = -1;
      for (var i = 0; i < this.daftarStok.length; i++) {
        if (this.daftarStok[i].kode === filteredItem.kode) {
          realIndex = i;
          break;
        }
      }
      this.editIndex = realIndex;
      this.form = JSON.parse(JSON.stringify(filteredItem));
      this.showForm = true;
    },

    // === Method: simpanStok ===
    // Menerima data dari komponen stok-form, simpan ke array
    simpanStok: function (formData) {
      var data = {
        kode: String(formData.kode).trim(),
        judul: String(formData.judul).trim(),
        kategori: formData.kategori,
        upbjj: formData.upbjj,
        lokasiRak: String(formData.lokasiRak).trim(),
        harga: Number(formData.harga),
        qty: Number(formData.qty),
        safety: Number(formData.safety),
        catatanHTML: formData.catatanHTML || ''
      };

      if (this.isEditing && this.editIndex >= 0) {
        // Cek duplikat kode (kecuali item yang sedang diedit)
        Vue.set(this.daftarStok, this.editIndex, data);
        this.tampilkanNotif('success', 'Stok "' + data.judul + '" berhasil diperbarui.');
      } else {
        // Cek duplikat kode
        var dup = this.daftarStok.some(function (item) {
          return item.kode.toLowerCase() === data.kode.toLowerCase();
        });
        if (dup) {
          this.tampilkanNotif('danger', 'Kode "' + data.kode + '" sudah ada!');
          return;
        }
        this.daftarStok.push(data);
        this.tampilkanNotif('success', 'Stok "' + data.judul + '" berhasil ditambahkan.');
      }

      this.showForm = false;
    },

    // === Method: hapusStok ===
    // Menghapus item stok dari array
    hapusStok: function (index) {
      var item = this.stokFiltered[index];
      if (confirm('Yakin ingin menghapus "' + item.judul + '"?')) {
        var idx = this.daftarStok.indexOf(item);
        if (idx !== -1) {
          this.daftarStok.splice(idx, 1);
          this.tampilkanNotif('warning', '"' + item.judul + '" telah dihapus.');
        }
      }
    },

    // === Method: lihatDetail ===
    // Menampilkan detail item stok di modal
    lihatDetail: function (index) {
      this.detailItem = this.stokFiltered[index];
      this.showDetail = true;
    },

    // === Method: tampilkanNotif ===
    // Menampilkan notifikasi melalui komponen sitta-notifikasi
    tampilkanNotif: function (type, message) {
      this.notif = { show: true, type: type, message: message };
    },

    // === Method: resetFilter ===
    // Mereset semua filter ke kondisi awal
    resetFilter: function () {
      this.cariJudul = '';
      this.filterKategori = '';
      this.filterUpbjj = '';
      this.filterStatus = '';
    }
  },

  watch: {
    // === Watcher 1: cariJudul ===
    // Memantau perubahan input pencarian dan log ke console
    cariJudul: function (valBaru, valLama) {
      if (valBaru.length > 0) {
        console.log('[Watcher cariJudul] Pencarian diubah dari "' + valLama + '" menjadi "' + valBaru + '"');
        console.log('[Watcher cariJudul] Ditemukan: ' + this.stokFiltered.length + ' item');
      }
    },

    // === Watcher 2: filterStatus ===
    // Memantau perubahan filter status dan memberikan informasi
    filterStatus: function (valBaru) {
      if (valBaru) {
        var label = '';
        if (valBaru === 'aman') label = 'Stok Tersedia (Aman)';
        else if (valBaru === 'menipis') label = 'Stok Menipis';
        else if (valBaru === 'habis') label = 'Stok Habis';
        console.log('[Watcher filterStatus] Filter status diubah ke: ' + label);
        this.tampilkanNotif('info', 'Filter diubah ke: ' + label);
      }
    },

    // === Watcher 3: daftarStok (deep watcher) ===
    // Memantau perubahan pada array stok secara deep
    daftarStok: {
      handler: function (newVal) {
        console.log('[Watcher daftarStok] Data stok berubah, total item: ' + newVal.length);
      },
      deep: true
    }
  }
});
