// ============================================
// Komponen: keranjang-belanja
// Keranjang belanja / cart untuk pemesanan
// ============================================
// Penggunaan: <keranjang-belanja :items="keranjang" :pengiriman-list="pengirimanList" :jenis-kirim="jenisKirim" @hapus-item="hapusItem" @ubah-qty="ubahQty" @ubah-kirim="jenisKirim = $event" @checkout="prosesCheckout"></keranjang-belanja>

Vue.component('keranjang-belanja', {
  props: {
    items: {
      type: Array,
      required: true
    },
    pengirimanList: {
      type: Array,
      required: true
    },
    jenisKirim: {
      type: String,
      default: 'REG'
    }
  },

  template: '\
    <div class="cart-section">\
      <div class="cart-header">\
        <span>🛒 Keranjang Belanja</span>\
        <span class="badge badge-info">{{ items.length }} item</span>\
      </div>\
      <div class="cart-body">\
        <div v-if="items.length === 0" class="empty-state" style="padding: 32px 20px;">\
          <span class="icon">🛒</span>\
          <p>Keranjang masih kosong</p>\
          <p style="font-size: 0.82rem;">Pilih bahan ajar untuk memulai pemesanan</p>\
        </div>\
        <div v-else>\
          <div v-for="(item, index) in items" :key="index" class="cart-item">\
            <div class="item-info">\
              <div class="item-title">{{ item.judul }}</div>\
              <div class="item-code">\
                {{ item.kode }}\
                <span v-if="item.tipe === \'paket\'" class="badge badge-purple" style="margin-left: 4px; font-size: 0.65rem;">PAKET</span>\
              </div>\
            </div>\
            <div class="item-qty">\
              <button @click="kurangQty(index)" :disabled="item.qty <= 1" title="Kurangi">−</button>\
              <span class="qty-value">{{ item.qty }}</span>\
              <button @click="tambahQty(index)" title="Tambah">+</button>\
            </div>\
            <div class="item-price">{{ item.harga * item.qty | rupiah }}</div>\
            <div class="item-remove">\
              <button class="btn btn-danger btn-sm" @click="hapusItem(index)" title="Hapus dari keranjang">✕</button>\
            </div>\
          </div>\
        </div>\
      </div>\
      <div v-show="items.length > 0" class="cart-footer">\
        <div class="form-group" style="margin-bottom: 12px;">\
          <label style="font-size: 0.82rem;">Jenis Pengiriman</label>\
          <select :value="jenisKirim" @change="$emit(\'ubah-kirim\', $event.target.value)" class="form-control" style="font-size: 0.88rem;">\
            <option v-for="pk in pengirimanList" :value="pk.kode" :key="pk.kode">\
              {{ pk.nama }} — {{ pk.biaya | rupiah }}\
            </option>\
          </select>\
        </div>\
        <div class="cart-total-row">\
          <span>Subtotal</span>\
          <span>{{ subtotal | rupiah }}</span>\
        </div>\
        <div class="cart-total-row">\
          <span>Ongkos Kirim</span>\
          <span>{{ ongkir | rupiah }}</span>\
        </div>\
        <div class="cart-total-row grand-total">\
          <span>Total Pembayaran</span>\
          <span>{{ grandTotal | rupiah }}</span>\
        </div>\
        <button class="btn btn-success btn-lg" style="width: 100%; margin-top: 16px; justify-content: center;"\
                @click="checkout">\
          💳 Proses Checkout\
        </button>\
      </div>\
    </div>',

  computed: {
    // Computed: menghitung subtotal semua item di keranjang
    subtotal: function () {
      var total = 0;
      this.items.forEach(function (item) {
        total += item.harga * item.qty;
      });
      return total;
    },

    // Computed: menghitung ongkos kirim berdasarkan jenis pengiriman
    ongkir: function () {
      var self = this;
      for (var i = 0; i < this.pengirimanList.length; i++) {
        if (this.pengirimanList[i].kode === self.jenisKirim) {
          return this.pengirimanList[i].biaya;
        }
      }
      return 0;
    },

    // Computed: grand total = subtotal + ongkir
    grandTotal: function () {
      return this.subtotal + this.ongkir;
    }
  },

  methods: {
    // Method: kurangi quantity item
    kurangQty: function (index) {
      if (this.items[index].qty > 1) {
        this.$emit('ubah-qty', { index: index, qty: this.items[index].qty - 1 });
      }
    },

    // Method: tambah quantity item
    tambahQty: function (index) {
      this.$emit('ubah-qty', { index: index, qty: this.items[index].qty + 1 });
    },

    // Method: hapus item dari keranjang
    hapusItem: function (index) {
      this.$emit('hapus-item', index);
    },

    // Method: proses checkout
    checkout: function () {
      this.$emit('checkout', {
        items: this.items,
        subtotal: this.subtotal,
        ongkir: this.ongkir,
        grandTotal: this.grandTotal,
        jenisKirim: this.jenisKirim
      });
    }
  }
});
