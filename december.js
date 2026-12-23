'use strict'
// Рисованные детали фасада и интерактивный Мандарин.
function winterLights() {
  const ink = '#102432'
  const cord =
    'M-12 10C32 5 38 57 21 66C-6 79 -1 31 33 33C83 36 96 107 175 96C237 87 259 27 324 50C383 71 344 109 335 85C324 58 365 27 407 34'
  const bulbs = [
    [2, 10, -16],
    [28, 27, -25],
    [21, 66, 33],
    [58, 41, -32],
    [91, 66, -40],
    [127, 88, -12],
    [167, 97, 9],
    [210, 84, 21],
    [246, 62, 20],
    [282, 46, -7],
    [318, 48, -34],
    [350, 65, -40],
    [340, 91, -22],
    [373, 37, 8],
  ]
  return svg(
    390,
    130,
    ln(cord, ink, 2.4) +
      bulbs
        .map(([x, y, a], i) => {
          const col = ['#ff6446', '#ffd74e', '#64a6ff', '#8ae1ae', '#ff868d'][i % 5]
          return group(
            rec(-2.5, -1, 5, 6, ink, 1) +
              anim(
                'lamp-fade',
                dot(0, 10, 9, col + '46') +
                  path('M-3.1 4Q-7 12 0 17Q7 14 3.1 4Z', col, ink, 1.3) +
                  ln('M-1.6 7L-1.8 10', '#fff9ec', 1.2),
                -i * 0.51,
              ),
            'transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"',
          )
        })
        .join(''),
  )
}

function winterCat(reaction = -1, hasStar = true) {
  const black = '#101a2a',
    blue = '#20344b',
    milk = '#fff3d6',
    gold = '#ffd45c',
    red = '#ed382f'
  const layer = (art) => group(art, 'style="filter:drop-shadow(.6px 1.6px 1.3px #160e254d)"')
  const eye = (x, flip) =>
    pos(
      x,
      43,
      reaction >= 0
        ? ln('M-8 1Q-1 -8 7 0', gold, 3.5)
        : anim(
            'wink',
            path('M-10 -4Q-1 -12 10 -3Q9 8 1 8Q-9 8 -10 -4Z', '#0a1120') +
              path('M-10 -5Q0 -12 10 -4Q8 7 1 7Q-8 7 -10 -5Z', gold) +
              path('M-10 -5Q0 -12 10 -4Q0 -7 -10 -5Z', '#fff0a0') +
              path('M-7 3Q0 7 9 0Q3 13 -7 3Z', '#eea73a') +
              path('M1 -6C8 -6 7 6 2 6C-2 6 -3 -5 1 -6Z', '#0b1525') +
              dot(2 - flip * 1.8, -3, 1.8, milk),
          ),
      1,
      flip,
    )
  const cut = 'M15 35L14 10L18 8L36 20Q48 17 60 20L78 8L81 10L79 34L85 48L81 48L85 54L78 55L79 58Q67 70 48 69Q27 70 16 58L17 55L10 54L14 48L10 47Z'
  const head =
    pos(0.7, 1.6, path(cut, '#080f1c')) +
    path(cut, black) +
    path('M15 35L14 10L18 8L36 20Q48 17 60 20L78 8L65 29L48 24L33 32L19 49L10 47Z', blue) +
    path('M14 10L18 8L36 20L30 21L18 13L15 35Z', '#405a70') +
    path('M19 15L31 24L20 32ZM76 15L64 24L75 32Z', '#da6558') +
    path('M19 15L31 24L24 25ZM76 15L72 25L64 24Z', '#ffab7b') +
    path('M36 20Q48 17 60 20L48 25L44 36Z', '#2d455e') +
    path('M48 25L60 20L50 35Z', '#192a3e') +
    path('M14 48L33 53L42 66L20 57L10 54ZM81 48L64 54L57 66L76 56L85 54Z', blue) +
    eye(32, 1) +
    eye(63, -1) +
    path('M43 51L52 51L48 56Z', '#ff9882') +
    path('M48 51H52L48 56Z', '#de625e') +
    ln('M48 56Q46 61 41 58M48 56Q50 61 55 58', milk, 1.5) +
    path('M27 50L3 45L27 52ZM27 54L5 58L27 56ZM69 50L92 45L69 52ZM69 54L90 58L69 56Z', '#c6d6d8')
  const scarf =
    path('M25 64Q47 71 70 62L73 74Q55 83 23 75Z', '#ac202a') +
    path('M25 63Q48 71 70 62L71 71Q48 80 23 73Z', red) +
    path('M25 63Q48 71 70 62L60 68L36 71L24 68Z', '#ff6445') +
    path('M34 65L38 66L37 75L32 75ZM59 65L63 64L65 73L61 74Z', '#ffc973') +
    path('M39 72L50 72L35 91L24 85Z', '#bc2132') +
    path('M39 72L48 72L34 87L24 85Z', '#fa4b32') +
    path('M31 79L39 82L37 84L29 81Z', gold)
  const tail = anim(
    'tail',
    ln('M64 84Q81 90 83 78Q82 68 87 68', black, 9) +
      ln('M68 81Q80 86 80 77Q80 66 86 66', '#2f465c', 2.6),
  )
  // Две грани каждого луча сходятся в центре бумажной звезды.
  const jewel = hasStar
    ? pos(17, 77, layer(
        path('M0 -16L5 -6L16 -5L8 3L10 14L0 9L-10 14L-8 3L-16 -5L-5 -6Z', '#d78521') +
        path('M0 -16L0 0L-5 -6ZM16 -5L0 0L5 -6ZM10 14L0 0L8 3ZM-10 14L0 0L0 9ZM-16 -5L0 0L-8 3Z', gold) +
        anim('glow', path('M0 -16L0 0L5 -6ZM-16 -5L-5 -6L0 0ZM-10 14L-8 3L0 0Z', '#fff2a3')) +
        path('M0 0L16 -5L8 3ZM0 0L10 14L0 9Z', '#f3a12c'),
      ))
    : ''
  const paws =
    path('M36 92Q35 81 44 82Q51 83 49 92ZM53 92Q51 81 60 82Q68 82 67 92Z', milk) +
    path('M36 92L48 86L49 92ZM53 92L66 86L67 92Z', '#dec7a4')
  return svg(
    96,
    96,
    tail +
      path('M22 90Q26 65 42 62L65 59L74 90Z', black) +
      path('M64 68L74 90L65 84L56 77Z', blue) +
      anim('cat-face', layer(head + scarf)) +
      paws +
      jewel +
      (reaction >= 0
        ? anim('love-pop', path('M47 7C39 0 32 9 47 18C62 7 54 0 47 7Z', red) +
            path('M47 7C39 0 32 9 47 18Z', '#ff7555'))
        : ''),
    'xMidYMid meet',
  )
}

function accentSpark() {
  return svg(
    48,
    48,
    path(
      'M24 2L27 17L39 9L32 21L46 24L30 27L36 42L25 32L19 47L18 30L3 35L14 24L1 15L17 18Z',
      '#ffde57',
      '#132538',
      2,
    ) + ln('M22 20L20 26M28 21L26 26', '#132538', 2.3),
  )
}

function sketchArrow() {
  return svg(38, 24, ln('M3 16Q17 8 33 11M23 3L35 11L26 21', '#fff7dd', 3.5))
}

function facade() {
  if (!document.getElementById('lightline')) {
    const strand = document.createElement('div')
    strand.id = 'lightline'
    strand.setAttribute('aria-hidden', 'true')
    strand.innerHTML = winterLights()
    document.querySelector('main').appendChild(strand)
  }
}

function doorEffect(button) {
  if (paused || !button.animate || !button.classList.contains('on')) return
  const glow = button.querySelector('.cutScene') || button
  glow.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(1.35)' }, { filter: 'brightness(1)' }], {
    duration: 420,
  })
}

function setPreviewTools() {
  // Оставляем на главном экране только навигацию по датам.
  const tools = document.querySelector('footer .demo')
  tools.hidden = true
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') document.body.classList.add('keyboard')
  })
  document.addEventListener('pointerdown', () => document.body.classList.remove('keyboard'))
}
