const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.14 });
revealItems.forEach((item) => observer.observe(item));

document.querySelectorAll('[data-counter]').forEach((element) => {
  const target = Number(element.dataset.counter || 0);
  const started = performance.now();
  const tick = (now) => {
    const progress = Math.min(1, (now - started) / 1300);
    element.textContent = String(Math.round(target * progress));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});

// Inclinação 3D do telefone só onde existe mouse fino (computador).
const stage = document.querySelector('.hero-stage');
const phone = document.getElementById('phoneMockup');
if (stage && phone && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    phone.style.transform =
      `translateX(-50%) rotateY(${-14 + x * 14}deg) rotateX(${4 - y * 10}deg) rotateZ(-2deg)`;
  });
  stage.addEventListener('pointerleave', () => { phone.style.transform = ''; });
}
