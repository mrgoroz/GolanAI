/* Gift section — Bit / PayBox — for every invitation site in אתרים/.
   Load before </body>:  <script src="assets/gift.js" defer></script>
   Markup (keep the site's own heading style around it):
     <div class="gift-grid">
       <a class="gift gift-bit" data-gift="bit" target="_blank" rel="noopener">…</a>
       <a class="gift gift-paybox" data-gift="paybox" target="_blank" rel="noopener">…</a>
     </div>
     <button type="button" class="btn" data-gift-copy>העתקת מספר הטלפון</button>
     <p class="gift-status" role="status" aria-live="polite"></p>
   Config (optional):  window.SITE.gift = { phone:'0584119010', bit:'<personal Bit link>', paybox:'<PayBox group link>' }
   Without personal links the buttons copy the phone number and open the Bit / PayBox site,
   so the guest pastes the number in the app. [data-gift-phone] elements get the formatted number. */
(() => {
  const css = `
.gift-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:34px 0 22px}
.gift{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;padding:26px 18px;border-radius:24px;text-align:center;
  text-decoration:none;color:#fff;overflow:hidden;isolation:isolate;transition:transform .4s,box-shadow .4s;min-height:44px}
.gift::after{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.35) 50%,transparent 70%);transform:translateX(120%);transition:transform .9s}
.gift:hover{transform:translateY(-5px)}.gift:hover::after{transform:translateX(-120%)}
.gift-bit{background:linear-gradient(140deg,#14b8a6,#0e7490);box-shadow:0 16px 40px -16px #14b8a6}
.gift-paybox{background:linear-gradient(140deg,#3b82f6,#1e3a8a);box-shadow:0 16px 40px -16px #3b82f6}
.gift-name{font:800 30px/1.1 system-ui,Arial,sans-serif;letter-spacing:.5px;direction:ltr}
.gift-sub{font:500 15px/1.4 system-ui,Arial,sans-serif;opacity:.95}
.gift-sub b{direction:ltr;unicode-bidi:isolate;white-space:nowrap}
.gift-go{margin-top:6px;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.18);font:700 14px/1.2 system-ui,Arial,sans-serif}
.gift-status{min-height:1.5em;margin-top:12px;font-weight:700}
@media (max-width:520px){.gift-grid{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.gift,.gift::after{transition:none}}
html.a11y-still .gift,html.a11y-still .gift::after{transition:none}`;
  const init = () => {
    const S = window.SITE || {}, G = S.gift || {};
    const phone = (G.phone || '0584119010').replace(/\D/g, '');
    const pretty = phone.replace(/^(\d{3})(\d+)$/, '$1-$2');
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    document.querySelectorAll('[data-gift-phone]').forEach(e => { e.textContent = pretty; });
    const status = document.querySelector('.gift-status');
    const say = t => { if (status) { status.textContent = ''; setTimeout(() => { status.textContent = t; }, 50); } };
    const copy = () => {
      const done = () => say(`המספר ${pretty} הועתק — הדביקו אותו באפליקציה`);
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(phone).then(done, () => say(`מספר להעברה: ${pretty}`));
      const t = document.createElement('textarea'); t.value = phone; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy') ? done() : say(`מספר להעברה: ${pretty}`); } catch (_) { say(`מספר להעברה: ${pretty}`); }
      t.remove();
    };
    const FALLBACK = { bit: 'https://www.bitpay.co.il/', paybox: 'https://payboxapp.com/' };
    const NAME = { bit: 'Bit', paybox: 'PayBox' };
    document.querySelectorAll('[data-gift]').forEach(a => {
      const k = a.dataset.gift, own = G[k];
      a.href = own || FALLBACK[k];
      a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', own ? `שליחת מתנה ב-${NAME[k]} (נפתח בחלון חדש)`
        : `מתנה ב-${NAME[k]}: העתקת המספר ${pretty} ופתיחת ${NAME[k]} (נפתח בחלון חדש)`);
      if (!own) a.addEventListener('click', copy);
    });
    document.querySelectorAll('[data-gift-copy]').forEach(b => b.addEventListener('click', copy));
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
