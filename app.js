
    const PRIMARY_KEY = 'mis_finanzas_v11_data';
    const MIRROR_KEY = 'mis_finanzas_v11_backup_mirror';
    const LEGACY_KEYS = [
      'mis_finanzas_v10_data',
      'mis_finanzas_clean_v1',
      'mis_finanzas_v9_data',
      'mis_finanzas_v8_data',
      'mis_finanzas_v7_data',
      'mis_finanzas_v6_data'
    ];

    /* Swatches como en Calendario (mismos nombres/colores) + las claves que
       Finanzas ya guardaba (pink/emerald/red/orange/yellow/purple/blue) con
       su hex intacto, para respetar el acento ya elegido en el dispositivo.
       soft/border/contrast y el color pareja (--accent-2, tono +38° como el
       --primary-2 de Calendario) se calculan del hex en resolveAccent(). */
    const ACCENT_THEMES = {
      emerald:  { label: 'Verde',          hex: '#10b981' },
      menta:    { label: 'Menta',          hex: '#059669' },
      teal:     { label: 'Verde Esmeralda', hex: '#0f766e' },
      lima:     { label: 'Lima',           hex: '#65a30d' },
      yellow:   { label: 'Amarillo',       hex: '#eab308' },
      gold:     { label: 'Amarillo Solar', hex: '#d97706' },
      durazno:  { label: 'Durazno',        hex: '#f59e0b' },
      orange:   { label: 'Naranja',        hex: '#f97316' },
      coral:    { label: 'Coral',          hex: '#fb7185' },
      red:      { label: 'Rojo',           hex: '#ef4444' },
      rose:     { label: 'Carmesí',        hex: '#be123c' },
      pink:     { label: 'Rosa',           hex: '#ec4899' },
      fucsia:   { label: 'Fucsia',         hex: '#c026d3' },
      purple:   { label: 'Morado',         hex: '#8b5cf6' },
      uacj:     { label: 'Morado UACJ',    hex: '#6b21a8' },
      lavanda:  { label: 'Lavanda',        hex: '#7c3aed' },
      indigo:   { label: 'Índigo',         hex: '#4f46e5' },
      blue:     { label: 'Azul',           hex: '#3b82f6' },
      ocean:    { label: 'Azul Océano',    hex: '#1d4ed8' },
      cielo:    { label: 'Cielo',          hex: '#0284c7' }
    };

    const DEFAULT_CATEGORIES = [
      { id: 'cat-mandado', name: 'Mandado y Súper', color: '#10b981', keywords: ['mandado', 'super', 'súper', 'despensa', 'walmart', 'soriana', 'heb', 'chedraui', 'aurrera', 'costco', 'frutas', 'verduras', 'carne', 'pollo', 'leche', 'huevo', 'pan', 'tortillas', 'abarrotes', 'shampoo', 'jabon', 'papel'] },
      { id: 'cat-comida', name: 'Comida y Bebidas', color: '#f97316', keywords: ['comida', 'tacos', 'hamburguesa', 'pizza', 'sushi', 'alitas', 'cafe', 'café', 'starbucks', 'desayuno', 'cena', 'lonche', 'restaurante', 'oxxo', 'refresco', 'botana', 'nieve', 'postre'] },
      { id: 'cat-transporte', name: 'Transporte y Gasolina', color: '#3b82f6', keywords: ['gasolina', 'gas', 'uber', 'didi', 'indriver', 'taxi', 'camion', 'ruta', 'metro', 'pasaje', 'estacionamiento', 'caseta', 'lavado', 'taller', 'transporte'] },
      { id: 'cat-servicios', name: 'Servicios y Hogar', color: '#eab308', keywords: ['luz', 'agua', 'cfe', 'recibo', 'internet', 'telmex', 'totalplay', 'izzi', 'telefono', 'telcel', 'recarga', 'saldo', 'renta', 'predial', 'gas natural', 'hogar'] },
      { id: 'cat-regalos', name: 'Regalos y Detalles', color: '#ec4899', keywords: ['regalo', 'regalos', 'detalle', 'flores', 'cumpleanos', 'cumpleaños', 'aniversario', 'sorpresa', 'peluche', 'chocolates'] },
      { id: 'cat-entretenimiento', name: 'Entretenimiento y Salidas', color: '#8b5cf6', keywords: ['cine', 'boletos', 'salida', 'salidas', 'bar', 'cerveza', 'concierto', 'juego', 'videojuego', 'parque', 'boliche'] },
      { id: 'cat-salud', name: 'Salud y Farmacia', color: '#ef4444', keywords: ['farmacia', 'medicina', 'medicamento', 'doctor', 'consulta', 'dentista', 'hospital', 'analisis', 'vitaminas', 'salud'] },
      { id: 'cat-ropa', name: 'Ropa y Personal', color: '#06b6d4', keywords: ['ropa', 'playera', 'pantalon', 'tenis', 'zapatos', 'corte', 'barberia', 'peluqueria', 'uñas', 'maquillaje', 'perfume', 'crema'] },
      { id: 'cat-educacion', name: 'Educación y Trabajo', color: '#6366f1', keywords: ['escuela', 'colegiatura', 'libro', 'libros', 'cuaderno', 'papeleria', 'copias', 'curso', 'trabajo', 'oficina'] },
      { id: 'cat-suscripciones', name: 'Suscripciones y Apps', color: '#14b8a6', keywords: ['netflix', 'spotify', 'youtube', 'disney', 'hbo', 'max', 'prime', 'amazon', 'icloud', 'google', 'suscripcion', 'app'] },
      { id: 'cat-transferencias', name: 'Transferencias', color: '#0ea5e9', keywords: ['transferencia', 'transferencias', 'le pase', 'le pasé', 'pase dinero', 'le di dinero', 'le mande', 'le mandé'] },
      { id: 'cat-general', name: 'Gastos Generales', color: '#71717a', keywords: ['general', 'varios', 'otro', 'comision'] }
    ];

    let state = {
      banks: [],
      categories: [],
      apartados: [],
      transactions: [],
      pantry: [],
      aiLearnedRules: {},
      theme: { mode: 'dark', accent: 'emerald', customHue: 160 },
      profile: { name: '', prompted: false, promptedAt: 0, skippedAt: 0 },
      preferences: {
        activeTab: 'resumen',
        datePreset: 'all',
        exactDate: '',
        typeFilter: 'all',
        mandadoSubtab: 'all',
        pantrySortAlpha: false
      }
    };

    let manualCategoryOverridden = false;
    let pendingImportPayload = null;
    let pendingCodePayload = null;

    // =========================================================
    // RESORTES (física real, sin librerías) — pulido 23 dic 2026
    // Un solo rAF compartido que duerme cuando no hay resortes
    // activos. Integración semi-implícita con subpasos (estable
    // aunque el frame venga largo). Solo transform/opacity en DOM.
    // zeta < 1 = rebote frágil y bonito; zeta >= 1 = asienta seco.
    // =========================================================
    const SpringKit = (() => {
      const active = new Set();
      let raf = 0, last = 0;
      const reduced = () => !!(window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      function frame(now) {
        const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000 || 0.016));
        last = now;
        const steps = Math.max(1, Math.ceil(dt / 0.008));
        const h = dt / steps;
        active.forEach(sp => {
          for (let i = 0; i < steps; i++) {
            const c = 2 * Math.sqrt(sp.k) * sp.zeta;
            sp.v += (sp.k * (sp.target - sp.x) - c * sp.v) * h;
            sp.x += sp.v * h;
          }
          const eps = sp.eps || 0.001;
          if (Math.abs(sp.target - sp.x) < eps && Math.abs(sp.v) < eps * 14) {
            sp.x = sp.target; sp.v = 0;
            active.delete(sp);
            if (sp.onUpdate) sp.onUpdate(sp.x, sp.v);
            if (sp.onRest) sp.onRest();
          } else if (sp.onUpdate) sp.onUpdate(sp.x, sp.v);
        });
        if (active.size) raf = requestAnimationFrame(frame);
        else raf = 0; /* a dormir: cero costo en reposo */
      }
      function wake() {
        if (raf) return;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
      function create(opts) {
        const sp = {
          x: opts.from ?? 0, v: opts.velocity || 0,
          target: opts.to ?? opts.from ?? 0,
          k: opts.k || 240, zeta: opts.zeta ?? 0.72,
          eps: opts.eps, onUpdate: opts.onUpdate, onRest: opts.onRest,
          setTarget(to, k, zeta) {
            sp.target = to;
            if (k) sp.k = k;
            if (zeta !== undefined) sp.zeta = zeta;
            if (reduced()) { sp.jump(to); if (sp.onRest) sp.onRest(); return; }
            active.add(sp); wake();
          },
          jump(x) { sp.x = sp.target = x; sp.v = 0; active.delete(sp); if (sp.onUpdate) sp.onUpdate(x, 0); },
          stop() { active.delete(sp); }
        };
        return sp;
      }
      /* Respuesta de un resorte amortiguado (zeta .85) normalizada a
         t 0..1: para conteos que asientan sin pasarse del monto. */
      function ease(t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        const z = 0.85, w = 5.6, wd = w * Math.sqrt(1 - z * z);
        const y = 1 - Math.exp(-z * w * t) *
          (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t));
        return Math.min(1, y / 1.0058);
      }
      return { create, ease, reduced };
    })();

    /* --- Botones: escala con resorte desde el pointerdown --- */
    const pressSprings = new WeakMap();
    function pressTargetEl(e) {
      const el = e.target && e.target.closest
        ? e.target.closest('button, .btn-label, .radio-pill') : null;
      if (!el || el.disabled) return null;
      if (el.closest('.bottom-nav, .dw-wheel, .pantry-ghost')) return null;
      if (el.classList.contains('is-saving') || el.dataset.saveInFlight === '1') return null;
      return el;
    }
    function pressSpringFor(el) {
      let sp = pressSprings.get(el);
      if (!sp) {
        sp = SpringKit.create({
          from: 1, to: 1, k: 300, zeta: 0.62, eps: 0.0008,
          onUpdate: x => { el.style.transform = `scale(${x.toFixed(4)})`; },
          onRest: () => {
            if (sp.target === 1 && !el.dataset.pressHeld) {
              el.classList.remove('spring-pressing');
              el.style.transform = '';
            }
          }
        });
        pressSprings.set(el, sp);
      }
      return sp;
    }
    function pressDown(el, clientX) {
      if (SpringKit.reduced()) return;
      const sp = pressSpringFor(el);
      el.dataset.pressHeld = '1';
      el.classList.add('spring-pressing');
      /* Botones grandes se hunden menos que los chicos */
      const w = el.offsetWidth || 80;
      const depth = w > 220 ? 0.972 : w > 110 ? 0.955 : 0.935;
      sp.setTarget(depth, 460, 0.86); /* respuesta inmediata, casi sin rebote al hundir */
      /* Brillo que barre desde donde tocó el dedo (una sola vez) */
      if (clientX !== undefined && el.matches('.btn-accent, .btn-soft-accent, .btn-soft-blue, .btn-surface, .btn-danger-soft, .fab-expense, .btn-label, .filter-pill, .account-chip, .radio-pill, .qty-step-btn, .btn-icon, .swatch-btn')) {
        const r = el.getBoundingClientRect();
        if (r.width) el.style.setProperty('--shine-x', (((clientX - r.left) / r.width) * 100).toFixed(1) + '%');
        el.classList.remove('spring-shine');
        void el.offsetWidth;
        el.classList.add('spring-shine');
        clearTimeout(el._shineTimer);
        el._shineTimer = setTimeout(() => el.classList.remove('spring-shine'), 560);
      }
    }
    function pressUp(el) {
      if (!el) return;
      delete el.dataset.pressHeld;
      const sp = pressSprings.get(el);
      if (sp) sp.setTarget(1, 265, 0.58); /* rebote frágil al soltar */
    }
    document.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const el = pressTargetEl(e);
      if (el) pressDown(el, e.clientX);
    }, { passive: true });
    ['pointerup', 'pointercancel'].forEach(type =>
      document.addEventListener(type, e => pressUp(pressTargetEl(e)), { passive: true }));
    document.addEventListener('pointerout', e => {
      const el = pressTargetEl(e);
      if (el && el.dataset.pressHeld && !el.contains(e.relatedTarget)) pressUp(el);
    }, { passive: true });
    document.addEventListener('keydown', e => {
      if (e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return;
      const el = pressTargetEl(e);
      if (el) pressDown(el);
    });
    document.addEventListener('keyup', e => {
      if (e.key === 'Enter' || e.key === ' ') pressUp(pressTargetEl(e));
    });

    /* --- Tarjeta flotante (modal): entra con resorte, no con easing --- */
    const modalSprings = new WeakMap();
    function animateModalPanelIn(panel) {
      if (!panel || SpringKit.reduced()) return;
      let sp = modalSprings.get(panel);
      if (!sp) {
        sp = SpringKit.create({
          from: 0, to: 1, k: 215, zeta: 0.74, eps: 0.0012,
          onUpdate: x => {
            panel.style.opacity = String(Math.max(0, Math.min(1, x * 1.6)));
            panel.style.transform =
              `translateY(${((1 - x) * 10).toFixed(2)}px) scale(${(0.955 + 0.045 * x).toFixed(4)})`;
          },
          onRest: () => { panel.style.opacity = ''; panel.style.transform = ''; }
        });
        modalSprings.set(panel, sp);
      }
      sp.jump(0);
      sp.setTarget(1, 215, 0.74);
    }


    // =========================================================
    // DATE & CLOCK HELPERS
    // =========================================================
    function getTodayISO() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function getYesterdayISO() {
      const d = new Date();
      d.setDate(d.getDate() - 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function getDaysAgoISO(days) {
      const d = new Date();
      d.setDate(d.getDate() - days);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function getMonthStartISO() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
    }

    function formatShortDate(iso) {
      if (!iso || !iso.includes('-')) return '--';
      const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
      const [y, m, d] = iso.split('-').map(Number);
      const today = getTodayISO();
      const yesterday = getYesterdayISO();
      if (iso === today) return `Hoy (${d} ${months[m - 1]})`;
      if (iso === yesterday) return `Ayer (${d} ${months[m - 1]})`;
      return `${String(d).padStart(2, '0')} ${months[m - 1]} ${y}`;
    }

    function updateLiveClock() {
      const now = new Date();
      const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
      const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
      const timeStr = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
      const clockEl = document.getElementById('header-clock');
      if (clockEl) {
        clockEl.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} · ${timeStr}`;
      }
      const todayShortEl = document.getElementById('today-short-date');
      if (todayShortEl) {
        todayShortEl.textContent = `${now.getDate()} ${months[now.getMonth()]}`;
      }
    }

    // =========================================================
    // STORAGE & INITIALIZATION
    // =========================================================
    function init() {
      requestPersistentStorage();
      loadState();
      applyTheme(false);
      renderAccentSwatches();
      updateLiveClock();
      setInterval(updateLiveClock, 30000);
      renderAll();
      toggleMovFilters(!!state.preferences.movFiltersOpen);
      switchTab(state.preferences.activeTab || 'resumen', false);
      setTimeout(maybeProfileNamePrompt, 500);
    }

    function requestPersistentStorage() {
      if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persist().catch(() => {});
      }
    }

    function getCleanInitialState() {
      return {
        banks: [{ id: 'bank-default', name: 'Tarjeta Principal', initialBalance: 0, color: '#3b82f6' }],
        categories: JSON.parse(JSON.stringify(DEFAULT_CATEGORIES)),
        apartados: [],
        recurring: [],
        savingsGoals: [],
        transactions: [],
        pantry: [],
        aiLearnedRules: {},
        theme: { mode: 'dark', accent: 'emerald', customHue: 160 },
        profile: { name: '', prompted: false, promptedAt: 0, skippedAt: 0 },
        preferences: {
          activeTab: 'resumen',
          datePreset: 'all',
          exactDate: '',
          typeFilter: 'all',
          mandadoSubtab: 'all',
          pantrySortAlpha: false,
          lastExpenseAccount: '',
          movFiltersOpen: false
        }
      };
    }


    function sanitizeStateData(candidate) {
      if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return null;
      const base = getCleanInitialState();
      const safeId = (v, prefix, i) => {
        const clean = String(v ?? '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 60);
        return clean || `${prefix}-${i + 1}`;
      };
      const objs = (arr) => Array.isArray(arr) ? arr.filter(x => x && typeof x === 'object' && !Array.isArray(x)) : [];
      const remap = (list, prefix) => {
        const map = {}; const seen = new Set();
        list.forEach((item, i) => {
          let id = safeId(item.id, prefix, i);
          while (seen.has(id)) id = id + '-' + (i + 1);
          seen.add(id); map[item.id] = id; item.id = id;
        });
        return map;
      };
      const banks = objs(candidate.banks).map(b => ({
        ...b,
        name: String(b.name || 'Cuenta'),
        initialBalance: Number(b.initialBalance) || 0,
        color: /^#[0-9a-fA-F]{3,8}$/.test(String(b.color || '')) ? b.color : '#10b981'
      }));
      const bankMap = remap(banks, 'bank');
      const categories = objs(candidate.categories).map(c => ({
        ...c, name: String(c.name || 'General'),
        color: /^#[0-9a-fA-F]{3,8}$/.test(String(c.color || '')) ? c.color : '#94a3b8'
      }));
      const catMap = remap(categories, 'cat');
      // Categoría Transferencias (24 dic 2026): los datos ya guardados y los
      // respaldos viejos no la traen; se agrega sin tocar las demás.
      if (categories.length && !categories.some(c => c.id === 'cat-transferencias')) {
        const transferCat = DEFAULT_CATEGORIES.find(c => c.id === 'cat-transferencias');
        const generalIdx = categories.findIndex(c => c.id === 'cat-general');
        if (generalIdx >= 0) categories.splice(generalIdx, 0, { ...transferCat });
        else categories.push({ ...transferCat });
      }
      const apartados = objs(candidate.apartados).map(a => ({ ...a, name: String(a.name || 'Apartado'), budget: Number(a.budget) || 0 }));
      const apMap = remap(apartados, 'ap');
      const transactions = objs(candidate.transactions).map(tx => ({
        ...tx,
        name: String(tx.name || 'Movimiento'),
        amount: Math.abs(Number(tx.amount) || 0),
        date: /^\d{4}-\d{2}-\d{2}$/.test(String(tx.date || '')) ? tx.date : getTodayISO(),
        bankId: bankMap[tx.bankId] || tx.bankId,
        fromBankId: bankMap[tx.fromBankId] || tx.fromBankId,
        toBankId: bankMap[tx.toBankId] || tx.toBankId,
        categoryId: catMap[tx.categoryId] || tx.categoryId,
        apartadoId: apMap[tx.apartadoId] || tx.apartadoId,
        person: typeof tx.person === 'string' ? tx.person.trim().slice(0, 60) : ''
      }));
      remap(transactions, 'tx');
      const pantry = objs(candidate.pantry).map(it => ({
        ...it, name: String(it.name || 'Producto'),
        qty: Math.max(0, Number(it.qty) || 0),
        unit: String(it.unit || ''),
        status: it.status === 'in_home' ? 'in_home' : 'to_buy'
      }));
      remap(pantry, 'pantry');
      const periodOk = (v) => /^\d{4}-\d{2}$/.test(String(v || '')) ? String(v) : '';
      const recurring = objs(candidate.recurring).map(r => ({
        ...r,
        name: String(r.name || 'Recurrente'),
        amount: Math.abs(Number(r.amount) || 0),
        day: Math.min(31, Math.max(1, Math.round(Number(r.day) || 1))),
        method: r.method === 'cash' ? 'cash' : 'card',
        bankId: bankMap[r.bankId] || r.bankId || null,
        categoryId: catMap[r.categoryId] || r.categoryId || null,
        lastPaidPeriod: periodOk(r.lastPaidPeriod),
        skippedPeriod: periodOk(r.skippedPeriod)
      }));
      remap(recurring, 'rec');
      const savingsGoals = objs(candidate.savingsGoals).map(g => ({
        ...g,
        name: String(g.name || 'Meta'),
        target: Math.abs(Number(g.target) || 0),
        saved: Math.max(0, Number(g.saved) || 0)
      }));
      remap(savingsGoals, 'goal');
      const rawProfile = candidate.profile && typeof candidate.profile === 'object' && !Array.isArray(candidate.profile) ? candidate.profile : {};
      const profile = {
        name: String(rawProfile.name || candidate.userName || candidate.preferences?.name || '').trim().slice(0, 40),
        prompted: !!rawProfile.prompted,
        promptedAt: Math.max(0, Number(rawProfile.promptedAt) || 0),
        skippedAt: Math.max(0, Number(rawProfile.skippedAt) || 0)
      };
      const prefs = { ...base.preferences, ...(candidate.preferences && typeof candidate.preferences === 'object' ? candidate.preferences : {}) };
      if (!['resumen', 'movimientos', 'gastos', 'mandado'].includes(prefs.activeTab)) prefs.activeTab = 'resumen';
      // Filtros siempre limpios al abrir: nada de pantallas vacías sin explicación
      prefs.datePreset = 'all'; prefs.exactDate = ''; prefs.typeFilter = 'all';
      return {
        ...base,
        banks: banks.length ? banks : base.banks,
        categories: categories.length ? categories : base.categories,
        apartados, recurring, savingsGoals, transactions, pantry,
        aiLearnedRules: candidate.aiLearnedRules && typeof candidate.aiLearnedRules === 'object' && !Array.isArray(candidate.aiLearnedRules) ? candidate.aiLearnedRules : {},
        theme: {
          mode: candidate.theme?.mode === 'light' ? 'light' : 'dark',
          accent: (ACCENT_THEMES[candidate.theme?.accent] || candidate.theme?.accent === 'custom') ? candidate.theme.accent : 'emerald',
          customHue: Number.isFinite(Number(candidate.theme?.customHue)) ? Math.min(360, Math.max(0, Number(candidate.theme.customHue))) : 160
        },
        profile,
        preferences: prefs
      };
    }

    function loadState() {
      const keys = [PRIMARY_KEY, MIRROR_KEY, ...LEGACY_KEYS];
      let sawCorrupt = false;
      for (const key of keys) {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        try {
          const parsed = JSON.parse(raw);
          const clean = sanitizeStateData(parsed.data ? parsed.data : parsed);
          if (clean) {
            state = clean;
            saveState();
            return;
          }
          sawCorrupt = true;
        } catch (e) {
          sawCorrupt = true;
          console.error('Datos corruptos en', key, e);
        }
      }
      state = getCleanInitialState();
      if (sawCorrupt) {
        // No pisar el espejo: guardar copia de lo corrupto y avisar
        try {
          const rawPrimary = localStorage.getItem(PRIMARY_KEY);
          if (rawPrimary) localStorage.setItem(PRIMARY_KEY + '_corrupt_backup', rawPrimary);
        } catch (e) {}
        setTimeout(() => showToast('Tus datos guardados estaban dañados; se guardó una copia de respaldo'), 600);
      }
      saveState();
    }

    function saveState() {
      try {
        const serialized = JSON.stringify(state);
        localStorage.setItem(PRIMARY_KEY, serialized);
        localStorage.setItem(MIRROR_KEY, serialized);
      } catch (e) {
        showToast('Error al guardar en memoria local');
      }
    }

    // =========================================================
    // THEME & ACCENT COLORS
    // =========================================================
    function hexToRgb(hex) {
      const h = String(hex || '').replace('#', '');
      const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
      return { r: parseInt(full.slice(0, 2), 16) || 0, g: parseInt(full.slice(2, 4), 16) || 0, b: parseInt(full.slice(4, 6), 16) || 0 };
    }
    function hslToHex(h, s, l) {
      h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
      const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
      const seg = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
      return '#' + seg.map(v => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('');
    }
    function hexToHsl(hex) {
      const { r, g, b } = hexToRgb(hex);
      const rn = r / 255, gn = g / 255, bn = b / 255;
      const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn), l = (max + min) / 2;
      if (max === min) return { h: 0, s: 0, l: l * 100 };
      const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      let h = max === rn ? ((gn - bn) / d + (gn < bn ? 6 : 0)) : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4;
      return { h: h * 60, s: s * 100, l: l * 100 };
    }
    /* Texto legible sobre el acento: negro o blanco, el de mayor contraste */
    function accentContrast(hex) {
      const { r, g, b } = hexToRgb(hex);
      const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      const lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
      return (lum + 0.05) / 0.05 >= 1.05 / (lum + 0.05) ? '#000000' : '#ffffff';
    }
    /* Acento vigente + su pareja (--accent-2 = tono +38°, como --primary-2
       en Calendario). Siempre hex: la burbuja de agua lee --accent y solo
       entiende hex/rgb, un hsl() la pintaría mal. */
    function resolveAccent() {
      const isLight = state.theme.mode === 'light';
      let hex, hex2;
      if (state.theme.accent === 'custom') {
        const hue = ((Number(state.theme.customHue) || 0) % 360 + 360) % 360;
        hex = hslToHex(hue, 78, isLight ? 46 : 70);
        hex2 = hslToHex(hue + 38, 85, isLight ? 56 : 76);
      } else {
        hex = (ACCENT_THEMES[state.theme.accent] || ACCENT_THEMES.emerald).hex;
        const hsl = hexToHsl(hex);
        /* Pareja análoga cercana, como los pares primary/primary-2 de
           Calendario (el +38° completo es solo para el tono libre). */
        const l2 = Math.min(70, Math.max(46, hsl.l + 10));
        hex2 = hslToHex(hsl.h + 18, Math.min(85, Math.max(55, hsl.s)), isLight ? Math.min(l2, 42) : l2);
      }
      const a = hexToRgb(hex), b = hexToRgb(hex2);
      return {
        hex, hex2, contrast: accentContrast(hex),
        soft: `rgba(${a.r}, ${a.g}, ${a.b}, 0.15)`, border: `rgba(${a.r}, ${a.g}, ${a.b}, 0.38)`,
        soft2: `rgba(${b.r}, ${b.g}, ${b.b}, 0.14)`, border2: `rgba(${b.r}, ${b.g}, ${b.b}, 0.36)`
      };
    }

    function applyTheme(shouldSave = true) {
      const isLight = state.theme.mode === 'light';
      document.body.classList.toggle('light-mode', isLight);

      const accentObj = resolveAccent();
      const root = document.documentElement;
      root.style.setProperty('--accent', accentObj.hex);
      root.style.setProperty('--accent-2', accentObj.hex2);
      root.style.setProperty('--accent-soft', accentObj.soft);
      root.style.setProperty('--accent-border', accentObj.border);
      root.style.setProperty('--accent-contrast', accentObj.contrast);
      /* El segundo tono del fondo/degradados (--blue) sigue al acento:
         manchas, botones suaves y tarjetas se tiñen juntos sin tocar CSS. */
      root.style.setProperty('--blue', accentObj.hex2);
      root.style.setProperty('--blue-soft', accentObj.soft2);
      root.style.setProperty('--blue-border', accentObj.border2);

      const metaTheme = document.getElementById('meta-theme-color');
      if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f4f5f7' : '#000000');

      const toggleBtn = document.getElementById('btn-theme-toggle');
      if (toggleBtn) {
        toggleBtn.innerHTML = isLight
          ? '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'
          : '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
      }

      const btnDark = document.getElementById('btn-mode-dark');
      const btnLight = document.getElementById('btn-mode-light');
      if (btnDark && btnLight) {
        btnDark.style.borderColor = !isLight ? 'var(--accent)' : 'var(--border-subtle)';
        btnLight.style.borderColor = isLight ? 'var(--accent)' : 'var(--border-subtle)';
        btnDark.classList.toggle('active', !isLight);
        btnLight.classList.toggle('active', isLight);
      }

      renderAccentSwatches();
      const hueSlider = document.getElementById('custom-hue-slider');
      const hueLabel = document.getElementById('custom-hue-label');
      if (hueSlider && document.activeElement !== hueSlider) hueSlider.value = Math.round(Number(state.theme.customHue) || 0);
      if (hueLabel) hueLabel.textContent = state.theme.accent === 'custom'
        ? `Tu color · ${Math.round(Number(state.theme.customHue) || 0)}°`
        : 'Desliza y se aplica al momento';
      if (shouldSave) saveState();
    }

    function toggleThemeMode() {
      state.theme.mode = state.theme.mode === 'dark' ? 'light' : 'dark';
      applyTheme(true);
    }

    function setThemeMode(mode) {
      state.theme.mode = mode === 'light' ? 'light' : 'dark';
      applyTheme(true);
    }

    function setAccentColor(accentKey) {
      if (!ACCENT_THEMES[accentKey]) return;
      state.theme.accent = accentKey;
      applyTheme(true);
      renderAll();
    }

    function renderAccentSwatches() {
      const grid = document.getElementById('accent-swatches-grid');
      if (!grid) return;
      grid.innerHTML = '';
      Object.entries(ACCENT_THEMES).forEach(([key, item]) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `swatch-btn ${state.theme.accent === key ? 'active' : ''}`;
        btn.onclick = () => setAccentColor(key);
        btn.innerHTML = `
          <span class="swatch-dot" style="background-color: ${item.hex};"></span>
          <span>${item.label}</span>
        `;
        grid.appendChild(btn);
      });
    }

    /* Color libre como en Calendario: deslizador de tono 0-360 que se
       aplica al momento (sin re-render: todo vive de variables CSS y la
       burbuja escucha el cambio de estilo en <html>). */
    let customHueSaveTimer = null;
    function setCustomHue(hue) {
      state.theme.accent = 'custom';
      state.theme.customHue = Math.min(360, Math.max(0, Number(hue) || 0));
      applyTheme(false); /* visual al momento; guardar con debounce (arrastre) */
      clearTimeout(customHueSaveTimer);
      customHueSaveTimer = setTimeout(saveState, 250);
    }

    function openThemeModal() {
      const input = document.getElementById('profile-name-settings-input');
      if (input) input.value = getProfileName();
      applyTheme(false);
      openModal('modal-theme');
    }

    // =========================================================
    // PERFIL: NOMBRE CONFIGURABLE Y SALUDO
    // Sin nombre fijo en código: si no hay nombre guardado el saludo es
    // genérico ("Bienvenido") y al abrir se pide en tarjeta flotante;
    // omitir no vuelve a preguntar hasta pasados 7 días (como Calendario).
    // Vive en state.profile, así que viaja en el respaldo completo
    // (código y JSON serializan todo el estado) y sanitizeStateData lo
    // conserva; respaldos viejos sin profile caen al valor vacío.
    // =========================================================
    const PROFILE_REASK_MS = 7 * 24 * 60 * 60 * 1000;
    function getProfileName() {
      return String(state.profile?.name || '').trim();
    }
    function renderGreeting() {
      const el = document.getElementById('greeting-title');
      if (!el) return;
      const name = getProfileName();
      el.textContent = name ? `Bienvenido, ${name}` : 'Bienvenido';
    }
    function maybeProfileNamePrompt() {
      if (getProfileName()) return;
      const prof = state.profile || {};
      const last = Math.max(Number(prof.skippedAt) || 0, Number(prof.promptedAt) || 0);
      if (last && Date.now() - last < PROFILE_REASK_MS) return;
      if (prof.prompted && !last) return; /* ya se preguntó en una versión anterior */
      if (document.querySelector('.modal-backdrop:not(.hidden)')) return;
      const input = document.getElementById('profile-name-prompt-input');
      if (input) input.value = '';
      openModal('modal-profile-name');
      setTimeout(() => { if (input) input.focus({ preventScroll: true }); }, 340);
    }
    function saveProfileNameFromPrompt(event) {
      event.preventDefault();
      const input = document.getElementById('profile-name-prompt-input');
      const name = String(input?.value || '').trim().slice(0, 40);
      if (!name) { showToast('Escribe tu nombre o elige Omitir por ahora'); if (input) input.focus(); return; }
      state.profile = { name, prompted: true, promptedAt: Date.now(), skippedAt: 0 };
      saveState();
      renderGreeting();
      closeModal('modal-profile-name'); /* submit: progreso + palomita de siempre */
      showToast(`Nombre guardado. Bienvenido, ${name}`);
    }
    function skipProfileNamePrompt() {
      if (!getProfileName()) {
        state.profile = { ...(state.profile || {}), name: '', prompted: true, skippedAt: Date.now() };
        saveState();
      }
      closeModal('modal-profile-name');
    }
    function saveProfileNameFromSettings() {
      const input = document.getElementById('profile-name-settings-input');
      const name = String(input?.value || '').trim().slice(0, 40);
      state.profile = { name, prompted: true, promptedAt: Date.now(), skippedAt: 0 };
      saveState();
      renderGreeting();
      showToast(name ? `Nombre guardado. Bienvenido, ${name}` : 'Nombre borrado; el saludo será genérico');
    }

    // =========================================================
    // NAVIGATION & MODALS
    // =========================================================
    function switchTab(tabName, shouldSave = true) {
      const prevTab = state.preferences.activeTab;
      state.preferences.activeTab = tabName;
      ['resumen', 'movimientos', 'gastos', 'mandado'].forEach(t => {
        const view = document.getElementById(`view-${t}`);
        const nav = document.getElementById(`nav-${t}`);
        if (view) view.classList.toggle('hidden', t !== tabName);
        if (nav) nav.classList.toggle('active', t === tabName);
      });

      const titleMap = {
        resumen: 'Mis Finanzas',
        movimientos: 'Movimientos',
        gastos: 'Gastos',
        mandado: 'Mandado y Despensa'
      };
      document.getElementById('header-title').textContent = titleMap[tabName] || 'Mis Finanzas';

      /* Solo se re-renderiza la pestaña si sus datos cambiaron (tabDirty);
         entrar y salir ya no reconstruye listas enteras cada vez. */
      if (tabName === 'resumen') applyPendingPulse();
      if (tabName === 'movimientos' && tabDirty.movimientos) { renderTransactions(); tabDirty.movimientos = false; }
      if (tabName === 'gastos' && tabDirty.gastos) { renderCategoryChart(); tabDirty.gastos = false; }
      if (tabName === 'mandado' && tabDirty.mandado) { renderPantry(); tabDirty.mandado = false; }
      /* Animaciones de entrada en cada visita (también al abrir la app);
         si se regresó rapidísimo (<1s), playTabEntry usa la versión corta. */
      playTabEntry(tabName);
      if (shouldSave && prevTab !== tabName) saveState();
    }

    function syncVisibleViewport() {
      const vv = window.visualViewport;
      const height = vv ? vv.height : window.innerHeight;
      const top = vv ? vv.offsetTop : 0;
      document.documentElement.style.setProperty('--visible-height', height + 'px');
      document.documentElement.style.setProperty('--visible-top', top + 'px');
    }

    function keepFocusedFieldVisible(field) {
      if (!field || !field.closest || !field.closest('.modal-panel')) return;
      window.setTimeout(() => {
        field.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }, 280);
    }

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncVisibleViewport);
      window.visualViewport.addEventListener('scroll', syncVisibleViewport);
    }
    window.addEventListener('resize', syncVisibleViewport);
    window.addEventListener('orientationchange', syncVisibleViewport);
    document.addEventListener('focusin', (e) => {
      syncVisibleViewport();
      keepFocusedFieldVisible(e.target);
    });
    syncVisibleViewport();

    function openModal(id) {
      syncVisibleViewport();
      const el = document.getElementById(id);
      if (el) {
        // Si ese modal se estaba cerrando con la animación de guardado,
        // se asienta de una vez para que el botón quede restaurado.
        if (saveCloseInFlight && saveCloseInFlight.modalId === id) saveCloseInFlight.finish();
        el.classList.remove('hidden');
        const panel = el.querySelector('.modal-panel');
        if (panel) panel.scrollTop = 0;
        syncAllSlideGroups();
        if (!prefersReducedMotion()) {
          el.classList.remove('modal-enter');
          void el.offsetWidth;
          el.classList.add('modal-enter');
          setTimeout(() => el.classList.remove('modal-enter'), 320);
          animateModalPanelIn(panel);
        }
      }
    }

    // --- Guardar -> progreso con palomita antes de cerrar la tarjeta ---
    // El guardado real corre igual que siempre (mismo handler, mismo
    // saveState); solo se retrasa el cierre ~760ms cuando el handler ya
    // validó y llamó closeModal. Si la validación falla, el handler
    // regresa sin cerrar y no hay animación: el campo se marca como antes
    // (validación nativa) o sale el toast de siempre. Con
    // prefers-reduced-motion el cierre es directo, sin espera.
    let pendingSaveSubmit = null;
    let saveCloseInFlight = null;

    function notePendingSave(modalId, form, button) {
      const pending = { modalId, form, button };
      pendingSaveSubmit = pending;
      // Si el handler no cerró en este mismo turno (validación), se olvida.
      setTimeout(() => { if (pendingSaveSubmit === pending) pendingSaveSubmit = null; }, 0);
    }

    document.addEventListener('submit', (e) => {
      const form = e.target;
      if (!form || !form.closest) return;
      const modal = form.closest('.modal-backdrop');
      if (!modal) { pendingSaveSubmit = null; return; }
      if (form.dataset.saveInFlight === '1') {
        // Doble toque / Enter durante la animación: no se guarda dos veces.
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const button = (e.submitter && form.contains(e.submitter))
        ? e.submitter
        : form.querySelector('button[type="submit"]');
      if (button) notePendingSave(modal.id, form, button);
    }, true);

    // Equivalente sin submit: "Restar consumo" en el modal de mandado.
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest
        ? e.target.closest('button[onclick^="applyPantryConsumption"]')
        : null;
      if (!btn) return;
      if (btn.dataset.saveInFlight === '1') {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const modal = btn.closest('.modal-backdrop');
      if (modal) notePendingSave(modal.id, btn.closest('.modal-panel'), btn);
    }, true);

    function startSaveProgressClose(el, pending) {
      const { form, button } = pending;
      const originalHTML = button.innerHTML;
      const label = (button.textContent || '').trim() || 'Guardar';
      if (form && form.dataset) form.dataset.saveInFlight = '1';
      button.dataset.saveInFlight = '1';
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      button.classList.add('save-progress-btn', 'is-saving');
      button.innerHTML =
        '<span class="save-progress-fill" aria-hidden="true"></span>' +
        `<span class="save-progress-label">${escapeHtml(label)}</span>` +
        '<svg class="save-progress-check" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M4.5 12.5 L9.5 17.5 L19.5 6.5"></path></svg>';
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        el.classList.add('hidden');
        button.classList.remove('save-progress-btn', 'is-saving');
        button.innerHTML = originalHTML;
        button.disabled = false;
        button.removeAttribute('aria-busy');
        delete button.dataset.saveInFlight;
        if (form && form.dataset) delete form.dataset.saveInFlight;
        if (saveCloseInFlight && saveCloseInFlight.button === button) saveCloseInFlight = null;
        /* Ya se ve la pantalla: ahora sí cuentan los números y pulsa la cuenta */
        requestAnimationFrame(flushSaveFeedback);
      };
      const timer = setTimeout(finish, 760);
      saveCloseInFlight = { modalId: el.id, form, button, finish };
    }

    function closeModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      // Cerrar a mano (X) durante la animación: se asienta al instante,
      // el dato ya quedó guardado.
      if (saveCloseInFlight && saveCloseInFlight.modalId === id) {
        saveCloseInFlight.finish();
        return;
      }
      const pending = pendingSaveSubmit;
      if (pending && pending.modalId === id) {
        pendingSaveSubmit = null;
        if (pending.button && !el.classList.contains('hidden') && !prefersReducedMotion()) {
          startSaveProgressClose(el, pending);
          return;
        }
      }
      el.classList.add('hidden');
      requestAnimationFrame(flushSaveFeedback);
    }

    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', (e) => {
        if (e.target !== backdrop) return;
        if (backdrop.id === 'modal-profile-name') { skipProfileNamePrompt(); return; }
        if (saveCloseInFlight && saveCloseInFlight.modalId === backdrop.id) saveCloseInFlight.finish();
        else { backdrop.classList.add('hidden'); requestAnimationFrame(flushSaveFeedback); }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const open = document.querySelectorAll('.modal-backdrop:not(.hidden)');
      if (!open.length) return;
      const top = open[open.length - 1];
      if (top.id === 'modal-profile-name') { skipProfileNamePrompt(); return; }
      if (saveCloseInFlight && saveCloseInFlight.modalId === top.id) saveCloseInFlight.finish();
      else { top.classList.add('hidden'); requestAnimationFrame(flushSaveFeedback); }
    });

    // --- Selección deslizante en chips / segmentos ---
    // Un resaltado (thumb) detrás de la opción activa que se desliza y se
    // estira hasta la nueva. Grupos: filtros de Movimientos (fecha y tipo),
    // subpestañas de Mandado, cuentas del gasto, Tarjeta/Efectivo del
    // ingreso, Por comprar/En casa (manual y edición) y modo oscuro/claro.
    // La burbuja de la barra inferior no se toca.
    const slideGroups = [];
    function setupSlideSelectGroups() {
      const add = (container, variant) => {
        if (!container || container.classList.contains('slide-select-group')) return;
        container.classList.add('slide-select-group');
        container.dataset.slideVariant = variant;
        const thumb = document.createElement('span');
        thumb.className = 'slide-select-thumb';
        thumb.setAttribute('aria-hidden', 'true');
        container.prepend(thumb);
        slideGroups.push(container);
      };
      add(document.querySelector('.date-preset-btn')?.parentElement, 'solid');
      add(document.querySelector('.type-filter-btn')?.parentElement, 'solid');
      add(document.getElementById('subtab-all')?.parentElement, 'solid');
      add(document.getElementById('exp-account-chips'), 'soft');
      ['inc-method', 'manual-pantry-status', 'edit-pantry-status'].forEach(name => {
        add(document.querySelector(`input[name="${name}"]`)?.closest('.grid-2'), 'soft');
      });
      add(document.getElementById('btn-mode-dark')?.parentElement, 'soft');
    }
    function slideActiveEl(group) {
      return group.querySelector('.filter-pill.active, .account-chip.active, #btn-mode-dark.active, #btn-mode-light.active')
        || group.querySelector('input:checked + .radio-pill');
    }
    const slideSprings = new WeakMap();
    function syncSlideGroup(group, instant) {
      if (!group) return;
      // Grupo oculto (modal cerrado, filtros colapsados, otra pestaña):
      // ni tocar layout; se asienta al mostrarse, vía openModal / click.
      if (group.closest('.hidden')) return;
      const thumb = group.querySelector(':scope > .slide-select-thumb');
      const active = slideActiveEl(group);
      if (!thumb || !active || !active.offsetWidth) return;
      const prevW = thumb.offsetWidth;
      thumb.style.transition = 'none'; /* manda el resorte, no CSS */
      thumb.style.width = active.offsetWidth + 'px';
      thumb.style.height = active.offsetHeight + 'px';
      thumb.style.borderRadius = getComputedStyle(active).borderRadius;
      thumb.style.opacity = '1';
      let st = slideSprings.get(group);
      if (!st) {
        st = { x: active.offsetLeft, y: active.offsetTop, sx: 1 };
        st.springX = SpringKit.create({ from: st.x, to: st.x, k: 250, zeta: 0.74, eps: 0.05,
          onUpdate: (x, v) => {
            st.x = x;
            /* Aplasta leve según velocidad: líquido, no gelatina dura */
            const sy = 1 - Math.min(0.055, Math.abs(v) * 0.00011);
            thumb.style.transform =
              `translate(${x.toFixed(1)}px, ${st.y}px) scale(${st.sx.toFixed(3)}, ${sy.toFixed(3)})`;
          } });
        st.springSx = SpringKit.create({ from: 1, to: 1, k: 210, zeta: 0.68, eps: 0.001,
          onUpdate: sx => {
            st.sx = sx;
            const sy = 1 - Math.min(0.055, Math.abs(st.springX.v) * 0.00011);
            thumb.style.transform =
              `translate(${st.x.toFixed(1)}px, ${st.y}px) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
          } });
        slideSprings.set(group, st);
      }
      if (instant || prefersReducedMotion() || !group.classList.contains('slide-ready') || !prevW) {
        st.y = active.offsetTop;
        st.springX.jump(active.offsetLeft);
        st.springSx.jump(1);
        group.classList.add('slide-ready');
      } else {
        /* Ancho nuevo al instante pero estirado desde el anterior con
           scaleX: dos resortes (posición y estiramiento) solo con
           transform; el de posición rebota tantito al llegar. */
        st.y = active.offsetTop;
        st.springSx.jump(prevW / active.offsetWidth);
        st.springSx.setTarget(1, 210, 0.68);
        st.springX.setTarget(active.offsetLeft, 250, 0.74);
      }
    }
    let slideSyncQueued = false;
    function syncAllSlideGroups(instant) {
      if (instant) { slideGroups.forEach(group => syncSlideGroup(group, true)); return; }
      if (slideSyncQueued) return;
      slideSyncQueued = true;
      requestAnimationFrame(() => {
        slideSyncQueued = false;
        slideGroups.forEach(group => syncSlideGroup(group, false));
      });
    }
    setupSlideSelectGroups();
    // El click burbujea después del onclick que cambia la opción activa.
    document.addEventListener('click', () => syncAllSlideGroups());
    document.addEventListener('change', () => syncAllSlideGroups());
    document.addEventListener('input', (e) => {
      // El contador de las subpestañas cambia de ancho al buscar en mandado.
      if (e.target && e.target.id === 'pantry-search-input') syncAllSlideGroups();
    });
    window.addEventListener('resize', () => syncAllSlideGroups(true));
    document.addEventListener('DOMContentLoaded', () => {
      requestAnimationFrame(() => syncAllSlideGroups(true));
    });

    // =========================================================
    // FORMATTING & TEXT NORMALIZATION
    // =========================================================
    function formatMoney(num) {
      const val = Number(num) || 0;
      const sign = val < 0 ? '-' : '';
      return sign + '$' + Math.abs(val).toLocaleString('es-MX', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    }

    // --- Animaciones: números que cuentan, barras, pulso y movimiento nuevo ---
    /* Tiempos (ajuste Leo): números ~1050ms con respuesta de resorte para alcanzar a ver
       subir/bajar el dinero; barras ~900ms con scaleX; entrada de pestaña
       con cascada leve y números desde $0 en cada visita (versión corta si
       se regresó hace <1s). Al guardar, la animación espera a que cierre el
       modal: antes corría detrás de la tarjeta y ni se veía. */
    const MONEY_MS = 1050;
    const moneyAnim = { values: {}, frames: {}, shown: {}, pending: {} };
    const pendingBars = new Set();
    /* Pestañas con datos cambiados desde su último render: renderAll ya no
       reconstruye Movimientos/Gastos/Mandado si están ocultas. */
    const tabDirty = { movimientos: true, gastos: true, mandado: true };
    const lastTabVisit = {};
    let pendingNewTxId = null;
    let pendingPulseAccounts = [];
    function prefersReducedMotion() {
      return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }
    function isModalOpen() {
      return !!document.querySelector('.modal-backdrop:not(.hidden)');
    }
    function runMoneyAnim(el, key, from, target, duration) {
      if (moneyAnim.frames[key]) cancelAnimationFrame(moneyAnim.frames[key]);
      if (prefersReducedMotion() || from === target || !duration) {
        moneyAnim.shown[key] = target;
        el.textContent = formatMoney(target);
        return;
      }
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = SpringKit.ease(t); /* resorte amortiguado: asienta sin pasarse del monto */
        const current = from + (target - from) * eased;
        moneyAnim.shown[key] = current;
        el.textContent = formatMoney(current);
        if (t < 1) moneyAnim.frames[key] = requestAnimationFrame(step);
        else { moneyAnim.shown[key] = target; el.textContent = formatMoney(target); delete moneyAnim.frames[key]; }
      };
      moneyAnim.frames[key] = requestAnimationFrame(step);
    }
    function animateMoneyEl(el, key, value, opts) {
      if (!el) return;
      const target = Number(value) || 0;
      const prev = moneyAnim.values[key];
      moneyAnim.values[key] = target;
      if (prev === undefined || prefersReducedMotion()) {
        delete moneyAnim.pending[key];
        runMoneyAnim(el, key, target, target, 0);
        return;
      }
      /* Desde lo que se está viendo (si interrumpió otra animación) */
      const from = (opts && typeof opts.from === 'number') ? opts.from
        : (moneyAnim.shown[key] !== undefined ? moneyAnim.shown[key] : prev);
      if (from === target) { delete moneyAnim.pending[key]; runMoneyAnim(el, key, target, target, 0); return; }
      if (isModalOpen() && !(opts && opts.force)) {
        /* Guardado con la tarjeta abierta: se queda el monto anterior en
           pantalla y el conteo corre al cerrar (flushSaveFeedback). */
        if (moneyAnim.frames[key]) cancelAnimationFrame(moneyAnim.frames[key]);
        moneyAnim.pending[key] = { el, from, target };
        moneyAnim.shown[key] = from;
        el.textContent = formatMoney(from);
        return;
      }
      delete moneyAnim.pending[key];
      runMoneyAnim(el, key, from, target, (opts && opts.duration) || MONEY_MS);
    }
    function animateMoney(id, value, opts) {
      animateMoneyEl(document.getElementById(id), id, value, opts);
    }
    /* Repite el conteo desde $0 al entrar a una pestaña (valor ya guardado) */
    function replayMoney(id, duration) {
      const el = document.getElementById(id);
      const target = moneyAnim.values[id];
      if (!el || target === undefined) return;
      delete moneyAnim.pending[id];
      runMoneyAnim(el, id, 0, target, duration);
    }
    function animateBars(container, fast) {
      if (!container) return;
      const fills = container.querySelectorAll('.chart-fill[data-width]');
      if (!fills.length) return;
      if (prefersReducedMotion()) {
        fills.forEach(f => { f.style.transition = 'none'; f.style.transform = 'scaleX(1)'; });
        return;
      }
      if (isModalOpen()) {
        fills.forEach(f => { f.style.transition = 'none'; f.style.transform = 'scaleX(0)'; });
        pendingBars.add(container);
        return;
      }
      pendingBars.delete(container);
      fills.forEach((f, i) => {
        f.classList.remove('shine');
        f.style.setProperty('--shine-delay', ((fast ? 60 : 180) + i * 60) + 'ms');
        f.style.transition = 'none';
        f.style.transform = 'scaleX(0)';
      });
      requestAnimationFrame(() => requestAnimationFrame(() => {
        fills.forEach((f, i) => {
          f.style.transition = '';
          f.style.transitionDuration = fast ? '.5s' : '.95s';
          f.style.transitionDelay = (i * (fast ? 25 : 60)) + 'ms';
          f.style.transform = 'scaleX(1)';
          f.classList.add('shine');
        });
      }));
    }
    function markSaveFeedback(txId, accounts) {
      if (txId) pendingNewTxId = txId;
      pendingPulseAccounts = (accounts || []).filter(Boolean);
    }
    function applyPendingPulse() {
      if (!pendingPulseAccounts.length || isModalOpen()) return;
      const view = document.getElementById('view-resumen');
      if (!view || view.classList.contains('hidden')) return;
      const accounts = pendingPulseAccounts;
      pendingPulseAccounts = [];
      if (prefersReducedMotion()) return;
      accounts.forEach(acc => {
        const el = acc === 'cash'
          ? document.getElementById('resumen-cash-card')
          : document.querySelector(`[data-account-row="${window.CSS && CSS.escape ? CSS.escape(String(acc)) : String(acc).replace(/"/g, "")}"]`);
        if (!el) return;
        el.classList.remove('pulse-once');
        void el.offsetWidth;
        el.classList.add('pulse-once');
        el.addEventListener('animationend', () => el.classList.remove('pulse-once'), { once: true });
      });
    }
    function applyPendingTxHighlight() {
      if (!pendingNewTxId || isModalOpen()) return;
      const view = document.getElementById('view-movimientos');
      if (!view || view.classList.contains('hidden')) return;
      const row = view.querySelector(`[data-tx-id="${String(pendingNewTxId).replace(/"/g, '')}"]`);
      if (!row) return;
      const shownId = pendingNewTxId;
      if (!prefersReducedMotion()) {
        row.classList.remove('tx-new');
        void row.offsetWidth;
        row.classList.add('tx-new');
      }
      setTimeout(() => { if (pendingNewTxId === shownId) pendingNewTxId = null; }, 700);
    }
    /* Al cerrar el modal de guardado: números, barras, pulso y movimiento
       nuevo se animan ya con la pantalla visible. */
    function flushSaveFeedback() {
      if (isModalOpen()) return;
      Object.keys(moneyAnim.pending).forEach(key => {
        const pend = moneyAnim.pending[key];
        delete moneyAnim.pending[key];
        if (pend.el && pend.el.isConnected) runMoneyAnim(pend.el, key, pend.from, pend.target, MONEY_MS);
      });
      [...pendingBars].forEach(container => animateBars(container, false));
      applyPendingPulse();
      applyPendingTxHighlight();
    }
    /* Entrada a cada pestaña (y al abrir): cascada leve de tarjetas,
       números contando desde $0 y barras llenándose. Si la pestaña se
       visitó hace <1s va la versión corta, para no trabar ni molestar
       al entrar/salir rapidísimo. */
    function playTabEntry(tabName) {
      const now = performance.now();
      const fast = lastTabVisit[tabName] !== undefined && (now - lastTabVisit[tabName]) < 1000;
      lastTabVisit[tabName] = now;
      if (prefersReducedMotion()) return;
      const view = document.getElementById(`view-${tabName}`);
      if (!view) return;
      const moneyMs = fast ? 450 : 1050;
      /* Cascada solo en las tarjetas directas de la vista */
      [...view.children].forEach((child, i) => child.style.setProperty('--enter-i', Math.min(i, 5)));
      view.classList.remove('tab-enter', 'tab-enter-fast');
      void view.offsetWidth;
      view.classList.add(fast ? 'tab-enter-fast' : 'tab-enter');
      clearTimeout(view._enterTimer);
      view._enterTimer = setTimeout(() => view.classList.remove('tab-enter', 'tab-enter-fast'), fast ? 400 : 1100);
      if (tabName === 'resumen') {
        ['resumen-total', 'resumen-cards-total', 'resumen-cash-total', 'today-income', 'today-spent']
          .forEach(id => replayMoney(id, moneyMs));
        view.querySelectorAll('[data-bank-balance]').forEach(el => {
          const key = 'bank:' + el.dataset.bankBalance;
          const target = moneyAnim.values[key];
          if (target !== undefined) { delete moneyAnim.pending[key]; runMoneyAnim(el, key, 0, target, moneyMs); }
        });
      } else if (tabName === 'movimientos') {
        ['mov-sum-income', 'mov-sum-spent', 'mov-sum-net'].forEach(id => replayMoney(id, moneyMs));
        applyPendingTxHighlight();
      } else if (tabName === 'gastos') {
        replayMoney('gastos-total-mes', moneyMs);
        animateBars(document.getElementById('category-chart'), fast);
        animateBars(document.getElementById('account-chart'), fast);
      } else if (tabName === 'mandado') {
        ['badge-to-buy-count', 'badge-in-home-count'].forEach(id => {
          const badge = document.getElementById(id);
          if (!badge) return;
          badge.classList.remove('badge-pop');
          void badge.offsetWidth;
          badge.classList.add('badge-pop');
          badge.addEventListener('animationend', () => badge.classList.remove('badge-pop'), { once: true });
        });
      }
    }

    // --- Mandado con vida: la tarjetita se hace chiquita y cae en la sección destino ---
    // Efecto tipo carrito: ghost que se encoge en arco hacia el encabezado/contador
    // de "En casa" (Comprado) o de "Por comprar" (Se acabó / falta), con pop al llegar.
    function pantryKey(name) {
      const n = normalizeText(name);
      return n.endsWith('s') && n.length > 3 ? n.slice(0, -1) : n;
    }
    function capturePantryCards(items) {
      if (prefersReducedMotion()) return [];
      return (items || []).map(item => {
        const el = document.querySelector(`[data-pantry-id="${String(item.id).replace(/"/g, '')}"]`);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        const clone = el.cloneNode(true);
        clone.removeAttribute('id');
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
        clone.querySelectorAll('[onclick]').forEach(n => n.removeAttribute('onclick'));
        clone.querySelectorAll('button').forEach(n => n.setAttribute('tabindex', '-1'));
        return { key: pantryKey(item.name), name: item.name, rect, clone };
      }).filter(Boolean);
    }
    function rectInViewport(rect) {
      return !!(rect && rect.width > 0 && rect.height > 0 &&
        rect.bottom > 0 && rect.top < window.innerHeight &&
        rect.right > 0 && rect.left < window.innerWidth);
    }
    function clampNum(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }
    // Destino del "carrito": primero el encabezado de la sección; si no se ve
    // (subtab filtrado o fuera de pantalla), la pill/contador de esa sección;
    // si tampoco se ve, el borde inferior (a En casa) o superior (a Por comprar).
    function pantryDropTarget(targetStatus, startCenterX) {
      const header = document.getElementById(`pantry-header-${targetStatus}`);
      const badge = document.getElementById(targetStatus === 'in_home' ? 'badge-in-home-count' : 'badge-to-buy-count');
      const pill = document.getElementById(`subtab-${targetStatus}`);
      const headerRect = header ? header.getBoundingClientRect() : null;
      if (rectInViewport(headerRect)) {
        return {
          header, badge, pill, visible: true,
          x: clampNum(headerRect.left + Math.min(46, headerRect.width / 2), 28, window.innerWidth - 28),
          y: clampNum(headerRect.top + headerRect.height / 2, 28, window.innerHeight - 28)
        };
      }
      const pillRect = pill ? pill.getBoundingClientRect() : null;
      if (rectInViewport(pillRect)) {
        return {
          header, badge, pill, visible: true,
          x: clampNum(pillRect.left + pillRect.width / 2, 28, window.innerWidth - 28),
          y: clampNum(pillRect.top + pillRect.height / 2, 28, window.innerHeight - 28)
        };
      }
      const badgeRect = badge ? badge.getBoundingClientRect() : null;
      const edgeX = badgeRect && badgeRect.width
        ? badgeRect.left + badgeRect.width / 2
        : startCenterX;
      return {
        header, badge, pill, visible: false,
        x: clampNum(edgeX, 36, window.innerWidth - 36),
        y: targetStatus === 'in_home' ? window.innerHeight - 26 : 26
      };
    }
    function popPantryReceive(target) {
      if (!target || prefersReducedMotion()) return;
      const pops = [
        { el: target.header, scale: 1.025, origin: 'left center' },
        { el: target.pill, scale: 1.08, origin: 'center center' },
        { el: target.badge, scale: 1.45, origin: 'center center' }
      ];
      pops.forEach(({ el, scale, origin }) => {
        if (!el || !rectInViewport(el.getBoundingClientRect())) return;
        el.style.transformOrigin = origin;
        /* Impulso + resorte: rebota y se asienta como burbuja frágil */
        const sp = SpringKit.create({ from: scale, to: 1, k: 320, zeta: 0.42, eps: 0.001,
          onUpdate: x => { el.style.transform = `scale(${x.toFixed(4)})`; },
          onRest: () => { el.style.transform = ''; } });
        sp.v = (scale - 1) * 6;
        sp.setTarget(1, 320, 0.42);
      });
    }
    function revealPantryDest(dest, delay, targetStatus) {
      if (!dest || prefersReducedMotion()) return;
      // Barrido de color al aterrizar: acento si llegó a En casa,
      // ámbar si regresó a Por comprar. Corre junto con la aparición.
      dest.style.setProperty('--sweep-delay', Math.max(0, delay) + 'ms');
      dest.classList.add('pantry-sweep');
      if (targetStatus === 'to_buy') dest.classList.add('pantry-sweep-to-buy');
      setTimeout(() => {
        dest.classList.remove('pantry-sweep', 'pantry-sweep-to-buy');
        dest.style.removeProperty('--sweep-delay');
      }, Math.max(0, delay) + 700);
      const anim = dest.animate([
        { opacity: 0, transform: 'translateY(10px) scale(0.98)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' }
      ], { duration: 300, delay: Math.max(0, delay), easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' });
      anim.onfinish = () => {
        dest.classList.add('pantry-arrive');
        dest.addEventListener('animationend', () => dest.classList.remove('pantry-arrive'), { once: true });
      };
    }
    // Palomita que se dibuja con rebote sobre la tarjetita comprada,
    // mientras vuela tipo carrito hacia En casa.
    function addPantryCheckBadge(clone, delay) {
      const badge = document.createElement('span');
      badge.className = 'pantry-check-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.style.setProperty('--check-pop-delay', ((delay || 0) + 40) + 'ms');
      badge.style.setProperty('--check-draw-delay', ((delay || 0) + 130) + 'ms');
      badge.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M4.5 12.5 L9.5 17.5 L19.5 6.5"></path></svg>';
      clone.appendChild(badge);
    }
    // Ghost que se encoge en arco y "cae" en el destino; onArrive corre al aterrizar.
    function dropPantryGhost(cap, target, delay, onArrive) {
      const ghost = cap.clone;
      ghost.classList.add('pantry-ghost', 'pantry-cart-ghost');
      ghost.style.left = cap.rect.left + 'px';
      ghost.style.top = cap.rect.top + 'px';
      ghost.style.width = cap.rect.width + 'px';
      ghost.style.height = cap.rect.height + 'px';
      document.body.appendChild(ghost);

      const startX = cap.rect.left + cap.rect.width / 2;
      const startY = cap.rect.top + cap.rect.height / 2;
      const dx = target.x - startX;
      const dy = target.y - startY;
      const dist = Math.hypot(dx, dy);
      // Arco: se levanta tantito y luego cae, como aventado al carrito.
      let arc = clampNum(dist * 0.16, 34, 96);
      const maxArcByTop = (startY + dy * 0.42 - 30) / 0.99;
      if (maxArcByTop < arc) arc = Math.max(0, maxArcByTop);
      const tilt = dx >= 0 ? 1 : -1; /* inclinación leve: frágil, no acrobacia */
      const steps = [0, 0.18, 0.42, 0.68, 0.86, 1];
      const keyframes = steps.map(t => {
        const x = dx * t;
        const y = dy * t - arc * Math.sin(Math.PI * t);
        const land = t > 0.86 ? Math.sin((t - 0.86) / 0.14 * Math.PI) : 0;
        const scale = (1 - 0.82 * Math.pow(t, 1.15)) * (1 + land * 0.10);
        const rotate = tilt * 4.5 * Math.sin(Math.PI * t);
        return {
          transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(1)}deg)`,
          opacity: t < 0.86 ? 1 : 0,
          borderRadius: `${Math.round(18 + 22 * t)}px`,
          offset: t
        };
      });
      const duration = 640;
      const anim = ghost.animate(keyframes, {
        duration, delay: delay || 0, easing: 'linear', fill: 'both'
      });
      let arrived = false;
      const arrive = () => {
        if (arrived) return;
        arrived = true;
        ghost.remove();
        if (onArrive) onArrive();
      };
      anim.onfinish = arrive;
      setTimeout(arrive, duration + (delay || 0) + 160);
      return duration;
    }
    // Salida simple al quitar un artículo de la lista (no va a ninguna sección).
    function flyPantryGhost(cap, direction, delay) {
      const ghost = cap.clone;
      ghost.classList.add('pantry-ghost');
      ghost.style.left = cap.rect.left + 'px';
      ghost.style.top = cap.rect.top + 'px';
      ghost.style.width = cap.rect.width + 'px';
      ghost.style.height = cap.rect.height + 'px';
      document.body.appendChild(ghost);
      const dy = direction === 'down' ? 34 : -34;
      const anim = ghost.animate([
        { transform: 'translateY(0) scale(1)', opacity: 1 },
        { transform: `translateY(${dy}px) scale(0.94)`, opacity: 0 }
      ], { duration: 380, delay: delay || 0, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' });
      anim.onfinish = () => ghost.remove();
      setTimeout(() => ghost.remove(), 900 + (delay || 0));
    }
    function playPantryMove(captures, targetStatus) {
      if (!captures || !captures.length || prefersReducedMotion()) return;
      const revealed = new Set();
      captures.slice(0, 10).forEach((cap, idx) => {
        const delay = idx * 45;
        const startCenterX = cap.rect.left + cap.rect.width / 2;
        const target = pantryDropTarget(targetStatus, startCenterX);
        const dest = Array.from(document.querySelectorAll(`[data-pantry-status="${targetStatus}"]`))
          .find(el => el.dataset.pantryKey === cap.key);
        if (targetStatus === 'in_home') addPantryCheckBadge(cap.clone, delay);
        const duration = dropPantryGhost(cap, target, delay, () => popPantryReceive(target));
        // La tarjeta real aparece en su lugar justo cuando el ghost aterriza.
        if (dest && !revealed.has(dest)) {
          revealed.add(dest);
          revealPantryDest(dest, delay + duration - 90, targetStatus);
        }
      });
    }

    function formatQty(num) {
      const n = Number(num) || 0;
      return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
    }

    function normalizeText(str) {
      return (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
    }

    function capitalizeFirst(str) {
      if (!str) return '';
      return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    // =========================================================
    // BALANCE CALCULATIONS (BANKS, CASH, TODAY, APARTADOS)
    // =========================================================
    function calculateAllBalances() {
      const bankBalances = {};
      state.banks.forEach(b => {
        bankBalances[b.id] = Number(b.initialBalance) || 0;
      });

      let cashBalance = 0;
      let todayIncome = 0;
      let todaySpent = 0;
      const todayISO = getTodayISO();

      const apartadoSpent = {};
      state.apartados.forEach(ap => {
        apartadoSpent[ap.id] = 0;
      });

      state.transactions.forEach(tx => {
        const amt = Number(tx.amount) || 0;
        const defaultBankId = state.banks[0]?.id;

        if (tx.type === 'income') {
          if (tx.date === todayISO) todayIncome += amt;
          if (tx.method === 'cash') {
            cashBalance += amt;
          } else {
            const targetBank = bankBalances[tx.bankId] !== undefined ? tx.bankId : defaultBankId;
            if (targetBank) bankBalances[targetBank] += amt;
          }
        } else if (tx.type === 'expense') {
          if (tx.date === todayISO) todaySpent += amt;
          if (tx.method === 'cash') {
            cashBalance -= amt;
          } else {
            const targetBank = bankBalances[tx.bankId] !== undefined ? tx.bankId : defaultBankId;
            if (targetBank) bankBalances[targetBank] -= amt;
          }
          if (tx.apartadoId && apartadoSpent[tx.apartadoId] !== undefined && String(tx.date || '').startsWith(todayISO.slice(0, 7))) {
            apartadoSpent[tx.apartadoId] += amt;
          }
        } else if (tx.type === 'withdraw') {
          const fromBank = bankBalances[tx.bankId] !== undefined ? tx.bankId : defaultBankId;
          if (fromBank) bankBalances[fromBank] -= amt;
          cashBalance += amt;
        } else if (tx.type === 'transfer') {
          if (bankBalances[tx.fromBankId] !== undefined) bankBalances[tx.fromBankId] -= amt;
          if (bankBalances[tx.toBankId] !== undefined) bankBalances[tx.toBankId] += amt;
        }
      });

      const cardsTotal = Object.values(bankBalances).reduce((acc, v) => acc + v, 0);
      const totalAvailable = cardsTotal + cashBalance;

      return {
        bankBalances,
        cardsTotal,
        cashBalance,
        totalAvailable,
        todayIncome,
        todaySpent,
        apartadoSpent
      };
    }

    function renderAll() {
      renderGreeting();
      const bal = calculateAllBalances();

      animateMoney('resumen-total', bal.totalAvailable);
      animateMoney('today-income', bal.todayIncome);
      animateMoney('today-spent', bal.todaySpent);
      animateMoney('resumen-cards-total', bal.cardsTotal);
      animateMoney('resumen-cash-total', bal.cashBalance);

      const bankCount = state.banks.length;
      document.getElementById('banks-count-badge').textContent = `${bankCount} ${bankCount === 1 ? 'cuenta' : 'cuentas'}`;

      const transferBtn = document.getElementById('btn-transfer-banks');
      const addBankShortcut = document.getElementById('btn-add-bank-shortcut');
      if (bankCount >= 2) {
        transferBtn.classList.remove('hidden');
        addBankShortcut.classList.add('hidden');
      } else {
        transferBtn.classList.add('hidden');
        addBankShortcut.classList.remove('hidden');
      }

      const cashWarn = document.getElementById('cash-negative-warning');
      if (cashWarn) {
        if (bal.cashBalance < 0) {
          cashWarn.textContent = `Ojo: tu efectivo quedó en negativo (${formatMoney(bal.cashBalance)}). Revisa si te faltó registrar un retiro o ingreso en efectivo.`;
          cashWarn.classList.remove('hidden');
        } else {
          cashWarn.classList.add('hidden');
        }
      }

      renderBanksList(bal.bankBalances);
      applyPendingPulse();
      populateFilterDropdowns();
      /* Punto de Mandado barato, sin reconstruir la lista oculta */
      const navDot = document.getElementById('nav-mandado-dot');
      if (navDot) {
        const toBuyCount = state.pantry.filter(item => item.status === 'to_buy').length;
        navDot.textContent = toBuyCount;
        navDot.classList.toggle('hidden', toBuyCount === 0);
      }
      /* Las pestañas ocultas se marcan sucias y se renderizan al entrar:
         guardar un gasto ya no reconstruye Movimientos+Gastos+Mandado. */
      tabDirty.movimientos = true;
      tabDirty.gastos = true;
      tabDirty.mandado = true;
      const activeTab = state.preferences.activeTab;
      if (activeTab === 'movimientos') { renderTransactions(); tabDirty.movimientos = false; }
      if (activeTab === 'gastos') { renderCategoryChart(); tabDirty.gastos = false; }
      if (activeTab === 'mandado') { renderPantry(); tabDirty.mandado = false; }
    }

    function renderBanksList(bankBalances) {
      const container = document.getElementById('banks-list');
      if (!container) return;
      container.innerHTML = '';
      const frag = document.createDocumentFragment();

      state.banks.forEach(bank => {
        const currentBal = bankBalances[bank.id] ?? 0;
        const row = document.createElement('div');
        row.className = 'subcard row-between gap-2 clickable-row';
        row.dataset.accountRow = bank.id;
        row.title = 'Ver movimientos de esta cuenta';
        row.onclick = () => goToMovements({ account: bank.id });
        row.innerHTML = `
          <div class="row gap-2 min-w-0">
            <span style="width: 12px; height: 12px; border-radius: 999px; background-color: ${escapeHtml(bank.color || '#3b82f6')}; flex-shrink: 0;"></span>
            <div class="min-w-0">
              <div class="text-sm font-bold c-primary truncate">${escapeHtml(bank.name)}</div>
              <div class="text-xs c-muted tabular-nums">Saldo inicial: ${formatMoney(bank.initialBalance)}</div>
            </div>
          </div>
          <div class="row gap-2 shrink-0">
            <span class="text-sm font-extrabold c-primary tabular-nums" data-bank-balance="${escapeHtml(bank.id)}">${formatMoney(currentBal)}</span>
            <button type="button" onclick="event.stopPropagation(); openBankModal('${bank.id}')" class="btn-icon" style="width: 30px; height: 30px;" title="Editar cuenta" aria-label="Editar cuenta">
              <svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 20h9"></path>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
              </svg>
            </button>
          </div>
        `;
        frag.appendChild(row);
        animateMoneyEl(row.querySelector('[data-bank-balance]'), 'bank:' + bank.id, currentBal);
      });
      container.appendChild(frag);
    }

    function renderApartadosList(apartadoSpent) {
      const container = document.getElementById('apartados-list');
      if (!container) return;

      if (state.apartados.length === 0) {
        container.innerHTML = `
          <div class="subcard text-center" style="padding: 18px 12px;">
            <div class="text-xs font-semibold c-secondary">Sin apartados activos</div>
            <div class="text-xs c-muted" style="margin-top: 2px;">Tus gastos se organizan automáticamente por categoría. Crea un apartado solo si deseas controlar un presupuesto específico.</div>
          </div>
        `;
        return;
      }

      container.innerHTML = '';
      state.apartados.forEach(ap => {
        const budget = Number(ap.budget) || 0;
        const spent = apartadoSpent[ap.id] || 0;
        const remaining = budget - spent;
        const pct = budget > 0 ? Math.max(0, Math.min(100, (remaining / budget) * 100)) : 0;

        let fillColor = 'var(--accent)';
        if (remaining < 0 || pct < 20) fillColor = 'var(--danger)';
        else if (pct <= 50) fillColor = 'var(--amber)';

        const card = document.createElement('div');
        card.className = 'subcard stack-xs';
        card.innerHTML = `
          <div class="row-between gap-2">
            <div class="min-w-0">
              <div class="text-sm font-bold c-primary truncate">${escapeHtml(ap.name)}</div>
              <div class="text-xs c-secondary tabular-nums">Este mes: ${formatMoney(spent)} de ${formatMoney(budget)}</div>
            </div>
            <div class="row gap-1 shrink-0">
              <span class="text-xs font-extrabold tabular-nums" style="color: ${remaining < 0 ? 'var(--danger)' : 'var(--accent)'};">
                ${remaining < 0 ? '-' + formatMoney(Math.abs(remaining)) : formatMoney(remaining)}
              </span>
              <button type="button" onclick="openApartadoModal('${ap.id}')" class="btn-icon" style="width: 28px; height: 28px;" title="Editar apartado" aria-label="Editar apartado">
                <svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20h9"></path>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                </svg>
              </button>
            </div>
          </div>
          <div class="battery-wrap">
            <div class="battery-body">
              <div class="battery-fill shine" style="width: ${pct}%; background-color: ${fillColor};"></div>
              <div class="battery-text tabular-nums">${Math.round(pct)}% disponible</div>
            </div>
            <div class="battery-tip"></div>
          </div>
        `;
        container.appendChild(card);
      });
    }

    // =========================================================
    // GASTOS RECURRENTES, GRÁFICA Y METAS DE AHORRO
    // =========================================================
    function currentPeriod() { return getTodayISO().slice(0, 7); }

    function recurringDueDay(rec) {
      const now = new Date();
      const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      return Math.min(rec.day || 1, lastDay);
    }

    function isRecurringDue(rec) {
      const period = currentPeriod();
      return new Date().getDate() >= recurringDueDay(rec)
        && rec.lastPaidPeriod !== period
        && rec.skippedPeriod !== period;
    }

    function renderRecurring() {
      const container = document.getElementById('recurring-list');
      if (!container) return;
      const list = [...(state.recurring || [])].sort((a, b) => (a.day || 1) - (b.day || 1));
      if (!list.length) {
        container.innerHTML = `<div class="subcard text-center" style="padding: 16px 12px;">
          <div class="text-xs font-semibold c-secondary">Sin gastos recurrentes</div>
          <div class="text-xs c-muted" style="margin-top: 2px;">Agrega tu renta u otro pago mensual y te aviso aquí cuando venza.</div>
        </div>`;
        return;
      }
      const period = currentPeriod();
      container.innerHTML = '';
      list.forEach(rec => {
        const due = isRecurringDue(rec);
        const bank = state.banks.find(b => b.id === rec.bankId);
        const cat = state.categories.find(c => c.id === rec.categoryId);
        const payLabel = rec.method === 'cash' ? 'Efectivo' : (bank?.name || 'Tarjeta');
        let status;
        if (due) status = `Venció el día ${recurringDueDay(rec)} de este mes`;
        else if (rec.lastPaidPeriod === period) status = 'Pagado este mes';
        else if (rec.skippedPeriod === period) status = 'Pospuesto este mes';
        else status = `Cada día ${rec.day} del mes`;
        const card = document.createElement('div');
        card.className = due ? 'due-box stack-xs' : 'subcard stack-xs';
        card.innerHTML = `
          <div class="row-between gap-2">
            <div class="min-w-0">
              <div class="text-sm font-bold c-primary truncate">${escapeHtml(rec.name)}</div>
              <div class="text-xs c-secondary">${escapeHtml(status)} · ${escapeHtml(payLabel)}${cat ? ' · ' + escapeHtml(cat.name) : ''}</div>
            </div>
            <div class="row gap-1 shrink-0">
              <span class="text-sm font-extrabold c-primary tabular-nums">${formatMoney(rec.amount)}</span>
              <button type="button" onclick="openRecurringModal('${rec.id}')" class="btn-icon" style="width: 28px; height: 28px;" title="Editar recurrente" aria-label="Editar recurrente">
                <svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
              </button>
            </div>
          </div>
          ${due ? `<div class="row gap-2" style="margin-top: 6px;">
            <button type="button" onclick="registerRecurring('${rec.id}')" class="btn-accent text-xs" style="flex: 1; padding: 10px;">Registrar pago</button>
            <button type="button" onclick="skipRecurring('${rec.id}')" class="btn-surface text-xs" style="padding: 10px 14px;">Posponer este mes</button>
          </div>` : ''}
        `;
        container.appendChild(card);
      });
    }

    function registerRecurring(id) {
      const rec = (state.recurring || []).find(r => r.id === id);
      if (!rec) return;
      state.transactions.push({
        id: 'tx-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        type: 'expense',
        name: rec.name,
        amount: rec.amount,
        date: getTodayISO(),
        method: rec.method === 'cash' ? 'cash' : 'card',
        bankId: rec.method === 'cash' ? null : (rec.bankId || state.banks[0]?.id),
        categoryId: rec.categoryId || 'cat-general',
        apartadoId: null,
        timestamp: Date.now()
      });
      rec.lastPaidPeriod = currentPeriod();
      saveState();
      renderAll();
      warnIfCashNegative(`Pago de ${rec.name} registrado`);
    }

    function skipRecurring(id) {
      const rec = (state.recurring || []).find(r => r.id === id);
      if (!rec) return;
      rec.skippedPeriod = currentPeriod();
      saveState();
      renderAll();
      showToast(`${rec.name} pospuesto este mes`);
    }

    function toggleRecurringBankRow() {
      const method = document.getElementById('rec-method').value;
      document.getElementById('rec-bank-row').classList.toggle('hidden', method === 'cash');
    }

    function openRecurringModal(recId = null) {
      populateBankSelect(document.getElementById('rec-bank-id'));
      populateCategorySelect(document.getElementById('rec-category-id'), 'cat-general');
      const delBtn = document.getElementById('btn-delete-recurring');
      if (recId) {
        const rec = (state.recurring || []).find(r => r.id === recId);
        if (!rec) return;
        document.getElementById('modal-recurring-title').textContent = 'Editar Recurrente';
        document.getElementById('rec-edit-id').value = rec.id;
        document.getElementById('rec-name').value = rec.name;
        document.getElementById('rec-amount').value = rec.amount;
        document.getElementById('rec-day').value = rec.day;
        document.getElementById('rec-method').value = rec.method === 'cash' ? 'cash' : 'card';
        if (rec.bankId) document.getElementById('rec-bank-id').value = rec.bankId;
        if (rec.categoryId) document.getElementById('rec-category-id').value = rec.categoryId;
        delBtn.classList.remove('hidden');
      } else {
        document.getElementById('modal-recurring-title').textContent = 'Nuevo Gasto Recurrente';
        document.getElementById('rec-edit-id').value = '';
        document.getElementById('rec-name').value = '';
        document.getElementById('rec-amount').value = '';
        document.getElementById('rec-day').value = '';
        document.getElementById('rec-method').value = 'card';
        delBtn.classList.add('hidden');
      }
      toggleRecurringBankRow();
      openModal('modal-recurring');
    }

    function handleRecurringSubmit(e) {
      e.preventDefault();
      const editId = document.getElementById('rec-edit-id').value;
      const name = document.getElementById('rec-name').value.trim();
      const amount = parseFloat(document.getElementById('rec-amount').value);
      const day = Math.min(31, Math.max(1, Math.round(parseFloat(document.getElementById('rec-day').value) || 1)));
      const method = document.getElementById('rec-method').value === 'cash' ? 'cash' : 'card';
      const bankId = method === 'cash' ? null : (document.getElementById('rec-bank-id').value || state.banks[0]?.id);
      const categoryId = document.getElementById('rec-category-id').value || null;
      if (!name || isNaN(amount) || amount <= 0) return;
      if (!Array.isArray(state.recurring)) state.recurring = [];
      if (editId) {
        const rec = state.recurring.find(r => r.id === editId);
        if (rec) Object.assign(rec, { name, amount, day, method, bankId, categoryId });
        showToast('Recurrente actualizado');
      } else {
        state.recurring.push({
          id: 'rec-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          name, amount, day, method, bankId, categoryId,
          lastPaidPeriod: '', skippedPeriod: ''
        });
        showToast('Gasto recurrente agregado');
      }
      saveState();
      renderAll();
      closeModal('modal-recurring');
    }

    function deleteCurrentRecurring() {
      const id = document.getElementById('rec-edit-id').value;
      const rec = (state.recurring || []).find(r => r.id === id);
      if (!rec) return;
      if (!confirm(`¿Eliminar el recurrente "${rec.name}"? Los pagos ya registrados se quedan.`)) return;
      state.recurring = state.recurring.filter(r => r.id !== id);
      saveState();
      renderAll();
      closeModal('modal-recurring');
      showToast('Recurrente eliminado');
    }

    function renderAccountChart(prefix, grand) {
      const container = document.getElementById('account-chart');
      if (!container) return;
      const totals = {};
      state.transactions.forEach(tx => {
        if (tx.type !== 'expense' || !String(tx.date || '').startsWith(prefix)) return;
        const key = tx.method === 'cash' ? 'cash' : (tx.bankId || 'card');
        totals[key] = (totals[key] || 0) + (Number(tx.amount) || 0);
      });
      const rows = Object.entries(totals)
        .map(([key, amt]) => {
          const bank = state.banks.find(b => b.id === key);
          return {
            key,
            amt,
            name: key === 'cash' ? 'Efectivo' : (bank?.name || 'Tarjeta'),
            color: key === 'cash' ? 'var(--accent)' : (/^#[0-9a-fA-F]{3,8}$/.test(String(bank?.color || '')) ? bank.color : '#3b82f6')
          };
        })
        .sort((a, b) => b.amt - a.amt);
      if (!rows.length || grand <= 0) {
        container.innerHTML = `<div class="subcard text-center" style="padding: 16px 12px;">
          <div class="text-xs c-secondary">Todavía no hay gastos este mes.</div>
        </div>`;
        renderVsPrevMonth(prefix, 0);
        return;
      }
      const max = rows[0].amt;
      container.innerHTML = '';
      rows.forEach(({ key, amt, name, color }) => {
        const pct = Math.round((amt / grand) * 100);
        const width = Math.max(3, Math.round((amt / max) * 100));
        const row = document.createElement('div');
        row.className = 'stack-xs clickable-row';
        row.title = 'Ver movimientos de esta cuenta';
        row.onclick = () => goToMovements({ account: key, preset: 'month', type: 'expense' });
        row.innerHTML = `
          <div class="row-between gap-2">
            <span class="text-xs font-bold c-primary truncate">${escapeHtml(name)}</span>
            <span class="text-xs font-extrabold c-primary tabular-nums shrink-0">${formatMoney(amt)} · ${pct}%</span>
          </div>
          <div class="chart-track"><div class="chart-fill" data-width="${width}" style="width: ${width}%; transform: scaleX(0); background-color: ${escapeHtml(color)};"></div></div>
        `;
        container.appendChild(row);
      });
      animateBars(container);
    }

    function renderVsPrevMonth(prefix, grand) {
      const el = document.getElementById('gastos-vs-prev');
      if (!el) return;
      const [y, m] = prefix.split('-').map(Number);
      const prev = new Date(y, m - 2, 1);
      const prevPrefix = prev.getFullYear() + '-' + String(prev.getMonth() + 1).padStart(2, '0');
      const day = Number(getTodayISO().slice(8, 10));
      let prevTotal = 0;
      state.transactions.forEach(tx => {
        if (tx.type !== 'expense') return;
        const d = String(tx.date || '');
        if (d.startsWith(prevPrefix) && Number(d.slice(8, 10)) <= day) prevTotal += Number(tx.amount) || 0;
      });
      if (prevTotal <= 0 && grand <= 0) { el.textContent = ''; return; }
      const diff = grand - prevTotal;
      if (Math.abs(diff) < 0.005) {
        el.textContent = 'Igual que el mes pasado a estas alturas';
      } else if (diff > 0) {
        el.textContent = `Vas ${formatMoney(diff)} arriba que el mes pasado a estas alturas`;
      } else {
        el.textContent = `Vas ${formatMoney(-diff)} abajo que el mes pasado a estas alturas`;
      }
    }

    function renderCategoryChart() {
      const container = document.getElementById('category-chart');
      if (!container) return;
      const prefix = currentPeriod();
      const totals = {};
      let grand = 0;
      state.transactions.forEach(tx => {
        if (tx.type !== 'expense' || !String(tx.date || '').startsWith(prefix)) return;
        const amt = Number(tx.amount) || 0;
        totals[tx.categoryId || 'cat-general'] = (totals[tx.categoryId || 'cat-general'] || 0) + amt;
        grand += amt;
      });
      const rows = Object.entries(totals)
        .map(([catId, amt]) => ({ cat: state.categories.find(c => c.id === catId), amt }))
        .sort((a, b) => b.amt - a.amt);
      if (!rows.length || grand <= 0) {
        animateMoney('gastos-total-mes', 0);
        const topEl = document.getElementById('gastos-top-category');
        if (topEl) topEl.textContent = 'Sin gastos todavía';
        container.innerHTML = `<div class="subcard text-center" style="padding: 16px 12px;">
          <div class="text-xs c-secondary">Todavía no hay gastos este mes.</div>
        </div>`;
        renderAccountChart(prefix, 0);
        renderVsPrevMonth(prefix, 0);
        return;
      }
      animateMoney('gastos-total-mes', grand);
      const topEl = document.getElementById('gastos-top-category');
      if (topEl) topEl.textContent = rows.length ? `${rows[0].cat?.name || 'General'} · ${formatMoney(rows[0].amt)}` : 'Sin gastos todavía';
      const max = rows[0].amt;
      container.innerHTML = '';
      rows.forEach(({ cat, amt }) => {
        const pct = Math.round((amt / grand) * 100);
        const width = Math.max(3, Math.round((amt / max) * 100));
        const color = /^#[0-9a-fA-F]{3,8}$/.test(String(cat?.color || '')) ? cat.color : '#94a3b8';
        const row = document.createElement('div');
        row.className = 'stack-xs clickable-row';
        row.title = 'Ver movimientos de esta categoría';
        row.onclick = () => goToMovements({ category: cat?.id || 'cat-general', preset: 'month', type: 'expense' });
        row.innerHTML = `
          <div class="row-between gap-2">
            <span class="text-xs font-bold c-primary truncate">${escapeHtml(cat?.name || 'General')}</span>
            <span class="text-xs font-extrabold c-primary tabular-nums shrink-0">${formatMoney(amt)} · ${pct}%</span>
          </div>
          <div class="chart-track"><div class="chart-fill" data-width="${width}" style="width: ${width}%; transform: scaleX(0); background-color: ${escapeHtml(color)};"></div></div>
        `;
        container.appendChild(row);
      });
      animateBars(container);
      renderAccountChart(prefix, grand);
      renderVsPrevMonth(prefix, grand);
    }

    function renderSavingsGoals() {
      const container = document.getElementById('savings-goals-list');
      if (!container) return;
      const list = state.savingsGoals || [];
      if (!list.length) {
        container.innerHTML = `<div class="subcard text-center" style="padding: 16px 12px;">
          <div class="text-xs font-semibold c-secondary">Sin metas todavía</div>
          <div class="text-xs c-muted" style="margin-top: 2px;">Crea una meta y ve abonando de a poco.</div>
        </div>`;
        return;
      }
      container.innerHTML = '';
      list.forEach(goal => {
        const target = Number(goal.target) || 0;
        const saved = Number(goal.saved) || 0;
        const remaining = Math.max(0, target - saved);
        const pct = target > 0 ? Math.max(0, Math.min(100, (saved / target) * 100)) : 0;
        const card = document.createElement('div');
        card.className = 'subcard stack-xs';
        card.innerHTML = `
          <div class="row-between gap-2">
            <div class="min-w-0">
              <div class="text-sm font-bold c-primary truncate">${escapeHtml(goal.name)}</div>
              <div class="text-xs c-secondary tabular-nums">${formatMoney(saved)} de ${formatMoney(target)}${remaining > 0 ? ` · te faltan ${formatMoney(remaining)}` : ' · ¡Meta cumplida!'}</div>
            </div>
            <div class="row gap-1 shrink-0">
              <span class="text-xs font-extrabold tabular-nums" style="color: var(--accent);">${Math.round(pct)}%</span>
              <button type="button" onclick="openSavingsGoalModal('${goal.id}')" class="btn-icon" style="width: 28px; height: 28px;" title="Editar meta" aria-label="Editar meta">
                <svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
              </button>
            </div>
          </div>
          <div class="battery-wrap">
            <div class="battery-body">
              <div class="battery-fill shine" style="width: ${pct}%; background-color: var(--accent);"></div>
              <div class="battery-text tabular-nums">${Math.round(pct)}% ahorrado</div>
            </div>
            <div class="battery-tip"></div>
          </div>
          <div class="row gap-2" style="margin-top: 6px;">
            <button type="button" onclick="addToSavingsGoal('${goal.id}', 50)" class="btn-soft-accent text-xs" style="padding: 9px 12px;">+$50</button>
            <button type="button" onclick="addToSavingsGoal('${goal.id}', 100)" class="btn-soft-accent text-xs" style="padding: 9px 12px;">+$100</button>
            <input type="number" inputmode="decimal" id="goal-add-${goal.id}" step="0.01" min="0.01" placeholder="Otra cantidad" class="input-field tabular-nums" style="flex: 1; min-width: 0;" aria-label="Cantidad a abonar a ${escapeHtml(goal.name)}" />
            <button type="button" onclick="addToSavingsGoal('${goal.id}')" class="btn-surface text-xs" style="padding: 9px 14px;">Abonar</button>
          </div>
        `;
        container.appendChild(card);
      });
    }

    function addToSavingsGoal(id, fixedAmount) {
      const goal = (state.savingsGoals || []).find(g => g.id === id);
      if (!goal) return;
      let amount = fixedAmount;
      if (amount === undefined) {
        const input = document.getElementById('goal-add-' + id);
        amount = parseFloat(input?.value);
        if (isNaN(amount) || amount <= 0) { showToast('Escribe cuánto vas a abonar'); input?.focus(); return; }
      }
      goal.saved = Math.round(((Number(goal.saved) || 0) + amount) * 100) / 100;
      saveState();
      renderAll();
      showToast(`+${formatMoney(amount)} a ${goal.name}`);
    }

    function openSavingsGoalModal(goalId = null) {
      const delBtn = document.getElementById('btn-delete-goal');
      if (goalId) {
        const goal = (state.savingsGoals || []).find(g => g.id === goalId);
        if (!goal) return;
        document.getElementById('modal-savings-title').textContent = 'Editar Meta';
        document.getElementById('goal-edit-id').value = goal.id;
        document.getElementById('goal-name').value = goal.name;
        document.getElementById('goal-target').value = goal.target;
        document.getElementById('goal-saved').value = goal.saved;
        delBtn.classList.remove('hidden');
      } else {
        document.getElementById('modal-savings-title').textContent = 'Nueva Meta de Ahorro';
        document.getElementById('goal-edit-id').value = '';
        document.getElementById('goal-name').value = '';
        document.getElementById('goal-target').value = '';
        document.getElementById('goal-saved').value = '0';
        delBtn.classList.add('hidden');
      }
      openModal('modal-savings-goal');
    }

    function handleSavingsGoalSubmit(e) {
      e.preventDefault();
      const editId = document.getElementById('goal-edit-id').value;
      const name = document.getElementById('goal-name').value.trim();
      const target = parseFloat(document.getElementById('goal-target').value);
      const saved = Math.max(0, parseFloat(document.getElementById('goal-saved').value) || 0);
      if (!name || isNaN(target) || target <= 0) return;
      if (!Array.isArray(state.savingsGoals)) state.savingsGoals = [];
      if (editId) {
        const goal = state.savingsGoals.find(g => g.id === editId);
        if (goal) Object.assign(goal, { name, target, saved });
        showToast('Meta actualizada');
      } else {
        state.savingsGoals.push({
          id: 'goal-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          name, target, saved
        });
        showToast('Meta de ahorro creada');
      }
      saveState();
      renderAll();
      closeModal('modal-savings-goal');
    }

    function deleteCurrentSavingsGoal() {
      const id = document.getElementById('goal-edit-id').value;
      const goal = (state.savingsGoals || []).find(g => g.id === id);
      if (!goal) return;
      if (!confirm(`¿Eliminar la meta "${goal.name}"?`)) return;
      state.savingsGoals = state.savingsGoals.filter(g => g.id !== id);
      saveState();
      renderAll();
      closeModal('modal-savings-goal');
      showToast('Meta eliminada');
    }

    function warnIfCashNegative(okMessage) {
      const bal = calculateAllBalances();
      if (bal.cashBalance < 0) {
        showToast(`Ojo: tu efectivo quedó en negativo (${formatMoney(bal.cashBalance)})`);
      } else if (okMessage) {
        showToast(okMessage);
      }
    }

    // =========================================================
    // LOCAL AI EXPENSE CLASSIFIER + LEARNING
    // =========================================================
    function classifyExpenseCategory(rawText) {
      const clean = normalizeText(rawText);
      if (!clean || clean.length < 2) return null;

      if (state.aiLearnedRules[clean]) {
        const learnedCat = state.categories.find(c => c.id === state.aiLearnedRules[clean]);
        if (learnedCat) return learnedCat;
      }

      const words = clean.split(/\s+/);
      for (const w of words) {
        if (w.length >= 3 && state.aiLearnedRules[w]) {
          const learnedCat = state.categories.find(c => c.id === state.aiLearnedRules[w]);
          if (learnedCat) return learnedCat;
        }
      }

      let bestCat = null;
      let topScore = 0;

      for (const cat of state.categories) {
        let score = 0;
        const normName = normalizeText(cat.name);
        if (clean.includes(normName) || normName.includes(clean)) score += 5;

        for (const kw of (cat.keywords || [])) {
          const nkw = normalizeText(kw);
          if (!nkw) continue;
          if (clean === nkw) score += 10;
          else if (clean.includes(nkw)) score += 6;
          else {
            for (const w of words) {
              if (w.length >= 3 && (nkw.startsWith(w) || w.startsWith(nkw))) score += 3;
            }
          }
        }

        if (score > topScore) {
          topScore = score;
          bestCat = cat;
        }
      }

      if (bestCat && topScore > 0) return bestCat;
      return state.categories.find(c => c.id === 'cat-general') || state.categories[0] || null;
    }

    function handleExpenseNameInput(val) {
      if (manualCategoryOverridden) return;
      const detected = classifyExpenseCategory(val);
      const badge = document.getElementById('ai-detected-badge');
      const label = document.getElementById('ai-detected-cat-name');
      const select = document.getElementById('exp-category-id');

      if (detected && val.trim().length >= 2) {
        select.value = detected.id;
        label.textContent = detected.name;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
      toggleExpensePersonRow();
    }

    function handleManualCategorySelect() {
      manualCategoryOverridden = true;
      document.getElementById('ai-detected-badge').classList.add('hidden');
      toggleExpensePersonRow();
    }

    // Transferencias a otra persona: gasto con categoría propia y campo de
    // persona. El concepto se vuelve opcional (se arma "Transferencia a X").
    function toggleExpensePersonRow() {
      const isTransfer = document.getElementById('exp-category-id')?.value === 'cat-transferencias';
      document.getElementById('exp-person-row')?.classList.toggle('hidden', !isTransfer);
      const nameInput = document.getElementById('exp-name');
      if (nameInput) {
        nameInput.required = !isTransfer;
        nameInput.placeholder = isTransfer
          ? 'Concepto opcional, ej. para la renta, préstamo...'
          : 'Ej. Tacos, Súper, Gasolina, Regalo, Netflix...';
      }
    }

    // =========================================================
    // EXPENSE, INCOME, WITHDRAW, TRANSFER & BANK MODALS
    // =========================================================
    function populateBankSelect(selectEl, selectedId) {
      if (!selectEl) return;
      selectEl.innerHTML = '';
      const bal = calculateAllBalances().bankBalances;
      state.banks.forEach(b => {
        const opt = document.createElement('option');
        opt.value = b.id;
        opt.textContent = `${b.name} (${formatMoney(bal[b.id] ?? 0)})`;
        selectEl.appendChild(opt);
      });
      if (selectedId && state.banks.some(b => b.id === selectedId)) {
        selectEl.value = selectedId;
      }
    }

    function populateCategorySelect(selectEl, selectedId) {
      if (!selectEl) return;
      selectEl.innerHTML = '';
      state.categories.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name;
        selectEl.appendChild(opt);
      });
      if (selectedId && state.categories.some(c => c.id === selectedId)) {
        selectEl.value = selectedId;
      }
    }

    function goToMovements({ account = 'all', category = 'all', preset = 'all', type = 'all' } = {}) {
      populateFilterDropdowns();
      const accSel = document.getElementById('mov-account-filter');
      const catSel = document.getElementById('mov-category-filter');
      if (accSel) accSel.value = [...accSel.options].some(o => o.value === account) ? account : 'all';
      if (catSel) catSel.value = [...catSel.options].some(o => o.value === category) ? category : 'all';
      state.preferences.datePreset = preset;
      state.preferences.exactDate = '';
      state.preferences.typeFilter = type;
      const exact = document.getElementById('mov-exact-date');
      if (exact) exact.value = '';
      document.getElementById('btn-clear-exact-date')?.classList.add('hidden');
      document.querySelectorAll('.date-preset-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.preset === preset));
      document.querySelectorAll('.type-filter-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.type === type));
      saveState();
      tabDirty.movimientos = true;
      switchTab('movimientos');
    }

    function toggleMovFilters(force) {
      const box = document.getElementById('mov-filters');
      if (!box) return;
      const open = typeof force === 'boolean' ? force : box.classList.contains('hidden');
      box.classList.toggle('hidden', !open);
      state.preferences.movFiltersOpen = open;
      saveState();
    }

    function updateMovFilterCount() {
      const badge = document.getElementById('mov-filter-count');
      if (!badge) return;
      let count = 0;
      if ((state.preferences.datePreset || 'all') !== 'all') count++;
      if ((state.preferences.typeFilter || 'all') !== 'all') count++;
      if ((document.getElementById('mov-account-filter')?.value || 'all') !== 'all') count++;
      if ((document.getElementById('mov-category-filter')?.value || 'all') !== 'all') count++;
      badge.textContent = count;
      badge.classList.toggle('hidden', count === 0);
    }

    function renderExpenseAccountChips() {
      const wrap = document.getElementById('exp-account-chips');
      if (!wrap) return;
      const method = document.querySelector('input[name="exp-method"]:checked')?.value || 'card';
      const bankId = document.getElementById('exp-bank-id')?.value || '';
      // Solo se quitan los chips: el resaltado deslizante se queda y viaja
      // de la cuenta anterior a la nueva.
      wrap.querySelectorAll('.account-chip').forEach(chip => chip.remove());
      state.banks.forEach(bank => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'account-chip' + (method === 'card' && bankId === bank.id ? ' active' : '');
        btn.textContent = bank.name;
        btn.onclick = () => selectExpenseAccount(bank.id);
        wrap.appendChild(btn);
      });
      const cashBtn = document.createElement('button');
      cashBtn.type = 'button';
      cashBtn.className = 'account-chip' + (method === 'cash' ? ' active' : '');
      cashBtn.textContent = 'Efectivo';
      cashBtn.onclick = () => selectExpenseAccount('cash');
      wrap.appendChild(cashBtn);
      syncSlideGroup(wrap);
    }

    function selectExpenseAccount(account) {
      if (account === 'cash') {
        document.querySelector('input[name="exp-method"][value="cash"]').checked = true;
      } else {
        document.querySelector('input[name="exp-method"][value="card"]').checked = true;
        document.getElementById('exp-bank-id').value = account;
      }
      toggleExpenseBankRow();
    }

    function openExpenseModal(editTxId = null) {
      const bal = calculateAllBalances();
      document.getElementById('exp-cash-avail').textContent = formatMoney(bal.cashBalance);

      const bankSelect = document.getElementById('exp-bank-id');
      const catSelect = document.getElementById('exp-category-id');
      const apRow = document.getElementById('exp-apartado-row');
      const apSelect = document.getElementById('exp-apartado-id');

      populateBankSelect(bankSelect);
      populateCategorySelect(catSelect, 'cat-general');

      if (false) {
        apRow.classList.remove('hidden');
        apSelect.innerHTML = '<option value="">Ninguno (solo categoría)</option>';
        state.apartados.forEach(ap => {
          const opt = document.createElement('option');
          opt.value = ap.id;
          opt.textContent = ap.name;
          apSelect.appendChild(opt);
        });
      } else {
        apRow.classList.add('hidden');
      }

      document.getElementById('ai-detected-badge').classList.add('hidden');
      manualCategoryOverridden = false;

      if (editTxId) {
        const tx = state.transactions.find(t => t.id === editTxId);
        if (!tx) return;
        document.getElementById('modal-expense-title').textContent = 'Editar Gasto';
        document.getElementById('exp-edit-id').value = tx.id;
        document.getElementById('exp-name').value = tx.name;
        document.getElementById('exp-amount').value = tx.amount;
        document.getElementById('exp-date').value = tx.date || getTodayISO();
        document.querySelector(`input[name="exp-method"][value="${tx.method || 'card'}"]`).checked = true;
        if (tx.bankId) bankSelect.value = tx.bankId;
        if (tx.categoryId) catSelect.value = tx.categoryId;
        document.getElementById('exp-person').value = tx.person || '';
        if (tx.apartadoId && state.apartados.length > 0) apSelect.value = tx.apartadoId;
        manualCategoryOverridden = true;
      } else {
        document.getElementById('modal-expense-title').textContent = 'Registrar Gasto';
        document.getElementById('exp-edit-id').value = '';
        document.getElementById('exp-name').value = '';
        document.getElementById('exp-person').value = '';
        document.getElementById('exp-amount').value = '';
        document.getElementById('exp-date').value = getTodayISO();
        const lastAcc = state.preferences.lastExpenseAccount || '';
        if (lastAcc === 'cash') {
          document.querySelector('input[name="exp-method"][value="cash"]').checked = true;
        } else {
          document.querySelector('input[name="exp-method"][value="card"]').checked = true;
          if (lastAcc && state.banks.some(b => b.id === lastAcc)) bankSelect.value = lastAcc;
        }
        if (state.apartados.length > 0) apSelect.value = '';
      }

      toggleExpenseBankRow();
      toggleExpensePersonRow();
      renderExpenseAccountChips();
      if (window.syncDateWheel) syncDateWheel('exp-date');
      openModal('modal-expense');
      setTimeout(() => document.getElementById('exp-name').focus(), 80);
    }

    function toggleExpenseBankRow() {
      renderExpenseAccountChips();
    }

    function handleExpenseSubmit(e) {
      e.preventDefault();
      const editId = document.getElementById('exp-edit-id').value;
      const categoryId = document.getElementById('exp-category-id').value;
      const isTransfer = categoryId === 'cat-transferencias';
      const person = isTransfer ? document.getElementById('exp-person').value.trim().slice(0, 60) : '';
      const name = document.getElementById('exp-name').value.trim() || (isTransfer && person ? `Transferencia a ${person}` : '');
      const amount = parseFloat(document.getElementById('exp-amount').value);
      const date = document.getElementById('exp-date').value || getTodayISO();
      const method = document.querySelector('input[name="exp-method"]:checked').value;
      const bankId = method === 'card' ? (document.getElementById('exp-bank-id').value || state.banks[0]?.id) : null;
      const apartadoId = false ? (document.getElementById('exp-apartado-id').value || null) : null;

      if (isTransfer && !person) {
        showToast('¿A quién le pasaste el dinero?');
        document.getElementById('exp-person').focus();
        return;
      }
      if (!name || isNaN(amount) || amount <= 0) return;

      if (manualCategoryOverridden && categoryId) {
        const normPhrase = normalizeText(name);
        if (normPhrase.length >= 2) {
          state.aiLearnedRules[normPhrase] = categoryId;
        }
      }

      let savedTxId = editId || null;
      if (editId) {
        const existing = state.transactions.find(t => t.id === editId);
        if (existing) {
          existing.name = name;
          existing.amount = amount;
          existing.date = date;
          existing.method = method;
          existing.bankId = bankId;
          existing.categoryId = categoryId;
          existing.apartadoId = apartadoId;
          existing.person = person;
        }
        showToast('Gasto actualizado');
      } else {
        savedTxId = 'tx-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
        state.transactions.push({
          id: savedTxId,
          type: 'expense',
          name,
          amount,
          date,
          method,
          bankId,
          categoryId,
          apartadoId,
          person,
          timestamp: Date.now()
        });
        showToast(isTransfer ? `Transferencia a ${person} de ${formatMoney(amount)} registrada` : `Gasto de ${formatMoney(amount)} registrado`);
      }

      state.preferences.lastExpenseAccount = method === 'cash' ? 'cash' : (bankId || '');
      markSaveFeedback(savedTxId, [method === 'cash' ? 'cash' : bankId]);
      saveState();
      renderAll();
      closeModal('modal-expense');
      if (method === 'cash') warnIfCashNegative(null);
    }

    function openIncomeModal(editTxId = null) {
      const bankSelect = document.getElementById('inc-bank-id');
      populateBankSelect(bankSelect);

      if (editTxId) {
        const tx = state.transactions.find(t => t.id === editTxId);
        if (!tx) return;
        document.getElementById('modal-income-title').textContent = 'Editar Ingreso';
        document.getElementById('inc-edit-id').value = tx.id;
        document.getElementById('inc-name').value = tx.name;
        document.getElementById('inc-amount').value = tx.amount;
        document.getElementById('inc-date').value = tx.date || getTodayISO();
        document.querySelector(`input[name="inc-method"][value="${tx.method || 'card'}"]`).checked = true;
        if (tx.bankId) bankSelect.value = tx.bankId;
      } else {
        document.getElementById('modal-income-title').textContent = 'Registrar Ingreso';
        document.getElementById('inc-edit-id').value = '';
        document.getElementById('inc-name').value = 'Ingreso';
        document.getElementById('inc-amount').value = '';
        document.getElementById('inc-date').value = getTodayISO();
        document.querySelector('input[name="inc-method"][value="card"]').checked = true;
      }

      toggleIncomeBankRow();
      if (window.syncDateWheel) syncDateWheel('inc-date');
      openModal('modal-income');
      setTimeout(() => document.getElementById('inc-amount').focus(), 80);
    }

    function toggleIncomeBankRow() {
      const method = document.querySelector('input[name="inc-method"]:checked')?.value || 'card';
      const bankRow = document.getElementById('inc-bank-row');
      if (method === 'cash') {
        bankRow.classList.add('hidden');
      } else {
        bankRow.classList.remove('hidden');
      }
    }

    function handleIncomeSubmit(e) {
      e.preventDefault();
      const editId = document.getElementById('inc-edit-id').value;
      const name = document.getElementById('inc-name').value.trim() || 'Ingreso';
      const amount = parseFloat(document.getElementById('inc-amount').value);
      const date = document.getElementById('inc-date').value || getTodayISO();
      const method = document.querySelector('input[name="inc-method"]:checked').value;
      const bankId = method === 'card' ? (document.getElementById('inc-bank-id').value || state.banks[0]?.id) : null;

      if (isNaN(amount) || amount <= 0) return;

      let savedTxId = editId || null;
      if (editId) {
        const existing = state.transactions.find(t => t.id === editId);
        if (existing) {
          existing.name = name;
          existing.amount = amount;
          existing.date = date;
          existing.method = method;
          existing.bankId = bankId;
        }
        showToast('Ingreso actualizado');
      } else {
        savedTxId = 'tx-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
        state.transactions.push({
          id: savedTxId,
          type: 'income',
          name,
          amount,
          date,
          method,
          bankId,
          timestamp: Date.now()
        });
        showToast(`+${formatMoney(amount)} sumados a tu saldo`);
      }

      markSaveFeedback(savedTxId, [method === 'cash' ? 'cash' : bankId]);
      saveState();
      renderAll();
      closeModal('modal-income');
    }

    function openWithdrawModal(editTxId = null) {
      populateBankSelect(document.getElementById('with-bank-id'));
      if (editTxId) {
        const tx = state.transactions.find(t => t.id === editTxId);
        if (!tx) return;
        document.getElementById('modal-withdraw-title').textContent = 'Editar Retiro';
        document.getElementById('btn-withdraw-submit').textContent = 'Guardar Cambios';
        document.getElementById('with-edit-id').value = tx.id;
        if (tx.bankId) document.getElementById('with-bank-id').value = tx.bankId;
        document.getElementById('with-amount').value = tx.amount;
        document.getElementById('with-date').value = tx.date || getTodayISO();
        document.getElementById('with-note').value = tx.name === 'Retiro de efectivo' ? '' : (tx.name || '');
      } else {
        document.getElementById('modal-withdraw-title').textContent = 'Retirar Efectivo';
        document.getElementById('btn-withdraw-submit').textContent = 'Confirmar Retiro';
        document.getElementById('with-edit-id').value = '';
        document.getElementById('with-amount').value = '';
        document.getElementById('with-date').value = getTodayISO();
        document.getElementById('with-note').value = '';
      }
      if (window.syncDateWheel) syncDateWheel('with-date');
      openModal('modal-withdraw');
      setTimeout(() => document.getElementById('with-amount').focus(), 80);
    }

    function handleWithdrawSubmit(e) {
      e.preventDefault();
      const editId = document.getElementById('with-edit-id').value;
      const bankId = document.getElementById('with-bank-id').value || state.banks[0]?.id;
      const amount = parseFloat(document.getElementById('with-amount').value);
      const date = document.getElementById('with-date').value || getTodayISO();
      const note = document.getElementById('with-note').value.trim() || 'Retiro de efectivo';

      if (isNaN(amount) || amount <= 0) return;

      if (editId) {
        const existing = state.transactions.find(t => t.id === editId);
        if (existing) Object.assign(existing, { name: note, amount, date, bankId });
        markSaveFeedback(editId, [bankId, 'cash']);
        saveState();
        renderAll();
        closeModal('modal-withdraw');
        showToast('Retiro actualizado');
        return;
      }

      const savedTxId = 'tx-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
      state.transactions.push({
        id: savedTxId,
        type: 'withdraw',
        name: note,
        amount,
        date,
        bankId,
        timestamp: Date.now()
      });

      markSaveFeedback(savedTxId, [bankId, 'cash']);
      saveState();
      renderAll();
      closeModal('modal-withdraw');
      showToast(`Retiro de ${formatMoney(amount)} pasado a efectivo`);
    }

    function openTransferModal(editTxId = null) {
      if (state.banks.length < 2 && !editTxId) {
        showToast('Agrega al menos 2 bancos para transferir');
        return;
      }
      const fromSel = document.getElementById('tr-from-bank');
      const toSel = document.getElementById('tr-to-bank');
      populateBankSelect(fromSel, state.banks[0]?.id);
      populateBankSelect(toSel, state.banks[1]?.id || state.banks[0]?.id);
      if (editTxId) {
        const tx = state.transactions.find(t => t.id === editTxId);
        if (!tx) return;
        document.getElementById('modal-transfer-title').textContent = 'Editar Transferencia';
        document.getElementById('btn-transfer-submit').textContent = 'Guardar Cambios';
        document.getElementById('tr-edit-id').value = tx.id;
        if (tx.fromBankId) fromSel.value = tx.fromBankId;
        if (tx.toBankId) toSel.value = tx.toBankId;
        document.getElementById('tr-amount').value = tx.amount;
        document.getElementById('tr-date').value = tx.date || getTodayISO();
      } else {
        document.getElementById('modal-transfer-title').textContent = 'Transferir entre Bancos';
        document.getElementById('btn-transfer-submit').textContent = 'Confirmar Transferencia';
        document.getElementById('tr-edit-id').value = '';
        document.getElementById('tr-amount').value = '';
        document.getElementById('tr-date').value = getTodayISO();
      }
      if (window.syncDateWheel) syncDateWheel('tr-date');
      openModal('modal-transfer');
    }

    function handleTransferSubmit(e) {
      e.preventDefault();
      const editId = document.getElementById('tr-edit-id').value;
      const fromBankId = document.getElementById('tr-from-bank').value;
      const toBankId = document.getElementById('tr-to-bank').value;
      const amount = parseFloat(document.getElementById('tr-amount').value);
      const date = document.getElementById('tr-date').value || getTodayISO();

      if (fromBankId === toBankId) {
        showToast('Elige dos bancos diferentes');
        return;
      }
      if (isNaN(amount) || amount <= 0) return;

      const fromBank = state.banks.find(b => b.id === fromBankId);
      const toBank = state.banks.find(b => b.id === toBankId);

      if (editId) {
        const existing = state.transactions.find(t => t.id === editId);
        if (existing) {
          Object.assign(existing, {
            name: `Transferencia: ${fromBank?.name || ''} a ${toBank?.name || ''}`,
            amount, date, fromBankId, toBankId
          });
        }
        markSaveFeedback(editId, [fromBankId, toBankId]);
        saveState();
        renderAll();
        closeModal('modal-transfer');
        showToast('Transferencia actualizada');
        return;
      }

      const savedTxId = 'tx-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
      state.transactions.push({
        id: savedTxId,
        type: 'transfer',
        name: `Transferencia: ${fromBank?.name || ''} a ${toBank?.name || ''}`,
        amount,
        date,
        fromBankId,
        toBankId,
        timestamp: Date.now()
      });

      markSaveFeedback(savedTxId, [fromBankId, toBankId]);
      saveState();
      renderAll();
      closeModal('modal-transfer');
      showToast('Transferencia entre bancos registrada');
    }

    function openBankModal(bankId = null) {
      const delBtn = document.getElementById('btn-delete-bank');
      if (bankId) {
        const bank = state.banks.find(b => b.id === bankId);
        if (!bank) return;
        document.getElementById('modal-bank-title').textContent = 'Editar Banco / Tarjeta';
        document.getElementById('bank-edit-id').value = bank.id;
        document.getElementById('bank-name').value = bank.name;
        document.getElementById('bank-initial').value = bank.initialBalance;
        document.getElementById('bank-color').value = bank.color || '#3b82f6';
        delBtn.classList.toggle('hidden', state.banks.length <= 1);
      } else {
        document.getElementById('modal-bank-title').textContent = 'Agregar Banco / Tarjeta';
        document.getElementById('bank-edit-id').value = '';
        document.getElementById('bank-name').value = '';
        document.getElementById('bank-initial').value = '0';
        document.getElementById('bank-color').value = '#3b82f6';
        delBtn.classList.add('hidden');
      }
      openModal('modal-bank');
    }

    function handleBankSubmit(e) {
      e.preventDefault();
      const editId = document.getElementById('bank-edit-id').value;
      const name = document.getElementById('bank-name').value.trim();
      const initialBalance = parseFloat(document.getElementById('bank-initial').value) || 0;
      const color = document.getElementById('bank-color').value;

      if (!name) return;

      if (editId) {
        const bank = state.banks.find(b => b.id === editId);
        if (bank) {
          bank.name = name;
          bank.initialBalance = initialBalance;
          bank.color = color;
        }
        showToast('Cuenta actualizada');
      } else {
        state.banks.push({
          id: 'bank-' + Date.now(),
          name,
          initialBalance,
          color
        });
        showToast('Nuevo banco agregado');
      }

      saveState();
      renderAll();
      closeModal('modal-bank');
    }

    function deleteCurrentBank() {
      const id = document.getElementById('bank-edit-id').value;
      if (!id || state.banks.length <= 1) return;
      const bank = state.banks.find(b => b.id === id);
      const bal = calculateAllBalances();
      const current = bal.bankBalances[id] || 0;
      if (!confirm(`¿Eliminar "${bank?.name || 'esta cuenta'}"?\n\nSu saldo actual de ${formatMoney(current)} dejará de contar en tu total y sus movimientos pasarán a otra cuenta.`)) return;
      state.banks = state.banks.filter(b => b.id !== id);
      const fallbackId = state.banks[0].id;
      state.transactions.forEach(tx => {
        if (tx.bankId === id) tx.bankId = fallbackId;
        if (tx.fromBankId === id) tx.fromBankId = fallbackId;
        if (tx.toBankId === id) tx.toBankId = fallbackId;
      });
      saveState();
      renderAll();
      closeModal('modal-bank');
      showToast('Banco eliminado');
    }

    function openApartadoModal(apId = null) {
      const delBtn = document.getElementById('btn-delete-apartado');
      if (apId) {
        const ap = state.apartados.find(a => a.id === apId);
        if (!ap) return;
        document.getElementById('modal-apartado-title').textContent = 'Editar Apartado';
        document.getElementById('ap-edit-id').value = ap.id;
        document.getElementById('ap-name').value = ap.name;
        document.getElementById('ap-budget').value = ap.budget;
        delBtn.classList.remove('hidden');
      } else {
        document.getElementById('modal-apartado-title').textContent = 'Nuevo Apartado';
        document.getElementById('ap-edit-id').value = '';
        document.getElementById('ap-name').value = '';
        document.getElementById('ap-budget').value = '';
        delBtn.classList.add('hidden');
      }
      openModal('modal-apartado');
    }

    function handleApartadoSubmit(e) {
      e.preventDefault();
      const editId = document.getElementById('ap-edit-id').value;
      const name = document.getElementById('ap-name').value.trim();
      const budget = parseFloat(document.getElementById('ap-budget').value);

      if (!name || isNaN(budget) || budget <= 0) return;

      if (editId) {
        const ap = state.apartados.find(a => a.id === editId);
        if (ap) {
          ap.name = name;
          ap.budget = budget;
        }
        showToast('Apartado actualizado');
      } else {
        state.apartados.push({
          id: 'ap-' + Date.now(),
          name,
          budget
        });
        showToast('Apartado creado');
      }

      saveState();
      renderAll();
      closeModal('modal-apartado');
    }

    function deleteCurrentApartado() {
      const id = document.getElementById('ap-edit-id').value;
      if (!id) return;
      state.apartados = state.apartados.filter(a => a.id !== id);
      state.transactions.forEach(tx => {
        if (tx.apartadoId === id) tx.apartadoId = null;
      });
      saveState();
      renderAll();
      closeModal('modal-apartado');
      showToast('Apartado eliminado');
    }

    function openCategoryModal() {
      document.getElementById('cat-name').value = '';
      document.getElementById('cat-color').value = '#10b981';
      document.getElementById('cat-keywords').value = '';
      openModal('modal-category');
    }

    function handleCategorySubmit(e) {
      e.preventDefault();
      const name = document.getElementById('cat-name').value.trim();
      const color = document.getElementById('cat-color').value;
      const keywords = document.getElementById('cat-keywords').value
        .split(',')
        .map(k => k.trim().toLowerCase())
        .filter(Boolean);

      if (!name) return;
      const newCat = {
        id: 'cat-' + Date.now(),
        name,
        color,
        keywords
      };
      state.categories.push(newCat);
      saveState();

      const expCatSel = document.getElementById('exp-category-id');
      if (expCatSel) {
        populateCategorySelect(expCatSel, newCat.id);
        manualCategoryOverridden = true;
        toggleExpensePersonRow();
      }

      populateFilterDropdowns();
      closeModal('modal-category');
      showToast(`Categoría "${name}" creada`);
    }

    // =========================================================
    // TAB 2: MOVIMIENTOS & FILTERS
    // =========================================================
    let filterDropdownsSig = '';
    function populateFilterDropdowns() {
      const accSel = document.getElementById('mov-account-filter');
      const catSel = document.getElementById('mov-category-filter');
      if (!accSel || !catSel) return;
      const sig = state.banks.map(b => b.id + ':' + b.name).join('|') + '#' +
        state.categories.map(c => c.id + ':' + c.name).join('|');
      if (sig === filterDropdownsSig && accSel.options.length) return;
      filterDropdownsSig = sig;

      const prevAcc = accSel.value || 'all';
      const prevCat = catSel.value || 'all';

      let accHtml = `
        <option value="all">Todas las cuentas</option>
        <option value="cash">Solo Efectivo</option>
        <option value="all_cards">Todas las tarjetas</option>
      `;
      state.banks.forEach(b => {
        accHtml += `<option value="${b.id}">${escapeHtml(b.name)}</option>`;
      });
      accSel.innerHTML = accHtml;
      if ([...accSel.options].some(o => o.value === prevAcc)) accSel.value = prevAcc;

      let catHtml = `<option value="all">Todas las categorías</option>`;
      state.categories.forEach(c => {
        catHtml += `<option value="${c.id}">${escapeHtml(c.name)}</option>`;
      });
      catSel.innerHTML = catHtml;
      if ([...catSel.options].some(o => o.value === prevCat)) catSel.value = prevCat;
    }

    function setDatePreset(preset) {
      state.preferences.datePreset = preset;
      state.preferences.exactDate = '';
      document.getElementById('mov-exact-date').value = '';
      document.getElementById('btn-clear-exact-date').classList.add('hidden');

      document.querySelectorAll('.date-preset-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.preset === preset);
      });
      saveState();
      renderTransactions();
    }

    function handleExactDateChange(isoDate) {
      state.preferences.exactDate = isoDate;
      state.preferences.datePreset = 'exact';
      document.querySelectorAll('.date-preset-btn').forEach(btn => btn.classList.remove('active'));
      document.getElementById('btn-clear-exact-date').classList.toggle('hidden', !isoDate);
      saveState();
      renderTransactions();
    }

    function clearExactDate() {
      setDatePreset('all');
    }

    function setTypeFilter(type) {
      state.preferences.typeFilter = type;
      document.querySelectorAll('.type-filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.type === type);
      });
      saveState();
      renderTransactions();
    }

    function renderTransactions() {
      const container = document.getElementById('transactions-list');
      if (!container) return;

      const search = normalizeText(document.getElementById('mov-search')?.value || '');
      const preset = state.preferences.datePreset || 'all';
      const exactDate = state.preferences.exactDate || '';
      const typeFilter = state.preferences.typeFilter || 'all';
      const accountFilter = document.getElementById('mov-account-filter')?.value || 'all';
      const categoryFilter = document.getElementById('mov-category-filter')?.value || 'all';

      const todayISO = getTodayISO();
      const yesterdayISO = getYesterdayISO();
      const sevenDaysISO = getDaysAgoISO(6);
      const monthStartISO = getMonthStartISO();

      const filtered = state.transactions.filter(tx => {
        const txDate = tx.date || todayISO;
        if (preset === 'exact' && exactDate && txDate !== exactDate) return false;
        if (preset === 'today' && txDate !== todayISO) return false;
        if (preset === 'yesterday' && txDate !== yesterdayISO) return false;
        if (preset === '7days' && (txDate < sevenDaysISO || txDate > todayISO)) return false;
        if (preset === 'month' && (txDate < monthStartISO || txDate > todayISO)) return false;

        if (typeFilter === 'expense' && tx.type !== 'expense') return false;
        if (typeFilter === 'income' && tx.type !== 'income') return false;
        if (typeFilter === 'transfer' && tx.type !== 'withdraw' && tx.type !== 'transfer') return false;

        if (accountFilter === 'cash') {
          if (tx.method !== 'cash' && tx.type !== 'withdraw') return false;
        } else if (accountFilter === 'all_cards') {
          if (tx.method === 'cash') return false;
        } else if (accountFilter !== 'all') {
          const matchesBank = tx.bankId === accountFilter || tx.fromBankId === accountFilter || tx.toBankId === accountFilter;
          if (!matchesBank) return false;
        }

        if (categoryFilter !== 'all') {
          if (tx.type !== 'expense' || tx.categoryId !== categoryFilter) return false;
        }

        if (search) {
          const cat = state.categories.find(c => c.id === tx.categoryId);
          const bankNames = [tx.bankId, tx.fromBankId, tx.toBankId]
            .map(id => state.banks.find(b => b.id === id)?.name || '')
            .join(' ');
          const haystack = normalizeText(`${tx.name} ${tx.person || ''} ${cat?.name || ''} ${bankNames} ${formatShortDate(txDate)}`);
          if (!haystack.includes(search)) return false;
        }

        return true;
      });

      let sumIncome = 0;
      let sumSpent = 0;
      filtered.forEach(tx => {
        const amt = Number(tx.amount) || 0;
        if (tx.type === 'income') sumIncome += amt;
        if (tx.type === 'expense') sumSpent += amt;
      });

      animateMoney('mov-sum-income', sumIncome);
      animateMoney('mov-sum-spent', sumSpent);
      animateMoney('mov-sum-net', sumIncome - sumSpent);
      document.getElementById('mov-count-badge').textContent = `${filtered.length} ${filtered.length === 1 ? 'registro' : 'registros'}`;
      updateMovFilterCount();

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="card text-center" style="padding: 28px 16px;">
            <div class="text-sm font-bold c-secondary">No hay movimientos para mostrar</div>
            <div class="text-xs c-muted" style="margin-top: 4px;">Ajusta los filtros o registra un gasto o ingreso nuevo.</div>
          </div>
        `;
        return;
      }

      container.innerHTML = '';
      const sorted = [...filtered].sort((a, b) => {
        if ((a.date || '') !== (b.date || '')) return (b.date || '').localeCompare(a.date || '');
        return (b.timestamp || 0) - (a.timestamp || 0);
      });

      let lastDay = '';
      const frag = document.createDocumentFragment();
      sorted.forEach(tx => {
        const txDay = tx.date || todayISO;
        if (txDay !== lastDay) {
          lastDay = txDay;
          const title = document.createElement('div');
          title.className = 'day-group-title';
          title.textContent = txDay === todayISO ? 'Hoy' : txDay === yesterdayISO ? 'Ayer' : formatShortDate(txDay);
          frag.appendChild(title);
        }
        const dateStr = formatShortDate(txDay);
        let badgeColor = 'var(--text-muted)';
        let subtitle = '';
        let amountStr = '';
        let amountColor = 'var(--text-primary)';
        let canEdit = false;
        let displayName = tx.name;

        if (tx.type === 'expense') {
          const cat = state.categories.find(c => c.id === tx.categoryId);
          const bank = state.banks.find(b => b.id === tx.bankId);
          badgeColor = cat?.color || 'var(--accent)';
          const accLabel = tx.method === 'cash' ? 'Efectivo' : (bank?.name || 'Tarjeta');
          if (tx.categoryId === 'cat-transferencias' && tx.person) {
            displayName = `Transferencia a ${tx.person}`;
            const concept = tx.name && tx.name !== displayName ? ` · ${tx.name}` : '';
            subtitle = `${cat?.name || 'Transferencias'} · ${accLabel}${concept}`;
          } else {
            subtitle = `${cat?.name || 'General'} · ${accLabel}`;
          }
          amountStr = `-${formatMoney(tx.amount)}`;
          amountColor = 'var(--danger)';
          canEdit = true;
        } else if (tx.type === 'income') {
          const bank = state.banks.find(b => b.id === tx.bankId);
          badgeColor = 'var(--accent)';
          const accLabel = tx.method === 'cash' ? 'Efectivo' : (bank?.name || 'Tarjeta');
          subtitle = `Ingreso · ${accLabel}`;
          amountStr = `+${formatMoney(tx.amount)}`;
          amountColor = 'var(--accent)';
          canEdit = true;
        } else if (tx.type === 'withdraw') {
          const bank = state.banks.find(b => b.id === tx.bankId);
          badgeColor = 'var(--blue)';
          subtitle = `Retiro de ${bank?.name || 'Tarjeta'} a Efectivo`;
          amountStr = formatMoney(tx.amount);
          amountColor = 'var(--blue)';
          canEdit = true;
        } else {
          badgeColor = 'var(--blue)';
          subtitle = `Movimiento entre bancos`;
          amountStr = formatMoney(tx.amount);
          amountColor = 'var(--blue)';
          canEdit = true;
        }

        const editBtnHtml = canEdit
          ? `<button type="button" onclick="${tx.type === 'expense' ? `openExpenseModal('${tx.id}')` : tx.type === 'income' ? `openIncomeModal('${tx.id}')` : tx.type === 'withdraw' ? `openWithdrawModal('${tx.id}')` : `openTransferModal('${tx.id}')`}" class="btn-icon" style="width: 30px; height: 30px;" title="Editar" aria-label="Editar">
              <svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 20h9"></path>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
              </svg>
            </button>`
          : '';

        const row = document.createElement('div');
        row.className = 'card row-between gap-2';
        row.dataset.txId = tx.id;
        row.style.padding = '12px 14px';
        const movView = document.getElementById('view-movimientos');
        /* Con modal abierto el resaltado espera al cierre (flushSaveFeedback) */
        if (pendingNewTxId && tx.id === pendingNewTxId && movView && !movView.classList.contains('hidden') && !isModalOpen()) {
          if (!prefersReducedMotion()) row.classList.add('tx-new');
          const shownId = pendingNewTxId;
          setTimeout(() => { if (pendingNewTxId === shownId) pendingNewTxId = null; }, 700);
        }
        row.innerHTML = `
          <div class="row gap-2 min-w-0">
            <span style="width: 10px; height: 10px; border-radius: 999px; background-color: ${escapeHtml(badgeColor)}; flex-shrink: 0;"></span>
            <div class="min-w-0">
              <div class="text-sm font-bold c-primary truncate">${escapeHtml(displayName)}</div>
              <div class="text-xs c-secondary truncate" style="margin-top: 2px;">${escapeHtml(subtitle)}</div>
            </div>
          </div>
          <div class="row gap-1 shrink-0">
            <span class="text-sm font-extrabold tabular-nums" style="color: ${amountColor}; margin-right: 4px;">${amountStr}</span>
            ${editBtnHtml}
            <button type="button" onclick="deleteTransaction('${tx.id}')" class="btn-icon" style="width: 30px; height: 30px;" title="Eliminar" aria-label="Eliminar">
              <svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                <path d="M10 11v6"></path>
                <path d="M14 11v6"></path>
              </svg>
            </button>
          </div>
        `;
        frag.appendChild(row);
      });
      container.appendChild(frag);
    }

    function deleteTransaction(id) {
      const tx = state.transactions.find(t => t.id === id);
      if (!confirm(`¿Eliminar "${tx?.name || 'este movimiento'}" de ${formatMoney(tx?.amount || 0)}? Tu saldo se actualizará.`)) return;
      const finish = () => {
        state.transactions = state.transactions.filter(t => t.id !== id);
        saveState();
        renderAll();
        showToast('Movimiento eliminado y saldo actualizado');
      };
      const row = document.querySelector(`[data-tx-id="${String(id).replace(/"/g, '')}"]`);
      if (!row || prefersReducedMotion() || row.dataset.deleting) { finish(); return; }
      row.dataset.deleting = '1';
      row.style.height = row.offsetHeight + 'px';
      row.classList.add('tx-leaving');
      requestAnimationFrame(() => {
        row.style.opacity = '0';
        row.style.transform = 'translateX(26px) scale(0.98)';
        row.style.height = '0px';
        row.style.paddingTop = '0px';
        row.style.paddingBottom = '0px';
        row.style.marginTop = '0px';
        row.style.marginBottom = '0px';
      });
      setTimeout(finish, 330);
    }

    // =========================================================
    // TAB 3: MANDADO & SMART QUANTITY PANTRY
    // =========================================================
    function toggleManualPantryForm() {
      const form = document.getElementById('pantry-manual-form');
      form.classList.toggle('hidden');
      if (!form.classList.contains('hidden')) {
        if (!prefersReducedMotion()) {
          form.classList.remove('form-enter');
          void form.offsetWidth;
          form.classList.add('form-enter');
          form.addEventListener('animationend', () => form.classList.remove('form-enter'), { once: true });
        }
        document.getElementById('manual-pantry-name').focus();
      }
    }

    function adjustManualQty(delta) {
      const input = document.getElementById('manual-pantry-qty');
      const current = parseFloat(input.value) || 0;
      const next = Math.max(0.5, Math.round((current + delta) * 100) / 100);
      input.value = next;
    }

    function handleManualPantrySubmit(e) {
      e.preventDefault();
      const name = document.getElementById('manual-pantry-name').value.trim();
      const qty = parseFloat(document.getElementById('manual-pantry-qty').value);
      const unit = document.getElementById('manual-pantry-unit').value;
      const status = document.querySelector('input[name="manual-pantry-status"]:checked').value;

      if (!name || isNaN(qty) || qty <= 0) return;
      upsertPantryItem(name, qty, unit, status, 'add');
      document.getElementById('manual-pantry-name').value = '';
      document.getElementById('manual-pantry-qty').value = '1';
      document.getElementById('pantry-manual-form').classList.add('hidden');
      saveState();
      renderPantry();
      showToast(`"${capitalizeFirst(name)}" agregado`);
    }

    function parseQuantityAndName(segment) {
      let s = segment.trim();
      let qty = 1;
      let unit = '';

      const numMatch = s.match(/^(\d+(?:[.,]\d+)?)\s*(pzas?|piezas?|kg|kilos?|l|litros?|paq|paquetes?)?\s+(?:de\s+)?(.+)$/i);
      if (numMatch) {
        qty = parseFloat(numMatch[1].replace(',', '.')) || 1;
        const rawUnit = (numMatch[2] || '').toLowerCase();
        if (rawUnit.startsWith('pza') || rawUnit.startsWith('pieza')) unit = 'pzas';
        else if (rawUnit.startsWith('kg') || rawUnit.startsWith('kilo')) unit = 'kg';
        else if (rawUnit === 'l' || rawUnit.startsWith('litro')) unit = 'L';
        else if (rawUnit.startsWith('paq')) unit = 'paq';
        s = numMatch[3].trim();
      } else {
        const wordNumbers = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10 };
        const wordMatch = s.match(/^(un|una|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)\s+(.+)$/i);
        if (wordMatch) {
          qty = wordNumbers[wordMatch[1].toLowerCase()] || 1;
          s = wordMatch[2].trim();
        }
      }

      s = s.replace(/^(el|la|los|las|de)\s+/i, '').trim();
      return { name: s, qty, unit };
    }

    function handleSmartPantryForm(e) {
      e.preventDefault();
      const input = document.getElementById('pantry-smart-input');
      const raw = input.value.trim();
      if (!raw) return;

      const norm = normalizeText(raw);
      let action = 'to_buy';
      let body = raw;

      const consumePrefixes = ['comimos', 'comi', 'me comi', 'nos comimos', 'use', 'usamos', 'gaste', 'gastamos', 'consumimos', 'agarre', 'agarramos'];
      const buyPrefixes = ['compramos', 'compre', 'ya compre', 'ya compramos', 'trajimos', 'traje', 'surtimos', 'surtí', 'tengo', 'hay'];
      const emptyPrefixes = ['ya no tengo', 'ya no hay', 'se acabo', 'se acabaron', 'se termino', 'se terminaron', 'sin'];
      const needPrefixes = ['faltan', 'falta', 'me falta', 'me faltan', 'necesito', 'necesitamos', 'comprar', 'traer'];
      const setLeftPrefixes = ['quedan', 'queda'];

      const stripPrefix = (list) => {
        for (const p of list) {
          const rx = new RegExp(`^${p}\\b\\s*`, 'i');
          if (rx.test(norm)) {
            body = raw.split(/\s+/).slice(p.split(' ').length).join(' ').trim();
            return true;
          }
        }
        return false;
      };

      if (stripPrefix(emptyPrefixes)) action = 'empty';
      else if (stripPrefix(setLeftPrefixes)) action = 'set_left';
      else if (stripPrefix(consumePrefixes)) action = 'consume';
      else if (stripPrefix(needPrefixes)) action = 'to_buy';
      else if (stripPrefix(buyPrefixes)) action = 'buy';

      const parts = body.split(/,|\by\b|\be\b/gi).map(p => p.trim()).filter(Boolean);
      const feedbackMessages = [];

      parts.forEach(part => {
        const { name, qty, unit } = parseQuantityAndName(part);
        if (!name || name.length < 2) return;

        if (action === 'consume') {
          const res = consumeFromHome(name, qty);
          feedbackMessages.push(res);
        } else if (action === 'buy') {
          upsertPantryItem(name, qty, unit, 'in_home', 'add');
          deductFromToBuy(name, qty);
          feedbackMessages.push(`+${formatQty(qty)} ${name} en casa`);
        } else if (action === 'empty') {
          markItemEmptyByName(name);
          feedbackMessages.push(`${capitalizeFirst(name)} pasó a Por comprar`);
        } else if (action === 'set_left') {
          upsertPantryItem(name, qty, unit, 'in_home', 'set');
          feedbackMessages.push(`Quedan ${formatQty(qty)} ${name}`);
        } else {
          upsertPantryItem(name, qty, unit, 'to_buy', 'add');
          feedbackMessages.push(`${formatQty(qty)} ${name} en Por comprar`);
        }
      });

      input.value = '';
      saveState();
      renderPantry();
      showToast(feedbackMessages.slice(0, 2).join(' · ') || 'Despensa actualizada');
    }

    function findPantryMatch(name, statusFilter = null) {
      const target = normalizeText(name);
      const singular = target.endsWith('s') && target.length > 3 ? target.slice(0, -1) : target;

      return state.pantry.find(item => {
        if (statusFilter && item.status !== statusFilter) return false;
        const itemNorm = normalizeText(item.name);
        const itemSing = itemNorm.endsWith('s') && itemNorm.length > 3 ? itemNorm.slice(0, -1) : itemNorm;
        return itemNorm === target || itemSing === singular;
      });
    }

    function upsertPantryItem(name, qty, unit, status, mode = 'add') {
      const existing = findPantryMatch(name, status);
      if (existing) {
        if (mode === 'set') existing.qty = qty;
        else existing.qty = Math.round(((Number(existing.qty) || 0) + qty) * 100) / 100;
        if (unit) existing.unit = unit;
        existing.updatedAt = Date.now();
      } else {
        state.pantry.unshift({
          id: 'p-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          name: capitalizeFirst(name),
          qty: qty || 1,
          unit: unit || '',
          status,
          updatedAt: Date.now()
        });
      }
    }

    function deductFromToBuy(name, boughtQty) {
      const match = findPantryMatch(name, 'to_buy');
      if (!match) return;
      const rem = (Number(match.qty) || 1) - boughtQty;
      if (rem <= 0) {
        state.pantry = state.pantry.filter(p => p.id !== match.id);
      } else {
        match.qty = Math.round(rem * 100) / 100;
      }
    }

    function consumeFromHome(name, usedQty) {
      const match = findPantryMatch(name, 'in_home');
      if (!match) {
        upsertPantryItem(name, 1, '', 'to_buy', 'set');
        return `No había ${name} en casa; agregado a Por comprar`;
      }
      const remaining = Math.round(((Number(match.qty) || 0) - usedQty) * 100) / 100;
      if (remaining <= 0) {
        match.qty = 1;
        match.status = 'to_buy';
        match.updatedAt = Date.now();
        return `Se acabó ${match.name}, pasó a Por comprar`;
      } else {
        match.qty = remaining;
        match.updatedAt = Date.now();
        const unitTxt = match.unit ? ` ${match.unit}` : '';
        return `Quedan ${formatQty(remaining)}${unitTxt} de ${match.name}`;
      }
    }

    function markItemEmptyByName(name) {
      const inHome = findPantryMatch(name, 'in_home');
      if (inHome) {
        inHome.status = 'to_buy';
        inHome.qty = 1;
        inHome.updatedAt = Date.now();
      } else {
        upsertPantryItem(name, 1, '', 'to_buy', 'set');
      }
    }

    function stepPantryQty(id, delta) {
      const item = state.pantry.find(p => p.id === id);
      if (!item) return;
      const next = Math.round(((Number(item.qty) || 0) + delta) * 100) / 100;
      const captures = next <= 0 ? capturePantryCards([item]) : [];
      let movedTo = null;
      if (next <= 0) {
        if (item.status === 'in_home') {
          item.status = 'to_buy';
          item.qty = 1;
          movedTo = 'to_buy';
          showToast(`Se acabó ${item.name}, pasó a Por comprar`);
        } else {
          state.pantry = state.pantry.filter(p => p.id !== id);
          showToast(`${item.name} quitado de la lista`);
        }
      } else {
        item.qty = next;
      }
      saveState();
      renderPantry();
      if (movedTo) playPantryMove(captures, movedTo);
      else if (next <= 0) captures.forEach(cap => flyPantryGhost(cap, 'up', 0));
    }

    function markSingleItemBought(id) {
      const item = state.pantry.find(p => p.id === id);
      if (!item) return;
      const captures = capturePantryCards([item]);
      const qty = Number(item.qty) || 1;
      const unit = item.unit || '';
      const name = item.name;
      state.pantry = state.pantry.filter(p => p.id !== id);
      upsertPantryItem(name, qty, unit, 'in_home', 'add');
      saveState();
      renderPantry();
      playPantryMove(captures, 'in_home');
      showToast(`${name} agregado a En casa`);
    }

    function markSingleItemEmpty(id) {
      const item = state.pantry.find(p => p.id === id);
      if (!item) return;
      const captures = capturePantryCards([item]);
      const name = item.name;
      const unit = item.unit || '';
      state.pantry = state.pantry.filter(p => p.id !== id);
      upsertPantryItem(name, 1, unit, 'to_buy', 'set');
      saveState();
      renderPantry();
      playPantryMove(captures, 'to_buy');
      showToast(`${name} pasó a Por comprar`);
    }

    function markAllToBuyAsBought() {
      const toBuyItems = state.pantry.filter(p => p.status === 'to_buy');
      if (toBuyItems.length === 0) return;
      const captures = capturePantryCards(toBuyItems);
      toBuyItems.forEach(item => {
        state.pantry = state.pantry.filter(p => p.id !== item.id);
        upsertPantryItem(item.name, Number(item.qty) || 1, item.unit || '', 'in_home', 'add');
      });
      saveState();
      renderPantry();
      playPantryMove(captures, 'in_home');
      showToast('Todos los productos pasaron a En casa');
    }

    function openPantryItemModal(id, focusConsume = false) {
      const item = state.pantry.find(p => p.id === id);
      if (!item) return;
      document.getElementById('edit-pantry-id').value = item.id;
      document.getElementById('modal-pantry-title').textContent = item.name;
      document.getElementById('edit-pantry-name').value = item.name;
      document.getElementById('edit-pantry-qty').value = item.qty;
      document.getElementById('edit-pantry-unit').value = item.unit || '';
      document.querySelector(`input[name="edit-pantry-status"][value="${item.status}"]`).checked = true;

      const consumeBox = document.getElementById('pantry-consume-box');
      if (item.status === 'in_home') {
        consumeBox.classList.remove('hidden');
        document.getElementById('consume-pantry-qty').value = '1';
      } else {
        consumeBox.classList.add('hidden');
      }

      openModal('modal-pantry-item');
      if (focusConsume && item.status === 'in_home') {
        setTimeout(() => document.getElementById('consume-pantry-qty').focus(), 80);
      }
    }

    function applyPantryConsumption() {
      const id = document.getElementById('edit-pantry-id').value;
      const used = parseFloat(document.getElementById('consume-pantry-qty').value);
      const item = state.pantry.find(p => p.id === id);
      if (!item || isNaN(used) || used <= 0) return;

      const msg = consumeFromHome(item.name, used);
      saveState();
      renderPantry();
      closeModal('modal-pantry-item');
      showToast(msg);
    }

    function handleEditPantryItemSubmit(e) {
      e.preventDefault();
      const id = document.getElementById('edit-pantry-id').value;
      const item = state.pantry.find(p => p.id === id);
      if (!item) return;

      item.name = capitalizeFirst(document.getElementById('edit-pantry-name').value.trim());
      item.qty = parseFloat(document.getElementById('edit-pantry-qty').value) || 0;
      item.unit = document.getElementById('edit-pantry-unit').value;
      item.status = document.querySelector('input[name="edit-pantry-status"]:checked').value;
      item.updatedAt = Date.now();

      if (item.qty <= 0 && item.status === 'in_home') {
        item.status = 'to_buy';
        item.qty = 1;
      }

      saveState();
      renderPantry();
      closeModal('modal-pantry-item');
      showToast('Producto actualizado');
    }

    function deleteEditingPantryItem() {
      const id = document.getElementById('edit-pantry-id').value;
      state.pantry = state.pantry.filter(p => p.id !== id);
      saveState();
      renderPantry();
      closeModal('modal-pantry-item');
      showToast('Producto eliminado');
    }

    function openPantryCheckoutModal() {
      openExpenseModal();
      document.getElementById('exp-name').value = 'Compra de mandado';
      document.getElementById('exp-category-id').value = 'cat-mandado';
      manualCategoryOverridden = true;
      setTimeout(() => document.getElementById('exp-amount').focus(), 100);
    }

    // =========================================================
    // PANTRY SEARCH, FILTER & SORT
    // =========================================================
    function setMandadoSubtab(subtab) {
      state.preferences.mandadoSubtab = subtab;
      saveState();
      renderPantry();
    }

    function clearPantrySearch() {
      const input = document.getElementById('pantry-search-input');
      if (input) input.value = '';
      renderPantry();
    }

    function togglePantrySort() {
      state.preferences.pantrySortAlpha = !state.preferences.pantrySortAlpha;
      saveState();
      renderPantry();
      showToast(state.preferences.pantrySortAlpha ? 'Ordenado alfabéticamente A-Z' : 'Ordenado por más reciente');
    }

    function quickAddSearchedPantryItem(targetStatus) {
      const input = document.getElementById('pantry-search-input');
      const rawName = (input?.value || '').trim();
      if (!rawName) return;

      const parsed = parseQuantityAndName(rawName);
      const itemName = parsed.name || rawName;
      upsertPantryItem(itemName, parsed.qty || 1, parsed.unit || '', targetStatus, 'add');

      saveState();
      renderPantry();
      const labelDest = targetStatus === 'to_buy' ? 'Por comprar' : 'En casa';
      showToast(`"${capitalizeFirst(itemName)}" agregado a ${labelDest}`);
    }

    function renderPantry() {
      const rawSearch = (document.getElementById('pantry-search-input')?.value || '').trim();
      const normSearch = normalizeText(rawSearch);
      const subtab = state.preferences.mandadoSubtab || 'all';
      const sortAlpha = Boolean(state.preferences.pantrySortAlpha);

      const clearBtn = document.getElementById('btn-clear-pantry-search');
      if (clearBtn) clearBtn.classList.toggle('hidden', !rawSearch);

      const sortBtn = document.getElementById('btn-pantry-sort');
      if (sortBtn) {
        sortBtn.style.borderColor = sortAlpha ? 'var(--accent)' : 'var(--border-subtle)';
        sortBtn.style.color = sortAlpha ? 'var(--accent)' : 'var(--text-primary)';
      }

      const sortFn = (a, b) => {
        if (sortAlpha) return a.name.localeCompare(b.name, 'es', { sensitivity: 'base' });
        return (b.updatedAt || 0) - (a.updatedAt || 0);
      };

      const allToBuy = state.pantry.filter(p => p.status === 'to_buy').sort(sortFn);
      const allInHome = state.pantry.filter(p => p.status === 'in_home').sort(sortFn);

      const toBuy = normSearch
        ? allToBuy.filter(p => normalizeText(`${p.name} ${p.unit || ''}`).includes(normSearch))
        : allToBuy;
      const inHome = normSearch
        ? allInHome.filter(p => normalizeText(`${p.name} ${p.unit || ''}`).includes(normSearch))
        : allInHome;

      document.getElementById('badge-all-pantry-count').textContent = normSearch
        ? `${toBuy.length + inHome.length}/${allToBuy.length + allInHome.length}`
        : `${allToBuy.length + allInHome.length}`;
      document.getElementById('badge-to-buy-count').textContent = normSearch
        ? `${toBuy.length}/${allToBuy.length}`
        : `${allToBuy.length}`;
      document.getElementById('badge-in-home-count').textContent = normSearch
        ? `${inHome.length}/${allInHome.length}`
        : `${allInHome.length}`;

      const navDot = document.getElementById('nav-mandado-dot');
      if (allToBuy.length > 0) {
        navDot.textContent = allToBuy.length;
        navDot.classList.remove('hidden');
      } else {
        navDot.classList.add('hidden');
      }

      ['all', 'to_buy', 'in_home'].forEach(tabKey => {
        const btn = document.getElementById(`subtab-${tabKey}`);
        if (btn) btn.classList.toggle('active', subtab === tabKey);
      });

      const metaBar = document.getElementById('pantry-search-meta');
      const quickAddBanner = document.getElementById('pantry-quick-add-banner');
      if (normSearch) {
        const totalMatches = toBuy.length + inHome.length;
        metaBar.classList.remove('hidden');
        document.getElementById('pantry-search-matches-label').textContent =
          `${totalMatches} ${totalMatches === 1 ? 'coincidencia' : 'coincidencias'} para "${rawSearch}"`;

        if (totalMatches === 0) {
          quickAddBanner.classList.remove('hidden');
          document.getElementById('pantry-quick-add-term').textContent = rawSearch;
        } else {
          quickAddBanner.classList.add('hidden');
        }
      } else {
        metaBar.classList.add('hidden');
        quickAddBanner.classList.add('hidden');
      }

      const secToBuy = document.getElementById('pantry-section-to_buy');
      const secInHome = document.getElementById('pantry-section-in_home');
      secToBuy.classList.toggle('hidden', subtab === 'in_home');
      secInHome.classList.toggle('hidden', subtab === 'to_buy');

      const markAllBtn = document.getElementById('btn-mark-all-bought');
      markAllBtn.classList.toggle('hidden', allToBuy.length === 0 || Boolean(normSearch));

      const toBuyContainer = document.getElementById('pantry-to-buy-list');
      if (toBuy.length === 0) {
        toBuyContainer.innerHTML = `
          <div class="subcard text-center" style="padding: 18px 12px;">
            <div class="text-xs font-semibold c-secondary">
              ${normSearch ? `Sin resultados en "Por comprar" para "${escapeHtml(rawSearch)}"` : 'No tienes productos pendientes por comprar'}
            </div>
          </div>
        `;
      } else {
        toBuyContainer.innerHTML = '';
        const fragBuy = document.createDocumentFragment();
        toBuy.forEach(item => {
          const qtyLabel = `${formatQty(item.qty)}${item.unit ? ' ' + item.unit : ''}`;
          const row = document.createElement('div');
          row.className = 'card row-between gap-2 pantry-row';
          row.dataset.pantryId = item.id;
          row.dataset.pantryStatus = 'to_buy';
          row.dataset.pantryKey = pantryKey(item.name);
          row.style.padding = '11px 13px';
          row.innerHTML = `
            <div class="row gap-2 min-w-0" style="flex: 1;">
              <button type="button" onclick="openPantryItemModal('${item.id}')" class="min-w-0" style="background: transparent; text-align: left; padding: 0;">
                <div class="text-sm font-bold c-primary truncate">${escapeHtml(item.name)}</div>
                <div class="text-xs c-muted">Toca para editar</div>
              </button>
            </div>
            <div class="row gap-1 shrink-0">
              <div class="qty-stepper">
                <button type="button" onclick="stepPantryQty('${item.id}', -1)" class="qty-step-btn" aria-label="Restar">-</button>
                <span class="text-xs font-extrabold c-primary tabular-nums" style="padding: 0 6px;">${escapeHtml(qtyLabel)}</span>
                <button type="button" onclick="stepPantryQty('${item.id}', 1)" class="qty-step-btn" aria-label="Sumar">+</button>
              </div>
              <button type="button" onclick="markSingleItemBought('${item.id}')" class="btn-accent text-xs" style="padding: 7px 10px;">
                Comprado
              </button>
            </div>
          `;
          fragBuy.appendChild(row);
        });
        toBuyContainer.appendChild(fragBuy);
      }

      const inHomeContainer = document.getElementById('pantry-in-home-list');
      if (inHome.length === 0) {
        inHomeContainer.innerHTML = `
          <div class="subcard text-center" style="padding: 18px 12px;">
            <div class="text-xs font-semibold c-secondary">
              ${normSearch ? `Sin resultados en "En casa" para "${escapeHtml(rawSearch)}"` : 'Aún no hay productos registrados en casa'}
            </div>
          </div>
        `;
      } else {
        inHomeContainer.innerHTML = '';
        const fragHome = document.createDocumentFragment();
        inHome.forEach(item => {
          const qtyLabel = `${formatQty(item.qty)}${item.unit ? ' ' + item.unit : ''}`;
          const row = document.createElement('div');
          row.className = 'card row-between wrap gap-2 pantry-row';
          row.dataset.pantryId = item.id;
          row.dataset.pantryStatus = 'in_home';
          row.dataset.pantryKey = pantryKey(item.name);
          row.style.padding = '11px 13px';
          row.innerHTML = `
            <div class="row gap-2 min-w-0" style="flex: 1;">
              <button type="button" onclick="openPantryItemModal('${item.id}')" class="min-w-0" style="background: transparent; text-align: left; padding: 0;">
                <div class="text-sm font-bold c-primary truncate">${escapeHtml(item.name)}</div>
                <div style="margin-top: 3px;"><span class="qty-pill tabular-nums">Quedan ${escapeHtml(qtyLabel)}</span></div>
              </button>
            </div>
            <div class="row gap-1 shrink-0">
              <button type="button" onclick="stepPantryQty('${item.id}', -1)" class="btn-surface text-xs font-extrabold" style="padding: 7px 9px;" title="Restar 1">-1</button>
              <button type="button" onclick="stepPantryQty('${item.id}', 1)" class="btn-surface text-xs font-extrabold" style="padding: 7px 9px;" title="Sumar 1">+1</button>
              <button type="button" onclick="openPantryItemModal('${item.id}', true)" class="btn-soft-accent text-xs" style="padding: 7px 9px;">Usé...</button>
              <button type="button" onclick="markSingleItemEmpty('${item.id}')" class="btn-danger-soft text-xs" style="padding: 7px 9px;">Se acabó</button>
            </div>
          `;
          fragHome.appendChild(row);
        });
        inHomeContainer.appendChild(fragHome);
      }
    }

    // =========================================================
    // SETTINGS, BACKUP CODES (MF1Z / MF1B), JSON & FACTORY RESET
    // =========================================================
    function openSettingsModal() {
      document.getElementById('diag-tx-count').textContent = state.transactions.length;
      document.getElementById('diag-pantry-count').textContent = state.pantry.length;
      document.getElementById('diag-ai-count').textContent = Object.keys(state.aiLearnedRules || {}).length;
      document.getElementById('import-mode-box').classList.add('hidden');
      document.getElementById('code-restore-preview').classList.add('hidden');
      document.getElementById('backup-code-textarea').value = '';
      document.getElementById('backup-code-length').textContent = 'Comprimido';
      pendingCodePayload = null;
      hideFactoryConfirm();
      openModal('modal-settings');
    }

    function bytesToBase64(bytes) {
      let binary = '';
      const chunkSize = 0x8000;
      for (let i = 0; i < bytes.length; i += chunkSize) {
        const sub = bytes.subarray(i, i + chunkSize);
        binary += String.fromCharCode.apply(null, sub);
      }
      return btoa(binary);
    }

    function base64ToBytes(base64) {
      const clean = base64.replace(/\s+/g, '');
      const binary = atob(clean);
      const len = binary.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return bytes;
    }

    async function encodeStateToBackupCode(dataObj) {
      const jsonStr = JSON.stringify({ v: 1, d: dataObj });
      const utf8Bytes = new TextEncoder().encode(jsonStr);

      if (typeof CompressionStream !== 'undefined') {
        try {
          const cs = new CompressionStream('gzip');
          const writer = cs.writable.getWriter();
          writer.write(utf8Bytes);
          writer.close();
          const compressedBuffer = await new Response(cs.readable).arrayBuffer();
          const compressedBytes = new Uint8Array(compressedBuffer);
          return 'MF1Z:' + bytesToBase64(compressedBytes);
        } catch (err) {
          // Fallback to uncompressed Base64 below
        }
      }
      return 'MF1B:' + bytesToBase64(utf8Bytes);
    }

    async function decodeBackupCodeToState(rawCode) {
      const trimmed = (rawCode || '').trim();
      if (!trimmed) return null;

      let jsonStr = '';
      if (trimmed.startsWith('MF1Z:')) {
        if (typeof DecompressionStream === 'undefined') {
          throw new Error('Este navegador no soporta códigos comprimidos MF1Z');
        }
        const bytes = base64ToBytes(trimmed.slice(5));
        let decompressedBuffer = null;
        try {
          const dsGzip = new DecompressionStream('gzip');
          const writer = dsGzip.writable.getWriter();
          writer.write(bytes);
          writer.close();
          decompressedBuffer = await new Response(dsGzip.readable).arrayBuffer();
        } catch (e) {
          const dsDeflate = new DecompressionStream('deflate-raw');
          const writer = dsDeflate.writable.getWriter();
          writer.write(bytes);
          writer.close();
          decompressedBuffer = await new Response(dsDeflate.readable).arrayBuffer();
        }
        jsonStr = new TextDecoder().decode(decompressedBuffer);
      } else if (trimmed.startsWith('MF1B:')) {
        const bytes = base64ToBytes(trimmed.slice(5));
        jsonStr = new TextDecoder().decode(bytes);
      } else {
        throw new Error('Formato inválido');
      }

      const parsed = JSON.parse(jsonStr);
      const candidate = parsed.d ? parsed.d : (parsed.data ? parsed.data : parsed);
      if (!candidate || !Array.isArray(candidate.transactions) || !Array.isArray(candidate.banks)) {
        throw new Error('Estructura de respaldo incompleta');
      }
      return candidate;
    }

    function copyTextSafely(text) {
      const textarea = document.getElementById('backup-code-textarea');
      if (textarea) {
        textarea.value = text;
        textarea.focus();
        textarea.select();
        textarea.setSelectionRange(0, text.length);
      }

      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch (e) {
        copied = false;
      }

      if (!copied && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
    }

    async function generateAndCopyBackupCode() {
      try {
        const code = await encodeStateToBackupCode(state);
        pendingCodePayload = null;
        document.getElementById('code-restore-preview').classList.add('hidden');
        document.getElementById('backup-code-length').textContent = `${code.length} caracteres`;
        copyTextSafely(code);
        showToast(`Código generado y copiado (${code.length} caracteres)`);
      } catch (err) {
        showToast('No se pudo generar el código');
      }
    }

    async function pasteBackupCodeFromClipboard() {
      const textarea = document.getElementById('backup-code-textarea');
      try {
        if (navigator.clipboard && navigator.clipboard.readText) {
          const text = await navigator.clipboard.readText();
          if (text && text.trim()) {
            textarea.value = text.trim();
            await handleBackupCodeInput();
            return;
          }
        }
      } catch (e) {
        // Clipboard permission blocked
      }
      textarea.focus();
      showToast('Mantén presionado en el cuadro y toca "Pegar"');
    }

    function clearBackupCodeBox() {
      document.getElementById('backup-code-textarea').value = '';
      pendingCodePayload = null;
      document.getElementById('code-restore-preview').classList.add('hidden');
      document.getElementById('backup-code-length').textContent = 'Comprimido';
    }

    async function handleBackupCodeInput() {
      const val = document.getElementById('backup-code-textarea').value.trim();
      const previewBox = document.getElementById('code-restore-preview');
      const summaryEl = document.getElementById('code-restore-summary');
      const actionsEl = document.getElementById('code-restore-actions');
      const lenEl = document.getElementById('backup-code-length');

      if (!val) {
        pendingCodePayload = null;
        previewBox.classList.add('hidden');
        lenEl.textContent = 'Comprimido';
        return;
      }

      lenEl.textContent = `${val.length} caracteres`;

      try {
        const decoded = await decodeBackupCodeToState(val);
        pendingCodePayload = decoded;
        const txCount = (decoded.transactions || []).length;
        const bankCount = (decoded.banks || []).length;
        const pantryCount = (decoded.pantry || []).length;
        summaryEl.textContent = `Código válido: ${txCount} movimientos, ${bankCount} ${bankCount === 1 ? 'banco' : 'bancos'}, ${pantryCount} en mandado`;
        summaryEl.style.color = 'var(--accent)';
        previewBox.classList.remove('hidden');
        actionsEl.classList.remove('hidden');
      } catch (err) {
        pendingCodePayload = null;
        if (val.length > 8) {
          summaryEl.textContent = 'Código incompleto o no válido';
          summaryEl.style.color = 'var(--danger)';
          previewBox.classList.remove('hidden');
          actionsEl.classList.add('hidden');
        } else {
          previewBox.classList.add('hidden');
        }
      }
    }

    function applyImportedStatePayload(rawIncoming, mode) {
      const incoming = sanitizeStateData(rawIncoming);
      if (!incoming) { showToast('Respaldo inválido'); return; }
      try { localStorage.setItem(PRIMARY_KEY + '_pre_import_backup', JSON.stringify(state)); } catch (e) {}
      if (mode === 'replace') {
        const base = getCleanInitialState();
        state = {
          ...base,
          ...incoming,
          banks: Array.isArray(incoming.banks) && incoming.banks.length > 0 ? incoming.banks : base.banks,
          categories: Array.isArray(incoming.categories) && incoming.categories.length > 0 ? incoming.categories : base.categories,
          apartados: Array.isArray(incoming.apartados) ? incoming.apartados : [],
          transactions: Array.isArray(incoming.transactions) ? incoming.transactions : [],
          pantry: Array.isArray(incoming.pantry) ? incoming.pantry : [],
          aiLearnedRules: incoming.aiLearnedRules || {},
          theme: {
            mode: incoming.theme?.mode === 'light' ? 'light' : 'dark',
            accent: (ACCENT_THEMES[incoming.theme?.accent] || incoming.theme?.accent === 'custom') ? incoming.theme.accent : 'emerald',
            customHue: Number.isFinite(Number(incoming.theme?.customHue)) ? Math.min(360, Math.max(0, Number(incoming.theme.customHue))) : 160
          },
          profile: incoming.profile || base.profile
        };
        showToast('Respaldo restaurado por completo');
      } else {
        const txIds = new Set(state.transactions.map(t => t.id));
        (incoming.transactions || []).forEach(tx => {
          if (!txIds.has(tx.id)) { txIds.add(tx.id); state.transactions.push(tx); }
        });
        const bankIds = new Set(state.banks.map(b => b.id));
        (incoming.banks || []).forEach(b => {
          if (!bankIds.has(b.id)) { bankIds.add(b.id); state.banks.push(b); }
        });
        const catIds = new Set(state.categories.map(c => c.id));
        (incoming.categories || []).forEach(c => {
          if (!catIds.has(c.id)) { catIds.add(c.id); state.categories.push(c); }
        });
        const apIds = new Set(state.apartados.map(a => a.id));
        (incoming.apartados || []).forEach(a => {
          if (!apIds.has(a.id)) { apIds.add(a.id); state.apartados.push(a); }
        });
        if (!Array.isArray(state.recurring)) state.recurring = [];
        const recIds = new Set(state.recurring.map(r => r.id));
        (incoming.recurring || []).forEach(r => {
          if (!recIds.has(r.id)) { recIds.add(r.id); state.recurring.push(r); }
        });
        if (!Array.isArray(state.savingsGoals)) state.savingsGoals = [];
        const goalIds = new Set(state.savingsGoals.map(g => g.id));
        (incoming.savingsGoals || []).forEach(g => {
          if (!goalIds.has(g.id)) { goalIds.add(g.id); state.savingsGoals.push(g); }
        });
        const pantryNames = new Set(state.pantry.map(p => normalizeText(p.name) + '|' + p.status));
        (incoming.pantry || []).forEach(p => {
          const key = normalizeText(p.name) + '|' + p.status;
          if (!pantryNames.has(key)) { pantryNames.add(key); state.pantry.push(p); }
        });
        state.aiLearnedRules = { ...state.aiLearnedRules, ...(incoming.aiLearnedRules || {}) };
        if (!getProfileName() && incoming.profile?.name) state.profile = incoming.profile;
        showToast('Datos fusionados sin duplicar');
      }

      saveState();
      applyTheme(false);
      renderAll();
      closeModal('modal-settings');
    }

    function executeCodeRestore(mode) {
      if (!pendingCodePayload) return;
      const payload = pendingCodePayload;
      pendingCodePayload = null;
      applyImportedStatePayload(payload, mode);
    }

    function exportData() {
      const payload = {
        app: 'Mis Finanzas',
        version: 11,
        exportedAt: new Date().toISOString(),
        data: state
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `respaldo-mis-finanzas-${getTodayISO()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Respaldo JSON descargado');
    }

    function handleImportFileSelect(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          const candidate = parsed.data ? parsed.data : parsed;
          if (!candidate || !Array.isArray(candidate.transactions)) {
            showToast('Archivo JSON inválido');
            return;
          }
          pendingImportPayload = candidate;
          document.getElementById('import-file-name').textContent = file.name;
          document.getElementById('import-mode-box').classList.remove('hidden');
        } catch (err) {
          showToast('Error al leer el archivo JSON');
        }
      };
      reader.readAsText(file);
      event.target.value = '';
    }

    function executeImport(mode) {
      if (!pendingImportPayload) return;
      const incoming = pendingImportPayload;
      pendingImportPayload = null;
      applyImportedStatePayload(incoming, mode);
    }

    function showFactoryConfirm() {
      document.getElementById('btn-factory-step1').classList.add('hidden');
      document.getElementById('factory-confirm-box').classList.remove('hidden');
    }

    function hideFactoryConfirm() {
      document.getElementById('btn-factory-step1').classList.remove('hidden');
      document.getElementById('factory-confirm-box').classList.add('hidden');
    }

    function executeFactoryReset() {
      state = getCleanInitialState();
      saveState();
      applyTheme(false);
      renderAll();
      closeModal('modal-settings');
      showToast('App restablecida a $0.00');
    }

    let toastTimer = null;
    let toastSpring = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      const wasShown = el.classList.contains('show');
      el.classList.add('show');
      if (!prefersReducedMotion()) {
        if (!toastSpring) {
          toastSpring = SpringKit.create({ from: 0, to: 1, k: 260, zeta: 0.66, eps: 0.0012,
            onUpdate: x => {
              el.style.transform =
                `translateX(-50%) translateY(${((1 - x) * -12).toFixed(2)}px) scale(${(0.94 + 0.06 * x).toFixed(4)})`;
            },
            onRest: () => { el.style.transform = ''; el.classList.remove('spring-driven'); } });
        }
        el.classList.add('spring-driven');
        toastSpring.jump(wasShown ? 0.82 : 0);
        toastSpring.setTarget(1, 260, 0.66);
      }
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
    }

    window.addEventListener('DOMContentLoaded', init);

/* ===== Burbuja de agua deslizable (canvas 2D) + rueda de fecha 3D — prueba Leo, sin librerías ===== */
(function(){
  "use strict";
  var RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

/* ================= BURBUJA LÍQUIDA DESLIZABLE EN LA BARRA =================
     Lente de liquid glass tipo iPhone (pulido 23 dic 2026): burbuja
     frágil y bonita, translúcida del color acento (--accent), sin
     cuello, tentáculos ni gotitas (nada de Venom/alien). Se deforma
     con resortes reales: se estira según la velocidad, se aplasta
     leve al presionar/aterrar y el brillo especular se mueve con su
     posición y velocidad. Se arrastra con el dedo entre las 4
     pestañas (offset de agarre), al soltar hace snap con resorte a
     la más cercana (proyección de flick suave) y cambia a ella; el
     tap normal sigue funcionando y responde desde el pointerdown.
     touch-action:pan-y deja el scroll vertical al navegador: si el
     gesto se vuelve vertical llega pointercancel y regresa sin
     cambiar de pestaña. El rAF duerme en reposo. Sin librerías. */
  var nav = document.querySelector(".bottom-nav");
  var canvas = document.getElementById("waterBubbleCanvas");
  if (nav && canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var tabs = Array.prototype.slice.call(nav.querySelectorAll(".nav-btn"));
    var W = 0, H = 0, centers = [], blobY = 0, canvasRect = null, tabW = 84;
    var active = 0, targetX = 0;
    var head = { x: 0, vx: 0 }, tail = { x: 0, vx: 0 };
    var pulse = 0, pulseV = 0, press = 0, pressV = 0, pressTarget = 0, dragTargetX = 0;
    var settled = true, running = false, last = 0;
    var drag = null; /* {id, startX, startY, moved, lastX, lastT, vx} */
    var suppressClickUntil = 0;
    var accent = { r: 16, g: 185, b: 129 };

    /* --- lógica pura (probable en Node): posición -> pestaña más cercana --- */
    function nearestTabIndex(centersX, x){
      var best = 0, bestD = Infinity;
      for (var i = 0; i < centersX.length; i++){
        var d = Math.abs(centersX[i] - x);
        if (d < bestD){ bestD = d; best = i; }
      }
      return best;
    }
    function rubberBandX(x, minX, maxX){
      if (x < minX) return minX - Math.min(14, (minX - x) * 0.18);
      if (x > maxX) return maxX + Math.min(14, (x - maxX) * 0.18);
      return x;
    }
    function centersX(){ return centers.map(function(c){ return c.x; }); }
    function isLight(){ return document.body.classList.contains("light-mode"); }
    function rgba(a){ return "rgba(" + accent.r + "," + accent.g + "," + accent.b + "," + a + ")"; }
    function refreshAccent(){
      var v = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      var m = v.match(/^#([0-9a-f]{6})$/i) || v.match(/^#([0-9a-f]{3})$/i);
      if (m){
        var h = m[1];
        if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
        accent = { r: parseInt(h.slice(0,2),16), g: parseInt(h.slice(2,4),16), b: parseInt(h.slice(4,6),16) };
        return;
      }
      var rgb = v.match(/(\d+)\D+(\d+)\D+(\d+)/);
      if (rgb) accent = { r: +rgb[1], g: +rgb[2], b: +rgb[3] };
    }

    function activeIndex(){
      for (var i = 0; i < tabs.length; i++) if (tabs[i].classList.contains("active")) return i;
      return 0;
    }
    function syncAria(){
      tabs.forEach(function(t, i){
        if (i === active) t.setAttribute("aria-current", "page");
        else t.removeAttribute("aria-current");
      });
    }
    function measure(snap){
      var cr = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasRect = cr;
      if (Math.abs(cr.width - W) > .5 || Math.abs(cr.height - H) > .5){
        W = cr.width; H = cr.height;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      centers = tabs.map(function(t){
        var r = t.getBoundingClientRect();
        return { x: r.left + r.width / 2 - cr.left, y: r.top + r.height / 2 - cr.top, w: r.width };
      });
      if (centers.length){ blobY = centers[0].y; tabW = centers[0].w; }
      active = activeIndex();
      if (snap && centers[active]){
        head.x = tail.x = targetX = dragTargetX = centers[active].x; head.vx = tail.vx = 0;
        settled = true; press = pressTarget = pressV = pulse = pulseV = 0;
        clearPreview(); syncAria();
      }
    }
    function setPreview(i){
      tabs.forEach(function(t, j){ t.classList.toggle("bubble-preview", j === i); });
    }
    function clearPreview(){
      tabs.forEach(function(t){ t.classList.remove("bubble-preview"); });
    }
    /* Mueve la burbuja a la pestaña i (sin cambiar de vista: eso lo hace switchTab) */
    function goTo(i, splash){
      if (!centers[i]) return;
      var changed = i !== active;
      active = i; targetX = centers[i].x; syncAria();
      if (RM){
        head.x = tail.x = targetX; head.vx = tail.vx = 0;
        settled = true; draw(0); return;
      }
      if (!changed && settled){
        if (splash){ pulseV += 3.2; wake(); } /* toquecito frágil, sin salpicar */
        return;
      }
      settled = false;
      wake();
    }
    var obs = new MutationObserver(function(){
      var i = activeIndex();
      if (i !== active) goTo(i, false);
    });
    tabs.forEach(function(t){
      obs.observe(t, { attributes: true, attributeFilter: ["class"] });
      t.addEventListener("click", function(){
        /* tocar la pestaña ya activa: pulso chico (switchTab no cambia la clase) */
        if (!drag && tabs.indexOf(t) === active && settled) goTo(active, true);
      });
    });
    /* El color de la burbuja sigue al acento elegido y al modo claro/oscuro */
    var themeObs = new MutationObserver(function(){
      refreshAccent();
      if (settled && !drag) draw(0); else wake();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "class"] });
    themeObs.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    /* ---------- arrastre con el dedo / mouse ---------- */
    function fingerX(e){ return e.clientX - canvasRect.left; }
    function clampToTabs(x){
      if (!centers.length) return x;
      return rubberBandX(x, centers[0].x, centers[centers.length - 1].x);
    }
    function onDown(e){
      if (RM || drag || !centers.length) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (document.querySelector(".modal-backdrop:not(.hidden)")) return;
      suppressClickUntil = 0; /* un gesto nuevo manda sobre el click suprimido anterior */
      measure(false); /* centros frescos por si rotó o cambió el layout */
      var x = fingerX(e);
      drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY,
               moved: false, lastT: performance.now(), vx: 0,
               /* Offset de agarre (como Calendario): si agarras cerca de la
                  burbuja, no salta al dedo; si tocas lejos, va hacia ahí. */
               offset: Math.abs(x - head.x) <= 48 ? head.x - x : 0 };
      pressTarget = 1; pressV += 7; /* respuesta inmediata: se aplasta tantito */
      dragTargetX = head.x;
      settled = false;
      setPreview(nearestTabIndex(centersX(), head.x));
      draw(performance.now() / 1000);
      wake();
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      window.addEventListener("pointercancel", onCancel, { passive: true });
    }
    function onMove(e){
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.startX, dy = e.clientY - drag.startY;
      if (!drag.moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.15){
        drag.moved = true;
        nav.classList.add("bubble-dragging");
      }
      if (!drag.moved) return;
      var x = clampToTabs(fingerX(e) + drag.offset);
      var now = performance.now();
      var dt = Math.max(1, now - drag.lastT) / 1000;
      var instVx = Math.max(-1400, Math.min(1400, (x - dragTargetX) / dt));
      drag.vx = drag.vx * .55 + instVx * .45;
      drag.lastT = now;
      dragTargetX = x; /* step() la persigue con resorte: estira al acelerar */
      setPreview(nearestTabIndex(centersX(), x));
      wake();
    }
    function endDragListeners(){
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    }
    function onUp(e){
      if (!drag || e.pointerId !== drag.id) return;
      var wasDrag = drag.moved;
      var vx = performance.now() - drag.lastT > 90 ? 0 : drag.vx; /* sin flick si se quedó quieto */
      drag = null; endDragListeners();
      pressTarget = 0;
      nav.classList.remove("bubble-dragging");
      clearPreview();
      if (!wasDrag){
        /* Tap normal: el click de siempre cambia de pestaña y el observer
           asienta la burbuja ahí. Solo dejamos el resorte listo. */
        targetX = centers[active].x; settled = false; wake();
        return;
      }
      /* Arrastre: snap a la más cercana y cambio de pestaña. El click que
         sigue al pointerup se suprime para no disparar switchTab dos veces. */
      suppressClickUntil = performance.now() + 350;
      var flick = Math.max(-900, Math.min(900, vx)) * .12; /* proyección suave */
      var idx = nearestTabIndex(centersX(), clampToTabs(head.x + flick));
      /* La velocidad del resorte ya trae el impulso; se mezcla con la del dedo */
      head.vx = Math.max(-760, Math.min(760, head.vx * .55 + vx * .45));
      if (idx !== active){
        active = idx; targetX = centers[idx].x; settled = false; syncAria();
        var name = tabs[idx].id.replace(/^nav-/, "");
        if (typeof window.switchTab === "function") window.switchTab(name);
      } else {
        targetX = centers[idx].x; settled = false;
        pulseV += 2.4;
      }
      wake();
    }
    function onCancel(e){
      if (!drag || e.pointerId !== drag.id) return;
      /* El gesto se volvió scroll vertical (pan-y): regresa sin cambiar nada */
      drag = null; endDragListeners();
      pressTarget = 0;
      nav.classList.remove("bubble-dragging");
      clearPreview();
      targetX = centers[active].x; settled = false;
      wake();
    }
    nav.addEventListener("pointerdown", onDown, { passive: true });
    nav.addEventListener("click", function(e){
      if (performance.now() < suppressClickUntil){
        e.preventDefault(); e.stopPropagation();
        suppressClickUntil = 0;
      }
    }, true);

    function step(dt, t){
      var steps = Math.max(1, Math.ceil(dt / .008)), h = dt / steps, i;
      for (i = 0; i < steps; i++){
        /* Press: resorte rápido que se pasa tantito (frágil) */
        pressV += (420 * (pressTarget - press) - 2 * Math.sqrt(420) * .72 * pressV) * h;
        press += pressV * h;
        /* Pulso de aterrizaje: oscilador suave que se apaga solo */
        pulseV += (190 * (0 - pulse) - 2 * Math.sqrt(190) * .34 * pulseV) * h;
        pulse += pulseV * h;
        /* Cabeza: agarrada persigue al dedo con resorte firme; suelta,
           snap con resorte (zeta .68 = rebote bonito sin dispararse).
           k escala por ancho de pestaña para que la velocidad pico se
           sienta igual con 4 pestañas. */
        var scaleK = Math.max(.55, Math.min(1, Math.pow(72 / Math.max(tabW, 1), 2)));
        var k = drag ? 540 : 235 * scaleK;
        var zeta = drag ? .88 : .68;
        var goal = drag ? dragTargetX : targetX;
        head.vx += (k * (goal - head.x) - 2 * Math.sqrt(k) * zeta * head.vx) * h;
        head.x += head.vx * h;
        /* Eco: sigue con retraso suave; solo pinta el rastro y mueve
           el brillo, ya no hay cuello ni tentáculos. */
        var k2 = 150 * scaleK;
        tail.vx += (k2 * (head.x - tail.x) - 2 * Math.sqrt(k2) * .86 * tail.vx) * h;
        tail.x += tail.vx * h;
      }
      if (Math.abs(pressTarget - press) < .01 && Math.abs(pressV) < .08){ press = pressTarget; pressV = 0; }
      if (Math.abs(pulse) < .01 && Math.abs(pulseV) < .08){ pulse = 0; pulseV = 0; }
      if (!drag && !settled && Math.abs(targetX - head.x) < .6 && Math.abs(head.vx) < 9 &&
          Math.abs(head.x - tail.x) < 3){
        settled = true; head.x = tail.x = targetX; head.vx = tail.vx = 0;
        pulseV += 2.0; /* aterriza y respira tantito */
      }
    }

    function circle(x, y, r){
      if (r <= .4) return;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    }
    function ellipse(x, y, rx, ry, rot){
      ctx.beginPath(); ctx.ellipse(x, y, Math.max(rx, .1), Math.max(ry, .1), rot || 0, 0, 6.2832); ctx.fill();
    }

    function draw(t){
      ctx.clearRect(0, 0, W, H);
      if (!centers.length) return;
      var light = isLight();
      var speed = Math.abs(head.vx);
      var dir = head.vx >= 0 ? 1 : -1;
      /* Deformación líquida: estira con la velocidad y conserva
         volumen (si crece a lo ancho, baja a lo alto); press la
         infla tantito y el pulso la aplasta/estira al aterrizar. */
      var baseRx = Math.max(33, Math.min(50, tabW * .45));
      var stretch = Math.min(17, speed * .019);
      var headRx = baseRx + stretch + press * 3.2 + pulse * 3.4;
      var headRy = Math.max(19, 25.5 * (baseRx / headRx) + press * 1.6 - pulse * 2.2);
      var hy = blobY;
      var lean = Math.max(-.05, Math.min(.05, head.vx * .000045)); /* inclinación leve */
      var adist = Math.abs(head.x - tail.x);

      /* Sombra suave teñida del acento (sin negro, nada alien) */
      var sh = ctx.createRadialGradient(head.x, blobY + 19, 2, head.x, blobY + 19, headRx + 13);
      sh.addColorStop(0, rgba(light ? .26 : .34));
      sh.addColorStop(1, rgba(0));
      ctx.fillStyle = sh;
      ellipse(head.x, blobY + 19, headRx + 13, 12);

      /* Rastro: eco translúcido que se desvanece con la distancia.
         Es luz en movimiento, no un cuello que la jale. */
      if (adist > 10){
        var echoA = Math.min(.16, adist / 520);
        ctx.fillStyle = rgba(light ? echoA * .8 : echoA);
        ellipse(tail.x, hy, headRx * .82, headRy * .86, lean);
        var midX = tail.x + (head.x - tail.x) * .55;
        ctx.fillStyle = rgba(echoA * .55);
        ellipse(midX, hy, headRx * .9, headRy * .92, lean);
      }

      /* Cuerpo: lente de vidrio casi invisible, acento translúcido;
         el desenfoque del fondo lo pone la barra (backdrop-filter). */
      var grad = ctx.createLinearGradient(0, hy - headRy, 0, hy + headRy);
      grad.addColorStop(0, rgba(light ? .34 : .30));
      grad.addColorStop(.42, rgba(light ? .15 : .12));
      grad.addColorStop(.78, rgba(light ? .20 : .18));
      grad.addColorStop(1, rgba(light ? .38 : .36));
      ctx.fillStyle = grad;
      ellipse(head.x, hy, headRx, headRy, lean);

      /* Refracción interna: cáustica suave abajo, se mueve con la
         velocidad (la luz "llega tarde" como en el vidrio real). */
      ctx.save();
      ctx.beginPath(); ctx.ellipse(head.x, hy, headRx, headRy, lean, 0, 6.2832); ctx.clip();
      var lagX = Math.max(-10, Math.min(10, (tail.x - head.x) * .16));
      var refr = ctx.createRadialGradient(
        head.x + headRx * .28 + lagX, hy + headRy * .58, 2,
        head.x + headRx * .28 + lagX, hy + headRy * .58, headRx * .95);
      refr.addColorStop(0, "rgba(255,255,255,.26)");
      refr.addColorStop(.5, rgba(.13));
      refr.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = refr;
      ellipse(head.x + headRx * .2 + lagX, hy + headRy * .42, headRx * .8, headRy * .72, .25 + lean);
      var pool = ctx.createLinearGradient(0, hy + headRy * .25, 0, hy + headRy);
      pool.addColorStop(0, rgba(0));
      pool.addColorStop(1, rgba(light ? .30 : .34));
      ctx.fillStyle = pool;
      ctx.fillRect(head.x - headRx, hy, headRx * 2, headRy);
      /* Velo superior: el cristal refleja el cielo de la pantalla */
      var sheen = ctx.createLinearGradient(head.x - headRx, hy - headRy, head.x + headRx, hy + headRy * .2);
      sheen.addColorStop(0, "rgba(255,255,255," + (light ? .34 : .26) + ")");
      sheen.addColorStop(.45, "rgba(255,255,255,.05)");
      sheen.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sheen;
      ctx.fillRect(head.x - headRx, hy - headRy, headRx * 2, headRy * 1.25);
      ctx.restore();

      /* Brillo especular: viaja con la posición en la barra y se
         corre contra la velocidad, como reflejo en una burbuja. */
      var specX = head.x - headRx * .36 +
        Math.max(-7, Math.min(7, -head.vx * .008)) +
        (W ? (head.x / W - .5) * 7 : 0);
      var specY = hy - headRy * .52 + Math.min(2.5, speed * .002);
      var hl = ctx.createRadialGradient(specX, specY, 1, specX, specY, headRx * .62);
      hl.addColorStop(0, "rgba(255,255,255," + (.58 + press * .22) + ")");
      hl.addColorStop(.45, "rgba(255,255,255,.14)");
      hl.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = hl;
      ellipse(specX + headRx * .04, specY + headRy * .06, headRx * .52, headRy * .4, -.35 + lean);
      ctx.fillStyle = "rgba(255,255,255,.92)";
      ellipse(specX - headRx * .1, specY - headRy * .08,
        4.6 + stretch * .12, 2.4, -.5 + lean);

      /* Bordes de vidrio: luz arriba, acento abajo, filo interno leve */
      ctx.strokeStyle = "rgba(255,255,255," + (.72 + press * .2) + ")";
      ctx.lineWidth = 1.5; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.ellipse(head.x, hy, headRx - 1, headRy - 1, lean, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
      ctx.strokeStyle = rgba(light ? .68 : .78);
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.ellipse(head.x, hy, headRx - 1.2, headRy - 1.2, lean, Math.PI * .16, Math.PI * .84);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.30)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(head.x, hy, headRx - 3.4, headRy - 3.4, lean, Math.PI * .28, Math.PI * .72);
      ctx.stroke();
    }

    function frame(now){
      if (document.hidden){ running = false; return; }
      var dt = Math.min(.033, (now - last) / 1000 || .016);
      last = now;
      if (!RM) step(dt, now / 1000);
      draw(now / 1000);
      /* Dormir cuando ya no hay nada que animar: cero costo en reposo.
         Agarrada pero quieta también duerme; el siguiente move dibuja directo. */
      var tailStill = Math.abs(head.x - tail.x) < 2.5 && Math.abs(tail.vx) < 9;
      if (RM || ((settled || drag) && tailStill && pulse === 0 && pulseV === 0 &&
          press === pressTarget && pressV === 0 && Math.abs(head.vx) < 14)){
        running = false; draw(0); return;
      }
      requestAnimationFrame(frame);
    }
    function wake(){
      if (running || RM) return;
      running = true; last = performance.now();
      requestAnimationFrame(frame);
    }
    document.addEventListener("visibilitychange", function(){
      if (!document.hidden && !settled) wake();
    });
    if (window.matchMedia){
      var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      var onMq = function(){ RM = !!mq.matches; if (RM) measure(true); draw(0); };
      if (mq.addEventListener) mq.addEventListener("change", onMq);
    }

    refreshAccent();
    measure(true);
    draw(0);
    window.addEventListener("load", function(){ if (!drag) { measure(true); draw(0); } });
    var resizeTimer = null;
    function onResize(){
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function(){ if (!drag){ measure(true); draw(0); } }, 90);
    }
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
  }

  /* ================= RUEDA DE FECHA 3D =================
     Tres cilindros (día, mes, año) compactos, tipo reloj de iPhone
     (pulido 23 dic 2026): el elegido va en grande y derecho; los
     vecinos giran sobre el cilindro (rotateX + translateZ con
     perspectiva), se comprimen, achican, desvanecen y desenfocan
     según su distancia. Arrastre + inercia y snap con resorte real
     (se pasa tantito y se asienta), tick visual leve al cambiar de
     valor (sin sonido; no había háptico que conservar), tocar un
     valor lo centra. La rueda escribe la fecha en el input nativo
     existente (#exp-date / #inc-date / #with-date / #tr-date) en el mismo formato YYYY-MM-DD que
     ya guarda la app, así que el guardado no cambia. */
  var MONTHS = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio",
    "Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
  var MONTHS_SHORT = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
  var WEEKDAYS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  var STEP = 29; /* px de arrastre por valor (rueda compacta) */
  var pickers = {};

  function pad(n){ return String(n).padStart(2, "0"); }
  function todayISO(){
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function daysInMonth(y, m){ return new Date(y, m, 0).getDate(); } /* m: 1-12 */

  function buildItems(wheel){
    wheel.el.innerHTML = "";
    wheel.items = wheel.values.map(function(v, i){
      var el = document.createElement("div");
      el.className = "dw-item";
      el.textContent = wheel.labels[i];
      el.dataset.idx = i;
      wheel.el.appendChild(el);
      return el;
    });
  }

  function renderWheel(wheel){
    var off = wheel.offset;
    for (var i = 0; i < wheel.items.length; i++){
      var d = i - off, ad = Math.abs(d), el = wheel.items[i];
      if (ad > 3.2){ if (el.style.display !== "none") el.style.display = "none"; continue; }
      if (el.style.display === "none") el.style.display = "";
      /* Cilindro: ángulo por valor, compresión vertical por seno y
         profundidad real (translateZ) para que la perspectiva muerda */
      var ang = Math.max(-74, Math.min(74, d * 25));
      var y = Math.sin(ang * Math.PI / 180) * 52;
      var z = -Math.min(46, ad * ad * 7 + ad * 9);
      var scale = Math.max(.54, 1.14 - ad * .20 - ad * ad * .025);
      var opacity = ad < 1 ? 1 - ad * .36 : .64 * Math.pow(.56, ad - 1);
      var blur = RM ? 0 : Math.min(2.2, Math.max(0, ad - .55) * 1.45);
      var transform = "translate(-50%, -50%) translateY(" + y.toFixed(1) + "px) translateZ(" +
        z.toFixed(1) + "px) rotateX(" + (-ang).toFixed(1) + "deg) scale(" + scale.toFixed(3) + ")";
      if (el._dwT !== transform){ el._dwT = transform; el.style.transform = transform; }
      var op = Math.max(.04, opacity).toFixed(3);
      if (el._dwO !== op){ el._dwO = op; el.style.opacity = op; }
      var filter = blur > .15 ? "blur(" + blur.toFixed(2) + "px)" : "";
      if (el._dwF !== filter){ el._dwF = filter; el.style.filter = filter; }
      var weight = ad < .5 ? "800" : "700";
      if (el._dwW !== weight){ el._dwW = weight; el.style.fontWeight = weight; }
      var zi = String(10 - Math.round(ad * 2));
      if (el._dwZ !== zi){ el._dwZ = zi; el.style.zIndex = zi; }
    }
  }

  function selectedIndex(wheel){
    return Math.max(0, Math.min(wheel.values.length - 1, Math.round(wheel.offset)));
  }

  function updatePicker(picker){
    var dayW = picker.wheels.day, monW = picker.wheels.month, yrW = picker.wheels.year;
    var year = yrW.values[selectedIndex(yrW)];
    var month = monW.values[selectedIndex(monW)]; /* 1-12 */
    var maxDay = daysInMonth(year, month);
    /* Días que no existen en ese mes (31 en febrero) se marcan y se ajustan;
       solo cuando cambia el mes/año, no en cada frame del giro */
    if (picker._maxDay !== maxDay){
      picker._maxDay = maxDay;
      dayW.items.forEach(function(el, i){
        el.classList.toggle("dw-invalid", dayW.values[i] > maxDay);
      });
    }
    var day = dayW.values[selectedIndex(dayW)];
    if (day > maxDay){
      day = maxDay;
      dayW.offset = day - 1;
      renderWheel(dayW);
    }
    var iso = year + "-" + pad(month) + "-" + pad(day);
    if (picker._iso === iso) return; /* giro sin cambio de valor: cero DOM */
    picker._iso = iso;
    if (picker.input.value !== iso) picker.input.value = iso;
    var wd = WEEKDAYS[new Date(year, month - 1, day).getDay()];
    var tag = iso === todayISO() ? "<small>Hoy</small>" : "";
    picker.big.innerHTML = wd + " " + day + " de " + MONTHS[month - 1].toLowerCase() + " " + year + tag;
    dayW.el.setAttribute("aria-valuetext", String(day));
    monW.el.setAttribute("aria-valuetext", MONTHS[month - 1]);
    yrW.el.setAttribute("aria-valuetext", String(year));
  }

  /* Tick visual sutil al cruzar un valor (banda central que respira).
     Con throttle: en un giro rápido no se reinicia la animación a
     cada valor ni se fuerza reflow de más. */
  function wheelTick(wheel){
    if (RM) return;
    var now = performance.now();
    if (wheel._lastTick && now - wheel._lastTick < 75) return;
    wheel._lastTick = now;
    wheel.el.classList.remove("dw-tick");
    void wheel.el.offsetWidth;
    wheel.el.classList.add("dw-tick");
  }
  function noteWheelIndex(wheel){
    var idx = selectedIndex(wheel);
    if (wheel._tickIdx !== undefined && idx !== wheel._tickIdx) wheelTick(wheel);
    wheel._tickIdx = idx;
  }

  function animateWheel(picker, wheel, target, velocity){
    cancelAnimationFrame(wheel.raf);
    target = Math.max(0, Math.min(wheel.values.length - 1, target));
    if (RM){
      wheel.offset = target; wheel._tickIdx = target;
      renderWheel(wheel); updatePicker(picker); return;
    }
    var vel = velocity || 0; /* valores/segundo, hereda el impulso del dedo */
    var lastT = performance.now();
    var phase = Math.abs(vel) > 2.2 ? "inertia" : "snap";
    function tick(now){
      var dt = Math.min(.04, (now - lastT) / 1000 || .016);
      lastT = now;
      var steps = Math.max(1, Math.ceil(dt / .008)), h = dt / steps;
      for (var i = 0; i < steps; i++){
        if (phase === "inertia"){
          wheel.offset += vel * h;
          vel *= Math.exp(-2.05 * h); /* fricción del cilindro */
          if (wheel.offset <= 0){ wheel.offset = 0; vel = Math.abs(vel) * .25; phase = "snap"; target = 0; }
          if (wheel.offset >= wheel.values.length - 1){
            wheel.offset = wheel.values.length - 1; vel = -Math.abs(vel) * .25;
            phase = "snap"; target = wheel.values.length - 1;
          }
          if (Math.abs(vel) < 2.2){ phase = "snap"; target = selectedIndex(wheel); }
        } else {
          /* Snap con resorte: llega con la velocidad que traía, se
             pasa un pelo y se asienta frágil en el valor. */
          var k = 175, zeta = .72;
          vel += (k * (target - wheel.offset) - 2 * Math.sqrt(k) * zeta * vel) * h;
          wheel.offset += vel * h;
        }
      }
      if (phase === "snap" && Math.abs(target - wheel.offset) < .0015 && Math.abs(vel) < .05){
        wheel.offset = target;
        renderWheel(wheel); updatePicker(picker); noteWheelIndex(wheel);
        return;
      }
      renderWheel(wheel); updatePicker(picker); noteWheelIndex(wheel);
      wheel.raf = requestAnimationFrame(tick);
    }
    wheel.raf = requestAnimationFrame(tick);
  }

  function setupWheel(picker, wheel){
    var drag = null;
    wheel.el.addEventListener("pointerdown", function(e){
      cancelAnimationFrame(wheel.raf);
      drag = {
        id: e.pointerId, startY: e.clientY, startOffset: wheel.offset,
        vel: 0, moved: 0,
        samples: [{ y: e.clientY, t: performance.now() }]
      };
      wheel._tickIdx = selectedIndex(wheel);
      try { wheel.el.setPointerCapture(e.pointerId); } catch (err) {}
      if (wheel.el.focus) wheel.el.focus({ preventScroll: true });
      e.preventDefault();
    });
    wheel.el.addEventListener("pointermove", function(e){
      if (!drag || e.pointerId !== drag.id) return;
      var dy = e.clientY - drag.startY;
      drag.moved = Math.max(drag.moved, Math.abs(dy));
      var off = drag.startOffset - dy / STEP;
      var max = wheel.values.length - 1;
      if (off < 0) off = Math.max(-.6, off * .28);    /* goma suave en extremos */
      if (off > max) off = max + Math.min(.6, (off - max) * .28);
      /* Velocidad de los últimos ~90ms: el flick sale parejo aunque
         el dedo acelere/frene al final del gesto */
      var now = performance.now();
      drag.samples.push({ y: e.clientY, t: now });
      while (drag.samples.length > 2 && now - drag.samples[0].t > 90) drag.samples.shift();
      var first = drag.samples[0], span = (now - first.t) / 1000;
      if (span > .01) drag.vel = -(e.clientY - first.y) / STEP / span;
      wheel.offset = off;
      renderWheel(wheel); updatePicker(picker); noteWheelIndex(wheel);
    });
    function endDrag(e){
      if (!drag || e.pointerId !== drag.id) return;
      var wasTap = drag.moved < 7;
      var vel = drag.vel;
      var samples = drag.samples;
      drag = null;
      if (wasTap){
        /* Tocar un valor lo centra: el más cercano a la altura del toque */
        var rect = wheel.el.getBoundingClientRect();
        var rel = (e.clientY - rect.top - rect.height / 2) / 22;
        var idx = Math.round(wheel.offset + rel);
        animateWheel(picker, wheel, idx, 0);
      } else {
        /* Si el dedo se quedó quieto antes de soltar, no hay flick */
        var lastSample = samples[samples.length - 1];
        if (lastSample && performance.now() - lastSample.t > 90) vel = 0;
        animateWheel(picker, wheel, selectedIndex(wheel), Math.max(-15, Math.min(15, vel)));
      }
    }
    wheel.el.addEventListener("pointerup", endDrag);
    wheel.el.addEventListener("pointercancel", endDrag);
    wheel.el.addEventListener("wheel", function(e){
      e.preventDefault();
      var dir = e.deltaY > 0 ? 1 : -1;
      animateWheel(picker, wheel, selectedIndex(wheel) + dir, 0);
    }, { passive: false });
    wheel.el.addEventListener("keydown", function(e){
      var delta = 0;
      if (e.key === "ArrowDown") delta = 1;
      else if (e.key === "ArrowUp") delta = -1;
      else if (e.key === "PageDown") delta = 5;
      else if (e.key === "PageUp") delta = -5;
      if (delta){ e.preventDefault(); animateWheel(picker, wheel, selectedIndex(wheel) + delta, 0); }
    });
  }

  function makePicker(block){
    var inputId = block.getAttribute("data-date-wheel");
    var input = document.getElementById(inputId);
    if (!input) return null;
    var picker = {
      input: input,
      big: block.querySelector(".dw-big"),
      wheels: {}
    };
    var nowY = new Date().getFullYear();
    var defs = {
      day:   { values: [], labels: [] },
      month: { values: [], labels: MONTHS.slice() },
      year:  { values: [], labels: [] }
    };
    for (var d = 1; d <= 31; d++){ defs.day.values.push(d); defs.day.labels.push(String(d)); }
    for (var m = 1; m <= 12; m++) defs.month.values.push(m);
    for (var y = Math.min(2020, nowY - 6); y <= Math.max(2035, nowY + 9); y++){
      defs.year.values.push(y); defs.year.labels.push(String(y));
    }
    ["day", "month", "year"].forEach(function(unit){
      var el = block.querySelector('.dw-wheel[data-unit="' + unit + '"]');
      var wheel = { el: el, values: defs[unit].values, labels: defs[unit].labels, offset: 0, items: [], raf: 0 };
      buildItems(wheel);
      picker.wheels[unit] = wheel;
      setupWheel(picker, wheel);
    });
    /* Respaldo accesible: si Leo usa el calendario nativo, la rueda se sincroniza */
    input.addEventListener("change", function(){ syncPicker(picker, input.value); });
    pickers[inputId] = picker;
    syncPicker(picker, input.value || todayISO());
    return picker;
  }

  function syncPicker(picker, iso){
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
    if (!match) iso = todayISO(), match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    var year = Number(match[1]), month = Number(match[2]), day = Number(match[3]);
    month = Math.max(1, Math.min(12, month));
    day = Math.max(1, Math.min(daysInMonth(year, month), day));
    var yrW = picker.wheels.year;
    /* Si un movimiento viejo/futuro cae fuera del rango, el rango se estira */
    if (year < yrW.values[0] || year > yrW.values[yrW.values.length - 1]){
      var from = Math.min(yrW.values[0], year), to = Math.max(yrW.values[yrW.values.length - 1], year);
      yrW.values = []; yrW.labels = [];
      for (var y = from; y <= to; y++){ yrW.values.push(y); yrW.labels.push(String(y)); }
      buildItems(yrW);
    }
    picker.wheels.day.offset = day - 1;
    picker.wheels.month.offset = month - 1;
    yrW.offset = yrW.values.indexOf(year);
    picker.wheels.day._tickIdx = day - 1;
    picker.wheels.month._tickIdx = month - 1;
    yrW._tickIdx = yrW.offset;
    ["day", "month", "year"].forEach(function(u){ renderWheel(picker.wheels[u]); });
    updatePicker(picker);
  }

  document.querySelectorAll("[data-date-wheel]").forEach(function(block){ makePicker(block); });

  /* Los modales fijan la fecha al abrir; esto centra la rueda ahí */
  window.syncDateWheel = function(inputId){
    var picker = pickers[inputId];
    if (picker) syncPicker(picker, picker.input.value || todayISO());
  };

  /* Al guardar, la rueda se asienta en el valor elegido antes del submit */
  document.addEventListener("submit", function(){
    Object.keys(pickers).forEach(function(id){
      var picker = pickers[id];
      ["day", "month", "year"].forEach(function(u){
        var wheel = picker.wheels[u];
        cancelAnimationFrame(wheel.raf);
        wheel.offset = selectedIndex(wheel);
        renderWheel(wheel);
      });
      updatePicker(picker);
    });
  }, true);
})();
