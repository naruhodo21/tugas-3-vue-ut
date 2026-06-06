// ============================================
// Komponen: app-modal
// Pop-up dialog untuk detail item stok maupun formulir tambah/edit stok
// ============================================

Vue.component('app-modal', {
  props: {
    upbjjList: {
      type: Array,
      required: true
    },
    kategoriList: {
      type: Array,
      required: true
    },
    stokList: {
      type: Array,
      required: true
    }
  },

  template: '#tpl-modal',

  data: function () {
    return {
      isOpen: false,
      mode: 'detail', // 'detail' | 'form'
      isEditing: false,
      title: '',
      item: null, // Digunakan untuk detail mode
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
      errors: {
        kode: '',
        judul: '',
        kategori: '',
        upbjj: '',
        lokasiRak: '',
        harga: '',
        qty: '',
        safety: ''
      }
    };
  },

  methods: {
    // Membuka modal programmatically
    open: function (mode, data, isEditing) {
      this.mode = mode;
      this.isEditing = !!isEditing;
      this.isOpen = true;
      
      // Reset errors
      this.errors = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: '', qty: '', safety: '' };

      if (mode === 'detail') {
        this.title = '🔍 Detail Bahan Ajar';
        this.item = data;
      } else if (mode === 'form') {
        this.title = this.isEditing ? '✏️ Edit Stok Bahan Ajar' : '➕ Tambah Stok Bahan Ajar';
        if (this.isEditing && data) {
          // Copy data untuk edit
          this.form = JSON.parse(JSON.stringify(data));
        } else {
          // Reset form untuk tambah baru
          this.form = {
            kode: '',
            judul: '',
            kategori: '',
            upbjj: '',
            lokasiRak: '',
            harga: '',
            qty: '',
            safety: '',
            catatanHTML: ''
          };
        }
      }
    },

    // Menutup modal
    close: function () {
      this.isOpen = false;
      this.item = null;
    },

    // Validasi form data
    validateForm: function () {
      var isValid = true;
      this.errors = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: '', qty: '', safety: '' };

      // Validasi Kode
      if (!this.form.kode.trim()) {
        this.errors.kode = 'Kode modul wajib diisi.';
        isValid = false;
      } else {
        // Cek duplikat kode jika tambah baru (tidak sedang edit)
        var kodeInput = this.form.kode.trim().toUpperCase();
        if (!this.isEditing) {
          var isDuplicate = this.stokList.some(function (item) {
            return item.kode.toUpperCase() === kodeInput;
          });
          if (isDuplicate) {
            this.errors.kode = 'Kode modul ini sudah ada di sistem.';
            isValid = false;
          }
        }
      }

      // Validasi Judul
      if (!this.form.judul.trim()) {
        this.errors.judul = 'Judul modul wajib diisi.';
        isValid = false;
      }

      // Validasi Kategori
      if (!this.form.kategori) {
        this.errors.kategori = 'Pilih kategori mata kuliah.';
        isValid = false;
      }

      // Validasi UPBJJ
      if (!this.form.upbjj) {
        this.errors.upbjj = 'Pilih daerah UPBJJ.';
        isValid = false;
      }

      // Validasi Lokasi Rak
      if (!this.form.lokasiRak.trim()) {
        this.errors.lokasiRak = 'Lokasi rak wajib diisi.';
        isValid = false;
      }

      // Validasi Harga
      if (this.form.harga === undefined || this.form.harga === null || this.form.harga === '') {
        this.errors.harga = 'Harga satuan wajib diisi.';
        isValid = false;
      } else if (isNaN(Number(this.form.harga)) || Number(this.form.harga) < 0) {
        this.errors.harga = 'Harga harus berupa angka positif.';
        isValid = false;
      }

      // Validasi Qty
      if (this.form.qty === undefined || this.form.qty === null || this.form.qty === '') {
        this.errors.qty = 'Qty stok wajib diisi.';
        isValid = false;
      } else if (isNaN(Number(this.form.qty)) || Number(this.form.qty) < 0) {
        this.errors.qty = 'Qty harus berupa angka bulat positif.';
        isValid = false;
      }

      // Validasi Safety Stock
      if (this.form.safety === undefined || this.form.safety === null || this.form.safety === '') {
        this.errors.safety = 'Safety stock wajib diisi.';
        isValid = false;
      } else if (isNaN(Number(this.form.safety)) || Number(this.form.safety) < 0) {
        this.errors.safety = 'Safety stock harus berupa angka bulat positif.';
        isValid = false;
      }

      return isValid;
    },

    submitForm: function () {
      if (!this.validateForm()) {
        return;
      }

      // Konversi tipe data numerik
      var dataObj = {
        kode: this.form.kode.trim().toUpperCase(),
        judul: this.form.judul.trim(),
        kategori: this.form.kategori,
        upbjj: this.form.upbjj,
        lokasiRak: this.form.lokasiRak.trim().toUpperCase(),
        harga: Number(this.form.harga),
        qty: Number(this.form.qty),
        safety: Number(this.form.safety),
        catatanHTML: this.form.catatanHTML ? this.form.catatanHTML.trim() : ''
      };

      // Emit event save ke parent
      this.$emit('save', {
        item: dataObj,
        isEditing: this.isEditing
      });

      this.close();
    }
  }
});
