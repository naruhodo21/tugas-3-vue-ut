// ============================================
// Komponen: ba-stock-table
// Menampilkan tabel daftar stok bahan ajar dengan filter, sorting, dan CRUD
// ============================================

Vue.component('ba-stock-table', {
  props: {
    items: {
      type: Array,
      required: true
    },
    upbjjList: {
      type: Array,
      required: true
    },
    kategoriList: {
      type: Array,
      required: true
    }
  },

  template: '#tpl-stock',

  data: function () {
    return {
      cariJudul: '',
      filterUpbjj: '',
      filterKategori: '',
      filterKritis: false,
      sortKey: 'kode',
      sortAsc: true
    };
  },

  computed: {
    // Computed property: memfilter dan mengurutkan stok (hasil disimpan di cache Vue)
    stokFiltered: function () {
      var self = this;
      var hasil = this.items.filter(function (item) {
        // Filter Pencarian
        var matchSearch = !self.cariJudul || 
                          item.judul.toLowerCase().indexOf(self.cariJudul.toLowerCase()) !== -1 ||
                          item.kode.toLowerCase().indexOf(self.cariJudul.toLowerCase()) !== -1;
        
        // Filter UPBJJ
        var matchUpbjj = !self.filterUpbjj || item.upbjj === self.filterUpbjj;

        // Filter Kategori (hanya berlaku jika UPBJJ terisi/terpilih)
        var matchKategori = true;
        if (self.filterUpbjj) {
          matchKategori = !self.filterKategori || item.kategori === self.filterKategori;
        }

        // Filter Stok Kritis (qty <= safety atau qty === 0)
        var matchKritis = true;
        if (self.filterKritis) {
          matchKritis = item.qty === 0 || item.qty <= item.safety;
        }

        return matchSearch && matchUpbjj && matchKategori && matchKritis;
      });

      // Sorting
      var key = self.sortKey;
      var asc = self.sortAsc;
      hasil.sort(function (a, b) {
        var valA = a[key];
        var valB = b[key];
        
        if (typeof valA === 'string') {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }
        
        if (valA < valB) return asc ? -1 : 1;
        if (valA > valB) return asc ? 1 : -1;
        return 0;
      });

      return hasil;
    }
  },

  watch: {
    // Jika filter UPBJJ di-reset, maka reset juga kategori (karena dropdown dependent disembunyikan)
    filterUpbjj: function (valBaru) {
      if (!valBaru) {
        this.filterKategori = '';
      }
    }
  },

  methods: {
    emitSort: function (key) {
      if (this.sortKey === key) {
        this.sortAsc = !this.sortAsc;
      } else {
        this.sortKey = key;
        this.sortAsc = true;
      }
    },

    sortIcon: function (key) {
      if (this.sortKey !== key) return '';
      return this.sortAsc ? ' ▲' : ' ▼';
    },

    resetFilters: function () {
      this.cariJudul = '';
      this.filterUpbjj = '';
      this.filterKategori = '';
      this.filterKritis = false;
      this.sortKey = 'kode';
      this.sortAsc = true;
    }
  }
});
