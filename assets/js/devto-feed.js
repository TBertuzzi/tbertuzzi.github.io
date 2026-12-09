'use strict';
/* Public DEV.to feed: no API key, backend or build step required. */
(() => {
  const section = document.querySelector('#conteudos');
  if (!section) return;
  const slots = [...section.querySelectorAll('[data-devto-article]')];
  const status = section.querySelector('#devto-status');
  if (!slots.length || !status || typeof fetch !== 'function') return;

  const username = 'tbertuzzi';
  const endpoint = 'https://dev.to/api/articles?username=' + username + '&per_page=4';
  const dateFormat = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit', month: 'short', year: 'numeric', timeZone: 'America/Sao_Paulo'
  });

  function normalizeArticle(value) {
    if (!value || typeof value !== 'object' || typeof value.title !== 'string' ||
        typeof value.url !== 'string' || typeof value.user?.username !== 'string' ||
        value.user.username.toLowerCase() !== username) return null;
    const title = value.title.trim();
    const published = value.published_at || value.published_timestamp;
    if (!title || typeof published !== 'string') return null;
    const date = new Date(published);
    if (!Number.isFinite(date.getTime())) return null;
    let url;
    try { url = new URL(value.url); } catch (_) { return null; }
    if (url.origin !== 'https://dev.to' || url.username || url.password ||
        !url.pathname.startsWith('/' + username + '/') ||
        url.pathname === '/' + username + '/') return null;
    url.search = '';
    url.hash = '';
    return {
      title,
      url: url.href,
      date,
      description: typeof value.description === 'string' ? value.description.trim() : ''
    };
  }

  async function updateArticles() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(endpoint, {
        headers: { Accept: 'application/vnd.forem.api-v1+json' },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        cache: 'no-store',
        signal: controller.signal
      });
      if (!response.ok) throw new Error('DEV.to unavailable');
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Invalid DEV.to response');
      const seen = new Set();
      const articles = data.map(normalizeArticle).filter(article => {
        if (!article || seen.has(article.url)) return false;
        seen.add(article.url);
        return true;
      }).sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, slots.length);
      if (!articles.length) throw new Error('No valid articles');

      // Retain existing elements and their focus; never inject HTML from the API.
      slots.forEach((slot, index) => {
        const article = articles[index];
        slot.hidden = !article;
        if (!article) return;
        const link = slot.matches('a') ? slot : slot.querySelector('h3 a');
        const title = slot.querySelector('h3 a') || slot.querySelector('h3');
        link.href = article.url;
        title.textContent = article.title;
        const description = slot.querySelector('p');
        description.textContent = article.description;
        description.hidden = !article.description;
        slot.querySelector('.article-meta').textContent = 'DEV.TO · ' + dateFormat.format(article.date);
      });
      section.dataset.feedState = 'live';
      status.textContent = 'Últimas publicações no DEV.to.';
    } catch (_) {
      // The curated HTML stays available offline, on timeouts and on API errors.
      section.dataset.feedState = 'fallback';
      status.textContent = 'Seleção de artigos do DEV.to. Veja todas as publicações no perfil.';
    } finally {
      clearTimeout(timeout);
    }
  }

  updateArticles();
})();
