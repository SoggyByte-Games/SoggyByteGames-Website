/** Game pages: the Swish Happens match wheel spins, and picking a court or a cat repaints the page. */

// Motion copied from the game: a fast spin that crawls to a peg, waits, then slips past it or rolls back.
const SLOW = 2;
const HOLD = 0.35;
const DURATION = 2.8;
const CREEP = 1.2;

/** `entry`: where the pointer meets the winner's first peg. `span`: the slice's width. Degrees. */
function spinEnd(entry, span, over) {
  const room = Math.min(Math.max(span * 0.3, 7.2), 16);
  return over
    ? { hold: entry - 0.5, stop: entry + room }
    : { hold: entry + span - 0.5, stop: entry + span - Math.min(room, span - 7) };
}

function spinAngle(time, { hold, stop }) {
  if (time < SLOW) {
    const left = 1 - time / SLOW;
    return (hold - CREEP) * (1 - left ** 3 * (1 + 3 * (1 - left)));
  }
  if (time < SLOW + HOLD) return hold - CREEP * (1 - (time - SLOW) / HOLD);
  const u = Math.min(1, (time - SLOW - HOLD) / (DURATION - SLOW - HOLD));
  return hold + (stop - hold) * u * u * (3 - 2 * u);
}

/** `ticket` runs from 0 to 360, so a wider slice wins more often. */
function pickSlice(slices, ticket) {
  let left = ticket;
  return slices.find((s) => (left -= s.span) < 0) ?? slices[slices.length - 1];
}

function initWheel(host, reduced) {
  const rotor = host.querySelector('[data-rotor]');
  const pointer = host.querySelector('[data-pointer]');
  const button = document.querySelector('[data-spin]');
  const result = document.querySelector('[data-result]');
  const slices = [...rotor.querySelectorAll('[data-slice]')].map((icon) => ({
    icon,
    id: icon.dataset.slice,
    start: Number(icon.dataset.start),
    span: Number(icon.dataset.span),
  }));
  let angle = 0;
  let last = null;
  let spinning = false;

  const turn = (to, kick) => {
    angle = to;
    rotor.setAttribute('transform', `rotate(${-to})`);
    // Icons stay upright, as they do in the game.
    for (const s of slices) s.icon.setAttribute('transform', `rotate(${to})`);
    pointer.setAttribute('transform', `rotate(${24 * kick} 0 -440)`);
  };

  const settle = (winner) => {
    turn(angle % 360, 0);
    last = winner;
    spinning = false;
    button.removeAttribute('aria-disabled');
    winner.icon.classList.add('is-winner');
    const item = document.querySelector(`[data-skill="${winner.id}"]`);
    item.classList.add('is-on');
    const name = document.createElement('strong');
    name.textContent = `${item.querySelector('h3').textContent} active`;
    const text = document.createElement('span');
    text.append(name, item.querySelector('p').textContent);
    const art = item.querySelector('img').cloneNode();
    result.replaceChildren(art, text);
  };

  const spin = () => {
    if (spinning) return;
    spinning = true;
    button.setAttribute('aria-disabled', 'true');
    last?.icon.classList.remove('is-winner');
    document.querySelector('.swish-skills .is-on')?.classList.remove('is-on');
    result.textContent = 'Spinning…';
    let winner;
    do winner = pickSlice(slices, Math.random() * 360);
    while (winner === last);

    const from = angle;
    const end = spinEnd(1080 + winner.start - from, winner.span, Math.random() < 0.5);
    if (reduced()) {
      turn(from + end.stop, 0);
      settle(winner);
      return;
    }
    let began;
    let hit = -Infinity;
    const frame = (now) => {
      began ??= now;
      const time = (now - began) / 1000;
      const to = from + spinAngle(time, end);
      let kick = 0;
      for (const { start } of slices) {
        if (Math.floor((angle - start) / 360) !== Math.floor((to - start) / 360)) hit = now;
        const past = ((((to - start + 180) % 360) + 360) % 360) - 180;
        if (past > -3 && past < 7) kick = Math.max(kick, Math.sin(((past + 3) * Math.PI) / 10));
      }
      const spring = Math.max(0, 1 - (now - hit) / 85);
      turn(to, Math.max(kick, spring * spring));
      if (time < DURATION) requestAnimationFrame(frame);
      else settle(winner);
    };
    requestAnimationFrame(frame);
  };

  button.addEventListener('click', spin);
  host.addEventListener('click', spin);
}

function initCourts() {
  const courts = [...document.querySelectorAll('[data-pick-court]')];
  for (const court of courts) {
    court.addEventListener('click', () => {
      const on = court.getAttribute('aria-pressed') !== 'true';
      for (const c of courts) c.setAttribute('aria-pressed', String(on && c === court));
      if (on) document.body.dataset.court = court.dataset.pickCourt;
      else delete document.body.dataset.court;
    });
  }
}

export function initSwish({ reduced }) {
  const wheel = document.querySelector('[data-wheel]');
  if (wheel) initWheel(wheel, reduced);
  initCourts();
}
