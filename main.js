// Title: Evolve The Cosmos — UAP Research Desk page script (starfield + Kit signup)
  // ===== CONFIG: fill these in before launch =====
  const KIT_FORM_ID = '10328693'; // ConvertKit (Kit) form id
  // ===============================================

  document.getElementById('year').textContent = new Date().getFullYear();

  // Starfield (canvas)
  (function () {
    const c = document.getElementById('stars');
    const ctx = c.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars = [];
    function resize() {
      c.width = innerWidth; c.height = innerHeight;
      stars = Array.from({ length: Math.round(innerWidth * innerHeight / 9000) }, () => ({
        x: Math.random() * c.width, y: Math.random() * c.height,
        r: Math.random() * 1.2 + 0.2, a: Math.random(), s: Math.random() * 0.01 + 0.002
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const st of stars) {
        st.a += st.s; const o = 0.35 + Math.abs(Math.sin(st.a)) * 0.6;
        ctx.fillStyle = `rgba(232,232,240,${o})`;
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce) requestAnimationFrame(draw);
    }
    addEventListener('resize', () => { resize(); if (reduce) draw(); });
    resize(); draw();
  })();

  // Email signup (ConvertKit / Kit)
  const form = document.getElementById('signup-form');
  const statusBox = document.getElementById('signup-status');
  function showStatus(msg, ok, linkHref, linkText) {
    statusBox.textContent = msg;
    if (linkHref) {
      statusBox.appendChild(document.createTextNode(' '));
      const a = document.createElement('a');
      a.href = linkHref; a.textContent = linkText; a.className = 'underline font-semibold'; a.download = '';
      statusBox.appendChild(a);
    }
    statusBox.className = 'mt-5 rounded px-4 py-3 text-base ' +
      (ok ? 'bg-emerald-400/10 text-emerald-300 border border-emerald-400/30'
          : 'bg-rose-400/10 text-rose-300 border border-rose-400/30');
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const email = form.email_address.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showStatus('Please enter a valid email address.', false); return; }
    if (!KIT_FORM_ID) { showStatus('Signups open very soon. Please check back in a day or two.', false); return; }
    const btn = form.querySelector('button'); btn.disabled = true; btn.textContent = 'SENDING…';
    try {
      const body = new FormData(); body.append('email_address', email);
      await fetch(`https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`, { method: 'POST', body, mode: 'no-cors', headers: { Accept: 'application/json' } });
      showStatus('You are in. Check your inbox to confirm your email.', true, '/guides/UAP-Research-Desk-10-Best-Documented-Cases.pdf', 'Download your free PDF guide now.');
      form.reset();
    } catch (err) {
      showStatus('Something went wrong. Please try again in a moment.', false);
    } finally { btn.disabled = false; btn.textContent = 'SUBSCRIBE'; }
  });
