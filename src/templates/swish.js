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

// Names and effects as they read in the game.
const SKILLS = [
  ['heavy', 'Heavy', 'Jumps lower, baskets score double.'],
  ['light', 'Light', 'Jumps higher, baskets score double.'],
  ['bomb', 'Bomb', 'Score before it blows for 6 extra points.'],
  ['mini', 'Mini', 'Smaller hoop, a Swish adds 8 points.'],
  ['ghost', 'Ghost', 'The hoop fades, baskets add 4 points.'],
  ['chaos', 'Chaos', 'More arrows jump higher, baskets add 4.'],
  ['vampire', 'Vampire', 'Taps cost time, a Swish adds 5 points.'],
  ['freeze', 'Freeze', 'The clock stops while you score.'],
  ['assist', 'Assist', 'A hand grabs the ball and dunks it.'],
];

const COURTS = [
  ['night', 'Night', 'The ball drops through a lime-green hoop on a dark olive court, with the word Unstoppable below it'],
  ['twilight', 'Twilight', 'A flaming ball falls past a blue hoop on a navy court, with the words On fire beside it'],
  ['sunset', 'Sunset', 'The ball drops through a red hoop on a warm amber court, with the words Clean shot below it'],
  ['neon', 'Neon', 'The ball drops through a pink hoop on a violet court, with the words On fire below it'],
];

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
    <img class="swish-wheel__art" src="${media(base, 'match-wheel')}" alt="The match wheel, split into nine skills" width="888" height="918" loading="lazy" decoding="async" />
  </div>
  <ul class="swish-skills">${SKILLS.map(
    ([id, name, text]) => `<li>
      <img src="${media(base, `skill-${id}`)}" alt="" width="208" height="208" loading="lazy" decoding="async" />
      <div><h3 class="swish-skills__name">${name}</h3><p>${text}</p></div>
    </li>`,
  ).join('')}</ul>
</section>

<section class="container swish-block" aria-labelledby="courts-title">
  <h2 class="section-title" id="courts-title">Four courts. Same hoop. New excuses.</h2>
  <ul class="swish-courts" tabindex="0" aria-label="Courts">${COURTS.map(
    ([id, name, alt]) => `<li><figure>${phone(base, `court-${id}`, alt)}<figcaption>${name}</figcaption></figure></li>`,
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
