/* profile.html を profile-data.js の中身から組み立てる。中身の追加は profile-data.js だけで済む。 */
(() => {
  const d = window.profileData || {};
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ext = href => /^https?:/.test(href || '');
  const a = (href, label, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${esc(href)}"${ext(href) ? ' target="_blank" rel="noreferrer"' : ''}>${esc(label)}${ext(href) ? ' ↗' : ''}</a>`;
  const fill = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const img = (src, alt = '') => src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">` : '';

  document.getElementById('p-name').textContent = d.name || '';
  document.getElementById('p-role').textContent = d.role || '';
  document.getElementById('p-lead').textContent = d.lead || '';
  document.getElementById('p-avatar').src = d.avatar || '';
  document.getElementById('p-hero-image').src = d.heroImage || '';
  fill('p-links', (d.links || []).map(l => `<li>${a(l.href, l.label)}</li>`).join(''));

  fill('p-stats', (d.stats || []).map(s => `<li><b>${esc(s.value)}<small>${esc(s.unit)}</small></b><span>${esc(s.label)}</span></li>`).join(''));

  fill('p-now', (d.now || []).map(n => `<article class="p-card${n.image ? '' : ' p-card-text'}">
    ${n.image ? `<figure>${img(n.image)}</figure>` : ''}
    <div class="p-card-body"><span class="p-label">${esc(n.label)}</span><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p>
    ${n.link ? a(n.link.href, n.link.label, 'p-link') : ''}</div></article>`).join(''));

  if (d.message) fill('p-message', `<p>「${esc(d.message.title)}」</p><span>${esc(d.message.text)}</span>`);

  fill('p-career', (d.career || []).map(c => `<li><span>${esc(c.when)}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div></li>`).join(''));

  fill('p-talks', (d.talks || []).map(t => `<article class="p-talk">
    <div class="p-talk-top"><span class="p-label">${esc(t.tag)}</span><time>${esc(t.date)}</time></div>
    <h3>${esc(t.title)}</h3>${t.note ? `<p>${esc(t.note)}</p>` : ''}
    <div class="p-talk-links">${(t.links || []).map(l => a(l.href, l.label)).join('')}</div></article>`).join(''));

  fill('p-slides', (d.slides || []).map(s => `<li data-topic="${esc(s.topic)}"><span>${esc(s.tag)}</span>${a(s.href, s.title)}<time>${esc(s.date)}</time></li>`).join(''));
  const buttons = [...document.querySelectorAll('.p-filter button')];
  buttons.forEach(b => b.addEventListener('click', () => {
    buttons.forEach(x => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    document.querySelectorAll('#p-slides li').forEach(li => { li.hidden = b.dataset.topic !== 'all' && li.dataset.topic !== b.dataset.topic; });
  }));

  fill('p-works', (d.works || []).map(w => {
    const inner = `${w.image ? `<figure>${img(w.image)}</figure>` : `<figure class="p-noimg"><span>${esc(w.title)}</span></figure>`}
      <div class="p-work-body"><div class="p-work-top"><time>${esc(w.date)}</time><span>${esc(w.tech)}</span></div><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div>`;
    return w.href ? `<a class="p-work" href="${esc(w.href)}"${ext(w.href) ? ' target="_blank" rel="noreferrer"' : ''}>${inner}</a>` : `<div class="p-work">${inner}</div>`;
  }).join(''));

  fill('p-art', (d.art || []).map(x => `<figure class="p-art-item">${img(x.image, x.title)}<figcaption><b>${esc(x.title)}</b>${esc(x.text)}</figcaption></figure>`).join(''));
  fill('p-skills', (d.skills || []).map(s => `<li>${esc(s)}</li>`).join(''));
  fill('p-media', (d.media || []).map(s => `<li>${esc(s)}</li>`).join(''));
})();
