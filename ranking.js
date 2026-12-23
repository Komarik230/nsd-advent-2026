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
  ['Повар ниже упаковки', 'Елка и уборка не по соседству', 'Между елкой и поваром одна строка'],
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
  const logic = rankLabels14[g.round]
    .map((t, i) => `<div class="${check[i] ? 'yes' : ''}"><b>${check[i] ? '✓' : '○'}</b> ${t}</div>`)
    .join('')
  const hint = g.tip >= 0 ? rankTip14(g.steps) : -1
  const target = services11.indexOf(g.steps[hint])
  const msg =
    hint < 0
      ? 'Перетащи строку или нажми на нее и на новое место. Лидер — вверху.'
      : `Перемести «${foodsDay[g.steps[hint]]}» на ${target + 1}-е место.`
  const rows = g.steps
    .map(
      (v, i) => `
    <button type="button" class="row14${n === 3 ? ' done14' : ''}${i === hint ? ' rank-hint' : ''}${i === target ? ' rank-goal' : ''}"
      data-srv="${v}" aria-pressed="false" aria-label="${i + 1}-е место, ${foodsDay[v]}">
      <b aria-hidden="true">${n === 3 && !i ? '★' : i + 1}</b>
      <span class="rank-card">${service13(v)}<strong>${foodsDay[v]}</strong><i aria-hidden="true"></i></span>
    </button>`,
    )
    .join('')

  panel(
    '<div class="rank-question">' +
      quiz[0].q +
      '</div>' +
      cap('Совпало ' + n + ' из 3', 'Ходов ' + g.moves.length) +
      '<div class="wants clues14">' +
      logic +
      '</div>' +
      cue(msg) +
      '<div class="rank14" role="group" aria-label="Рейтинг услуг по росту спроса">' +
      rows +
      '</div>' +
      toolBar('', 'hintRank', 'resetRank') +
      '<div class="fine">Спрос в ноябре 2026 года к ноябрю 2025-го</div>',
  )
  if (n === 3) return finish13(0)
  bindRank14(box.querySelector('.rank14'), msg)
}

function bindRank14(board, msg) {
  const rows = Array.from(board.querySelectorAll('.row14'))
  const cards = rows.map((row) => row.querySelector('.rank-card'))
  const note = board.previousElementSibling
  const rowIndex = (event) => rows.indexOf(event.target.closest('.row14'))
  let selected = -1,
    drag = null,
    suppressClick = false

  function select(index) {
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
      index < 0 ? msg : `Строка ${index + 1} выбрана. Нажми на новое место или повторно на строку.`
  }

  function place(from, to, animate) {
    if (from === to || completion13 || !board.isConnected) return
    const previous = game.steps
    game.moves.push([from, to])
    game.steps = reorderedRank(previous, from, to)
    game.tip = -1
    const stride = rows[1].offsetTop - rows[0].offsetTop
    lift()
    const updated = box.querySelectorAll('.rank14 .row14')
    updated[to]?.focus({ preventScroll: true })
    if (!animate || paused) return
    updated.forEach((row, i) => {
      const delta = previous.indexOf(+row.dataset.srv) - i
      if (!delta) return
      row.querySelector('.rank-card').animate?.(
        [
          { transform: `translateY(${delta * stride}px)`, zIndex: i === to ? 2 : 1 },
          { transform: 'translateY(0)', zIndex: i === to ? 2 : 1 },
        ],
        { duration: 220, easing: 'ease-out' },
      )
    })
  }

  board.onclick = (e) => {
    const i = rowIndex(e)
    if (i < 0 || drag || (suppressClick && e.detail)) return
    if (selected < 0 || selected === i) select(selected === i ? -1 : i)
    else place(selected, i, true)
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
    const to = (drag.to = from + Math.round(shift / stride))
    board.classList.add('rank-dragging')
    rows[from].classList.add('rank-held')
    cards.forEach((card, i) => {
      const offset = i === from ? shift : i > from && i <= to ? -stride : i < from && i >= to ? stride : 0
      card.style.transform = `translateY(${offset}px)`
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
    clearDrag()
    if (active) place(from, to, false)
  }
  board.onpointercancel = board.onlostpointercapture = (e) => {
    if (drag?.id === e.pointerId) clearDrag()
  }
}
