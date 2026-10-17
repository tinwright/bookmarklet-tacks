// __DESCRIPTION__
// This runs on whatever page the person clicks it on, so leave the page as you found it: one
// element with an id of its own, removed on the next run.
(() => {
  const ID = 'tinwright-__NAME__';
  const old = document.getElementById(ID);
  if (old) {
    old.remove();
    return;
  }
  const badge = document.createElement('div');
  badge.id = ID;
  badge.setAttribute('role', 'status');
  badge.textContent = `__TITLE__ ran on “${document.title}”`;
  Object.assign(badge.style, {
    position: 'fixed',
    zIndex: '2147483647',
    right: '16px',
    bottom: '16px',
    padding: '8px 12px',
    borderRadius: '8px',
    background: '#1f2328',
    color: '#fff',
    font: '14px/1.4 system-ui, sans-serif',
  });
  document.body.append(badge);
})();
