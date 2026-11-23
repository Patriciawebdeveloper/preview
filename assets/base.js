// Shared interactions: announcement rotator, drawers, hero slider, tabs, toggles, cart count, newsletter.
document.addEventListener('DOMContentLoaded', () => {
  // Announcement bar rotation
  document.querySelectorAll('.announce').forEach(bar => {
    const msgs = bar.querySelectorAll('.msg');
    if (!msgs.length) return;
    let i = 0; msgs[0].classList.add('on');
    if (msgs.length > 1) setInterval(() => {
      msgs[i].classList.remove('on'); i = (i + 1) % msgs.length; msgs[i].classList.add('on');
    }, 4000);
  });

  // Drawers (menu / cart)
  document.querySelectorAll('[data-open]').forEach(btn => btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.open)?.classList.add('open');
  }));
  document.querySelectorAll('.drawer .scrim, [data-close]').forEach(el => el.addEventListener('click', () => {
    el.closest('.drawer').classList.remove('open');
  }));

  // Hero slider
  document.querySelectorAll('.slides').forEach(wrap => {
    const slides = wrap.querySelectorAll('.slide');
    const dots = wrap.querySelectorAll('.dots span');
    let i = 0, paused = false;
    const go = n => {
      slides[i].classList.remove('on'); dots[i]?.classList.remove('on');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('on'); dots[i]?.classList.add('on');
    };
    wrap.querySelector('[data-prev]')?.addEventListener('click', () => go(i - 1));
    wrap.querySelector('[data-next]')?.addEventListener('click', () => go(i + 1));
    const pp = wrap.querySelector('[data-pause]');
    pp?.addEventListener('click', () => { paused = !paused; pp.textContent = paused ? '▶' : '❚❚'; });
    if (slides.length > 1) setInterval(() => { if (!paused) go(i + 1); }, 6000);
  });

  // Tabs
  document.querySelectorAll('[data-tabs]').forEach(group => {
    const btns = group.querySelectorAll('.tabs button');
    const panels = group.querySelectorAll('.tab-panel');
    btns.forEach((b, n) => b.addEventListener('click', () => {
      btns.forEach(x => x.classList.remove('on')); panels.forEach(x => x.classList.remove('on'));
      b.classList.add('on'); panels[n].classList.add('on');
    }));
  });

  // Single-choice toggles and chips
  document.querySelectorAll('.toggle, .chips').forEach(g => g.addEventListener('click', e => {
    const t = e.target.closest('button, .chip'); if (!t) return;
    g.querySelectorAll('button, .chip').forEach(x => x.classList.remove('on')); t.classList.add('on');
    g.dispatchEvent(new CustomEvent('pick', { bubbles: true }));
  }));
  document.querySelectorAll('.pick').forEach(p => p.addEventListener('click', () => {
    p.parentElement.querySelectorAll('.pick').forEach(x => x.classList.remove('on')); p.classList.add('on');
  }));

  // Add to cart (demo)
  const counts = document.querySelectorAll('.icon-btn .count');
  let n = 0;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    e.preventDefault(); n++; counts.forEach(c => c.textContent = n);
    const old = b.textContent; b.textContent = 'Added ✓'; setTimeout(() => b.textContent = old, 1200);
  });

  // Countdown (ends at next midnight + 2 days)
  document.querySelectorAll('.countdown').forEach(cd => {
    const end = new Date(); end.setHours(24, 0, 0, 0); end.setDate(end.getDate() + 2);
    const tick = () => {
      let s = Math.max(0, (end - new Date()) / 1000 | 0);
      const v = [s / 86400 | 0, (s % 86400) / 3600 | 0, (s % 3600) / 60 | 0, s % 60];
      cd.querySelectorAll('b').forEach((b, k) => b.textContent = String(v[k]).padStart(2, '0'));
    };
    tick(); setInterval(tick, 1000);
  });

  // Newsletter (demo)
  document.querySelectorAll('.newsletter form, form[data-demo]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const ok = f.parentElement.querySelector('.ok');
    if (ok) ok.style.display = 'block'; f.reset();
  }));

  // Reveal sections on scroll
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.section .wrap > *').forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  // Price slider label
  document.querySelectorAll('input[type=range][data-out]').forEach(r => {
    const out = document.getElementById(r.dataset.out);
    const upd = () => out.textContent = '$' + r.value; r.addEventListener('input', upd); upd();
  });
});
