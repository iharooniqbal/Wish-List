const WL = window.WL || {};
WL.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    WL.router.init();
  },
  applyTheme() {
    let t = WL.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = WL.storage.getSettings(); s.theme = theme; WL.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    WL.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for WishList' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    WL.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    WL.utils.toast('Sample data loaded', 'success');
    WL.router.navigate('dashboard');
  }
};
window.WL = WL;
