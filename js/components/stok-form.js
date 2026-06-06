// ============================================
// Komponen: stok-form
// Form modal untuk tambah/edit bahan ajar
// ============================================
// Penggunaan: <stok-form :show="showForm" :is-editing="isEditing" :form-data="form" :kategori-list="kategoriList" :upbjj-list="upbjjList" @simpan="simpanStok" @batal="showForm = false"></stok-form>

Vue.component('stok-form', {
  props: {
    show: {
      type: Boolean,
      default: false
    },
    isEditing: {
      type: Boolean,
      default: false
    },
    formData: {
      type: Object,
      required: true
    },
    kategoriList: {
      type: Array,
      required: true
    },
    upbjjList: {
      type: Array,
      required: true
    }
  },

  // Data lokal komponen
  data: function () {
    return {
      formErrors: {}
    };
  },

  template: '\
    <div v-if="show" class="modal-overlay" @click.self="batalForm" @keydown.esc="batalForm">\
      <div class="modal">\
        <h3>{{ isEditing ? "✏️ Edit Bahan Ajar" : "➕ Tambah Bahan Ajar Baru" }}</h3>\
        <div class="form-grid">\
          <div class="form-group">\
            <label>Kode Bahan Ajar</label>\
            <input type="text"\
                   v-model="formData.kode"\
                   class="form-control"\
                   :disabled="isEditing"\
                   placeholder="Contoh: EKMA4116"\
                   @keyup.enter="submitForm">\
            <div v-if="formErrors.kode" class="text-danger">{{ formErrors.kode }}</div>\
          </div>\
          <div class="form-group">\
            <label>Judul</label>\
            <input type="text"\
                   v-model="formData.judul"\
                   class="form-control"\
                   placeholder="Judul modul"\
                   @keyup.enter="submitForm">\
            <div v-if="formErrors.judul" class="text-danger">{{ formErrors.judul }}</div>\
          </div>\
          <div class="form-group">\
            <label>Kategori</label>\
            <select v-model="formData.kategori" class="form-control">\
              <option value="">-- Pilih Kategori --</option>\
              <option v-for="k in kategoriList" :value="k" :key="k">{{ k }}</option>\
            </select>\
            <div v-if="formErrors.kategori" class="text-danger">{{ formErrors.kategori }}</div>\
          </div>\
          <div class="form-group">\
            <label>UPBJJ</label>\
            <select v-model="formData.upbjj" class="form-control">\
              <option value="">-- Pilih UPBJJ --</option>\
              <option v-for="u in upbjjList" :value="u" :key="u">{{ u }}</option>\
            </select>\
            <div v-if="formErrors.upbjj" class="text-danger">{{ formErrors.upbjj }}</div>\
          </div>\
          <div class="form-group">\
            <label>Lokasi Rak</label>\
            <input type="text"\
                   v-model="formData.lokasiRak"\
                   class="form-control"\
                   placeholder="Contoh: R1-A3">\
            <div v-if="formErrors.lokasiRak" class="text-danger">{{ formErrors.lokasiRak }}</div>\
          </div>\
          <div class="form-group">\
            <label>Harga (Rp)</label>\
            <input type="number"\
                   v-model.number="formData.harga"\
                   class="form-control"\
                   placeholder="65000"\
                   min="0">\
            <div v-if="formErrors.harga" class="text-danger">{{ formErrors.harga }}</div>\
          </div>\
          <div class="form-group">\
            <label>Quantity (Qty)</label>\
            <input type="number"\
                   v-model.number="formData.qty"\
                   class="form-control"\
                   placeholder="28"\
                   min="0">\
            <div v-if="formErrors.qty" class="text-danger">{{ formErrors.qty }}</div>\
          </div>\
          <div class="form-group">\
            <label>Safety Stock</label>\
            <input type="number"\
                   v-model.number="formData.safety"\
                   class="form-control"\
                   placeholder="20"\
                   min="0">\
            <div v-if="formErrors.safety" class="text-danger">{{ formErrors.safety }}</div>\
          </div>\
        </div>\
        <div class="form-group">\
          <label>Catatan (mendukung HTML)</label>\
          <textarea v-model="formData.catatanHTML"\
                    class="form-control"\
                    rows="2"\
                    placeholder="Catatan dalam HTML..."></textarea>\
        </div>\
        <div v-show="formData.harga > 0" class="alert alert-info" style="font-size: 0.85rem;">\
          <span>💰 Harga: <strong>{{ formData.harga | rupiah }}</strong></span>\
        </div>\
        <div class="modal-actions">\
          <button class="btn btn-outline" @click="batalForm">Batal</button>\
          <button class="btn btn-success" @click="submitForm">\
            {{ isEditing ? "💾 Simpan Perubahan" : "➕ Tambah Stok" }}\
          </button>\
        </div>\
      </div>\
    </div>',

  methods: {
    // Validasi form sebelum submit
    validateForm: function () {
      var errors = {};
      if (!this.formData.kode || !String(this.formData.kode).trim()) errors.kode = 'Kode bahan ajar wajib diisi';
      if (!this.formData.judul || !String(this.formData.judul).trim()) errors.judul = 'Judul wajib diisi';
      if (!this.formData.kategori) errors.kategori = 'Pilih kategori';
      if (!this.formData.upbjj) errors.upbjj = 'Pilih UPBJJ';
      if (!this.formData.lokasiRak || !String(this.formData.lokasiRak).trim()) errors.lokasiRak = 'Lokasi rak wajib diisi';
      if (!this.formData.harga || Number(this.formData.harga) <= 0) errors.harga = 'Harga harus lebih dari 0';
      if (this.formData.qty === '' || this.formData.qty === null || Number(this.formData.qty) < 0) errors.qty = 'Qty tidak boleh negatif';
      if (this.formData.safety === '' || this.formData.safety === null || Number(this.formData.safety) < 0) errors.safety = 'Safety stock tidak boleh negatif';

      this.formErrors = errors;
      return Object.keys(errors).length === 0;
    },

    // Submit form: validasi lalu emit event simpan
    submitForm: function () {
      if (this.validateForm()) {
        this.$emit('simpan', JSON.parse(JSON.stringify(this.formData)));
      }
    },

    // Batal: reset errors dan emit event batal
    batalForm: function () {
      this.formErrors = {};
      this.$emit('batal');
    }
  },

  // Watcher: reset errors ketika form ditampilkan ulang
  watch: {
    show: function (val) {
      if (val) {
        this.formErrors = {};
      }
    }
  }
});
