/* profile.html を profile-data.js の中身から組み立てる。中身の追加は profile-data.js だけで済む。
   見た目はリンクやカードを極力使わない、文字と画像中心のシンプルな一覧にしている。 */
(() => {
  const d = window.profileData || {};
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fill = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const img = (src, alt = '') => src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">` : '';

  document.getElementById('p-name').textContent = d.name || '';
  document.getElementById('p-role').textContent = d.role || '';
  document.getElementById('p-headline').innerHTML = String(d.headline || '').split('\n').map(line => `<span>${esc(line)}</span>`).join('');
  document.getElementById('p-lead').textContent = d.lead || '';
  document.getElementById('p-avatar').src = d.avatar || '';
  document.getElementById('p-hero-image').src = d.heroImage || '';

  fill('p-stats', (d.stats || []).map(s => `<li><b>${esc(s.value)}<small>${esc(s.unit)}</small></b><span>${esc(s.label)}</span></li>`).join(''));
  fill('p-services', (d.services || []).map((v, i) => `<li><span class="p-num">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p>${v.proof ? `<p class="p-proof">実績: ${esc(v.proof)}</p>` : ''}</div></li>`).join(''));
  fill('p-strengths', (d.strengths || []).map(v => `<li><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></li>`).join(''));
  if (d.contact) fill('contact', `<p class="p-kicker">CONTACT</p><h2>${esc(d.contact.title)}</h2><p>${esc(d.contact.text)}</p>
    <p class="p-contact-links">${(d.contact.links || []).map((l, i) => `<a class="${i === 0 ? 'is-main' : ''}" href="${esc(l.href)}" target="_blank" rel="noreferrer">${esc(l.label)}</a>`).join('')}</p>
    <p class="p-sns">${(d.links || []).map(l => `<a href="${esc(l.href)}" target="_blank" rel="noreferrer">${esc(l.label)}</a>`).join(' / ')}</p>`);
  if (d.message) fill('p-message', `<p>「${esc(d.message.title)}」</p><span>${esc(d.message.text)}</span>`);
  fill('p-career', (d.career || []).map(c => `<li><span>${esc(c.when)}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div></li>`).join(''));

  fill('p-talks', (d.talks || []).map(t => `<li><time>${esc(t.date)}</time><div><h3>${esc(t.title)}</h3>${t.note ? `<p>${esc(t.note)}</p>` : ''}</div></li>`).join(''));
  fill('p-slides', (d.slides || []).map(s => `<li><time>${esc(s.date)}</time><span>${esc(s.title)}</span></li>`).join(''));

  fill('p-works', (d.works || []).map(w => `<li${w.image ? '' : ' class="is-text"'}>${w.image ? `<figure>${img(w.image, w.title)}</figure>` : ''}
    <div><p class="p-work-meta"><time>${esc(w.date)}</time>${esc(w.tech)}</p><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div></li>`).join(''));

  fill('p-art', (d.art || []).map(x => `<figure class="p-art-item">${img(x.image, x.title)}<figcaption><b>${esc(x.title)}</b>${esc(x.text)}</figcaption></figure>`).join(''));
  fill('p-media', (d.media || []).map(esc).join('、'));
})();
