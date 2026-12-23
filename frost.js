'use strict'

// 29 декабря. Суточные экстремумы в московском ряду наблюдений с 1879 года.
const frostGame = (() => {
  const actual = {high: 5.1, low: -37.9}
  const labels = {high: 'Максимум', low: 'Минимум'}
  const years = {high: 1925, low: 1978}
  const keys = ['high', 'low']
  const temp = n => (n > 0 ? '+' : n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',') + '°'
  const position = n => (n + 50) * 100 / 70 + '%'
  const flake = `<svg aria-hidden="true" class="frost-flake" viewBox="-42 -42 84 84">
    ${Array.from({length:6}, (_, i) => `<g transform="rotate(${i * 60})">
      <path d="M0 -41L3 -32L2 -23L11 -29L10 -23L3 -16L3 -10L13 -15L11 -10L0 0L-11 -10L-13 -15L-3 -10L-3 -16L-10 -23L-11 -29L-2 -23L-3 -32Z" fill="#9adbd0"/>
      <path d="M0 -41L3 -32L2 -23L11 -29L10 -23L3 -16L3 -10L13 -15L11 -10L0 0Z" fill="#fff5da"/>
    </g>`).join('')}</svg>`

  const ticks = Array.from({length:15}, (_, i) => {
      const n = -50 + i * 5
      return `<i style="bottom:${position(n)}">${i % 2 ? '' : temp(n)}</i>`
    }).join('')
  const ice = value => Math.max(0, Math.min(1, (4 - value) / 42))
  const crystals = `<svg class="frost-pane" aria-hidden="true" viewBox="0 0 300 325" preserveAspectRatio="none">
    ${[0,1,2,3].map(i=>`<g transform="translate(${i%2?300:0} ${i>1?325:0}) scale(${i%2?-.88:.55} ${(i>1?-1:1)*(i%2?.88:.55)})">
      <path d="M0 94L4 57 11 68 7 37 15 43 12 27 34 39 22 17 58 20 47 10 101 0H0Z" fill="#9adbd0" opacity=".3"/>
      ${[8,30,58,80].map((a,j)=>`<g transform="rotate(${a}) scale(${j%2?.66:1})">
        <path d="M0 -3L88 0 0 2Z" fill="#c8faf1"/>
        ${Array.from({length:6},(_,n)=>`<path transform="translate(${10+n*10} 0) scale(${1-n*.125})" d="M0 0L23 -21 16 -12 23 -13 13 -9 4 0 17 10 26 10 20 12 28 20Z" fill="#d3fff2"/>`).join('')}
      </g>`).join('')}
    </g>`).join('')}
  </svg>`

  const thermometer = handles => `<div class="frost-pad">
      <div class="frost-gauge">
        <div class="frost-ticks">${ticks}</div>
        <div class="frost-glass"><div class="frost-liquid"><i></i><i></i></div></div>
        <div class="frost-bulb"></div>
        ${handles}
      </div>
    </div>`

  function render(g) {
    const controls = keys.map(k => `
      <div class="frost-choice frost-${k}">
        <span>${years[k]} год</span>
        <b>${labels[k]}</b>
        <output>${temp(g[k])}</output>
        <div>${[-1, 1].map(delta => `<button type="button" aria-label="${labels[k]}, ${delta < 0 ? 'уменьшить' : 'увеличить'} на градус" data-frost-step="${k}:${delta}">${delta < 0 ? '−' : '+'}</button>`).join('')}</div>
      </div>`).join('')
    panel(`<section class="frost-game">
      <div class="frost-ask">Какими были рекорды тепла и холода 31 декабря в Москве?</div>
      <div class="frost-instruction">Передвинь обе отметки или нажимай на&nbsp;−&nbsp;и&nbsp;+. Округляй до целых градусов.</div>
      <div class="frost-stage">
        ${flake}${crystals}
        ${thermometer(keys.map(k => `<div class="frost-handle frost-${k}" id="${k==='high'?'frostHigh':'frostLow'}" role="slider" tabindex="0" aria-label="${labels[k]} 31 декабря ${years[k]} года" aria-orientation="vertical"></div>`).join(''))}
        <div class="frost-controls">${controls}</div>
      </div>
      <button type="button" class="primary" id="frostCheck">Проверить</button>
    </section>`)
    const root = document.querySelector('.frost-game')
    const pad = root.querySelector('.frost-pad')
    const gauge = pad.querySelector('.frost-gauge')
    const bounds = k => k === 'high' ? [g.low + 1, 20] : [-50, g.high - 1]
    const handles = {}
    const buttons = root.querySelectorAll('[data-frost-step]')
    function update() {
      root.style.setProperty('--rimIce', ice(g[g.active || 'low']))
      for (const k of keys) {
        const [min, max] = bounds(k)
        const el = handles[k]
        el.setAttribute('aria-valuemin', min)
        el.setAttribute('aria-valuemax', max)
        el.setAttribute('aria-valuenow', g[k])
        el.setAttribute('aria-valuetext', temp(g[k]) + 'C')
        el.style.bottom = position(g[k])
        root.querySelector('.frost-' + k + ' output').textContent = temp(g[k])
        gauge.style.setProperty('--' + k, position(g[k]))
      }
      buttons.forEach(b => {
        const [k, delta] = b.dataset.frostStep.split(':')
        const [min, max] = bounds(k)
        b.disabled = delta === '1' ? g[k] >= max : g[k] <= min
      })
    }
    function change(k, value) {
      const [min, max] = bounds(k)
      const next = Math.max(min, Math.min(max, Math.round(value)))
      if (next === g[k] && g.active === k) return
      g.active = k
      g[k] = next
      update()
      storeGame13()
    }
    for (const k of keys) {
      const el = handles[k] = gauge.querySelector('.frost-' + k)
      el.onkeydown = e => {
        const [min, max] = bounds(k)
        const dir = {ArrowUp:1, ArrowDown:-1, ArrowLeft:-1, ArrowRight:1, PageUp:5, PageDown:-5}
        if (dir[e.key] === undefined && e.key !== 'Home' && e.key !== 'End') return
        e.preventDefault()
        change(k, e.key === 'Home' ? min : e.key === 'End' ? max : g[k] + dir[e.key])
      }
    }
    buttons.forEach(b => b.onclick = () => {
      const [k, delta] = b.dataset.frostStep.split(':')
      change(k, g[k] + Number(delta))
    })
    let drag
    const degrees = e => {
      const rect = gauge.getBoundingClientRect()
      return (rect.bottom - e.clientY) * 70 / rect.height - 50
    }
    pad.onpointerdown = e => {
      if (drag || !e.isPrimary || e.button !== 0) return
      const value = degrees(e)
      const direct = e.target.closest('.frost-handle')
      const k = direct ? (direct === handles.high ? 'high' : 'low') :
        (value >= (g.high + g.low) / 2 ? 'high' : 'low')
      drag = {k, id:e.pointerId, offset:direct ? g[k] - value : 0}
      pad.setPointerCapture(e.pointerId)
      handles[k].classList.add('frost-moving')
      if (!direct) change(k, value)
    }
    pad.onpointermove = e => {
      if (drag?.id === e.pointerId) change(drag.k, degrees(e) + drag.offset)
    }
    pad.onpointerup = pad.onpointercancel = pad.onlostpointercapture = e => {
      if (drag?.id !== e.pointerId) return
      if (e.type === 'pointerup') change(drag.k, degrees(e) + drag.offset)
      handles[drag.k].classList.remove('frost-moving')
      drag = null
    }
    update()
    root.querySelector('#frostCheck').onclick = () => win()
  }

  function result(g) {
    const error = keys.reduce((sum, k) => sum + Math.abs(g[k] - Math.round(actual[k])), 0)
    return {
      high:g.high, low:g.low, accuracy:Math.max(0, 100 - error),
      metric:error ? 'Сумма ошибок — ' + error + '°' : 'Оба рекорда угаданы!',
      line:'Между рекордами 31 декабря — 43 °C',
    }
  }

  function chart(r) {
    const readings = keys.map(k=>`
      <div class="frost-marker frost-${k}" style="bottom:${position(actual[k])};--start:${position(r[k])}"></div>
      <div class="frost-shadow frost-${k}" style="bottom:${position(r[k])}"></div>`).join('')
    const style = keys.map(k => `--${k}:${position(actual[k])};--from-${k}:${position(r[k])}`).join(';')
    return `<div class="frost-stage frost-results" style="${style};--rimIce:${ice(actual.low)}">
      ${crystals}${thermometer(readings)}
      <div class="frost-controls">${keys.map(k => `<div class="frost-choice frost-${k}">
        <span>${years[k]} год</span><b>${labels[k]}</b>
        <strong>${temp(actual[k])}C</strong>
        <span class="frost-guess">Твоя отметка<br>${temp(r[k])}C</span>
      </div>`).join('')}</div>
    </div>`
  }

  return {
    title:'Градус праздника',
    create:() => ({high:0,low:-20}), render, result, chart,
    headline:'Между рекордами тепла и холода — 43 °C',
    explanation:'31 декабря 1925 года в Москве была оттепель. А 53 года спустя в тот же день температура опустилась почти до −38 °C. Оба рекорда — за время наблюдений с 1879 года.',
    scoring:'Сравниваем с округленными рекордами +5 и −38 °C. За каждый градус ошибки на любой отметке вычитаем 1 балл из 100. Минимум — 0.',
    sources:[['Центральное УГМС','https://cugms.ru/istoricheskaya-spravka-o-pogode-v-moskve-na-novyj-god/']],
    card:['43 °C','Разница между рекордами тепла и холода 31 декабря в Москве',
      '31 декабря 1925 года воздух прогрелся до +5,1 °C',
      '31 декабря 1978 года температура опустилась до −37,9 °C','Центральное УГМС'],
  }
})()
