// Бумажный театр. Координаты порога совпадают с нижней кромкой фасада.
function paperEntry() {
  const cream = '#fff0cc', bronze = '#cd8750', dark = '#54272b'
  const snow = '#fffcf0', shade = '#b7ccda'
  const defs = `<defs>
    <linearGradient id="porchGold" x2="1" y2=".2">
      <stop stop-color="#aa6041"/><stop offset=".25" stop-color="#edbb72"/>
      <stop offset=".47" stop-color="#ffe2a4"/><stop offset=".72" stop-color="#c18146"/>
      <stop offset="1" stop-color="#965432"/>
    </linearGradient>
    <linearGradient id="porchLight" x2=".28" y2="1">
      <stop stop-color="#e88032"/><stop offset=".55" stop-color="#ffd069"/>
      <stop offset="1" stop-color="#fff5bd"/>
    </linearGradient>
    <radialGradient id="porchAura"><stop stop-color="#ffc45b" stop-opacity=".85"/>
      <stop offset="1" stop-color="#ffae3c" stop-opacity="0"/></radialGradient>
    <pattern id="porchPress" width="70" height="32" patternUnits="userSpaceOnUse">
      <path d="M0 0H70M0 16H70M15 0V16M50 16V32" stroke="#481a25" opacity=".24"/>
      <path d="M0 1H70M0 17H70M16 1V16M51 17V32" stroke="#ffc897" opacity=".16"/>
    </pattern>
  </defs>`
  const metal = 'url(#porchGold)', amber = 'url(#porchLight)'
  const wall = rec(0, 0, 400, 204, '#952132') +
    rec(0, 0, 400, 164, 'url(#porchPress)') + rec(0, 0, 400, 5, '#390f202b') +
    rec(0, 161, 400, 43, '#63313a') + rec(0, 159, 400, 4, '#a35b4d') +
    rec(0, 159, 400, 1, '#e8a675')
  const surround = rec(123, 51, 166, 135, '#401c297d') +
    rec(118, 45, 164, 139, bronze) + rec(118, 45, 160, 137, cream) +
    rec(127, 60, 146, 122, '#ca925f') + rec(130, 59, 140, 123, '#6c4536') +
    rec(134, 60, 132, 122, '#0f3437') +
    times(2, i => rec(116 + 155 * i, 164, 13, 18, '#e8bb84') +
      rec(115 + 155 * i, 161, 15, 4, cream))

  function leaf(x, flip) {
    return pos(x, 0,
      rec(0, 60, 62, 119, '#195955') +
      path('M0 60H62L58 64H4V175L0 179Z', '#398476') +
      path('M62 60V179H0L4 175H58V64Z', '#0b3e40') +
      rec(7, 69, 49, 66, '#0a3436') + rec(10, 72, 43, 59, amber) +
      path('M10 72H53V78H14V130H10Z', '#9d4c2590') +
      path('M12 108L42 73H50L12 119Z', '#fffae842') +
      ln('M31 70V132M9 101H54', '#225050', 3.4) +
      rec(6, 134, 51, 2, '#4d8e79') +
      rec(8, 143, 45, 26, '#0d3d40') +
      path('M8 169L12 165H49L53 143V169Z', '#4b8c76') +
      rec(12, 147, 37, 18, '#19524e') +
      dot(53, 141, 4.5, '#0f3234') + dot(52, 140, 3.6, metal) +
      dot(51, 139, 1.2, cream), 1, flip)
  }

  function lamp(x) {
    return pos(x, 56, dot(0, 31, 43, 'url(#porchAura)') +
      ln('M0 0V17', dark, 2) + dot(0, 16, 3, bronze) +
      path('M-11 24L-7 43H7L11 24Z', dark) +
      path('M-8 25L-5 40H5L8 25Z', '#fff4af') +
      path('M2 25V40H5L8 25Z', '#ffbf52') +
      path('M-13 25L-3 17H3L13 25Z', metal) +
      rec(-12, 24, 24, 2, dark) + rec(-8, 41, 16, 3, metal) +
      dot(0, 46, 2, bronze))
  }

  const wreath = pos(200, 104,
    ln('M0 -46V-16', '#ae3730', 4) + dot(2, 3, 17, 'none', 'stroke="#23182966" stroke-width="9"') +
    dot(0, 0, 17, 'none', 'stroke="#0e423e" stroke-width="8"') +
    times(16, i => group(
      path('M2 -17L-8 -24L-4 -17L-8 -12Z', i % 2 ? '#237967' : '#358d72') +
      path('M2 -17L-4 -17L-8 -12Z', '#154e49') +
      (i % 2 ? dot(0, -17, 1.9, i % 4 === 1 ? '#ffdc88' : '#f65d3e') : ''),
      'transform="rotate(' + i * 22.5 + ')"')) +
    path('M-1 -18L-8 -6L-2 -9L0 -16L5 -6L9 -8L2 -18Z', '#c6322a') +
    path('M0 -18L-11 -24L-10 -13ZM0 -18L11 -24L10 -13Z', '#f34e35') +
    dot(0, -18, 3, '#ffb552'))
  const canopy = path('M80 55H320L299 70H105Z', '#3f10234d') +
    path('M79 47L100 26H300L321 47Z', '#20544e') +
    rec(79, 45, 242, 12, '#5e3030') + rec(79, 44, 242, 8, metal) +
    rec(83, 46, 234, 2, '#ffd89c') +
    path('M75 41Q85 32 102 32L125 28Q178 20 220 29Q253 26 298 31L325 39V46H75Z', shade) +
    path('M75 39Q84 29 106 29Q162 16 213 25Q294 23 325 38V42L292 40L257 44L221 41L156 43L98 40L75 43Z', snow)
  const steps = times(3, i => pos(114 - 12 * i, 178 + i * 9,
    rec(0, 0, 172 + 24 * i, 10, '#7f6967') + rec(0, 0, 172 + 24 * i, 5, '#cab39a') +
    rec(0, 0, 172 + 24 * i, 2, cream) + rec(0, 5, 172 + 24 * i, 2, '#4d3748')))
  return svg(400, 204, defs + wall + surround + leaf(137, 1) + leaf(263, -1) +
    wreath + lamp(94) + lamp(306) + canopy + steps)
}

function paperGarden(VW, wide = false) {
  const center = VW / 2
  function firFold(x, y, s) {
    const tier = (h, scale) => pos(0, h,
      path('M0 -69L44 -2L5 9L-43 0Z', '#0b293bd6') +
      path('M0 -74L-46 -5L0 3L45 -5Z', '#22605c') +
      path('M0 -74L0 3L45 -5Z', '#103f47') +
      path('M0 -74L-23 -1L0 3Z', '#367e70') +
      path('M0 -74L25 -1L45 -5Z', '#0c343e') +
      path('M0 -74L-22 -41L-8 -46L0 -38L11 -45L22 -41Z', '#fffbef') +
      path('M0 -74V-38L11 -45L22 -41Z', '#bad3dc') +
      path('M-46 -5L-38 -17L-23 -10L0 -7L0 3Z', '#f8f6e8') +
      path('M0 -7L21 -10L39 -15L45 -5L0 3Z', '#a8cbd3'), scale)
    return pos(x, y, rec(-6, -31, 12, 34, '#503332') +
      tier(-18, 1) + tier(-55, .82) + tier(-87, .64) + tier(-114, .46), s)
  }
  const drift = path('M0 234Q' + (center - 120) + ' 226 ' + center + ' 307Q' +
    (center + 132) + ' 222 ' + VW + ' 223V302H0Z', '#aec5d3')
  let trees = ''
  for (let side of [-1, 1]) {
    if (wide) {
      const count = Math.min(10, Math.max(2,Math.floor((center-150)/130)))
      for (let k=count;k>=0;k--) {
        const s=[1.11,1.58,.85,1.37,1.73,.91,1.32][(k+(side===1 ? 2 : 0))%7]
        trees+=firFold(center + side * (193 + 110*k + k*k*2),289-(k%3)*7,s)
      }
    } else for (let i = Math.ceil((center - 159) / 75); i >= 0; i--) {
      trees += firFold(center + side * (183 + i * 75), 280 - 9 * i, (side < 0 ? 1.24 : 1.12) + .21 * (i % 3))
    }
    trees += firFold(center + side * 130, 288, side < 0 ? .61 : .74)
  }
  const foreground = path('M0 266Q' + (center - 146) + ' 254 ' + center + ' 293Q' +
    (center + 114) + ' 250 ' + VW + ' 264V302H0Z', '#c6d9e2') +
    path('M0 276Q' + (center - 134) + ' 263 ' + center + ' 296Q' +
    (center + 124) + ' 256 ' + VW + ' 272V302H0Z', '#fffdf0')
  const paw = dot(0, 0, 2.4, '#889daf') + dot(-2.8, -2.3, 1, '#889daf') +
    dot(-.8, -3.8, 1, '#889daf') + dot(1.7, -3.4, 1, '#889daf') + dot(3.2, -1.6, .9, '#889daf')
  const tracks = times(7, i => group(paw, 'transform="translate(' + (center - 57 - i * 14) +
    ' ' + (297 - i * 1.6 - i % 2 * 4) + ') rotate(97)"'))
  return svg(VW, 302, drift + trees + foreground + tracks)
}

// Within the SVG scene, place the same paper puppet with its feet on the given line.
function paperCatAt(x, y, size) {
  return winterCat(-1, false).replace('<svg ', '<svg x="' + (x - size / 2) + '" y="' +
    (y - size) + '" width="' + size + '" height="' + size + '" ')
}

function paperRoof() {
  const chimney = (x, y) => pos(x, y,
    rec(2, 4, 33, 54, '#852132') + rec(26, 4, 9, 54, '#551e2a') +
    times(4, i => rec(2, i * 11 + 12, 24, 1.5, '#b14d46')) +
    rec(-2, 0, 41, 7, '#c58a51') + rec(-2, 0, 41, 4, '#fae5b7') +
    path('M-3 0 Q1 -7 11 -7 T25 -8 Q35 -7 40 0Z', '#fff9e6'))
  return chimney(48, 23) + chimney(316, 44) +
    path('M-4 92L28 63H372L404 92Z', '#12383e') +
    path('M15 88L41 64H365L382 88Z', '#25605c') +
    times(13, i => ln('M' + (43 + 26 * i) + ' 64l-12 24', '#174748', 3)) +
    path('M25 67Q36 57 51 59T96 60Q103 61 114 66Q85 63 60 68T25 67Z', '#d2dfea') +
    path('M24 64Q34 54 51 56T96 57Q103 58 115 63Q81 60 60 65T24 64Z', '#fff9ed') +
    rec(-5, 90, 410, 15, '#10323a') + rec(-4, 90, 408, 5, '#c28048') +
    rec(0, 103, 400, 2, '#c79561') +
    path('M-6 92Q10 80 46 83T111 83T171 85T238 81T328 83T406 83V93H-6Z', '#c2d5e0') +
    path('M-6 90Q6 77 48 80T106 80T172 81T237 77T328 79T406 80V88Q386 94 360 89T269 89T156 88T82 87T-6 90Z', '#fff8e9')
}
