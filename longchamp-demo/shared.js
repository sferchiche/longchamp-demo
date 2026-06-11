// Shared nav + styles injection
document.addEventListener('DOMContentLoaded', function() {
  // Inject shared CSS vars
  const style = document.createElement('style');
  style.textContent = `
    :root {
      --lc-black: #1a1a18;
      --lc-cream: #f5f0e8;
      --lc-gold: #b8935a;
      --lc-gold-light: #d4a96a;
      --lc-gray: #7a7a72;
      --lc-light: #faf8f4;
      --lc-border: #e0d8cc;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Georgia', serif; background: var(--lc-light); color: var(--lc-black); }
    
    /* NAV */
    nav {
      background: var(--lc-black);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2.5rem;
      height: 60px;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .nav-logo {
      color: #fff;
      font-size: 18px;
      letter-spacing: 5px;
      font-family: 'Georgia', serif;
      font-weight: 400;
      text-decoration: none;
    }
    .nav-links {
      display: flex;
      gap: 2.5rem;
    }
    .nav-links a {
      color: rgba(255,255,255,0.65);
      font-size: 10px;
      letter-spacing: 2px;
      text-transform: uppercase;
      text-decoration: none;
      font-family: 'Arial', sans-serif;
      transition: color 0.2s;
    }
    .nav-links a:hover, .nav-links a.active { color: #fff; }
    .nav-right { display: flex; gap: 1.4rem; align-items: center; }
    .nav-right a { color: rgba(255,255,255,0.65); font-size: 11px; letter-spacing: 1px; text-decoration: none; font-family: 'Arial', sans-serif; transition: color 0.2s; }
    .nav-right a:hover { color: var(--lc-gold-light); }
    .nav-icon { font-size: 20px; color: rgba(255,255,255,0.65); cursor: pointer; transition: color 0.2s; }
    .nav-icon:hover { color: #fff; }

    /* BREADCRUMB */
    .breadcrumb {
      padding: 14px 2.5rem;
      font-size: 11px;
      color: var(--lc-gray);
      letter-spacing: 1px;
      font-family: 'Arial', sans-serif;
      border-bottom: 0.5px solid var(--lc-border);
      background: var(--lc-light);
    }
    .breadcrumb a { color: var(--lc-gray); text-decoration: none; }
    .breadcrumb a:hover { color: var(--lc-black); }
    .breadcrumb span { color: var(--lc-black); }

    /* FOOTER */
    footer {
      background: var(--lc-black);
      color: rgba(255,255,255,0.5);
      padding: 2rem 2.5rem;
      font-size: 11px;
      letter-spacing: 1px;
      font-family: 'Arial', sans-serif;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 4rem;
    }
    footer span { color: rgba(255,255,255,0.3); }

    /* TOAST */
    .toast {
      position: fixed;
      bottom: 28px;
      right: 28px;
      background: var(--lc-black);
      color: #fff;
      padding: 14px 1.8rem;
      font-size: 12px;
      font-family: 'Arial', sans-serif;
      letter-spacing: 1px;
      opacity: 0;
      transition: opacity 0.3s;
      pointer-events: none;
      z-index: 999;
      border-left: 3px solid var(--lc-gold);
    }
    .toast.show { opacity: 1; }

    /* SIGNAL BADGE */
    .signal-badge {
      background: var(--lc-gold);
      color: #fff;
      font-size: 10px;
      letter-spacing: 1px;
      padding: 5px 12px;
      font-family: 'Arial', sans-serif;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .signal-dot { width: 6px; height: 6px; border-radius: 50%; background: #fff; animation: pulse 1s infinite; }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }

    /* BTN */
    .btn-primary {
      background: var(--lc-black);
      color: #fff;
      padding: 13px 2.2rem;
      font-size: 10px;
      letter-spacing: 3px;
      text-transform: uppercase;
      border: none;
      cursor: pointer;
      font-family: 'Arial', sans-serif;
      text-decoration: none;
      display: inline-block;
      transition: background 0.2s;
    }
    .btn-primary:hover { background: #333; }
    .btn-outline {
      background: transparent;
      color: var(--lc-black);
      padding: 13px 2.2rem;
      font-size: 10px;
      letter-spacing: 3px;
      text-transform: uppercase;
      border: 0.5px solid var(--lc-black);
      cursor: pointer;
      font-family: 'Arial', sans-serif;
      text-decoration: none;
      display: inline-block;
      transition: background 0.2s;
    }
    .btn-outline:hover { background: var(--lc-cream); }
  `;
  document.head.appendChild(style);

  // Toast helper
  window.showToast = function(msg) {
    let t = document.getElementById('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2800);
  };

  // Track current page for nav active state
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
});
