'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../assets/js/devto-feed.js'), 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));

function article(slug, date, extra = {}) {
  return {
    title: slug, url: `https://dev.to/tbertuzzi/${slug}`, published_at: date,
    description: `Resumo de ${slug}`, user: { username: 'tbertuzzi' }, ...extra
  };
}

// Minimal DOM contract: an attempted HTML insertion fails the test.
function textNode(text) {
  return {
    textContent: text, hidden: false,
    set innerHTML(_) { throw new Error('Untrusted HTML must never be inserted'); }
  };
}

function setup(fetchImpl) {
  const slots = Array.from({ length: 4 }, (_, index) => {
    const title = textNode(`Seleção ${index}`);
    const description = textNode(`Descrição ${index}`);
    const meta = textNode('Editorial');
    const link = index === 0 ? null : title;
    const slot = {
      hidden: false, href: `https://dev.to/tbertuzzi/selecao-${index}`,
      matches: selector => selector === 'a' && index === 0,
      querySelector: selector => ({ 'h3': title, 'h3 a': link, 'p': description, '.article-meta': meta })[selector],
      title, description, meta
    };
    if (link) link.href = slot.href;
    return slot;
  });
  const status = textNode('Seleção de artigos do DEV.to.');
  const section = {
    dataset: { feedState: 'fallback' },
    querySelectorAll: () => slots,
    querySelector: () => status
  };
  let timer, delay, cleared = false;
  const calls = [];
  const context = {
    document: { querySelector: () => section }, URL, AbortController, Intl,
    fetch: fetchImpl && ((url, options) => { calls.push({ url, options }); return fetchImpl(url, options); }),
    setTimeout: (callback, ms) => { timer = callback; delay = ms; return 1; },
    clearTimeout: () => { cleared = true; }
  };
  const snapshot = () => slots.map(slot => ({
    title: slot.title.textContent, description: slot.description.textContent,
    href: slot.matches('a') ? slot.href : slot.title.href, meta: slot.meta.textContent, hidden: slot.hidden
  }));
  const before = snapshot();
  vm.runInNewContext(source, context);
  return { slots, status, section, calls, before, snapshot,
    expire: () => timer(), get delay() { return delay; }, get cleared() { return cleared; } };
}

const ok = data => async () => ({ ok: true, json: async () => data });

test('a new publication becomes the featured article on the next page load', async () => {
  const previous = [article('anterior', '2026-08-01T12:00:00Z')];
  const first = setup(ok(previous));
  await tick();
  assert.equal(first.slots[0].title.textContent, 'anterior');
  const next = setup(ok([...previous, article('novo', '2026-12-09T12:00:00Z')]));
  await tick();
  assert.equal(next.slots[0].title.textContent, 'novo');
  assert.equal(next.slots[0].href, 'https://dev.to/tbertuzzi/novo');
  assert.equal(next.slots[1].title.textContent, 'anterior');
  assert.equal(next.section.dataset.feedState, 'live');
  assert.match(next.slots[0].meta.textContent, /2026/);
  assert.equal(next.calls.length, 1);
  assert.equal(next.calls[0].url, 'https://dev.to/api/articles?username=tbertuzzi&per_page=4');
  assert.equal(next.calls[0].options.credentials, 'omit');
  assert.equal(next.calls[0].options.cache, 'no-store');
  assert.equal(next.cleared, true);
});

test('only the four newest distinct articles are displayed', async () => {
  const data = Array.from({ length: 5 }, (_, i) => article(`artigo-${i}`, `2026-12-0${i + 1}T12:00:00Z`));
  data.push({ ...data[4], url: data[4].url + '?tracking=1#section' });
  const page = setup(ok(data));
  await tick();
  assert.deepEqual(page.slots.map(s => s.title.textContent), ['artigo-4', 'artigo-3', 'artigo-2', 'artigo-1']);
  assert.equal(page.slots[0].href, 'https://dev.to/tbertuzzi/artigo-4');
});

test('network and HTTP errors preserve the editorial articles', async t => {
  for (const [name, fetchImpl] of [
    ['offline', async () => { throw new TypeError('Offline'); }],
    ['rate limit', async () => ({ ok: false, status: 429 })],
    ['server error', async () => ({ ok: false, status: 503 })],
    ['invalid JSON', async () => ({ ok: true, json: async () => { throw new SyntaxError(); } })]
  ]) {
    await t.test(name, async () => {
      const page = setup(fetchImpl);
      await tick();
      assert.deepEqual(page.snapshot(), page.before);
      assert.equal(page.section.dataset.feedState, 'fallback');
      assert.match(page.status.textContent, /Veja todas/);
      assert.equal(page.cleared, true);
    });
  }
});

test('empty or invalid responses preserve the editorial articles', async () => {
  const valid = article('teste', '2026-12-01T12:00:00Z');
  const unsafe = [
    null, { ...valid, user: { username: 'outro' } },
    { ...valid, url: 'https://example.com/tbertuzzi/teste' },
    { ...valid, url: 'javascript:alert(1)' },
    { ...valid, url: 'https://dev.to/outro/teste' },
    { ...valid, url: 'https://usuario:senha@dev.to/tbertuzzi/teste' },
    { ...valid, published_at: 'invalid' }, { ...valid, title: ' ' }
  ];
  for (const data of [[], { error: 'Unexpected response' }, unsafe]) {
    const page = setup(ok(data));
    await tick();
    assert.deepEqual(page.snapshot(), page.before);
    assert.equal(page.section.dataset.feedState, 'fallback');
  }
});

test('partial responses hide unused cards and insert content only as text', async () => {
  const title = '<img src=x onerror=alert(1)>';
  const page = setup(ok([article('seguro', '2026-12-01T12:00:00Z', { title, description: '' })]));
  await tick();
  assert.equal(page.slots[0].title.textContent, title);
  assert.equal(page.slots[0].description.hidden, true);
  assert.deepEqual(page.slots.map(s => s.hidden), [false, true, true, true]);
});

test('a stalled request is aborted after eight seconds without losing articles', async () => {
  const page = setup((_, options) => new Promise((resolve, reject) => {
    options.signal.addEventListener('abort', () => reject(new Error('Aborted')));
  }));
  assert.equal(page.delay, 8000);
  page.expire();
  await tick();
  assert.equal(page.calls[0].options.signal.aborted, true);
  assert.deepEqual(page.snapshot(), page.before);
  assert.equal(page.cleared, true);
});

test('browsers without fetch keep the editorial content', () => {
  const page = setup(undefined);
  assert.deepEqual(page.snapshot(), page.before);
  assert.equal(page.section.dataset.feedState, 'fallback');
});
