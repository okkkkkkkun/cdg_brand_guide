(() => {
  const root = document.documentElement;
  const header = document.querySelector('.topbar');
  const menu = header.querySelector('[data-menu-toggle]');
  const sidebar = header.querySelector('#sidebar');
  const sub = sidebar.querySelector('.sub-toggle');
  const locationLabel = menu.querySelector('.location');
  const links = [...sidebar.querySelectorAll('.chapters a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));

  // 目次は非モーダル。閉じた項目はタブ順からも外す。
  const expanded = button => button?.getAttribute('aria-expanded') === 'true';
  function closeMenus() {
    menu.setAttribute('aria-expanded', 'false');
    sub?.setAttribute('aria-expanded', 'false');
  }
  for (const button of [menu, sub]) {
    button?.addEventListener('click', () => {
      const opening = !expanded(button);
      closeMenus();
      if (opening) {
        button.focus({ preventScroll: true });
        button.setAttribute('aria-expanded', 'true');
      }
    });
  }

  function closeOutside({ target }) {
    if (!sidebar.contains(target) && !menu.contains(target)) closeMenus();
    else if (expanded(sub) && !sub.contains(target) && !sub.nextElementSibling.contains(target)) closeMenus();
  }
  sidebar.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenus();
  });
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const trigger = expanded(menu) ? menu : expanded(sub) ? sub : null;
    if (!trigger) return;
    closeMenus();
    trigger.focus({ preventScroll: true });
  });
  window.matchMedia('(min-width: 64em)').addEventListener('change', closeMenus);
  root.classList.add('js');

  // 章の位置はレイアウトが変わったときに測り直す。スクロール中は保存した位置を使う。
  let active = -1;
  let frame = 0;
  let bar, starts, end;

  function highlight() {
    frame = 0;
    const y = window.scrollY;
    const marker = y + bar + Math.min(56, window.innerHeight * .12);
    let next = -1;
    for (let i = 0; i < starts.length && starts[i] <= marker; i++) next = i;
    if (y >= end - 1) {
      // 末尾で複数の見本が同時に見える場合は、リンク先を優先。
      const target = links.findIndex(link => link.hash === window.location.hash);
      next = target >= 0 && starts[target] >= y + bar - 1 ? target : links.length - 1;
    }
    if (next === active) return;
    links[active]?.removeAttribute('aria-current');
    const link = links[next];
    link?.setAttribute('aria-current', 'location');
    const parent = link?.closest('.nav-group')?.querySelector('a');
    const prefix = parent && parent !== link ? parent.querySelector('.nav-index').textContent + ' / ' : '';
    locationLabel.textContent = link ? prefix + link.querySelector('.nav-index').textContent : '';
    active = next;
  }
  function requestHighlight() {
    if (!frame) frame = requestAnimationFrame(highlight);
  }
  function measure() {
    const height = header.offsetHeight;
    const y = window.scrollY;
    starts = sections.map(section => section.getBoundingClientRect().top + y);
    end = root.scrollHeight - window.innerHeight;
    if (height !== bar) {
      bar = height;
      root.style.setProperty('--sticky', bar + 'px');
    }
    requestHighlight();
  }
  measure();
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    for (const node of [header, document.body, ...sections]) observer.observe(node);
  }
  window.addEventListener('resize', measure);
  window.addEventListener('scroll', requestHighlight, { passive: true });
  window.addEventListener('hashchange', requestHighlight);
  window.addEventListener('pageshow', measure);

  const floors = [...document.querySelectorAll('#pavilion > use')];
  const middle = (floors.length - 1) / 2;
  function draw(amount) {
    floors.forEach((floor, i) => floor.setAttribute('x', (middle - i) * amount));
  }

  const shift = document.querySelector('#shift');
  let applied;
  function moveModel() {
    const amount = shift.valueAsNumber;
    if (amount === applied) return;
    applied = amount;
    draw(amount);
    shift.style.setProperty('--progress', amount / Number(shift.max) * 100 + '%');
    shift.setAttribute('aria-valuetext', amount ? amount + '（最大' + shift.max + '）' : 'ずれなし');
  }
  shift.addEventListener('input', moveModel);
  document.querySelector('[data-reset]').addEventListener('click', () => {
    shift.value = shift.defaultValue;
    moveModel();
    shift.focus({ preventScroll: true });
  });
  shift.parentElement.hidden = false;
  moveModel();
  window.addEventListener('pageshow', moveModel);

  // 成否は同じ位置に表示する。file: で書き込めなければコードを選択する。
  const message = document.querySelector('.copy-result');
  const buttons = document.querySelectorAll('[data-copy]');
  let latestCopy = 0;
  buttons.forEach(button => {
    const caption = button.querySelector('span');
    const label = caption.textContent;
    const action = button.getAttribute('aria-label');
    function resetCaption() {
      caption.textContent = label;
      button.setAttribute('aria-label', action);
    }
    let timer;
    button.hidden = false;
    button.addEventListener('click', async () => {
      const id = ++latestCopy;
      const code = button.parentElement.querySelector('code');
      const value = code.textContent;
      message.textContent = '';
      clearTimeout(timer);
      resetCaption();
      try {
        await navigator.clipboard.writeText(value);
        if (id !== latestCopy) return;
        caption.textContent = 'コピー済み';
        message.textContent = value + ' をコピーしました。';
      } catch {
        if (id !== latestCopy) return;
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(code);
        code.focus({ preventScroll: true });
        selection.removeAllRanges();
        selection.addRange(range);
        caption.textContent = '手動でコピー';
        message.textContent = value + ' を選択しました。端末のコピー操作をお使いください。';
      }
      button.setAttribute('aria-label', value + ' ' + caption.textContent);
      timer = window.setTimeout(resetCaption, 2400);
    });
  });
})();
