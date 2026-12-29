(() => {
  'use strict';
  const toggle = document.querySelector('.vm-mobile-toggle');
  const nav = document.querySelector('#vm-navigation');
  const serviceMenu = document.querySelector('.vm-menu');
  const closeNavigation = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Открыть меню');
    toggle.textContent = '☰';
    nav.classList.remove('is-open');
  };
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    toggle.textContent = open ? '×' : '☰';
    nav.classList.toggle('is-open', open);
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.vm-header')) {
      closeNavigation();
      if (serviceMenu) serviceMenu.open = false;
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (serviceMenu?.open) {
      serviceMenu.open = false;
      serviceMenu.querySelector('summary').focus();
    } else if (toggle?.getAttribute('aria-expanded') === 'true') {
      closeNavigation();
      toggle.focus();
    }
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    closeNavigation();
    if (serviceMenu) serviceMenu.open = false;
  }));
  window.matchMedia('(min-width: 681px)').addEventListener('change', event => {
    if (event.matches) closeNavigation();
  });

  const normalize = text => String(text ?? '').normalize('NFKC').toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
  const scope = document.querySelector('[data-filter-scope]');
  if (!scope) return;
  const query = scope.querySelector('[data-filter-query]');
  const category = scope.querySelector('[data-filter-category]');
  const items = [...scope.querySelectorAll('[data-filter-item]')];
  const count = scope.querySelector('[data-filter-count]');
  const empty = scope.querySelector('[data-filter-empty]');
  const params = new URLSearchParams(window.location.search);
  if (params.has('q')) query.value = params.get('q');
  if (category && params.has('category')) {
    const incoming = params.get('category');
    if (![...category.options].some(option => option.value === incoming)) {
      category.add(new Option(incoming, incoming));
    }
    category.value = incoming;
  }
  function applyFilters(updateURL = true) {
    const terms = normalize(query.value).split(' ').filter(Boolean);
    const selected = normalize(category?.value);
    const visible = [];
    for (const item of items) {
      const matchesText = terms.every(term => normalize(item.dataset.search).includes(term));
      const matchesCategory = !selected || String(item.dataset.category || '').split('|').some(c => normalize(c) === selected);
      const matches = matchesText && matchesCategory;
      item.hidden = !matches;
      if (matches) visible.push(item);
    }
    count.textContent = `Найдено: ${visible.length} из ${items.length}`;
    empty.hidden = visible.length > 0;
    if (updateURL) {
      const url = new URL(window.location.href);
      query.value.trim() ? url.searchParams.set('q', query.value.trim()) : url.searchParams.delete('q');
      category?.value ? url.searchParams.set('category', category.value) : url.searchParams.delete('category');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
    return visible;
  }
  query.addEventListener('input', () => applyFilters());
  category?.addEventListener('change', () => applyFilters());
  scope.querySelector('[data-filter-reset]')?.addEventListener('click', () => {
    query.value = '';
    if (category) category.value = '';
    applyFilters();
    query.focus();
  });
  window.addEventListener('popstate', () => {
    const p = new URLSearchParams(window.location.search);
    query.value = p.get('q') || '';
    if (category) category.value = p.get('category') || '';
    applyFilters(false);
  });
  applyFilters(false);

  const modelContext = document.modelContext;
  if (!modelContext?.registerTool) return;
  const lifecycle = new AbortController();
  window.addEventListener('pagehide', () => lifecycle.abort(), { once: true });
  const kind = scope.dataset.filterScope;
  const titles = { prices: 'Поиск по ценам', doctors: 'Выбор врача', analyses: 'Поиск анализов', services: 'Поиск направления' };
  const schema = {
    type: 'object',
    properties: { query: { type: 'string', maxLength: 200 } },
    required: ['query'],
    additionalProperties: false
  };
  if (category) schema.properties.category = { type: 'string', enum: [...category.options].map(o => o.value) };
  try {
    Promise.resolve(modelContext.registerTool({
      name: `filter_${kind}`,
      title: titles[kind],
      description: 'Изменяет видимые результаты поиска на текущей странице. Не записывает на приём и не отправляет сведения в клинику.',
      inputSchema: schema,
      annotations: { readOnlyHint: false, untrustedContentHint: true },
      execute(input) {
        if (!input || typeof input !== 'object' || typeof input.query !== 'string' || input.query.length > 200) throw new Error('Укажите поисковый запрос строкой длиной до 200 символов.');
        if (Object.keys(input).some(k => !['query', ...(category ? ['category'] : [])].includes(k))) throw new Error('Неизвестный параметр.');
        if (input.category !== undefined && (!category || typeof input.category !== 'string' || ![...category.options].some(o => o.value === input.category))) throw new Error('Неизвестное направление.');
        query.value = input.query;
        if (category) category.value = input.category || '';
        const matches = applyFilters();
        return { count: matches.length, results: matches.slice(0, 20).map(item => ({ text: item.textContent.replace(/\s+/g, ' ').trim(), url: item.querySelector('a')?.getAttribute('href') || null })) };
      }
    }, { signal: lifecycle.signal })).catch(() => {});
  } catch (_) { /* Browsers without a usable model context keep the same interface. */ }
})();
