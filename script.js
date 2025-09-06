// Año en footer
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});

// Menú móvil accesible
const btn = document.querySelector('.nav-toggle');
const menu = document.getElementById('navmenu');

if (btn && menu) {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    menu.style.display = expanded ? 'none' : 'grid';
    if (!expanded) menu.focus?.();
  });
}
