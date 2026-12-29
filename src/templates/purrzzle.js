import { esc, safeUrl, arrowIcon, storeCta, phone } from './util.js';

export const PURRZZLE_SLUG = 'purrzzle';

export const purrzzleMeta = {
  title: 'Purrzzle',
  path: `/${PURRZZLE_SLUG}/`,
  themeColor: '#f1ede6',
  colorScheme: 'light',
  description:
    'Purrzzle is a cozy cat match-3 for iOS and Android. Line up square cats, make special ones and clear a hundred levels.',
};

const STEPS = [
  ['Swap', 'Slide a cat onto its neighbour. If nothing lines up they trade back, and the move is still yours.'],
  ['Match', 'Line up three of the same cat to clear them. Bigger shapes leave a special cat behind.'],
  ['Collect', 'Every level has a goal and a set number of moves. Get there before they run out.'],
];

// Names and rules as they are in the game.
const SPECIALS = [
  ['star', 'Star Cat', 'Match four in a line. It clears a whole row or column.'],
  ['bomb', 'Bomb Cat', 'Match four in a square. It clears everything around it.'],
  ['bird', 'Yarn Bird', 'Match an L or a T. It flies off and hits a target for you.'],
  ['hexpaw', 'HexPaw', 'Match five in a line. It collects up to five cats of one kind.'],
  ['rainbow', 'Rainbow Cat', 'Match six in a line. It goes with any two matching cats.'],
  ['pair', 'Two at once', 'Swap two special cats with each other and stand back.'],
];

const OBSTACLES = [
  ['box', 'Taped box', 'Match beside it to peel the tape and free the cat.'],
  ['cabinet', 'Toy cabinet', 'Four doors, four toys. Match by each door.'],
  ['cushion', 'Giant cushion', 'Pop all four buttons to hit every obstacle at once.'],
  ['den', 'Cat den', 'Its flap opens and closes every turn. Hit it while it’s open.'],
  ['pillow', 'Torn pillow', 'Miss a turn and its feathers spread.'],
  ['mill', 'Yarn machine', 'It keeps wrapping cats in yarn until you hit it three times.'],
];

const CATS = [
  ['orange', 'Orange tabby'],
  ['gray', 'Spotted grey'],
  ['cream', 'Fluffy cream'],
  ['purple', 'Purple'],
  ['pink', 'Pink'],
];

const SCREENS = [
  ['map', 'The level map, a path of cushions across a patchwork quilt'],
  ['cabinet', 'A level with toy cabinets among the cats'],
  ['cushion', 'A level with giant buttoned cushions among the cats'],
  ['den', 'A level with cat dens, boxes and gates among the cats'],
];

const media = (base, file) => `${base}media/${PURRZZLE_SLUG}/${file}.webp`;

const list = (base, items) => `<ul class="swish-skills">${items
  .map(
    ([id, name, text]) => `<li>
      <img src="${media(base, id)}" alt="" width="208" height="208" loading="lazy" decoding="async" />
      <div><h3 class="swish-skills__name">${name}</h3><p>${text}</p></div>
    </li>`,
  )
  .join('')}</ul>`;

export function purrzzlePage(cfg, base) {
  const game = cfg.games.find((g) => g.slug === PURRZZLE_SLUG);
  const email = safeUrl(`mailto:${cfg.contact.email}`);
  return `<section class="container swish-hero" aria-labelledby="purrzzle-title">
  <div class="swish-hero__copy">
    <p class="kicker">${esc(game.genre)}</p>
    <h1 class="swish-hero__logo" id="purrzzle-title"><img src="${media(base, 'logo')}" alt="${esc(game.title)}" width="932" height="536" fetchpriority="high" /></h1>
    <p class="swish-hero__line">${esc(game.teaser)}</p>
    <div class="stores">
      ${storeCta({ title: game.title, store: 'Google Play', state: 'Android', url: game.googlePlayUrl })}
      ${storeCta({ title: game.title, store: 'App Store', the: 'the ', state: 'iPhone', url: game.appStoreUrl })}
    </div>
  </div>
  ${phone(media(base, 'hero'), 'A bomb cat and a star cat go off together, sweeping three rows and three columns of cats off the board', true)}
</section>

<section class="container swish-block" aria-labelledby="play-title">
  <h2 class="section-title" id="play-title">Three cats in a row. You know the rest.</h2>
  <ol class="swish-steps">${STEPS.map(
    ([name, text]) => `<li><h3 class="swish-steps__name">${name}</h3><p>${text}</p></li>`,
  ).join('')}</ol>
</section>

<section class="container swish-block" aria-labelledby="specials-title">
  <h2 class="section-title" id="specials-title">Bigger match, stranger cat.</h2>
  <p class="swish-text">The shape you make decides who turns up. One of them is a bird. Nobody has told the cats.</p>
  ${list(base, SPECIALS)}
</section>

<section class="container swish-block" aria-labelledby="cats-title">
  <h2 class="section-title" id="cats-title">Five cats. Pick a favourite.</h2>
  <p class="swish-text swish-courts__hint">Tap a cat and this page changes its coat.</p>
  <ul class="purr-cats">${CATS.map(
    ([id, name]) => `<li><button class="swish-court" type="button" aria-pressed="false" data-pick-court="${id}"><img src="${media(base, `cat-${id}`)}" alt="" width="224" height="224" loading="lazy" decoding="async" /><span class="swish-court__name">${name}</span></button></li>`,
  ).join('')}</ul>
</section>

<section class="container swish-block" aria-labelledby="obstacles-title">
  <h2 class="section-title" id="obstacles-title">The house fights back.</h2>
  <p class="swish-text">New things get in the way as you go, and each one has its own rule.</p>
  ${list(base, OBSTACLES)}
  <ul class="swish-courts">${SCREENS.map(([id, alt]) => `<li>${phone(media(base, `screen-${id}`), alt)}</li>`).join('')}</ul>
</section>

<section class="container swish-block" aria-labelledby="facts-title">
  <h2 class="visually-hidden" id="facts-title">Details</h2>
  <dl class="game__meta">
    <div><dt>Platforms</dt><dd>${esc(game.platforms.join(' & '))}</dd></div>
    <div><dt>Status</dt><dd><span class="pulse" aria-hidden="true"></span>${esc(game.status)}</dd></div>
    <div><dt>Levels</dt><dd>100</dd></div>
    <div><dt>Languages</dt><dd>English &amp; Turkish</dd></div>
    ${email ? `<div><dt>Support</dt><dd><a class="inline-link" href="${esc(email)}">${esc(cfg.contact.email)}</a></dd></div>` : ''}
  </dl>
  <p class="swish-more"><a class="btn btn--light" href="${base}#games"><span class="btn__fill" aria-hidden="true"></span>All our games${arrowIcon}</a></p>
</section>`;
}
