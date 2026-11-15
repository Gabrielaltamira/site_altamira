(() => {
  'use strict';
  // Link da agenda online. Enquanto vazio, os botões levam à seção #agendar do Início.
  const BOOKING_URL = '';
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  if (BOOKING_URL) {
    $$('.booking-link').forEach((link) => {
      link.href = BOOKING_URL;
      link.target = '_blank';
      link.rel = 'noopener';
    });
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const storage = {
    get(key) { try { return window.localStorage.getItem(key); } catch (error) { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch (error) { /* storage unavailable */ } },
  };

  // Hero reconciliation desk: one calm pass every cycle. Base CSS is the final state,
  // so without JS, with reduced motion or when paused the desk is shown complete.
  const desk = $('.desk');
  const CYCLE = 8200;
  const LIVE_FOR = 7200;
  let deskTimers = [];
  const stopDesk = () => {
    deskTimers.forEach(clearTimeout);
    deskTimers = [];
  };
  const runDesk = () => {
    if (!desk) return;
    stopDesk();
    desk.classList.remove('is-live');
    void desk.offsetWidth; // restart transitions from the hidden state
    desk.classList.add('is-live');
    deskTimers.push(setTimeout(() => desk.classList.remove('is-live'), LIVE_FOR));
    deskTimers.push(setTimeout(runDesk, CYCLE));
  };
  const startDesk = () => {
    if (!desk || reducedMotion.matches || document.body.classList.contains('motion-paused')) return;
    desk.classList.add('is-armed');
    deskTimers.push(setTimeout(runDesk, 500));
  };

  const motionButton = $('#motion-toggle');
  if (motionButton) {
    let paused = false;
    const applyMotion = (value) => {
      paused = value;
      document.body.classList.toggle('motion-paused', paused);
      motionButton.setAttribute('aria-pressed', String(paused));
      $('.motion-label').textContent = paused ? 'Ativar movimento' : 'Pausar movimento';
      $('.motion-icon').textContent = paused ? '▷' : 'Ⅱ';
    };
    if (storage.get('altamira-motion') === 'paused') applyMotion(true);
    motionButton.addEventListener('click', () => {
      applyMotion(!paused);
      storage.set('altamira-motion', paused ? 'paused' : 'running');
      if (paused) { stopDesk(); if (desk) desk.classList.remove('is-live'); }
      else startDesk();
    });
  }
  startDesk();
  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) { stopDesk(); if (desk) desk.classList.remove('is-armed', 'is-live'); }
  });
  // Do not run the desk while the tab is hidden.
  document.addEventListener('visibilitychange', () => {
    if (!desk || !desk.classList.contains('is-armed')) return;
    if (document.hidden) stopDesk();
    else if (!document.body.classList.contains('motion-paused')) runDesk();
  });

  // One-time reveals. Grids reveal their children in sequence (up to 6).
  $$('.product-cards, .method-grid, .card-row, .team-grid, .item-list').forEach((group) => {
    group.classList.add('stagger');
    Array.from(group.children).forEach((child, index) => child.style.setProperty('--i', Math.min(index, 5)));
  });
  $$('.mock').forEach((mock) => {
    $$('.mock-row, .mock-pair').filter((row) => mock.contains(row))
      .forEach((row, index) => row.style.setProperty('--i', index));
  });
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    document.body.classList.add('js-motion');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $$('.reveal, .stagger, .section-label, .mock').forEach((element) => observer.observe(element));
  }

  const menuButton = $('.menu-toggle');
  const menu = $('#mobile-menu');
  const setMenu = (open) => {
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('menu-open', open);
  };
  menuButton.addEventListener('click', () => setMenu(menu.hidden));
  $$('#mobile-menu a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) { setMenu(false); menuButton.focus(); }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

  // Cabeçalho: transparente sobre a abertura escura; calcário translúcido depois de rolar.
  const header = $('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Expandir/recolher genérico: <button data-expand aria-expanded aria-controls="id"> controla o painel [hidden].
  $$('[data-expand]').forEach((button) => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    });
  });

  // Se uma foto não carregar, fica só o fundo da marca.
  $$('.media img').forEach((img) => {
    const fail = () => img.classList.add('img-missing');
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener('error', fail);
    img.addEventListener('load', () => img.classList.remove('img-missing'));
  });

  // Simulação: debounce de 250 ms e contagem do valor anterior ao novo.
  const calculator = $('#calculator');
  if (calculator) {
    const hoursEl = $('#calc-hours');
    const moneyEl = $('#calc-money');
    const status = $('.calc-result');
    const formatHours = (value) => Math.round(value).toLocaleString('pt-BR');
    const formatMoney = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
    const number = (id) => Math.max(0, Number($(id).value) || 0);
    let shown = { hours: 0, money: 0 };
    let frame = 0;
    let timer = 0;
    let settle = 0;
    const compute = () => {
      const minutes = Math.max(0, number('#calc-today') - number('#calc-after'));
      const hours = number('#calc-volume') * minutes / 60;
      return { hours, money: hours * number('#calc-cost') };
    };
    const render = (values) => {
      hoursEl.textContent = formatHours(values.hours);
      moneyEl.textContent = formatMoney(values.money);
    };
    const animateTo = (target) => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) { shown = target; render(target); return; }
      const from = { ...shown };
      const start = performance.now();
      const duration = 450;
      status.setAttribute('aria-busy', 'true');
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = {
          hours: from.hours + (target.hours - from.hours) * eased,
          money: from.money + (target.money - from.money) * eased,
        };
        render(current);
        if (t < 1) frame = requestAnimationFrame(step);
        else { shown = target; render(target); status.removeAttribute('aria-busy'); }
      };
      frame = requestAnimationFrame(step);
      // Safety net: if frames are throttled (background tab), still land on the final value.
      clearTimeout(settle);
      settle = setTimeout(() => {
        cancelAnimationFrame(frame);
        shown = target; render(target); status.removeAttribute('aria-busy');
      }, duration + 150);
    };
    calculator.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => animateTo(compute()), 250);
    });
    calculator.addEventListener('submit', (event) => event.preventDefault());
    shown = compute();
    render(shown);
  }

  const privacy = $('#privacy-dialog');
  $('#privacy-open').addEventListener('click', () => privacy.showModal());
  $('.dialog-close').addEventListener('click', () => privacy.close());
  privacy.addEventListener('click', (event) => {
    if (event.target === privacy) {
      const bounds = privacy.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) privacy.close();
    }
  });
  $('#current-year').textContent = new Date().getFullYear();
})();
