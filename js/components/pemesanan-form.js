// ============================================
// Komponen: pemesanan-form
// Form pemesanan bahan ajar lengkap
// ============================================
// Penggunaan: <pemesanan-form :stok-list="stokList" :paket-list="paketList" :pengiriman-list="pengirimanList" :upbjj-list="upbjjList" @tambah-keranjang="tambahKeKeranjang" @tambah-paket="tambahPaketKeKeranjang"></pemesanan-form>

Vue.component('pemesanan-form', {
  props: {
    stokList: { type: Array, required: true },
    paketList: { type: Array, required: true },
    pengirimanList: { type: Array, required: true },
    upbjjList: { type: Array, required: true }
  },

  data: function () {
    return {
      modePesan: 'satuan',  // 'satuan' atau 'paket'
      pilihBahanAjar: '',
      jumlahPesan: 1,
      pilihPaket: '',
      selectedItem: null
    };
  },

  template: '\
    <div class="card">\
      <div class="card-title">\
        <span class="icon">📝</span>\
        Pilih Bahan Ajar\
      </div>\
      <div class="mb-2">\
        <label style="margin-right: 16px; cursor: pointer;">\
          <input type="radio" v-model="modePesan" value="satuan" style="margin-right: 4px;"> Pesan Satuan\
        </label>\
        <label style="cursor: pointer;">\
          <input type="radio" v-model="modePesan" value="paket" style="margin-right: 4px;"> Pesan Paket\
        </label>\
      </div>\
      <div v-if="modePesan === \'satuan\'">\
        <div class="form-grid">\
          <div class="form-group">\
            <label>Bahan Ajar</label>\
            <select v-model="pilihBahanAjar" class="form-control" @change="onPilihBahanAjar">\
              <option value="">-- Pilih Bahan Ajar --</option>\
              <option v-for="item in stokTersedia"\
                      :value="item.kode"\
                      :key="item.kode">\
                {{ item.kode }} - {{ item.judul }} ({{ item.harga | rupiah }}) [Stok: {{ item.qty }}]\
              </option>\
            </select>\
          </div>\
          <div class="form-group">\
            <label>Jumlah</label>\
            <input type="number"\
                   v-model.number="jumlahPesan"\
                   class="form-control"\
                   min="1"\
                   :max="maxPesan"\
                   @keyup.enter="tambahSatuan">\
            <div v-show="selectedItem" class="form-hint">\
              Maks: {{ maxPesan }} (stok tersedia)\
            </div>\
          </div>\
        </div>\
        <div v-show="selectedItem" class="alert alert-info" style="font-size: 0.85rem;">\
          <span>\
            📦 <strong v-text="selectedItem ? selectedItem.judul : \'\'"></strong>\
            — {{ selectedItem ? selectedItem.harga : 0 | rupiah }} × {{ jumlahPesan }}\
            = <strong>{{ subtotalSatuan | rupiah }}</strong>\
          </span>\
        </div>\
        <button class="btn btn-primary"\
                :disabled="!pilihBahanAjar || jumlahPesan < 1"\
                @click="tambahSatuan">\
          🛒 Tambah ke Keranjang\
        </button>\
      </div>\
      <div v-else-if="modePesan === \'paket\'">\
        <div class="form-group">\
          <label>Pilih Paket</label>\
          <select v-model="pilihPaket" class="form-control">\
            <option value="">-- Pilih Paket --</option>\
            <option v-for="p in paketList" :value="p.kode" :key="p.kode">\
              {{ p.nama }} — {{ p.harga | rupiah }}\
            </option>\
          </select>\
        </div>\
        <div v-show="paketTerpilih" class="alert alert-info" style="font-size: 0.85rem;">\
          <span>\
            📦 <strong>{{ paketTerpilih ? paketTerpilih.nama : "" }}</strong><br>\
            Isi: <span v-for="(kode, idx) in (paketTerpilih ? paketTerpilih.isi : [])" :key="kode">\
              {{ kode }}<span v-if="idx < (paketTerpilih ? paketTerpilih.isi.length - 1 : 0)">, </span>\
            </span><br>\
            Harga: <strong>{{ paketTerpilih ? paketTerpilih.harga : 0 | rupiah }}</strong>\
          </span>\
        </div>\
        <button class="btn btn-primary"\
                :disabled="!pilihPaket"\
                @click="tambahPaket">\
          🛒 Tambah Paket ke Keranjang\
        </button>\
      </div>\
    </div>',

  computed: {
    // Computed: filter stok yang masih tersedia (qty > 0)
    stokTersedia: function () {
      return this.stokList.filter(function (item) {
        return item.qty > 0;
      });
    },

    // Computed: maksimum pemesanan berdasarkan stok
    maxPesan: function () {
      if (!this.selectedItem) return 1;
      return this.selectedItem.qty;
    },

    // Computed: subtotal untuk pemesanan satuan
    subtotalSatuan: function () {
      if (!this.selectedItem) return 0;
      return this.selectedItem.harga * this.jumlahPesan;
    },

    // Computed: data paket yang dipilih
    paketTerpilih: function () {
      var self = this;
      if (!this.pilihPaket) return null;
      for (var i = 0; i < this.paketList.length; i++) {
        if (this.paketList[i].kode === self.pilihPaket) {
          return this.paketList[i];
        }
      }
      return null;
    }
  },

  methods: {
    // Method: ketika user memilih bahan ajar dari dropdown
    onPilihBahanAjar: function () {
      var self = this;
      this.selectedItem = null;
      for (var i = 0; i < this.stokList.length; i++) {
        if (this.stokList[i].kode === self.pilihBahanAjar) {
          this.selectedItem = this.stokList[i];
          break;
        }
      }
      this.jumlahPesan = 1;
    },

    // Method: tambah bahan ajar satuan ke keranjang
    tambahSatuan: function () {
      if (!this.selectedItem || this.jumlahPesan < 1) return;
      this.$emit('tambah-keranjang', {
        kode: this.selectedItem.kode,
        judul: this.selectedItem.judul,
        harga: this.selectedItem.harga,
        qty: this.jumlahPesan,
        tipe: 'satuan'
      });
      // Reset form
      this.pilihBahanAjar = '';
      this.selectedItem = null;
      this.jumlahPesan = 1;
    },

    // Method: tambah paket ke keranjang
    tambahPaket: function () {
      if (!this.paketTerpilih) return;
      this.$emit('tambah-paket', {
        kode: this.paketTerpilih.kode,
        judul: this.paketTerpilih.nama,
        harga: this.paketTerpilih.harga,
        qty: 1,
        tipe: 'paket',
        isi: this.paketTerpilih.isi
      });
      this.pilihPaket = '';
    }
  },

  watch: {
    // Watcher: memastikan jumlah pesan tidak melebihi stok
    jumlahPesan: function (val) {
      if (val > this.maxPesan) {
        this.jumlahPesan = this.maxPesan;
      }
      if (val < 1) {
        this.jumlahPesan = 1;
      }
    }
  }
});
