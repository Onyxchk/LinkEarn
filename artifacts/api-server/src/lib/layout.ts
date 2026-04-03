export const baseStyles = `
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,300;0,14..32,400;0,14..32,500;0,14..32,600;0,14..32,700;0,14..32,800;0,14..32,900&display=swap" rel="stylesheet">
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg:            #08080e;
    --surface:       #0f0f18;
    --surface2:      #14141f;
    --surface3:      #1a1a28;
    --border:        rgba(255,255,255,0.06);
    --border-hover:  rgba(255,255,255,0.12);
    --border-accent: rgba(124,106,247,0.3);
    --text:          #eeeef5;
    --text-muted:    #7474a0;
    --text-dim:      #3f3f5c;
    --accent:        #7c6af7;
    --accent-hover:  #9585ff;
    --accent-glow:   rgba(124,106,247,0.25);
    --accent-dim:    rgba(124,106,247,0.10);
    --green:         #22c55e;
    --green-dim:     rgba(34,197,94,0.10);
    --green-glow:    rgba(34,197,94,0.20);
    --amber:         #f59e0b;
    --amber-dim:     rgba(245,158,11,0.10);
    --red:           #f43f5e;
    --red-dim:       rgba(244,63,94,0.10);
    --shadow-sm:     0 1px 3px rgba(0,0,0,0.6);
    --shadow:        0 4px 16px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.03) inset;
    --shadow-lg:     0 16px 48px rgba(0,0,0,0.6);
    --radius:        14px;
    --radius-sm:     9px;
    --radius-lg:     20px;
    --radius-xl:     28px;
    --sidebar-w:     230px;
  }

  body {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  a { color: inherit; text-decoration: none; }
  input, button, select, textarea { font-family: inherit; }

  /* ─── NOISE TEXTURE ─── */
  body::after {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 9999;
    opacity: 0.5;
  }

  /* ─── AUTH ─── */
  .auth-wrap {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
    background: var(--bg);
    background-image:
      radial-gradient(ellipse 800px 600px at 20% 60%, rgba(124,106,247,0.07) 0%, transparent 70%),
      radial-gradient(ellipse 600px 400px at 80% 20%, rgba(34,197,94,0.04) 0%, transparent 60%);
  }
  .auth-card {
    width: 100%;
    max-width: 440px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-xl);
    padding: 44px;
    box-shadow: var(--shadow-lg), 0 0 0 1px rgba(255,255,255,0.02) inset;
    position: relative;
    overflow: hidden;
  }
  .auth-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(124,106,247,0.4), transparent);
  }
  .auth-logo {
    font-size: 24px;
    font-weight: 900;
    letter-spacing: -0.8px;
    color: var(--text);
    margin-bottom: 6px;
  }
  .auth-logo span { color: var(--accent); }
  .auth-sub { font-size: 14px; color: var(--text-muted); margin-bottom: 36px; line-height: 1.5; }

  /* ─── FORM ELEMENTS ─── */
  .field { margin-bottom: 16px; }
  .field label {
    display: block;
    font-size: 11.5px;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.7px;
    margin-bottom: 8px;
  }
  .field input {
    width: 100%;
    padding: 12px 16px;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    color: var(--text);
    font-size: 14px;
    transition: border-color 0.18s, box-shadow 0.18s;
    outline: none;
  }
  .field input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-dim), 0 0 16px var(--accent-dim);
  }
  .field input::placeholder { color: var(--text-dim); }
  .field select {
    width: 100%;
    padding: 12px 16px;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    color: var(--text);
    font-size: 14px;
    outline: none;
    transition: border-color 0.18s;
  }
  .field select:focus { border-color: var(--accent); }

  /* ─── BUTTONS ─── */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 11px 22px;
    border-radius: var(--radius-sm);
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: all 0.18s;
    text-decoration: none;
    position: relative;
    overflow: hidden;
  }
  .btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0);
    transition: background 0.18s;
  }
  .btn:hover::after { background: rgba(255,255,255,0.04); }

  .btn-primary {
    background: var(--accent);
    background-image: linear-gradient(135deg, var(--accent) 0%, #6a58e8 100%);
    color: #fff;
    width: 100%;
    margin-top: 8px;
    box-shadow: 0 4px 20px rgba(124,106,247,0.3);
  }
  .btn-primary:hover {
    background-image: linear-gradient(135deg, var(--accent-hover) 0%, #7a68f8 100%);
    transform: translateY(-1px);
    box-shadow: 0 6px 28px rgba(124,106,247,0.45);
  }
  .btn-primary:active { transform: translateY(0); box-shadow: 0 2px 12px rgba(124,106,247,0.3); }

  .btn-ghost {
    background: var(--surface2);
    color: var(--text-muted);
    border: 1px solid var(--border);
  }
  .btn-ghost:hover { background: var(--surface3); color: var(--text); border-color: var(--border-hover); }
  .btn-sm { padding: 7px 14px; font-size: 12px; }
  .btn-xs { padding: 4px 10px; font-size: 11px; }
  .btn-danger { background: var(--red-dim); color: var(--red); border: 1px solid rgba(244,63,94,0.18); }
  .btn-danger:hover { background: var(--red); color: #fff; box-shadow: 0 4px 16px rgba(244,63,94,0.3); }
  .btn-success { background: var(--green-dim); color: var(--green); border: 1px solid rgba(34,197,94,0.18); }
  .btn-success:hover { background: var(--green); color: #fff; box-shadow: 0 4px 16px rgba(34,197,94,0.3); }
  .btn-icon { width: 32px; height: 32px; padding: 0; border-radius: 8px; background: var(--surface2); border: 1px solid var(--border); color: var(--text-muted); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s; }
  .btn-icon:hover { background: var(--surface3); color: var(--text); border-color: var(--border-hover); }

  .auth-link { font-size: 13px; color: var(--text-muted); text-align: center; margin-top: 28px; }
  .auth-link a { color: var(--accent); font-weight: 600; transition: color 0.15s; }
  .auth-link a:hover { color: var(--accent-hover); }

  /* ─── APP LAYOUT ─── */
  .app { display: flex; min-height: 100vh; }
  .sidebar {
    width: var(--sidebar-w);
    min-height: 100vh;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0; left: 0;
    z-index: 50;
  }
  .sidebar::after {
    content: '';
    position: absolute;
    top: 0; right: 0; bottom: 0;
    width: 1px;
    background: linear-gradient(180deg, transparent, rgba(124,106,247,0.15) 50%, transparent);
  }

  /* Sidebar header */
  .sidebar-header {
    padding: 22px 18px 20px;
    border-bottom: 1px solid var(--border);
  }
  .sidebar-logo {
    font-size: 19px;
    font-weight: 900;
    letter-spacing: -0.6px;
    color: var(--text);
  }
  .sidebar-logo span { color: var(--accent); }
  .sidebar-tagline { font-size: 10.5px; color: var(--text-dim); margin-top: 2px; letter-spacing: 0.3px; }

  /* Sidebar nav */
  .sidebar-nav { padding: 14px 10px; flex: 1; overflow-y: auto; }
  .nav-section-label {
    font-size: 9.5px;
    font-weight: 700;
    color: var(--text-dim);
    text-transform: uppercase;
    letter-spacing: 1.2px;
    padding: 10px 10px 6px;
  }
  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-muted);
    cursor: pointer;
    transition: all 0.15s;
    margin-bottom: 2px;
    text-decoration: none;
    position: relative;
  }
  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active {
    background: var(--accent-dim);
    color: var(--accent);
    font-weight: 600;
  }
  .nav-item.active::before {
    content: '';
    position: absolute;
    left: 0; top: 25%; bottom: 25%;
    width: 3px;
    background: var(--accent);
    border-radius: 0 2px 2px 0;
  }
  .nav-item svg { width: 16px; height: 16px; flex-shrink: 0; opacity: 0.8; }
  .nav-item.active svg { opacity: 1; }

  /* Sidebar footer */
  .sidebar-footer { padding: 14px 10px 18px; border-top: 1px solid var(--border); }
  .balance-card {
    background: linear-gradient(135deg, rgba(34,197,94,0.12) 0%, rgba(34,197,94,0.06) 100%);
    border: 1px solid rgba(34,197,94,0.18);
    border-radius: 12px;
    padding: 14px 16px;
    margin-bottom: 8px;
    position: relative;
    overflow: hidden;
  }
  .balance-card::before {
    content: '';
    position: absolute;
    top: -20px; right: -20px;
    width: 80px; height: 80px;
    background: radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%);
    pointer-events: none;
  }
  .balance-label { font-size: 9.5px; font-weight: 700; color: var(--green); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 4px; }
  .balance-amount { font-size: 26px; font-weight: 900; color: var(--text); letter-spacing: -1.5px; line-height: 1; }
  .balance-amount span { font-size: 14px; font-weight: 600; color: var(--green); margin-right: 2px; }

  /* Main */
  .main { margin-left: var(--sidebar-w); flex: 1; padding: 36px 40px; min-width: 0; }
  .page-header { margin-bottom: 32px; }
  .page-title {
    font-size: 26px;
    font-weight: 800;
    color: var(--text);
    letter-spacing: -0.8px;
    line-height: 1.2;
    margin-bottom: 5px;
  }
  .page-sub { font-size: 13.5px; color: var(--text-muted); }

  /* ─── CARDS ─── */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 24px;
    transition: border-color 0.2s;
  }
  .card:hover { border-color: var(--border-hover); }
  .card-title {
    font-size: 13.5px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .card-title svg { width: 15px; height: 15px; color: var(--accent); }

  /* ─── STAT CARDS ─── */
  .stat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    gap: 14px;
    margin-bottom: 28px;
  }
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 22px 20px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s, transform 0.2s;
  }
  .stat-card:hover { border-color: var(--border-hover); transform: translateY(-1px); }
  .stat-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--stat-color, var(--border)), transparent);
    opacity: 0.6;
  }
  .stat-icon {
    width: 36px; height: 36px;
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 14px;
    font-size: 16px;
  }
  .stat-label { font-size: 10.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.7px; margin-bottom: 6px; }
  .stat-value { font-size: 30px; font-weight: 900; color: var(--text); letter-spacing: -1.5px; line-height: 1; }
  .stat-value.green { color: var(--green); }
  .stat-value.accent { color: var(--accent); }
  .stat-value.amber { color: var(--amber); }
  .stat-hint { font-size: 11px; color: var(--text-dim); margin-top: 6px; }

  /* ─── TABLE ─── */
  .table-wrap { overflow-x: auto; border-radius: var(--radius-sm); }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  thead tr { border-bottom: 1px solid var(--border); }
  th {
    padding: 10px 16px;
    text-align: left;
    font-size: 10.5px;
    font-weight: 700;
    color: var(--text-dim);
    text-transform: uppercase;
    letter-spacing: 0.8px;
    background: var(--surface2);
  }
  td {
    padding: 14px 16px;
    color: var(--text);
    border-bottom: 1px solid rgba(255,255,255,0.035);
    vertical-align: middle;
  }
  tr:last-child td { border-bottom: none; }
  tbody tr:hover td { background: rgba(255,255,255,0.015); }

  /* ─── BADGES ─── */
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 10px;
    border-radius: 100px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.2px;
  }
  .badge::before { content: ''; width: 5px; height: 5px; border-radius: 50%; display: block; }
  .badge-green { background: var(--green-dim); color: var(--green); border: 1px solid rgba(34,197,94,0.15); }
  .badge-green::before { background: var(--green); }
  .badge-amber { background: var(--amber-dim); color: var(--amber); border: 1px solid rgba(245,158,11,0.15); }
  .badge-amber::before { background: var(--amber); }
  .badge-red { background: var(--red-dim); color: var(--red); border: 1px solid rgba(244,63,94,0.15); }
  .badge-red::before { background: var(--red); }
  .badge-accent { background: var(--accent-dim); color: var(--accent); border: 1px solid rgba(124,106,247,0.15); }
  .badge-accent::before { background: var(--accent); }

  /* ─── GENERATE LINK ─── */
  .gen-area { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
  .gen-result {
    display: flex;
    gap: 0;
    align-items: center;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    overflow: hidden;
    margin-top: 14px;
    display: none;
  }
  .gen-result input {
    background: none;
    border: none;
    outline: none;
    color: var(--accent);
    font-family: 'SF Mono', 'Fira Code', monospace;
    font-size: 13px;
    flex: 1;
    min-width: 0;
    padding: 11px 16px;
  }
  .gen-result .copy-btn {
    padding: 0 16px;
    height: 100%;
    background: var(--accent-dim);
    color: var(--accent);
    border: none;
    border-left: 1px solid var(--border);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s;
    font-family: inherit;
    white-space: nowrap;
  }
  .gen-result .copy-btn:hover { background: var(--accent); color: #fff; }

  .error-msg {
    font-size: 13px;
    color: var(--red);
    margin-top: 10px;
    display: none;
    padding: 11px 16px;
    background: var(--red-dim);
    border-radius: var(--radius-sm);
    border: 1px solid rgba(244,63,94,0.2);
  }
  .success-result { margin-top: 14px; display: none; }

  /* ─── EMPTY STATE ─── */
  .empty {
    text-align: center;
    padding: 60px 24px;
    color: var(--text-dim);
  }
  .empty-icon { font-size: 36px; margin-bottom: 14px; display: block; filter: grayscale(0.3); }
  .empty p { font-size: 13px; margin-top: 6px; color: var(--text-muted); }

  /* ─── SCROLLBAR ─── */
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--border-hover); }

  /* ─── INLINE FORM ─── */
  .inline-form { display: flex; gap: 6px; align-items: center; }
  .inline-form input {
    padding: 7px 10px;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 7px;
    color: var(--text);
    font-size: 12px;
    width: 90px;
    outline: none;
    transition: border-color 0.15s;
  }
  .inline-form input:focus { border-color: var(--accent); }
  .inline-form select {
    padding: 7px 8px;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 7px;
    color: var(--text);
    font-size: 12px;
    outline: none;
  }

  /* ─── SUCCESS PAGE ─── */
  .success-wrap {
    min-height: 100vh;
    display: grid;
    place-items: center;
    background: var(--bg);
    background-image: radial-gradient(ellipse 600px 400px at 50% 40%, rgba(34,197,94,0.08) 0%, transparent 70%);
  }
  .success-card {
    text-align: center;
    padding: 60px 52px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-xl);
    max-width: 420px;
    width: 100%;
    margin: 24px;
    box-shadow: var(--shadow-lg);
  }
  .success-icon {
    width: 76px; height: 76px;
    background: var(--green-dim);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 24px;
    border: 1px solid rgba(34,197,94,0.25);
    box-shadow: 0 0 32px rgba(34,197,94,0.15);
  }
  .success-icon svg { width: 32px; height: 32px; color: var(--green); }
  .success-amount { font-size: 52px; font-weight: 900; color: var(--green); letter-spacing: -2.5px; margin: 10px 0 6px; }
  .success-label { font-size: 13px; color: var(--text-muted); }

  /* ─── ADMIN NAV ─── */
  .admin-topbar {
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    padding: 0 36px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 58px;
    position: sticky;
    top: 0;
    z-index: 50;
  }
  .admin-topbar-brand {
    font-size: 16px;
    font-weight: 900;
    letter-spacing: -0.5px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .admin-topbar-brand span { color: var(--accent); }
  .admin-badge-pill {
    font-size: 10px;
    font-weight: 700;
    background: var(--accent-dim);
    color: var(--accent);
    border: 1px solid rgba(124,106,247,0.2);
    padding: 2px 8px;
    border-radius: 100px;
    letter-spacing: 0.3px;
  }
  .admin-nav {
    display: flex;
    gap: 2px;
    margin-bottom: 32px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 4px;
    width: fit-content;
  }
  .admin-nav a {
    padding: 7px 18px;
    border-radius: 7px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-muted);
    transition: all 0.15s;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .admin-nav a:hover { color: var(--text); background: var(--surface2); }
  .admin-nav a.active { background: var(--accent-dim); color: var(--accent); font-weight: 600; }

  /* ─── UTILITY ─── */
  .mono { font-family: 'SF Mono', 'Fira Code', 'Cascadia Code', monospace; font-size: 12px; }
  .text-muted { color: var(--text-muted) !important; }
  .text-green { color: var(--green) !important; }
  .text-red { color: var(--red) !important; }
  .text-accent { color: var(--accent) !important; }
  .text-amber { color: var(--amber) !important; }
  .fw-bold { font-weight: 700; }
  .fw-900 { font-weight: 900; }
  .flex { display: flex; }
  .items-center { align-items: center; }
  .gap-6 { gap: 6px; }
  .gap-8 { gap: 8px; }
  .gap-12 { gap: 12px; }
  .mt-4 { margin-top: 4px; }
  .mt-8 { margin-top: 8px; }
  .mt-16 { margin-top: 16px; }
  .mt-20 { margin-top: 20px; }
  .mb-16 { margin-bottom: 16px; }
  .divider { height: 1px; background: var(--border); margin: 24px 0; }

  /* ─── TOAST ─── */
  #toast {
    position: fixed;
    bottom: 28px;
    right: 28px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 14px 20px;
    font-size: 13px;
    font-weight: 500;
    z-index: 9998;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: var(--shadow-lg);
    transform: translateY(80px);
    opacity: 0;
    transition: all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
    pointer-events: none;
    max-width: 320px;
  }
  #toast.show { transform: translateY(0); opacity: 1; }
  #toast.success { border-color: rgba(34,197,94,0.25); color: var(--green); }
  #toast.error { border-color: rgba(244,63,94,0.25); color: var(--red); }

  /* ─── ANIMATIONS ─── */
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes fade-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
  @keyframes pulse-soft { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
  .animate-in { animation: fade-in 0.35s ease both; }
  .spin { animation: spin 0.8s linear infinite; }

  @media (max-width: 900px) {
    .sidebar { display: none; }
    .main { margin-left: 0; padding: 20px; }
    .stat-grid { grid-template-columns: 1fr 1fr; }
  }
</style>
`;

function toastScript() {
  return `
<div id="toast"></div>
<script>
function showToast(msg, type='success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'show ' + type;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { t.className = t.className.replace('show','').trim(); }, 3000);
}
</script>`;
}

export function sidebarLayout(opts: {
  title: string;
  subtitle: string;
  balance: string;
  username: string;
  activePage: string;
  content: string;
}) {
  const initials = opts.username.slice(0, 2).toUpperCase();

  const navItems = [
    {
      href: "/dashboard", label: "Dashboard", page: "dashboard",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
    },
    {
      href: "/withdrawal", label: "Withdraw", page: "withdrawal",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    },
    {
      href: "/profile", label: "Profile", page: "profile",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    },
  ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
<title>${opts.title} — EarnLinks</title>
${baseStyles}
</head>
<body>
<div class="app">
  <aside class="sidebar">
    <div class="sidebar-header">
      <div class="sidebar-logo">Earn<span>Links</span></div>
      <div class="sidebar-tagline">Link shortener earnings platform</div>
    </div>

    <nav class="sidebar-nav">
      <div class="nav-section-label">Navigation</div>
      ${navItems.map(n => `<a href="${n.href}" class="nav-item ${opts.activePage === n.page ? 'active' : ''}">${n.icon}${n.label}</a>`).join('')}
    </nav>

    <div class="sidebar-footer">
      <div class="balance-card">
        <div class="balance-label">💰 Your Balance</div>
        <div class="balance-amount"><span>₹</span>${opts.balance}</div>
      </div>

      <div style="display:flex;align-items:center;gap:10px;padding:10px 6px 4px;">
        <div style="width:32px;height:32px;border-radius:50%;background:var(--accent-dim);border:1px solid var(--border-accent);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:var(--accent);flex-shrink:0;">${initials}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:12px;font-weight:600;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${opts.username}</div>
          <div style="font-size:10px;color:var(--text-dim);">Member</div>
        </div>
        <a href="/logout" class="btn-icon" title="Sign out">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        </a>
      </div>
    </div>
  </aside>

  <main class="main animate-in">
    <div class="page-header">
      <div class="page-title">${opts.title}</div>
      <div class="page-sub">${opts.subtitle}</div>
    </div>
    ${opts.content}
  </main>
</div>
${toastScript()}
</body>
</html>`;
}

export function adminLayout(opts: {
  title: string;
  subtitle: string;
  activePage: string;
  content: string;
}) {
  const navItems = [
    { href: "/admin", label: "Overview", page: "overview", icon: "⚡" },
    { href: "/admin/users", label: "Users", page: "users", icon: "👥" },
    { href: "/admin/withdrawals", label: "Withdrawals", page: "withdrawals", icon: "💸" },
    { href: "/admin/settings", label: "Settings", page: "settings", icon: "⚙️" },
  ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
<title>${opts.title} — EarnLinks Admin</title>
${baseStyles}
</head>
<body style="background:var(--bg);">
<div class="admin-topbar">
  <div class="admin-topbar-brand">
    Earn<span>Links</span>
    <span class="admin-badge-pill">Admin Panel</span>
  </div>
  <a href="/logout" style="font-size:13px;color:var(--text-muted);display:flex;align-items:center;gap:6px;transition:color 0.15s;" onmouseover="this.style.color='var(--text)'" onmouseout="this.style.color='var(--text-muted)'">
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
    Sign out
  </a>
</div>
<div style="padding:36px 40px;" class="animate-in">
  <div class="page-header">
    <div class="page-title">${opts.title}</div>
    <div class="page-sub">${opts.subtitle}</div>
  </div>
  <div class="admin-nav">
    ${navItems.map(n => `<a href="${n.href}" class="${opts.activePage === n.page ? 'active' : ''}">${n.icon} ${n.label}</a>`).join('')}
  </div>
  ${opts.content}
</div>
${toastScript()}
</body>
</html>`;
}
