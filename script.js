const hearts = document.getElementById('hearts');
const popup = document.getElementById('letterPopup');

function addHeart() {
  const h = document.createElement('i');
  h.textContent = ['♥', '♡', '🌸'][Math.floor(Math.random() * 3)];
  h.style.left = Math.random() * 100 + '%';
  h.style.fontSize = 14 + Math.random() * 18 + 'px';
  h.style.animationDuration = 4 + Math.random() * 4 + 's';
  h.addEventListener('animationend', () => h.remove());
  hearts.appendChild(h);
}
const burst = n => { for (let i = 0; i < n; i++) setTimeout(addHeart, i * 60); };

setInterval(addHeart, 900);
const intro = document.getElementById('intro');
intro.onclick = () => {
  if (intro.classList.contains('gone')) return;
  const r = intro.querySelector('.intro-flower').getBoundingClientRect();
  for (let i = 0; i < 36; i++) {
    const p = document.createElement('i');
    p.className = 'petal';
    p.textContent = ['🌷', '🌸', '♥'][i % 3];
    p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;font-size:${18 + Math.random() * 26}px;color:#ff6fa5`;
    document.body.appendChild(p);
    const a = Math.random() * 2 * Math.PI, d = 120 + Math.random() * 300;
    p.animate([{ opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }],
      { duration: 1100, easing: 'cubic-bezier(.3,.5,.6,1)', fill: 'forwards' }).onfinish = () => p.remove();
  }
  intro.classList.add('gone');
  setTimeout(() => intro.remove(), 1200);
};

function showWelcome() {
  burst(30);
  document.querySelector('.about').scrollIntoView({ behavior: 'smooth' });
}
function openLetter() { popup.classList.add('show'); burst(20); }
function closeLetter() { popup.classList.remove('show'); }
popup.onclick = e => { if (e.target === popup) closeLetter(); };

// Musik: pakai music/lagu.mp3; kalau file-nya belum ada, main nada kotak musik
const lagu = new Audio('music/lagu.mp3');
lagu.loop = true; lagu.volume = 0.4;
const tombolMusik = document.getElementById('musik');
let ctx, timer, nyala = false, n = 0;
function kotakMusik() {
  if (timer || !nyala) return;
  ctx = ctx || new AudioContext(); ctx.resume();
  const nada = [523, 659, 784, 659, 880, 784, 659, 587, 523, 587, 659, 784, 659, 587, 523, 392];
  timer = setInterval(() => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.frequency.value = nada[n++ % nada.length];
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + 0.8);
  }, 420);
}
function musik(on) {
  nyala = on;
  tombolMusik.textContent = on ? '🔊' : '🔇';
  if (on) lagu.play().catch(kotakMusik);
  else { lagu.pause(); clearInterval(timer); timer = null; }
}
tombolMusik.onclick = () => musik(!nyala);
intro.addEventListener('click', () => { if (!nyala) musik(true); });

// Bunga mekar
document.querySelectorAll('.buds button').forEach(b => b.onclick = () => {
  b.textContent = b.dataset.bunga;
  b.classList.add('mekar');
  document.getElementById('pesanBunga').textContent = b.dataset.pesan;
  burst(8);
});

// Tombol jail
const nggak = document.getElementById('nggak');
const kabur = e => {
  e.preventDefault();
  nggak.style.translate = `${Math.random() * 100 - 60}px ${20 + Math.random() * 70}px`;
};
nggak.addEventListener('pointerenter', kabur);
nggak.addEventListener('pointerdown', kabur);
nggak.addEventListener('click', kabur);
document.getElementById('mau').onclick = () => {
  document.getElementById('tanya').textContent = 'Yeay, senyumnya jangan lupa ya 🌷';
  burst(30);
};
