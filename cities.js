// 27 декабря. Названия, суммы и места берём из тех же данных, что и карточка.
const { cityStart, cityAction } = (() => {
  const snow = '#f2fbff',
    shadow = '#1d3453',
    ice = '#a4cce1'
  const light = 'var(--city-window)',
    gold = 'var(--city-gold)'

  function tree(x, y, scale) {
    return pos(
      x,
      y,
      path('M0 -34L-7 -20H-4L-10 -10H-6L-13 0H13L6 -10H10L4 -20H7Z', '#0d3644') +
        path('M0 -34L-5 -24L0 -26L4 -24ZM-4 -20L-8 -14L-2 -16L3 -15ZM5 -10L10 -4L4 -6Z', snow),
      scale,
    )
  }

  function windows(x, y, n, gap, w = 3, h = 6) {
    return times(n, (i) => rec(x + i * gap, y, w, h, light, 0.6))
  }

  function krasnoyarsk() {
    // Караульная гора, часовня Параскевы Пятницы и Коммунальный мост.
    const chapel = pos(
      48,
      47,
      path('M-16 0V-18L-12 -22L-7 -21L0 -25L7 -21L12 -22L16 -18V0Z', '#b6d2e0') +
        path('M-16 -18L-10 -23L-6 -19L0 -26L6 -19L10 -23L16 -18L7 -23L0 -36L-7 -23Z', '#284968') +
        path('M-7 0V-17L0 -23L7 -17V0Z', snow) +
        rec(-12, -16, 3, 10, shadow) +
        rec(9, -16, 3, 10, shadow) +
        path('M-3 -5V-14Q0 -21 3 -14V-5Z', light) +
        dot(0, -35, 2.8, gold) +
        ln('M0 -35V-42M-2 -40H2', snow, 1.2),
    )
    return (
      path('M0 56L30 33L52 46L77 28L91 36L113 22L144 44V80H0Z', '#4b7794') +
      path('M65 39L77 28L91 36L86 36L78 32ZM91 36L113 22L132 35L114 27L108 31L106 30Z', ice) +
      chapel +
      path('M0 61Q41 29 94 52L144 43V74H0Z', snow) +
      path('M0 66Q45 41 75 54L144 53V74H0Z', '#6587a2') +
      rec(0, 62, 144, 14, '#477aa0') +
      times(3, (i) =>
        pos(
          19 + i * 44,
          54,
          path('M0 0H44V15H41Q22 -7 3 15H0Z', '#cd6350') +
            rec(0, -3, 44, 3, snow) +
            windows(1, -2, 6, 7.5, 2, 2) +
            rec(-1, 10, 4, 7, shadow),
        ),
      ) +
      ln('M51 71h18M80 66h9M29 68h5M102 72h26', ice, 1.8) +
      tree(14, 66, 0.98) +
      tree(25, 68, 0.67)
    )
  }

  function moscow() {
    // Спасская башня и купола Покровского собора.
    function dome(x, y, s, color) {
      return pos(
        x,
        y,
        rec(-8, 0, 16, 34, '#ba5347') +
          windows(-5, 4, 2, 7) +
          rec(-10, -2, 20, 3, snow) +
          path('M-7 -2C-20 -17 -2 -17 0 -26C2 -17 20 -17 7 -2Z', color) +
          ln('M-10 -9Q-3 -8 3 -20M-6 -3Q2 -6 9 -15', snow, 2.3) +
          ln('M0 -24V-30M-2 -28H2', gold, 1.3),
        s,
      )
    }
    return (
      rec(0, 51, 144, 22, '#a34743') +
      times(14, (i) => rec(i * 11, 45, 7, 7, '#c06053') + rec(i * 11, 44, 7, 2, snow)) +
      rec(72, 39, 38, 29, '#edb76c') +
      dome(90, 37, 1.03, '#2e796e') +
      dome(70, 49, 0.85, '#dc6950') +
      dome(110, 50, 0.89, '#e6a53c') +
      dome(90, 59, 0.83, '#ae4140') +
      rec(24, 34, 29, 34, '#cd5b48') +
      rec(29, 27, 19, 8, '#d77f63') +
      path('M27 27L38 8L50 27Z', '#23625b', snow, 1) +
      star(38, 8, 4.8, '#ff9973') +
      rec(22, 33, 33, 3, snow) +
      windows(31, 28, 4, 4, 2.3, 4) +
      windows(29, 57, 4, 5, 3, 8) +
      dot(38.5, 46, 9.5, gold) +
      dot(38.5, 46, 7.5, shadow) +
      ln('M34 43L38.5 46V40.5', snow, 1.6) +
      tree(13, 69, 0.84) +
      tree(127, 69, 0.96)
    )
  }

  function barnaul() {
    // Дом под шпилем на площади Октября.
    return (
      path('M4 45L63 37L133 45V69H4Z', '#d2a370') +
      path('M3 44L63 36L134 44L122 35L64 25L16 36Z', '#3d5874') +
      ln('M4 44L61 36L133 44M6 57L63 54L131 57', snow, 2.5) +
      windows(11, 46, 14, 8.5, 4, 7) +
      windows(11, 59, 14, 8.5, 4, 7) +
      times(6, (i) => rec(17 + 20 * i, 36, 7, 5, '#d8b484') + rec(16 + 20 * i, 35, 9, 2, snow)) +
      rec(52, 29, 36, 41, '#f4cc86') +
      rec(54, 29, 4, 40, '#ecf1f3') +
      rec(82, 29, 4, 40, '#ecf1f3') +
      rec(57, 23, 26, 7, '#f1d29f') +
      path('M53 24H87L77 19L72 15H68L63 19Z', '#50748b', snow, 1.2) +
      ln('M70 18V4', '#f4d184', 1.8) +
      star(70, 5, 4.1, gold) +
      rec(50, 28, 40, 3, snow) +
      dot(70, 39, 7.6, shadow) +
      ln('M65 39H70V34', snow, 1.5) +
      rec(59, 48, 22, 2, snow) +
      windows(61, 52, 3, 7, 4, 11) +
      tree(20, 69, 1.22) +
      tree(123, 69, 0.8)
    )
  }

  function petersburg() {
    // Исаакиевский собор и разведённый Дворцовый мост.
    const tower =
      rec(-6, 34, 12, 14, '#d2c4ac') +
      windows(-4, 36, 2, 5) +
      path('M-7 34Q-6 22 0 23Q6 22 7 34Z', gold) +
      ln('M0 23V19', snow, 1.2)
    const bridge =
      path('M0 0H17L42 -22L45 -19L20 4H0Z', shadow) +
      ln('M0 -1H17L42 -23', ice, 2) +
      times(6, (k) => dot(18 + k * 4.5, -2 - k * 4, 1, light))
    return (
      rec(38, 40, 67, 25, '#ada090') +
      pos(45, 0, tower) +
      pos(98, 0, tower) +
      rec(55, 27, 33, 20, '#a9bdca') +
      windows(58, 29, 6, 4.9, 2.6, 10) +
      path('M53 26C54 6 89 6 90 26Z', gold) +
      ln('M62 26Q62 12 71 11Q80 12 81 26M71 11V26', '#bc783b', 1.3) +
      rec(68, 8, 6, 5, gold) +
      ln('M71 9V3M69 5H73', snow, 1.2) +
      rec(52, 25, 39, 3, snow) +
      rec(45, 43, 53, 20, '#6d6670') +
      times(7, (k) => rec(46 + 8 * k, 45, 4, 18, '#e5c4a0')) +
      path('M40 46L71 36L103 46Z', '#b09482', snow, 1.8) +
      rec(0, 63, 144, 10, '#47789b') +
      pos(0, 59, bridge) +
      pos(144, 59, bridge, 1, -1) +
      ln('M31 66H55M79 69H90M54 71H70M103 65H117', ice, 1.6)
    )
  }

  function nizhny() {
    // Нижегородский кремль на заснеженном волжском откосе.
    const wall =
      rec(0, 0, 144, 28, '#a6473d') +
      times(16, (i) => rec(i * 9, -6, 6, 8, '#c05d46') + rec(i * 9, -7, 6, 2, snow))
    return (
      group(wall, 'transform="matrix(1 .145 0 1 0 29)"') +
      rec(26, 26, 30, 32, '#c5604e') +
      rec(24, 23, 34, 8, '#bd5341') +
      path('M21 25L41 6L61 25Z', '#23625b', snow, 1.4) +
      ln('M41 6V2', gold, 1.3) +
      windows(29, 26, 5, 5.4, 2.5, 4) +
      path('M34 54V42Q41 30 48 42V54Z', shadow) +
      rec(105, 37, 19, 27, '#ce6950') +
      path('M101 37L114 15L128 37Z', '#256f61', snow, 1.6) +
      windows(108, 40, 3, 5, 3, 6) +
      path('M0 48Q40 44 74 52T144 55V76H0Z', ice) +
      path('M67 50Q101 56 70 63Q44 71 98 77M68 50Q38 56 70 63Q101 69 44 77', 'none', '#9c6254', 4) +
      ln('M66 49Q100 55 69 62Q43 70 97 76M67 49Q37 55 69 62Q100 68 43 76', snow, 1.8) +
      tree(18, 68, 0.98) +
      tree(127, 71, 0.82)
    )
  }

  const landmarks = [krasnoyarsk, moscow, barnaul, petersburg, nizhny]

  function skyline(i) {
    const moon = i % 2 ? 15 : 118
    const horizon = times(13, (k) => {
      const h = 8 + ((7 * k + 5 * i) % 17)
      return rec(k * 12, 54 - h, 11, h, '#466886') + windows(k * 12 + 2, 57 - h, 2, 4, 2, 3)
    })
    const flakes = times(37, (k) =>
      dot((k * 53 + i * 5) % 144, (k * k * 19 + i * 14) % 65, k % 5 === 0 ? 1.45 : 0.84, '#ffffffae'),
    )
    return svg(
      144,
      76,
      dot(moon, 14, 8.2, '#fff3ce') +
        dot(moon - 3.8, 11.6, 7.8, '#284967') +
        horizon +
        landmarks[i]() +
        path('M0 66Q22 64 59 72T144 64V76H0Z', snow) +
        path('M0 74Q46 69 78 73T144 71V76H0Z', ice) +
        flakes,
      'xMidYMax slice',
    )
  }

  function garlandArt() {
    return svg(
      180,
      19,
      ln('M0 2Q45 22 90 2Q135 22 180 2', '#8ba5b6', 1.4) +
        times(14, (k) => {
          const x = ((k + 0.5) * 180) / 14,
            t = (x % 90) / 90,
            y = 5 + 40 * t * (1 - t)
          const bulb = ['#ffcc64', '#ff9079', '#fbf7db', '#6ce0cc'][k % 4]
          return (
            rec(x - 1.2, y - 3.5, 2.4, 3.5, '#8ba5b6') +
            dot(x, y, 2.8, '#6d8ca5') +
            group(
              dot(x, y, 5.2, bulb, 'opacity=".18"') + dot(x, y, 2.7, bulb) + dot(x - 0.6, y - 0.7, 1, snow),
              'class="city-bulb" style="--delay:' + k * 18 + 'ms"',
            )
          )
        }),
    )
  }

  function cityStart(resume = false) {
    const saved = resume && Array.isArray(game.picks) ? game.picks : []
    const picks = [...new Set(saved.filter((i) => Number.isInteger(i) && towns11[i]))].slice(0, 3)
    game = { picks, correct: 0, confirmed: resume && game.confirmed === true && picks.length === 3 }
    const string = garlandArt()
    const rows = towns11
      .map(
        ([name], i) =>
          `<button type="button" class="city-row" data-cmd="city_${i}" aria-pressed="${picks.includes(i)}">
        <span class="city-art">${skyline(i)}</span>
        <span class="city-details">
          <span class="city-label"><span class="city-name">${name}</span><b class="city-price"></b></span>
          <span class="city-string" aria-hidden="true">${string}<i></i></span>
        </span>
        <span class="city-switch" aria-hidden="true"></span>
      </button>`,
      )
      .join('')
    panel(
      `<section class="cities" aria-label="Зажги город">
      <div class="city-question">${quiz[2].q}</div>
      <div class="city-hud" role="status" aria-atomic="true"><span></span><b></b></div>
      <div class="city-list">${rows}</div>
      <div class="city-note" hidden></div>
      <button type="button" class="primary" data-cmd="city_check" disabled>Проверить</button>
    </section>`,
      false,
    )
    if (game.confirmed) reveal(false)
    else sync()
  }

  function sync(prompt = '') {
    const count = game.picks.length
    const instruction = count === 3 ? 'Проверь или измени выбор' : 'Зажги три города'
    box.querySelector('.city-hud span').textContent = prompt || instruction
    box.querySelector('.city-hud b').textContent = count + ' из 3'
    box.querySelector('[data-cmd="city_check"]').disabled = count !== 3
    storeGame13()
  }

  function reveal(animate) {
    const city = box.querySelector('.cities')
    const list = city.querySelector('.city-list')
    const rows = [...list.children]
    const before = rows.map((r) => r.offsetTop)
    const order = towns11.map((_, i) => i).sort((a, b) => towns11[a][2] - towns11[b][2])
    const max = Math.max(...towns11.map((row) => row[1]))
    game.confirmed = true
    game.correct = game.picks.filter((i) => towns11[i][2] <= 3).length
    city.classList.add('cities-result')
    city.querySelector('.city-question').textContent = 'Закупки на новогоднее оформление'
    city.querySelector('.city-hud span').textContent = 'Угадано ' + game.correct + ' из 3'
    city.querySelector('.city-hud b').textContent = 'млн ₽'
    const note = city.querySelector('.city-note')
    note.textContent =
      'Галочкой отмечен твой выбор. Указаны начальные суммы закупок, объявленных к 1 декабря 2026 года. Фактические расходы могут отличаться.'
    note.hidden = false
    list.setAttribute('role', 'list')
    for (const i of order) {
      const row = rows[i],
        [name, value, rank] = towns11[i]
      const picked = game.picks.includes(i)
      const result = document.createElement('div')
      result.className = 'city-row' + (rank <= 3 ? ' city-lit' : '') + (picked ? ' city-picked' : '')
      result.setAttribute('role', 'listitem')
      result.setAttribute(
        'aria-label',
        rank + '. ' + name + ', ' + fmt(value) + ' млн рублей' + (picked ? ', твой выбор' : ''),
      )
      result.style.setProperty('--share', (value / max) * 100 + '%')
      result.append(...row.childNodes)
      result.querySelector('.city-name').textContent = rank + '. ' + name
      result.querySelector('.city-price').textContent = fmt(value)
      rows[i] = result
      row.remove()
      list.append(result)
    }
    const button = city.querySelector('[data-cmd="city_check"]')
    button.dataset.cmd = 'city_open'
    button.textContent = 'Открыть инфографику'
    button.disabled = false
    if (animate) button.focus({ preventScroll: true })
    if (animate && !paused && !matchMedia('(prefers-reduced-motion: reduce)').matches && list.animate) {
      rows.forEach((row, i) => {
        const delta = before[i] - row.offsetTop
        row.animate([{ transform: 'translateY(' + delta + 'px)' }, { transform: 'translateY(0)' }], {
          duration: 610,
          easing: 'cubic-bezier(.24,.76,.22,1)',
        })
        row.querySelector('.city-string svg').animate(
          [
            { opacity: 1, transform: 'scaleY(1)' },
            { opacity: 0, transform: 'scaleY(.04)' },
          ],
          { duration: 400, delay: 340, fill: 'backwards' },
        )
        row.querySelector('.city-string i').animate(
          [
            { width: '100%', transform: 'scaleY(0)' },
            { width: '100%', transform: 'scaleY(1)', offset: 0.28 },
            { width: row.style.getPropertyValue('--share'), transform: 'scaleY(1)' },
          ],
          { duration: 620, delay: 505, fill: 'backwards', easing: 'ease-out' },
        )
        row
          .querySelector('.city-price')
          .animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: 780, fill: 'backwards' })
      })
    }
    storeGame13()
  }

  function cityAction(command) {
    if (game.confirmed) {
      if (command === 'city_open') win()
      return
    }
    if (command === 'city_check') {
      if (game.picks.length === 3) reveal(true)
      return
    }
    if (!/^city_[0-4]$/.test(command)) return
    const index = Number(command.slice(-1))
    const picked = game.picks.includes(index)
    if (!picked && game.picks.length === 3) return sync('Сначала погаси один из трех городов')
    if (picked) game.picks = game.picks.filter((i) => i !== index)
    else game.picks.push(index)
    box.querySelector('[data-cmd="' + command + '"]').setAttribute('aria-pressed', String(!picked))
    sync()
  }

  return { cityStart, cityAction }
})()
