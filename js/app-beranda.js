// ============================================
// App: Beranda (Dashboard)
// Tugas Praktik 3 — Vue Component & Template
// ============================================

var berandaApp = new Vue({
  el: '#app',

  data: function () {
    var d = JSON.parse(JSON.stringify(dataBahanAjar));
    return {
      stokList: d.stok,
      paketList: d.paket,
      upbjjList: d.upbjjList,
      trackingData: d.tracking
    };
  },

  computed: {
    // Computed: total bahan ajar
    totalBahanAjar: function () {
      return this.stokList.length;
    },

    // Computed: total UPBJJ
    totalUpbjj: function () {
      return this.upbjjList.length;
    },

    // Computed: total paket
    totalPaket: function () {
      return this.paketList.length;
    },

    // Computed: total Delivery Order
    totalDO: function () {
      return Object.keys(this.trackingData).length;
    },

    // Computed: ringkasan status stok
    ringkasan: function () {
      var aman = 0, menipis = 0, habis = 0, totalQty = 0;
      this.stokList.forEach(function (item) {
        totalQty += item.qty;
        if (item.qty === 0) habis++;
        else if (item.qty <= item.safety) menipis++;
        else aman++;
      });
      return { totalQty: totalQty, aman: aman, menipis: menipis, habis: habis };
    }
  }
});
