// ============================================
// Komponen: sitta-navbar
// Navigasi utama aplikasi SITTA
// ============================================
// Penggunaan: <sitta-navbar active-page="beranda"></sitta-navbar>
// Props: active-page (String) — halaman yang sedang aktif

Vue.component('sitta-navbar', {
  // Props: menerima data dari parent component
  props: {
    activePage: {
      type: String,
      default: 'beranda'
    }
  },

  // Template: struktur HTML komponen navbar
  template: '\
    <nav class="navbar">\
      <div class="navbar-inner">\
        <a href="index.html" class="navbar-brand">\
          <span class="logo-icon">📚</span>\
          <span class="highlight">SITTA</span>&nbsp;— UT\
        </a>\
        <ul class="navbar-nav">\
          <li>\
            <a href="index.html"\
               :class="{ active: activePage === \'beranda\' }"\
               @mouseenter="hoverNav($event)"\
               @mouseleave="unhoverNav($event)">\
              🏠 Beranda\
            </a>\
          </li>\
          <li>\
            <a href="stok.html"\
               :class="{ active: activePage === \'stok\' }"\
               @mouseenter="hoverNav($event)"\
               @mouseleave="unhoverNav($event)">\
              📦 Stok Bahan Ajar\
            </a>\
          </li>\
          <li>\
            <a href="pemesanan.html"\
               :class="{ active: activePage === \'pemesanan\' }"\
               @mouseenter="hoverNav($event)"\
               @mouseleave="unhoverNav($event)">\
              🛒 Pemesanan\
            </a>\
          </li>\
          <li>\
            <a href="tracking.html"\
               :class="{ active: activePage === \'tracking\' }"\
               @mouseenter="hoverNav($event)"\
               @mouseleave="unhoverNav($event)">\
              🚚 Tracking DO\
            </a>\
          </li>\
        </ul>\
      </div>\
    </nav>',

  // Methods: event handler mouse untuk interaksi navbar
  methods: {
    // Event handler: mouse enter pada nav link
    hoverNav: function (event) {
      if (!event.target.classList.contains('active')) {
        event.target.style.color = '#fff';
      }
    },
    // Event handler: mouse leave pada nav link
    unhoverNav: function (event) {
      if (!event.target.classList.contains('active')) {
        event.target.style.color = '';
      }
    }
  }
});
