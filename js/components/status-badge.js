// ============================================
// Komponen: status-badge
// Menampilkan badge status stok (Aman, Menipis, Kosong)
// dan menampilkan tooltip catatanHTML saat di-hover
// ============================================

Vue.component('status-badge', {
  props: {
    qty: {
      type: Number,
      required: true
    },
    safety: {
      type: Number,
      required: true
    },
    catatan: {
      type: String,
      default: ''
    }
  },

  template: '#tpl-badge',

  computed: {
    statusText: function () {
      if (this.qty === 0) return 'Kosong';
      if (this.qty <= this.safety) return 'Menipis';
      return 'Aman';
    },

    badgeClass: function () {
      if (this.qty === 0) return 'badge badge-danger';
      if (this.qty <= this.safety) return 'badge badge-warning';
      return 'badge badge-success';
    },

    dotClass: function () {
      if (this.qty === 0) return 'status-dot red';
      if (this.qty <= this.safety) return 'status-dot yellow';
      return 'status-dot green';
    }
  }
});
