// ============================================
// Vue Root App: SITTA UT
// Inisialisasi root instance, state, filter global, dan watcher
// ============================================

// --- 1. Global Filters ---
// Filter: Mengubah angka menjadi format mata uang Rupiah
Vue.filter('rupiah', function (value) {
  if (value === undefined || value === null) return 'Rp 0';
  return 'Rp ' + Number(value).toLocaleString('id-ID');
});

// Filter: Menambahkan kata "buah" pada kuantitas
Vue.filter('satuan', function (value) {
  if (value === undefined || value === null) return '0 buah';
  return value + ' buah';
});

// Filter: Memformat string tanggal (YYYY-MM-DD atau bebas) ke format teks Indonesia
Vue.filter('tanggal', function (value) {
  if (!value) return '-';
  // Jika formatnya YYYY-MM-DD
  var parts = value.split('-');
  if (parts.length === 3) {
    var year = parts[0];
    var monthIndex = parseInt(parts[1], 10) - 1;
    var day = parseInt(parts[2], 10);
    
    var months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    
    if (monthIndex >= 0 && monthIndex < 12) {
      return day + ' ' + months[monthIndex] + ' ' + year;
    }
  }
  return value; // Kembalikan nilai asli jika sudah berformat teks
});


// --- 2. Root Vue Instance ---
var app = new Vue({
  el: '#app',

  data: function () {
    return {
      // Menu Tab Aktif
      tab: 'stok', // 'stok' | 'tracking' | 'order'

      // Master Data (diisi via API)
      upbjjList: [],
      kategoriList: [],
      pengirimanList: [],
      paket: [],

      // Dynamic State
      stok: [],
      tracking: [],

      // UI State
      loading: true,
      notif: {
        show: false,
        type: 'info',
        message: ''
      }
    };
  },

  computed: {
    // Computed 1: Total bahan ajar (jumlah judul)
    totalBahanAjar: function () {
      return this.stok.length;
    },

    // Computed 2: Total UPBJJ
    totalUpbjj: function () {
      return this.upbjjList.length;
    },

    // Computed 3: Total Paket
    totalPaket: function () {
      return this.paket.length;
    },

    // Computed 4: Total DO
    totalDO: function () {
      return this.tracking.length;
    },

    // Computed 5: Ringkasan statistik stok
    ringkasanStok: function () {
      var totalQty = 0;
      var aman = 0;
      var menipis = 0;
      var habis = 0;

      this.stok.forEach(function (item) {
        totalQty += item.qty;
        if (item.qty === 0) {
          habis++;
        } else if (item.qty <= item.safety) {
          menipis++;
        } else {
          aman++;
        }
      });

      return {
        totalQty: totalQty,
        aman: aman,
        menipis: menipis,
        habis: habis
      };
    }
  },

  watch: {
    // Watcher 1: Memantau perpindahan tab dan log aktivitas
    tab: function (valBaru, valLama) {
      console.log('[Watcher tab] Halaman aktif diubah dari "' + valLama + '" menjadi "' + valBaru + '"');
    },

    // Watcher 2: Memantau perubahan data stok (Deep Watcher)
    stok: {
      handler: function (newVal) {
        console.log('[Watcher stok] Perubahan terdeteksi pada daftar stok. Menyimpan ke LocalStorage.');
        this.saveState();
      },
      deep: true
    },

    // Watcher 3: Memantau perubahan data tracking (Deep Watcher)
    tracking: {
      handler: function (newVal) {
        console.log('[Watcher tracking] Perubahan terdeteksi pada data tracking DO. Menyimpan ke LocalStorage.');
        this.saveState();
      },
      deep: true
    }
  },

  created: function () {
    var self = this;
    
    // Coba load data dinamis dari SittaAPI
    window.SittaAPI.fetchData().then(function (data) {
      // Inisialisasi master data dropdown
      self.upbjjList = data.upbjjList;
      self.kategoriList = data.kategoriList;
      self.pengirimanList = data.pengirimanList;
      self.paket = data.paket;

      // Cek apakah ada data tersimpan di localStorage dari pengerjaan sebelumnya
      var savedState = localStorage.getItem('sitta_state');
      if (savedState) {
        try {
          var parsed = JSON.parse(savedState);
          self.stok = parsed.stok;
          self.tracking = parsed.tracking;
          console.log('[Vue Root] State dimuat dari LocalStorage.');
        } catch (e) {
          console.error('[Vue Root] Gagal mem-parse LocalStorage. Menggunakan default JSON data.', e);
          self.stok = data.stok;
          self.tracking = data.tracking;
        }
      } else {
        // Gunakan default data dari API jika belum ada state tersimpan
        self.stok = data.stok;
        self.tracking = data.tracking;
        self.saveState();
        console.log('[Vue Root] Default data diinisialisasi.');
      }

      self.loading = false;
    });
  },

  methods: {
    // Menyimpan state dinamis ke localStorage agar persisten
    saveState: function () {
      var stateObj = {
        stok: this.stok,
        tracking: this.tracking
      };
      localStorage.setItem('sitta_state', JSON.stringify(stateObj));
    },

    // Menampilkan banner notifikasi sementara
    showNotification: function (type, message) {
      var self = this;
      this.notif.show = true;
      this.notif.type = type;
      this.notif.message = message;
      
      // Auto-hide setelah 5 detik
      setTimeout(function () {
        self.notif.show = false;
      }, 5000);
    },

    // Trigger modal tambah stok baru
    openAddStok: function () {
      this.$refs.modal.open('form', null, false);
    },

    // Trigger modal edit stok
    openEditStok: function (item) {
      this.$refs.modal.open('form', item, true);
    },

    // Trigger modal detail stok
    viewDetailStok: function (item) {
      this.$refs.modal.open('detail', item, false);
    },

    // Menyimpan penambahan atau pengeditan stok
    saveStok: function (payload) {
      var itemData = payload.item;
      var isEditing = payload.isEditing;
      var self = this;

      if (isEditing) {
        // Mode Edit: Temukan item berdasarkan kode dan update
        var foundIdx = -1;
        for (var i = 0; i < this.stok.length; i++) {
          if (this.stok[i].kode === itemData.kode) {
            foundIdx = i;
            break;
          }
        }

        if (foundIdx !== -1) {
          // Gunakan Vue.set untuk reaktivitas
          Vue.set(this.stok, foundIdx, itemData);
          this.showNotification('success', 'Stok buku "' + itemData.judul + '" berhasil diperbarui.');
          console.log('[Vue Root] Update stok berhasil:', itemData.kode);
        }
      } else {
        // Mode Tambah Baru
        this.stok.push(itemData);
        this.showNotification('success', 'Stok buku baru "' + itemData.judul + '" berhasil ditambahkan.');
        console.log('[Vue Root] Tambah stok baru berhasil:', itemData.kode);
      }
    },

    // Menghapus data stok dengan konfirmasi popup
    deleteStok: function (item) {
      var confirmDelete = confirm('Apakah Anda yakin ingin menghapus data stok buku "' + item.judul + '" (' + item.kode + ')?');
      if (confirmDelete) {
        var idx = this.stok.indexOf(item);
        if (idx !== -1) {
          this.stok.splice(idx, 1);
          this.showNotification('warning', 'Stok buku "' + item.judul + '" telah dihapus dari sistem.');
          console.log('[Vue Root] Hapus stok berhasil:', item.kode);
        }
      }
    },

    // Membuat Delivery Order (DO) baru dari formulir pemesanan
    createDO: function (newDo) {
      var self = this;
      
      // Tambah ke array tracking
      var itemObj = {};
      itemObj[newDo.doNumber] = newDo.data;
      this.tracking.push(itemObj);

      this.showNotification('success', 'Pemesanan berhasil dibuat dengan Nomor DO: ' + newDo.doNumber);
      console.log('[Vue Root] DO baru ditambahkan:', newDo.doNumber);

      // Kurangi stok bahan ajar yang terikat pada paket tersebut secara otomatis!
      // Cari paket yang dipilih
      var selectedPaket = null;
      for (var i = 0; i < this.paket.length; i++) {
        if (this.paket[i].kode === newDo.data.paket) {
          selectedPaket = this.paket[i];
          break;
        }
      }

      if (selectedPaket && selectedPaket.isi) {
        selectedPaket.isi.forEach(function (modulKode) {
          // Cari modul di data stok dan kurangi qty nya dengan 1
          for (var j = 0; j < self.stok.length; j++) {
            if (self.stok[j].kode === modulKode) {
              if (self.stok[j].qty > 0) {
                self.stok[j].qty--;
                console.log('[Vue Root] Otomatis memotong stok modul ' + modulKode + ', sisa: ' + self.stok[j].qty);
              }
            }
          }
        });
      }

      // Pindahkan halaman aktif ke 'tracking'
      this.tab = 'tracking';

      // Auto-populate kata kunci pencarian di halaman tracking
      // Menggunakan $nextTick agar element tracking-timeline sudah termuat terlebih dahulu
      this.$nextTick(function () {
        if (self.$refs.trackingComp) {
          self.$refs.trackingComp.searchQuery = newDo.doNumber;
          self.$refs.trackingComp.search();
        }
      });
    },

    // Dipanggil saat log perjalanan DO di-update di komponen tracking
    handleDoUpdated: function () {
      // Pemicu log watcher untuk update localStorage
      this.saveState();
      this.showNotification('info', 'Status perjalanan pengiriman DO diperbarui.');
    }
  }
});
