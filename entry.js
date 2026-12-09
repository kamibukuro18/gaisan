const content = window.siteContent;

const footerText = document.getElementById("footer-text");
const entryEyebrow = document.getElementById("entry-eyebrow");
const entryTitle = document.getElementById("entry-title");
const entryStatus = document.getElementById("entry-status");
const entryIntro = document.getElementById("entry-intro");
const highlightsList = document.getElementById("entry-highlights");
const sectionsRoot = document.getElementById("entry-sections");
const backLink = document.getElementById("back-link");
const heroMedia = document.getElementById("entry-hero-media");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getEntryData(type, slug) {
  const collection = content[type];

  if (!Array.isArray(collection)) {
    return null;
  }

  return collection.find((item) => item.slug === slug) || null;
}

function getBackHref(type) { return ['ideas', 'notes'].includes(type) ? 'index.html#memo-archive' : 'index.html#works'; }

function renderNotFound() {
  entryEyebrow.textContent = "Not Found";
  entryTitle.textContent = "ページが見つかりません";
  entryStatus.hidden = true;
  entryIntro.textContent =
    "指定された詳細ページが存在しないか、まだデータが追加されていません。";
  sectionsRoot.innerHTML = `
    <article class="entry-block">
      <h2>確認ポイント</h2>
      <ul class="entry-list">
        <li>URL の type と slug が正しいか</li>
        <li>content.js に対象のデータがあるか</li>
      </ul>
    </article>
  `;
}

function renderEntry(entry) {
  const page = entry.page || {};

  if (heroMedia) {
    const videoId = /^[\w-]{11}$/.test(entry.video || "") ? entry.video : "";
    heroMedia.hidden = !entry.cover && !videoId;
    heroMedia.classList.toggle("is-video", Boolean(videoId));
    heroMedia.innerHTML = videoId
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${videoId}" title="${escapeHtml(entry.title)}" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`
      : entry.cover
      ? `<img src="${escapeHtml(entry.cover)}" alt="${escapeHtml(page.heroAlt || entry.title)}">`
      : "";
  }

  const galleryRoot = document.getElementById("entry-gallery");
  const gallery = (page.gallery || entry.gallery || []).filter((image) => image.src !== entry.cover);
  if (galleryRoot) {
    galleryRoot.hidden = gallery.length === 0;
    galleryRoot.innerHTML = gallery.length
      ? `<div class="entry-gallery-grid">${gallery
          .map(
            (image) => `
              <figure class="entry-gallery-item">
                <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt || entry.title)}" loading="lazy">
                ${image.caption ? `<figcaption>${escapeHtml(image.caption)}</figcaption>` : ""}
              </figure>
            `
          )
          .join("")}</div>`
      : "";
  }

  document.title = `gaisan | ${entry.title}`;
  entryEyebrow.textContent = page.eyebrow || entry.meta || "Entry";
  entryTitle.textContent = entry.title;
  if (entry.status) {
    entryStatus.hidden = false;
    entryStatus.textContent = entry.status;
  } else {
    entryStatus.hidden = true;
    entryStatus.textContent = "";
  }
  entryIntro.textContent = page.intro || entry.summary || "";

  const highlights = page.highlights || [];
  if (highlights.length) {
    highlightsList.innerHTML = highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
  } else {
    highlightsList.innerHTML = `<li>${escapeHtml(entry.summary || "")}</li>`;
  }

  const sections = page.sections || [];
  sectionsRoot.innerHTML = sections
    .map((section) => {
      const paragraphs = (section.paragraphs || [])
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join("");
      const bullets = (section.bullets || [])
        .map((bullet) => `<li>${escapeHtml(bullet)}</li>`)
        .join("");
      const links = (section.links || [])
        .map(
          (link) => `
            <li>
              <a class="entry-link" href="${escapeHtml(link.href)}" target="_blank" rel="noreferrer">
                ${escapeHtml(link.label)}
              </a>
            </li>
          `
        )
        .join("");

      return `
        <article class="entry-block">
          <h2>${escapeHtml(section.title || "")}</h2>
          ${paragraphs}
          ${links ? `<ul class="entry-list">${links}</ul>` : ""}
          ${bullets ? `<ul class="entry-list">${bullets}</ul>` : ""}
        </article>
      `;
    })
    .join("");
}

footerText.textContent = content.footer;

const params = new URLSearchParams(window.location.search);
const type = params.get("type");
const slug = params.get("slug");
const entry = type && slug ? getEntryData(type, slug) : null;

backLink.href = getBackHref(type);

if (entry) {
  renderEntry(entry);
  const action = window.portfolioUI.primaryAction({ ...entry, collection: type });
  if (action) {
    const link = document.createElement("a");
    link.className = "action-link entry-primary-action";
    link.href = action.href;
    link.textContent = action.label + " ↗";
    link.target = "_blank";
    link.rel = "noreferrer";
    document.querySelector(".hero-actions").prepend(link);
  }
} else {
  renderNotFound();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entryItem) => {
      if (entryItem.isIntersecting) {
        entryItem.target.classList.add("is-visible");
        observer.unobserve(entryItem.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});
