// ============================================
// Komponen: do-tracking
// Halaman pelacakan status pengiriman DO berdasarkan nomor DO / NIM
// Serta penambahan log progress pengiriman baru
// ============================================

Vue.component('do-tracking', {
  props: {
    items: {
      type: Array,
      required: true
    }
  },

  template: '#tpl-tracking',

  data: function () {
    return {
      searchQuery: '',
      searchQueryCopy: '',
      hasSearched: false,
      searchResult: [],
      // Menggunakan Vue.set untuk reaktivitas objek log & error
      newLogs: {},
      logErrors: {}
    };
  },

  watch: {
    // Watcher: memantau input pencarian pelacakan DO
    searchQuery: function (valBaru, valLama) {
      if (valBaru) {
        console.log('[Watcher do-tracking] Input pencarian diubah dari "' + valLama + '" menjadi "' + valBaru + '"');
      }
    }
  },

  methods: {
    // Melakukan pencarian
    search: function () {
      var query = this.searchQuery.trim().toLowerCase();
      if (!query) {
        this.clearSearch();
        return;
      }

      this.searchQueryCopy = this.searchQuery;
      this.hasSearched = true;
      this.searchResult = [];

      var self = this;
      this.items.forEach(function (itemObj) {
        var doNumber = Object.keys(itemObj)[0];
        if (doNumber) {
          var details = itemObj[doNumber];
          
          var matchDo = doNumber.toLowerCase().indexOf(query) !== -1;
          var matchNim = details.nim.toLowerCase().indexOf(query) !== -1;
          
          if (matchDo || matchNim) {
            self.searchResult.push({
              doNumber: doNumber,
              data: details
            });

            // Inisialisasi value jika belum ada
            if (self.newLogs[doNumber] === undefined) {
              Vue.set(self.newLogs, doNumber, '');
            }
            if (self.logErrors[doNumber] === undefined) {
              Vue.set(self.logErrors, doNumber, '');
            }
          }
        }
      });
    },

    // Reset pencarian
    clearSearch: function () {
      this.searchQuery = '';
      this.searchQueryCopy = '';
      this.hasSearched = false;
      this.searchResult = [];
    },

    // Menambah progress log perjalanan baru
    addLog: function (doNumber) {
      var logText = this.newLogs[doNumber] ? this.newLogs[doNumber].trim() : '';
      if (!logText) {
        Vue.set(this.logErrors, doNumber, 'Keterangan status baru tidak boleh kosong.');
        return;
      }

      // Reset error
      Vue.set(this.logErrors, doNumber, '');

      var now = new Date();
      var timeStr = this.formatDateTime(now);

      // Cari item yang sesuai di list props
      var foundItem = null;
      this.items.forEach(function (itemObj) {
        var key = Object.keys(itemObj)[0];
        if (key === doNumber) {
          foundItem = itemObj[key];
        }
      });

      if (foundItem) {
        // Masukkan ke log perjalanan
        foundItem.perjalanan.push({
          waktu: timeStr,
          keterangan: logText
        });

        // Update status pengiriman jika mengandung kata kunci tertentu secara cerdas
        var logLower = logText.toLowerCase();
        if (logLower.indexOf('sampai') !== -1 || logLower.indexOf('diterima') !== -1) {
          foundItem.status = 'Diterima';
        } else if (logLower.indexOf('retur') !== -1 || logLower.indexOf('gagal') !== -1) {
          foundItem.status = 'Gagal Pengiriman';
        } else {
          foundItem.status = 'Dalam Perjalanan';
        }

        // Trigger log di console
        console.log('[do-tracking] Log perjalanan ditambahkan untuk ' + doNumber + ': ' + logText);

        // Reset input log
        Vue.set(this.newLogs, doNumber, '');

        // Emit update ke parent agar kesimpan di localStorage
        this.$emit('updated');

        // Panggil kembali search untuk me-refresh view
        this.search();
      }
    },

    formatDateTime: function (date) {
      var year = date.getFullYear();
      var month = String(date.getMonth() + 1).padStart(2, '0');
      var day = String(date.getDate()).padStart(2, '0');
      var hours = String(date.getHours()).padStart(2, '0');
      var minutes = String(date.getMinutes()).padStart(2, '0');
      var seconds = String(date.getSeconds()).padStart(2, '0');
      return year + '-' + month + '-' + day + ' ' + hours + ':' + minutes + ':' + seconds;
    }
  }
});
