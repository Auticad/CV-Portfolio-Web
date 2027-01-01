// ===========================
// CONFIGURAZIONE
// ===========================
// Form contatti: crea un form su https://formspree.io (piano gratuito),
// poi sostituisci YOUR_FORM_ID con l'ID ricevuto (es. .../f/abcdwxyz).
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xrpqdrjb';
const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===========================
// MOBILE MENU
// ===========================
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}
document.addEventListener('click', (e) => {
  const nav = document.querySelector('.nav-links');
  const btn = document.querySelector('.hamburger');
  if (nav && nav.classList.contains('open') && !nav.contains(e.target) && e.target !== btn) {
    nav.classList.remove('open');
  }
});

// ===========================
// TERMINAL ANIMATION (homepage)
// Simulazione: esempi tratti dai progetti pubblicati (retail-analytics, kpi-in-tasca, retail-insight-api).
// La misura DAX e' quella del modello semantico di retail-analytics-omnichannel.
// ===========================
const terminalLines = [
  { type: 'cmd',     text: '$ dax "Variazione % anno precedente"' },
  { type: 'out',     text: 'DIVIDE ( [Fatturato] - [Fatturato anno precedente],' },
  { type: 'out',     text: '\u00a0\u00a0[Fatturato anno precedente] )' },
  { type: 'comment', text: '# retail-analytics: modello a stella per Power BI' },
  { type: 'success', text: '✓ modello aggiornato ogni sera con n8n' },
  { type: 'cmd',     text: '$ assistente "fatturato LFL di novembre per negozio?"' },
  { type: 'comment', text: '# Spring AI · tool calling in sola lettura sui KPI' },
  { type: 'success', text: '✓ risposta con i dati calcolati dal backend' },
  { type: 'cmd',     text: '$ python pipeline/genera_snapshot.py' },
  { type: 'comment', text: '# kpi-in-tasca: MySQL -> file -> snapshot JSON' },
  { type: 'success', text: '✓ totali riconciliati a ogni passaggio' },
  { type: 'cmd',     text: '$ ./mvnw verify' },
  { type: 'comment', text: '# retail-insight-api: test unitari e di integrazione' },
  { type: 'success', text: '✓ 177 test unitari · 47 di integrazione' },
  { type: 'cmd',     text: '$ _' },
];

function typeTerminal() {
  const el = document.getElementById('terminal');
  if (!el) return;
  if (REDUCE_MOTION) {
    terminalLines.forEach(l => {
      const span = document.createElement('span');
      span.className = `t-line t-${l.type}`;
      span.textContent = l.text;
      el.appendChild(span);
      el.appendChild(document.createTextNode('\n'));
    });
    el.scrollTop = el.scrollHeight;
    return;
  }
  let i = 0;
  function addLine() {
    if (i >= terminalLines.length) {
      setTimeout(() => { el.innerHTML = ''; i = 0; addLine(); }, 3500);
      return;
    }
    const l = terminalLines[i];
    const span = document.createElement('span');
    span.className = `t-line t-${l.type}`;
    span.textContent = l.text;
    el.appendChild(span);
    el.appendChild(document.createTextNode('\n'));
    el.scrollTop = el.scrollHeight;
    i++;
    setTimeout(addLine, l.type === 'cmd' ? 700 : 320);
  }
  addLine();
}

// ===========================
// COUNTER ANIMATION
// ===========================
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    if (REDUCE_MOTION) { el.textContent = target + suffix; return; }
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + suffix;
      if (current >= target) clearInterval(interval);
    }, 22);
  });
}

// ===========================
// SKILL BARS ANIMATION
// ===========================
function animateSkillBars() {
  const bars = document.querySelectorAll('.sb-fill');
  if (!bars.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        bars.forEach(bar => { bar.style.width = bar.dataset.w + '%'; });
        observer.disconnect();
      }
    });
  }, { threshold: 0.25 });
  const section = document.querySelector('.skills-layout');
  if (section) observer.observe(section);
}

// ===========================
// PROJECT FILTER
// ===========================
function filterProjects(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.project-card').forEach(card => {
    const cats = card.dataset.category || '';
    if (cat === 'all' || cats.includes(cat)) {
      card.classList.remove('hidden');
      // 'backwards' (non 'forwards'): a fine animazione torna valido il CSS,
      // cosi' il transform dell'hover non viene sovrascritto
      card.style.animation = 'none';
      void card.offsetWidth; // riavvia l'animazione
      card.style.animation = REDUCE_MOTION ? '' : 'fadeInUp 0.3s ease backwards';
    } else {
      card.classList.add('hidden');
    }
  });
}

// ===========================
// CONTACT FORM (Formspree)
// ===========================
async function sendMessage() {
  const val = (id) => (document.getElementById(id)?.value || '').trim();
  const fb  = document.getElementById('form-feedback');
  const btn = document.getElementById('f-submit');
  if (!fb) return;
  const setFeedback = (color, text) => { fb.style.color = color; fb.textContent = text; };

  // Honeypot anti-spam: un utente reale non compila questo campo nascosto
  if (val('f-gotcha')) return;

  const name    = val('f-name');
  const email   = val('f-email');
  const message = val('f-message');
  const sel     = document.getElementById('f-subject');
  const subject = sel && sel.value ? sel.options[sel.selectedIndex].text : '';

  if (!name || !email || !message) {
    setFeedback('var(--red)', '✗ Compila tutti i campi obbligatori.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFeedback('var(--red)', '✗ Indirizzo email non valido.');
    return;
  }
  if (FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID')) {
    setFeedback('var(--red)', '✗ Invio non ancora attivo. Scrivimi a pietro_cam@hotmail.com.');
    return;
  }

  if (btn) btn.disabled = true;
  setFeedback('var(--text-dim)', '$ sending...');
  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name, email, subject, message,
        _subject: 'Messaggio dal portfolio' + (subject ? ' — ' + subject : '')
      })
    });
    if (res.ok) {
      setFeedback('var(--green)', '✓ Messaggio inviato. Rispondo entro 24 ore lavorative.');
      ['f-name', 'f-email', 'f-message'].forEach(id => { document.getElementById(id).value = ''; });
      if (sel) sel.value = '';
    } else {
      setFeedback('var(--red)', '✗ Invio non riuscito. Riprova o scrivimi a pietro_cam@hotmail.com.');
    }
  } catch (err) {
    setFeedback('var(--red)', '✗ Errore di rete. Riprova o scrivimi a pietro_cam@hotmail.com.');
  } finally {
    if (btn) btn.disabled = false;
  }
}

// ===========================
// NAVBAR SCROLL GLOW
// ===========================
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  if (window.scrollY > 40) {
    nav.style.borderBottomColor = 'rgba(0,255,157,0.18)';
    nav.style.boxShadow = '0 2px 24px rgba(0,0,0,0.4)';
  } else {
    nav.style.borderBottomColor = 'var(--border)';
    nav.style.boxShadow = 'none';
  }
});

// ===========================
// FADE-IN CARDS
// ===========================
function initCardAnimations() {
  if (REDUCE_MOTION) return;
  const cards = document.querySelectorAll('.project-card, .tl-item, .cert-card, .contact-item');
  cards.forEach((el, i) => {
    // Animazione CSS con fill 'backwards': non lascia stili inline persistenti,
    // quindi hover e transizioni del CSS restano attivi senza ritardi.
    el.style.animation = `fadeInUp 0.45s ease ${i * 0.07}s backwards`;
  });
}

// ===========================
// INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  typeTerminal();
  animateCounters();
  animateSkillBars();
  initCardAnimations();
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => filterProjects(btn.dataset.filter, btn));
  });
});
