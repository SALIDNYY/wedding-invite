/* ============================================================
   ФАЗЫ (конверт стоит на месте):
   1) печать исчезает          0.00 → 0.10
   2) клапан отгибается        0.05 → 0.30
   3) листок выезжает          0.25 → 0.65
   4) листок растёт на экран   0.65 → 1.00
   5) сайт появляется          p > 0.92
   ============================================================ */
const root = document.documentElement;
const stage = document.getElementById('stage');
const site  = document.getElementById('site');

function phase(p, a, b){
  return Math.min(1, Math.max(0, (p - a) / (b - a)));
}

function getScrollDistance(){
  return stage.offsetHeight * 1.6;
}

let ticking = false;
function updateStage(){
  ticking = false;
  const distance = getScrollDistance();
  const y = window.scrollY;
  const p = Math.min(1, Math.max(0, y / distance));

  const pSeal   = phase(p, 0.00, 0.10);
  const pFlap   = phase(p, 0.05, 0.30);
  const pLetter = phase(p, 0.25, 0.65);
  const pGrow   = phase(p, 0.65, 1.00);

  root.style.setProperty('--p-seal',   pSeal.toFixed(4));
  root.style.setProperty('--p-flap',   pFlap.toFixed(4));
  root.style.setProperty('--p-letter', pLetter.toFixed(4));
  root.style.setProperty('--p-grow',   pGrow.toFixed(4));

  if (p > 0.92){
    site.classList.add('visible');
  } else {
    site.classList.remove('visible');
  }
}

function onScroll(){
  if (!ticking){
    ticking = true;
    requestAnimationFrame(updateStage);
  }
}

window.addEventListener('scroll', onScroll, {passive:true});
window.addEventListener('resize', onScroll);
updateStage();

/* ============================================================
   ТАЙМЕР
   ============================================================ */
const WEDDING_DATE = new Date('2026-09-12T15:00:00').getTime();

function tick(){
  const now = Date.now();
  let diff = WEDDING_DATE - now;
  if (diff < 0) diff = 0;

  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff % 86400000 / 3600000);
  const m = Math.floor(diff % 3600000 / 60000);
  const s = Math.floor(diff % 60000 / 1000);

  document.getElementById('d').textContent = d;
  document.getElementById('h').textContent = String(h).padStart(2,'0');
  document.getElementById('m').textContent = String(m).padStart(2,'0');
  document.getElementById('s').textContent = String(s).padStart(2,'0');
}
tick();
setInterval(tick, 1000);

/* ============================================================
   ПОЯВЛЕНИЕ БЛОКОВ
   ============================================================ */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if (e.isIntersecting){
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, {threshold: 0.15});

document.querySelectorAll('.fade-up').forEach(el=> io.observe(el));

/* ============================================================
   RSVP
   ============================================================ */
const form = document.getElementById('rsvpForm');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  console.log('RSVP данные:', data);

  form.innerHTML = `
    <div style="text-align:center; padding:20px 0">
      <div style="font-family:'Marck Script',cursive; font-size:38px; color:var(--accent)">Спасибо!</div>
      <p style="font-size:18px; opacity:.85; margin-top:10px">
        Мы получили ваш ответ и очень ждём встречи.
      </p>
    </div>`;
});
