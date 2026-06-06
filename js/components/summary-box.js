// ============================================
// Komponen: summary-box
// Kotak ringkasan statistik (reusable)
// ============================================
// Penggunaan: <summary-box label="Total Judul" :value="4" icon="📚" color="blue"></summary-box>
// Props: label, value, icon, color

Vue.component('summary-box', {
  props: {
    label: {
      type: String,
      required: true
    },
    value: {
      type: [String, Number],
      required: true
    },
    icon: {
      type: String,
      default: ''
    },
    color: {
      type: String,
      default: ''  // '', 'green', 'yellow', 'red', 'blue', 'purple'
    }
  },

  template: '\
    <div class="summary-box" @mouseenter="onHover" @mouseleave="onLeave">\
      <div class="label">\
        <span v-if="icon" style="margin-right: 4px;">{{ icon }}</span>\
        <span v-if="dotColor" class="status-dot" :class="dotColor"></span>\
        {{ label }}\
      </div>\
      <div class="value" :style="valueStyle">{{ value }}</div>\
    </div>',

  computed: {
    // Computed: menentukan style warna value
    valueStyle: function () {
      var colors = {
        green: 'color: var(--success-600)',
        red: 'color: var(--danger-600)',
        yellow: 'color: var(--warning-600)',
        blue: 'color: var(--primary-700)',
        purple: 'color: var(--purple-600)'
      };
      return colors[this.color] || '';
    },
    // Computed: menentukan warna dot indicator
    dotColor: function () {
      var map = {
        green: 'green',
        red: 'red',
        yellow: 'yellow',
        blue: 'blue',
        purple: 'purple'
      };
      return map[this.color] || '';
    }
  },

  methods: {
    // Event handler: mouse hover effect
    onHover: function () {
      this.$el.style.transform = 'translateY(-2px)';
      this.$el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
    },
    onLeave: function () {
      this.$el.style.transform = '';
      this.$el.style.boxShadow = '';
    }
  }
});
