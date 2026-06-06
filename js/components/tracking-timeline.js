// ============================================
// Komponen: tracking-timeline
// Timeline perjalanan delivery order
// ============================================
// Penggunaan: <tracking-timeline :perjalanan="doDitemukan.data.perjalanan"></tracking-timeline>

Vue.component('tracking-timeline', {
  props: {
    perjalanan: {
      type: Array,
      required: true
    }
  },

  template: '\
    <div class="card" style="background: var(--gray-50);">\
      <div class="card-title">\
        <span class="icon">📍</span>\
        Riwayat Perjalanan\
      </div>\
      <div v-if="perjalanan.length > 0" class="timeline">\
        <div v-for="(step, index) in perjalanan"\
             :key="index"\
             class="timeline-item"\
             :class="{ active: index === perjalanan.length - 1 }">\
          <div class="time">{{ step.waktu }}</div>\
          <div class="desc">{{ step.keterangan }}</div>\
        </div>\
      </div>\
      <div v-else class="empty-state" style="padding: 20px;">\
        <p>Belum ada riwayat perjalanan</p>\
      </div>\
    </div>',
});
