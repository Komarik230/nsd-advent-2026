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

  function render(g) {
    const ticks = Array.from({length:15}, (_, i) => {
      const n = -50 + i * 5
      return `<i style="bottom:${position(n)}">${i % 2 ? '' : temp(n)}</i>`
    }).join('')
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
        ${flake}
        <div class="frost-pad">
          <div class="frost-gauge">
            <div class="frost-ticks">${ticks}</div>
            <div class="frost-glass"><div class="frost-liquid"></div></div>
            <div class="frost-bulb"></div>
            <div class="frost-handle frost-high" id="frostHigh" role="slider" tabindex="0" aria-label="Максимум 31 декабря 1925 года" aria-orientation="vertical"></div>
            <div class="frost-handle frost-low" id="frostLow" role="slider" tabindex="0" aria-label="Минимум 31 декабря 1978 года" aria-orientation="vertical"></div>
          </div>
        </div>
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
      if (next === g[k]) return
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
    return `<div class="frost-results">
      ${keys.map(k => `<div class="frost-reading frost-${k}">
        <div><b>${years[k]} год</b><strong>${temp(actual[k])}C</strong></div>
        <div class="frost-line">
          <i style="left:${position(Math.min(actual[k],r[k]))};width:${Math.abs(actual[k]-r[k])*100/70}%"></i>
          <span style="left:${position(actual[k])}"></span>
          <em style="left:${position(r[k])}"></em>
        </div>
        <div class="frost-axis"><span>−50°</span><span>0°</span><span>+20°</span></div>
        <div class="frost-guess">Твоя отметка ${temp(r[k])}C</div>
      </div>`).join('')}
    </div>`
  }

  return {
    title:'Градус праздника',
    create:() => ({high:0,low:-20}), render, result, chart,
    headline:'Между рекордами тепла и холода — 43 °C',
    explanation:'31 декабря 1925 года в Москве была оттепель. А 53 года спустя в тот же день температура опустилась почти до −38 °C. Оба рекорда — за время наблюдений с 1879 года.',
    scoring:'Сравниваем с округленными рекордами +5 и −38 °C. За каждый градус ошибки на любой отметке вычитаем 1 балл из 100. Минимум — 0.',
    sources:[['Центральное УГМС','https://cugms.ru/istoricheskaya-spravka-o-pogode-v-moskve-na-novyj-god/']],
    card:['43 °C','Разница между рекордами тепла и холода 31 декабря в Москве',
      '31 декабря 1925 года воздух прогрелся до +5,1 °C',
      '31 декабря 1978 года температура опустилась до −37,9 °C','Центральное УГМС'],
  }
})()
