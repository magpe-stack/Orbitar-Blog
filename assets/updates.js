(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const dialog = byId('blog-updates-dialog');
  const open = byId('blog-updates-open');
  const checkButton = byId('blog-updates-check');
  const updateButton = byId('blog-updates-refresh');
  const status = byId('blog-updates-status');
  const dock = byId('blog-updates-dock');
  const restoreButton = byId('blog-updates-restore');
  if (!dialog || !open || !checkButton || !updateButton || !status || !dock || !restoreButton) return;

  const current = dialog.dataset.currentVersion;
  const parseVersion = value => {
    if (typeof value !== 'string' || !/^\d+\.\d+\.\d+$/.test(value)) return null;
    const numbers = value.split('.').map(Number);
    return numbers.every(Number.isSafeInteger) ? numbers : null;
  };
  const compareVersions = (left, right) => {
    const a = parseVersion(left), b = parseVersion(right);
    if (!a || !b) throw new Error('Versão inválida');
    for (let i = 0; i < 3; i++) {
      if (a[i] !== b[i]) return a[i] > b[i] ? 1 : -1;
    }
    return 0;
  };
  let active = null;
  let minimized = false;
  let available = null;
  let revision = 0;

  function cancelCheck() {
    revision++;
    active?.abort();
    active = null;
    checkButton.disabled = false;
    checkButton.textContent = 'Verificar novamente';
  }

  async function verify() {
    if (active) return;
    const ticket = ++revision;
    const controller = new AbortController();
    active = controller;
    available = null;
    status.textContent = 'Verificando atualizações…';
    checkButton.disabled = true;
    checkButton.textContent = 'Verificando…';
    updateButton.hidden = true;
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const remoteUrl = new URL(dialog.dataset.versionUrl, window.location.href);
      if (remoteUrl.origin !== window.location.origin) throw new Error('Origem inválida');
      remoteUrl.searchParams.set('_v', String(Date.now()));
      const response = await fetch(remoteUrl, {cache: 'no-store', credentials: 'same-origin', signal: controller.signal});
      if (!response.ok) throw new Error('Falha na consulta');
      const data = await response.json();
      const published = data.version;
      const comparison = compareVersions(published, current);
      if (ticket !== revision) return;
      if (comparison > 0) {
        available = published;
        status.textContent = 'Nova versão disponível: ' + published + '.';
        updateButton.hidden = false;
      } else if (comparison === 0) {
        status.textContent = 'Não há novas versões disponíveis.';
      } else {
        status.textContent = 'Sua versão é mais recente que a publicada (' + published + ').';
      }
    } catch {
      if (ticket !== revision) return;
      status.textContent = 'Não foi possível verificar agora. Confira a conexão e tente novamente.';
    } finally {
      clearTimeout(timer);
      if (ticket === revision) {
        active = null;
        checkButton.disabled = false;
        checkButton.textContent = 'Verificar novamente';
      }
    }
  }

  function showWindow(recheck = true) {
    dock.hidden = true;
    minimized = false;
    if (!dialog.open) dialog.showModal();
    if (recheck) verify();
  }
  function closeWindow() {
    minimized = false;
    dock.hidden = true;
    cancelCheck();
    if (dialog.open) dialog.close();
  }
  open.addEventListener('click', () => showWindow(!minimized));
  byId('blog-updates-minimize').addEventListener('click', () => {
    minimized = true;
    dialog.close();
    dock.hidden = false;
    restoreButton.focus();
  });
  restoreButton.addEventListener('click', () => showWindow(false));
  byId('blog-updates-close').addEventListener('click', closeWindow);
  byId('blog-updates-dismiss').addEventListener('click', closeWindow);
  byId('blog-updates-dock-close').addEventListener('click', () => {
    closeWindow();
    open.focus();
  });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeWindow();
  });
  checkButton.addEventListener('click', verify);
  updateButton.addEventListener('click', () => {
    if (!available) return;
    // Preserve page, search parameters and anchor; fetch the newer HTML/CSS/JS.
    const next = new URL(window.location.href);
    next.searchParams.set('_blog', available + '-' + Date.now());
    window.location.replace(next.href);
  });
})();
