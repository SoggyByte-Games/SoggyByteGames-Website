export const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/** Only http(s) and mailto URLs are ever rendered as links. */
export const safeUrl = (url = '') =>
  /^(https:\/\/|http:\/\/|mailto:)/i.test(String(url).trim()) ? String(url).trim() : '';

export const SOCIAL_LABELS = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
};

/** Configured social links only, in a stable order. */
export function socialLinks(cfg) {
  return Object.entries(SOCIAL_LABELS)
    .map(([key, label]) => ({ key, label, url: safeUrl(cfg.social?.[key]) }))
    .filter((s) => s.url);
}

export const arrowIcon = `<svg class="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const externalIcon = `<svg class="icon icon--ext" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const lockIcon = `<svg class="icon icon--lock" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5" y="10.5" width="14" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;

/** Opens in a new tab without leaking the opener or referrer details. */
export const extAttrs = 'target="_blank" rel="noopener noreferrer"';

/** A 9:16 game screenshot in a phone frame. */
export const phone = (src, alt, eager = false) =>
  `<div class="phone"><img src="${src}" alt="${esc(alt)}" width="648" height="1152" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" /></div>`;

/** Store call-to-action: a live link once `url` is set, a locked "Coming soon" block until then. */
export function storeCta({ title, store, the = '', state, url }) {
  const href = safeUrl(url);
  if (href) {
    return `<a class="steam steam--live" href="${esc(href)}" ${extAttrs}>
      <span class="steam__label">${store}</span>
      <span class="steam__state">View ${esc(title)} on ${the}${store}${externalIcon}</span>
      <span class="visually-hidden"> (opens in a new tab)</span>
    </a>`;
  }
  // Locked state: deliberately not a link or a button, so it can never be activated.
  return `<div class="steam steam--locked" data-steam-locked>
      <p class="visually-hidden">${esc(title)} on ${the}${store}: coming soon. The store page is not available yet.</p>
      <div class="steam__inner" aria-hidden="true">
        <span class="steam__label">${store}</span>
        <span class="steam__state">${lockIcon}${state}</span>
        <span class="steam__blur">${esc(title)}</span>
      </div>
      <div class="steam__tape" aria-hidden="true">
        <div class="steam__tape-track" data-tape>${'<span>Coming soon</span>'.repeat(8)}</div>
      </div>
    </div>`;
}
