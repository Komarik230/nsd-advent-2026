'use strict'
const $ = (s) => document.querySelector(s),
  cards = ['day25.png', 'day26.png', 'day27.png']
const C = '#251e35',
  F = '#fff4ce',
  I = '#182d48',
  R = '#c53431',
  G = '#14665c',
  Y = '#ffd56b',
  B = '#497dac',
  S = '#f3b074'
const rec = (x, y, w, h, f, r = 0, attr = '') =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="' +
    f +
    '" rx="' +
    r +
    '" ' +
    attr +
    '/>',
  dot = (x, y, r, c, a = '') =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" ' + a + '/>',
  path = (d, c, stroke = 'none', sw = 0, a = '') =>
    '<path d="' +
    d +
    '" fill="' +
    c +
    '" stroke="' +
    stroke +
    '" stroke-width="' +
    sw +
    '" stroke-linejoin="round" stroke-linecap="round" ' +
    a +
    '/>',
  ln = (d, c, w = 1) => path(d, 'none', c, w),
  group = (content, attr = '') => '<g ' + attr + '>' + content + '</g>',
  pos = (x, y, content, scale = 1, flip = 1) =>
    group(content, 'transform="translate(' + x + ' ' + y + ') scale(' + scale * flip + ' ' + scale + ')"'),
  anim = (c, s, del = 0) => group(s, 'class="' + c + '" style="animation-delay:' + del + 's"'),
  svg = (w, h, body, fit = 'none') =>
    '<svg viewBox="0 0 ' +
    w +
    ' ' +
    h +
    '" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="' +
    fit +
    '" aria-hidden="true">' +
    body +
    '</svg>',
  times = (n, fn) => Array.from({ length: n }, (_, j) => fn(j)).join(''),
  star = (x, y, r, c, n = 5) =>
    path(
      'M' +
        Array.from({ length: n * 2 }, (_, i) =>
          [
            x + Math.sin((Math.PI * i) / n) * r * (i % 2 ? 0.45 : 1),
            y - Math.cos((Math.PI * i) / n) * r * (i % 2 ? 0.45 : 1),
          ].join(' '),
        ).join('L') +
        'Z',
      c,
    ),
  led = (x, y, c, i = 1) =>
    anim(
      'glow',
      dot(x, y, 5, c, 'opacity=".24"') + dot(x, y, 2, c) + dot(x - 0.4, y - 0.8, 0.6, 'white'),
      -i * 0.42,
    )
function garland(base = 6, amp = 11) {
  return (
    ln('M0 ' + base + ' Q75 ' + (base + amp * 2) + ' 150 ' + base, I, 1.1) +
    times(13, (i) => {
      let x = 6 + i * 11.5,
        y = base + ((4 * x) / 150) * (1 - x / 150) * amp
      return rec(x - 1, y, 2, 3, C) + led(x, y + 4, [Y, '#ff7957', '#e6fff4', '#66dfbf'][i % 4], i)
    })
  )
}
function fir(x, y, s = 1, trim = true, topper = true) {
  let a =
    rec(-3, -20, 6, 22, '#76442f') +
    path(
      'M-36 0L-26 -16L-32 -15L-20 -36L-26 -34L-12 -56L-18 -53L0 -86L17 -55L12 -57L27 -35L21 -36L32 -16L25 -18L37 -1Z',
      '#0d544d',
    ) +
    path(
      'M0 -86L-17 -54L-10 -58L-27 -34L-20 -36L-32 -15L-26 -16L-36 0L-4 -1L12 -17L-3 -13L10 -35L-6 -32L8 -53L0 -51Z',
      '#217b61',
    )
  if (trim === 'bare') return pos(x, y, a, s)
  if (trim) {
    a +=
      ln('M-13 -59Q-4 -52 12 -53M-24 -38Q-2 -25 21 -34M-28 -20Q-5 -5 31 -16', '#edbf5d', 1.3) +
      times(19, (i) => {
        let cy = -62 + i * 3.1
        return led(Math.sin(i * 4.5) * (12 + 1.12 * i), cy, [Y, '#ff6754', '#f7f4d2'][i % 3], i)
      }) +
      (topper ? star(0, -83, 10, Y) : '')
  } else
    a += path(
      'M0 -86L-19 -56L-6 -63L-10 -55L1 -67L12 -62ZM-9 -54L-27 -35L-12 -39L-17 -34L-1 -40L9 -38L-1 -41ZM-20 -30L-32 -15L-18 -21L-21 -16L-3 -24L12 -20L6 -25Z',
      '#c9dbea',
    )
  return pos(x, y, a, s)
}
function gift(x, y, s, color) {
  return pos(
    x,
    y,
    rec(-14, -23, 28, 23, color) +
      rec(-16, -24, 32, 6, color) +
      rec(-2, -24, 4, 24, Y) +
      ln('M0 -24C-19 -44 -17 -17 0 -24C15 -41 19 -20 0 -24', Y, 2.6),
    s,
  )
}
function cat(x = 50, y = 142, s = 1) {
  return pos(
    x,
    y,
    anim(
      'kitty',
      anim('tail', ln('M8 -4Q29 -2 27 -16T39 -26', '#171b31', 6)) +
        path('M-13 1Q-18 -16 -6 -27L6 -26Q15 -18 14 1Z', '#1d2136') +
        path('M-9 -25Q-3 -18 0 -3L4 -21Z', '#f7edcf') +
        path('M-12 -35L-13 -46L-4 -39Q0 -41 5 -39L14 -45L12 -35C21 -15 -22 -15 -12 -35Z', '#1d2136') +
        anim('blink', dot(-6, -32, 2, Y) + dot(6, -32, 2, Y) + dot(-6, -32, 0.9, C) + dot(6, -32, 0.9, C)) +
        path('M-2 -28L2 -28L0 -26Z', '#e79388') +
        ln('M-8 -27L-18 -29M-9 -25L-17 -24M8 -27L17 -29M8 -25L17 -24', '#eae1ce', 0.7) +
        ln('M-8 -21Q0 -18 8 -21', '#d63c30', 3.7) +
        ln('M4 -19L8 -11', '#ca3527', 4) +
        ln('M6 -14L9 -15', '#f9cf7a', 1.3) +
        dot(-1, -17.5, 2.3, Y),
    ),
    s,
  )
}
function person(x, y, s, shirt, style, flip = 1, pose = 'talk') {
  let skin = style === 'brown' ? '#ae6547' : '#f7ac75',
    hair = ['old', 'grand', 'santa'].includes(style) ? '#f9ecce' : style === 'red' ? '#823420' : C
  let head =
    rec(-5, -51, 10, 13, skin, 1) +
    dot(1, -62, 14, skin) +
    path('M10 -64L18 -59L12 -57Z', skin) +
    dot(9, -64, 1.45, C) +
    dot(6, -57, 2.7, '#ec7556') +
    ln('M9 -54Q11 -53 13 -55', '#86362c', 1)
  head += path('M-9 -48Q-21 -55 -12 -70Q-6 -81 7 -76L15 -72L12 -68Q3 -71 -3 -63L-5 -57L-12 -57Z', hair)
  if (['bun', 'old', 'red'].includes(style))
    head += dot(-14, -74, 8, hair) + path('M-9 -73Q-3 -66 11 -67L8 -74Z', hair)
  if (style === 'girl')
    head += path('M-12 -65Q-25 -64 -19 -39Q-8 -51 -11 -56Z', hair) + dot(-13, -64, 3, R) + dot(-10, -66, 3, R)
  if (['old', 'grand'].includes(style))
    head += dot(9, -63, 4, 'none', 'stroke="' + I + '" stroke-width="1"') + ln('M-4 -64L5 -64', I, 1)
  if (style === 'grand') head += path('M6 -56Q9 -61 16 -57L16 -54Z', hair)
  if (style === 'santa')
    head +=
      path('M-11 -69Q-16 -96 7 -98L16 -70Z', R) +
      dot(7, -98, 5, F) +
      ln('M-13 -71Q0 -77 16 -71', F, 7) +
      path('M-9 -58Q3 -52 16 -58Q19 -38 4 -24Q-8 -32 -9 -58Z', F)
  let body =
    path('M-17 0L-15 -31Q-14 -48 1 -46Q15 -45 16 -24L19 1Z', shirt) +
    ln('M-6 -44Q0 -39 8 -43', F, 3) +
    ln('M-11 -25L-4 -19L3 -25L10 -19L15 -25', F, 2)
  let arm =
    pose === 'wave'
      ? 'M-4 -34Q9 -25 19 -41L23 -53'
      : pose === 'point'
        ? 'M-3 -34L9 -24L27 -29'
        : pose === 'tree'
          ? 'M-2 -36L9 -31L24 -48'
          : 'M-3 -35Q1 -16 20 -18'
  let loc =
    pose === 'wave' ? [24, -56] : pose === 'point' ? [30, -30] : pose === 'tree' ? [26, -50] : [22, -19]
  let sleeve = ln(arm, shirt, 9) + dot(...loc, 4.1, skin)
  if (pose === 'tree') sleeve += ln('M26 -51L26 -45', C) + dot(26, -42, 5, R) + dot(25, -44, 1.4, F)
  let main =
    body + anim('nod', head, (x % 5) * -0.63) + anim(pose === 'wave' ? 'wave' : 'dance', sleeve, -0.17 * x)
  return pos(x, y, main, s, flip)
}
function jars(x, y, n = 3, s = 1) {
  return pos(
    x,
    y,
    times(n, (i) => {
      let h = [21, 18, 25, 20][i % 4]
      return (
        rec(i * 17, -h, 14, h, ['#a63822', '#426c44', '#b96827', '#8f382e'][i % 4], 3) +
        rec(17 * i - 0.3, -h - 2, 14.5, 4, '#dba351', 1) +
        rec(i * 17 + 1, -11, 12, 5, F, 1) +
        ln('M' + (i * 17 + 3) + ' ' + (-h + 5) + 'v3', '#e5c099', 1.7)
      )
    }),
    s,
  )
}
function lamp(x, y) {
  return pos(
    x,
    y,
    rec(0, 0, 1.5, 22, C) +
      path('M-5 19L5 19L14 32L-14 32Z', '#c24629') +
      anim('glow', dot(0, 32, 5, '#fffaad') + dot(0, 32, 14, '#fffcab45')),
  )
}
function curtain(col, broad = false) {
  let w = broad ? 53 : 18
  return (
    path('M0 0H' + (w + 12) + 'Q' + w + ' 44 ' + (w - 8) + ' 89Q' + (w + 3) + ' 136 ' + w + ' 150H0Z', col) +
    ln('M9 0Q5 52 13 90L8 152', '#ffffff22', 4) +
    ln('M0 88L' + (w - 5) + ' 92', '#e1b370', 2)
  )
}
function tv() {
  return pos(
    82,
    116,
    rec(-4, 0, 55, 10, '#613e35') +
      rec(1, -36, 49, 36, '#152336', 3) +
      rec(4, -33, 43, 29, '#3963b3') +
      path('M6 -7V-15H15V-20H20V-13H35V-18H42V-11H47V-5H6Z', R) +
      rec(24, -22, 9, 14, R) +
      path('M23 -22L28 -33L33 -22Z', '#134d48') +
      star(28, -32, 3, Y) +
      dot(28, -17, 3, F) +
      ln('M28 -19V-17L30 -16', I) +
      anim('glow', rec(5, -33, 42, 28, '#bcffff24') + star(10, -26, 3, Y) + star(39, -22, 2, F)),
  )
}
function inside(j) {
  let base = ['#f5b560', '#f7bd7b', '#ffca7f', '#ee9c61', '#ffc26f', '#f7a74f', '#efac76'][j]
  let a =
    rec(0, 0, 150, 150, base) +
    times(14, (k) => rec(k * 12, 0, 3, 150, '#a8452612')) +
    rec(0, 118, 150, 34, '#a1482f') +
    rec(0, 116, 150, 4, '#784331') +
    rec(18, 31, 22, 28, '#794534') +
    rec(21, 34, 16, 22, F) +
    path('M21 55L27 44L32 50L34 48L37 55Z', '#58917a') +
    dot(33, 39, 2.6, R) +
    lamp(j % 2 === 0 ? 61 : 87, 0)
  if (j === 0)
    a += fir(99, 136, 1.04, state.seen[0] || 'bare', false) + person(43, 142, 1.1, R, 'bun', 1, 'tree')
  if (j === 1)
    a +=
      person(40, 138, 1.11, G, 'old') +
      person(107, 138, 1.05, '#344473', 'grand', -1) +
      rec(25, 109, 100, 42, '#b52728') +
      times(8, (i) => rec(28 + i * 12, 111, 3, 39, '#fbdc9b63')) +
      rec(23, 108, 104, 6, F) +
      rec(24, 123, 101, 3, '#fcd5a09a') +
      rec(58, 96, 30, 12, '#345894', 6) +
      rec(57, 94, 32, 3, B) +
      rec(69, 91, 8, 3, C) +
      times(3, (i) => anim('steam', ln('M' + (63 + i * 10) + ' 91q-4 -3 0 -7t0 -6', F, 2), -i * 0.55)) +
      dot(100, 104, 5, '#fd8f24') +
      dot(107, 103, 6, '#ff8622') +
      ln('M91 108H118', I, 2) +
      rec(31, 100, 11, 7, F, 2)
  if (j === 2)
    a +=
      tv() +
      rec(12, 107, 65, 43, '#744235', 9) +
      person(36, 142, 1.04, R, 'red', 1, 'point') +
      person(64, 145, 0.79, G, 'boy', 1, 'point') +
      rec(14, 119, 66, 26, '#88382e', 9) +
      jars(92, 142, 2, 0.8)
  if (j === 3)
    a +=
      person(104, 145, 1.12, G, 'boy', -1, 'wave') +
      person(57, 141, 0.88, R, 'girl', 1, 'point') +
      rec(17, 114, 66, 30, '#903b24', 5) +
      ln('M39 115V106H59V115', C, 3) +
      rec(23, 119, 54, 19, '#c76b35', 3) +
      rec(33, 114, 6, 30, Y) +
      rec(64, 114, 6, 30, Y) +
      rec(78, 121, 40, 25, B, 3) +
      rec(84, 126, 10, 7, F) +
      rec(88, 126, 19, 3, R)
  if (j === 4)
    a +=
      jars(12, 137, 2, 0.87) +
      person(67, 143, 1.19, '#8e3144', 'girl', 1, 'talk') +
      rec(20, 131, 110, 18, '#774432') +
      rec(87, 119, 31, 13, G, 5) +
      dot(102, 126, 5, F) +
      ln('M112 119q18 -2 7 -17t-14 -16', C, 1.5) +
      anim('wave', ln('M84 63Q98 71 89 90', G, 7) + rec(80, 61, 10, 9, G, 3) + rec(84, 85, 10, 8, G, 3)) +
      anim('glow', ln('M98 54Q108 65 104 75M103 48Q116 61 111 78', F, 2))
  if (j === 5)
    a +=
      rec(12, 113, 130, 32, '#813924') +
      (state.seen[5]
        ? person(105, 135, 1.04, G, 'boy', -1, 'wave')
        : path('M81 104L121 84L128 96L97 112Z', Y)) +
      times(state.seen[5] ? 14 : 3, (i) =>
        dot(20 + i * 7, 105 - (i % 3) * 6, 7, i % 2 ? '#e7651a' : '#ff9916'),
      ) +
      path('M14 103H96L85 122H26Z', G) +
      times(state.seen[5] ? 0 : 4, (i) => dot(31 + i * 24, 136 - (i % 2) * 4, 6, '#ff9022'))
  if (j === 6)
    a +=
      rec(33, 41, 85, 52, C, 3) +
      rec(37, 45, 77, 44, B) +
      anim('glow', path('M67 55L87 67L67 78Z', F)) +
      person(27, 149, 0.97, G, 'bun', 1, 'wave') +
      person(119, 149, 1.02, R, 'boy', -1, 'wave') +
      person(87, 149, 0.7, B, 'girl', 1, 'point') +
      person(59, 151, 0.66, '#c66528', 'boy', -1, 'wave')
  if (state.seen[j])
    a += [
      gift(54, 143, 1.06, G) + gift(83, 140, 1.14, R) + garland(4, 17),
      times(11, (i) => dot(41 + i * 3, 106 - (i % 3) * 3, 4, i % 2 ? G : '#ffe2a4')) +
        path('M35 102H77L68 117H45Z', '#196993'),
      garland(8, 17) + garland(20, 17),
      rec(78, 126, 24, 11, F, 2) + person(124, 148, 0.89, R, 'grand', -1, 'wave'),
      times(3, (i) =>
        anim(
          'note',
          pos(82 + i * 17, 49 - (i % 2) * 10, dot(0, 0, 5, R) + ln('M4 0v-17l9 3', R, 3)),
          i * -0.7,
        ),
      ),
      times(9, (i) => dot(30 + i * 7, 88 - (i % 3) * 6, 8, i % 2 ? '#ff7c1f' : '#f89322')),
      rec(37, 45, 77, 44, I) +
        (state.cats.includes(6)
          ? anim('glow', star(77, 66, 19, Y))
          : pos(37, 47, fir(36, 39, 0.42, true, false) + gift(18, 40, 0.62, R))),
    ][j]
  return (
    a +
    curtain(['#71342c', '#9e392d', '#923540', '#8f3737', '#22535a', '#7d3239', '#81384b'][j]) +
    pos(150, 0, curtain(j % 2 ? '#9b4033' : '#85363a'), 1, -1) +
    (j === 2 && !state.seen[j] ? ln('M0 3Q75 20 150 3', I, 1.4) : garland(3, 8))
  )
}
function room(j, on, other, hasCat, near = false) {
  let a
  if (on) a = inside(j)
  else {
    let mid = j % 2 === 0 ? '#374969' : '#333c58',
      cc = ['#55567b', '#4b6380', '#3f516a', '#47496c', '#3c536d', '#475471', '#384e6d'][j]
    a =
      rec(0, 0, 150, 150, mid) +
      rec(0, 110, 150, 40, '#212d43') +
      rec(53, 32, 34, 39, '#253249') +
      rec(56, 35, 28, 33, '#3f4e6a') +
      path('M56 66L67 44L71 54L80 45L84 58V68H56Z', '#2a3a52') +
      rec(12, 105, 58, 46, '#253247', 8)
    if (!other && j % 3 === 2) a += rec(92, 46, 4, 95, '#212d43') + path('M81 43H107L118 72H70Z', '#213046')
    if (!other || j % 2 === 0) a += curtain(cc, true) + pos(150, 0, curtain(cc, true), 1, -1)
    else a += rec(0, 0, 150, 64, '#263755') + times(9, (k) => rec(0, k * 7, 150, 5, cc))
    a += path('M0 90L109 0H150L0 108Z', '#d9eeff0c') + rec(0, 0, 150, 150, '#12254047')
    if (other) {
      const props = [
        path('M94 128Q72 95 98 112Q91 79 108 111Q144 93 107 128Z', '#5a9f81') +
          path('M87 123H117L111 143H94Z', '#cc7153'),
        jars(77, 143, 3, 1.16),
        rec(103, 86, 4, 57, '#be9c6c') +
          path('M91 72H119L129 99H81Z', '#e8bd60') +
          rec(93, 138, 24, 5, '#be9c6c'),
        times(
          4,
          (k) =>
            rec(74 + (k % 2) * 6, 135 - k * 10, 48, 9, ['#dc9061', '#76a896', '#e7c381', '#a96261'][k], 2) +
            rec(84 + (k % 2) * 6, 137 - k * 10, 31, 4, '#ecdabe'),
        ),
        dot(104, 88, 23, '#cb845d') + dot(104, 88, 19, '#f5dfab') + ln('M104 76V88L114 91', I, 3),
        dot(105, 127, 16, '#cedeea') +
          dot(105, 102, 12, '#f6f5e4') +
          dot(101, 101, 1.5, I) +
          dot(109, 101, 1.5, I) +
          rec(92, 111, 28, 5, R) +
          path('M103 105L91 106L104 108Z', '#d37839'),
        ln('M116 119Q145 117 125 133H114', '#dc5142', 6) +
          rec(85, 111, 34, 31, '#d84536', 5) +
          rec(85, 110, 34, 4, '#f2d5b8') +
          anim('steam', ln('M99 100q-5 -5 0 -10t0 -10', F, 2)),
      ]
      a += hasCat ? anim('propReact prop' + j, props[j]) : props[j]
    }

    if (hasCat) {
      let x = j % 2 ? 47 : 66
      a +=
        dot(x, 116, 32, '#f8c06d32') +
        dot(x, 114, 25, '#ffdc8f43') +
        anim('hideCat trick' + j, cat(x, 143, 1.22)) +
        anim('glow', dot(x - 16, 125, 14, '#ffe57242') + star(x - 16, 125, 9, Y) + star(x - 16, 125, 4, F))
    }
  }
  if (!near) {
    a +=
      path('M0 98L147 0H150V19L0 118Z', '#fffcee0c') +
      rec(0, 0, 150, 5, '#1d2235') +
      rec(0, 0, 5, 150, '#222939') +
      rec(145, 0, 5, 150, '#222939') +
      rec(0, 145, 150, 5, '#222939') +
      rec(j % 2 ? 100 : 46, 0, 4.5, 147, '#25273a') +
      rec(j % 2 ? 100 : 0, 32, 50, 4, '#25273a') +
      rec(4, 4, 141, 2, '#f6e7cb88')
  }
  return svg(150, 150, a, near ? 'xMidYMid meet' : 'none')
}

function starCat(x, y, factor, trigger) {
  if (trigger < 0) return cat(x, y, factor)
  let paws = anim(
    'pawHello',
    ln('M-9 -13Q-19 -15 -20 -23', '#19223a', 7) +
      dot(-20, -24, 4.2, '#f9e0bd') +
      dot(-20, -25, 1.7, '#bc6565'),
  )
  let action = [
    path('M-28 -41Q-36 -55 -17 -52Q-18 -40 -28 -41', '#8fd487') + ln('M-30 -39L-22 -49', G, 1.1),
    ln('M-23 -34l-6 -9M-14 -37l-1 -8M-30 -29l-9 -3', F, 2),
    star(-24, -41, 6, Y) + star(-34, -30, 3, F),
    path('M-28 -27Q-46 -40 -34 -43Q-28 -43 -28 -38Q-24 -47 -18 -41Q-14 -36 -28 -27', '#ff917b'),
    ln('M-24 -25q-8 -2 -6 -10M-30 -21q-10 -3 -10 -15', Y, 2),
    times(5, (k) => dot(-19 - k * 4, -44 + (k % 3) * 6, 1 + (k % 2), F)),
    ln('M-21 -29q-5 -5 0 -10t0 -10M-29 -23q-6 -5 0 -10t0 -10', F, 1.4),
  ][trigger]
  let kitty = cat(0, 0, 1)
  if ([0, 2, 5, 6].includes(trigger)) kitty += paws
  return pos(x, y, anim('catHello h' + trigger, kitty) + anim('reactFx', action), factor)
}
const days = [
  ['85bee1', 'f5d5bd', 'fff0d5', 'ebd4bb', 'd4b89e', 'bbcedc'],
  ['79a6d0', 'fec5ac', 'fbdbb3', 'e3bfaa', 'c59e91', 'b6c6d9'],
  ['7581b8', 'f9a997', 'f5c295', 'ceb1ad', 'b29495', 'abb7d8'],
  ['5b659d', 'd88ca0', 'ffc197', 'aa9ba9', '968294', '9badd7'],
  ['3a4c89', '9c759d', 'fcac85', '8c849b', '736f8c', '92a4ca'],
  ['172e62', '535589', 'c58aa3', '63718a', '495982', '839ec8'],
  ['081432', '1f3765', '505580', '425a7e', '354861', '9db5d8'],
]
const sc = $('#scape'),
  building = $('#building'),
  modal = $('#modal'),
  box = $('#box'),
  todayEl = $('#date')
const captions = [
  [
    'Первый дубль',
    'Лена решила снять короткое кино про соседей. На первой записи Мандарин стащил звезду, наступил на клавиатуру и убежал к Зое на кухню',
  ],
  [
    'Почти пряник',
    'Зоя потянулась за пряником в форме звезды. А он пополз к краю стола. Из-под скатерти торчали кошачьи усы',
  ],
  [
    'Выше, Костя!',
    'Костя решил снять гирлянду на фоне телевизора. Мандарина в кадре интересовало другое – звезда на башне. Потом он посмотрел на потолок',
  ],
  [
    'Лишний багаж',
    'Зоя и ее внук Костя уехали навестить родных. Лена пересмотрела запись и остановила кадр на чемодане. Что за золотая ленточка?',
  ],
  [
    'Междугородний',
    'Лена обзвонила родню. Пока все проверяли багаж, из-под телефонного столика высунулся Мандарин. Со звездой в зубах',
  ],
  [
    'Следы на лестнице',
    'Костя привез мандарины. Один выскользнул из пакета и укатился к лестнице. Там, на снегу, Костя разглядел цепочку следов до самой крыши',
  ],
  [
    'Елка на весь двор',
    'Соседи вышли смотреть фильм и увидели, что задумал Мандарин. Этажи стали ветками, окна – игрушками. Такую елку видно из каждого подъезда',
  ],
]
const changed = [
  'Лена успела сдать выпуск',
  'Зоя спрятала оливье от кота',
  'Костя снял горящую гирлянду',
  'Зоя и Костя успели на поезд',
  'Лена дозвонилась до родных',
  'Костя вернулся с мандаринами',
  'Все готово к премьере',
]
const hideouts = [
  ['цветок', 'На подоконнике качнулся лист цветка'],
  ['банки', 'Слышишь звон? Кто-то задел банки с соленьями'],
  ['торшер', 'Ищи торшер с желтым абажуром'],
  ['книги', 'Кто-то чуть не уронил стопку книг'],
  ['часы', 'Рядом с котом тикают круглые часы'],
  ['снеговик', 'Ищи маленького снеговика на подоконнике'],
  ['красная кружка', 'Чей-то хвост чуть не опрокинул красную кружку'],
]
const spotsText = [
  'за цветком',
  'рядом с банками',
  'под торшером',
  'за стопкой книг',
  'под часами',
  'рядом со снеговиком',
  'у красной кружки',
]
const backDrops = ['#9c4742', '#1e6a60', '#534881', '#266283', '#924334', '#19596b', '#132f56']
function storyArt(i, intro = false, trigger = -1) {
  let c = intro ? '#1a4d61' : backDrops[i]
  let a =
    rec(0, 0, 340, 148, c) +
    times(72, (k) => dot((k * 71.8) % 339, (k * 37.3) % 146, k % 3 === 1 ? 1.5 : 0.8, '#fff9d74f')) +
    rec(0, 125, 340, 23, '#12243a') +
    pos(-8, 0, garland(0, 9), 2.4)
  if (i === 0 && !intro)
    a +=
      fir(64, 121, 1.11, true, false) +
      gift(48, 128, 1.12, R) +
      gift(112, 128, 1.34, B) +
      gift(297, 129, 1.79, G)
  if (intro)
    a +=
      fir(55, 123, 1.14, true, false) +
      gift(77, 126, 1.2, R) +
      gift(252, 127, 1.48, G) +
      gift(300, 127, 0.96, R)
  if (i === 1)
    a +=
      jars(6, 126, 3, 1.9) +
      rec(246, 91, 79, 37, R, 18) +
      rec(240, 87, 90, 10, Y, 3) +
      times(3, (z) => anim('steam', ln('M' + (257 + z * 22) + ' 80q-7 -7 0 -14t0 -14', F, 3), z * -0.4))
  if (i === 2) a += pos(-145, -98, tv(), 1.91) + jars(273, 125, 2, 1.42)
  if (i === 3)
    a +=
      rec(17, 69, 103, 56, '#bb5328', 7) +
      rec(33, 71, 14, 54, Y) +
      rec(92, 71, 14, 54, Y) +
      ln('M56 68V60H82V68', I, 5) +
      gift(283, 127, 1.9, R)
  if (i === 4)
    a +=
      rec(33, 95, 76, 31, G, 12) +
      dot(71, 109, 12, Y) +
      dot(71, 109, 6, I) +
      ln('M37 85Q70 73 105 85', I, 10) +
      ln('M111 89Q136 111 114 124', I, 3) +
      jars(282, 126, 2, 1.5)
  if (i === 5)
    a +=
      times(11, (k) => dot(16 + k * 8, 100 - (k % 3) * 10, 12, k % 2 ? '#ffac2f' : '#f37428')) +
      path('M5 96H113L96 126H27Z', R) +
      times(4, (k) => dot(252 + k * 23, 128 - (k % 2) * 10, 12, '#ff972b'))
  if (i === 6)
    a +=
      times(2, (k) =>
        pos(
          k ? 293 : 52,
          k ? 78 : 58,
          times(14, (z) => {
            let b = (Math.PI * z) / 7
            return ln(
              'M' + 9 * Math.sin(b) + ' ' + 9 * Math.cos(b) + 'L' + 36 * Math.sin(b) + ' ' + 36 * Math.cos(b),
              z % 2 ? Y : '#fb806a',
              2,
            )
          }),
        ),
      ) + rec(0, 121, 340, 7, F, 3)
  a += starCat(i === 6 ? 127 : intro ? 162 : 171, 124, intro ? 2.25 : 1.94, trigger)
  let y = i === 6 ? 61 : 103,
    xs = i === 6 ? 211 : intro ? 108 : 132
  a += anim(
    'glow',
    dot(xs, y, 33, '#ffdb7e24') +
      dot(xs, y, 24, '#ffdb7e40') +
      star(xs, y, i === 6 ? 32 : 21, Y) +
      star(xs, y, 11, F),
  )
  if (i === 0 && !intro) a += gift(151, 129, 1.35, G)
  if (i === 5) a += ln('M265 2V108M299 2V108M265 25H299M265 50H299M265 75H299M265 100H299', '#ebc28f', 5)
  return '<div class="storypic">' + svg(340, 148, a, 'xMidYMid slice') + '</div>'
}

let hunt = -1,
  point = false,
  focusDay = 0,
  route = []
function hiddenChapter() {
  let j = focusDay
  return hunt < 0 && j >= 0 && j < 6 && j <= day && state.seen[j] && !state.cats.includes(j) ? j : -1
}
function wanderingCat() {
  renderDock13()
}
const visibleCards = () => Object.keys(state.seen).filter((k) => Number(k) <= day && state.seen[k]).length
const photos = () => state.cats.filter((j) => j <= day && state.seen[j]).sort((a, b) => a - b)
function catFinal() {
  return focusDay === 6 && state.cats.includes(6) && hunt < 0
}
function chooseSpots(exclude = '') {
  const paths = []
  function walk(x) {
    if (x.length === 6) {
      if (x.join(',') !== exclude) paths.push(x)
      return
    }
    for (let i = 0; i < 7; i++) {
      if (
        x.includes(i) ||
        i === x.length ||
        (!x.length && i > 3) ||
        (x.length && Math.abs(x[x.length - 1] - i) < 2)
      )
        continue
      walk([...x, i])
    }
  }
  walk([])
  const key = state.spots?.join(',')
  const old = paths.find((p) => p.join(',') === key)
  route = old || paths[Math.floor(Math.random() * paths.length)]
  state.spots = route.slice()
}
// day ограничивает доступ, focusDay указывает выбранное окно.
let day = 0,
  paused = matchMedia('(prefers-reduced-motion: reduce)').matches,
  state = { seen: {}, cats: [], guess: {}, best: null },
  lastFocus,
  current = 0,
  toastTimer
try {
  const v = JSON.parse(localStorage.getItem(launch.key))
  if (v && v.cats && v.seen && v.guess) state = v
} catch {}
let canSave13 = true
function remember() {
  try {
    localStorage.setItem(launch.key, JSON.stringify(state))
    canSave13 = true
  } catch {
    canSave13 = false
  }
}

chooseSpots()
const storedDay =
  Number.isInteger(state.lastDay) && state.lastDay >= 0 && state.lastDay <= 6 ? state.lastDay : 0
function toast(s, ms = 3600) {
  let el = $('#toast')
  clearTimeout(toastTimer)
  el.textContent = s
  el.hidden = false
  toastTimer = setTimeout(() => (el.hidden = true), ms)
}
// The track is part of the street in the scrollable scene. It never moves with the sky.
const skyLayer = $('#skyLayer'),
  distantLayer = $('#distantLayer'),
  streetLayer = $('#streetLayer'),
  railway = $('#railway')
let snowShift = 0,
  skyDepth = 0
// Привязываем свет к центрам этажей. Даты внизу и ручная прокрутка
// используют одни и те же координаты, в том числе на высоких экранах.
const bricks = ['c96a51', 'bc5641', 'b85148', '9e4451', '853f4c', '653852', '463657']
const palette = days.map((colors, i) =>
  [...colors, bricks[i]].map((hex) => hex.match(/../g).map((part) => parseInt(part, 16))),
)
let lightFloor = -1
function floorRange() {
  const height = sc.clientHeight
  const step = $('#floor0').getBoundingClientRect().height
  const top = $('#top').getBoundingClientRect().height + step / 2 - height * 0.41
  const limit = Math.max(0, sc.scrollHeight - height)
  return { high: Math.max(top, 0), low: Math.min(top + step * 6, limit) }
}
function lightByHeight() {
  if (!$('#floor0')) return
  const { high, low } = floorRange()
  const position = low > high ? (6 * (low - sc.scrollTop)) / (low - high) : focusDay
  const level = Math.round(Math.max(0, Math.min(6, position)) * 100) / 100
  if (level === lightFloor) return
  lightFloor = level
  const first = Math.min(5, Math.floor(level))
  const t = level - first
  const style = document.documentElement.style
  const names = ['sky0', 'sky1', 'sky2', 'wall', 'fac', 'snow', 'brick']
  names.forEach((name, i) => {
    const rgb = palette[first][i].map((c, channel) =>
      Math.round(c + (palette[first + 1][i][channel] - c) * t),
    )
    style.setProperty('--' + name, '#' + rgb.map((c) => c.toString(16).padStart(2, '0')).join(''))
  })
  style.setProperty('--lamp-alpha', String(0.76 + level * 0.04))
  style.setProperty('--starlight', String(Math.max(0, (level - 1) * 0.12)))
  style.setProperty('--crescent', String(Math.max(0, Math.min(1, (level - 3) / 1.8))))
  style.setProperty('--drift', 0.25 + 0.054 * level + 'em')
  style.setProperty('--plq', level > 3 ? '#fff1dc' : '#493c45')
  for (let i = 1; i <= 4; i++) {
    const strength = Math.max(0, Math.min(1, level * 0.66 - i + 1))
    style.setProperty(
      '--lit' + i,
      'rgb(' + [39 + 216 * strength, 60 + 142 * strength, 99 + 24 * strength].map(Math.round).join(',') + ')',
    )
  }
}
function parallax() {
  lightByHeight()
  const h = sc.clientHeight,
    travel = Math.max(0, sc.scrollHeight - h)
  const lift = Math.max(0, Math.min(travel, travel - sc.scrollTop))
  if (!paused) skyDepth = lift
  const pct = travel ? Math.min(skyDepth, travel) / travel : 0
  const translate = (node, y) => {
    node.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)'
  }
  translate(skyLayer, Math.min(0.08 * h, 0.05 * travel) * pct)
  translate(distantLayer, Math.min(0.3 * h, 0.19 * travel) * pct)
  translate(streetLayer, Math.min(0.55 * h, 0.38 * travel) * pct)
  snowShift = travel * pct
  const nearTrain = day >= 3 && state.seen[3] && lift < 145
  $('#toast').style.bottom = nearTrain || hunt >= 0 ? 'auto' : ''
  $('#toast').style.top = nearTrain || hunt >= 0 ? '62px' : ''
}
function drawRailway(w) {
  if (day < 3 || !state.seen[3] || (hunt >= 0 && hunt < 3)) {
    railway.innerHTML = ''
    return
  }
  const track = 55,
    length = 81,
    count = 6
  let ground =
    rec(0, 0, w, 178, '#cbd9ee') +
    path('M0 12 Q' + w * 0.28 + ' 1 ' + w * 0.62 + ' 10 T' + w + ' 6 V178 H0Z', '#e5edf8')
  ground +=
    rec(0, track + 2, w, 9, '#9db4cd') +
    times(Math.ceil(w / 17), (j) => rec(17 * j, track + 2, 10, 5, '#6f829c', 1)) +
    rec(0, track, w, 3, '#283955') +
    rec(0, track + 7, w, 2, '#506580')
  let train = times(count, (i) => {
    const lead = i === count - 1
    let car =
      rec(1, 25, 81, 4, '#1c2d48') +
      rec(0, 0, 79, 29, '#f6f2e6', 4) +
      rec(0, 19, 79, 5, '#ba3833') +
      rec(4, 1, 71, 2, '#c4cfdb', 1)
    car += times(lead ? 4 : 5, (j) => rec(5 + j * 14, 6, 10, 9, (i + j) % 5 ? '#ffcf6e' : '#94b3c7', 1.4))
    if (lead) car += rec(63, 5, 14, 11, '#294865', 2) + dot(76, 21, 2.4, '#fff9c6')
    car += times(2, (k) => dot(12 + 54 * k, 31, 4, I) + dot(12 + 54 * k, 31, 1.5, '#75849d'))
    return pos(i * length, track - 35, car)
  })
  const drift =
    path('M0 72 Q' + w * 0.31 + ' 63 ' + w * 0.65 + ' 78T' + w + ' 72V178H0Z', '#f4f8ff') +
    path('M0 126Q' + w * 0.36 + ' 113 ' + w + ' 140 V178H0Z', '#dbe6f4')
  railway.innerHTML = svg(w, 178, ground + group(train, 'class="railtrip"') + drift)
}
function outside() {
  if ($('main').hidden) return
  const w = $('main').clientWidth,
    h = $('main').clientHeight,
    s = Math.max(0.1, Math.min(h / 660, w / 490))
  let a = times(75, (i) => {
    let x = (((i * 3721 + 39) % 997) / 997) * w,
      y = (h * 0.59 * ((i * 257) % 91)) / 91
    return dot(x, y, 1 + (i % 3) * 0.3, F)
  })
  let rad = Math.min(36, w * 0.054),
    cx = w - Math.max(rad + 6, w * 0.079),
    cy = h * 0.16
  a =
    group(a, 'style="opacity:var(--starlight)"') +
    '<defs><mask id="moonShade">' +
    rec(0, 0, w, h, '#fff') +
    dot(cx + rad * 0.4, cy - rad * 0.22, rad * 0.9, '#000', 'style="opacity:var(--crescent)"') +
    '</mask></defs>' +
    dot(cx, cy, rad * 1.9, '#ffffca1b') +
    dot(cx, cy, rad, '#fff1c2', 'mask="url(#moonShade)" opacity=".94"')
  skyLayer.innerHTML = svg(w, h, a)
  let num = Math.ceil(w / (47 * s)) + 2
  for (let layer = 0; layer < 2; layer++) {
    a = ''
    for (let i = 0; i < num; i++) {
      let left = (i * 49 - 18 - layer * 21) * s,
        ht = h * ((layer ? 0.39 : 0.49) + (0.215 * ((i * 317 + 33 + layer * 19) % 83)) / 83),
        y = h - ht,
        fac = ['#465887', '#537499', '#6e708e', '#705b74'][(i + layer) % 4],
        lights = ['#fce7bc', 'var(--lit1)', 'var(--lit2)', 'var(--lit3)', 'var(--lit4)'],
        unit = 11 * s
      a += group(
        rec(left, y, 52 * s, ht, fac) +
          rec(left, y - 3 * s, 52 * s, 3 * s, '#e1eafd') +
          rec(left + 10 * s, y - 8 * s, 9 * s, 8 * s, fac) +
          rec(left + 26 * s, y - 18 * s, 1.5 * s, 20 * s, fac) +
          times(Math.floor(ht / unit) - 1, (k) =>
            times(4, (j) =>
              rec(
                left + (5 + 11 * j) * s,
                y + (7 + 11 * k) * s,
                s * 5,
                s * 6,
                lights[(i * 23 + j * 6 + k * 13) % 9] || '#273c63',
              ),
            ),
          ),
        'opacity="' + (layer ? 0.91 : 0.48) + '"',
      )
    }
    if (layer === 0) {
      distantLayer.innerHTML = svg(w, h, a)
      continue
    }
    a += path(
      'M0 ' + h * 0.95 + ' Q' + w * 0.4 + ' ' + h * 0.9 + ' ' + w + ' ' + h * 0.94 + ' V' + h + 'H0Z',
      '#c3d1de',
    )
    streetLayer.innerHTML = svg(w, h, a)
  }
  drawRailway(w)
  parallax()
  let roof =
    rec(-5, 91, 410, 12, '#243047') +
    rec(0, 100, 400, 5, '#26355075') +
    rec(16, 77, 366, 14, '#48526a') +
    rec(26, 45, 81, 42, '#3d485d') +
    rec(20, 39, 90, 8, '#182b44') +
    rec(52, 54, 30, 18, '#21283a') +
    times(4, (i) => rec(55, 55 + i * 4, 23, 1, '#485777')) +
    ln('M267 78V-19M237 2H298M245 -10H290M259 -15L293 9M327 77V31M317 36H332M110 52Q185 99 267 7', I, 2) +
    rec(288, 57, 14, 28, '#4b5262') +
    rec(285, 50, 20, 10, I) +
    path('M-6 93Q11 82 45 85T111 84T170 87T240 83T323 83T405 84V94H-6Z', '#eff6ff') +
    path('M20 40Q49 29 112 35V42H20ZM282 53Q296 42 305 50V54Z', '#f2f3ff') +
    times(14, (i) =>
      path(
        'M' + (14 + i * 28) + ' 93l3 ' + (5 + ((i * 91) % 10)) + 'l3 -' + (5 + ((i * 91) % 10)) + 'Z',
        '#d7e9ff',
      ),
    )
  if (day === 6) roof += times(20, (i) => led(i * 20 + 8, 98, [Y, '#fd655e', F][i % 3], i))
  if (catFinal() && hiddenChapter() < 0)
    roof +=
      cat(153, 85, 1.36) +
      anim(
        'glow',
        dot(208, 56, 32, '#ffb82a33') +
          dot(208, 56, 25, '#ffe1693a') +
          star(208, 56, 23, Y) +
          star(208, 56, 11, F),
      )

  const canLight = day === 6 && hunt === 6 && !catFinal()
  if (canLight)
    roof +=
      cat(153, 85, 1.36) +
      star(208, 56, 24, '#324462') +
      star(208, 56, 19, '#e9be61') +
      star(208, 56, 15, '#465777')
  $('#top').innerHTML =
    svg(400, 105, roof) +
    (catFinal() ? '<div id="festival">С Новым годом!</div>' : '') +
    (canLight ? '<button class="lightStar" aria-label="Зажечь звезду на крыше" data-star="1"></button>' : '')
  let entry =
    rec(0, 0, 400, 204, 'var(--brick)') +
    rec(0, 0, 400, 3, '#24355644') +
    rec(0, 160, 400, 44, '#455368') +
    rec(128, 50, 144, 151, '#1d2e43') +
    rec(141, 60, 118, 137, '#306056') +
    rec(151, 73, 43, 70, '#f0b046') +
    rec(206, 73, 43, 70, '#ffe4a0') +
    ln('M172 73V143M228 73V143M151 109H194M206 109H249M200 57V191', I, 3) +
    ln('M217 150v19', F, 4) +
    rec(96, 43, 208, 14, '#24354c') +
    rec(96, 35, 208, 10, '#f2f6fd', 5) +
    rec(277, 77, 35, 27, '#154887', 3) +
    '<text x="294" y="96" text-anchor="middle" font-size="17" font-weight="700" fill="#ffebc8">7</text>' +
    rec(278, 119, 15, 22, I) +
    rec(281, 123, 8, 4, '#8aa9ad') +
    dot(284, 133, 2, F) +
    dot(200, 25, 9, Y) +
    dot(200, 25, 18, '#ffce5344') +
    rec(107, 184, 186, 10, '#687997') +
    rec(90, 194, 220, 10, '#9cacbd')
  entry += pos(164, 74, fir(36, 69, 0.53), 1) + pos(104, 39, garland(2, 11), 1.28)
  $('#entry').innerHTML = svg(400, 204, entry)
  let VW = Math.max(415, (400 * w) / Math.max(1, building.clientWidth)),
    center = VW * 0.5
  let q =
    path(
      'M0 247Q' + (center - 160) + ' 245 ' + center + ' 279Q' + (center + 140) + ' 242 ' + VW + ' 247V305H0Z',
      '#edf3fc',
    ) + path('M0 282Q' + center + ' 266 ' + VW + ' 284V312H0Z', '#cbd9ee')
  for (let i = 0; i < 5; i++) {
    let x1 = center - 166 - i * 56,
      x2 = center + 169 + i * 61
    q += fir(x1, 259, 1.65 + i * 0.36, false) + fir(x2, 264, 1.89 + i * 0.31, false)
  }
  q += pos(
    center - 142,
    275,
    dot(0, -21, 23, '#e1ecf6') +
      dot(0, -56, 16, '#fcf7ee') +
      dot(-5, -57, 1.4, I) +
      dot(5, -57, 1.4, I) +
      path('M0 -55L14 -51L0 -51Z', '#f08438') +
      rec(-19, -45, 37, 7, R, 2) +
      rec(6, -43, 6, 22, R) +
      path('M-16 -64Q-4 -92 17 -65Z', R) +
      dot(-2, -78, 4, F) +
      ln('M-18 -31L-38 -45M18 -33L33 -50', '#824031', 2),
    1,
  )
  $('#vista').innerHTML = svg(VW, 302, q)
}

function drawHouse() {
  const at = hunt < 0 ? day : hunt
  facade()
  document.documentElement.style.setProperty('--trim', '#24334c')
  $('#house').innerHTML = times(7, (i) => {
    let j = 6 - i,
      on = j <= at,
      now = j === focusDay && hunt < 0
    let inside1 =
      '<button class="window ' +
      (on ? 'on ' : '') +
      (now ? 'today ' : '') +
      (now && !state.seen[j] ? 'target' : '') +
      '" data-level="' +
      j +
      '" ' +
      (hunt >= 0 ? 'aria-disabled="true" tabindex="-1"' : '') +
      ' aria-label="' +
      (25 + j) +
      ' декабря. ' +
      (on ? titles[j] : 'Откроется позднее') +
      '">' +
      room(j, on, false, false) +
      (!on && j === day + 1 && state.seen[day] ? peek13(day) : '') +
      (now && !state.seen[j]
        ? '<span class="pin">' +
          (launch.free ? (j === 6 ? 'Финал' : 'Играть') : launch.archive ? 'Финал' : 'Сегодня') +
          '</span><span class="spark" aria-hidden="true">' +
          accentSpark() +
          '</span>'
        : '') +
      '<span class="date">' +
      (25 + j) +
      (now ? '<small>дек</small>' : '') +
      (state.seen[j] && on ? ' ✓' : '') +
      '</span></button>'
    let kitty = hiddenChapter() >= 0 && route[focusDay] === j
    let other =
      '<button class="window behind" data-side="' +
      j +
      '" aria-label="' +
      (j + 1) +
      ' этаж, ' +
      hideouts[j][0] +
      (kitty ? ', Мандарин со звездой' : '') +
      '">' +
      room(j, false, true, kitty) +
      '</button>'
    return (
      '<div class="level ' +
      (now ? 'today' : '') +
      '" id="floor' +
      j +
      '">' +
      (j % 2 ? inside1 + other : other + inside1) +
      (j === 2 && on && state.seen[2]
        ? '<div class="new-deco" role="img" aria-label="Гирлянда за игру «Зажги город»">' +
          svg(300, 24, garland(1, 11) + pos(150, 0, garland(1, 11))) +
          '</div>'
        : '') +
      '<span class="plaque">' +
      (j + 1) +
      '</span></div>'
    )
  })
  const active = focusDay
  $('#nav').innerHTML = times(
    7,
    (j) =>
      '<button aria-current="' +
      (active === j) +
      '" data-day="' +
      j +
      '" class="' +
      (!launch.preview && j > day ? 'locked' : '') +
      '" aria-label="' +
      (!launch.preview && j > day ? 'Откроется ' : 'Окно за ') +
      (j + 25) +
      ' декабря">' +
      (j + 25) +
      (state.seen[j] && j <= day ? '<span></span>' : '') +
      '</button>',
  )
  todayEl.textContent =
    hunt === 6 ? '31 декабря   /   На крыше' : active + 25 + ' декабря    /    ' + (active + 1) + ' этаж из 7'
  $('#week').textContent = 'Альбом · ' + visibleCards() + '/7'
  $('#week').setAttribute('aria-label', 'Альбом. Карточек ' + visibleCards() + ', историй ' + photos().length)
  outside()
  roofEvent()
}
function seek(which, instant = false) {
  let y = 0
  if (which === 'bottom') y = sc.scrollHeight
  else if (which !== 'top') {
    const { high, low } = floorRange()
    y = low + ((high - low) * which) / 6
  }
  sc.scrollTo({ top: y, behavior: instant || paused ? 'instant' : 'smooth' })
  parallax()
}
function switchDay(i, first = false) {
  if (!first && i !== focusDay && modal.hidden) firstVisit13 = false
  if (i < 0 || i > 6 || (!launch.preview && i > launch.latest)) return
  hunt = -1
  day = launch.free ? 6 : i
  focusDay = i
  point = !state.seen[i] && state.welcomed === true
  state.lastDay = i
  remember()
  $('#toast').hidden = true
  drawHouse()
  seek(catFinal() ? 'top' : i, first)
  fitFx()
  roofEvent()
  if (day === 6) salute()
  wanderingCat()
}
function roofEvent() {
  parallax()
  let top = sc.scrollTop < Math.min(60, sc.clientHeight / 4)
  $('#goUp').textContent = top ? 'К подъезду ↓' : catFinal() ? 'К салюту ↑' : 'На крышу ↑'
  $('#goUp').hidden = hunt === 6
  $('#help').hidden = hunt >= 0
  $('#week').hidden = hunt >= 0
  $('#finale').hidden = true
  let f = focusDay
  $('#go').textContent =
    hunt === 6
      ? 'Зажечь звезду ✦'
      : (state.seen[f] ? 'Моя инфографика' : suspended[f] ? 'Продолжить игру' : 'Открыть окно') +
        '  ·  ' +
        (25 + f) +
        ' декабря'
  $('#cats').hidden = hunt < 0
  $('#cats').textContent = 'К карточке о кино'
  $('#premiere').hidden = !(hunt < 0 && f === 6 && state.seen[6] && !state.cats.includes(6) && state.premiere)
  $('#premiere').textContent = 'Премьера про Мандарина'
  $('#friend').hidden = hunt >= 0 || hiddenChapter() >= 0 || catFinal() || !modal.hidden
  $('#huntText').hidden = hunt !== 6
  if (hunt === 6) $('#huntText').textContent = 'Нашлась! Зажги звезду над домом'
  renderDock13()
}

function goHome(j = focusDay, quiet = false) {
  // При выходе из незавершенной партии сохраняем расклад без награды.
  if (j === 6 && current === 6 && ['complete', 'facts', 'film'].includes(mode) && unlocked(6)) {
    return finalSalute()
  }
  if (!modal.hidden) closeBox()
  hunt = -1
  focusDay = j
  state.lastDay = j
  remember()
  point = !state.seen[j]
  drawHouse()
  seek(j === 6 && catFinal() ? 'top' : j, true)
  if (hiddenChapter() >= 0) wanderingCat()
  else renderDock13()
}
function finalSalute() {
  if (!unlocked(6) || day < 6) return
  if (!modal.hidden) closeBox()
  hunt = -1
  current = focusDay = state.lastDay = 6
  point = false
  if (!state.cats.includes(6)) state.cats.push(6)
  remember()
  drawHouse()
  seek('top', true)
  fitFx()
  salute()
}
function openRoof() {
  const j = 6
  if (j < 0 || j > day || !state.seen[j]) return
  if (j === 6 && !state.cats.includes(6) && mode !== 'film') {
    current = 6
    game = {}
    return state.premiere ? filmShow() : facts()
  }
  if (state.cats.includes(j)) return showCat(j)
  if (!modal.hidden) closeBox()
  hunt = current = j
  point = false
  drawHouse()
  seek(j === 6 ? 'top' : j, true)
  $('#toast').hidden = true
  if (day === 6) {
    fitFx()
    if (j === 6) salute()
  }
}
function found(j) {
  if (j < 0 || !state.seen[j] || state.cats.includes(j) || (j === 6 ? hunt !== 6 : hiddenChapter() !== j))
    return
  hunt = -1
  current = focusDay = j
  point = false
  $('#toast').hidden = true
  if (!state.cats.includes(j)) {
    state.cats.push(j)
    remember()
  }
  drawHouse()
  if (j === 6) seek('top', true)
  if (day === 6) salute()
  if (j === 6) return celebration13()
  showCat(j, true)
}
function showCat(j, justFound = false, reading = false) {
  if (j > day || !state.cats.includes(j)) return
  stopAll()
  mode = 'story'
  current = j
  let list = photos(),
    p = list.indexOf(j),
    next = list[p + 1],
    prev = list[p - 1]
  let head = justFound ? (j === 6 ? 'ЗВЕЗДА ЗАЖГЛАСЬ!' : 'СНИМОК ИЗ АЛЬБОМА') : 'ИСТОРИИ МАНДАРИНА'
  let clue =
    justFound && j < 6 ? '<div class="foundAt">Мандарин нашелся ' + spotsText[route[j]] + '!</div>' : ''
  let follow = ''
  let progress = list.length === 7 ? 'Все семь историй собраны!' : 'Снимки Мандарина · ' + list.length + '/7'
  let row = reading
    ? actions(
        ...[
          prev !== undefined ? ctl('← Назад', 'chapter' + prev, 'alt') : '',
          next !== undefined ? ctl('Дальше →', 'chapter' + next) : ctl('В альбом', 'album'),
        ].filter(Boolean),
      )
    : actions(
        j === 6
          ? ctl('Смотреть салют', 'fire')
          : !launch.free && j < day
            ? ctl('Вернуться к ' + (25 + day) + ' декабря', 'today')
            : ctl('К дому', 'home'),
      )
  display(
    clue +
      storyArt(j, false, justFound ? (j === 6 ? 2 : route[j]) : -1) +
      '<div class="kicker">' +
      head +
      '  /  ' +
      (25 + j) +
      ' ДЕКАБРЯ</div><h2>' +
      captions[j][0] +
      '</h2><p>' +
      captions[j][1] +
      '</p>' +
      '<div class="fine">' +
      progress +
      '</div>' +
      follow +
      row +
      (!reading && j === 6 ? ctl('Открыть инфографику о кино', 'read', 'mini') : '') +
      (!reading && list.length === 7 ? ctl('Прочитать всю историю', 'chapter0', 'mini') : '') +
      (!reading || next !== undefined ? ctl('Открыть альбом', 'album', 'mini') : ''),
  )
}
let settleFloor
function followScroll() {
  clearTimeout(settleFloor)
  if (!modal.hidden || hunt >= 0 || hiddenChapter() >= 0) return
  settleFloor = setTimeout(() => {
    const next = Math.min(day, Math.round(lightFloor))
    if (!modal.hidden || hunt >= 0 || hiddenChapter() >= 0 || next < 0 || next === focusDay) return
    focusDay = next
    firstVisit13 = false
    state.lastDay = next
    remember()
    drawHouse()
    if (catFinal()) salute()
    else skyfx.clearRect(0, 0, W, H)
  }, 110)
}
sc.addEventListener(
  'scroll',
  () => {
    parallax()
    followScroll()
    let top = sc.scrollTop < Math.min(60, sc.clientHeight / 4),
      label = top ? 'К подъезду ↓' : catFinal() ? 'К салюту ↑' : 'На крышу ↑'
    if ($('#goUp').textContent !== label) $('#goUp').textContent = label
    if (hunt === 6) $('#go').textContent = top ? 'Зажечь звезду ✦' : 'Подняться на крышу ↑'
  },
  { passive: true },
)
$('#goUp').onclick = () => {
  let atTop = sc.scrollTop < Math.min(60, sc.clientHeight / 4)
  seek(atTop ? 'bottom' : 'top')
  if (!atTop && day === 6 && hunt < 0) salute()
}
$('#go').onclick = () => {
  if (hunt === 6) {
    if (sc.scrollTop >= Math.min(60, sc.clientHeight / 4)) seek('top')
    else found(6)
    return
  }

  openDay(focusDay)
}
$('#cats').onclick = () => {
  let j = hunt
  goHome(j, true)
  if (j === 6) {
    current = j
    facts()
  }
}
$('#premiere').onclick = () => {
  if (focusDay === 6 && state.premiere) {
    current = 6
    game = {}
    return filmShow()
  }
}
$('#nav').onclick = (e) => {
  const n = e.target.closest('[data-day]')
  if (n && modal.hidden) selectDate(+n.dataset.day)
}
sc.addEventListener('click', (e) => {
  let b = e.target.closest('button')
  if (b?.dataset.star && day === 6 && state.seen[6] && !catFinal() && hunt === 6) {
    hunt = 6
    found(6)
    return
  }
  if (hunt === 6) {
    if (e.target.closest('#top')) toast('Нажми на звезду рядом с котом')
    else seek('top')
    return
  }
  if (!b) {
    if (e.target.closest('#top') && day === 6 && hunt < 0) salute()
    return
  }
  if (b.hasAttribute('data-side')) {
    let k = +b.dataset.side
    const story = hiddenChapter()
    if (story >= 0) {
      const dest = route[story]
      if (k === dest) return found(story)
      return toast((k < dest ? 'Выше ↑  ' : 'Ниже ↓  ') + hideouts[dest][1])
    }
    if (unlocked(focusDay) && focusDay === 6 && !state.cats.includes(6))
      toast('Мандарин ждет тебя на премьере')
    else if (unlocked(focusDay) && state.cats.includes(focusDay))
      toast('Эта глава уже в альбоме. Игры – в окнах с датой')
    else toast('Сначала загляни в окно с датой')
    return
  }
  let k = +b.dataset.level
  doorEffect(b)

  if (k > day) {
    toast('Свет зажжется ' + (25 + k) + ' декабря')
    return
  }
  openDay(k)
})
// Мандарин возвращается во двор после каждой главы
const fmt = (n) =>
  String(n)
    .replace('.', ',')
    .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
const linesData = [
  ['Назрань', 119],
  ['Грозный', 110],
  ['Сочи', 88],
  ['Магадан', 78],
  ['Якутск', 75],
  ['Сургут', 59],
]
const filmRows = [
  [2024, 6.1, 15.9],
  [2025, 6.9, 14.6],
  [2026, 10.3, 19.3],
]
const txt9 = (x, y, t, size = 15, c = I, wt = 700, anchor = 'start') =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" fill="' +
  c +
  '" font-family="Arial,sans-serif" font-size="' +
  size +
  '" font-weight="' +
  wt +
  '" text-anchor="' +
  anchor +
  '">' +
  t +
  '</text>'
const foodsDay = ['Услуги повара', 'Оформление новогодней елки', 'Упаковка подарков', 'Уборка']
const cameos = [
  'Звезда? Какая звезда?',
  'А рыба точно вся для салата?',
  'А если я сам засвечусь в кадре?',
  'Я в чемодане. Билет тоже нужен?',
  'Мяу! Звезда? Сейчас поищу',
  'Смотри, один покатился! Я за ним!',
  'Тише, скоро кино!',
]
function petArt(trigger = -1, starred = true) {
  return winterCat(trigger, starred)
}
const friend = $('#friend')
friend.innerHTML = petArt()
let petN = 0
let friendTimer
friend.onclick = () => {
  if (hunt >= 0 || !modal.hidden) return
  const t = [3, 2, 0, 5, 6, 4, 1][petN % 7]
  petN++
  friend.innerHTML =
    petArt(paused ? -1 : t) + (paused ? '' : '<span class="heart10" aria-hidden="true">♥</span>')
  clearTimeout(friendTimer)
  friendTimer = setTimeout(() => {
    friend.innerHTML = petArt()
  }, 1850)
  toast(
    petN % 3 === 1
      ? 'Мур-р-р!'
      : petN % 3 === 2
        ? cameos[focusDay]
        : unlocked(focusDay) && !state.cats.includes(focusDay)
          ? 'Скорее на премьеру!'
          : state.cats.includes(focusDay)
            ? 'Моя история уже в альбоме'
            : 'Загляни в окно с датой',
  )
}
function paw11() {
  return (
    '<span class="paw11" aria-hidden="true">' +
    svg(
      30,
      28,
      dot(6, 12, 3.1, F) +
        dot(12, 6, 3.3, F) +
        dot(20, 6, 3.3, F) +
        dot(25, 13, 3, F) +
        path('M7 22Q6 19 12 14Q16 10 20 15Q29 26 19 24Q15 23 11 25Q7 25 7 22', F),
      'xMidYMid meet',
    ) +
    '</span>'
  )
}
function gameTitle(j) {
  let inPlay = j === 5
  return (
    '<div class="withPet"><h2>' +
    titles[j] +
    '</h2><button class="pet11" data-cmd="pet" aria-label="Погладить кота Мандарина"><span class="miniCat">' +
    (inPlay ? paw11() : petArt(-1, false) + paw11()) +
    '</span><span>Погладить</span></button></div><div id="mew" role="status" hidden></div>' +
    ((j === 1 && game.dish) || (j === 3 && game.set) ? '' : say14(j))
  )
}
let petTimer11
function pingPet(btn) {
  const pose = (petN++ + current) % 7
  let msg = $('#mew')
  if (current !== 5) btn.querySelector('.miniCat').innerHTML = petArt(paused ? -1 : pose, false) + paw11()

  if (current === 5) {
    game.petted = true
    $('#bowl10').innerHTML = fillBowls(game)
  }
  msg.hidden = false
  msg.textContent = '♥  ' + cameos[current]
  clearTimeout(petTimer11)
  petTimer11 = setTimeout(() => {
    msg.hidden = true
    if (mode !== 'game' || msg !== $('#mew')) return
    if (current === 5) {
      game.petted = false
      $('#bowl10').innerHTML = fillBowls(game)
    } else if (btn.isConnected) btn.querySelector('.miniCat').innerHTML = petArt(-1, false) + paw11()
  }, 2050)
}
function revealExtra(j) {
  let html = ''
  if (j === 1)
    html =
      '<details><summary>Сколько стоят блюда?</summary>' +
      [
        ['Горячее', 592],
        ['Оливье', 610],
        ['Сельдь под шубой', 315],
        ['Бутерброды с икрой', 3826],
        ['Бутерброды со шпротами', 319],
      ]
        .map(([s, v]) => '<div class="row10"><span>' + s + '</span><strong>' + fmt(v) + ' ₽</strong></div>')
        .join('') +
      '<small>Часть меню на четверых. Цены на бутерброды указаны за 12 штук каждого вида</small></details>'
  if (j === 3)
    html =
      '<details><summary>А сколько это в день?</summary><b>Около 429 тысяч пассажиров</b><p>План на 17 дней – 7,3 млн пассажиров. В отдельные дни поезда могут быть загружены сильнее</p></details>'
  if (j === 6)
    html =
      '<details><summary>А билетов тоже стало больше?</summary><p>В 2025 году билетов продали меньше, чем в 2024-м, хотя сборы выросли. В 2026 году выросли оба показателя</p></details>'
  return html ? '<div class="explore10">' + html + '</div>' : ''
}
// The phones sit on the rim of a circular table. Straight cords cross only inside the rim.
const plugs = ['#ffd075', '#84d0c1', '#f59987', '#a0c2f6', '#ebbcf8', '#e7e09b', '#90cf85', '#fcaa70']
function pins10(n) {
  return Array.from({ length: n }, (_, i) => {
    let a = (Math.PI * 2 * i) / n - Math.PI / 2
    return [165 + 127 * Math.cos(a), 150 + 116 * Math.sin(a)]
  })
}
const orders14 = [
  [2, 0, 3, 4, 5, 1],
  [2, 0, 4, 5, 3, 1],
  [2, 0, 1, 4, 3, 5],
  [2, 1, 0, 3, 5, 4],
]
function startCords(reset = false) {
  let set = reset ? game.set : ((state.runs?.[4]?.set ?? -1) + 1) % orders14.length
  game = { set, order: orders14[set].slice(), path: [2], count: 0, hint: -1, used: false }
  phoneBoard()
}
function valid14(order, path, v) {
  if (path.includes(v)) return 'Здесь уже были. Выбери новый город'
  let prev = path.at(-1),
    up = path.length % 2
  if (linesData[v][1] > linesData[prev][1] !== Boolean(up))
    return (up ? 'Нужен рост больше ' : 'Нужен рост меньше ') + linesData[prev][1] + '%'
  let x = order.indexOf(prev),
    y = order.indexOf(v),
    inside = (j) => j > Math.min(x, y) && j < Math.max(x, y)
  let crossed = path.slice(1, -1).some((z, i) => inside(order.indexOf(path[i])) !== inside(order.indexOf(z)))
  return crossed ? 'Провод пересечет другую линию' : ''
}
function solve14(order, path) {
  if (path.length === order.length) return path
  for (let v of order)
    if (!valid14(order, path, v)) {
      let s = solve14(order, [...path, v])
      if (s) return s
    }
  return null
}
function phoneBoard(note = '') {
  let g = game,
    p = g.path,
    o = g.order,
    up = p.length % 2,
    here = p.at(-1),
    coords = pins10(6)
  let spots = o.map((v, j) => [
    165 + 121 * Math.cos((Math.PI * j) / 3 - Math.PI / 2),
    151 + 113 * Math.sin((Math.PI * j) / 3 - Math.PI / 2),
  ])
  const pt = (v) => spots[o.indexOf(v)].join(' ')
  let art = dot(165, 151, 94, '#274c62') + times(6, (i) => dot(...spots[i], 28, '#264e68'))
  art += p
    .slice(1)
    .map(
      (v, i) =>
        ln('M' + pt(p[i]) + 'L' + pt(v), '#10263e', 8) + ln('M' + pt(p[i]) + 'L' + pt(v), '#ffc767', 4),
    )
    .join('')
  let field =
    '<div id="switch10" class="net14"><div id="cable10">' +
    svg(330, 300, art) +
    '</div>' +
    o
      .map((v, i) => {
        let [x, y] = spots[i],
          k = p.indexOf(v)
        return (
          '<button class="station14 ' +
          (g.hint === v ? 'suggest14 ' : '') +
          (k >= 0 ? 'linked14 ' : '') +
          (v === here ? 'now14' : '') +
          '" style="left:' +
          (x * 100) / 330 +
          '%;top:' +
          y / 3 +
          '%" data-cmd="dial' +
          v +
          '" aria-label="' +
          linesData[v][0] +
          ', рост ' +
          linesData[v][1] +
          '%' +
          (k >= 0 ? ', шаг ' + (k + 1) : '') +
          '"><span>' +
          linesData[v][0] +
          '</span><b>+' +
          linesData[v][1] +
          '%</b>' +
          (k >= 0 ? '<i>' + (k + 1) + '</i>' : '') +
          '</button>'
        )
      })
      .join('') +
    '</div>'
  let stuck = !o.some((v) => !valid14(o, p, v))
  let target =
    p.length === 6
      ? 'Все на связи!'
      : stuck
        ? 'Тупик. Отмени ход или возьми подсказку'
        : linesData[here][0] + ' на линии. Выбери рост ' + (up ? 'выше ' : 'ниже ') + linesData[here][1] + '%'
  let rule =
    '<div class="netRule">Соедини все города без повторов и пересечений. По стрелке ↑ выбирай процент выше, по ↓ – ниже</div>'
  let steps =
    '<div class="signals14"><b>' +
    p.length +
    ' из 6</b>' +
    times(
      5,
      (i) =>
        '<span class="' +
        (p.length === i + 1 ? 'next14' : p.length > i + 1 ? 'past14' : '') +
        '">' +
        (i % 2 ? '↓' : '↑') +
        '</span>',
    ) +
    '</div>'
  panel(
    rule +
      steps +
      cue(note || target) +
      field +
      toolBar('cordUndo', 'cordHelp', 'cordReset', p.length === 1) +
      '<div class="fine">Рост голосовой активности в сети Билайна<br>1 января 2026 года к 1 января 2025-го</div>',
  )
  if (p.length === 6) finish13(4)
}
function movePhone(v) {
  let g = game,
    m = valid14(g.order, g.path, v)
  g.hint = -1
  if (m) return phoneBoard(m)
  g.path.push(v)
  g.count++
  phoneBoard()
}
function cordHelp() {
  let g = game,
    p = g.path,
    sol = solve14(g.order, p)
  g.used = true
  if (!sol) {
    let n = p.length - 1
    while (n > 1 && !solve14(g.order, p.slice(0, n))) n--
    return phoneBoard('Тупик. Отмени ' + moves11(p.length - n) + ' и выбери другой город')
  }
  g.hint = sol[p.length]
  phoneBoard('Следующий город – ' + linesData[g.hint][0] + '. Рост ' + linesData[g.hint][1] + '%')
}

// Display the player's estimate live. Reveal the published forecast only after confirmation.
const batch10 = 50
function citrusSlots() {
  let a = []
  for (let y = 0; y < 7; y++) {
    let n = [5, 6, 7, 8, 9, 8, 7][y]
    let xx = Array.from({ length: n }, (_, k) => k - (n - 1) / 2).sort((a, b) => Math.abs(a) - Math.abs(b))
    xx.forEach((x, i) => a.push([x * 15.15, 190 - y * 13.65 + Math.sin(i + y) * 0.6]))
  }
  return a
}
const fruitSlots = citrusSlots()
function orange10(i) {
  return (
    dot(0, 0, 7.85, '#b95421') +
    dot(-0.35, -0.7, 7.2, ['#ff9520', '#ffad32', '#fb8223'][i % 3]) +
    dot(-3, -3, 2.45, '#ffca5e') +
    path('M0 -6 Q-2 -11 5 -9 Q5 -6 0 -6', '#347555')
  )
}
function bowlShape(front) {
  return front
    ? path('M-71 110Q-57 195 -36 201H36Q57 195 71 110Z', '#a7e9ed21', '#c1edef', 2) +
        ln('M-61 124Q-56 157 -42 175', '#ffffffad', 4) +
        rec(-73, 107, 146, 6, '#d8f3eeaa', 3) +
        rec(-43, 201, 86, 5, '#bedde6', 3)
    : path('M-71 110Q-57 195 -36 201H36Q57 195 71 110Z', '#38536a') + ln('M-70 110Q0 92 70 110', '#96c2d3', 2)
}
function fillBowls(g) {
  let side = [[], []]
  for (let i = 0; i < batch10; i++) {
    let r = i < g.drawn ? 1 : 0,
      slot = r ? i : batch10 - 1 - i
    if (g.flying.some((f) => f.i === i)) continue
    let [x, y] = fruitSlots[slot]
    side[r].push('<use href="#orange' + (i % 3) + '" x="' + x + '" y="' + y + '"/>')
  }
  let s =
    '<defs>' +
    times(3, (i) => '<g id="orange' + i + '">' + orange10(i) + '</g>') +
    '</defs>' +
    rec(0, 0, 350, 244, '#143450', 9) +
    times(34, (i) => dot((i * 61) % 351, (i * 17) % 81, 0.7 + (i % 2), '#fff7e49a')) +
    pos(0, 1, garland(1, 4), 2.35) +
    rec(0, 193, 350, 51, '#82534b') +
    rec(0, 192, 350, 7, '#b77958')
  let paw = Math.sign(g.tip)
  s += pos(
    175,
    114,
    cat(0, 0, 1.42) +
      (g.flying.length && paw ? ln('M8 -12 Q23 -15 26 -33', '#1d2136', 6) + dot(26, -34, 4, F) : ''),
    1,
    paw < 0 ? -1 : 1,
  )
  if (g.petted) s += txt9(200, 56, '♥', 24, '#fa9c8b', 900, 'middle')
  for (let i = 0; i < 2; i++) {
    let x = i ? 264 : 86,
      angle = i === 0 ? Math.max(0, g.tip) * 18 : Math.min(0, g.tip) * 18
    s += group(
      bowlShape(false) + side[i].join('') + bowlShape(true),
      'transform="translate(' + x + ' 0) rotate(' + angle + ' 0 178)"',
    )
    s += txt9(x, 231, i ? 'Декабрь' : 'Остальные месяцы', 14, F, 700, 'middle')
  }
  for (let f of g.flying) {
    let p = f.age / 0.47,
      xx = f.ax + (f.bx - f.ax) * p,
      yy = f.ay + (f.by - f.ay) * p - 4 * p * (1 - p) * 115
    s += group(orange10(f.i), 'transform="translate(' + xx + ' ' + yy + ') rotate(' + p * 260 + ')"')
  }
  return svg(350, 244, s, 'xMidYMid meet')
}
function citrusStart(saved = null) {
  let g = (game = saved || { amount: 0 })
  g.petted = false
  g.drawn = g.amount
  g.flying = []
  g.tip = 0
  panel(
    '<p class="lead11">В вазах – все мандарины, которые в России съедят за год. Какая доля придется на декабрь?</p>' +
      cue('Вправо – пересыпать, влево – вернуть') +
      '<div id="bowl10">' +
      fillBowls(g) +
      '</div><div class="weight11"><span>Твоя оценка</span><output for="pour10" id="pct11">' +
      g.amount * 2 +
      '%</output></div><input type="range" min="0" max="50" step="1" id="pour10" aria-label="Доля мандаринов в декабре" aria-valuetext="' +
      g.amount * 2 +
      '%" value="' +
      g.amount +
      '"><div class="fine10">' +
      ctl('− 1 мандарин', 'minusFruit', 'alt') +
      ctl('+ 1 мандарин', 'plusFruit', 'alt') +
      '</div>' +
      actions(ctl('Сравнить с прогнозом', 'confirmFruit')),
    false,
  )
  let area = $('#bowl10'),
    range = $('#pour10'),
    drag = null,
    counter = epoch,
    last = 0,
    pourAt = 0
  g.change = (value) => {
    g.touched = true
    let z = $('#zero13')
    if (z) {
      z.id = ''
      z.textContent = 'Вправо – пересыпать в декабрь, влево – вернуть'
      $('[data-cmd="confirmFruit"]').textContent = 'Сравнить с прогнозом'
    }
    g.amount = Math.min(batch10, Math.max(0, Math.round(value)))
    range.value = g.amount
    $('#pct11').textContent = g.amount * 2 + '%'
    range.setAttribute('aria-valuetext', g.amount * 2 + '%')
    if (paused) {
      g.drawn = g.amount
      g.tip = 0
      g.flying = []
      area.innerHTML = fillBowls(g)
      return
    }
    if (!running) {
      last = 0
      running = requestAnimationFrame(loop)
    }
  }
  range.oninput = (e) => g.change(+range.value)
  range.onchange = storeGame13
  range.onpointerup = () => {
    g.touched = true
    storeGame13()
  }
  area.onpointerdown = (e) => {
    drag = { x: e.clientX, amount: g.amount }
    area.setPointerCapture?.(e.pointerId)
  }
  area.onpointermove = (e) => {
    if (!drag) return
    g.change(drag.amount + (batch10 * (e.clientX - drag.x)) / (area.getBoundingClientRect().width * 0.78))
  }
  area.onpointerup = (e) => {
    let b = area.getBoundingClientRect()
    if (
      drag &&
      Math.abs(drag.x - e.clientX) < 5 &&
      Math.abs((e.clientX - b.left) / b.width - 0.5) < 0.12 &&
      (e.clientY - b.top) / b.height < 0.5
    )
      pingPet(area)
    drag = null
    storeGame13()
  }
  area.onpointercancel = () => (drag = null)
  function loop(ms) {
    if (counter !== epoch || game !== g) return
    let d = last ? Math.min(0.05, (ms - last) / 1000) : 0.016
    last = ms
    let toward = Math.sign(g.amount - g.drawn)
    g.tip += (toward - g.tip) * Math.min(1, d * 10)
    if (toward && ms >= pourAt) {
      let from = toward > 0 ? 0 : 1,
        i = from ? g.drawn - 1 : g.drawn
      let [a, y] = fruitSlots[from ? i : batch10 - 1 - i],
        [b, z] = fruitSlots[from ? batch10 - 1 - i : i]
      g.flying = g.flying.filter((f) => f.i !== i)
      g.flying.push({ age: 0, ax: (from ? 264 : 86) + a, ay: y, bx: (from ? 86 : 264) + b, by: z, i })
      g.drawn += toward
      pourAt = ms + Math.max(16, 42 - Math.abs(g.amount - g.drawn) * 2)
    }
    for (let f of g.flying) f.age += d
    g.flying = g.flying.filter((f) => f.age < 0.47)
    if (!toward && Math.abs(g.tip) < 0.025) g.tip = 0
    area.innerHTML = fillBowls(g)
    running = g.drawn !== g.amount || g.flying.length || g.tip ? requestAnimationFrame(loop) : 0
  }
}

function filmStrip10(g) {
  return (
    '<div class="strip10" aria-label="Пленка">' +
    times(
      6,
      (i) =>
        '<div>' +
        (g.pairs.includes(i) ? room(i, true, false, false, true) : '<small>' + (i + 1) + '</small>') +
        '</div>',
    ) +
    '</div>'
  )
}
function lastFrame10() {
  let a =
    rec(0, 0, 340, 148, '#152842') +
    rec(111, 10, 118, 138, '#455368') +
    rec(120, 18, 100, 130, '#0d1c39') +
    times(19, (k) => dot(134 + ((k * 67) % 82), 28 + ((k * 83) % 91), 1.3, F)) +
    cat(195, 137, 1.47) +
    path('M120 18L189 32V148H120Z', '#835047') +
    rec(170, 89, 14, 5, '#fcca6f', 2) +
    path('M0 141Q81 115 151 138T340 123V148H0Z', '#dce9f1')
  return '<div class="storypic">' + svg(340, 148, a, 'xMidYMid meet') + '</div>'
}
const editionMark =
  '\n<path d="M18.7332 27.8337H20.3066V33.0753H16.6841V30.6054H7.47257V33.0753H3.84098V27.8337H5.17924C5.2499 27.6497 5.31608 27.4393 5.37776 27.2025C5.53632 26.617 5.64307 25.8882 5.69795 25.0161L5.826 22.2444H18.7332V27.8337ZM8.82642 25.3546C8.78983 26.1047 8.6953 26.7725 8.54284 27.358C8.49783 27.5362 8.45218 27.6947 8.40602 27.8337H14.9644V25.0161H8.82642V25.3546Z" fill-rule="evenodd" clip-rule="evenodd" fill="#FFF7E5"/>\n<path d="M24.8255 21.9791C25.9903 21.9791 26.9173 22.3542 27.6064 23.1043C28.2955 23.8483 28.6369 24.8637 28.6309 26.1504V27.0744H22.9533C23.0324 27.482 23.2082 27.8113 23.4808 28.0623C23.8711 28.4099 24.3376 28.5838 24.8804 28.5838C25.2889 28.5838 25.6183 28.4953 25.8683 28.3185C26.1244 28.1416 26.3318 27.9251 26.4904 27.669L28.5485 28.5106C28.2924 29.2912 27.8686 29.8736 27.277 30.2578C26.6916 30.642 25.8866 30.8341 24.8621 30.8341C23.6241 30.8341 22.624 30.4499 21.8617 29.6815C21.0994 28.907 20.7182 27.852 20.7182 26.5164V26.2694C20.7182 24.9643 21.1025 23.9245 21.8708 23.15C22.6392 22.3694 23.6241 21.9791 24.8255 21.9791ZM24.7157 24.1929C24.1852 24.1929 23.7491 24.3697 23.4076 24.7234C23.21 24.9318 23.0706 25.1636 22.9894 25.4186H26.4537C26.4476 24.9795 26.3379 24.8179 26.1062 24.5679C25.8744 24.3178 25.4109 24.1929 24.7157 24.1929Z" fill-rule="evenodd" clip-rule="evenodd" fill="#FFF7E5"/>\n<path d="M43.2146 21.9791C44.8611 21.9791 46.1509 22.3542 47.084 23.1043C48.0231 23.8483 48.4927 24.8637 48.4927 26.1504V27.0561H40.4193C40.5385 27.373 40.7811 27.6261 41.1472 27.8154C41.696 28.0898 42.4431 28.227 43.3884 28.227C43.925 28.227 44.3854 28.1538 44.7696 28.0075C45.1538 27.855 45.4649 27.6537 45.7027 27.4037L48.4012 28.227C48.0414 29.1174 47.459 29.776 46.654 30.2029C45.8491 30.6237 44.7574 30.8341 43.3792 30.8341C41.5619 30.8341 40.1318 30.453 39.089 29.6906C38.0462 28.9222 37.5248 27.8703 37.5248 26.5347V26.2419C37.5248 24.9308 38.0462 23.894 39.089 23.1317C40.1379 22.3633 41.5131 21.9791 43.2146 21.9791ZM43.0225 24.5404C42.2236 24.5404 41.5741 24.6777 41.074 24.9521C40.7827 25.114 40.5773 25.2939 40.4578 25.4918H45.7118C45.7118 25.3133 45.5471 25.0832 45.2178 24.8698C44.8885 24.6502 44.1567 24.5404 43.0225 24.5404Z" fill-rule="evenodd" clip-rule="evenodd" fill="#FFF7E5"/>\n<path d="M36.7285 30.6054H34.0848V25.0436H33.2524L33.1335 26.4889C33.0664 28.0379 32.8316 29.1387 32.4292 29.7913C32.0328 30.4438 31.3711 30.7701 30.4441 30.7701C30.249 30.7701 30.0691 30.761 29.9044 30.7427C29.7398 30.7305 29.6056 30.7061 29.5019 30.6695V27.6598C29.569 27.6781 29.6361 27.6934 29.7032 27.7056C29.7703 27.7117 29.8465 27.7148 29.9318 27.7148C30.2368 27.7148 30.4532 27.608 30.5813 27.3946C30.7155 27.1811 30.7917 26.8305 30.81 26.3426L30.993 22.2444H36.7285V30.6054Z" fill="#FFF7E5"/>\n<path d="M4.65938 15.4174C5.98036 15.4174 7.01072 15.6271 7.75048 16.0464C8.49401 16.4619 8.90166 17.0496 8.97338 17.8096L8.98471 17.9949H7.04283L7.02583 17.8995C6.98054 17.6936 6.76729 17.5494 6.38609 17.4671C6.00489 17.381 5.45573 17.3379 4.73862 17.3379C3.87808 17.3379 3.227 17.4146 2.7854 17.5681C2.3476 17.7179 2.12872 17.9537 2.12871 18.2757V18.3599C2.12872 18.6894 2.34196 18.9309 2.76845 19.0843C3.19872 19.2378 3.84978 19.3146 4.72162 19.3146C5.47648 19.3146 6.0483 19.2734 6.43705 19.191C6.82957 19.1049 7.03713 18.9627 7.05978 18.7642L7.07112 18.6632H8.98471L8.97338 18.8372C8.93186 19.5785 8.53931 20.155 7.79577 20.5668C7.05224 20.9749 6.01242 21.1789 4.67633 21.1789C3.22323 21.1789 2.07963 20.9337 1.24552 20.4433C0.415179 19.9491 9.05941e-07 19.2416 0 18.3206V18.2476C7.03537e-06 17.3678 0.41897 16.6772 1.25685 16.1755C2.09475 15.6701 3.22892 15.4174 4.65938 15.4174Z" fill="#FFF7E5"/>\n<path d="M34.8298 15.4174C36.2489 15.4174 37.385 15.6814 38.2379 16.2092C39.0947 16.7333 39.5231 17.4165 39.5231 18.2588V18.3262C39.5231 19.2023 39.0947 19.8967 38.2379 20.4096C37.3812 20.9225 36.2451 21.1789 34.8298 21.1789C33.4106 21.1789 32.2689 20.9225 31.4046 20.4096C30.544 19.8967 30.1138 19.2023 30.1138 18.3262V18.2588C30.1138 17.4165 30.5459 16.7333 31.4102 16.2092C32.2746 15.6814 33.4144 15.4174 34.8298 15.4174ZM34.8184 17.3772C33.9805 17.3772 33.3389 17.4502 32.8935 17.5962C32.4482 17.7422 32.2255 17.9687 32.2255 18.2757V18.3599C32.2255 18.6632 32.4482 18.8915 32.8935 19.045C33.3389 19.1985 33.9805 19.2752 34.8184 19.2752C35.6639 19.2752 36.3074 19.1985 36.749 19.045C37.1906 18.8915 37.4114 18.6613 37.4114 18.3543V18.2757C37.4114 17.9687 37.1906 17.7422 36.749 17.5962C36.3074 17.4502 35.6639 17.3772 34.8184 17.3772Z" fill-rule="evenodd" clip-rule="evenodd" fill="#FFF7E5"/>\n<path d="M13.9911 15.4174C15.3272 15.4174 16.3028 15.5803 16.918 15.906C17.5332 16.2317 17.8408 16.752 17.8408 17.4671V19.848C17.8408 20.0614 17.8672 20.2636 17.9201 20.4545C17.9767 20.6454 18.056 20.8045 18.1579 20.9318V21.0104H16.0688C15.9858 20.9168 15.9235 20.8064 15.882 20.6791C15.8443 20.5519 15.816 20.3815 15.7971 20.1681C15.5706 20.4264 15.146 20.6436 14.5232 20.8195C13.9042 20.9955 13.1343 21.0835 12.2133 21.0835C11.2962 21.0835 10.5848 20.9318 10.079 20.6286C9.57327 20.3216 9.32036 19.9042 9.32036 19.3764C9.32036 18.8073 9.59025 18.3768 10.13 18.0848C10.6697 17.789 11.4529 17.6449 12.4795 17.6524L15.7405 17.6804V17.2537C15.7404 17.1638 15.597 17.0983 15.3102 17.0571C15.0271 17.0122 14.5176 16.9897 13.7816 16.9897C13.1211 16.9897 12.638 17.0234 12.3323 17.0908C12.0266 17.1544 11.8737 17.2593 11.8737 17.4053L9.99977 17.5737V17.3828C9.99978 16.8175 10.3508 16.3496 11.0528 15.9789C11.7586 15.6046 12.738 15.4174 13.9911 15.4174ZM13.2551 18.9215C12.6172 18.9177 12.1455 18.929 11.8397 18.9552C11.5378 18.9814 11.3868 19.0694 11.3868 19.2191C11.3868 19.3426 11.5246 19.4419 11.8001 19.5167C12.0794 19.5879 12.5266 19.6234 13.1418 19.6234C13.7872 19.6234 14.3817 19.556 14.9252 19.4212C15.3562 19.3144 15.6163 19.1533 15.7055 18.9381L13.2551 18.9215Z" fill-rule="evenodd" clip-rule="evenodd" fill="#FFF7E5"/>\n<path d="M24.1206 18.3431H24.1319L26.3286 15.6476H29.6914V21.0104H27.4552V18.242C27.4552 18.1521 27.4627 18.0567 27.4778 17.9556H27.4495C27.4231 18.0492 27.3891 18.1278 27.3476 18.1915C27.3061 18.2514 27.2551 18.3169 27.1947 18.388L25.2189 21.0104H23.1525L21.1766 18.4104C21.1276 18.358 21.0785 18.2963 21.0294 18.2252C20.9841 18.154 20.9464 18.0642 20.9162 17.9556H20.9049C20.9087 18.0454 20.9125 18.126 20.9162 18.1971C20.92 18.2682 20.9219 18.3487 20.9219 18.4385V21.0104H18.6686V15.6476H21.9409L24.1206 18.3431Z" fill="#FFF7E5"/>\n<path d="M45.4292 18.3431H45.4405L47.6372 15.6476H51V21.0104H48.7638V18.242C48.7638 18.1521 48.7713 18.0567 48.7864 17.9556H48.7581C48.7317 18.0492 48.6977 18.1278 48.6562 18.1915C48.6147 18.2514 48.5637 18.3169 48.5033 18.388L46.5275 21.0104H44.4611L42.4852 18.4104C42.4362 18.358 42.3871 18.2963 42.338 18.2252C42.2927 18.154 42.255 18.0642 42.2248 17.9556H42.2135C42.2173 18.0454 42.221 18.126 42.2248 18.1971C42.2286 18.2682 42.2305 18.3487 42.2305 18.4385V21.0104H39.9772V15.6476H43.2495L45.4292 18.3431Z" fill="#FFF7E5"/>\n<path d="M37.9748 1.93386C39.2907 1.93386 40.2954 2.26728 40.9889 2.93412C41.6913 3.60096 42.0425 4.69012 42.0425 6.20162V11.523C42.0425 12.0476 42.0914 12.55 42.1892 13.0301C42.2959 13.5102 42.4471 13.9103 42.6427 14.2304V14.4304H39.5619C39.4374 14.2348 39.344 13.9948 39.2818 13.7102C39.2284 13.4257 39.1795 13.1412 39.1351 12.8567C38.9395 13.2835 38.5038 13.6836 37.8281 14.057C37.1523 14.4216 36.4588 14.6038 35.7475 14.6038C34.7695 14.6038 34.0226 14.2926 33.507 13.6703C32.9913 13.0479 32.7334 12.1409 32.7334 10.9495C32.7334 9.69586 33.098 8.6956 33.827 7.94875C34.5561 7.193 35.4719 6.81512 36.5744 6.81512H38.9083V6.06825C38.9083 5.57036 38.7928 5.20138 38.5616 4.96131C38.3393 4.72125 38.0326 4.6012 37.6413 4.6012C37.3035 4.6012 36.9879 4.69901 36.6945 4.89461C36.401 5.09021 36.2543 5.41919 36.2543 5.88152V6.34832L33.4269 6.32164V5.78818C33.4269 4.59676 33.8404 3.65871 34.6673 2.97409C35.503 2.28059 36.6055 1.93386 37.9748 1.93386ZM37.7347 9.22907C37.1657 9.22908 36.7078 9.34468 36.361 9.57585C36.0232 9.79813 35.8542 10.1716 35.8542 10.6961C35.8542 11.1318 35.9698 11.4563 36.201 11.6697C36.4321 11.8742 36.7078 11.9765 37.0278 11.9765C37.4457 11.9765 37.8636 11.8165 38.2815 11.4964C38.6994 11.1674 38.9083 10.7406 38.9083 10.216V9.22907H37.7347Z" fill-rule="evenodd" clip-rule="evenodd" fill="#FFF7E5"/>\n<path d="M14.2037 4.56117H27.3672V0H31.8084V14.4304H27.3672V9.37578H14.2037V14.4304H9.76258V0H14.2037V4.56117Z" fill="#FFF7E5"/>\n'
const sheetCache = {}
function sheetAlt(j) {
  return [
    'По плану РЖД с 25 декабря 2026 года по 10 января 2027 года дальние поезда перевезут 7,3 млн пассажиров. Еще назначено 1 073 дополнительных рейса.',
    'Рост голосовой активности в сети Билайна 1 января 2026 года к 1 января 2025 года. ' +
      linesData.map(([name, v]) => name + ' +' + v + '%').join(', '),
    'Потребление мандаринов в России в 2026 году по прогнозу Россельхозбанка. Из 1,1 млн тонн за весь год на декабрь придется около 400 тыс. тонн, или 36%.',
    'Россия, с 1 по 11 января. ' +
      filmRows
        .map(([yr, v, b]) => yr + ' год · ' + fmt(v) + ' млрд рублей сборов, ' + fmt(b) + ' млн билетов')
        .join('. '),
  ][j - 3]
}
function sheetData(j) {
  if (!sheetCache[j]) sheetCache[j] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sheetSvg(j))
  return sheetCache[j]
}
function sheetSvg(j) {
  const main = ['#133c70', '#ac302d', '#086253', '#133c70'][j - 3],
    navy = '#173963',
    red = '#b9342e',
    fog = '#e1e9f1',
    white = '#fffaf0'
  const tx = (x, y, a, size = 14, c = navy, b = 700, anchor = 'start') => txt9(x, y, a, size, c, b, anchor)
  const head = (t) => tx(33, 100, t, 27, main)
  const sub = (t) => tx(34, 125, t, 14, navy, 500)
  const foot = (t, u) =>
    ln('M34 454H398', fog, 1.5) + tx(34, 475, t, 12, '#374e6b', 500) + tx(34, 496, u, 12, '#374e6b', 600)
  let a =
    rec(0, 0, 432, 540, main) +
    rec(16, 58, 400, 462, '#fffcf6') +
    tx(17, 25, 'НОВОГОДНИЙ АДВЕНТ', 12, white, 800) +
    tx(17, 43, j + 25 + ' декабря 2026    /    Эскиз', 12, white, 500) +
    pos(367, 12, editionMark, 0.95)
  if (j === 3) {
    a += head('На праздники поездом') + sub('С 25 декабря 2026 года по 10 января 2027 года')
    a +=
      tx(32, 202, '7,3 млн', 70, red) +
      tx(35, 230, 'пассажиров планируют перевезти', 18) +
      tx(35, 253, 'в поездах дальнего следования', 18)
    a +=
      path(
        'M34 305L63 283L72 289L122 268L183 303L217 294L272 271L326 305L366 279L398 294V343H34Z',
        '#dcebf5',
      ) + rec(34, 334, 364, 3, main)
    for (let k = 0; k < 17; k++) {
      let x = 35 + k * 21.35
      a +=
        rec(x, 307, 20, 23, k < 7 ? navy : '#446c92', 2) +
        rec(x + 2, 311, 7, 7, '#ffe29a', 1) +
        rec(x + 11, 311, 7, 7, white, 1) +
        rec(x, 323, 20, 4, '#c94336') +
        dot(x + 4, 331, 2.6, I) +
        dot(x + 16, 331, 2.6, I)
    }
    a +=
      tx(35, 360, '7 дней декабря', 13) +
      tx(397, 360, '10 дней января', 13, navy, 700, 'end') +
      tx(34, 405, '≈ 912 500', 28, red) +
      tx(219, 405, '1 073', 28, red) +
      tx(35, 425, 'групп по 8 человек*', 14) +
      tx(220, 425, 'дополнительных рейса', 14)
    a += foot('*Сравнение с игрой. Один вагон на схеме – один день', 'Источник – РЖД, 16 декабря 2026 года')
  }
  if (j === 4) {
    a +=
      head('На связи в Новый год') +
      sub('Рост голосовой активности в сети Билайна') +
      tx(34, 146, '1 января 2026 года к 1 января 2025 года', 14, navy, 500)
    linesData.forEach(([name, val], k) => {
      let y = 182 + k * 42
      a +=
        tx(34, y, name, 16) +
        rec(134, y - 13, 190, 15, fog, 2) +
        rec(134, y - 13, (190 * val) / 119, 15, k ? navy : red, 2) +
        tx(398, y, '+' + val + '%', 18, k ? navy : red, 800, 'end')
    })
    a +=
      rec(32, 410, 368, 31, '#f7e5da', 4) +
      tx(216, 431, 'В Назрани и Грозном – рост более чем вдвое', 14, red, 700, 'middle')
    a += foot('Выборка из шести городов. Показано изменение за год', 'Источник – Билайн, 23 января 2026 года')
  }
  if (j === 5) {
    a += head('Мандариновый декабрь') + sub('Россия · прогноз потребления на 2026 год')
    a +=
      tx(32, 200, '≈ 36%', 66, main) +
      tx(236, 161, 'годового', 17) +
      tx(236, 182, 'потребления', 17) +
      tx(236, 203, 'в декабре', 17)
    for (let k = 0; k < 50; k++) {
      let x = 51 + (k % 10) * 36.5,
        y = 229 + Math.floor(k / 10) * 26,
        ripe = k < 18
      a += pos(
        x,
        y,
        path('M0 -9Q-1 -15 -9 -13Q-6 -7 0 -9', ripe ? main : '#84a69e') +
          dot(0, 0, 10, ripe ? '#ef721e' : '#ccdedb') +
          dot(-4, -4, 3, ripe ? '#ffaa43' : '#deebea'),
      )
    }
    a += tx(215, 368, 'Примерно 18 из 50 мандаринов', 16, navy, 700, 'middle')
    a +=
      tx(34, 407, '400 тыс. т', 27, '#b64715') +
      tx(229, 407, '1,1 млн т', 27, main) +
      tx(35, 428, 'в декабре', 15) +
      tx(230, 428, 'за весь 2026 год', 15)
    a += foot(
      'Доля рассчитана по округленным оценкам потребления',
      'Источник – Россельхозбанк, 17 декабря 2026 года',
    )
  }
  if (j === 6) {
    a += head('Каникулы в кино') + sub('Кинотеатры России · с 1 по 11 января каждого года')
    a +=
      rec(34, 146, 364, 72, main, 4) +
      times(19, (k) => rec(41 + k * 18.9, 151, 9, 5, white, 1) + rec(41 + k * 18.9, 208, 9, 5, white, 1)) +
      tx(45, 194, '10,3 млрд ₽', 34, white) +
      tx(268, 179, 'сборы в январе', 13, white) +
      tx(268, 197, 'за 11 дней 2026 г.', 13, white)
    for (let k = 0; k < 2; k++) {
      let y = 247 + 105 * k
      a += tx(34, y, k ? 'Проданные билеты, млн' : 'Кассовые сборы, млрд ₽', 15)
      filmRows.forEach((r, i) => {
        let v = r[k + 1],
          z = y + 22 + i * 22,
          s = (240 * v) / filmRows[2][k + 1]
        a +=
          tx(34, z, r[0], 14) +
          rec(87, z - 11, 240, 12, fog, 1) +
          rec(87, z - 11, s, 12, i === 2 ? red : navy, 1) +
          tx(397, z, fmt(v), 16, i === 2 ? red : navy, 800, 'end')
      })
    }
    a += foot('В 2026 году сборы на 3,4 млрд ₽ выше, чем в 2025-м', 'Источник – ЕАИС / АВК')
  }
  return (
    '<svg width="1080" height="1350" viewBox="0 0 432 540" xmlns="http://www.w3.org/2000/svg">' + a + '</svg>'
  )
}
// Player choices are stored separately from editorial values.
const dishes11 = [
  { name: 'Оливье', for: 'оливье', price: 610, button: 'Уместить оливье', next: 'Оливье на полке' },
  {
    name: 'Сельдь под шубой',
    for: 'селедки под шубой',
    price: 315,
    button: 'Уместить шубу',
    next: 'Селедка под шубой на полке',
  },
  {
    name: '12 бутербродов с икрой',
    for: 'бутербродов с икрой',
    price: 3826,
    button: 'Уместить бутерброды',
    next: 'Бутерброды с икрой на полке',
  },
]
const services11 = [1, 2, 0, 3],
  serviceIcons = ['50% 0', '100% 0', '0 0', '0 100%']
function service13(i) {
  let ice =
    rec(0, 0, 144, 94, ['#24536a', '#215366', '#984842', '#345270'][i], 6) +
    times(22, (k) => dot((k * 17) % 144, (k * 53) % 76, 1 + (k % 2) * 0.6, '#f8efcd99')) +
    pos(-1, -2, garland(0, 10), 0.98) +
    path('M0 86Q32 75 76 80Q102 76 144 84V94H0Z', '#e0edf8')
  let art = [
    rec(42, 46, 60, 34, '#b75139', 11) +
      rec(34, 43, 76, 8, F, 4) +
      rec(51, 35, 43, 8, Y, 4) +
      rec(65, 29, 14, 8, Y, 3) +
      dot(74, 62, 10, '#ffe7aa') +
      ln('M51 33Q46 27 54 21M89 32Q97 25 89 18', F, 2),
    fir(76, 83, 0.76, true, false) + gift(47, 84, 0.77, R) + gift(95, 82, 0.7, B),
    gift(64, 80, 1.85, R) + gift(97, 84, 1.17, '#2c756d') + gift(33, 86, 0.89, B),
    path('M45 50H93L88 82H50Z', '#b5deea') +
      rec(41, 47, 55, 6, '#ebf6f7', 2) +
      ln('M104 17L85 74', Y, 6) +
      rec(69, 74, 32, 8, '#f27b57', 3) +
      times(7, (n) => dot(47 + n * 6, 47 - 10 * (n % 2), 7, '#eaf5fbd9')),
  ][i]
  return svg(144, 94, ice + art, 'xMidYMid meet')
}

const towns11 = [
  ['Красноярск', 315, 3],
  ['Москва', 397, 2],
  ['Барнаул', 84, 5],
  ['Санкт-Петербург', 1047, 1],
  ['Нижний Новгород', 111, 4],
]

function units11(n, one, few, many) {
  return (
    fmt(n) +
    ' ' +
    (n % 100 >= 11 && n % 100 <= 14 ? many : n % 10 === 1 ? one : n % 10 > 1 && n % 10 < 5 ? few : many)
  )
}
const moves11 = (n) => units11(n, 'ход', 'хода', 'ходов')
const days11 = [
  'Спрос на услуги',
  'Новогодний стол',
  'Городские огни',
  'Поезд домой',
  'Звонки друзьям',
  'Мандарины',
  'Премьера',
]
function takeRun(j, g) {
  switch (j) {
    case 0:
      return { n: g.moves.length, round: g.round, help: g.used }
    case 1:
      return { n: g.moves.length, min: g.min, dish: g.dish, help: !!g.used, price: g.price }
    case 2:
      return { picks: g.picks.slice(), correct: g.correct }
    case 3:
      return { n: g.moves.length, set: g.set, help: !!g.used }
    case 4:
      return { n: g.count, route: g.path.slice(), set: g.set, help: g.used }
    case 5:
      return { q: g.amount * 2 }
    case 6:
      return { n: g.turns, help: !!g.used }
  }
}
function win(ms = 0) {
  if (mode !== 'game') return
  let j = current,
    r = takeRun(j, game)
  launch.reward()
  ;(state.runs ??= {})[j] = r

  if (j === 1) state.guess.price = game.price
  if (j === 5) state.guess.citrus = game.amount
  done()
  remember()
  if (ms > 0) {
    mode = 'complete'
    later(() => {
      completion13 = false
      facts()
    }, ms)
  } else {
    completion13 = false
    facts()
  }
}
function score11(j) {
  const r =
    state.runs?.[j] ||
    (j === 5 && Number.isInteger(state.guess.citrus) ? { q: state.guess.citrus * 2 } : null)
  if (!r) return { metric: 'Карточка в альбоме', line: 'Сыграй еще раз для личного результата' }
  let n = r.n,
    metric = moves11(n || 0),
    line = '',
    extra = ''
  if (j === 0) {
    metric = 'Рейтинг собран за ' + moves11(n)
    line = 'Спрос на оформление елок вырос в 6,4 раза'
  } else if (j === 1) {
    let d = dishes11[r.dish]
    extra = ['Оливье', 'Шуба', 'Бутерброды'][r.dish] + ' ≈ ' + Math.round((d.price / 11600) * 100) + '% чека'
    line = (n === r.min ? 'Без лишних ходов! ' : '') + d.name + ' – ' + fmt(d.price) + ' ₽'
  } else if (j === 2) {
    metric = 'Угадано городов — ' + r.correct + ' из 3'
    line = 'Гирлянда на фасаде зажглась. Лидер по сумме объявленных закупок — Санкт-Петербург'
  } else if (j === 3) {
    extra = '8 пассажиров'
    line = (n <= (r.set ? 2 : 5) ? 'Успели даже на чай! ' : '') + 'По плану РЖД – около 912 500 таких групп'
  } else if (j === 4) {
    extra = '6 городов'
    line = (n === 5 ? 'С первого раза! ' : '') + 'В двух из шести городов рост превысил 100%'
  } else if (j === 5) {
    const diff = r.q - 36
    metric = 'Твоя версия <b>' + r.q + '%</b>'
    extra = 'Прогноз <b>≈ 36%</b>'
    line = diff
      ? 'В вазе на ' +
        units11(Math.abs(diff) / 2, 'мандарин', 'мандарина', 'мандаринов') +
        (diff > 0 ? ' больше' : ' меньше') +
        ', чем по прогнозу'
      : 'В точку! 18 мандаринов из 50'
  } else {
    extra = '6 пар'
    line =
      n === 6 ? 'Все шесть сцен с первого дубля!' : 'Лишних дублей – ' + (n - 6) + '. Можно давать премьеру!'
  }
  const matched = j === 4 ? '6 городов' : j === 3 || j === 6 ? extra : ''
  const daily = matched
    ? '<span>' + matched + ' за ' + metric + '</span>'
    : '<span>' + metric + '</span>' + (extra ? '<span>' + extra + '</span>' : '')
  if (j === 5) metric = r.q + '% · прогноз ≈ 36%'
  else if (j === 1) metric += ' · ' + extra
  else if (extra) metric += ' · ' + extra
  return { metric, line, daily }
}
function result11(j) {
  let s = score11(j)
  let compare =
    j === 5 && state.runs?.[5]
      ? '<div class="bar13" aria-hidden="true"><i style="width:' + state.runs[5].q + '%"></i><b></b></div>'
      : ''
  return s.daily
    ? '<div class="result12" role="status" aria-label="Твой результат">' + s.daily + '</div>' + compare
    : ''
}
function dayResults11() {
  return Array.from({ length: day + 1 }, (_, j) => j)
    .filter(unlocked)
    .map((j) => ({ j, ...score11(j) }))
}
function summary() {
  stopAll()
  current = day
  mode = 'summary'
  let rows = dayResults11()
  const contents = rows
    .map(
      (s) =>
        '<section class="entry11"><small>' +
        (s.j + 25) +
        ' ДЕК · ' +
        days11[s.j].toUpperCase() +
        '</small><b>' +
        s.metric +
        '</b><p>' +
        s.line +
        '</p>' +
        '</section>',
    )
    .join('')
  display(
    '<div class="postcard sum11"><small>НА САМОМ ДЕЛЕ  /  25–31 ДЕКАБРЯ</small><h2>Твой декабрь в цифрах</h2><div class="scoreMeta11">Карточки · ' +
      rows.length +
      '/7 &nbsp; Истории кота · ' +
      photos().length +
      '/7</div>' +
      (rows.length ? '<p class="lastScore11">Учитываем последнее прохождение каждого дня</p>' : '') +
      (contents ||
        storyArt(0, true) +
          '<p>Сыграй в любом открытом окне. Здесь появятся твои результаты и факты дня</p>') +
      '</div>' +
      actions(
        rows.length ? ctl('Сохранить итоги ↓', 'mypng') : ctl('К игре', 'goNow'),
        ctl('В альбом', 'album', 'alt'),
      ) +
      (day === 6 && unlocked(6) ? ctl('Смотреть салют', 'fire', 'mini') : ''),
  )
}
function paintSummary11(c) {
  let rows = dayResults11()
  const cream = '#fff8e4',
    gold = '#ffda8a',
    mint = '#91d9cb'
  const put = (t, x, y, px, color = cream, w = 918, bold = true) => {
    c.fillStyle = color
    c.font = (bold ? 'bold ' : '') + px + 'px "RS NEWS Sans Variable",Arial,sans-serif'
    c.fillText(t, x, y, w)
  }
  function wrap(t, width) {
    let arr = [],
      s = ''
    for (let word of t.split(' ')) {
      let z = s ? s + ' ' + word : word
      if (s && c.measureText(z).width > width) {
        arr.push(s)
        s = word
      } else s = z
    }
    if (s) arr.push(s)
    return arr
  }
  c.font = '26px "RS NEWS Sans Variable",Arial,sans-serif'
  let copy = rows.map((r) => wrap(r.line, 910))
  let used = copy.reduce((a, lines) => a + 94 + lines.length * 32, 0)
  let scale = Math.min(1, 925 / used)
  c.save()
  c.translate(0, 296)
  c.scale(1, scale)
  let pos = 0
  for (let i = 0; i < rows.length; i++) {
    let r = rows[i]
    c.fillStyle = '#365268'
    c.fillRect(83, pos, 913, 2)
    put(25 + r.j + '  ' + days11[r.j], 84, pos + 43, 31, gold, 428)
    c.textAlign = 'right'
    put(r.metric, 997, pos + 43, 31, cream, 468)
    c.textAlign = 'left'
    pos += 51
    copy[i].forEach((line) => {
      put(line, 85, pos + 28, 26, cream, 920, false)
      pos += 32
    })
    pos += 43
  }
  c.restore()
  put('Твой декабрь в цифрах', 82, 203, 69)
  put(
    'Карточки  ' + visibleCards() + '/7     ·     Истории Мандарина  ' + photos().length + '/7',
    85,
    260,
    29,
    mint,
  )
  put('С Новым годом!', 85, 1272, 39, gold)
  put('t.me/infact_russia', 739, 1272, 28, cream, 271)
}

const quiz = [
  {
    q: 'Спрос на какую из этих услуг вырос сильнее всего в ноябре 2026 года?',
    a: ['Уборка', 'Оформление новогодней елки', 'Упаковка подарков', 'Услуги повара'],
    correct: 1,
    source: 'X5 и Авито Услуги  /  ТАСС',
    url: 'https://tass.ru/ekonomika/28397791',
    note: 'По данным исследования ретейлера X5 и сервиса «Авито услуги», в ноябре 2026 г. спрос на оформление новогодней елки вырос в 6,4 раза по сравнению с аналогичным периодом 2025 г.',
  },
  {
    q: 'Сколько в среднем потребуется потратить на продукты для новогоднего стола на четверых в этом году?',
    a: ['1,6 тыс. руб.', '6,1 тыс. руб.', '11,6 тыс. руб.', '16,1 тыс. руб.'],
    correct: 2,
    source: 'РИА Новости',
    url: 'https://ria.ru/20261202/prazdnik-2135352960.html',
    note: 'Сумма основана на расчетах РИА Новости по данным статистики за октябрь.',
  },
  {
    q: 'Какие города потратили на новогодние украшения больше всего?',
    a: [
      'Санкт-Петербург, Москва, Красноярск',
      'Москва, Красноярск, Барнаул',
      'Москва, Санкт-Петербург, Нижний Новгород',
      'Санкт-Петербург, Москва, Барнаул',
    ],
    correct: 0,
    source: 'Тендерскоп и RTVI',
    url: 'https://www.rtvi.com/news/krasota-za-milliardy-peterburg-snova-oboshel-moskvu-po-novogodnim-zakupkam/',
    note: 'По данным проекта «Тендерскоп» и RTVI на 1 декабря 2026 г., на новогоднее оформление региональных столиц в 2026 г. объявили закупки на 3,1 млрд рублей.',
  },
]
const act = (s, t, c = 'primary') => '<button class="' + c + '" data-act="' + t + '">' + s + '</button>'
function show(content) {
  document.body.classList.add('inside13')
  document.body.dataset.screen = mode
  $('#postLink').inert = true
  $('#dock').inert = true
  if (modal.hidden) lastFocus = document.activeElement
  modal.hidden = false
  $('#friend').hidden = true
  $('#nav').inert = true
  $('#help').inert = true
  sc.inert = true
  $('#tools').inert = true
  $('#go').inert = true
  $('#finale').inert = true
  $('#premiere').inert = true
  $('#toast').hidden = true
  box.scrollLeft = 0
  box.innerHTML =
    '<div class="line">' +
    (mode === 'intro'
      ? '<span class="kicker">25–31 ДЕКАБРЯ</span>'
      : '<button class="back" data-act="close">‹ К дому</button>') +
    '<span class="meta">' +
    (['help', 'intro', 'summary', 'album', 'post', 'party'].includes(mode)
      ? 'Новогодний адвент'
      : mode === 'story'
        ? 'Альбом Мандарина'
        : current + 25 + ' декабря  /  ' + (current + 1) + '-й этаж') +
    '</span></div>' +
    content
  modal.scrollTop = 0
  box.querySelector('.back, .primary')?.focus({ preventScroll: true })
  launch.back(true)
}
const suspended = { ...(state.drafts || {}) }
for (const g of Object.values(suspended)) {
  if (g.deck) {
    g.show = g.busy = false
    if (g.open.length === 2) g.open = []
  }
  g.block = 0
  g.suppress = 0
}
function suspendGame() {
  if (mode !== 'game' || unlocked(current)) return
  let g = game
  if (current === 6) {
    g.show = g.busy = false
    if (g.open.length === 2) g.open = []
  }

  suspended[current] = g
}
function resumeGame(j) {
  game = suspended[j]
  delete suspended[j]
  mode = 'game'
  if (j === 1) shelfIndex = game.dish
  if (j === 0) return lift()
  if (j === 1) return game.checkout ? priceQuestion() : fridge()
  if (j === 2) return cityStart(true)
  if (j === 3) return train()
  if (j === 4) return phoneBoard()

  if (j === 5) return citrusStart(game)
  if (j === 6) return memory('Продолжай искать пары. Совпавшие карточки уже открыты')
}
function closeBox() {
  storeGame13()
  suspendGame()
  completion13 = false
  document.body.classList.remove('inside13')
  $('#postLink').inert = false
  $('#dock').inert = false
  if (mode === 'intro') {
    state.welcomed = true
    remember()
    focusDay = day
    point = !state.seen[day]
    drawHouse()
    seek(day, true)
  }
  stopAll()
  mode = ''
  modal.hidden = true
  launch.back(false)
  box.innerHTML = ''
  $('#nav').inert = false
  $('#help').inert = false
  sc.inert = false
  $('#tools').inert = false
  $('#go').inert = false
  $('#finale').inert = false
  $('#premiere').inert = false
  roofEvent()
  if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true })
  else sc.focus({ preventScroll: true })
  fitFx()
  if (catFinal()) salute()
}
function mark(j) {
  state.seen[j] = true
  point = false
  remember()
  let pos0 = sc.scrollTop
  drawHouse()
  sc.scrollTop = pos0
  roofEvent()
}
const hints = [
  'Завтра на втором этаже будем искать место для оливье',
  'Завтра зажжем огни в пяти городах',
  'Завтра соседи с четвертого этажа отправятся в путь',
  'Завтра на пятом этаже придется распутывать телефонные провода',
  'Завтра заглянем на шестой этаж. Кто там крадется к вазе?',
  'Завтра на седьмом этаже премьера фильма о Мандарине',
  'С Новым годом!',
]
const ctl = (s, t, c = 'primary') => '<button class="' + c + '" data-cmd="' + t + '">' + s + '</button>',
  actions = (...a) => '<div class="actions">' + a.join('') + '</div>',
  cap = (a, b) => '<div class="meter"><span>' + a + '</span><b>' + b + '</b></div>',
  badge = (s, t = '', fail = false) =>
    '<div class="win ' +
    (fail ? 'bad' : '') +
    '" role="status">' +
    s +
    (t ? '<small>' + t + '</small>' : '') +
    '</div>'
const fig = (j, cl = '') => '<div class="scene ' + cl + '">' + room(j, true, false, false, true) + '</div>'
const record = () => (state.rec ??= {})
let game = {},
  running = 0,
  epoch = 0,
  mode = '',
  filmTick = 0
function stopAll() {
  epoch++
  clearInterval(filmTick)
  filmTick = 0
  if (running) cancelAnimationFrame(running)
  running = 0
}
function display(code, keep = false) {
  let last = modal.scrollTop,
    old = keep ? document.activeElement?.dataset?.cmd : null,
    opened = keep && box.querySelector('details[open]')?.open
  show(code)
  if (keep) {
    if (opened && box.querySelector('details')) box.querySelector('details').open = true
    modal.scrollTop = last
    if (old) box.querySelector('[data-cmd="' + old + '"]:not(:disabled)')?.focus({ preventScroll: true })
  }
}

const titles = [
  'Собери рейтинг',
  'В холодильнике',
  'Зажги город',
  'Кто с кем едет?',
  'Звонок из Сочи',
  'Мандарины',
  'Кино во дворе',
]
const unlocked = (j) => !!state.seen[j]
function progress7(a) {
  return (
    '<div class="p7">' +
    times(7, (j) => '<span class="' + (a.includes(j) ? 'has' : '') + '">' + (25 + j) + '</span>') +
    '</div>'
  )
}
function welcome() {
  if (!modal.hidden) closeBox()
  firstVisit13 = true
  renderDock13()
  seek(focusDay, true)
}
function helpHome() {
  stopAll()
  mode = 'help'
  current = day
  display(
    '<img class="adventCover" src="cover.webp" alt="На самом деле это адвент">' +
      '<h2>Семь этажей до Нового года</h2><div class="steps"><div><b>1</b><span>' +
      (launch.free
        ? 'Все семь окон открыты. Листай дом или выбери дату внизу. Чем выше этаж, тем темнее на улице.'
        : 'С 25 по 31 декабря в доме загорается по окну в день. Листай дом и выбирай любую открытую дату.') +
      '</span></div><div><b>2</b><span>Закончи игру, чтобы увидеть инфографику. Можно брать подсказки</span></div><div><b>3</b><span>Хочешь узнать, куда кот унес звезду? После игры загляни в окна без дат. Встретишь Мандарина – коснись его</span></div></div><p>Пройди игру за 31 декабря и закрой карточку, чтобы увидеть салют над домом.</p>' +
      actions(ctl('К окну ' + (25 + focusDay) + ' декабря', 'goNow'), ctl('Альбом', 'album', 'alt')) +
      (launch.preview
        ? actions(ctl('Пост дня', 'demoPost', 'mini'), ctl('Сбросить демо', 'fresh', 'mini'))
        : ''),
  )
}
function done(j = current) {
  delete suspended[j]
  if (state.drafts) delete state.drafts[j]
  if (unlocked(j)) return
  state.played ??= {}
  state.played[j] = true
  mark(j)
}

function panel(content, keep = true) {
  mode = 'game'
  display('<div class="game6">' + gameTitle(current) + content + '</div>', keep)
  storeGame13()
}
function cue(msg, warn = false) {
  return '<div role="status" class="cue ' + (warn ? 'alert' : '') + '">' + msg + '</div>'
}
const toolBar = (undo, help, reset, off = false) =>
  '<div class="control">' +
  (undo ? '<button data-cmd="' + undo + '" ' + (off ? 'disabled' : '') + '>↶ Ход назад</button>' : '') +
  (help ? ctl('Подсказка', help, 'tip') : '') +
  (reset ? ctl('Заново', reset, 'plain') : '') +
  '</div>'
function openDay(j, force = false) {
  if (j > day || j < 0 || (!launch.preview && j > launch.latest)) return
  beginVisit13()
  if (hunt >= 0) {
    hunt = -1
    drawHouse()
  }
  focusDay = j
  state.lastDay = j
  remember()
  todayEl.textContent = j + 25 + ' декабря    /    ' + (j + 1) + ' этаж из 7'
  stopAll()
  current = j
  game = {}
  modal.scrollTop = 0
  if (!force && unlocked(j)) return facts()
  if (!force && suspended[j]) return resumeGame(j)
  begin()
}
function begin(again = false) {
  stopAll()
  modal.scrollTop = 0
  game = {}
  mode = 'game'
  if (current === 0) return startRank14()
  if (current === 1) return fridgeStart(again)
  if (current === 2) return cityStart()
  if (current === 3) {
    game.set = again ? nextTrain : 0
    return trainStart()
  }
  if (current === 4) return startCords()
  if (current === 5) return citrusStart()
  if (current === 6) return movieStart()
}

const sizes = [
  [2, 2],
  [3, 1],
  [1, 2],
  [2, 1],
  [1, 1],
]
const foods = ['Кастрюля', 'Рыба', 'Молоко', 'Сыр', 'Огурцы']
const dxy = [-1, 1, -4, 4]
function slots(i, start) {
  let [w, h] = sizes[i]
  if (start < 0 || (start % 4) + w > 4 || Math.floor(start / 4) + h > 4) return null
  return Array.from({ length: w * h }, (_, n) => start + (n % w) + Math.floor(n / w) * 4)
}
function slide(s, i, d) {
  let a = s[i] + d
  if (Math.abs(d) === 1 && Math.floor(a / 4) !== Math.floor(s[i] / 4)) return
  let cells = slots(i, a)
  if (!cells || s.some((v, j) => i !== j && slots(j, v).some((k) => cells.includes(k)))) return
  let r = s.slice()
  r[i] = a
  return r
}
function gap(s) {
  const target = [2, 4, 6][game.dish]
  let used = s.flatMap((k, i) => slots(i, k))
  return [target].find((i) => slots(0, i).every((k) => !used.includes(k)))
}
function coldPath(s) {
  let q = [[s, []]],
    set = new Set([s.join()])
  for (let z = 0; z < q.length; z++) {
    let [a, b] = q[z]
    if (gap(a) !== undefined) return b
    for (let i = 0; i < 4; i++)
      for (let k = 0; k < 4; k++) {
        let n = slide(a, i, dxy[k])
        if (n && !set.has(n.join())) {
          set.add(n.join())
          q.push([n, b.concat([[i, k]])])
        }
      }
  }
  return null
}
let shelfIndex = 0
function fridgeStart(again) {
  shelfIndex = again ? (shelfIndex + 1) % 3 : 0
  game = {
    dish: shelfIndex,
    s: [
      [2, 8, 1, 13, 15],
      [0, 12, 2, 8, 10],
      [2, 12, 1, 10, 9],
    ][shelfIndex],
    moves: [],
    pick: -1,
    tip: -1,
  }
  game.min = coldPath(game.s).length
  fridge()
}
const glyph = (i) =>
  svg(
    60,
    50,
    [
      rec(9, 16, 42, 28, '#306a8e', 7) +
        rec(4, 18, 52, 6, I, 3) +
        rec(8, 10, 44, 6, F, 3) +
        rec(25, 5, 10, 6, I, 2) +
        rec(15, 26, 4, 12, '#84c2d2', 2),
      path('M14 23Q33 1 51 22Q33 43 14 26L3 35V13Z', B) +
        dot(41, 21, 3, F) +
        dot(42, 21, 1, I) +
        ln('M29 15Q34 24 29 31', F, 2),
      rec(17, 13, 26, 31, F, 3) +
        path('M17 13L23 5H37L43 13Z', B) +
        rec(17, 21, 26, 13, B) +
        dot(30, 27, 5, F),
      path('M5 21L33 8Q51 9 54 18L54 36L5 42Z', '#ed912b') +
        path('M5 21L33 8Q51 9 54 18Z', '#ffe075') +
        dot(20, 30, 4, '#ffd376') +
        dot(40, 26, 3, Y),
      jars(17, 42, 1, 1.76) + rec(19, 12, 20, 28, G, 4) + ln('M25 17L26 32M34 17L32 32', '#aaca62', 4),
      times(15, (n) =>
        dot(13 + (n % 5) * 8, 19 + Math.floor(n / 5) * 5 + (n % 3) * 2, 5, [G, '#f47e37', F][n % 3]),
      ) +
        path('M5 25H55L46 43H14Z', '#b63e36') +
        rec(4, 23, 52, 5, F, 2),
      rec(3, 38, 54, 6, '#b2cbd7', 3) +
        rec(9, 29, 42, 10, '#f3c779', 2) +
        rec(9, 22, 42, 9, '#f0e9dc', 2) +
        rec(9, 15, 42, 9, '#b42a5c', 2) +
        times(12, (k) =>
          dot(13 + 6 * (k % 6), 14 + 6 * Math.floor(k / 6), 2, k % 2 ? '#f8d067' : '#fe91a7'),
        ) +
        path('M21 11Q20 4 34 6L32 12Z', '#70b794'),
      rec(2, 38, 56, 6, '#b2cbd7', 3) +
        rec(5, 23, 50, 15, '#c0782e', 6) +
        rec(6, 18, 48, 14, '#fff6df', 6) +
        times(16, (k) =>
          dot(11 + (k % 8) * 5.5, 16 + Math.floor(k / 8) * 6, 3.8, k % 2 ? '#fc6334' : '#e34622'),
        ) +
        ln('M16 7L36 13M22 3L26 10', '#68aa65', 2),
    ][i],
    'xMidYMid meet',
  )
function fridge(msg = '') {
  let g = game,
    k = gap(g.s),
    p = g.pick,
    dirs = ['←', '→', '↑', '↓'],
    labels = ['влево', 'вправо', 'вверх', 'вниз']
  function tile(i, start) {
    let [w, h] = i === 5 ? [2, 2] : sizes[i]
    return (
      '<button data-cmd="' +
      (i === 5 ? 'salad' : 'pick' + i) +
      '" class="piece pc' +
      i +
      (p === i ? ' chosen' : '') +
      '" style="grid-column:' +
      ((start % 4) + 1) +
      ' / span ' +
      w +
      ';grid-row:' +
      (Math.floor(start / 4) + 1) +
      ' / span ' +
      h +
      '" aria-label="' +
      (i === 5 ? dishes11[g.dish].next : foods[i]) +
      '">' +
      glyph(i === 5 ? 5 + g.dish : i) +
      '<span>' +
      (i === 5 ? ['Оливье', 'Шуба', 'Бутерброды'][g.dish] : foods[i]) +
      '</span></button>'
    )
  }
  let board =
    '<div class="shelf" id="shelf">' +
    times(
      16,
      (n) => '<div style="grid-row:' + (Math.floor(n / 4) + 1) + ';grid-column:' + ((n % 4) + 1) + '"></div>',
    ) +
    g.s.map((start, i) => tile(i, start)).join('') +
    (k !== undefined
      ? tile(5, k)
      : '<i class="aim14" style="grid-column:' +
        [3, 1, 3][g.dish] +
        ' / span 2;grid-row:' +
        [1, 2, 2][g.dish] +
        ' / span 2"></i>') +
    '</div>'
  let available = p < 0 ? [] : dxy.map((d) => slide(g.s, p, d))
  let note =
    msg ||
    (p === -1
      ? 'Освободи выделенный квадрат. Двигай продукты пальцем или стрелками'
      : available.some(Boolean)
        ? foods[p] + ' · сдвинь на одну клетку по стрелке'
        : 'Тесно! Выбери продукт рядом со свободной клеткой')
  panel(
    '<div class="bowl">' +
      glyph(5 + g.dish) +
      '<b>Место для ' +
      dishes11[g.dish].for +
      '</b><span class="square4"></span><b>2 × 2</b></div>' +
      cue(k !== undefined ? 'Все поместилось!' : note) +
      '<div class="pawShelf">' +
      board +
      '<div class="peekPaw" aria-hidden="true">' +
      svg(
        52,
        88,
        rec(12, 0, 28, 65, I, 12) +
          dot(26, 63, 15, F) +
          dot(26, 67, 6, '#ce837c') +
          times(3, (k) => dot(18 + k * 8, 59, 2, '#ce837c')),
        'xMidYMid meet',
      ) +
      '</div></div>' +
      (k !== undefined
        ? ''
        : '<div class="arrows">' +
          dirs
            .map(
              (d, i) =>
                '<button data-cmd="dir' +
                i +
                '" aria-label="Сдвинуть ' +
                labels[i] +
                '" ' +
                (!available[i] ? 'disabled' : '') +
                ' class="' +
                (g.tip === i ? 'hit' : '') +
                '">' +
                d +
                '</button>',
            )
            .join('') +
          '</div>') +
      toolBar('unSlide', 'coldhint', 'shelfReset', !g.moves.length) +
      '<div class="fine">Ходов – ' +
      g.moves.length +
      ' · В конце – чек на четверых</div>',
  )
  let s = $('#shelf'),
    down = null
  s.onpointerdown = (e) => {
    let b = e.target.closest('.piece')
    if (b && b.dataset.cmd.startsWith('pick')) {
      down = [+b.dataset.cmd.slice(4), e.clientX, e.clientY]
      b.setPointerCapture?.(e.pointerId)
    }
  }
  s.onpointerup = (e) => {
    if (!down) return
    let [i, x, y] = down
    down = null
    let dx = e.clientX - x,
      dy = e.clientY - y
    if (i === 4 || Math.max(Math.abs(dx), Math.abs(dy)) < 20) return
    g.pick = i
    g.suppress = performance.now() + 100
    moveShelf(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 0) : dy > 0 ? 3 : 2)
  }
  s.onpointercancel = () => {
    down = null
  }
}
function moveShelf(k) {
  let g = game,
    s = slide(g.s, g.pick, dxy[k])
  g.tip = -1
  if (!s) return fridge('Нет места. Выбери продукт у пустой клетки')
  g.moves.push(g.s)
  g.s = s
  if (gap(g.s) !== undefined) {
    g.pick = -1
    fridge()
    g.checkout = true
    storeGame13()
    return priceQuestion()
  }
  fridge()
}
function coldHint() {
  game.used = true
  let g = game,
    m = coldPath(g.s)
  if (!m?.length) return fridge()
  let [i, k] = m[0]
  g.pick = i
  g.tip = k
  fridge(foods[i] + '. Нажми желтую стрелку ' + ['влево', 'вправо', 'вверх', 'вниз'][k])
}
let nextTrain = 0

const people = ['Бабушка', 'Костя', 'Мама', 'Папа', 'Ира', 'Олег', 'Вера', 'Саша']

const rules = [
  [
    'Костя прямо над бабушкой',
    'Вера и бабушка внизу в одном купе',
    'Мама и папа в одном купе',
    'Ира и Олег в разных купе',
    'Саша прямо над Олегом',
  ],
  [
    'Костя, мама и папа едут вместе',
    'Бабушка и Вера внизу',
    'Бабушка и Вера в разных купе',
    'Саша и Ира в одном купе',
  ],
  [
    'Бабушка и Олег едут вместе внизу',
    'Костя едет наверху',
    'Костя в одном купе с бабушкой',
    'Мама, папа и Вера в одном купе',
  ],
]
function railChecks(s, n) {
  let k = (i) => s.indexOf(i),
    eq = (i, j) => k(i) < 4 === k(j) < 4,
    low = (i) => k(i) % 4 >= 2
  if (n === 0)
    return [
      !low(1) && k(0) === k(1) + 2,
      low(0) && low(6) && eq(0, 6),
      eq(2, 3),
      !eq(4, 5),
      !low(7) && k(5) === k(7) + 2,
    ]
  if (n === 1) return [eq(1, 2) && eq(1, 3), low(0) && low(6), !eq(0, 6), eq(4, 7)]
  return [eq(0, 5) && low(0) && low(5), !low(1), eq(0, 1), eq(2, 3) && eq(3, 6)]
}
function trainStart() {
  let g = game
  g.seats = [
    [0, 1, 2, 6, 3, 5, 7, 4],
    [6, 2, 7, 3, 0, 1, 4, 5],
    [0, 3, 2, 1, 6, 5, 4, 7],
  ][g.set].slice()
  g.used = false
  g.sel = -1
  g.moves = []
  g.tip = -1
  nextTrain = (g.set + 1) % 3
  train()
}
function train() {
  let g = game,
    a = g.set,
    s = g.seats,
    check = railChecks(s, a),
    done = check.filter(Boolean).length
  if (done === check.length && !g.complete) {
    g.complete = true
    record()['train' + a] = true
    train()
    return finish13(3)
  }
  let wants =
    '<div class="wants">' +
    rules[a]
      .map(
        (r, i) =>
          '<div class="' +
          (check[i] ? 'yes' : '') +
          '"><b>' +
          (check[i] ? '✓' : '○') +
          '</b> ' +
          r +
          '</div>',
      )
      .join('') +
    '</div>'
  let msg =
    g.sel < 0
      ? 'Поменяй двух пассажиров местами, нажав на них'
      : g.tip < 0
        ? people[s[g.sel]] + ' · с кем поменять местами?'
        : 'Выбран первый пассажир (' +
          people[s[g.sel]] +
          '). Нажми на выделенное место (' +
          people[s[g.tip]] +
          ')'
  panel(
    cap('Просьбы ' + done + ' из ' + check.length, 'Ходов ' + g.moves.length) +
      wants +
      cue(msg) +
      '<div class="seats">' +
      times(
        2,
        (k) =>
          '<section><b>Купе ' +
          (k + 1) +
          '</b>' +
          times(4, (i) => {
            let pos = k * 4 + i
            return (
              '<button data-cmd="seat' +
              pos +
              '" aria-pressed="' +
              (pos === g.sel) +
              '" class="' +
              (g.sel === pos ? 'chosen ' : g.tip === pos ? 'suggest' : '') +
              '">' +
              tinyFace13(s[pos]) +
              '<small>' +
              (i < 2 ? 'верх' : 'низ') +
              '</small>' +
              people[s[pos]] +
              '</button>'
            )
          }) +
          '</section>',
      ) +
      '</div>' +
      toolBar('unSeat', 'railhelp', 'trainReset', !g.moves.length) +
      '<div class="fine">Выполни все просьбы, чтобы поезд отправился</div>',
  )
}
function seat(i) {
  let g = game
  g.tip = -1
  if (g.sel < 0) g.sel = i
  else if (g.sel === i) g.sel = -1
  else {
    let s = g.seats
    g.moves.push(s.slice())
    ;[s[g.sel], s[i]] = [s[i], s[g.sel]]
    g.sel = -1
  }
  train()
}
const targets14 = []
function railHelp() {
  const g = game
  g.used = true
  if (!targets14[g.set]) {
    const list = []
    const perm = (a, i) => {
      if (i === 8) {
        if (railChecks(a, g.set).every(Boolean)) list.push(a.slice())
        return
      }
      for (let j = i; j < 8; j++) {
        ;[a[i], a[j]] = [a[j], a[i]]
        perm(a, i + 1)
        ;[a[i], a[j]] = [a[j], a[i]]
      }
    }
    perm([0, 1, 2, 3, 4, 5, 6, 7], 0)
    targets14[g.set] = list
  }
  let best = 9,
    pair = null
  for (let goal of targets14[g.set]) {
    let count = 0,
      temp = g.seats.slice(),
      first = null
    for (let i = 0; i < 7; i++)
      if (temp[i] !== goal[i]) {
        const j = temp.indexOf(goal[i])
        first ??= [i, j]
        count++
        ;[temp[i], temp[j]] = [temp[j], temp[i]]
      }
    if (count < best) {
      best = count
      pair = first
    }
  }
  if (pair) [g.sel, g.tip] = pair
  return train()
}
function later(f, t) {
  let n = epoch
  setTimeout(() => {
    if (n === epoch) f()
  }, t)
}

function movieStart() {
  let deck = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]
  for (let i = 11; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  game = { deck, open: [], pairs: [], turns: 0, busy: false, show: false }
  memory('Открой два одинаковых кадра. Они попадут в фильм')
}

function memory(msg) {
  let g = game
  let cards = g.deck
    .map((n, i) => {
      let paired = g.pairs.includes(n),
        up = paired || g.open.includes(i) || g.show
      let name = up
        ? ['Елка', 'Оливье', 'Телевизор', 'Чемодан', 'Телефон', 'Мандарины'][n]
        : 'Кадр ' + (i + 1)
      return (
        '<button class="' +
        (up ? 'front ' : '') +
        (paired ? 'paired' : '') +
        '" data-cmd="flip' +
        i +
        '" aria-label="' +
        name +
        '" ' +
        (g.busy || up ? 'disabled' : '') +
        '>' +
        (up
          ? room(n, true, false, false, true)
          : '<span>' + svg(44, 44, star(22, 22, 18, Y) + star(22, 22, 8, R)) + '</span>') +
        (paired ? '<b>✓</b>' : '') +
        '</button>'
      )
    })
    .join('')
  panel(
    cap('Найди 6 пар', g.pairs.length + ' из 6') +
      filmStrip10(g) +
      cue(msg) +
      '<div class="memory">' +
      cards +
      '</div><div class="control">' +
      (g.busy ? '' : ctl('Подсмотреть на 3 сек', 'peek', 'tip')) +
      '<b>Ходов – ' +
      g.turns +
      '</b></div><div class="fine">После игры – инфографика о кино и премьера</div>',
  )
}
function flip(i) {
  let g = game
  if (g.busy || g.pairs.includes(g.deck[i]) || g.open.includes(i)) return
  g.open.push(i)
  if (g.open.length === 1) return memory('Найди точно такую же карточку')
  g.turns++
  let [a, b] = g.open
  if (g.deck[a] === g.deck[b]) {
    g.pairs.push(g.deck[a])
    g.open = []
    if (g.pairs.length === 6) {
      g.busy = true
      memory('Все шесть кадров в пленке!')
      return finish13(6)
    }
    return memory('В пленке еще одна сцена! Найди следующую пару')
  }
  g.busy = true
  memory('Кадры разные. Запомни, где они лежат')
  later(() => {
    g.busy = false
    g.open = []
    memory('Попробуй другую пару')
  }, 1050)
}
function peek() {
  let g = game
  if (g.busy) return
  g.used = true
  g.busy = g.show = true
  memory('Запоминай, где лежат одинаковые кадры')
  later(() => {
    g.show = g.busy = false
    memory('Продолжай искать одинаковые кадры')
  }, 3000)
}
function filmShow(n = 0) {
  stopAll()
  if (current !== 6 || !unlocked(6)) return
  mode = 'film'
  let finished = state.cats.includes(6)
  game.frame13 = n
  const sub = [
    'Лена снимала елку для фильма о соседях. В кадр попал хвост, и звезда пропала',
    'Зоя приняла звезду за пряник. Пока из-под скатерти не показались усы',
    'Костя заметил, как Мандарин смотрит на звезду на башне. И все время задирает голову',
    'Зоя и Костя уже на вокзале, когда Лена замечает в записи золотую ленту на чемодане',
    'Пока родные проверяли чемоданы, Лена заметила под столиком Мандарина. Со звездой в зубах',
    'Костя вернулся с мандаринами. Один укатился на лестницу. На снегу остались следы лап',
    finished ? 'Теперь звезду видно со всего двора!' : 'Мандарин ждет на крыше',
  ]
  if (n === 6 && !finished) return openRoof()
  display(
    '<div class="movie13"><div class="kicker">КИНО ВО ДВОРЕ  /  ' +
      (n + 1) +
      ' ИЗ 7</div>' +
      scene14(n) +
      '<h2>' +
      sub[n] +
      '</h2>' +
      progress7(Array.from({ length: n + 1 }, (_, i) => i)) +
      '</div>' +
      actions(
        n === 6
          ? ctl('К салюту', 'fire')
          : ctl(n === 5 && !finished ? 'На крышу' : 'Дальше →', 'movie' + (n + 1)),
        n < 5 ? ctl('Пропустить', 'movie6', 'alt') : '',
      ) +
      (n < 6 && !paused ? ctl(game.filmPaused ? 'Продолжить показ' : 'Пауза', 'freeze' + n, 'mini') : ''),
  )
  if (n < 6 && !paused && !game.filmPaused) later(() => filmShow(n + 1), 4700)
}
function post(j) {
  if (j < 3)
    return (
      '<img data-cmd="zoom" role="button" tabindex="0" aria-expanded="false" class="graphic" src="' +
      cards[j] +
      '" alt="' +
      [
        'Рост спроса в ноябре 2026 года к ноябрю 2025-го. Оформление новогодней елки в 6,4 раза, упаковка подарков в 4,9, услуги повара в 1,8, уборка в 1,4',
        'На стол для четверых понадобится 11,6 тыс. рублей',
        'Начальные суммы объявленных закупок на 1 декабря 2026 года в млн рублей. Санкт-Петербург 1047, Москва 397, Красноярск 315, Нижний Новгород 111, Барнаул 84',
      ][j] +
      '">'
    )

  return (
    '<img class="graphic sheet9" src="' +
    sheetData(j) +
    '" alt="' +
    sheetAlt(j) +
    '" data-cmd="zoom" role="button" tabindex="0" aria-expanded="false">'
  )
}
function article12(j) {
  return post(j)
}
function attribution12(j) {
  let [name, url] = j < 3 ? [quiz[j].source, quiz[j].url] : draft[j - 3].slice(3, 5)
  return (
    '<div class="source12"><span>' +
    (canSave13 ? '✓ В альбоме · ' : 'Сохранение недоступно · ') +
    '' +
    visibleCards() +
    '/7</span><a class="source" aria-label="Источник – ' +
    name +
    '" href="' +
    url +
    '" target="_blank" rel="noreferrer">Источник ↗</a></div>'
  )
}
const draft = [
  [
    'На праздники поездом',
    '7,3 млн',
    'пассажиров планируют перевезти РЖД в поездах дальнего следования с 25 декабря 2026 года по 10 января 2027 года',
    'РЖД / ТАСС / РЖД-Партнер',
    'https://www.rzd-partner.ru/news/rzhd-planiruyut-perevezti-7-3-mln-passazhirov-v-dalnem-sledovanii-v-novogodnie-prazdniki/',
    'План перевозок на 0,8% выше, чем за тот же период год назад',
  ],
  [
    'Новогодняя связь',
    '+119%',
    'рост голосовой активности в Назрани',
    'Билайн',
    'https://beelinenow.ru/articles/pozvoni-mne-pozvoni-itogi-v-novyy-god-2026/',
    'Показано изменение голосовой активности, опубликованное оператором для шести городов. Количество звонков по городам в исследовании не раскрыто',
  ],
  [
    'Мандариновый декабрь',
    '≈ 36%',
    'годового потребления мандаринов в России может прийтись на декабрь 2026 года',
    'Россельхозбанк / ПРАЙМ',
    'https://1prime.ru/20261217/potreblenie-876090549.html',
    'Расчет по прогнозу Россельхозбанка – около 400 тыс. тонн из 1,1 млн тонн за год',
  ],
  [
    'Каникулы в кино',
    '10,3 млрд ₽',
    'собрали российские кинотеатры за 1–11 января 2026 года',
    'ЕАИС / Ассоциация владельцев кинотеатров',
    'https://cinemaplex.ru/wp-content/uploads/2026/12/brifing-avk.pdf#page=12',
    'Для всех лет взяты одинаковые даты – с 1 по 11 января включительно. Суммы округлены до десятых долей миллиарда',
  ],
]

function facts() {
  if (!unlocked(current)) return
  stopAll()
  mode = 'facts'
  if (current === 6 && !state.premiere) {
    state.premiere = true
    remember()
  }
  let j = current,
    has = state.cats.includes(j)
  if (j === 1) shelfIndex = state.runs?.[1]?.dish ?? 0

  if (j === 3) nextTrain = ((state.runs?.[3]?.set || 0) + 1) % 3
  let primary = ctl(j === 6 ? 'К салюту' : 'К дому', 'home')
  let save =
    j < 3
      ? '<a download="NSD-' + (25 + j) + '.png" href="' + cards[j] + '">Сохранить PNG ↓</a>'
      : ctl('Сохранить эскиз ↓', 'cardpng', 'alt')
  let bonus =
    j === 1
      ? ctl(dishes11[(shelfIndex + 1) % 3].button, 'again', 'mini')
      : j === 3
        ? ctl('Другой вагон', 'again', 'mini')
        : ''
  let foot =
    j === 6
      ? ctl('Мои итоги', 'summary', 'mini')
      : !launch.free && j < day
        ? ctl('К окну ' + (25 + day) + ' декабря', 'today', 'mini')
        : ''
  display(
    result11(j) +
      article12(j) +
      attribution12(j) +
      (j === 1 ? priceResult() : '') +
      actions(primary, save) +
      '<div class="extras11 asks13">' +
      ([0, 5].includes(j) ? ctl('Загадать другу ↓', 'friendcard13', 'mini') : '') +
      (bonus ||
        ctl(
          j === 4
            ? 'Другой маршрут'
            : j === 5
              ? 'Пересыпать еще раз'
              : j === 0
                ? 'Попробовать еще раз'
                : 'Еще одна партия',
          'replay',
          'mini',
        )) +
      (j === 6 ? ctl(has ? 'Смотреть фильм' : 'Смотреть премьеру', 'movie0', 'mini') : '') +
      '</div>' +
      revealExtra(j) +
      foot +
      channelLink(),
  )
}
function album() {
  stopAll()
  mode = 'album'
  current = day
  let n = photos().length
  display(
    '<h2>Альбом дома</h2><p>Карточки открываются после игры. Снимки Мандарина – когда заметишь его в окне</p><div class="albumHead"><span>Дата</span><span>Карточки · ' +
      visibleCards() +
      '/7</span><span>Истории · ' +
      n +
      '/7</span></div><div class="album">' +
      times(
        7,
        (j) =>
          '<div><b>' +
          (j + 25) +
          ' дек</b>' +
          (j > day
            ? '<small>Откроется ' + (25 + j) + ' декабря</small>'
            : ctl(
                unlocked(j) ? '✓ Карточка' : suspended[j] ? 'Продолжить' : 'К игре →',
                'next' + j,
                unlocked(j) ? 'collected' : 'play',
              ) +
              (unlocked(j)
                ? state.cats.includes(j)
                  ? ctl('✓ История', 'chapter' + j, 'collected')
                  : j === 6
                    ? ctl('К премьере', 'hunt6', 'play')
                    : ctl('Кот в окне', 'look13_' + j, 'play')
                : '<small>После игры</small>')) +
          '</div>',
      ) +
      '</div>' +
      (n > 1
        ? actions(ctl(n === 7 ? 'Прочитать всю историю' : 'Читать по порядку', 'chapter' + photos()[0]))
        : '') +
      actions(ctl('К дому', 'close'), ctl('Мои итоги', 'summary', 'alt')) +
      ctl('Как играть?', 'howhome', 'mini'),
  )
}

function savePic(personal) {
  let cv = document.createElement('canvas')
  cv.width = 1080
  cv.height = 1350
  let c = cv.getContext('2d')
  c.fillStyle = '#a62e2c'
  c.fillRect(0, 0, 1080, 1350)
  c.fillStyle = '#102c4a'
  c.fillRect(29, 29, 1022, 1292)
  function label(txt, y, size, co = '#fff5de', x = 87) {
    c.fillStyle = co
    c.font = 'bold ' + size + 'px "RS NEWS Sans Variable",Arial'
    c.fillText(txt, x, y, Math.min(900, 995 - x))
  }
  label('НА САМОМ ДЕЛЕ    /    ' + (personal ? '25–31' : 25 + current) + ' ДЕКАБРЯ 2026', 118, 32, '#ffcc73')
  if (personal) {
    paintSummary11(c)
    if (visibleCards() <= 5) {
      const v = visibleCards(),
        t = document.createElement('div')
      t.innerHTML = storyArt(0, true)
      const pic = t.querySelector('svg'),
        im = new Image()
      pic.setAttribute('width', '920')
      pic.setAttribute('height', '400')
      im.onload = () => {
        let maxW = Math.min(910, ((1200 - 305 - v * 153) * 340) / 148)
        c.drawImage(im, (1080 - maxW) / 2, 1180 - (maxW * 148) / 340, maxW, (maxW * 148) / 340)
        saveCanvas(cv, true)
      }
      im.onerror = () => saveCanvas(cv, true)
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(pic.outerHTML)
      return
    }
  } else {
    let which = current,
      im = new Image()
    im.onload = () => {
      c.drawImage(im, 0, 0, 1080, 1350)
      saveCanvas(cv, false, which)
    }
    im.onerror = () => {
      let a = document.createElement('a')
      a.href = im.src
      a.download = 'NSD-' + (25 + which) + '.svg'
      a.click()
    }
    im.src = sheetData(which)
    return
  }
  saveCanvas(cv, true)
}
function saveCanvas(cv, personal, which = current) {
  let a = document.createElement('a')
  a.download = personal ? 'NSD-My-December.png' : 'Draft-' + (25 + which) + '.png'
  a.href = cv.toDataURL('image/png')
  a.click()
}
box.addEventListener('click', (e) => {
  let t = e.target.closest('[data-cmd],[data-act]')
  if (!t || t.disabled) return
  let a = t.dataset.cmd || t.dataset.act,
    g = game,
    n = Number(a.match(/\d+$/)?.[0] || 0)
  if (completion13 && a !== 'close') return
  if (a === 'pet' && mode === 'game') return pingPet(t)
  if (current === 2 && mode === 'game' && a.startsWith('city_')) return cityAction(a)
  if (a.startsWith('price_') && current === 1 && mode === 'game' && g.checkout && quiz[1].a[n]) {
    g.price = n
    return win()
  }
  if (a === 'hintRank') {
    g.used = true
    g.tip = rankTip14(g.steps)
    return lift()
  }
  if (a === 'resetRank') return startRank14(true)

  if (a.startsWith('dial') && performance.now() >= (g.block || 0)) return movePhone(n)
  if (a === 'cordHelp') return cordHelp()
  if (a === 'cordUndo' && g.path.length > 1) {
    g.path.pop()
    g.hint = -1
    return phoneBoard()
  }
  if (a === 'cordReset') return startCords(true)
  if (a === 'minusFruit' || a === 'plusFruit') {
    g.change(g.amount + (a === 'minusFruit' ? -1 : 1))
    storeGame13()
    return
  }
  if (a === 'confirmFruit' && mode === 'game' && current === 5) {
    if (!g.touched && !g.amount) {
      if (!$('#zero13')) {
        let q = $('.game6 .cue')
        q.id = 'zero13'
        q.textContent = 'Ваза пуста. Оставить декабрю 0%?'
        t.textContent = 'Оставить 0% и сравнить'
      } else return win()
      return
    }
    return win()
  }
  if (a === 'postcard13') return sendCard13()
  if (a === 'friendcard13') return friendCard13()

  if (a.startsWith('look13_')) return goHome(n)
  if (a === 'close') return leaveScreen()
  if (completion13) return
  if (a === 'today') {
    goHome(day, true)
    return
  }
  if (a.startsWith('chapter')) return showCat(n, false, true)
  if (a === 'enter') return closeBox()
  if (a === 'intro') return welcome()
  if (a === 'album') return album()
  if (a === 'home') return goHome(current)
  if (a === 'hunt6') return openRoof()
  if (a === 'replay') {
    if (current === 1 && state.runs?.[1]) {
      shelfIndex = (state.runs[1].dish + 2) % 3
      return begin(true)
    }
    if (current === 3 && state.runs?.[3]) {
      nextTrain = state.runs[3].set
      return begin(true)
    }
    return openDay(current, true)
  }
  if (a === 'start' || a === 'again') return begin(a === 'again')
  if (a === 'goNow') return openDay(focusDay)
  if (a.startsWith('next')) return openDay(n)
  if (a === 'railhelp') return railHelp()
  if (a === 'trainReset') return trainStart()
  if (a === 'unSeat' && g.moves.length) {
    g.seats = g.moves.pop()
    g.sel = g.tip = -1
    return train()
  }

  if (a === 'howhome') return helpHome()
  if (a === 'demoPost' && launch.preview) return postPreview13()
  if (a === 'read' && mode !== 'game') return facts()
  if (a === 'zoom') {
    t.classList.toggle('zoom')
    box.scrollLeft = 0
    t.setAttribute('aria-expanded', String(t.classList.contains('zoom')))
    return
  }
  if (a === 'summary') return summary()
  if (a === 'fire') return finalSalute()
  if (a === 'cardpng' || a === 'mypng') if (a === 'mypng' || unlocked(current)) return savePic(a === 'mypng')

  if (a.startsWith('pick')) {
    if (performance.now() < g.suppress) return
    if (n === 4) return fridge('Банка примерзла к полке. Двигай другие продукты')
    g.pick = n
    g.tip = -1
    return fridge()
  }
  if (a.startsWith('dir')) return moveShelf(n)
  if (a === 'unSlide' && g.moves.length) {
    g.s = g.moves.pop()
    g.tip = g.pick = -1
    return fridge()
  }
  if (a === 'coldhint') return coldHint()
  if (a === 'shelfReset') {
    shelfIndex = (g.dish + 2) % 3
    return fridgeStart(true)
  }

  if (a.startsWith('seat')) return seat(n)

  if (a.startsWith('flip')) return flip(n)
  if (a.startsWith('freeze')) {
    game.filmPaused = !game.filmPaused
    return filmShow(n)
  }
  if (a.startsWith('movie')) {
    if (!n) game.filmPaused = false
    return filmShow(n)
  }
  if (a === 'peek') return peek()
  if (launch.preview && a === 'fresh')
    return display(
      '<h2>Сбросить демо?</h2><p>На этом устройстве удалятся карточки, истории и рекорды демо. Мандарин выберет новые тайники</p>' +
        actions(ctl('Сбросить', 'fresh2'), ctl('Отмена', 'howhome', 'alt')),
    )
  if (launch.preview && a === 'fresh2') {
    firstVisit13 = true
    let oldPath = route.join(',')
    state = { seen: {}, cats: [], guess: {}, rec: {}, played: {} }
    petN = 0
    friend.innerHTML = petArt()
    nextTrain = shelfIndex = 0
    for (let k in suspended) delete suspended[k]
    chooseSpots(oldPath)
    remember()
    closeBox()
    switchDay(0, true)
    welcome()
    return
  }
})
function leaveScreen() {
  if (mode === 'complete') {
    completion13 = false
    return goHome(current)
  }
  if (['facts', 'story', 'result', 'film', 'brief', 'game', 'miss'].includes(mode))
    return goHome(current, true)
  closeBox()
}
modal.addEventListener('click', (e) => {
  if (e.target === modal && mode !== 'game' && mode !== 'intro') leaveScreen()
})
document.addEventListener('keydown', (e) => {
  if (!modal.hidden) {
    if (e.key === 'Escape') return leaveScreen()
    if (e.key === 'Tab') {
      let btns = [...box.querySelectorAll('button,a,input,summary')].filter((b) => b.offsetParent)
      if (document.activeElement === btns.at(-1) && !e.shiftKey) {
        e.preventDefault()
        btns[0].focus()
      } else if (document.activeElement === btns[0] && e.shiftKey) {
        e.preventDefault()
        btns.at(-1).focus()
      }
    }
  } else if (e.key === 'Escape' && hunt >= 0) $('#cats').onclick()
  else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft')
    selectDate(Math.max(0, Math.min(6, focusDay + (e.key === 'ArrowRight' ? 1 : -1))))
})

$('#week').onclick = album
$('#finale').onclick = () => {
  seek('top')
  salute()
}
$('#help').onclick = helpHome
let firstVisit13 = !state.welcomed,
  completion13 = false
const dock13 = $('#dock'),
  mystery13 = [
    'Лена сдает выпуск',
    'У Зои на кухне',
    'Костя снимает огни',
    'Успеть на поезд',
    'Лена ищет звезду',
    'Костя вернулся',
    'Премьера во дворе',
  ]
const play13 = [
  'Восстановить рейтинг',
  'Открыть холодильник',
  'Зажечь огни',
  'Рассадить пассажиров',
  'Соединить города',
  'Разложить мандарины',
  'Собрать фильм',
]
const tease13 = [
  'Завтра на кухне у Зои спасаем оливье',
  'Завтра зажжем гирлянду с Костей',
  'Завтра Зоя и Костя едут к родным',
  'На чемодане блестит лента. Звезда уехала?',
  'Звезда дома! Завтра Костя привезет мандарины',
  'Завтра во дворе покажут фильм',
  '',
]
const clues13 = [
  'За цветком хвост',
  'За банками хвост',
  'Под торшером усы',
  'Кто шевелит стопку книг?',
  'Под часами кто-то мурлычет',
  'У снеговика хвост',
  'За красной кружкой два уха',
]
const posts13 = [
  [
    'Кто возглавил рейтинг?',
    'Лена снимала фильм о соседях, когда Мандарин стащил звезду и прошелся по клавиатуре. В рейтинге услуг перепутались строки. Остались три подсказки.',
    'Восстановить рейтинг',
  ],
  [
    'Куда поставить оливье?',
    'Зоя готовит угощение на премьеру. Освободи полку для оливье и загляни в чек за новогодний стол на четверых.',
    'Открыть холодильник',
  ],
  [
    'Зажги город',
    'Костя снимает огни для фильма о соседях. Выбери три города и посмотри, как гирлянды превратятся в рейтинг закупок.',
    'Зажечь огни',
  ],
  [
    'Восемь пассажиров, два купе',
    'Зоя и ее внук Костя едут к родным. У пассажиров пять просьб. Можно ли выполнить их все?',
    'Рассадить пассажиров',
  ],
  [
    'Звонок из Сочи',
    'Лена ищет звезду и обзванивает родных. Соедини шесть городов без пересечений. Путь подскажут данные Билайна о росте голосовой активности.',
    'Соединить города',
  ],
  [
    'В одной вазе – целый год',
    'Костя вернулся с мандаринами. Представь, что в вазе все мандарины, которые россияне съедят за год. Сколько оставишь декабрю?',
    'Разложить мандарины',
  ],
  [
    'Куда кот унес звезду?',
    'Лена собрала все записи соседей. Осталось смонтировать фильм и посмотреть его во дворе. Можно присоединиться сегодня.',
    'Собрать фильм',
  ],
]
const neighbors14 = [
  ['Лена', 'Мандарин прошелся по клавиатуре и перемешал весь рейтинг услуг!'],
  ['Зоя', 'Куда бы мне убрать оливье, пока кот не заметил?'],
  ['Костя', 'Для фильма нужны огни трех городов. Поможешь выбрать?'],
  ['Зоя', 'Едем к родным. Внук просится на полку надо мной'],
  ['Лена', 'Вдруг звезда уехала с Зоей? Надо обзвонить родных'],
  ['Костя', 'Я дома! Привез мандарины на весь двор'],
  ['Лена', 'Все соседи прислали записи. Поможешь собрать фильм?'],
]
function scene14(n) {
  const [name] = neighbors14[n]
  return (
    '<div class="cut14"><div>' +
    room(n, true, false, false, true) +
    '</div><div>' +
    storyArt(n) +
    '</div></div><span class="cast14">' +
    name +
    ' и Мандарин</span>'
  )
}
function say14(j) {
  const [name, t] = neighbors14[j],
    k = [6, 0, 1, 0, 6, 1, 6][j]
  return (
    '<div class="author14">' + tinyFace13(k) + '<span><strong>' + name + '</strong> ' + t + '</span></div>'
  )
}
function peek13(j) {
  let s = [
    times(15, (k) => dot(47 + (k % 5) * 13, 95 + Math.floor(k / 5) * 7, 7, [G, '#df7c42', F][k % 3])) +
      path('M34 106H118L102 137H49Z', '#d15234') +
      rec(31, 104, 90, 7, F, 3),
    garland(16, 19),
    rec(55, 102, 56, 37, '#a85c31', 6) + ln('M74 102V96H94V102', Y, 3) + rec(69, 102, 5, 37, Y),
    ln('M55 114Q80 85 109 114', Y, 9) + rec(60, 115, 44, 20, R, 6),
    dot(76, 127, 11, '#ff9a28') + dot(93, 128, 12, '#fab035') + dot(84, 110, 11, '#f29128'),
    rec(26, 45, 98, 62, '#fff1cd', 4) + path('M66 55L66 95L95 75Z', '#394463'),
  ][j]
  return '<span class="peek13" aria-hidden="true">' + svg(150, 150, s) + '</span>'
}
function renderDock13() {
  const f = focusDay,
    seen = unlocked(f),
    kitty = hiddenChapter() >= 0,
    opening = firstVisit13 && !seen,
    top = hunt === 6
  dock13.hidden = top
  $('#go').hidden = !top
  $('#premiere').hidden = true
  document.body.classList.toggle('roof13', top)
  document.body.classList.toggle('ended13', catFinal())
  $('#friend').hidden = top || kitty || catFinal() || !modal.hidden
  if (top) return
  let headline = opening
    ? 'Куда кот унес звезду?'
    : seen
      ? kitty
        ? clues13[route[f]]
        : f === 6
          ? catFinal()
            ? 'Звезду видно со всего двора!'
            : 'Мандарин ждет на премьере'
          : changed[f]
      : mystery13[f]
  let subtitle = opening
    ? 'Лена снимает фильм о соседях, а Мандарин утащил звезду. В каждом окне своя игра и инфографика'
    : seen
      ? !launch.free && f < day
        ? 'Последнее открытое окно — ' + (25 + day) + ' декабря'
        : f === 6
          ? catFinal()
            ? 'С Новым годом!'
            : 'Осталось узнать, куда пропала звезда'
          : launch.free
            ? kitty
              ? 'Ищи кота в окнах без дат'
              : 'Карточка и история Мандарина в альбоме'
            : tease13[f]
      : suspended[f]
        ? 'Игра сохранена на этом устройстве'
        : 'Новая игра и инфографика • ' + (f + 25) + ' декабря'
  if (!seen && !opening && !suspended[f]) subtitle = neighbors14[f][1]
  if (seen && kitty)
    headline = [
      'Мандарин в цветах?',
      'Кто шуршит за банками?',
      'Под торшером два уха!',
      'Мандарин за книгами?',
      'Кто мурлычет под часами?',
      'У снеговика чей-то хвост!',
      'Кто там за красной кружкой?',
    ][route[f]]
  if (seen && kitty && f === 0)
    headline =
      [
        'Хвост за цветком!',
        'Хвост за банками!',
        'Под торшером усы!',
        'Хвост за книгами!',
        'Под часами два уха!',
        'За снеговиком два уха!',
        'Усы за красной кружкой!',
      ][route[f]] + ' Погладь кота'
  if (!canSave13) subtitle = 'Прогресс доступен, пока открыта игра'
  let action = !seen
    ? suspended[f]
      ? 'Продолжить игру'
      : opening
        ? 'Играть · ' + (25 + f) + ' декабря'
        : play13[f]
    : f === 6
      ? catFinal()
        ? 'Открытка дома'
        : 'Смотреть премьеру'
      : !launch.free && f < day
        ? 'К окну ' + (day + 25) + ' декабря'
        : 'Инфографика дня'
  dock13.className = (opening ? 'first13 ' : '') + ($('#friend').hidden ? '' : 'kitty13 ')
  dock13.innerHTML =
    '<div class="dockCopy"><strong>' +
    headline +
    '</strong><small>' +
    subtitle +
    '</small></div><button type="button" id="launch13">' +
    action +
    ' <i>' +
    sketchArrow() +
    '</i></button>'
  $('#launch13').onclick = () => {
    if (seen && f === 6) return catFinal() ? celebration13() : openRoof()
    if (seen && !launch.free && f < day) return goHome(day, true)
    openDay(f)
  }
  if (catFinal()) {
    const filmButton = document.createElement('button')
    filmButton.id = 'filmReplay'
    filmButton.textContent = 'Смотреть фильм'
    filmButton.onclick = () => {
      current = 6
      game = {}
      filmShow()
    }
    dock13.appendChild(filmButton)
  }
}
function postPreview13() {
  stopAll()
  mode = 'post'
  current = focusDay
  let j = focusDay,
    [h, b, a] = posts13[j],
    art =
      j === 0
        ? storyArt(0, true)
        : j === 3
          ? storyArt(3)
          : j === 5
            ? '<div class="postBowl">' + fillBowls({ drawn: 0, flying: [], tip: 0 }) + '</div>'
            : j === 6
              ? lastFrame10()
              : storyArt(j)
  display(
    '<div class="post13"><div class="postHead"><span>СЕМЬ ЭТАЖЕЙ<br>' +
      (j + 25) +
      ' ДЕКАБРЯ</span>' +
      $('header>svg').outerHTML +
      '</div>' +
      art +
      '<strong>' +
      h +
      '</strong></div><p>' +
      b +
      '</p>' +
      actions(ctl(unlocked(j) ? 'Инфографика дня' : suspended[j] ? 'Продолжить игру' : a, 'goNow')) +
      '<div class="fine">Пример поста в канале</div>',
  )
}
if (launch.preview) $('#postLink').onclick = postPreview13
function beginVisit13() {
  firstVisit13 = false
  state.welcomed = true
  point = false
  remember()
}
function storeGame13() {
  if (mode !== 'game' || completion13) return
  let p = (state.drafts ??= {})
  if (!unlocked(current)) {
    p[current] = current === 5 ? { amount: game.amount, touched: game.touched } : game
    remember()
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    storeGame13()
    if (mode === 'film') {
      stopAll()
      game.filmPaused = true
      filmShow(game.frame13 || 0)
    }
  }
})
window.addEventListener('pagehide', storeGame13)
function finish13(j) {
  if (completion13) return
  completion13 = true

  const words = [
    'Лена отправила выпуск!',
    'Все поместилось!',
    'Гирлянда зажглась!',
    'Все на местах. Поехали!',
    'Лена дозвонилась до родных!',
    '',
    'Фильм собран!',
  ]
  const gamebox = box.querySelector('.game6')
  if (!paused && gamebox) {
    gamebox.inert = true
    gamebox.classList.add('frozen13')
    let cue = gamebox.querySelector('.cue')
    if (cue) cue.textContent = words[j]
  }
  win(paused ? 0 : j === 3 ? 890 : 790)
}
function tinyFace13(id) {
  const hair = ['#efe2ce', '#c67336', '#5c3134', '#734130', '#733b2e', '#2d2935', '#e2a253', '#66382a'][id],
    shirt = [R, '#5388b2', G, '#a65a39', '#914e66', '#314d88', '#3d816e', '#824c55'][id],
    kid = id === 1
  let s =
    dot(20, 21, 19, '#a7c6c8') +
    rec(6, 28, 28, 16, shirt, 9) +
    dot(20, 18, 14, hair) +
    dot(20, 20, 11, '#ffcb98') +
    path('M8 17Q9 2 23 6L30 8L32 18L22 11Q16 17 8 17', hair) +
    dot(16, 20, 1.3, I) +
    dot(24, 20, 1.3, I) +
    ln('M18 25Q20 27 23 25', I, 1.3)
  if (kid) s += rec(6, 9, 28, 6, R, 3) + dot(20, 5, 5, F)
  if (!id)
    s +=
      dot(21, 5, 6, hair) +
      ln('M10 19H30', I, 1) +
      dot(15, 21, 4, '#ffe6c455', 'stroke="#1d2a41"') +
      dot(25, 21, 4, '#ffe6c455', 'stroke="#1d2a41"')
  return svg(40, 40, s, 'xMidYMid meet')
}
function partyArt13() {
  let s =
    rec(0, 0, 360, 410, '#0e2345') +
    times(110, (i) => dot((i * 71.2) % 360, (i * 149) % 412, 0.7 + (i % 3) * 0.4, '#ffefd499'))
  for (let i = 0; i < 7; i++) {
    let y = 91 + i * 38
    s += rec(111, y, 138, 38, i % 2 ? '#687395' : '#7888a4') + rec(111, y + 36, 138, 2, '#37415e')
    for (let k = 0; k < 2; k++) {
      let x = 124 + k * 71
      s +=
        rec(x, y + 4, 42, 31, '#243552') +
        rec(x + 3, y + 6, 36, 26, k === i % 2 ? '#ffce78' : '#f19c5e') +
        rec(x + 19, y + 5, 3, 28, '#455170') +
        rec(x - 2, y + 33, 46, 3, F)
    }
  }
  s +=
    rec(103, 86, 154, 7, '#ffeec6') +
    rec(111, 357, 138, 28, '#46536e') +
    rec(161, 359, 38, 26, '#ffcd86') +
    path('M0 382Q60 362 146 385Q280 365 360 381V410H0Z', '#dbeafa')
  for (let i = 0; i < 7; i++) {
    let w = 21 + i * 10,
      y = 90 + i * 37
    s += ln(
      'M180 66L' + (180 - w) + ' ' + (y + 23) + 'Q180 ' + (y + 39) + ' ' + (180 + w) + ' ' + (y + 23) + 'Z',
      '#ffe696',
      1.7,
    )
    s += times(9, (k) =>
      dot(180 - w + (w * k) / 4, y + 23 + 8 * Math.sin((Math.PI * k) / 8), 2.6, k % 2 ? '#fd7673' : F),
    )
  }
  s +=
    cat(146, 88, 0.8) +
    anim('glow', dot(180, 57, 29, '#ffd37139') + star(180, 57, 25, Y) + star(180, 57, 12, F))
  for (let i = 0; i < 4; i++) {
    let x = [60, 285, 52, 304][i],
      y = [76, 130, 233, 44][i],
      r = [39, 41, 29, 21][i]
    s +=
      '<g class="bang13 fire' +
      i +
      '">' +
      times(16, (n) => {
        let a = (Math.PI * n) / 8
        return (
          ln(
            'M' +
              (x + r * 0.32 * Math.sin(a)) +
              ' ' +
              (y + r * 0.32 * Math.cos(a)) +
              'L' +
              (x + r * Math.sin(a)) +
              ' ' +
              (y + r * Math.cos(a)),
            [Y, '#8affe4', '#ff7a73', '#ffc3f6'][i],
            2,
          ) + dot(x + r * 1.12 * Math.sin(a), y + r * 1.12 * Math.cos(a), 1.6, F)
        )
      }) +
      '</g>'
  }
  return s
}
function celebration13() {
  stopAll()
  mode = 'party'
  current = 6
  display(
    '<div class="party13"><h2>С Новым годом!</h2><p>Мандарин зажег звезду для всего двора</p>' +
      svg(360, 410, partyArt13(), 'xMidYMid meet') +
      '</div>' +
      actions(ctl('Сохранить открытку', 'postcard13'), ctl('К салюту', 'fire', 'alt')) +
      ctl('Мои итоги', 'summary', 'mini') +
      channelLink(),
  )
}
function sendCard13() {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350
  let ctx = canvas.getContext('2d'),
    art = new Image()
  art.onload = () => {
    ctx.fillStyle = '#a62e2c'
    ctx.fillRect(0, 0, 1080, 1350)
    ctx.drawImage(art, 23, 117, 1034, 1177)
    ctx.font = 'bold 62px "RS NEWS Sans Variable",Arial'
    ctx.fillStyle = '#fff5de'
    ctx.fillText('С Новым годом!', 49, 82)
    ctx.font = 'bold 30px "RS NEWS Sans Variable",Arial'
    ctx.fillText('НА САМОМ ДЕЛЕ', 765, 75, 272)
    ctx.font = 'bold 22px "RS NEWS Sans Variable",Arial'
    ctx.fillText('СЕМЬ ЭТАЖЕЙ ДО НОВОГО ГОДА     /     31 ДЕКАБРЯ', 36, 1330)
    ctx.fillText('t.me/infact_russia', 840, 1330, 200)
    let a = document.createElement('a')
    a.download = 'NSD-2027.png'
    a.href = canvas.toDataURL('image/png')
    a.click()
  }
  art.src =
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="410" viewBox="0 0 360 410">' +
        partyArt13() +
        '</svg>',
    )
}
function friendCard13() {
  let j = current,
    r = state.runs?.[j]
  if (!r || ![0, 5].includes(j)) return
  let art = j ? fillBowls({ drawn: r.q / 2, tip: 0, flying: [] }) : storyArt(0, true)
  let el = document.createElement('div')
  el.innerHTML = art
  let im = new Image(),
    cv = document.createElement('canvas')
  cv.width = 1080
  cv.height = 1350
  im.onload = () => {
    let c = cv.getContext('2d')
    c.fillStyle = '#aa302c'
    c.fillRect(0, 0, 1080, 1350)
    c.fillStyle = '#fff7e6'
    c.fillRect(32, 140, 1016, 1178)
    const say = (s, y, n, color = '#17334f', x = 72, max = 942) => {
      c.fillStyle = color
      c.font = 'bold ' + n + 'px "RS NEWS Sans Variable",Arial'
      c.fillText(s, x, y, max)
    }
    say('НА САМОМ ДЕЛЕ', 93, 46, '#fff7e6', 38)
    say(25 + j + ' ДЕКАБРЯ', 93, 40, '#fff7e6', 744, 300)
    let h = j ? 654 : 410
    c.drawImage(im, 70, 180, 940, h)
    if (j) {
      say('На декабрь оставляю ' + r.q + '%', 941, 57)
      say('А сколько мандаринов из годового', 1034, 46)
      say('запаса переложишь ты?', 1093, 46)
    } else {
      say('На какую услугу в ноябре', 708, 56)
      say('сильнее всего вырос спрос?', 779, 56)
      say('Повар, оформление елки, уборка', 890, 47)
      say('или упаковка подарков?', 951, 47)
      say('Мой результат – ' + moves11(r.n), 1065, 49, '#9c3029')
      say('Ноябрь 2026 года к ноябрю 2025-го', 1131, 34)
    }
    say('Игра дня   /   t.me/infact_russia', 1252, 46, '#a52c2a')
    let a = document.createElement('a')
    a.href = cv.toDataURL()
    a.download = 'NSD-' + (25 + j) + '-challenge.png'
    a.click()
  }
  let e = el.querySelector('svg')
  e.setAttribute('width', '940')
  e.setAttribute('height', j ? '654' : '410')
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(e.outerHTML)
}
box.addEventListener('keydown', (e) => {
  if (e.target.matches('img[data-cmd="zoom"]') && [' ', 'Enter'].includes(e.key)) {
    e.preventDefault()
    e.target.click()
  }
})
const snow = $('#snow').getContext('2d'),
  skyfx = $('#burst').getContext('2d')
let W = 0,
  H = 0,
  flakes = [],
  sparks = [],
  last = 0,
  nextAuto = 0,
  queue = [],
  raf = 0
function fitFx() {
  W = sc.clientWidth
  H = sc.clientHeight
  let dpr = Math.min(devicePixelRatio || 1, 2)
  for (let cx of [snow, skyfx]) {
    cx.canvas.width = W * dpr
    cx.canvas.height = H * dpr
    cx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  flakes = Array.from({ length: Math.floor((W * H) / 1900) + 40 }, () => {
    let z = Math.random() ** 2
    return { x: Math.random() * W, y: Math.random() * H, z, r: 0.55 + z * 1.9, phase: Math.random() * 6.28 }
  })
  sparks = []
  queue = []
  paintSnow(0, 0)
}
function paintSnow(t, dt) {
  snow.clearRect(0, 0, W, H)
  snow.fillStyle = '#fffef6'
  for (let f of flakes) {
    f.x += (6 + 10 * Math.sin(f.phase + t * 0.8) + 6 * f.z) * dt
    f.y += (24 + f.z * 57) * dt
    if (f.y > H + 3) {
      f.y = -3
      f.x = Math.random() * W
    }
    if (f.x > W + 4) f.x = -3
    if (f.x < -4) f.x = W + 3
    snow.globalAlpha = 0.46 + f.z * 0.5
    snow.beginPath()
    snow.arc(f.x, ((f.y + 4 + snowShift * (0.07 + 0.48 * f.z)) % (H + 8)) - 4, f.r, 0, Math.PI * 2)
    snow.fill()
  }
  snow.globalAlpha = 1
}
function explode(x, y, color) {
  let r = Math.min(110, Math.max(58, W * 0.116))
  for (let i = 0; i < 86; i++) {
    let phi = (i / 86) * Math.PI * 2,
      v = (i % 3 === 0 ? 0.58 : 1) * r * (0.86 + Math.random() * 0.24) * 2.2
    sparks.push({
      x,
      y,
      vx: Math.cos(phi) * v,
      vy: Math.sin(phi) * v,
      age: 0,
      l: 1.12 + Math.random() * 0.62,
      color: i % 4 ? color : '#fff5ca',
    })
  }
}
function salute() {
  if (!catFinal()) return
  let t = performance.now() / 1000
  queue = [
    [t, 0.28, 0.166, '#ffc05a'],
    [t + 0.45, 0.74, 0.18, '#ffc5b3'],
    [t + 0.85, 0.5, 0.09, '#a8edff'],
  ]
  nextAuto = t + 2.1
  if (paused) {
    skyfx.clearRect(0, 0, W, H)
    for (let [t, x, y, c] of queue) {
      for (let i = 0; i < 24; i++) {
        let a = (i * Math.PI) / 12,
          r = Math.min(80, W * 0.14)
        skyfx.strokeStyle = c
        skyfx.lineWidth = 1.8
        skyfx.beginPath()
        skyfx.moveTo(W * x + Math.cos(a) * r * 0.28, H * y + Math.sin(a) * r * 0.28)
        skyfx.lineTo(W * x + Math.cos(a) * r, H * y + Math.sin(a) * r)
        skyfx.stroke()
      }
    }
  }
}
function motion(t) {
  raf = requestAnimationFrame(motion)
  let now = t / 1000,
    delta = now - last
  if (delta < 0.026 || paused || !modal.hidden || document.hidden) return
  last = now
  let dt = Math.min(0.05, delta)
  paintSnow(now, dt)
  if (!catFinal()) return
  skyfx.clearRect(0, 0, W, H)
  if ((hunt >= 0 && hunt < 6) || sc.scrollTop > $('#top').offsetHeight * 0.63) return
  if (now >= nextAuto) {
    nextAuto = now + 0.9 + Math.random() * 1.5
    queue.push([
      now,
      0.13 + Math.random() * 0.74,
      0.1 + Math.random() * 0.13,
      ['#ffb446', '#fc8081', '#82dafe', '#edc1ff'][Math.floor(Math.random() * 4)],
    ])
  }
  while (queue.length && queue[0][0] <= now) {
    let [t, x, y, c] = queue.shift()
    explode(W * x, y * H, c)
  }
  skyfx.globalCompositeOperation = 'lighter'
  skyfx.lineCap = 'round'
  sparks = sparks.filter((z) => {
    z.age += dt
    if (z.age > z.l) return false
    z.vy += 112 * dt
    z.vx *= Math.exp(-2.35 * dt)
    z.vy *= Math.exp(-2.35 * dt)
    z.x += z.vx * dt
    z.y += z.vy * dt
    skyfx.strokeStyle = z.color
    skyfx.globalAlpha = Math.max(0.02, 1 - z.age / z.l)
    skyfx.beginPath()
    skyfx.moveTo(z.x, z.y)
    skyfx.lineTo(z.x - z.vx * 0.063, z.y - z.vy * 0.063)
    skyfx.lineWidth = 2.2 - z.age * 0.7
    skyfx.stroke()
    return true
  })
}
function togglePause() {
  parallax()
  document.body.classList.toggle('pause', paused)
  $('#audio').innerHTML = svg(
    20,
    20,
    paused ? path('M5 3L17 10L5 17Z', F) : rec(4, 3, 4, 14, F, 1) + rec(12, 3, 4, 14, F, 1),
  )
  $('#audio').setAttribute('aria-label', paused ? 'Включить движение' : 'Остановить движение')
  if (day === 6) salute()
}
$('#audio').onclick = () => {
  paused = !paused
  togglePause()
  toast(paused ? 'Движение приостановлено' : 'Снег идет снова')
}
let resizer
window.addEventListener('resize', () => {
  clearTimeout(resizer)
  resizer = setTimeout(() => {
    const ratio = sc.scrollTop / Math.max(1, sc.scrollHeight - sc.clientHeight)
    outside()
    fitFx()
    sc.scrollTop = ratio * Math.max(0, sc.scrollHeight - sc.clientHeight)
    parallax()
    if (day === 6) salute()
  }, 130)
})
// Проверка интуиции после решения задачи с холодильником.
function priceQuestion() {
  const q = quiz[1]
  panel(
    '<div class="checkout"><div class="dish">' +
      glyph(5 + game.dish) +
      '</div><strong>' +
      dishes11[game.dish].next +
      '!</strong><h3>' +
      q.q +
      '</h3><div class="prices">' +
      q.a.map((text, k) => ctl(text, 'price_' + k, 'price')).join('') +
      '</div><p>Выбери сумму, чтобы открыть карточку.</p></div>',
    false,
  )
}

function priceResult() {
  const q = quiz[1],
    choice = state.runs?.[1]?.price
  if (!Number.isInteger(choice)) return ''
  const verdict = choice === q.correct ? 'Верно!' : 'Твой ответ — ' + q.a[choice]
  return '<p class="receipt"><strong>' + verdict + '</strong> ' + q.note + '</p>'
}

function channelLink() {
  return (
    '<a class="channel" target="_blank" rel="noopener noreferrer" href="' +
    launch.channel +
    '">Канал «На самом деле» ↗</a>'
  )
}

function selectDate(j) {
  if (!modal.hidden) return
  if (j > day) return toast('Окно откроется ' + (25 + j) + ' декабря')
  if (j === focusDay) return openDay(j)
  if (launch.free) return switchDay(j)
  firstVisit13 = false
  goHome(j)
}

function refreshCalendar() {
  if (launch.free) return
  if (launch.latest < 0) return
  if (!$('#soon').hidden) {
    location.reload()
    return
  }
  if (modal.hidden && day < launch.latest) {
    switchDay(launch.latest, true)
    toast('Открылось новое окно — ' + (25 + day) + ' декабря!')
  }
}
function initAdvent() {
  document.body.classList.toggle('preview', launch.preview)
  setPreviewTools()
  if (!launch.preview && launch.latest < 0) {
    $('main').hidden = true
    $('footer').hidden = true
    todayEl.textContent = 'Новогодний адвент'
    $('#soon').hidden = false
    const kitten = $('#sneak')
    kitten.innerHTML = winterCat()
    let petTimeout
    kitten.onclick = () => {
      clearTimeout(petTimeout)
      kitten.innerHTML = winterCat(1)
      $('#soonDate').textContent = 'Мур-р-р! Ищи меня в окнах с 25 декабря'
      petTimeout = setTimeout(() => {
        kitten.innerHTML = winterCat()
        $('#soonDate').textContent = 'Первое окно откроется 25 декабря'
      }, 2300)
    }
  } else {
    const j = launch.requested
    switchDay(launch.free ? (j ?? storedDay) : launch.latest, true)
    togglePause()
    raf = requestAnimationFrame(motion)
    if (launch.post) postPreview13()
    else if (j !== null && j <= day) openDay(j)
    else {
      renderDock13()
      if (j !== null) toast('Окно откроется ' + (j + 25) + ' декабря')
    }
    document.fonts.ready.then(() => {
      if (modal.hidden && hunt < 0) seek(catFinal() ? 'top' : focusDay, true)
    })
  }
  launch.connect()
  if (!launch.free) {
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) refreshCalendar()
    })
    window.addEventListener('pageshow', refreshCalendar)
    setInterval(refreshCalendar, 30000)
  }
}
initAdvent()
