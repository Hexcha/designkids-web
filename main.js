// Aktif nav linkini scroll'a göre güncelle
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links li');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    // Mobilde menü yükseldiği için offset payını biraz artırdık (120)
    const sectionTop = section.offsetTop - 120; 
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(item => {
    item.classList.remove('active');
    const link = item.querySelector('a');
    if (link && link.getAttribute('href') === '#' + current) {
      item.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// Kart hover ses efekti (görsel feedback)
document.querySelectorAll('.card, .color-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.15s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.15s';
  });
});

// Scroll animasyonu — ekrana giren elementler fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .step-item, .stat-box, .color-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});