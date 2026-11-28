/* Floating contact buttons for every GolanAI site (main site + אתרים/*).
   Load once, anywhere:  <script src="assets/contact-fab.js" defer></script>
   (main site adds data-main: no footer credit, different WhatsApp text)
   Adds, bottom-left:
   - a WhatsApp button to Golan (every screen size)
   - a call button (phones / small screens only, ≤ 820px)
   - a small "הזמנה דיגיטלית ע״י GolanAI" credit at the end of <footer> (sub-sites only),
     linking back to the main site.
   Stacks above the engine's .music-btn when the site has one. No third-party code. */
(() => {
  const PHONE = '0584119010', WA = '972584119010';
  const me = document.currentScript, isMain = !!(me && me.hasAttribute('data-main'));  // main site: <script … data-main>
  const css = `
.gfab{position:fixed;left:calc(22px + env(safe-area-inset-left));z-index:2147483630;width:58px;height:58px;border-radius:50%;
  display:grid;place-items:center;color:#fff;text-decoration:none;box-shadow:0 10px 28px -6px rgba(0,0,0,.45);
  transition:transform .3s;animation:gfabIn .6s 1.2s both}
.gfab svg{width:30px;height:30px;fill:#fff}
.gfab:hover{transform:scale(1.1)}
.gfab::after{content:'';position:absolute;inset:0;border-radius:50%;border:2px solid currentColor;animation:gfabRipple 2.2s infinite;pointer-events:none}
.gfab-wa{background:#25d366;color:#25d366;bottom:calc(var(--gfab-base,22px) + env(safe-area-inset-bottom))}
.gfab-call{background:linear-gradient(135deg,#ff2e93,#8b5cf6);color:#ff2e93;bottom:calc(var(--gfab-base,22px) + 70px + env(safe-area-inset-bottom));display:none}
@media (max-width:820px){.gfab-call{display:grid}}
@keyframes gfabIn{from{transform:scale(0)}}
@keyframes gfabRipple{from{transform:scale(1);opacity:.9}to{transform:scale(1.55);opacity:0}}
@media (prefers-reduced-motion:reduce){.gfab,.gfab::after{animation:none}}
html.a11y-still .gfab,html.a11y-still .gfab::after{animation:none}
@media print{.gfab{display:none}}
.gmade{margin-top:18px;font:500 14px/1.4 system-ui,Arial,sans-serif;opacity:.85}
.gmade a{color:inherit;text-decoration:underline;text-underline-offset:3px;display:inline-block;padding:12px 4px}`;
  const icons = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>',
    call: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>'
  };
  const init = () => {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    // Sit above a bottom-left music button if the site has one
    const mb = document.querySelector('.music-btn');
    if (mb && getComputedStyle(mb).position === 'fixed' && mb.getBoundingClientRect().left < innerWidth / 2)
      document.documentElement.style.setProperty('--gfab-base', '92px');
    const text = isMain ? 'היי גולן! ראיתי את האתר ואשמח לשמוע על הזמנה לאירוע 🎉'
                        : `היי גולן! ראיתי את ההזמנה "${document.title}" ואשמח לשמוע על הזמנה כזאת לאירוע שלי 🎉`;
    const wa = document.createElement('a');
    wa.className = 'gfab gfab-wa'; wa.target = '_blank'; wa.rel = 'noopener';
    wa.href = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
    wa.setAttribute('aria-label', 'שיחה עם גולן בווטסאפ (נפתח בחלון חדש)');
    wa.innerHTML = icons.wa;
    const call = document.createElement('a');
    call.className = 'gfab gfab-call'; call.href = `tel:${PHONE}`;
    call.setAttribute('aria-label', 'חיוג לגולן 058-4119010');
    call.innerHTML = icons.call;
    document.body.append(call, wa);
    if (!isMain) {
      const f = document.querySelector('footer');
      if (f && !f.querySelector('.gmade')) {
        const p = document.createElement('p'); p.className = 'gmade';
        p.innerHTML = 'הזמנה דיגיטלית ע״י <a href="../../index.html#portfolio">GolanAI · גולן רוזוב</a>';
        f.appendChild(p);
      }
    }
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
