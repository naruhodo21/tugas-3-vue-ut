// ============================================
// App: Tracking Delivery Order
// Tugas Praktik 3 — Vue Component & Template
// ============================================

var trackingApp = new Vue({
  el: '#app',

  data: function () {
    var d = JSON.parse(JSON.stringify(dataBahanAjar));
    return {
      trackingData: d.tracking,
      paketList: d.paket,
      pengirimanList: d.pengirimanList,

      // Pencarian DO
      cariDO: '',
      doDitemukan: null,
      doNotFound: false,

      // Filter tracking list
      filterStatus: '',

      // Form buat DO baru
      showForm: false,
      form: {
        kodeDO: '',
        nim: '',
        nama: '',
        paket: '',
        jenisKirim: 'REG',
        total: ''
      },
      formErrors: {},

      // Notifikasi
      notif: {
        show: false,
        type: 'info',
        message: ''
      }
    };
  },

  computed: {
    // === Computed Property 1: daftarDO ===
    // Mengubah objek tracking menjadi array dan filter berdasarkan status
    daftarDO: function () {
      var self = this;
      var list = [];
      var keys = Object.keys(this.trackingData);

      // Iterasi name-based index (key = kode DO)
      for (var i = 0; i < keys.length; i++) {
        var key = keys[i];
        var item = this.trackingData[key];
        list.push({
          kodeDO: key,
          nim: item.nim,
          nama: item.nama,
          status: item.status,
          ekspedisi: item.ekspedisi,
          tanggalKirim: item.tanggalKirim,
          paket: item.paket,
          total: item.total,
          alamat: item.alamat || '',
          perjalanan: item.perjalanan
        });
      }

      // Filter berdasarkan status jika dipilih
      if (this.filterStatus) {
        list = list.filter(function (item) {
          return item.status === self.filterStatus;
        });
      }

      return list;
    },

    // === Computed Property 2: ringkasanTracking ===
    // Menghitung ringkasan status semua DO
    ringkasanTracking: function () {
      var total = Object.keys(this.trackingData).length;
      var diproses = 0, dalamPerjalanan = 0, selesai = 0;

      var keys = Object.keys(this.trackingData);
      for (var i = 0; i < keys.length; i++) {
        var status = this.trackingData[keys[i]].status;
        if (status === 'Diproses') diproses++;
        else if (status === 'Dalam Perjalanan') dalamPerjalanan++;
        else if (status === 'Tiba di Tujuan' || status === 'Selesai') selesai++;
      }

      return { total: total, diproses: diproses, dalamPerjalanan: dalamPerjalanan, selesai: selesai };
    }
  },

  methods: {
    // === Method: cariDeliveryOrder ===
    // Mencari DO berdasarkan nomor
    cariDeliveryOrder: function () {
      var kode = this.cariDO.trim().toUpperCase();
      if (!kode) {
        this.doDitemukan = null;
        this.doNotFound = false;
        return;
      }

      if (this.trackingData[kode]) {
        this.doDitemukan = {
          kodeDO: kode,
          data: this.trackingData[kode]
        };
        this.doNotFound = false;
        console.log('[Tracking] DO ditemukan: ' + kode);
      } else {
        this.doDitemukan = null;
        this.doNotFound = true;
        console.log('[Tracking] DO tidak ditemukan: ' + kode);
      }
    },

    // === Method: getNamaPaket ===
    // Mendapatkan nama paket dari kode
    getNamaPaket: function (kode) {
      for (var i = 0; i < this.paketList.length; i++) {
        if (this.paketList[i].kode === kode) return this.paketList[i].nama;
      }
      return kode || '-';
    },

    // === Method: openFormDO ===
    // Membuka form untuk membuat DO baru
    openFormDO: function () {
      this.form = {
        kodeDO: '',
        nim: '',
        nama: '',
        paket: '',
        jenisKirim: 'REG',
        total: ''
      };
      this.formErrors = {};
      this.showForm = true;
    },

    // === Method: validateFormDO ===
    // Validasi form DO baru
    validateFormDO: function () {
      var errors = {};
      if (!this.form.kodeDO.trim()) errors.kodeDO = 'Kode DO wajib diisi';
      if (!this.form.nim.trim()) errors.nim = 'NIM wajib diisi';
      if (this.form.nim.trim() && !/^\d+$/.test(this.form.nim.trim())) errors.nim = 'NIM harus berupa angka';
      if (!this.form.nama.trim()) errors.nama = 'Nama wajib diisi';
      if (!this.form.paket) errors.paket = 'Pilih paket bahan ajar';
      if (!this.form.total || Number(this.form.total) <= 0) errors.total = 'Total harus lebih dari 0';

      // Cek duplikat kode DO
      var kode = this.form.kodeDO.trim().toUpperCase();
      if (this.trackingData[kode]) {
        errors.kodeDO = 'Kode DO sudah ada';
      }

      this.formErrors = errors;
      return Object.keys(errors).length === 0;
    },

    // === Method: simpanDO ===
    // Menyimpan DO baru ke tracking data
    simpanDO: function () {
      if (!this.validateFormDO()) return;

      var kode = this.form.kodeDO.trim().toUpperCase();
      var jenisKirim = this.form.jenisKirim;

      var ekspedisi = 'JNE';
      if (jenisKirim === 'EXP') ekspedisi = 'SiCepat';
      else if (jenisKirim === 'SAME') ekspedisi = 'Grab Express';

      var today = new Date();
      var tanggalStr = today.getFullYear() + '-' +
        String(today.getMonth() + 1).padStart(2, '0') + '-' +
        String(today.getDate()).padStart(2, '0');

      var waktuStr = tanggalStr + ' ' +
        String(today.getHours()).padStart(2, '0') + ':' +
        String(today.getMinutes()).padStart(2, '0') + ':' +
        String(today.getSeconds()).padStart(2, '0');

      // Vue.set untuk reactivity pada penambahan property baru ke objek
      Vue.set(this.trackingData, kode, {
        nim: this.form.nim.trim(),
        nama: this.form.nama.trim(),
        status: 'Diproses',
        ekspedisi: ekspedisi,
        tanggalKirim: tanggalStr,
        paket: this.form.paket,
        total: Number(this.form.total),
        alamat: '',
        perjalanan: [
          {
            waktu: waktuStr,
            keterangan: 'Pesanan diterima dan sedang diproses'
          }
        ]
      });

      this.showForm = false;
      this.tampilkanNotif('success', 'Delivery Order "' + kode + '" berhasil dibuat.');
    },

    // === Method: updateStatusDO ===
    // Mengupdate status DO (simulasi progres)
    updateStatusDO: function (kodeDO) {
      var data = this.trackingData[kodeDO];
      if (!data) return;

      var today = new Date();
      var waktuStr = today.getFullYear() + '-' +
        String(today.getMonth() + 1).padStart(2, '0') + '-' +
        String(today.getDate()).padStart(2, '0') + ' ' +
        String(today.getHours()).padStart(2, '0') + ':' +
        String(today.getMinutes()).padStart(2, '0') + ':' +
        String(today.getSeconds()).padStart(2, '0');

      var keterangan = '';
      if (data.status === 'Diproses') {
        data.status = 'Dalam Perjalanan';
        keterangan = 'Paket telah dikirim melalui ' + data.ekspedisi;
      } else if (data.status === 'Dalam Perjalanan') {
        data.status = 'Tiba di Tujuan';
        keterangan = 'Paket telah tiba di kantor tujuan';
      } else {
        this.tampilkanNotif('info', 'DO "' + kodeDO + '" sudah selesai.');
        return;
      }

      data.perjalanan.push({
        waktu: waktuStr,
        keterangan: keterangan
      });

      // Trigger reactivity dengan Vue.set
      Vue.set(this.trackingData, kodeDO, data);
      this.tampilkanNotif('success', 'Status DO "' + kodeDO + '" diperbarui ke: ' + data.status);
    },

    // === Method: lihatDetailTracking ===
    // Menampilkan detail tracking dari daftar
    lihatDetailTracking: function (kodeDO) {
      this.cariDO = kodeDO;
      this.cariDeliveryOrder();
      // Scroll ke atas halaman
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    // === Method: hapusDO ===
    // Menghapus DO dari tracking data
    hapusDO: function (kodeDO) {
      if (confirm('Yakin ingin menghapus DO "' + kodeDO + '"?')) {
        Vue.delete(this.trackingData, kodeDO);
        if (this.doDitemukan && this.doDitemukan.kodeDO === kodeDO) {
          this.doDitemukan = null;
        }
        this.tampilkanNotif('warning', 'DO "' + kodeDO + '" telah dihapus.');
      }
    },

    // === Method: tampilkanNotif ===
    tampilkanNotif: function (type, message) {
      this.notif = { show: true, type: type, message: message };
    },

    // === Method: resetPencarian ===
    resetPencarian: function () {
      this.cariDO = '';
      this.doDitemukan = null;
      this.doNotFound = false;
    }
  },

  watch: {
    // === Watcher 1: cariDO ===
    // Memantau input pencarian DO dan otomatis mencari saat >= 4 karakter
    cariDO: function (valBaru) {
      if (valBaru.length >= 4) {
        this.cariDeliveryOrder();
      } else if (valBaru.length === 0) {
        this.doDitemukan = null;
        this.doNotFound = false;
      }
    },

    // === Watcher 2: filterStatus ===
    // Memantau perubahan filter status dan memberikan log
    filterStatus: function (valBaru) {
      if (valBaru) {
        console.log('[Watcher filterStatus] Filter tracking diubah ke: ' + valBaru);
        this.tampilkanNotif('info', 'Filter diubah ke: ' + valBaru);
      } else {
        console.log('[Watcher filterStatus] Filter direset ke semua status');
      }
    },

    // === Watcher 3: trackingData (deep) ===
    // Memantau perubahan tracking data secara deep
    trackingData: {
      handler: function (newVal) {
        console.log('[Watcher trackingData] Data tracking berubah, total DO: ' + Object.keys(newVal).length);
      },
      deep: true
    }
  }
});
