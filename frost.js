'use strict'

// 29 декабря. Суточные экстремумы в московском ряду наблюдений с 1879 года.
const frostGame = (() => {
  const actual = {high: 5.1, low: -37.9}
  const labels = {high: 'Максимум', low: 'Минимум'}
  const years = {high: 1925, low: 1978}
  const keys = ['high', 'low']
  const temp = n => (n > 0 ? '+' : n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',') + '°'
  const celsius = n => temp(n).replace('°', ' °C')
  const position = n => (n + 50) * 100 / 70 + '%'
  // Cut paper skyline sits below the lowest reading, clear of the tick marks.
  const street = `<svg aria-hidden="true" class="frost-street" viewBox="0 0 360 65" preserveAspectRatio="none">
    <path d="M0 25H16V15H32V30H55V20H62V13H66V20H97V21H114V31H131V21H141V9H152V18H172V27H182V14H207V20H241V31H261V23H288V16H299V5H306V12H320V22H339V11H360V65H0Z" fill="#326071"/>
    <path d="M0 31H24V27H45V37H84V30H110V44H149V30H165V22H169V30H210V27H215V17H218V27H233V36H268V29H290V24H310V43H328V25H360V65H0Z" fill="#1e4554"/>
    ${[[-10,28,63],[43,38,51],[104,42,49],[144,26,52],[202,38,38],[233,34,55],[276,42,47],[310,24,61]].map(([x,y,w],i)=>`
      <g transform="translate(${x} ${y})">
        <path d="M0 0H${w}V45H0Z" fill="${i%3===0?'#874040':'#103540'}"/>
        <path d="M0 0L6 -8H${w-9}L${w} 0Z" fill="#102b37"/>
        <path d="M0 -1L6 -9H${w-9}L${w-5} -5L${w-9} -6H7Z" fill="#cadae0"/>
        ${Array.from({length:Math.floor(w/11)},(_,j)=>`<path d="M${5+11*j} 5h5v9h-5Z" fill="${(j+i)%3?'#ffc475':'#487080'}"/>`).join('')}
      </g>`).join('')}
    <path d="M0 58Q69 52 113 59Q220 66 302 51Q334 50 360 54V65H0Z" fill="#bedbd9"/>
    <path d="M0 60Q140 67 219 61Q310 56 360 57V65H0Z" fill="#fff7e6"/>
  </svg>`

  const ticks = Array.from({length:15}, (_, i) => {
      const n = -50 + i * 5
      return `<i style="bottom:${position(n)}">${i % 2 ? '' : temp(n)}</i>`
    }).join('')
  const ice = value => Math.max(0, Math.min(1, (4 - value) / 42))
  const winterSky = `<svg class="frost-snowfall" aria-hidden="true" viewBox="0 0 310 380" preserveAspectRatio="none">
    ${Array.from({length:48},(_,i)=>`<circle cx="${(117*i+23)%313}" cy="${(53*i+30)%359}" r="${i%4===0?1.7:1}"/>`).join('')}
  </svg>`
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
        <div class="frost-caption"><b>${labels[k]}</b><span>${years[k]}<i> год</i></span></div>
        <output>${celsius(g[k])}</output>
        <div>${[-1, 1].map(delta => `<button type="button" aria-label="${labels[k]}, ${delta < 0 ? 'уменьшить' : 'увеличить'} на градус" data-frost-step="${k}:${delta}">${delta < 0 ? '−' : '+'}</button>`).join('')}</div>
      </div>`).join('')
    panel(`<section class="frost-game">
      <div class="frost-ask">Угадай рекорды тепла и холода в Москве 31&nbsp;декабря.</div>
      <div class="frost-instruction">Сдвинь обе метки на термометре.</div>
      <div class="frost-stage">
        ${winterSky}${street}${crystals}
        ${thermometer(keys.map(k => `<div class="frost-handle frost-${k}" id="${k==='high'?'frostHigh':'frostLow'}" role="slider" tabindex="0" aria-label="${labels[k]} 31 декабря ${years[k]} года" aria-orientation="vertical"></div>`).join(''))}
        <div class="frost-controls">${controls}</div>
      </div>
      <button type="button" class="primary" id="frostCheck">Открыть архив погоды</button>
    </section>`)
    const root = document.querySelector('.frost-game')
    const pad = root.querySelector('.frost-pad')
    const gauge = pad.querySelector('.frost-gauge')
    const bounds = k => k === 'high' ? [g.low + 1, 20] : [-50, g.high - 1]
    const handles = {}
    const buttons = root.querySelectorAll('[data-frost-step]')
    function update() {
      root.style.setProperty('--rimIce', ice(g[g.active || 'low']))
      root.dataset.active = g.active || ''
      for (const k of keys) {
        const [min, max] = bounds(k)
        const el = handles[k]
        el.setAttribute('aria-valuemin', min)
        el.setAttribute('aria-valuemax', max)
        el.setAttribute('aria-valuenow', g[k])
        el.setAttribute('aria-valuetext', celsius(g[k]))
        el.style.bottom = position(g[k])
        root.querySelector('.frost-' + k + ' output').textContent = celsius(g[k])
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
      root.dataset.active = k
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
    const spread = actual.high - actual.low
    const measure = `<div class="frost-range" aria-label="Разница между рекордами"><span>${spread} °C</span></div>`
    const readings = keys.map(k=>`
      <div class="frost-marker frost-${k}" style="bottom:${position(actual[k])};--start:${position(r[k])}"></div>
      <div class="frost-shadow frost-${k}" style="bottom:${position(r[k])}"></div>`).join('')
    const style = keys.map(k => `--${k}:${position(actual[k])};--from-${k}:${position(r[k])}`).join(';')
    return `<div class="frost-stage frost-results" style="${style}" data-near="${r.high-r.low < 4}">
      ${street}${thermometer(readings + measure)}
      <div class="frost-controls">${keys.map(k => `<div class="frost-choice frost-${k}">
        <span>${years[k]} год</span><b>${labels[k]}</b>
        <strong>${celsius(actual[k])}</strong>
        <span class="frost-guess">Твой ответ<br>${celsius(r[k])}</span>
      </div>`).join('')}</div>
    </div>`
  }

  return {
    title:'Мороз и оттепель',
    create:() => ({high:0,low:-20}), render, result, chart,
    headline:'Разница между рекордами в Москве — 43 °C',
    explanation:'За все годы наблюдений с 1879-го самое теплое 31 декабря в Москве выдалось в 1925 году. Ровно 53 года спустя ударил мороз почти в 38 градусов.',
    scoring:'Округляем рекорды до +5 и −38 °C. За каждый градус ошибки снимаем балл из 100. Ниже нуля счет не опустится.',
    sources:[['Центральное УГМС','https://cugms.ru/istoricheskaya-spravka-o-pogode-v-moskve-na-novyj-god/']],
    card:['43 °C','Разница между рекордами тепла и холода 31 декабря в Москве',
      '31 декабря 1925 года воздух прогрелся до +5,1 °C',
      '31 декабря 1978 года температура опустилась до −37,9 °C','Центральное УГМС'],
  }
})()
