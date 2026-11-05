(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motionButton = $('#motion-toggle');
  let paused = reducedMotion.matches;
  const syncMotion = () => {
    document.body.classList.toggle('motion-paused', paused);
    motionButton.setAttribute('aria-pressed', String(paused));
    motionButton.disabled = reducedMotion.matches;
    $('.motion-label').textContent = reducedMotion.matches ? 'Movimento reduzido' : paused ? 'Ativar movimento' : 'Pausar movimento';
    $('.motion-icon').textContent = paused ? '▷' : 'Ⅱ';
  };
  syncMotion();
  motionButton.addEventListener('click', () => { paused = !paused; syncMotion(); });
  reducedMotion.addEventListener('change', (event) => { paused = event.matches; syncMotion(); });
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
  window.matchMedia('(min-width: 821px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

  const tabs = $$('.solution-tab');
  const activateTab = (tab, focus = false) => {
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); activateTab(tabs[next], true); }
    });
  });

  $('#inspect-docs').addEventListener('click', () => {
    const evidence = $('#document-evidence');
    evidence.hidden = !evidence.hidden;
    $('#inspect-docs').setAttribute('aria-expanded', String(!evidence.hidden));
    $('#inspect-docs').setAttribute('aria-label', evidence.hidden ? 'Ver origem da divergência' : 'Ocultar origem da divergência');
  });
  $('#review-docs').addEventListener('click', () => {
    $('#review-state').textContent = 'Simulação concluída: caso direcionado à equipe de operação. Nenhum envio real foi feito.';
    $('#review-docs').hidden = true;
  });

  const directions = {
    dados: {
      title: 'Começar pelos dados integrados.',
      description: 'Mapeie como a mesma operação aparece nos diferentes sistemas. Escolha uma fonte de referência por informação e uma amostra de processos para validar os vínculos.',
      next: 'Separar uma amostra de operações, seus identificadores e os relatórios usados pela equipe.'
    },
    documentos: {
      title: 'Começar pela conferência documental.',
      description: 'Escolha uma comparação que se repete na rotina. Defina os campos críticos, os documentos de origem e quem deve revisar cada tipo de divergência.',
      next: 'Reunir pedidos, invoices e packing lists de uma amostra, incluindo casos com diferenças conhecidas.'
    },
    custos: {
      title: 'Começar pela visão de custos e margem.',
      description: 'Reconstrua o custo previsto e o realizado de operações encerradas. Identifique fontes, critérios de rateio e despesas que costumam ficar fora da análise.',
      next: 'Separar planilhas de estimativa, despesas conciliadas, receitas e regras de rateio.'
    },
    processos: {
      title: 'Começar pelas pendências da operação.',
      description: 'Mapeie as etapas, os responsáveis e as dependências de um processo. Identifique a fonte de cada atualização e o que significa uma pendência estar resolvida.',
      next: 'Escolher processos em andamento e listar status, responsáveis, prazos e fontes de atualização.'
    }
  };
  let currentSummary = '';
  const form = $('#mapping-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const priority = String(formData.get('pain'));
    const direction = directions[priority];
    if (!direction) return;
    const sources = formData.getAll('source').map(String);
    const sourceText = sources.length ? sources.join(', ') : 'A definir no diagnóstico';
    const volume = String(formData.get('volume'));
    $('#result-title').textContent = direction.title;
    $('#result-description').textContent = direction.description;
    const details = $('#result-sources');
    details.replaceChildren();
    const sourceLine = document.createElement('div');
    sourceLine.textContent = 'Fontes indicadas: ' + sourceText;
    const volumeLine = document.createElement('div');
    volumeLine.textContent = 'Volume mensal: ' + volume;
    const nextLine = document.createElement('div');
    nextLine.textContent = 'Para a conversa: ' + direction.next;
    details.append(sourceLine, volumeLine, nextLine);
    currentSummary = [
      'ALTAMIRA BRASIL',
      'MAPEAMENTO INICIAL DA OPERAÇÃO',
      '',
      direction.title,
      '',
      direction.description,
      '',
      'Fontes indicadas: ' + sourceText,
      'Volume mensal: ' + volume,
      '',
      'PRÓXIMO PASSO',
      direction.next,
      '',
      'Resumo preliminar. Escopo, prazo e viabilidade dependem de uma análise da operação.',
      'Este resumo foi gerado no navegador. Nenhuma solicitação foi enviada à Altamira.'
    ].join('\n');
    form.hidden = true;
    $('#mapping-result').hidden = false;
    $('#saved-state').textContent = '';
    $('#mapping-result').focus({ preventScroll: true });
    $('#mapping-result').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'nearest' });
  });
  $('#edit-summary').addEventListener('click', () => {
    form.hidden = false;
    $('#mapping-result').hidden = true;
    $('#pain-choice').focus({ preventScroll: true });
  });
  $('#download-summary').addEventListener('click', () => {
    if (!currentSummary) return;
    const blob = new Blob(['\uFEFF' + currentSummary], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'altamira-mapeamento-inicial.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    $('#saved-state').textContent = 'Arquivo preparado para download. Nenhuma solicitação foi enviada.';
  });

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
