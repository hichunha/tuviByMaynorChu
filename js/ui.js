(function (global) {
  function setActiveNavigation(view) {
    document.querySelectorAll('.app-bottom-nav [data-view]').forEach(button => {
      const active = button.dataset.view === view;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
  }

  function toggleHomeTools() {
    const grid = document.getElementById('home-tool-list');
    const button = document.getElementById('home-tools-toggle');
    if (!grid || !button) return;
    const expanded = grid.classList.toggle('is-expanded');
    button.setAttribute('aria-expanded', String(expanded));
    const extraCount = grid.querySelectorAll('.home-tool-extra').length;
    button.querySelector('span').textContent = expanded ? 'Thu gọn tiện ích' : `Xem thêm ${extraCount} tiện ích`;
    const icon = button.querySelector('i');
    if (icon) icon.className = `fa-solid ${expanded ? 'fa-chevron-up' : 'fa-chevron-down'} text-[10px]`;
  }

  global.MYSTIC_UI = Object.freeze({ setActiveNavigation, toggleHomeTools });
})(window);
