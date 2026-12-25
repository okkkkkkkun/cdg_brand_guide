(() => {
  const menuButton = document.querySelector('[data-menu-toggle]');
  const sidebar = document.querySelector('#sidebar');
  const navLinks = [...document.querySelectorAll('.side-nav a[href^="#"]')];
  const sections = [...document.querySelectorAll('[data-page-section], .foundation-row')].reverse();

  if (menuButton && sidebar) {
    const elementsButton = sidebar.querySelector('[aria-controls="elements"]');
    function closeMenus() {
      sidebar.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      elementsButton.setAttribute('aria-expanded', 'false');
    }

    menuButton.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
    elementsButton.addEventListener('click', () => {
      elementsButton.setAttribute('aria-expanded', String(elementsButton.getAttribute('aria-expanded') !== 'true'));
    });

    function closeOutside(event) {
      if (!sidebar.contains(event.target) && !menuButton.contains(event.target)) closeMenus();
    }
    navLinks.forEach(link => link.addEventListener('click', closeMenus));
    document.addEventListener('click', closeOutside);
    document.addEventListener('focusin', closeOutside);
    window.matchMedia('(max-width: 760px)').addEventListener('change', closeMenus);
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      const toggle = document.querySelector('.topbar [aria-expanded="true"]');
      if (toggle) toggle.focus();
      closeMenus();
    });
  }

  if (sections.length && navLinks.length) {
    const header = document.querySelector('.topbar');
    let current;
    function highlightSection() {
      const start = header.offsetHeight;
      const marker = start + Math.min(120, window.innerHeight * 0.2);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      // ページ末尾では複数の見本が同じスクロール位置になる。
      const visible = atEnd
        ? sections.find(section => section.matches(':target') && section.getBoundingClientRect().top >= start - 1) || sections[0]
        : sections.find(section => section.getBoundingClientRect().top <= marker);
      if (visible === current) return;
      current = visible;
      navLinks.forEach(link => {
        const active = link.hash.slice(1) === visible?.id;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    highlightSection();
    window.addEventListener('scroll', highlightSection, { passive: true });
    window.addEventListener('hashchange', highlightSection);
    window.addEventListener('resize', highlightSection);
  }

  const shift = document.querySelector('#shift');
  const floors = [...document.querySelectorAll('#pavilion > use')];
  if (shift && floors.length) {
    const middle = (floors.length - 1) / 2;
    function moveFloors() {
      floors.forEach((floor, index) => floor.setAttribute('x', (middle - index) * shift.valueAsNumber));
    }
    moveFloors();
    shift.addEventListener('input', moveFloors);
    shift.parentElement.hidden = false;
  }
})();