// EmyoT.fun :: the shelf.
//
// Adding a game is one entry here. The page around it is SRT-B&W: the card is
// a hairline cell, the screenshot sits in a bg-3 media well, and the only
// colour on the page is whatever the screenshots themselves carry.

const GAMES = [
  {
    title: 'Coreloom',
    href: 'coreloom/',
    img: 'img/coreloom.webp',
    kind: 'Programming puzzle',
    blurb: 'Place chips, draw wires between their ports and write assembly to turn one stream of numbers into another. 23 assignments, and then the real game: doing it again in fewer cycles.',
  },
  {
    title: 'The Shifting Mansion',
    href: 'shifting-mansion/',
    img: 'img/mansion.webp',
    kind: 'Horror exploration',
    blurb: 'A cursed house that rearranges itself every night. Explore room by room, gather keys and clues, manage your sanity, and stay ahead of the thing stalking you. Five nights.',
  },
  {
    title: 'The Drowned Lexicon',
    href: 'drowned-lexicon/',
    img: 'img/lexicon.webp',
    kind: 'Decipherment',
    blurb: 'Ninety signs of a dead script, seventy-two days, and no dictionary. Work out what each one means from the clay tablets alone. Every seed writes a different language, so nobody has solved yours before.',
  },
  {
    title: 'Decay Heat',
    href: 'decay-heat/',
    img: 'img/decay-heat.webp',
    kind: 'Reactor simulation',
    blurb: 'The night shift in the control room of a pressurised water reactor. Read the gauges, work the procedures, keep it on the grid. Tripping the reactor is always safe and always costs a fortune. Fourteen ways a night can go wrong.',
  },
  {
    title: 'Detour',
    href: 'detour/',
    img: 'img/detour.webp',
    kind: 'Tactical board game',
    blurb: 'A 1v1 race across a 9×9 board. Move a step, or spend your turn walling your opponent into the long way around. Play a friend, or a bot that reads several moves ahead.',
  },
];

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

function card(game) {
  const a = el('a', 'cell game');
  a.href = game.href;

  const shot = el('div', 'game__shot');
  const img = new Image();
  img.src = game.img;
  img.alt = `${game.title} screenshot`;
  img.width = 1200;
  img.height = 750;
  img.loading = 'lazy';
  img.decoding = 'async';
  shot.append(img);

  const body = el('div', 'game__body');
  const links = el('p', 'links');
  links.append(el('span', null, 'Play'));
  body.append(el('span', 'lbl', game.kind), el('h3', null, game.title), el('p', null, game.blurb), links);

  a.append(shot, body);
  return a;
}

const grid = document.getElementById('grid');
for (const game of GAMES) grid.append(card(game));
