// ============================================
// Komponen: stok-detail
// Modal detail bahan ajar
// ============================================
// Penggunaan: <stok-detail :show="showDetail" :item="detailItem" @tutup="showDetail = false"></stok-detail>

Vue.component('stok-detail', {
  props: {
    show: {
      type: Boolean,
      default: false
    },
    item: {
      type: Object,
      default: null
    }
  },

  template: '\
    <div v-if="show && item" class="modal-overlay" @click.self="$emit(\'tutup\')" @keydown.esc="$emit(\'tutup\')">\
      <div class="modal">\
        <h3>📖 Detail Bahan Ajar</h3>\
        <table style="width: 100%; margin-bottom: 16px;">\
          <tr>\
            <td style="font-weight: 600; width: 130px; padding: 8px 0; color: var(--gray-500); font-size: 0.88rem;">Kode</td>\
            <td style="padding: 8px 0; font-weight: 700;">{{ item.kode }}</td>\
          </tr>\
          <tr>\
            <td style="font-weight: 600; padding: 8px 0; color: var(--gray-500); font-size: 0.88rem;">Judul</td>\
            <td style="padding: 8px 0;">{{ item.judul }}</td>\
          </tr>\
          <tr>\
            <td style="font-weight: 600; padding: 8px 0; color: var(--gray-500); font-size: 0.88rem;">Kategori</td>\
            <td style="padding: 8px 0;"><span class="badge badge-info">{{ item.kategori }}</span></td>\
          </tr>\
          <tr>\
            <td style="font-weight: 600; padding: 8px 0; color: var(--gray-500); font-size: 0.88rem;">UPBJJ</td>\
            <td style="padding: 8px 0;" v-text="item.upbjj"></td>\
          </tr>\
          <tr>\
            <td style="font-weight: 600; padding: 8px 0; color: var(--gray-500); font-size: 0.88rem;">Lokasi Rak</td>\
            <td style="padding: 8px 0;">{{ item.lokasiRak }}</td>\
          </tr>\
          <tr>\
            <td style="font-weight: 600; padding: 8px 0; color: var(--gray-500); font-size: 0.88rem;">Harga</td>\
            <td style="padding: 8px 0; font-weight: 700; color: var(--primary-700);">{{ item.harga | rupiah }}</td>\
          </tr>\
          <tr>\
            <td style="font-weight: 600; padding: 8px 0; color: var(--gray-500); font-size: 0.88rem;">Quantity</td>\
            <td style="padding: 8px 0;">\
              <strong>{{ item.qty }}</strong> / Safety: {{ item.safety }}\
            </td>\
          </tr>\
          <tr>\
            <td style="font-weight: 600; padding: 8px 0; color: var(--gray-500); font-size: 0.88rem;">Status</td>\
            <td style="padding: 8px 0;">\
              <span v-if="item.qty === 0" class="badge badge-danger">Habis</span>\
              <span v-else-if="item.qty <= item.safety" class="badge badge-warning">Menipis</span>\
              <span v-else class="badge badge-success">Tersedia</span>\
            </td>\
          </tr>\
          <tr>\
            <td style="font-weight: 600; padding: 8px 0; color: var(--gray-500); font-size: 0.88rem;">Catatan</td>\
            <td style="padding: 8px 0;">\
              <span v-html="item.catatanHTML"></span>\
            </td>\
          </tr>\
        </table>\
        <div v-show="item.qty <= item.safety && item.qty > 0" class="alert alert-warning">\
          <span>⚠️ Stok menipis! Segera lakukan re-order untuk bahan ajar ini.</span>\
        </div>\
        <div v-show="item.qty === 0" class="alert alert-danger">\
          <span>🚫 Stok habis! Bahan ajar ini tidak tersedia untuk pemesanan.</span>\
        </div>\
        <div class="modal-actions">\
          <button class="btn btn-primary" @click="$emit(\'tutup\')">Tutup</button>\
        </div>\
      </div>\
    </div>',
});
