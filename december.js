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
  const black = '#132538',
    milk = '#fff8e9',
    gold = '#ffd041',
    salmon = '#ff8066',
    red = '#f04634'
  const eye = (x, flip) =>
    pos(
      x,
      47,
      reaction >= 0
        ? ln('M-7 1Q0 -7 7 0', milk, 3.8)
        : anim(
            'wink',
            path('M-11 -3Q0 -10 11 -3Q5 10 -6 5Q-10 3 -11 -3Z', milk) +
              dot(1, -0.5, 4.7, gold) +
              path('M0 -5Q5 -3 2 4Q-2 4 0 -5Z', black) +
              dot(2, -2.5, 1.3, milk),
          ),
      1,
      flip,
    )
  const head =
    path(
      'M20 33Q17 22 17 10Q18 7 37 21Q48 18 61 21Q77 8 80 10L78 32Q84 39 82 51L85 55L79 56L80 60L71 63Q60 73 43 70Q25 70 17 60L11 58L15 54L9 52L15 48Q13 42 20 33Z',
      black,
      milk,
      3.3,
    ) +
    path('M22 18L32 25L22 30ZM74 18L65 25L74 28Z', salmon) +
    ln('M38 23L42 28M48 22L49 28M56 23L55 26', '#375570', 2.4) +
    eye(33, 1) +
    eye(62, -1) +
    path('M44 52Q48 51 52 52L48 56Z', salmon) +
    ln('M48 56Q48 62 42 59M48 56Q50 62 55 58', milk, 1.4) +
    ln('M25 51L8 46M25 55L6 55M69 51L88 46M70 55L91 56', black, 1.7) +
    ln('M27 51L20 50M27 55L18 55M69 51L76 49M69 55L76 55', milk, 1.1)
  const scarf =
    path('M28 66Q51 72 69 63L71 73Q62 79 46 78Q45 84 37 93L25 88L34 75L26 74Z', red, black, 1.6) +
    ln('M34 69L32 75M46 70L45 77M60 68L61 75M31 80L40 85', '#ffcb6e', 3.3)
  const tail = anim('tail', ln('M67 83Q83 87 83 74Q83 65 91 68', black, 8))
  const jewel = anim(
    'glow',
    path('M16 62L20 71L31 71L23 79L26 89L16 84L6 91L8 80L0 73L12 72Z', gold, black, 1.7) +
      ln('M16 68L15 75L7 76', milk, 1.5),
  )
  const paws =
    dot(39, 87, 6, milk) +
    dot(58, 87, 6, milk) +
    ln('M37 87L37 91M42 88L42 91M55 88L55 91M60 88L60 90', black, 1)
  return svg(
    96,
    96,
    tail +
      path('M23 90Q24 65 42 62L66 59L74 90Z', black) +
      anim('cat-face', head + scarf) +
      paws +
      (hasStar ? jewel : '') +
      (reaction >= 0 ? anim('love-pop', path('M47 6C39 -2 32 8 47 17C62 6 54 -1 47 6Z', red)) : ''),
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

function facade(day) {
  const shades = ['#c96a51', '#bc5641', '#b85148', '#9e4451', '#853f4c', '#653852', '#463657']
  document.documentElement.style.setProperty('--brick', shades[day])
  document.documentElement.style.setProperty('--lamp-alpha', String(0.76 + day * 0.04))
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
  const glow = button.querySelector('svg')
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
