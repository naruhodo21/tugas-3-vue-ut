// ============================================
// Komponen: sitta-notifikasi
// Notifikasi / alert yang bisa ditutup
// ============================================
// Penggunaan: <sitta-notifikasi :tampil="notif.show" :tipe="notif.type" :pesan="notif.message" @tutup="notif.show = false"></sitta-notifikasi>
// Props: tampil (Boolean), tipe (String), pesan (String)
// Events: tutup — dipanggil saat tombol tutup diklik

Vue.component('sitta-notifikasi', {
  props: {
    tampil: {
      type: Boolean,
      default: false
    },
    tipe: {
      type: String,
      default: 'info'  // info, success, warning, danger
    },
    pesan: {
      type: String,
      default: ''
    }
  },

  template: '\
    <div v-if="tampil" class="alert" :class="kelasAlert" style="animation: slideDown 0.3s ease;">\
      <span>{{ pesan }}</span>\
      <button class="close-btn" @click="tutupNotif" title="Tutup notifikasi">&times;</button>\
    </div>',

  // Computed property: menentukan kelas CSS berdasarkan tipe notifikasi
  computed: {
    kelasAlert: function () {
      return 'alert-' + this.tipe;
    }
  },

  methods: {
    // Method: emit event tutup ke parent
    tutupNotif: function () {
      this.$emit('tutup');
    }
  }
});
