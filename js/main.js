document.addEventListener('DOMContentLoaded', () => {
  WL.router.register('dashboard', el => WL.modules.dashboard.render(el));
  WL.router.register('items', el => WL.modules.items.render(el));
  WL.router.register('logs', el => WL.modules.logs.render(el));
  WL.router.register('settings', el => WL.modules.settings.render(el));
  WL.app.init();
});
