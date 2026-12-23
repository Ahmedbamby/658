(function () {
  const contactLinks = document.querySelectorAll('[data-contact]');

  contactLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      const type = link.getAttribute('data-contact');
      if (window.ttq && typeof window.ttq.track === 'function') {
        window.ttq.track('Contact', {
          contact_method: type === 'whatsapp' ? 'whatsapp' : 'phone',
          content_name: 'أوائل عسير للخدمات المنزلية'
        });
      }
    });
  });

  const year = document.getElementById('current-year');
  if (year) year.textContent = new Date().getFullYear();
})();
