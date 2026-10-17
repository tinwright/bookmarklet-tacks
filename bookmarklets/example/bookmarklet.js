// Shows how many words the page has, and about how long it takes to read, in a badge in the
// corner. Run it again, or click the badge, to remove it.
(() => {
  const ID = 'tinwright-example';
  const old = document.getElementById(ID);
  if (old) {
    old.remove();
    return;
  }
  const words = (document.body.innerText.match(/\S+/g) ?? []).length;
  const minutes = Math.max(1, Math.round(words / 230));
  const badge = document.createElement('div');
  badge.id = ID;
  badge.setAttribute('role', 'status');
  badge.title = 'Click to close';
  badge.textContent = `${words.toLocaleString()} words · ${minutes} min read`;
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
    boxShadow: '0 2px 8px rgb(0 0 0 / 0.3)',
    cursor: 'pointer',
  });
  badge.addEventListener('click', () => badge.remove());
  document.body.append(badge);
})();
