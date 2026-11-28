
/* =====================================================
   EDIT YOUR CONTENT HERE
   ===================================================== */

const CONFIG = {
  story: [
    "Happy birthday meriiii betiiiii hyeeeeee yrrrrrrrrr annnnnnnnnnnnnnnn Im soooooOoooOOO happpyyy yrrrr aaj meriii pyari si betiii ka birthday h yrrrrr ik aap kho ge hddd aacha lga janna bu yrrr ni h aacha itna ye to kch bhi ni h betaaa merko aapke lie jo krna h jo aap deserve krte ho ye to uska 0.1% bhi ni h. I really loveee you soo much merriii betiii merii jannnn mene PAnda mwahhhhhhhhh."
  ],

  storySign: "– Your Hubby ♡",

  photos: [
    { src: "photos/photo1.jpg" },
    { src: "photos/photo2.jpg" },
    { src: "photos/photo3.jpg" },
    { src: "photos/photo4.jpg" },
    { src: "photos/photo5.jpg" },
    { src: "photos/photo6.jpg" },
    { src: "photos/photo7.jpg" },
    { src: "photos/photo8.jpg" }
  ],

  letter: `Hloooo,kaise ho Sarkar annnnnnnnnnnnnn I missss you aapko pta h hddd yaddi aali h aapki yrrr,
aacha suno na yrrrrrrrr aaj to ji merii laddo ranni ka Birthday h ji innniii khusi bilkul hdddd
ho li h yrrrr merko the best day of my lifeeee mwahhhhhhhhhhhh inni sariii kissi inni sariiiiii
huggggg bilkul aapni chati ke ksss ke chipkane ka mnnn krr rha h yrr aapko I wish yrrrr sath hotee
But aapki ksm betaaa ye last birthday h aaise jo alag alag rh ke celebrate krna pdd rha h
next se sath hoe ge papa betiiii mwahhhhhhhhhhh.

Oyeeeee menaaa panda meriii shuggi gift kaisa lga ji aapko vaise aapne phle hi bta dia me surprise
rhne kha deeta hu pet me tikti hi ni koi baat mere aapke samne hehehe soiiii.

I really loveeee youuu yrrrr and schi hdd yaddi aali h aapki bilkul hdddddd🥺.
Happyy Birthday again meriii betiii hmesa khus rho aap merii jann ho yrrr aap aapke binaa kch ni h
meraaaa me bss aapka hu bss aapka and hmesa bss aapka rhu ga mwahhhhhhhhhhhhhhhh 😘😘.`,

  signature: "Forever yours ❤️",

  finale: `You are my favourite person, my bbygirl,
my little girl,my world.
I love you more than anything more than anyone
my cute little Princess mwahhhhhh.`
};


/* =====================================================
   CODE – no need to edit below this line
   ===================================================== */

(() => {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const make = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  const rot = (n) => (Math.random() * n * 2 - n).toFixed(1) + 'deg';

  /* ---------- Render content ---------- */

  $('#storyText').innerHTML = CONFIG.story.map((p) => `<p>${p}</p>`).join('');
  $('#storySign').textContent = CONFIG.storySign;
  $('#signature').textContent = CONFIG.signature;
  $('#finalText').textContent = CONFIG.finale;

  function placeholder(src) {
    return make('div', 'ph', `<span>♡</span><b>Add your photo here</b><small>${src}</small>`);
  }

  function media(p) {
    const img = new Image();
    img.alt = 'A photo of us';
    img.onerror = () => img.replaceWith(placeholder(p.src));
    img.src = p.src;
    return img;
  }

  const grid = $('#grid');

  CONFIG.photos.forEach((p, i) => {
    const f = make('figure', 'pol reveal');
    f.tabIndex = 0;
    f.setAttribute('role', 'button');
    f.setAttribute('aria-label', 'Open photo ' + (i + 1));
    f.style.setProperty('--r', rot(4));

    const frame = make('div', 'frame');
    frame.appendChild(media(p));
    f.append(frame);

    f.onclick = () => openLb(i);

    f.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLb(i);
      }
    };

    grid.appendChild(f);
  });

  /* ---------- Lightbox ---------- */

  const lb = $('#lb');
  let cur = 0, lastFocus = null;

  function showLb() {
    const p = CONFIG.photos[cur];
    $('#lbMedia').replaceChildren(media(p));
  }

  function openLb(i) {
    cur = i;
    lastFocus = document.activeElement;
    showLb();
    lb.classList.add('show');
    document.body.classList.add('locked');
    $('#lbClose').focus();
  }

  function closeLb() {
    lb.classList.remove('show');

    if (!$('#scrapbook').hidden) {
      document.body.classList.remove('locked');
    }

    lastFocus && lastFocus.focus();
  }

  const step = (d) => {
    cur = (cur + d + CONFIG.photos.length) % CONFIG.photos.length;
    showLb();
  };

  $('#lbClose').onclick = closeLb;
  $('#lbPrev').onclick = () => step(-1);
  $('#lbNext').onclick = () => step(1);

  lb.onclick = (e) => {
    if (e.target === lb) closeLb();
  };

  addEventListener('keydown', (e) => {
    if (!lb.classList.contains('show')) return;

    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  /* ---------- Reveal on scroll ---------- */

  const io = new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }),
    { threshold: .15 }
  );

  const watch = () =>
    $$('.reveal').forEach((e) => {
      e.classList.remove('in');
      io.observe(e);
    });

  watch();

  /* ---------- Intro → main ---------- */

  const intro = $('#intro');
  const main = $('#scrapbook');
  const openBtn = $('#openBtn');

  openBtn.onclick = () => {
    openBtn.disabled = true;
    $('#introEnv').classList.add('open');

    setTimeout(() => {
      intro.classList.add('hidden');
      main.hidden = false;
      watch();

      document.body.classList.remove('locked');
      scrollTo({ top: 0, behavior: 'instant' });

      requestAnimationFrame(() => main.classList.add('show'));
    }, reduce ? 300 : 1700);
  };

  /* ---------- Letter (open + typewriter) ---------- */

  const lEnv = $('#letterEnv');
  const sheet = $('#sheet');
  const lText = $('#letterText');
  const sig = $('#signature');

  let run = 0, typing = false;

  function finishLetter() {
    run++;
    lText.textContent = CONFIG.letter;
    sig.classList.add('show');
    typing = false;
  }

  lEnv.onclick = () => {
    if (typing || lEnv.classList.contains('open')) return;

    lEnv.classList.add('open');
    sheet.classList.add('open');
    $('#letterHint').textContent = 'Tap the letter to read it faster';

    const my = ++run;
    const txt = CONFIG.letter;
    let i = 0;
    typing = true;

    if (reduce) return finishLetter();

    setTimeout(function tick() {
      if (my !== run) return;

      lText.textContent = txt.slice(0, ++i);

      if (i < txt.length) {
        setTimeout(tick, 32);
      } else {
        finishLetter();
      }
    }, 1000);
  };

  sheet.onclick = () => {
    if (typing) finishLetter();
  };

  function resetLetter() {
    run++;
    typing = false;
    lEnv.classList.remove('open');
    sheet.classList.remove('open');
    lText.textContent = '';
    sig.classList.remove('show');
    $('#letterHint').textContent = 'Tap the envelope to open';
  }

  /* ---------- Music (never autoplays) ---------- */

  const au = $('#audio');
  const pb = $('#playBtn');
  const mb = $('#muteBtn');
  const ml = $('#musicLabel');

  au.volume = .6;

  const missing = () => {
    ml.textContent = 'Add music/birthday-song.mp3';
  };

  pb.onclick = async () => {
    if (au.paused) {
      try {
        await au.play();
      } catch (e) {
        missing();
      }
    } else {
      au.pause();
    }
  };

  au.onplay = () => {
    pb.textContent = '❚❚';
    pb.setAttribute('aria-label', 'Pause music');
    ml.textContent = 'Playing our song';
  };

  au.onpause = () => {
    pb.textContent = '▶';
    pb.setAttribute('aria-label', 'Play music');
  };

  au.onerror = missing;

  mb.onclick = () => {
    au.muted = !au.muted;
    mb.textContent = au.muted ? '🔇' : '🔊';
    mb.setAttribute(
      'aria-label',
      au.muted ? 'Unmute music' : 'Mute music'
    );
  };

  /* ---------- Floating hearts ---------- */

  function heart() {
    if (document.hidden || reduce) return;

    const h = make('span', 'fh', '♥');

    h.style.cssText =
      `left:${Math.random() * 100}vw;` +
      `font-size:${10 + Math.random() * 16}px;` +
      `animation-duration:${8 + Math.random() * 6}s`;

    document.body.appendChild(h);
    h.onanimationend = () => h.remove();
  }

  setInterval(heart, 1200);

  /* ---------- Cursor trail (desktop only) ---------- */

  if (matchMedia('(pointer:fine)').matches && !reduce) {
    const d = make('div', 'cur', '♥');
    document.body.appendChild(d);

    let x = 0, y = 0, tx = 0, ty = 0, last = 0;

    addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;

      const n = Date.now();
      if (n - last < 160) return;
      last = n;

      const s = make('span', 'spark', '♡');
      s.style.left = tx + 'px';
      s.style.top = ty + 'px';

      document.body.appendChild(s);
      s.onanimationend = () => s.remove();
    });

    (function loop() {
      x += (tx - x) * .15;
      y += (ty - y) * .15;

      d.style.transform = `translate(${x}px,${y}px)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Confetti ---------- */

  const cv = $('#confetti');
  const cx = cv.getContext('2d');

  let parts = [], raf = 0;

  const size = () => {
    cv.width = innerWidth;
    cv.height = innerHeight;
  };

  size();
  addEventListener('resize', size);

  function frame() {
    cx.clearRect(0, 0, cv.width, cv.height);

    parts = parts.filter((p) => p.y < cv.height + 20);

    parts.forEach((p) => {
      p.x += p.vx + Math.sin(p.r);
      p.y += p.vy;
      p.r += p.vr;

      cx.save();
      cx.translate(p.x, p.y);
      cx.rotate(p.r);
      cx.fillStyle = p.c;
      cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6);
      cx.restore();
    });

    raf = parts.length ? requestAnimationFrame(frame) : 0;
  }

  function confetti(n = 120) {
    if (reduce) return;

    const cols = [
      '#c98a8f',
      '#f3d6d2',
      '#e6d3b9',
      '#b5565e',
      '#d9b38c',
      '#fffaf2'
    ];

    for (let i = 0; i < n; i++) {
      parts.push({
        x: Math.random() * cv.width,
        y: -20 - Math.random() * cv.height * .4,
        vx: Math.random() * 2 - 1,
        vy: 1.5 + Math.random() * 2.5,
        s: 6 + Math.random() * 6,
        r: Math.random() * 6,
        vr: Math.random() * .2 - .1,
        c: cols[i % cols.length]
      });
    }

    if (!raf) frame();
  }

  /* ---------- Finale ---------- */

  let celebrated = false;

  new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (e.isIntersecting && !celebrated) {
        celebrated = true;
        confetti();

        for (let i = 0; i < 10; i++) {
          setTimeout(heart, i * 150);
        }
      }
    }),
    { threshold: .5 }
  ).observe($('#finale'));

  $('#replay').onclick = () => {
    main.classList.remove('show');

    setTimeout(() => {
      main.hidden = true;
      resetLetter();
      celebrated = false;
      parts = [];

      au.pause();
      au.currentTime = 0;

      $('#introEnv').classList.remove('open');
      openBtn.disabled = false;

      intro.classList.remove('hidden');
      document.body.classList.add('locked');

      scrollTo({ top: 0, behavior: 'instant' });
    }, 900);
  };

})();
