// main.js — modular, carga con defer para no bloquear renderizado
document.addEventListener('DOMContentLoaded', () => {
  // Nav toggle (accessibility friendly)
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('main-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('open');
    });
  }

  // Form handling: validación simple y feedback
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      if (!name || !email) {
        alert('Por favor completa los campos requeridos.');
        return;
      }
      // Simular envío: en producción usar fetch/XHR al endpoint
      alert(`Gracias ${name}, su mensaje ha sido enviado.`);
      form.reset();
    });
  }
});
