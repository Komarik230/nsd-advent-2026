// 25 декабря. Порядок услуг хранится отдельно от неподвижных номеров мест.
function startRank14(reset = false) {
  const sets = [
    [3, 2, 0, 1],
    [3, 1, 0, 2],
    [0, 2, 3, 1],
    [3, 0, 1, 2],
  ]
  const round = reset ? game.round : ((state.runs?.[0]?.round ?? -1) + 1) % sets.length
  game = { steps: sets[round].slice(), round, moves: [], tip: -1, used: false }
  lift()
}

const rankLabels14 = [
  ['Между елкой и поваром одна строка', 'Упаковка сразу под елкой', 'Уборка ниже упаковки'],
  ['Уборка сразу под поваром', 'Между упаковкой и уборкой одна строка', 'Елка выше повара'],
  ['Повар ниже упаковки', 'Елка и уборка не рядом', 'Между елкой и поваром одна строка'],
  ['Уборка ниже повара', 'Елка выше повара', 'Между упаковкой и уборкой одна строка'],
]

function rankChecks14(s, round = 0) {
  const c = s.indexOf(0),
    e = s.indexOf(1),
    w = s.indexOf(2),
    b = s.indexOf(3)
  return [
    [Math.abs(c - e) === 2, w === e + 1, b > w],
    [b === c + 1, Math.abs(w - b) === 2, e < c],
    [c > w, Math.abs(e - b) > 1, Math.abs(c - e) === 2],
    [b > c, e < c, Math.abs(w - b) === 2],
  ][round]
}

function reorderedRank(steps, from, to) {
  const next = steps.slice()
  next.splice(to, 0, next.splice(from, 1)[0])
  return next
}

function rankTip14(steps) {
  // Если решение в одном ходе, не заставляем игрока двигать остальные строки.
  const last = steps.findIndex(
    (v, i) =>
      i !== services11.indexOf(v) &&
      reorderedRank(steps, i, services11.indexOf(v)).every((id, k) => id === services11[k]),
  )
  if (last >= 0) return last
  const first = services11.findIndex((v, i) => v !== steps[i])
  return first < 0 ? -1 : steps.indexOf(services11[first])
}

function lift() {
  const g = game
  const check = rankChecks14(g.steps, g.round)
  const n = check.filter(Boolean).length
  // Show one unresolved condition at a time. If a move undoes a previous
  // condition, it goes back into the rotation. The full list stays available.
  const active = [0, 1, 2].map(i => (i + (g.clue14 || 0)) % 3).find(i => !check[i])
  g.clue14 = active ?? 0
  const logic = rankLabels14[g.round]
    .map((t, i) => `<li class="${check[i] ? 'yes' : ''}"><span role="img" aria-label="${check[i] ? 'Выполнено' : 'Пока нет'}"></span>${t}</li>`)
    .join('')
  const hint = g.tip >= 0 ? rankTip14(g.steps) : -1
  const target = services11.indexOf(g.steps[hint])
  const msg =
    hint < 0
      ? 'Перетащи строку или нажми на нее.'
      : `Поставь «${foodsDay[g.steps[hint]]}» на ${target + 1}-е место.`
  const rows = g.steps
    .map(
      (v, i) => `
    <button type="button" class="row14${n === 3 ? ' done14' : ''}${i === hint ? ' rank-hint' : ''}${i === target ? ' rank-goal' : ''}"
      data-srv="${v}" aria-pressed="false" aria-label="${i + 1}-е место, ${foodsDay[v]}">
      <b aria-hidden="true">${i + 1}</b>
      <span class="rank-card"><span class="rank-cut">${service13(v)}</span><strong>${foodsDay[v]}</strong><svg aria-hidden="true" viewBox="0 0 20 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 7 10 2l5 5M3 12h14M5 17l5 5 5-5"/></svg></span>
    </button>`,
    )
    .join('')

  panel(
    '<div class="rank-question">' +
      quiz[0].q +
      '</div>' +
      `<div class="rank-guide">
        <details class="rank-notes">
          <summary><span class="rank-count" role="status">Выполнено <b>${n} из 3</b></span>
            <span class="rank-all">Все условия</span>
          </summary>
          <ul class="clues14">${logic}</ul>
        </details>
        <div class="rank-one" role="status">${active === undefined ? 'Рейтинг собран!' : rankLabels14[g.round][active]}</div>
      </div>` +
      cue(msg) +
      '<div class="rank14' + (!g.moves.length && !g.used ? ' rank-demo' : '') + '" role="group" aria-label="Рейтинг услуг по росту спроса, лидер сверху">' +
      rows +
      '</div>' +
      toolBar('', 'hintRank', 'resetRank') +
      '<div class="fine">Сравниваем ноябрь 2026 года с ноябрем 2025-го.</div>',
  )
  if (n === 3) return finish13(0)
  bindRank14(box.querySelector('.rank14'), msg)
}

function bindRank14(board, msg) {
  const rows = Array.from(board.querySelectorAll('.row14'))
  const cards = rows.map((row) => row.querySelector('.rank-card'))
  const note = board.previousElementSibling
  const rowIndex = (event) => rows.indexOf(event.target.closest('.row14'))
  const moving = !paused && !matchMedia('(prefers-reduced-motion: reduce)').matches
  function tick() {
    if (!moving || !launch.inside) return
    const app = window.Telegram?.WebApp
    if (app?.isVersionAtLeast?.('6.1')) app.HapticFeedback?.selectionChanged?.()
  }
  let selected = -1,
    drag = null,
    suppressClick = false

  function select(index) {
    if (index >= 0) tick()
    selected = index
    board.classList.toggle('rank-chosen', index >= 0)
    rows.forEach((row, i) => {
      row.setAttribute('aria-pressed', String(index === i))
      const label = `${i + 1}-е место, ${foodsDay[game.steps[i]]}`
      row.setAttribute(
        'aria-label',
        index < 0
          ? label
          : index === i
            ? label + ', снять выбор'
            : `Переместить «${foodsDay[game.steps[index]]}» на ${label}`,
      )
    })
    note.textContent =
      index < 0 ? msg : 'Теперь нажми на нужное место.'
  }

  function place(from, to) {
    if (from === to || completion13 || !board.isConnected) return
    const previous = game.steps
    // Measure the paper itself. A dragged card can be halfway between two slots.
    const before = moving && cards.map(card => card.getBoundingClientRect())
    game.moves.push([from, to])
    game.steps = reorderedRank(previous, from, to)
    game.clue14 = (game.clue14 + 1) % 3
    game.tip = -1
    if (!drag?.active) tick()
    lift()
    const updated = box.querySelectorAll('.rank14 .row14')
    updated[to]?.focus({ preventScroll: true })
    if (previous[from] === 3 && to === 0 && !completion13) {
      const cat = box.querySelector('.pet11')
      if (cat) pingPet(cat)
    }
    if (!moving) return
    updated.forEach((row, i) => {
      const card = row.querySelector('.rank-card')
      const old = before[previous.indexOf(+row.dataset.srv)]
      const rect = card.getBoundingClientRect()
      const y = old.top + old.height / 2 - rect.top - rect.height / 2
      if (i !== to && Math.abs(y) < .5) return
      const start = `translateY(${y}px)`
      const hand = i === to
      const frames = hand ? [
        { transform: start + ' scale(1.025) rotate(-1deg)', zIndex: 4 },
        { transform: 'translateY(1px) scale(.99)', zIndex: 4, offset: .78 },
        { transform: 'none', zIndex: 4 },
      ] : [{ transform: start }, { transform: 'none' }]
      card.animate?.(frames, {
        duration: hand ? (drag?.active ? 185 : 300) : 180,
        easing: 'cubic-bezier(.22,.74,.29,1)',
      })
    })
  }

  board.onclick = (e) => {
    board.classList.remove('rank-demo')
    const i = rowIndex(e)
    if (i < 0 || drag || (suppressClick && e.detail)) return
    if (selected < 0 || selected === i) select(selected === i ? -1 : i)
    else place(selected, i)
  }

  board.onkeydown = (e) => {
    const i = rowIndex(e)
    if (e.key === 'Escape' && (selected >= 0 || drag)) {
      e.stopPropagation()
      clearDrag()
      select(-1)
    }
    if (i < 0 || drag) return
    const next = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: rows.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    rows[next]?.focus()
  }

  board.onpointerdown = (e) => {
    const from = rowIndex(e)
    if (from < 0 || !e.isPrimary || e.button !== 0 || drag) return
    board.classList.remove('rank-demo')
    suppressClick = false
    const start = rows[from].getBoundingClientRect()
    drag = {
      id: e.pointerId,
      from,
      to: from,
      startY: e.clientY,
      stride: rows[1].getBoundingClientRect().top - rows[0].getBoundingClientRect().top,
      first: rows[0].getBoundingClientRect().top - start.top,
      active: false,
    }
    rows[from].setPointerCapture(e.pointerId)
  }

  function preview(e) {
    if (drag?.id !== e.pointerId) return
    const dy = e.clientY - drag.startY
    if (!drag.active && Math.abs(dy) < 7) return
    drag.active = suppressClick = true
    const { from, stride, first } = drag
    const shift = Math.max(first, Math.min(first + stride * (rows.length - 1), dy))
    const to = from + Math.round(shift / stride)
    if (drag.to !== to) tick()
    drag.to = to
    board.classList.add('rank-dragging')
    rows[from].classList.add('rank-held')
    cards.forEach((card, i) => {
      const offset = i === from ? shift : i > from && i <= to ? -stride : i < from && i >= to ? stride : 0
      const lift = i === from && moving ? ' scale(1.025) rotate(-1deg)' : ''
      card.style.transform = `translateY(${offset}px)` + lift
      rows[i].classList.toggle('rank-drop', i === to)
    })
  }

  function clearDrag() {
    if (!drag) return
    drag = null
    board.classList.remove('rank-dragging')
    rows.forEach((row, i) => {
      row.classList.remove('rank-held', 'rank-drop')
      cards[i].style.removeProperty('transform')
    })
  }

  board.onpointermove = preview
  board.onpointerup = (e) => {
    if (drag?.id !== e.pointerId) return
    preview(e)
    const { from, to, active } = drag
    if (active) place(from, to)
    clearDrag()
  }
  board.onpointercancel = board.onlostpointercapture = (e) => {
    if (drag?.id === e.pointerId) clearDrag()
  }
}

// One scale from 0 to ×10. The forecast belongs to the tree service alone.
function rankReveal(r) {
  const max = eyeQuestions[0].max
  const facts = [eyeTarget(0), 4.9, 1.8, 1.4]
  const position = value => 100 * value / max + '%'
  const forecast = `<div class="rank-mine" style="--prediction:${position(r.estimate)}">
      <span>Твоя оценка для елки <b>${eyeLabel(0, r.estimate)}</b></span>
    </div>`
  const rows = services11.map((service, i) => {
    const value = facts[i]
    return `<div class="rank-fact" data-srv="${service}" style="--arrival:${i * 85 + 160}ms">
      <span class="rank-cut">${service13(service)}</span>
      <div>
        <div class="rank-label"><span>${foodsDay[service]}</span><b>${eyeLabel(0, value)}</b></div>
        <div class="eyeTrack"><i aria-hidden="true" style="width:${position(value)}"></i>${i === 0 ? forecast : ''}</div>
      </div>
    </div>`
  }).join('')
  return `<div class="rank-reveal">
    <div class="eyeUnits">Спрос в ноябре 2026 года к ноябрю 2025-го</div>
    ${rows}</div>`
}
