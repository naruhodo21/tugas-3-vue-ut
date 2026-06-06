// ============================================
// App: Pemesanan Bahan Ajar
// Tugas Praktik 3 — Vue Component & Template
// ============================================

var pemesananApp = new Vue({
  el: '#app',

  data: function () {
    var d = JSON.parse(JSON.stringify(dataBahanAjar));
    return {
      stokList: d.stok,
      paketList: d.paket,
      pengirimanList: d.pengirimanList,
      upbjjList: d.upbjjList,

      // Keranjang belanja
      keranjang: [],
      jenisKirim: 'REG',

      // Form pemesan (data mahasiswa)
      formPemesan: {
        nim: '',
        nama: '',
        alamat: '',
        upbjj: '',
        telp: ''
      },
      formErrors: {},

      // Riwayat pesanan yang sudah di-checkout
      riwayatPesanan: [],

      // Notifikasi
      notif: {
        show: false,
        type: 'info',
        message: ''
      }
    };
  },

  computed: {
    // Computed: validasi NIM hanya angka
    isNimValid: function () {
      if (!this.formPemesan.nim) return true;
      return /^\d+$/.test(this.formPemesan.nim.trim());
    },

    // Computed: total item di keranjang
    totalItemKeranjang: function () {
      var total = 0;
      this.keranjang.forEach(function (item) {
        total += item.qty;
      });
      return total;
    },

    // Computed: subtotal keranjang
    subtotalKeranjang: function () {
      var total = 0;
      this.keranjang.forEach(function (item) {
        total += item.harga * item.qty;
      });
      return total;
    }
  },

  methods: {
    // === Method: tambahKeKeranjang ===
    // Menerima item dari komponen pemesanan-form dan menambahkan ke keranjang
    tambahKeKeranjang: function (item) {
      // Cek apakah item sudah ada di keranjang
      var existing = null;
      for (var i = 0; i < this.keranjang.length; i++) {
        if (this.keranjang[i].kode === item.kode) {
          existing = i;
          break;
        }
      }

      if (existing !== null) {
        // Jika sudah ada, tambah quantity
        Vue.set(this.keranjang, existing, {
          kode: this.keranjang[existing].kode,
          judul: this.keranjang[existing].judul,
          harga: this.keranjang[existing].harga,
          qty: this.keranjang[existing].qty + item.qty,
          tipe: this.keranjang[existing].tipe
        });
        this.tampilkanNotif('info', '"' + item.judul + '" ditambahkan (' + item.qty + ' item lagi)');
      } else {
        this.keranjang.push(item);
        this.tampilkanNotif('success', '"' + item.judul + '" ditambahkan ke keranjang');
      }
    },

    // === Method: tambahPaketKeKeranjang ===
    // Menambahkan paket ke keranjang
    tambahPaketKeKeranjang: function (item) {
      // Cek duplikat paket
      var existing = false;
      for (var i = 0; i < this.keranjang.length; i++) {
        if (this.keranjang[i].kode === item.kode) {
          existing = true;
          break;
        }
      }
      if (existing) {
        this.tampilkanNotif('warning', 'Paket "' + item.judul + '" sudah ada di keranjang');
        return;
      }
      this.keranjang.push(item);
      this.tampilkanNotif('success', 'Paket "' + item.judul + '" ditambahkan ke keranjang');
    },

    // === Method: hapusItemKeranjang ===
    // Menghapus item dari keranjang
    hapusItemKeranjang: function (index) {
      var item = this.keranjang[index];
      this.keranjang.splice(index, 1);
      this.tampilkanNotif('warning', '"' + item.judul + '" dihapus dari keranjang');
    },

    // === Method: ubahQtyKeranjang ===
    // Mengubah quantity item di keranjang
    ubahQtyKeranjang: function (data) {
      Vue.set(this.keranjang, data.index, {
        kode: this.keranjang[data.index].kode,
        judul: this.keranjang[data.index].judul,
        harga: this.keranjang[data.index].harga,
        qty: data.qty,
        tipe: this.keranjang[data.index].tipe
      });
    },

    // === Method: focusNextField ===
    // Pindah fokus ke field berikutnya (keyboard event handler)
    focusNextField: function (fieldId) {
      var el = document.getElementById(fieldId);
      if (el) el.focus();
    },

    // === Method: validateCheckout ===
    // Validasi form checkout
    validateCheckout: function () {
      var errors = {};
      if (!this.formPemesan.nim || !this.formPemesan.nim.trim()) errors.nim = 'NIM wajib diisi';
      if (this.formPemesan.nim && !/^\d+$/.test(this.formPemesan.nim.trim())) errors.nim = 'NIM harus berupa angka';
      if (!this.formPemesan.nama || !this.formPemesan.nama.trim()) errors.nama = 'Nama wajib diisi';
      if (!this.formPemesan.alamat || !this.formPemesan.alamat.trim()) errors.alamat = 'Alamat pengiriman wajib diisi';
      if (!this.formPemesan.upbjj) errors.upbjj = 'Pilih UPBJJ tujuan';
      if (!this.formPemesan.telp || !this.formPemesan.telp.trim()) errors.telp = 'Nomor telepon wajib diisi';

      this.formErrors = errors;
      return Object.keys(errors).length === 0;
    },

    // === Method: prosesCheckoutFinal ===
    // Memproses checkout: buat DO baru
    prosesCheckoutFinal: function () {
      if (this.keranjang.length === 0) {
        this.tampilkanNotif('danger', 'Keranjang masih kosong!');
        return;
      }

      if (!this.validateCheckout()) {
        this.tampilkanNotif('danger', 'Lengkapi data pemesan terlebih dahulu!');
        return;
      }

      // Generate kode DO
      var now = new Date();
      var kodeDO = 'DO' + now.getFullYear() + '-' + String(now.getTime()).slice(-4);

      // Hitung total
      var subtotal = 0;
      var totalItem = 0;
      this.keranjang.forEach(function (item) {
        subtotal += item.harga * item.qty;
        totalItem += item.qty;
      });

      // Cari ongkir
      var ongkir = 0;
      var self = this;
      this.pengirimanList.forEach(function (pk) {
        if (pk.kode === self.jenisKirim) ongkir = pk.biaya;
      });

      var grandTotal = subtotal + ongkir;

      // Format waktu
      var waktuStr = now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0') + ' ' +
        String(now.getHours()).padStart(2, '0') + ':' +
        String(now.getMinutes()).padStart(2, '0');

      // Simpan ke riwayat
      this.riwayatPesanan.push({
        kodeDO: kodeDO,
        nim: this.formPemesan.nim.trim(),
        nama: this.formPemesan.nama.trim(),
        alamat: this.formPemesan.alamat.trim(),
        upbjj: this.formPemesan.upbjj,
        telp: this.formPemesan.telp.trim(),
        items: JSON.parse(JSON.stringify(this.keranjang)),
        totalItem: totalItem,
        subtotal: subtotal,
        ongkir: ongkir,
        grandTotal: grandTotal,
        jenisKirim: this.jenisKirim,
        waktu: waktuStr
      });

      // Reset form
      this.keranjang = [];
      this.formPemesan = { nim: '', nama: '', alamat: '', upbjj: '', telp: '' };
      this.formErrors = {};
      this.jenisKirim = 'REG';

      this.tampilkanNotif('success', '✅ Pesanan ' + kodeDO + ' berhasil dibuat! Total: Rp ' + grandTotal.toLocaleString('id-ID'));
    },

    // === Method: tampilkanNotif ===
    tampilkanNotif: function (type, message) {
      this.notif = { show: true, type: type, message: message };
    }
  },

  watch: {
    // === Watcher 1: keranjang (deep) ===
    // Memantau perubahan keranjang dan menghitung ulang total
    keranjang: {
      handler: function (newVal) {
        var total = 0;
        newVal.forEach(function (item) {
          total += item.harga * item.qty;
        });
        console.log('[Watcher keranjang] Keranjang berubah — ' + newVal.length + ' item, subtotal: Rp ' + total.toLocaleString('id-ID'));
      },
      deep: true
    },

    // === Watcher 2: formPemesan.nim ===
    // Memantau perubahan NIM dan memvalidasi format
    'formPemesan.nim': function (valBaru) {
      if (valBaru && valBaru.length > 0) {
        if (/^\d+$/.test(valBaru)) {
          console.log('[Watcher NIM] NIM valid: ' + valBaru);
        } else {
          console.log('[Watcher NIM] NIM tidak valid (harus angka): ' + valBaru);
        }
      }
    },

    // === Watcher 3: jenisKirim ===
    // Memantau perubahan jenis pengiriman
    jenisKirim: function (valBaru) {
      var self = this;
      var namaKirim = '';
      this.pengirimanList.forEach(function (pk) {
        if (pk.kode === valBaru) namaKirim = pk.nama;
      });
      console.log('[Watcher jenisKirim] Jenis pengiriman diubah ke: ' + namaKirim);
    }
  }
});
