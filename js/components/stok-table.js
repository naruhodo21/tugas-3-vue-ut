// ============================================
// Komponen: stok-table
// Tabel daftar stok bahan ajar
// ============================================
// Penggunaan: <stok-table :items="stokFiltered" :sort-key="sortKey" :sort-asc="sortAsc" @sort="sortBy" @detail="lihatDetail" @edit="openEditForm" @hapus="hapusStok"></stok-table>

Vue.component('stok-table', {
  props: {
    items: {
      type: Array,
      required: true
    },
    sortKey: {
      type: String,
      default: 'kode'
    },
    sortAsc: {
      type: Boolean,
      default: true
    }
  },

  template: '\
    <div class="card">\
      <div class="card-title">\
        <span class="icon">📋</span>\
        Daftar Stok Bahan Ajar\
      </div>\
      <div class="table-wrapper">\
        <table v-if="items.length > 0">\
          <thead>\
            <tr>\
              <th class="sortable" @click="emitSort(\'kode\')">Kode {{ sortIcon(\'kode\') }}</th>\
              <th class="sortable" @click="emitSort(\'judul\')">Judul {{ sortIcon(\'judul\') }}</th>\
              <th class="sortable" @click="emitSort(\'kategori\')">Kategori {{ sortIcon(\'kategori\') }}</th>\
              <th class="sortable" @click="emitSort(\'upbjj\')">UPBJJ {{ sortIcon(\'upbjj\') }}</th>\
              <th class="sortable" @click="emitSort(\'harga\')">Harga {{ sortIcon(\'harga\') }}</th>\
              <th class="sortable" @click="emitSort(\'qty\')">Qty {{ sortIcon(\'qty\') }}</th>\
              <th>Status</th>\
              <th>Aksi</th>\
            </tr>\
          </thead>\
          <tbody>\
            <tr v-for="(item, index) in items" :key="item.kode">\
              <td><strong>{{ item.kode }}</strong></td>\
              <td>{{ item.judul }}</td>\
              <td><span class="badge badge-info">{{ item.kategori }}</span></td>\
              <td>{{ item.upbjj }}</td>\
              <td>{{ item.harga | rupiah }}</td>\
              <td>\
                <strong>{{ item.qty }}</strong>\
                <span style="color: var(--gray-400); font-size: 0.8rem;"> / {{ item.safety }}</span>\
              </td>\
              <td>\
                <span v-if="item.qty === 0" class="badge badge-danger">\
                  <span class="status-dot red"></span>Habis\
                </span>\
                <span v-else-if="item.qty <= item.safety" class="badge badge-warning">\
                  <span class="status-dot yellow"></span>Menipis\
                </span>\
                <span v-else class="badge badge-success">\
                  <span class="status-dot green"></span>Tersedia\
                </span>\
              </td>\
              <td>\
                <div class="flex gap-1">\
                  <button class="btn btn-primary btn-sm" @click="$emit(\'detail\', index)" title="Lihat detail">Detail</button>\
                  <button class="btn btn-warning btn-sm" @click="$emit(\'edit\', index)" title="Edit stok">Edit</button>\
                  <button class="btn btn-danger btn-sm" @click="$emit(\'hapus\', index)" title="Hapus stok">Hapus</button>\
                </div>\
              </td>\
            </tr>\
          </tbody>\
        </table>\
        <div v-show="items.length === 0" class="empty-state">\
          <span class="icon">🔍</span>\
          <p>Tidak ada data stok yang cocok dengan filter.</p>\
        </div>\
      </div>\
    </div>',

  methods: {
    // Method: emit event sort ke parent
    emitSort: function (key) {
      this.$emit('sort', key);
    },

    // Method: mengembalikan ikon panah sorting
    sortIcon: function (key) {
      if (this.sortKey !== key) return '';
      return this.sortAsc ? ' ▲' : ' ▼';
    }
  }
});
