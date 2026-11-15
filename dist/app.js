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
  const motionButton = $('#motion-toggle');
  if (motionButton) {
    let paused = false;
    motionButton.addEventListener('click', () => {
      paused = !paused;
      document.body.classList.toggle('motion-paused', paused);
      motionButton.setAttribute('aria-pressed', String(paused));
      $('.motion-label').textContent = paused ? 'Ativar movimento' : 'Pausar movimento';
      $('.motion-icon').textContent = paused ? '▷' : 'Ⅱ';
    });
  }
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    document.body.classList.add('js-motion');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    $$('.reveal').forEach((element) => observer.observe(element));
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

  // Cabeçalho: leve transparência com desfoque depois de rolar.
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

  // Se uma foto não carregar, fica só o fundo escuro com a retícula.
  $$('.media img').forEach((img) => {
    const fail = () => img.classList.add('img-missing');
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener('error', fail);
    img.addEventListener('load', () => img.classList.remove('img-missing'));
  });

  const calculator = $('#calculator');
  if (calculator) {
    const number = (id) => Math.max(0, Number($(id).value) || 0);
    const updateCalculator = () => {
      const minutes = Math.max(0, number('#calc-today') - number('#calc-after'));
      const hours = number('#calc-volume') * minutes / 60;
      $('#calc-hours').textContent = Math.round(hours).toLocaleString('pt-BR');
      $('#calc-money').textContent = (hours * number('#calc-cost')).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
    };
    calculator.addEventListener('input', updateCalculator);
    calculator.addEventListener('submit', (event) => event.preventDefault());
    updateCalculator();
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
