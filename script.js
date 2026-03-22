// CURSOR
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mx=0, my=0, rx=0, ry=0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

(function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, button, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1.8)';
    ring.style.transform   = 'translate(-50%,-50%) scale(1.4)';
    ring.style.opacity     = '0.8';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    ring.style.transform   = 'translate(-50%,-50%) scale(1)';
    ring.style.opacity     = '0.5';
  });
});

// PARTICLES
const pc = document.getElementById('particles');
for (let i = 0; i < 30; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.animationDuration = (8 + Math.random() * 16) + 's';
  p.style.animationDelay   = (Math.random() * 12) + 's';
  pc.appendChild(p);
}

// SCROLL ANIMATION
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hidden').forEach(el => obs.observe(el));
});

// EMAILJS
(function(){ emailjs.init("No35JWIXDcApOpHEn"); })();

document.getElementById('form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = document.getElementById('btn');
  btn.textContent = 'Enviando...';
  btn.disabled = true;

  emailjs.sendForm('service_4any9up', 'template_vc6yh0g', this)
    .then(() => {
      alert('✅ Mensagem enviada com sucesso!');
      btn.textContent = 'Enviar mensagem';
      btn.disabled = false;
      this.reset();
    }, err => {
      console.error(err);
      alert('❌ Erro ao enviar. Tente novamente.');
      btn.textContent = 'Enviar mensagem';
      btn.disabled = false;
    });
});
