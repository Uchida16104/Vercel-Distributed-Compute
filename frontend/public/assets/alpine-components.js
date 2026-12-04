'use strict';

// Register named Alpine components before Alpine starts. The CSP build avoids eval-based expression parsing.
document.addEventListener('alpine:init', () => {
  window.Alpine.data('disclosure', () => ({
    open: false,
    toggle() {
      this.open = !this.open;
    },
  }));
});
