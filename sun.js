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
        <pattern id="sunWeave" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 4H4" stroke="#fff2b3" opacity=".14" stroke-width="1"/>
        </pattern>
      </defs>
      <path fill="#447e7f" d="M0 0H360V76H0Z"/>
      <path fill="#87ada1" d="M0 31L360 13V76H0Z"/>
      <path fill="#fac080" d="M0 29L360 24V76H0Z"/>
      <path fill="url(#sunWeave)" d="M0 0H360V76H0Z"/>
      <path class="sunShade" fill="#22234b" d="M0 0H360V76H0Z"/>
      <g class="sunRibbon">
        <path d="M0 17Q76 45 148 15T324 5L360 0Q276 10 227 4T110 26Q57 44 0 17" fill="#8ed9c1"/>
        <path d="M0 12Q73 42 150 8T344 5Q248 -12 181 1T89 28Q57 35 0 12" fill="#d0dfb0"/>
      </g>
      <g class="sunDisc">
      <circle cx="204" cy="43" r="30" fill="none" stroke="#ffedbf" stroke-dasharray=".9 3" stroke-width="4"/>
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
      <path class="sunSmoke" d="M293 24Q297 18 287 17T279 11Q265 8 261 0L276 0Q267 5 282 7T291 12Q288 14 296 17T293 24" fill="#f3efda"/>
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
      <path d="M0 58Q51 56 135 71Q203 77 264 67Q320 58 360 61V76H0Z" fill="#0b3437"/>
    </svg>`
  }

  function legend() {
    return `<div class="sunKey"><span><i></i>Ночь</span><span><i></i>Сумерки</span><span><i></i>День</span></div>`
  }

  function scale() {
    return '<div class="sunScale" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>'
  }
  function hours(c) {
    return c.rise == null ? interval(c)
      : 'Сумерки ' + period(c.dawn, c.rise) + ', день ' + period(c.rise, c.set) + ', сумерки ' + period(c.set, c.dusk)
  }
  function strip(c, guess, extraMinutes = 0) {
    const segment = (a, b, cls) => `<i class="${cls}" style="left:${a / 14.4}%;width:${(b - a) / 14.4}%"></i>`
    // The full strip is always 24 hours, even on a day without a sunrise.
    const old = guess ? `--startTwilight:${guess.dawn/14.4}%;--spanTwilight:${(guess.dusk-guess.dawn)/14.4}%;--startSun:${(guess.rise??(guess.dawn+guess.dusk)/2)/14.4}%;--spanSun:${guess.rise==null?0:(guess.set-guess.rise)/14.4}%` : ''
    const noon = (c.dawn+c.dusk)/2
    // Measure the excess from the start of twilight, not from sunset in another city.
    const excess = extraMinutes ? `<span class="sunExtra" style="left:${(c.dusk-extraMinutes)/14.4}%;width:${extraMinutes/14.4}%"><b>+${extraMinutes} мин</b></span>` : ''
    const note = extraMinutes ? `, на ${extraMinutes} минуты дольше дня в Архангельске` : ''
    return `<span class="sunBand" role="img" aria-label="${hours(c)}${note}" style="${old}">${segment(c.dawn, c.dusk, 'sunTwilight')}${c.rise == null ? (guess ? segment(noon,noon,'sunDay') : '') : segment(c.rise, c.set, 'sunDay')}${excess}</span>`
  }

  function render(g) {
    const rows = g.order.map((id, row) => `<button type="button" class="sunRow" data-row="${row}">
      ${strip(cities[id])}
      <span class="sunName"><strong></strong><span>День · ${cities[id].length}</span></span>
    </button>`).join('')
    const slips = [2,0,1].map(i => `<button type="button" class="sunChoice" data-city="${i}">${cities[i].name}</button>`).join('')
    panel(`<div class="sunTask">Выбери город, затем полоску.</div>
      <div class="sunBoard">${landscape()}${legend()}${scale()}${rows}
        <div class="sunBank">${slips}<div class="sunSwap" hidden>Нажми на два города, чтобы поменять их местами.</div></div>
        <div class="sunNote">Время местное</div>
        <div class="sunLive" role="status"></div>
      </div>
      <button type="button" class="primary sunCheck" disabled>Узнать время восхода</button>`)
    const board = document.querySelector('.game6 .sunBoard')
    const task = document.querySelector('.game6 .sunTask')
    const choices = board.querySelectorAll('.sunChoice')
    const lanes = board.querySelectorAll('.sunRow')
    const submit = document.querySelector('.game6 .sunCheck')
    const live = board.querySelector('.sunLive')
    const city = button => button.classList.contains('sunChoice') ? +button.dataset.city : g.answers[+button.dataset.row]
    const press = button => button?.closest('.sunRow, .sunChoice')
    let selected = null, drag = null, skipClick = false

    function sync() {
      const current = selected?.dataset.row ?? g.focus
      board.dataset.light = cities[g.order[current]]?.slug || ''
      lanes.forEach((lane,i) => {
        const name = cities[g.answers[i]]?.name
        lane.dataset.filled = String(!!name)
        lane.setAttribute('aria-pressed',String(selected===lane))
        lane.setAttribute('aria-label',`Полоска ${i+1}. ${name || 'Выбери город'}. ${hours(cities[g.order[i]])}`)
        lane.querySelector('strong').textContent = name || 'Город'
      })
      choices.forEach(button => {
        button.disabled = g.answers.includes(+button.dataset.city)
        button.setAttribute('aria-pressed', String(selected===button))
      })
      const done = ready(g)
      board.querySelector('.sunSwap').hidden = !done
      submit.disabled = !done
      task.textContent = selected
        ? city(selected)<0 ? 'Выбери город внизу.' :
          cities[city(selected)].name + ' — выбери полоску.'
        : done ? 'Так и оставим?' : 'Выбери город, затем полоску.'
      board.classList.toggle('sunHolding', !!selected)
      board.classList.toggle('sunUntouched', !selected && g.answers.every(i=>i<0))
    }
    function assign(first, second) {
      // A city can move to an empty strip or displace another label. Two assigned
      // strips trade labels directly, with no intermediate invalid state.
      const source = first.classList.contains('sunChoice') ? first : second
      const dest = source===first ? second : first
      if (dest===source || dest.dataset.row==null) return false
      const row = +dest.dataset.row, index = +source.dataset.row
      if (city(first)<0 && city(second)<0) return false
      const replaced = g.answers[row]
      g.answers[row] = city(source)
      if (source.dataset.row!=null) g.answers[index]=replaced
      g.focus = g.answers[row]>=0 ? row : index
      selected = null
      sync()
      live.textContent = cities[g.answers[g.focus]].name + ', полоска ' + (g.focus+1) +
        '. Выбрано ' + g.answers.filter(i=>i>=0).length + ' из 3.'
      storeGame13()
      return true
    }
    board.onclick = e => {
      if (skipClick && e.detail) return
      const button = press(e.target)
      if (!button || button.disabled) return
      if (selected && selected!==button && assign(selected, button)) {
        if (!e.detail) lanes[g.focus].focus({preventScroll:true})
        return
      }
      selected = selected===button ? null : button
      sync()
      live.textContent = !selected ? 'Выбор снят.' : city(selected)<0 ? 'Выбери город для этой полоски.' :
        cities[city(selected)].name + '. Выбери полоску.'
    }
    board.onpointerdown = e => {
      const button = press(e.target)
      if (drag || !e.isPrimary || e.button !== 0 || !button || button.disabled) return
      skipClick = false
      if (city(button)<0) return
      drag = {id:e.pointerId,x:e.clientX,y:e.clientY,button}
      button.setPointerCapture(e.pointerId)
    }
    board.onpointermove = e => {
      if (drag?.id!==e.pointerId) return
      if (!drag.label && Math.hypot(e.clientX-drag.x, e.clientY-drag.y)<7) return
      if (!drag.label) {
        skipClick = true
        drag.label = document.createElement('span')
        drag.label.className = 'sunFloating'
        drag.label.setAttribute('aria-hidden','true')
        drag.label.textContent = cities[city(drag.button)].name
        board.append(drag.label)
        drag.button.classList.add('sunLifting')
      }
      const box = board.getBoundingClientRect()
      drag.label.style.left = Math.max(65,Math.min(box.width-65,e.clientX-box.left))+'px'
      drag.label.style.top = (e.clientY-box.top-30)+'px'
      const dest = press(document.elementFromPoint(e.clientX,e.clientY))
      lanes.forEach(el=>el.classList.toggle('sunDrop', dest===el && dest!==drag.button))
    }
    board.onpointerup = board.onlostpointercapture = board.onpointercancel = e => {
      if (drag?.id!==e.pointerId) return
      const {button,label} = drag
      drag = null
      if (!label) return
      label.remove()
      button.classList.remove('sunLifting')
      lanes.forEach(el=>el.classList.remove('sunDrop'))
      const target = press(document.elementFromPoint(e.clientX,e.clientY))
      if (e.type==='pointerup' && target?.dataset.row!=null) assign(button, target)
    }
    submit.onclick = () => { if (ready(g)) win() }
    sync()
  }

  function result(g) {
    const correct = g.order.filter((id, row) => id === g.answers[row]).length
    return {
      correct, order: g.order.slice(), answers: g.answers.slice(),
      accuracy: Math.round(correct * 100 / 3),
      metric: 'Угадано городов — ' + correct + ' из 3',
      line: 'В Мурманске сумерки длятся 4 часа 54 минуты.',
    }
  }

  function chart(r) {
    const [murmansk, arkhangelsk] = cities
    const twilight = murmansk.dusk - murmansk.dawn
    const difference = twilight - (arkhangelsk.set - arkhangelsk.rise)
    // Keep both intervals next to each other even when the puzzle was shuffled.
    const rows = [2,1,0].map((id, row) => {
      const city = cities[id], pick = r.answers[r.order.indexOf(id)], right = id === pick
      const polar = city === murmansk
      const duration = polar ? `Сумерки · ${Math.floor(twilight/60)} ч ${twilight%60} мин` : `День · ${city.length}`
      return `<div class="sunRow" data-city="${city.slug}" style="--rowDelay:${row*160}ms">
        <div class="sunName"><strong>${city.name}</strong><b>${duration}</b></div>
        ${strip(city,cities[pick],polar ? difference : 0)}
        <div class="sunReadout">${polar ? period(city.dawn, city.dusk) + ' · День ' + city.length : interval(city)} ${right ? '<b aria-label="Верно">✓</b>' : '<span>Твой ответ — ' + cities[pick].name + '</span>'}</div>
      </div>`
    }).join('')
    return `<div class="sunBoard sunResult" data-light="murmansk">${landscape()}<div class="sunSceneCaption">Мурманск, полдень</div>${legend()}${scale()}${rows}
      <div class="sunFootnote">Время местное. Указаны гражданские сумерки. Длина дня округлена до минуты.</div></div>`
  }

  return {
    title: 'Где не встанет солнце?', create, render, result, chart, cities,
    headline: 'В Мурманске сумерки длиннее, чем день в Архангельске',
    explanation: '28 декабря в Мурманске солнце не взойдет. С 10:22 до 15:16 продлятся гражданские сумерки. Это на 54 минуты дольше, чем от восхода до заката в Архангельске.',
    scoring: 'Каждый угаданный город дает треть от 100 баллов. Сумму округляем до целого.',
    sources: [
      ...cities.map(c => ['Time and Date · ' + c.name, 'https://www.timeanddate.com/sun/russia/' + c.slug + '?month=12&year=2026']),
      ['Военно-морская обсерватория США · сумерки', 'https://aa.usno.navy.mil/faq/RST_defs'],
    ],
    card: ['4 ч 54 мин', 'столько длятся гражданские сумерки в Мурманске 28 декабря 2026 года',
      'Солнце не взойдет, но с 10:22 до 15:16 будут сумерки',
      'Это на 54 минуты дольше всего светового дня в Архангельске', 'Time and Date · 28 декабря 2026'],
  }
})();
