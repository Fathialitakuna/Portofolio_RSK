// ---------- MARQUEE ----------
(() => {
  const track = document.querySelector('.strip-track');
  if (!track) return;

  const SPEED = 60; // px per detik
  const base = track.querySelector('.strip-group').innerHTML;
  let builtFor = 0;

  function buildMarquee() {
    const group = document.createElement('div');
    group.className = 'strip-group';
    group.innerHTML = base;
    track.replaceChildren(group);

    if (!group.offsetWidth) return;

    // ulangi isi sampai grup selebar layar atau lebih
    let guard = 0;
    while (group.offsetWidth < window.innerWidth && guard++ < 50) {
      group.insertAdjacentHTML('beforeend', base);
    }

    track.appendChild(group.cloneNode(true));

    track.style.animationDuration = (group.offsetWidth / SPEED) + 's';
    builtFor = window.innerWidth;
  }

  document.fonts.ready.then(buildMarquee);

  let t;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      if (window.innerWidth > builtFor) buildMarquee();
    }, 200);
  });
})();

// ---------- TYPING JUDUL ----------
document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  new TypeIt("#typed-title", {
    speed: reduceMotion ? 0 : 70,
    cursor: !reduceMotion,
    waitUntilVisible: true,
  })
    .type("Welcome to<br>RSK's Portofolio<br><span class='outline'>Website.</span>")
    .go();
});

// ---------- FORM KONTAK ----------
// Membuka aplikasi email dengan pesan yang sudah terisi (tanpa server).
(() => {
  const EMAIL = 'rsk@example.com';   // ganti dengan email RSK
  const form = document.getElementById('contact-form');
  if (!form) return;

  const error = form.querySelector('.ct-error');
  const thanks = form.querySelector('.ct-thanks');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    thanks.hidden = true;

    const data = new FormData(form);
    const name = (data.get('name') || '').trim();
    const email = (data.get('email') || '').trim();
    const message = (data.get('message') || '').trim();
    const topic = data.get('topic');

    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      error.textContent = 'Please fill in your name, a valid email, and a message.';
      error.hidden = false;
      return;
    }
    error.hidden = true;

    const subject = `[Portfolio] ${topic} from ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    thanks.hidden = false;
    form.reset();
  });
})();