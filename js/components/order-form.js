// ============================================
// Komponen: order-form
// Formulir pemesanan bahan ajar baru (menghasilkan DO baru)
// ============================================

Vue.component('order-form', {
  props: {
    paket: {
      type: Array,
      required: true
    },
    ekspedisi: {
      type: Array,
      required: true
    },
    trackingData: {
      type: Array,
      required: true
    }
  },

  template: '#tpl-order',

  data: function () {
    return {
      form: {
        nim: '',
        nama: '',
        ekspedisi: '',
        paketKode: '',
        tanggalKirim: ''
      },
      errors: {
        nim: '',
        nama: '',
        ekspedisi: '',
        paketKode: '',
        tanggalKirim: ''
      }
    };
  },

  computed: {
    // Menghitung nomor DO berikutnya secara otomatis
    nomorDO: function () {
      var tahun = new Date().getFullYear();
      
      // Temukan nomor sequence tertinggi untuk tahun ini dari data tracking yang ada
      var maxSeq = 0;
      this.trackingData.forEach(function (obj) {
        var key = Object.keys(obj)[0];
        if (key && key.indexOf('DO' + tahun) === 0) {
          // Format DOYYYY-NNNN atau DOYYYY-NNN
          var parts = key.split('-');
          if (parts.length === 2) {
            var seq = parseInt(parts[1], 10);
            if (!isNaN(seq) && seq > maxSeq) {
              maxSeq = seq;
            }
          }
        }
      });

      var nextSeq = maxSeq + 1;
      // Format sequence pad dengan 3 angka (misal: 001, 002)
      var seqStr = String(nextSeq);
      while (seqStr.length < 3) {
        seqStr = '0' + seqStr;
      }
      return 'DO' + tahun + '-' + seqStr;
    },

    // Mendapatkan object paket yang terpilih
    selectedPaket: function () {
      var self = this;
      if (!this.form.paketKode) return null;
      var found = this.paket.filter(function (p) {
        return p.kode === self.form.paketKode;
      });
      return found.length > 0 ? found[0] : null;
    },

    // Total harga terformat rupiah
    formattedTotal: function () {
      if (!this.selectedPaket) return 'Rp 0';
      // Menggunakan function formatting rupiah langsung (atau filter jika dalam mustache)
      var val = this.selectedPaket.harga;
      return 'Rp ' + val.toLocaleString('id-ID');
    },

    // Info paket terpilih sebagai object — untuk v-for name-based index (object iteration)
    selectedPaketInfo: function () {
      if (!this.selectedPaket) return null;
      var p = this.selectedPaket;
      return {
        'Kode Paket': p.kode,
        'Nama Paket': p.nama,
        'Jumlah Modul': (p.isi ? p.isi.length : 0) + ' modul',
        'Harga Paket': 'Rp ' + p.harga.toLocaleString('id-ID')
      };
    }
  },

  watch: {
    // Watcher: memantau pemilihan paket dan logging harga ke console
    'form.paketKode': function (valBaru) {
      if (valBaru && this.selectedPaket) {
        console.log('[Watcher order-form] Paket diubah ke: ' + valBaru + ' dengan harga: ' + this.selectedPaket.harga);
      }
    }
  },

  mounted: function () {
    // Set default tanggal kirim ke hari ini dengan format Indonesia
    this.form.tanggalKirim = this.getIndoDateString(new Date());
  },

  methods: {
    getIndoDateString: function (date) {
      const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      var day = date.getDate();
      var month = months[date.getMonth()];
      var year = date.getFullYear();
      return day + ' ' + month + ' ' + year;
    },

    // Validasi form pemesanan
    validateForm: function () {
      var isValid = true;
      
      // Reset errors
      this.errors = { nim: '', nama: '', ekspedisi: '', paketKode: '', tanggalKirim: '' };

      // Validasi NIM (harus angka dan tepat 9 digit)
      var nimPattern = /^\d{9}$/;
      if (!this.form.nim) {
        this.errors.nim = 'NIM wajib diisi.';
        isValid = false;
      } else if (!nimPattern.test(this.form.nim)) {
        this.errors.nim = 'NIM harus terdiri dari 9 digit angka.';
        isValid = false;
      }

      // Validasi Nama
      if (!this.form.nama.trim()) {
        this.errors.nama = 'Nama lengkap wajib diisi.';
        isValid = false;
      } else if (this.form.nama.trim().length < 3) {
        this.errors.nama = 'Nama harus minimal 3 karakter.';
        isValid = false;
      }

      // Validasi Ekspedisi
      if (!this.form.ekspedisi) {
        this.errors.ekspedisi = 'Pilih layanan pengiriman.';
        isValid = false;
      }

      // Validasi Paket
      if (!this.form.paketKode) {
        this.errors.paketKode = 'Pilih paket bahan ajar.';
        isValid = false;
      }

      // Validasi Tanggal Kirim
      if (!this.form.tanggalKirim.trim()) {
        this.errors.tanggalKirim = 'Tanggal pengiriman wajib diisi.';
        isValid = false;
      }

      return isValid;
    },

    submitOrder: function () {
      if (!this.validateForm()) {
        return;
      }

      // Buat data object DO baru
      var newDo = {
        doNumber: this.nomorDO,
        data: {
          nim: this.form.nim.trim(),
          nama: this.form.nama.trim(),
          status: 'Dalam Perjalanan',
          ekspedisi: this.form.ekspedisi,
          tanggalKirim: this.form.tanggalKirim.trim(),
          paket: this.form.paketKode,
          total: this.selectedPaket.harga,
          perjalanan: [
            {
              waktu: this.getCurrentDateTimeString(),
              keterangan: 'Penerimaan di Loket: UT Pusat, diproses oleh ekspedisi ' + this.form.ekspedisi
            }
          ]
        }
      };

      // Emit event ke parent untuk disimpan
      this.$emit('created', newDo);

      // Reset form (kecuali tanggal kirim di-reset ke hari ini)
      this.form.nim = '';
      this.form.nama = '';
      this.form.ekspedisi = '';
      this.form.paketKode = '';
      this.form.tanggalKirim = this.getIndoDateString(new Date());
    },

    getCurrentDateTimeString: function () {
      var now = new Date();
      var year = now.getFullYear();
      var month = String(now.getMonth() + 1).padStart(2, '0');
      var day = String(now.getDate()).padStart(2, '0');
      var hours = String(now.getHours()).padStart(2, '0');
      var minutes = String(now.getMinutes()).padStart(2, '0');
      var seconds = String(now.getSeconds()).padStart(2, '0');
      return year + '-' + month + '-' + day + ' ' + hours + ':' + minutes + ':' + seconds;
    },

    // Keyboard handler: menekan 'Enter' pada field form memicu submit
    handleEnterKey: function () {
      this.submitOrder();
    }
  }
});
