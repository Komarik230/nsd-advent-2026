'use strict'

// Ссылка передает день и очки. Результат из нее не записываем в личную статистику.
const {duelIntro, duelCompare, duelActions} = (() => {
  const params = new URLSearchParams(location.search)
  const days = params.getAll('day'), scores = params.getAll('duel')
  const challenge = days.length === 1 && scores.length === 1 &&
    /^(?:2[5-9]|3[01])$/.test(days[0]) && /^(?:0|[1-9][0-9]?|100)$/.test(scores[0])
    ? {index: Number(days[0]) - 25, score: Number(scores[0])} : null
  // Only prior scores travel with a challenge. No names, ids or Telegram launch data.
  const history = params.getAll('chain')
  const prior = history.length === 1 && /^(?:[0-9]|[1-9][0-9]|100)(?:\.(?:[0-9]|[1-9][0-9]|100)){0,18}$/.test(history[0])
    ? history[0].split('.').map(Number) : []
  function groupScores(j) {
    return challenge?.index === j ? [...prior, challenge.score] : []
  }
  const validDay = j => Number.isInteger(j) && j >= 0 && j < 7
  const points = j => {
    const n = validDay(j) && state.runs?.[j]?.accuracy
    return Number.isInteger(n) && n >= 0 && n <= 100 ? n : null
  }

  function invitation(j, score) {
    const local = /^(?:localhost|127\.0\.0\.1|\[::1\])$|\.(?:localhost|local)$/.test(location.hostname)
    const url = new URL(location.protocol === 'https:' && !local
      ? location.origin + location.pathname.replace(/\/(?:index|playtest)\.html$/, '/')
      : 'https://komarik230.github.io/nsd-advent-2026/')
    url.searchParams.set('day', j + 25)
    url.searchParams.set('duel', score)
    const chain = groupScores(j).slice(-19)
    if (chain.length) url.searchParams.set('chain', chain.join('.'))
    const line = storyLines(j,score).join(' ').replace(/([^!.?])$/, '$1.')
    const text = `${line} У меня ${score} из 100. ${eyeHooks[j].join(' ')}` + (chain.length ? ' Теперь твоя очередь.' : '')
    return {text, url: url.href}
  }

  function duelIntro(j) {
    if (!challenge || challenge.index !== j) return ''
    return `<div class="duelIntro">${prior.length ? 'В эстафете ход за тобой. ' : ''}У друга ${challenge.score} из 100.</div>`
  }

  function duelCompare(j) {
    if (!challenge || challenge.index !== j) return ''
    const own = points(j), other = challenge.score
    if (own === null) return ''
    const verdict = own === other ? 'Ничья' : own > other ? 'Твой ответ точнее' : 'Друг ответил точнее'
    const group = groupScores(j)
    const less = group.filter(v=>v<own).length
    const tied = group.filter(v=>v===own).length
    const places = [...group, own].map((score, i)=>({score, own:i === group.length})).sort((a,b)=>a.score-b.score)
    const chart = places.map(p => '<i style="--pct:'+p.score+'%" class="'+(p.own?'you':'them')+(p.score===0?' zero':'')+
      '" aria-label="'+(p.own?'Ты':'Из ссылки')+' · '+p.score+' из 100"><b>'+
      (places.length<=8 || p.own ? '<em>'+p.score+'</em>' : '')+'</b></i>').join('')
    const place = group.length + 1 - less - tied
    const summary = group.length>1 ? '<div>В этой эстафете ты ' +
      (tied ? 'делишь '+place+'-е место' : 'на '+place+'-м месте')+' из '+(group.length+1)+'.</div>' : ''
    return `<div class="duelCompare" role="status"><strong>${verdict}</strong>
      ${group.length>1 ? '<span>У тебя '+own+' из 100, у друга — '+other+'.</span>' : ''}
      <div class="relayGraph" role="img" aria-label="Баллы из ссылки: ${group.join(', ')}. Твой результат: ${own}.">${chart}</div>
      <div class="relayLegend"><span>Ты</span><span>${group.length>1?'Эстафета':'Друг'}</span><span>Из 100 баллов</span></div>
      ${summary}</div>`
  }

  function duelActions(j) {
    const score = points(j)
    if (score === null) return ''
    const {url, text} = invitation(j, score)
    const telegram = 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&amp;text=' + encodeURIComponent(text)
    return `<div class="duel" data-duel-day="${j}">
      <div class="duelRow">
      <button type="button" class="duelInvite" data-duel="toggle" aria-expanded="false" aria-controls="duelOptions${j}">
        <svg width="25" height="22" viewBox="0 0 25 22" fill="none" aria-hidden="true">
          <path d="M1 6 22 3 24 17 3 20Z" fill="#fae3c2" stroke="currentColor" stroke-width="1.5"/>
          <path d="m1 6 12 6 9-9M3 20l7-9m14 6-8-7" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="13" cy="12" r="2.7" fill="#a32b25"/>
        </svg>${groupScores(j).length?'Передать эстафету':'Вызвать друга'}
      </button>
      <button type="button" class="duelStory" data-duel="story" aria-label="Сохранить открытку для сторис за ${25+j} декабря">Для сторис</button>
      </div>
      <div class="duelNotice" role="status" aria-live="polite"></div>
      <div class="duelOptions" id="duelOptions${j}" hidden>
        <div class="duelLinks">
          <a href="${telegram}" target="_blank" rel="noopener noreferrer">Telegram</a>
          <button type="button" data-duel="copy">Копировать</button>
        </div>
        <div class="relayNote">${groupScores(j).length?'В ссылке до 20 последних результатов без имен, включая твой.':'Друг увидит твой счет. Ответ откроется после игры.'}</div>
        <textarea readonly rows="4" aria-label="Приглашение со ссылкой для копирования" hidden></textarea>
      </div>
    </div>`
  }

  document.addEventListener('click', async event => {
    const button = event.target.closest('button[data-duel]')
    const root = button?.closest('.duel')
    if (!root) return
    const options = root.querySelector('.duelOptions')
    const status = root.querySelector('.duelNotice')
    const fallback = root.querySelector('textarea')
    if (button.dataset.duel === 'toggle') {
      options.hidden = !options.hidden
      button.setAttribute('aria-expanded', String(!options.hidden))
      status.textContent = ''
      fallback.hidden = true
      if (!options.hidden) root.scrollIntoView({block: 'nearest'})
      return
    }
    if (options.hidden && button.dataset.duel !== 'story') return
    const j = Number(root.dataset.duelDay), score = points(j)
    if (score === null) return
    const {text, url} = invitation(j, score)
    if (button.dataset.duel === 'story') {
      button.disabled = true
      try {
        await eyePoster(j, score, url)
        status.textContent = 'Открытка для сторис готова'
      } catch {
        status.textContent = 'Не удалось сохранить картинку. Можно скопировать ссылку.'
      } finally {
        button.disabled = false
      }
      return
    }
    if (button.dataset.duel !== 'copy') return
    const message = text + '\n' + url
    try {
      await navigator.clipboard.writeText(message)
      status.textContent = 'Приглашение со ссылкой скопировано'
      fallback.hidden = true
    } catch {
      if (!root.isConnected || options.hidden) return
      status.textContent = 'Скопируй выделенный текст вместе со ссылкой'
      fallback.value = message
      fallback.hidden = false
      fallback.focus({preventScroll: true})
      fallback.select()
    }
    if (root.isConnected && !options.hidden) root.scrollIntoView({block: 'nearest'})
  })

  return {duelIntro, duelCompare, duelActions}
})();
