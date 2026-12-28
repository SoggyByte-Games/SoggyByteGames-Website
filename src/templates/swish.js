import { esc, safeUrl, arrowIcon, storeCta } from './util.js';

export const SWISH_SLUG = 'swish-happens';

export const swishMeta = {
  title: 'Swish Happens',
  path: `/${SWISH_SLUG}/`,
  description:
    'Swish Happens is a one-tap basketball game for iOS and Android. Beat the clock, chain clean shots and let the match wheel change your ball mid-round.',
};

const STEPS = [
  ['Tap', 'Every tap bounces the ball. That’s the only button there is.'],
  ['Swish', 'Miss the rim, hit the net. Each clean shot in a row is worth more than the last.'],
  ['Hurry', 'Every basket refills the clock. The better you get, the less it gives back.'],
];

// Names and effects as they read in the game. The weights are the game's own chances (out of 1200).
const SKILLS = [
  ['heavy', 'Heavy', 'Jumps lower, baskets score double.', 270],
  ['light', 'Light', 'Jumps higher, baskets score double.', 270],
  ['bomb', 'Bomb', 'Score before it blows for 6 extra points.', 120],
  ['mini', 'Mini', 'Smaller hoop, a Swish adds 8 points.', 120],
  ['ghost', 'Ghost', 'The hoop fades, baskets add 4 points.', 120],
  ['chaos', 'Chaos', 'More arrows jump higher, baskets add 4.', 48],
  ['vampire', 'Vampire', 'Taps cost time, a Swish adds 5 points.', 102],
  ['freeze', 'Freeze', 'The clock stops while you score.', 102],
  ['assist', 'Assist', 'A hand grabs the ball and dunks it.', 48],
];

const COURTS = [
  ['night', 'Night', 'The ball drops through a lime-green hoop on a dark olive court, with the word Unstoppable below it'],
  ['twilight', 'Twilight', 'A flaming ball falls past a blue hoop on a navy court, with the words On fire beside it'],
  ['sunset', 'Sunset', 'The ball drops through a red hoop on a warm amber court, with the words Clean shot below it'],
  ['neon', 'Neon', 'The ball drops through a pink hoop on a violet court, with the words On fire below it'],
];

// The match wheel, drawn from the game's own sizes and colours (890 units across, centred on 0,0).
const WHEEL_ORDER = ['light', 'heavy', 'bomb', 'vampire', 'chaos', 'mini', 'ghost', 'assist', 'freeze'];
const WHEEL_COLORS = ['#fff0c9', '#c7d69c', '#ffb568', '#e4e7be', '#f6d198'];
const WHEEL_TOTAL = SKILLS.reduce((sum, skill) => sum + skill[3], 0);

/** Clockwise angle from the top, in degrees, to a point at `radius`. */
const polar = (deg, radius) => {
  const a = (deg * Math.PI) / 180;
  return [Math.sin(a) * radius, -Math.cos(a) * radius].map((n) => n.toFixed(1));
};

function wheel(base) {
  const image = (file, x, y, w, h = w) =>
    `<image href="${media(base, file)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" />`;
  let edge = (-180 * SKILLS.find(([id]) => id === WHEEL_ORDER[0])[3]) / WHEEL_TOTAL;
  const slices = WHEEL_ORDER.map((id, i) => {
    const span = (360 * SKILLS.find((skill) => skill[0] === id)[3]) / WHEEL_TOTAL;
    const start = edge;
    edge += span;
    const radius = 890 * (span < 25 ? 0.32 : 0.28);
    const size = Math.min(1.94 * radius * Math.sin((span * Math.PI) / 360), 178) * 0.847;
    const [px, py] = polar(start, 399);
    return {
      slice: `<path d="M0 0L${polar(start, 400.5).join(' ')}A400.5 400.5 0 0 1 ${polar(edge, 400.5).join(' ')}Z" fill="${WHEEL_COLORS[i % 5]}" />`,
      seam: `<path d="M0 0L${polar(start, 400.5).join(' ')}" stroke="#222912" stroke-width="10" />`,
      peg: image('wheel-pin', px - 19, py - 19, 38),
      icon: `<g transform="translate(${polar(start + span / 2, radius).join(' ')})"><g data-slice="${id}" data-start="${start}" data-span="${span}">${image(`skill-${id}`, -size / 2, -size / 2, size)}</g></g>`,
    };
  });
  const layer = (name) => slices.map((s) => s[name]).join('');
  return `<svg viewBox="-445 -481 890 928" aria-hidden="true" focusable="false">
      <circle r="445" fill="#3c4725" />
      <circle r="418" fill="none" stroke="#bbc295" stroke-width="16" stroke-dasharray="4 39.773" stroke-dashoffset="2" />
      <circle r="411.5" fill="#a3ac67" /><circle r="407.5" fill="#222912" />
      <g data-rotor>${layer('slice')}${layer('seam')}${layer('icon')}${layer('peg')}</g>
      <circle r="95.5" fill="#222912" /><circle r="89" fill="#fff0c7" /><circle r="82.5" fill="#222912" />${image('wheel-ball', -80, -80, 160)}
      <g data-pointer>${image('wheel-pointer', -39, -422.8, 78)}</g>${image('wheel-pin', -39.5, -479.5, 79)}
    </svg>`;
}

const media = (base, file) => `${base}media/${SWISH_SLUG}/${file}.webp`;

const phone = (base, file, alt, eager = false) =>
  `<div class="phone"><img src="${media(base, file)}" alt="${esc(alt)}" width="648" height="1152" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" /></div>`;

export function swishPage(cfg, base) {
  const game = cfg.games.find((g) => g.slug === SWISH_SLUG);
  const email = safeUrl(`mailto:${cfg.contact.email}`);
  return `<section class="container swish-hero" aria-labelledby="swish-title">
  <div class="swish-hero__copy">
    <p class="kicker">One-tap basketball</p>
    <h1 class="swish-hero__logo" id="swish-title"><img src="${media(base, 'logo')}" alt="${esc(game.title)}" width="932" height="401" fetchpriority="high" /></h1>
    <p class="swish-hero__line">One tap. One hoop. The clock is not your friend.</p>
    <div class="stores">
      ${storeCta({ title: game.title, store: 'Google Play', state: 'Android', url: game.googlePlayUrl })}
      ${storeCta({ title: game.title, store: 'App Store', the: 'the ', state: 'iPhone', url: game.appStoreUrl })}
    </div>
  </div>
  ${phone(base, 'hero', 'A burning bomb ball drops through the hoop, with the word Perfect and a times six combo below it', true)}
</section>

<section class="container swish-block" aria-labelledby="play-title">
  <h2 class="section-title" id="play-title">Easy to start. Hard to put down.</h2>
  <ol class="swish-steps">${STEPS.map(
    ([name, text]) => `<li><h3 class="swish-steps__name">${name}</h3><p>${text}</p></li>`,
  ).join('')}</ol>
</section>

<section class="container swish-block" aria-labelledby="wheel-title">
  <div class="swish-wheel">
    <div class="swish-wheel__copy">
      <h2 class="section-title" id="wheel-title">Then the wheel spins.</h2>
      <p class="swish-text">Mid-round, the match wheel hands you a new skill and the rules change. Some help. Some only look like they do.</p>
    </div>
    <div class="swish-wheel__art" data-wheel>${wheel(base)}</div>
    <div class="swish-wheel__controls">
      <button class="btn btn--light" type="button" data-spin><span class="btn__fill" aria-hidden="true"></span>Spin the wheel</button>
      <p class="swish-wheel__result" role="status" data-result>Thin slices are rare, same as in the game.</p>
    </div>
  </div>
  <ul class="swish-skills">${SKILLS.map(
    ([id, name, text]) => `<li data-skill="${id}">
      <img src="${media(base, `skill-${id}`)}" alt="" width="208" height="208" loading="lazy" decoding="async" />
      <div><h3 class="swish-skills__name">${name}</h3><p>${text}</p></div>
    </li>`,
  ).join('')}</ul>
</section>

<section class="container swish-block" aria-labelledby="courts-title">
  <h2 class="section-title" id="courts-title">Four courts. Same hoop. New excuses.</h2>
  <p class="swish-text swish-courts__hint">Tap a court and this page moves in.</p>
  <ul class="swish-courts">${COURTS.map(
    ([id, name, alt]) => `<li><button class="swish-court" type="button" aria-pressed="false" data-pick-court="${id}">${phone(base, `court-${id}`, alt)}<span class="swish-court__name">${name}</span></button></li>`,
  ).join('')}</ul>
</section>

<section class="container swish-block" aria-labelledby="facts-title">
  <h2 class="visually-hidden" id="facts-title">Details</h2>
  <dl class="game__meta">
    <div><dt>Platforms</dt><dd>${esc(game.platforms.join(' & '))}</dd></div>
    <div><dt>Status</dt><dd><span class="pulse" aria-hidden="true"></span>${esc(game.status)}</dd></div>
    <div><dt>Challenges</dt><dd>20 levels</dd></div>
    <div><dt>Languages</dt><dd>10</dd></div>
    ${email ? `<div><dt>Support</dt><dd><a class="inline-link" href="${esc(email)}">${esc(cfg.contact.email)}</a></dd></div>` : ''}
    <div><dt>Privacy</dt><dd><a class="inline-link" href="${base}swish-happens-privacy/">Privacy Policy</a></dd></div>
  </dl>
  <p class="swish-more"><a class="btn btn--light" href="${base}#games"><span class="btn__fill" aria-hidden="true"></span>All our games${arrowIcon}</a></p>
</section>`;
}
