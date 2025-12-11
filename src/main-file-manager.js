// Import core styles
import './main.scss';

// Import DOM utilities
import './utils/dom-modern.js';

// Import sidebar functionality
import './js/sidebar-modern.js';

// Initialize sidebar
import('./js/sidebar-modern.js').then(module => {
  if (module.default && module.default.initSidebar) {
    module.default.initSidebar();
  }
});

// Initialize Bootstrap tooltips and popovers
if (typeof bootstrap !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
      return new bootstrap.Popover(popoverTriggerEl);
    });
  });
}

// Enhanced drag and drop animations
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    // Add smooth transitions for all interactive elements
    document.querySelectorAll('.fm-file-card, .fm-file-row, .fm-btn, .fm-view-btn').forEach(el => {
      el.style.transition = 'all 0.2s ease';
    });

    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.fm-permissions-modal:not(.hidden), .fm-progress-container:not(.hidden)');
        modals.forEach(modal => {
          modal.classList.add('hidden');
        });
      }
    });

    // Add click outside to close modal
    const permissionsModal = document.getElementById('permissionsModal');
    if (permissionsModal) {
      permissionsModal.addEventListener('click', (e) => {
        if (e.target === permissionsModal) {
          permissionsModal.classList.add('hidden');
        }
      });
    }
  });
}
