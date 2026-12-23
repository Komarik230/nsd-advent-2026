'use strict'

// Charts use the same units for the player's guess and the editorial figure.
// These four tasks bridge a solved puzzle and the data behind the scene.
const eyeQuestions = {
  0: {
    title: 'Во сколько раз вырос спрос на оформление елок?',
    deck: 'Елки на первом месте. Сравни ноябрь 2026 года с ноябрем 2025-го.',
    start: 3, min: 1, max: 10, step: 0.1, unit: 'раз',
  },
  3: {
    title: 'А сколько пассажиров поедут на праздники?',
    deck: 'В твоем вагоне восемь человек. Сколько миллионов человек РЖД планируют перевезти с 25 декабря 2026 года по 10 января 2027-го в поездах дальнего следования?',
    start: 5, min: 0, max: 15, step: 0.1, unit: 'млн',
  },
  4: {
    title: 'Сколько городов перешагнули отметку +100%?',
    deck: 'Вспомни свой маршрут. Где голосовая активность в сети Билайна выросла больше чем вдвое? Сравниваем 1 января 2026 и 2025 годов.',
    start: 3, min: 0, max: 6, step: 1, unit: 'из 6',
  },
  6: {
    title: 'Сколько собрали кинотеатры за каникулы?',
    deck: 'Дострой график кассовых сборов в России. Сравниваем одни и те же 11 дней, с 1 по 11 января каждого года.',
    start: 6.9, min: 0, max: 16, step: 0.1, unit: 'млрд ₽',
  },
}

function eyeTarget(j) {
  return [6.4, 11600, 3, 7.3, linesData.filter(row => row[1] > 100).length, 36, filmRows[2][1]][j]
}

function eyeScoring(j, r, guess) {
  // 26, 27 and 30 December are already directly playable data questions.
  if (j === 1) guess = [1600, 6100, 11600, 16100][r.price]
  if (j === 2) guess = r.correct
  if (j === 5) guess = r.q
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
  if (j === 5) return value + '%'
  return fmt(value) + ' ' + eyeQuestions[j].unit
}

function eyeBars(j, guess, show) {
  const answer = eyeTarget(j)
  let rows = []
  if (j === 0) rows.push(['Ноябрь 2025', 1])
  if (j === 6) rows = filmRows.slice(0, 2).map(([year, sum]) => [String(year), sum])
  if (j === 3 && !show) rows = [['1 млн пассажиров', 1]]
  const limit = eyeQuestions[j]?.max ?? (j === 5 ? 100 : 16100)
  const currentLabel = j === 6 || j === 0 ? 'Твоя оценка' : 'Твоя оценка'
  rows.push([currentLabel, guess, 'myGuess'])
  if (show) rows.push([['Ноябрь 2026', 'Расчет РИА Новости', '', 'План РЖД', '', 'Прогноз', '2026'][j], answer, 'realValue'])
  return rows.map(([name, value, cls = 'pastValue']) => {
    const units = j === 5 ? 50 : j === 3 ? 15 : 0
    return '<div class="eyeRow ' + cls + '"><div><span>' + name + '</span><b>' +
      (j === 5 && cls === 'realValue' ? '≈ ' : '') + eyeLabel(j, value) + '</b></div>' +
      '<div class="eyeTrack" aria-hidden="true"><i style="width:' + 100 * value / limit + '%"></i>' +
      (units ? '<s style="--units:' + units + '"></s>' : '') + '</div></div>'
  }).join('')
}

function eyeSignals(count, answer = false) {
  return '<div class="eyeSignals" aria-hidden="true">' + times(6, i =>
    '<div class="' + (i < count ? (answer ? 'realSignal' : 'mySignal') : '') + '">' +
      '<i></i><i></i><i></i><i></i><i></i><i></i></div>') + '</div>'
}

function eyeStage(j, value) {
  if (j === 4) return eyeSignals(value)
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
  return '<div class="eyeKicker">' + (25 + j) + ' декабря · ' + title + (j > 2 ? ' · Эскиз' : '') + '</div>'
}

function eyeCities(r) {
  const selected = r.picks ?? []
  const ordered = towns11.map(([name, value, rank], index) => ({name, value, rank, index})).sort((a,b) => a.rank-b.rank)
  return '<div class="eyeCities"><div class="eyeUnits">Закупки, млн ₽ <span>✓ Твой выбор</span></div>' +
    ordered.map(({name, value, rank, index}) =>
      '<div class="eyeCity ' + (rank <= 3 ? 'topThree' : '') + '">' +
        '<span>' + (selected.includes(index) ? '✓ ' : '') + name + '</span><div><i style="width:' +
        (100 * value / ordered[0].value) + '%"></i></div><b>' + fmt(value) + '</b></div>'
    ).join('') + '</div>'
}

function eyeOutcome(j, r) {
  const a = eyeTarget(j), v = r.estimate
  if (j === 2) return 'Угадано городов — ' + v + ' из 3'
  if (v === a) return j === 5 ? 'Точно по прогнозу!' : 'Точно в цель!'
  const delta = Number(Math.abs(a - v).toFixed(1))
  const diff = (v > a ? 'Выше' : 'Ниже') + ' на '
  if (j === 0) return v > a ? 'Рост ниже твоей оценки' : 'Рост превзошел твою оценку'
  if (j === 1) return (v > a ? 'В запасе ' : 'Не хватило бы ') + fmt(delta) + ' ₽'
  if (j === 3) return diff + fmt(Math.round(delta * 1000000)) + ' пассажиров'
  if (j === 4) return (v > a ? 'Лишних городов — ' : 'Не хватило городов — ') + delta
  return diff + fmt(delta) + (j === 5 ? ' п. п.' : ' млрд ₽')
}

function eyeExplain(j, r) {
  const story = [
    ['Спрос на оформление елок вырос в 6,4 раза', 'Упаковка подарков на втором месте. Спрос на нее вырос в 4,9 раза. Сравниваем ноябрь 2026 года с ноябрем 2025-го.'],
    ['11 600 ₽ на стол для четверых', 'Это 2 900 ₽ на человека, если делить поровну. РИА Новости оценило стоимость продуктов по статистике за октябрь.'],
    ['Петербург обошел Москву и Красноярск вместе', '1 047 млн ₽ против 712 млн ₽. Это начальные суммы объявленных закупок на 1 декабря 2026 года. Фактические расходы могут отличаться.'],
    ['Восемь мест заняты. А в планах РЖД 7,3 млн пассажиров', 'Это около 429 тысяч в день, если разделить план поровну на 17 дней с 25 декабря 2026 года по 10 января 2027-го.'],
    ['Только два города из шести', 'В Назрани голосовая активность выросла на 119%, в Грозном — на 110%. Билайн сравнил 1 января 2026 и 2025 годов.'],
    ['На декабрь приходится примерно 18 мандаринов из 50', 'Россельхозбанк прогнозирует на декабрь 2026 года около 400 тыс. тонн из 1,1 млн тонн за год. Это примерно 36%.'],
    ['За 11 дней в кино потратили 10,3 млрд ₽', 'С 1 по 11 января 2026 года кинотеатры России собрали на 3,4 млрд ₽ больше, чем за те же дни 2025-го.'],
  ][j]
  const [name, url] = j < 3 ? [quiz[j].source, quiz[j].url] : draft[j - 3].slice(3,5)
  const score = Number.isInteger(r?.accuracy)
  const chart = !score ? '' : j === 2 ? eyeCities(r) : j === 4 ?
    '<div class="eyePair"><span>Твоя оценка · ' + eyeLabel(j, r.estimate) + '</span>' +
    eyeSignals(r.estimate) + '<span>По данным Билайна · 2 из 6</span>' + eyeSignals(2, true) + '</div>' :
    eyeBars(j, r.estimate, true)
  const displayScore = score ? r.accuracy + ' из 100' : 'В альбоме'
  const note = j === 2 ? 'За каждый верно выбранный город даем треть от 100 баллов. Итог округляем.' :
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
    '</b> за точность догадок</div>'
}
