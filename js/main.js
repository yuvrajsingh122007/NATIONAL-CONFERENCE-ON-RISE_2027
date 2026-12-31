// Links whose href still starts with "[" are shown as unavailable.
// Replace the href in the HTML and the button works automatically.
document.querySelectorAll('a[data-pending]').forEach(a => {
  if (!a.getAttribute('href').startsWith('[')) return;
  a.removeAttribute('href');
  a.setAttribute('aria-disabled', 'true');
  a.classList.add('disabled');
  if (a.hasAttribute('data-quiet')) { a.title = 'Link not yet added'; return; }
  (a.querySelector('span') || a).append(' (link not yet added)');
});
