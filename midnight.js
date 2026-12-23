'use strict'

// Each successive local midnight, from UTC+12 through UTC+2, in Moscow time.
const midnightGame = (() => {
  const counts = [335978, 616570, 3241983, 2694608, 3293431, 12364796,
    1805806, 20625645, 9021167, 91087040, 1032904]
  const total = counts.reduce((sum, n) => sum + n, 0)
  let running = 0
  const timeline = counts.map((count, i) => {
    running += count
    return {
      time: String((15 + i) % 24).padStart(2, '0') + ':00',
      count, share: running * 100 / total,
    }
  })
  const answer = Math.round(timeline[8].share)
  const normalize = n => Number.isFinite(n) ? Math.min(100, Math.max(0, Math.round(n))) : 0
  const pct = n => Number(n.toFixed(2)).toString().replace('.', ',') + '%'
  const sources = [
    ['Росстат · население на 01.01.2025', 'https://rosstat.gov.ru/folder/12781'],
    ['Таблица по регионам · Мир карт', 'https://www.xn--80apggvco.xn--p1ai/chislennost-naseleniya-rossii-po-regionam-2025'],
    ['Саха(Якутия)стат · таблица 4.3', 'https://14.rosstat.gov.ru/storage/mediabank/%D0%95%D0%B6%D0%B5%D0%B3%D0%BE%D0%B4%D0%BD%D0%B8%D0%BA%202025.pdf#page=53'],
    ['Часовые зоны · ст. 5 закона № 107-ФЗ', 'https://www.consultant.ru/document/cons_doc_LAW_114656/b2707989c276b5a188e63bc41e7bcbcc18723de8/'],
  ]
  const methodology = `<details class="midnight-method"><summary>Как считали</summary>
    <p>Оценка Росстата на 1 января 2025 года по 85 регионам. В ней нет данных по ДНР, ЛНР, Запорожской и Херсонской областям. Считаем по месту постоянного жительства.</p>
    <p>Распределили жителей по 11 часовым зонам. Автономные округа учли отдельно, вычтя их из итогов по Архангельской и Тюменской областям. В Якутии сложили данные по муниципалитетам. В зоне UTC+9 живут 957 724 человека, UTC+10 — 24 408, UTC+11 — 24 429.</p>
    <p>К 23:00 в Москве полночь уже наступила в девяти зонах. На них приходится 53 999 984 из 146 119 928 жителей. Это 36,96%, или 37 окон из 100.</p>
    <p>В полночь по Москве Новый год встретят еще 91,1 млн человек. В последнем столбце — доля жителей, у которых к этому часу уже наступило 1 января.</p>
    <table><thead><tr><th>Время<br>в Москве</th><th>Жителей<br>в зоне</th><th>Всего<br>встретили</th></tr></thead>
    <tbody>${timeline.map(({time,count,share}) => `<tr><td>${time}</td><td>${count.toLocaleString('ru-RU')}</td><td>${pct(share)}</td></tr>`).join('')}</tbody></table>
    ${sources.map(([name, url]) => `<a href="${url}" rel="noopener noreferrer" target="_blank">${name} ↗</a>`).join('')}
  </details>`

  // The roof is decorative. All 100 panes beneath it are equal-size hit areas.
  const roof = `<svg class="midnight-roof" viewBox="0 0 300 48" aria-hidden="true">
    <path d="M25 42V14H43V38M251 40V18H267V40" fill="#72323b"/>
    <path d="M21 13Q21 8 26 9L46 10V16H21ZM248 18Q248 14 255 15L270 14V20H248Z" fill="#fff5da"/>
    <path d="M5 43L25 24H107L150 4L194 24H275L295 43Z" fill="#b34536"/>
    <path d="M6 40L23 22H104L150 1L196 22H278L295 40L272 28H195L150 9L107 28H27Z" fill="#fff5da"/>
    <path d="M8 41H292V47H8Z" fill="#712532"/>
    <path d="M3 42Q3 38 14 39H286Q298 38 297 43V45H3Z" fill="#ffe5c0"/>
    <circle cx="150" cy="27" r="13" fill="#591d2c"/>
    <circle cx="150" cy="27" r="10.5" fill="#ffda91"/>
    <g fill="none" stroke="#481b2c" stroke-width="2.1" stroke-linecap="round">
      <path d="M150 19V27"/><path class="hourHand" d="M150 27V21" transform="rotate(-30 150 27)"/>
    </g>
    <path d="M23 27Q75 53 130 23M170 23Q223 53 277 27" stroke="#341f27" stroke-width="2" fill="none"/>
    ${[0,1].map(side => `<g transform="${side ? 'translate(300 0) scale(-1 1)' : ''}">${[32,36,39,39,37,33].map((y,i) => `<circle cx="${33+i*17}" cy="${y}" r="2.8" fill="${['#f5c354','#9ce6c7','#fff8d5'][i%3]}"/>`).join('')}</g>`).join('')}
  </svg>`

  function panes() {
    return Array.from({length: 100}, (_, i) => {
      const style = 'grid-row:'+(10-Math.floor(i/10))+';grid-column:'+(1+i%10)
      return `<span aria-hidden="true" data-window="${i+1}" style="${style}"><i></i></span>`
    }).join('')
  }
  function render(g) {
    g.guess = normalize(g.guess)
    panel(`<div class="midnight-game">
      <div class="midnight-question">В Москве 31 декабря, 23:00. Какой процент жителей России уже встретил Новый год?</div>
      <div class="midnight-guide">Проведи пальцем по окнам. Одно окно — 1% жителей.</div>
      <div class="midnight-stage">
        <svg class="midnight-neighbours" viewBox="0 0 400 320" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#203e52" d="M0 85H28V108H55V69H110V320H0ZM400 113H376V126H357V86H311V320H400Z"/>
          <path fill="#315264" d="M0 131L14 119L34 130V180H62V151H97V320H0ZM400 162H385V132H350V180H331V320H400Z"/>
          ${Array.from({length:11},(_,i)=>`<path d="M4 ${141+15*i}h6v8H4ZM18 ${141+15*i}h6v8h-6ZM359 ${147+15*i}h6v8h-6ZM373 ${147+15*i}h6v8h-6ZM390 ${171+15*i}h6v8h-6Z" fill="${i%3===0?'#dab376':'#142f45'}"/>`).join('')}
          <path fill="#9fb4bc" d="M0 306Q34 295 114 311T292 305T400 290V320H0Z"/>
          <path fill="#f2e8cc" d="M0 304Q38 306 88 314Q221 307 312 316L400 304V320H0Z"/>
        </svg>
        <div class="midnight-building">
          ${roof}
          <div id="midnightGrid" class="midnight-windows" role="slider" aria-label="Доля жителей, у которых уже наступил Новый год" aria-valuemin="0" aria-valuemax="100" tabindex="0">${panes()}</div>
        </div>
        <div class="midnight-step">
          <button type="button" id="midnightLess" aria-label="Погасить одно окно">−</button>
          <output id="midnightValue" aria-live="polite"></output>
          <button type="button" id="midnightMore" aria-label="Зажечь одно окно">+</button>
        </div>
      </div>
      <button type="button" id="midnightConfirm" class="primary">Узнать, сколько окон загорится</button>
    </div>`, false)
    const grid = document.getElementById('midnightGrid')
    const less = document.getElementById('midnightLess')
    const more = document.getElementById('midnightMore')
    const output = document.getElementById('midnightValue')
    const confirm = document.getElementById('midnightConfirm')
    const cells = Array.from(grid.children)
    function set(n, initial = false) {
      const next = normalize(n)
      if (!initial && next === g.guess) return
      const prev = initial ? 0 : g.guess
      for (let k = Math.min(prev, next); k < Math.max(prev, next); k++) {
        const cell = cells[k]
        cell.style.setProperty('--midnight-delay', initial ? '0ms' : Math.min(175, Math.abs(k - prev)*5) + 'ms')
        cell.classList.toggle('is-lit', k < next)
      }
      g.guess = next
      grid.classList.toggle('midnight-first', initial && !next)
      output.textContent = next + '%'
      grid.setAttribute('aria-valuenow', next)
      grid.setAttribute('aria-valuetext', next + '%')
      less.disabled = next === 0
      more.disabled = next === 100
      if (!initial) storeGame13()
    }
    let pointer = null
    function select(event) {
      const b = grid.getBoundingClientRect()
      const col = Math.min(9, Math.max(0, Math.floor(10 * (event.clientX - b.left) / b.width)))
      const row = Math.min(9, Math.max(0, Math.floor(10 * (event.clientY - b.top) / b.height)))
      set((9 - row) * 10 + col + 1)
    }
    grid.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return
      pointer = e.pointerId
      grid.setPointerCapture(pointer)
      select(e)
    }
    grid.onpointermove = e => { if (pointer === e.pointerId) select(e) }
    grid.onlostpointercapture = grid.onpointercancel = grid.onpointerup = e => {
      if (pointer === e.pointerId) pointer = null
    }
    grid.onkeydown = e => {
      const moves = {ArrowRight: 1, ArrowLeft: -1, ArrowUp: 10, ArrowDown: -10, Home: -100, End: 100}
      if (!Object.hasOwn(moves, e.key)) return
      e.preventDefault()
      set(g.guess + moves[e.key])
    }
    less.onclick = () => set(g.guess - 1)
    more.onclick = () => set(g.guess + 1)
    confirm.onclick = () => { confirm.disabled = true; win() }
    set(g.guess, true)
  }

  function result(g) {
    const guess = normalize(g.guess)
    return {
      guess, estimate: guess, answer,
      accuracy: Math.max(0, Math.round(100 * (1 - Math.abs(guess - answer) / answer))),
      metric: `${guess}% · ответ ${answer}%`,
      line: 'К 23:00 по Москве Новый год наступил для 54 млн жителей.',
    }
  }

  function chart(r = {}) {
    const guess = normalize(r.guess ?? r.estimate)
    return `<div class="midnight-chart">
      <div class="hoursScene">
        <div class="hoursHouse" aria-hidden="true">${roof}<div class="midnight-windows">${panes()}</div></div>
        <div class="hoursReadout">
          <div class="hoursNow"><b></b> мск</div>
          <strong class="hoursShare"></strong>
          <div>жителей России уже встретили Новый год</div>
        </div>
      </div>
      <div class="hoursKey">Одно окно ≈ 1% жителей России</div>
      <div class="hoursControl">
        <div class="hoursRail" aria-hidden="true">${timeline.map(()=>'<i></i>').join('')}</div>
        <input type="range" id="midnightHour" min="0" max="10" step="1" value="8"
          aria-label="Время по Москве" aria-describedby="hoursHint">
        <div class="hoursLabels" aria-hidden="true"><span>15:00</span><span>20:00</span><span>01:00</span></div>
      </div>
      <div id="hoursHint">Доведи ползунок до 01:00, и начнется салют</div>
      <div class="hoursGuess">Твой прогноз на 23:00 <b>${guess}%</b></div>
    </div>`
  }

  // The scrubber changes only the view. Scores are always based on 23:00.
  function bind(root, celebrate) {
    const scene = root.querySelector('.midnight-chart')
    if (!scene) return
    const slider = scene.querySelector('input')
    const lights = [...scene.querySelectorAll('[data-window]')]
    let timer, playing = false
    function at(index, animate = true) {
      const {time, share} = timeline[index]
      const count = Math.round(share)
      const label = pct(share)
      slider.value = index
      slider.setAttribute('aria-valuetext', time + ' по Москве, Новый год встретили ' + label + ' жителей России')
      scene.querySelector('.hoursNow b').textContent = time
      scene.querySelector('.hoursShare').textContent = label
      scene.querySelector('.hourHand').setAttribute('transform', 'rotate(' + ((index-9)*30) + ' 150 27)')
      scene.style.setProperty('--hour', index * 10 + '%')
      scene.querySelectorAll('.hoursRail i').forEach((tick,k) => tick.classList.toggle('passed', k <= index))
      const before = scene.querySelectorAll('.is-lit').length
      lights.forEach((cell,k) => {
        if ((k < count) === (k < before)) return
        const delay = animate && !paused ? Math.min(390, Math.abs(k - before) * 6) : 0
        cell.style.setProperty('--midnight-delay', delay + 'ms')
        cell.classList.toggle('is-lit', k < count)
      })
    }
    function cancel() {
      clearTimeout(timer)
      playing = false
    }
    function after(delay, callback) {
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (scene.isConnected) callback()
      }, delay)
    }
    slider.onpointerdown = cancel
    slider.oninput = () => { cancel(); at(slider.valueAsNumber, false) }
    slider.onchange = () => {
      cancel()
      if (slider.valueAsNumber === 10) after(1150, celebrate)
    }
    at(8)
    return () => {
      if (playing || paused) { cancel(); celebrate(); return }
      playing = true
      scene.scrollIntoView({block:'center',behavior:'instant'})
      const advance = () => {
        const n = slider.valueAsNumber
        if (n === 10) { after(720, celebrate); return }
        after(n < 8 ? 110 : n === 8 ? 490 : 920, () => {
          at(n + 1)
          advance()
        })
      }
      advance()
    }
  }

  return {
    title: 'Огни в окнах',
    create: () => ({guess: 0}), render, result, chart, bind, sources, methodology, timeline,
    headline: 'В Москве еще 23:00, а у 37% жителей России уже январь',
    explanation: 'Последней Новый год встретит Калининградская область. В Москве к тому времени будет час ночи.',
    scoring: 'За 37 окон — 100 баллов. Ошибку в окнах делим на 37, вычитаем из единицы и умножаем на 100. Результат округляем, минимум — 0 баллов.',
    card: ['≈ 37%', 'жителей России встретят Новый год до полуночи по Москве',
      'В 23:00 по Москве 1 января уже наступит в девяти часовых зонах.',
      'К 00:00 доля вырастет до 99,3%, к 01:00 — до 100%.',
      'Росстат, 01.01.2025 · 107-ФЗ, ст. 5'],
  }
})()
