// 28 декабря 2026 года. Границы интервалов указаны в местных минутах от 00:00.
// Длительность дня округлена отдельно, по колонке Daylength у Time and Date.
const sunGame = (() => {
  const cities = [
    {name: 'Мурманск', dawn: 622, dusk: 916, length: '0 ч', slug: 'murmansk'},
    {name: 'Архангельск', dawn: 538, rise: 619, set: 859, dusk: 940, length: '4 ч', slug: 'arkhangelsk'},
    {name: 'Москва', dawn: 492, rise: 539, set: 962, dusk: 1009, length: '7 ч 03 мин', slug: 'moscow'},
  ]
  const clock = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0')
  const period = (a, b) => clock(a) + '–' + clock(b)
  const interval = c => c.rise == null
    ? 'Сумерки ' + period(c.dawn, c.dusk)
    : 'Восход ' + clock(c.rise) + ' · Закат ' + clock(c.set)
  const ready = g => g.answers.length === 3 && new Set(g.answers).size === 3 &&
    g.answers.every(i => Number.isInteger(i) && i >= 0 && i < 3)

  function create() {
    const order = [0, 1, 2]
    for (let i = 2; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1))
      ;[order[i], order[k]] = [order[k], order[i]]
    }
    return {order, answers: [-1, -1, -1]}
  }

  // Несколько планов, вырезанных из цветной бумаги.
  function landscape() {
    const pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -49L-11 -26H-7L-15 -13H-10L-20 1H20L10 -13H15L7 -26H11Z" fill="#115354"/>
      <path d="M0 -49V1H20L10 -13H15L7 -26H11Z" fill="#062a34"/>
      <path d="M0 -49L-8 -32L0 -35L7 -34ZM-7 -26L-13 -17L-4 -21L2 -20Z" fill="#d2edda"/>
    </g>`
    return `<svg class="sunScenery" aria-hidden="true" viewBox="0 0 360 76" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sunHorizon" x2="0" y2="1">
          <stop stop-color="#104551"/><stop offset=".46" stop-color="#539183"/>
          <stop offset=".84" stop-color="#ffbb71"/><stop offset="1" stop-color="#ffdd9b"/>
        </linearGradient>
        <radialGradient id="sunCorona">
          <stop stop-color="#fff3ac" stop-opacity=".8"/><stop offset="1" stop-color="#ffcc79" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <path fill="url(#sunHorizon)" d="M0 0H360V76H0Z"/>
      <path class="sunShade" fill="#22234b" d="M0 0H360V76H0Z"/>
      <g class="sunDisc">
      <circle cx="206" cy="45" r="52" fill="url(#sunCorona)"/>
      <circle cx="206" cy="45" r="25" fill="#be744f" opacity=".36"/>
      <circle cx="204" cy="43" r="25" fill="#ffcd79"/>
      <path d="M179 43A25 25 0 0 1 229 43Q207 40 179 43" fill="#ffe2a1"/>
      </g>
      <path d="M97 13l1.5 4L103 18l-4.5 1L97 23l-1.5-4L91 18l4.5-1ZM285 6l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#fff3ce"/>
      <path d="M0 31L45 18L91 40L132 21L180 48L222 43L284 23L315 35L360 21V76H0Z" fill="#558484"/>
      <path d="M76 46L132 21L174 44L141 34L129 36L121 30ZM252 34L284 23L303 31L282 27Z" fill="#b9dac8"/>
      <path d="M0 44Q31 26 110 44T280 39Q329 28 360 42V77H0Z" fill="#1e5b61"/>
      <path d="M0 58Q48 42 129 51L213 48L289 54L360 38V76H0Z" fill="#a2cbbf"/>
      <path d="M94 51L228 48L264 53L189 52L206 55L126 58Z" fill="#f3edc4"/>
      ${pine(11, 62, 1.24)}${pine(48, 65, .88)}${pine(314, 54, .82)}
      <g transform="translate(264 25)">
        <path d="M0 32V16L14 3L43 13V32Z" fill="#953e35"/>
        <path d="M14 4L43 12V32H14Z" fill="#79353a"/>
        <path d="M26 3V-3H32V6" fill="#692c2f"/>
        <path d="M-5 18L13 1L37 1L50 17L25 17L13 7L-1 20Z" fill="#0f3943"/>
        <path d="M-5 15L12 0H37L50 14L25 13L12 4L-4 18Z" fill="#fff3d4"/>
        <path d="M5 18H11V25H5ZM21 19H27V26H21ZM31 19H37V26H31Z" fill="#ffce76"/>
      </g>
      <path d="M0 58Q75 43 159 62Q244 47 360 58V76H0Z" fill="#f5f2d8"/>
      <path d="M0 55Q59 50 185 70Q238 58 360 63V76H0Z" fill="#699f99"/>
      ${pine(65, 72, 1.16)}${pine(93, 73, .62)}${pine(341, 72, 1.32)}
      <path class="sunShade" opacity=".8" fill="#143050" d="M0 31L45 18L91 40L132 21L180 48L222 43L284 23L315 35L360 21V76H0Z"/>
      <path class="sunGlow" d="M269 43H275V50H269ZM285 44H291V51H285ZM295 44H301V51H295Z" fill="#ffce76"/>
      <path d="M0 58Q51 56 135 71Q203 77 264 67Q320 58 360 61V76H0Z" fill="#093639"/>
    </svg>`
  }

  function legend() {
    return `<div class="sunKey"><span><i></i>Ночь</span><span><i></i>Сумерки</span><span><i></i>День</span></div>`
  }

  function strip(c, guess) {
    const segment = (a, b, cls) => `<i class="${cls}" style="left:${a / 14.4}%;width:${(b - a) / 14.4}%"></i>`
    const label = c.rise == null ? interval(c)
      : 'Сумерки ' + period(c.dawn, c.rise) + ', день ' + period(c.rise, c.set) + ', сумерки ' + period(c.set, c.dusk)
    // Both layers use a complete 24-hour scale. Morph guessed city into the real one.
    const old = guess ? `--startTwilight:${guess.dawn/14.4}%;--spanTwilight:${(guess.dusk-guess.dawn)/14.4}%;--startSun:${(guess.rise??(guess.dawn+guess.dusk)/2)/14.4}%;--spanSun:${guess.rise==null?0:(guess.set-guess.rise)/14.4}%` : ''
    const noon = (c.dawn+c.dusk)/2
    return `<div class="sunHours" role="img" aria-label="${label}" style="${old}">
      <div class="sunScale" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
      <div class="sunBand">${segment(c.dawn, c.dusk, 'sunTwilight')}${c.rise == null ? (guess ? segment(noon,noon,'sunDay') : '') : segment(c.rise, c.set, 'sunDay')}</div>
    </div>`
  }

  function render(g) {
    const rows = g.order.map((id, row) => `<div class="sunRow" role="group" aria-label="Лента ${row + 1}">
      ${strip(cities[id])}
      <div class="sunOptions">${[2, 0, 1].map(i => `<button type="button" class="sunChoice" data-row="${row}" data-city="${i}">${cities[i].name}</button>`).join('')}</div>
    </div>`).join('')
    panel(`<div class="sunTask">Угадай города по длине дня. Нажми на город в другой строке, чтобы поменять ответы местами.</div>
      <div class="sunBoard">${landscape()}<div class="sunSceneCaption" aria-live="polite"></div>${legend()}${rows}</div>
      <div class="sunFooter"><span>28 декабря 2026 года · местное время</span><b role="status" aria-live="polite"></b></div>
      <button type="button" class="primary sunCheck" disabled>Проверить</button>`)
    const board = document.querySelector('.game6 .sunBoard')
    const choices = board.querySelectorAll('.sunChoice')
    const submit = document.querySelector('.game6 .sunCheck')
    const counter = document.querySelector('.game6 .sunFooter b')
    function sync() {
      // Preview the selected strip, never the correct city behind that strip.
      if (!(g.answers[g.focus] >= 0)) g.focus = g.answers.findIndex(i => i !== -1)
      const active = g.answers[g.focus]
      board.dataset.light = cities[g.order[g.focus]]?.slug || ''
      board.querySelector('.sunSceneCaption').textContent = active == null ? '' : 'Твоя версия · ' + cities[active].name
      board.querySelectorAll('.sunRow').forEach((el,i) => el.classList.toggle('sunFocus', g.focus === i))
      choices.forEach(button => {
        const {row, city} = button.dataset
        button.setAttribute('aria-pressed', String(g.answers[+row] === +city))
      })
      const n = g.answers.filter(i => i !== -1).length
      counter.textContent = n + ' из 3'
      submit.disabled = !ready(g)
    }
    board.onclick = event => {
      const button = event.target.closest('.sunChoice')
      if (!button) return
      const row = Number(button.dataset.row), city = Number(button.dataset.city)
      const old = g.answers.indexOf(city)
      if (old !== -1 && old !== row) g.answers[old] = g.answers[row]
      g.answers[row] = old === row ? -1 : city
      g.focus = row
      sync()
      storeGame13()
    }
    submit.onclick = () => {
      if (ready(g)) win()
    }
    sync()
  }

  function result(g) {
    const correct = g.order.filter((id, row) => id === g.answers[row]).length
    return {
      correct, order: g.order.slice(), answers: g.answers.slice(),
      accuracy: Math.round(correct * 100 / 3),
      metric: 'Угадано городов — ' + correct + ' из 3',
      line: 'В Мурманске солнце не взойдет, но почти пять часов продлятся сумерки.',
    }
  }

  function chart(r) {
    const rows = r.order.map((id, row) => {
      const city = cities[id], pick = r.answers[row], right = id === pick
      return `<div class="sunRow" style="--rowDelay:${row*160}ms">
        <div class="sunName"><strong>${city.name}</strong><b>День · ${city.length}</b></div>
        ${strip(city,cities[pick])}
        <div class="sunReadout">${interval(city)}</div>
        <div class="sunPicked${right ? ' sunRight' : ''}">${right ? '✓ Верно' : 'Твой выбор — ' + cities[pick].name}</div>
      </div>`
    }).join('')
    return `<div class="sunBoard sunResult" data-light="murmansk">${landscape()}<div class="sunSceneCaption">Мурманск · 12:00</div>${legend()}${rows}
      <div class="sunFootnote">28 декабря 2026 года · местное время<br>На лентах показаны гражданские сумерки. Длина дня округлена до минуты.</div></div>`
  }

  return {
    title: 'Где не встанет солнце?', create, render, result, chart, cities,
    headline: 'Почти пять часов сумерек посреди полярной ночи',
    explanation: 'В Мурманске солнце не взойдет. С 10:22 до 15:16 продлятся гражданские сумерки. Это на 54 минуты дольше, чем длится день в Архангельске.',
    scoring: 'За каждый верно выбранный город дается треть от 100 баллов. Итог округляется до целого.',
    sources: [
      ...cities.map(c => ['Time and Date · ' + c.name, 'https://www.timeanddate.com/sun/russia/' + c.slug + '?month=12&year=2026']),
      ['Военно-морская обсерватория США · сумерки', 'https://aa.usno.navy.mil/faq/RST_defs'],
    ],
    card: ['4 ч 54 мин', 'столько длятся гражданские сумерки в Мурманске 28 декабря 2026 года',
      'Солнце не взойдет, но с 10:22 до 15:16 будут сумерки',
      'Это на 54 минуты дольше всего светового дня в Архангельске', 'Time and Date · 28 декабря 2026'],
  }
})();
