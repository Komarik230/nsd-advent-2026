'use strict'

// Charts use the same units for the player's guess and the editorial figure.
// The first puzzle is followed by a forecast. The remaining games score directly.
const eyeQuestions = {
  0: {
    title: 'Во сколько раз вырос спрос на оформление елок?',
    deck: 'Елки на первом месте. Сравни ноябрь 2026 года с ноябрем 2025-го.',
    start: 3, min: 1, max: 10, step: 0.1, unit: 'раз',
  },
}

function eyeTarget(j) {
  return [6.4, 11600, 3][j]
}

function eyeScoring(j, r, guess) {
  if (j === 1) guess = [1600, 6100, 11600, 16100][r.price]
  if (j === 2) guess = r.correct
  if (!Number.isFinite(guess)) return r
  const answer = eyeTarget(j)
  const error = Math.abs(answer - guess)
  r.estimate = guess
  r.accuracy = Math.max(0, Math.round(100 * (1 - error / answer)))
  return r
}

function eyeLabel(j, value) {
  if (j === 0) return '×' + fmt(value)
  if (j === 1) return fmt(value) + ' ₽'
  if (j === 2) return value + ' из 3'
}

function eyeBars(j, guess, show) {
  const answer = eyeTarget(j)
  let rows = []
  if (j === 0) rows.push(['Ноябрь 2025', 1])
  const limit = eyeQuestions[j]?.max ?? 16100
  const currentLabel = 'Твоя оценка'
  rows.push([currentLabel, guess, 'myGuess'])
  if (show) rows.push([['Ноябрь 2026', 'Расчет РИА Новости'][j], answer, 'realValue'])
  return rows.map(([name, value, cls = 'pastValue']) => {
    return '<div class="eyeRow ' + cls + '"><div><span>' + name + '</span><b>' +
      eyeLabel(j, value) + '</b></div>' +
      '<div class="eyeTrack" aria-hidden="true"><i style="width:' + 100 * value / limit + '%"></i>' +
      '</div></div>'
  }).join('')
}

function eyeStage(j, value) {
  return eyeBars(j, value, false)
}

function startForecast() {
  const j = current, config = eyeQuestions[j]
  const g = game
  completion13 = false
  mode = 'game'
  g.forecasting = true
  const value = Number.isFinite(g.prediction) ? g.prediction : config.start
  g.prediction = value
  const key = 'forecastRange'
  const stepper = (sign, text) => '<button type="button" class="adjustEye" data-step="' + sign +
    '" aria-label="' + (sign < 0 ? 'Уменьшить' : 'Увеличить') + '">' + text + '</button>'
  display('<div class="game6 eyeQuestion">' + eyeKicker(j, 'На глаз') +
    '<h2 id="eyeHeading">' + config.title + '</h2><p class="eyeDeck">' + config.deck + '</p>' +
    '<div class="eyePlot"><div id="eyePlotBody">' + eyeStage(j, value) + '</div>' +
    '<div class="eyeControls">' + stepper(-1, '−') +
    '<output for="' + key + '" id="eyeAmount">' + eyeLabel(j, value) + '</output>' + stepper(1, '+') + '</div>' +
    '<input aria-labelledby="eyeHeading" type="range" id="' + key + '" min="' + config.min +
    '" max="' + config.max + '" step="' + config.step + '" value="' + value + '">' +
    '<div class="eyeEnds" aria-hidden="true"><span>' + eyeLabel(j, config.min) + '</span><span>' +
    eyeLabel(j, config.max) + '</span></div></div>' +
    actions(ctl('Сравнить с данными', 'forecastConfirm')) + '</div>')
  const slider = $('#forecastRange')
  function sync() {
    const v = slider.valueAsNumber
    g.prediction = v
    const label = eyeLabel(j, v)
    slider.setAttribute('aria-valuetext', label)
    $('#eyeAmount').value = label
    $('#eyePlotBody').innerHTML = eyeStage(j, v)
    box.querySelectorAll('.adjustEye').forEach(button => {
      button.disabled = Number(button.dataset.step) < 0 ? v <= config.min : v >= config.max
    })
    storeGame13()
  }
  slider.oninput = sync
  // The graph itself accepts touch and pointer input. The range is also keyboard accessible.
  const plot = $('#eyePlotBody')
  const move = event => {
    const rect = plot.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    slider.value = String(ratio * config.max)
    sync()
  }
  plot.onpointerdown = event => {
    if (!event.isPrimary) return
    plot.setPointerCapture(event.pointerId)
    move(event)
  }
  plot.onpointermove = event => {
    if (plot.hasPointerCapture(event.pointerId)) move(event)
  }
  box.querySelectorAll('.adjustEye').forEach(button => {
    button.onclick = () => {
      if (Number(button.dataset.step) < 0) slider.stepDown()
      else slider.stepUp()
      sync()
    }
  })
  sync()
}

function eyeKicker(j, title) {
  return '<div class="eyeKicker">' + (25 + j) + ' декабря · ' + title + '</div>'
}

function eyeOutcome(j, r) {
  const a = eyeTarget(j), v = r.estimate
  if (j === 2) return ['Ни одного совпадения', 'Один город из трех', 'Два города из трех', 'Все три города угаданы'][v]
  if (v === a) return 'Оценка совпала с данными'
  const delta = Number(Math.abs(a - v).toFixed(1))
  if (j === 0) return v > a ? 'Прогноз выше фактического роста' : 'Спрос вырос сильнее, чем в прогнозе'
  if (j === 1) return (v > a ? 'В запасе ' : 'Не хватило бы ') + fmt(delta) + ' ₽'
}

function eyeExplain(j, r) {
  if (j >= 3) return winterResult(j, r)
  const story = [
    ['Спрос на оформление елок вырос в 6,4 раза', 'На втором месте упаковка подарков. В ноябре 2026 года спрос на нее был в 4,9 раза выше, чем годом ранее.'],
    ['11 600 ₽ на стол для четверых', 'Если разделить чек на четверых, выйдет по 2 900 ₽. В расчете РИА Новости учтены цены за октябрь.'],
    ['Петербург обошел Москву и Красноярск вместе', '1 047 млн ₽ против 712 млн ₽. На графике указаны начальные суммы закупок, объявленных к 1 декабря 2026 года. Фактические расходы могут отличаться.'],
  ][j]
  const {source:name, url} = quiz[j]
  const score = Number.isInteger(r?.accuracy)
  const chart = !score ? '' : j === 2 ? cityReveal(r) : j === 0 ? rankReveal(r) : theatre.receipt(r)
  const displayScore = score ? r.accuracy + ' из 100' : 'В альбоме'
  const note = j === 2 ? 'За один город получишь 33 балла, за два — 67, за три — 100.' :
    'Берем разницу между оценкой и ответом по модулю. Делим на ответ, умножаем на 100 и вычитаем из 100. Минимум — 0 баллов. Результат округляем.'
  return '<section class="storyReveal">' + eyeKicker(j, displayScore) +
    '<h2>' + story[0] + '</h2>' +
    (chart ? '<div class="eyePlot">' + chart +
     '<div class="eyeVerdict">' + eyeOutcome(j, r) + '</div></div>' : '') +
    '<p class="eyeDeck">' + story[1] + '</p>' +
    '<div class="eyeCredits"><a target="_blank" rel="noreferrer" href="' + url + '">' + name + ' ↗</a>' +
    (score ? '<details><summary>Как считаем</summary><p>' + note + '</p></details>' : '') +
    '</div></section>'
}

function eyeSummary(rows) {
  const scores = rows.map(({j}) => state.runs?.[j]?.accuracy).filter(Number.isInteger)
  if (!scores.length) return ''
  const total = scores.reduce((s,n) => s+n,0)
  return '<div class="eyeTotal"><b>' + total + ' из ' + (scores.length * 100) +
    '</b> баллов за точность</div>'
}
