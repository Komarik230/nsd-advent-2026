'use strict'

// Optional. Empty on GitHub Pages. Only an editor can set an endpoint, never a link.
const audienceStats = (() => {
  const endpoint = ''
  if (!endpoint || launch.preview || location.protocol === 'file:') return () => ''

  const cache = new Map()
  const pending = new Set()
  const key = day => 'nsd-2026-audience:' + endpoint + ':' + day
  function saved(day) {
    if (cache.has(day)) return cache.get(day)
    try {
      const item = localStorage.getItem(key(day))
      if (item !== null && /^(?:[0-9]|[1-9][0-9]|100)$/.test(item)) return Number(item)
    } catch {}
    return null
  }

  function chart(data, score, day) {
    const {count, bins} = data
    if (data.day !== day || !Number.isSafeInteger(count) || count < 0) throw Error()
    if (count < 10) return 'Получено ответов — ' + count + '. График появится, когда их будет хотя бы 10.'
    if (!Array.isArray(bins) || bins.length !== 101 ||
        !bins.every(n => Number.isSafeInteger(n) && n >= 0) ||
        bins.reduce((total, n) => total + n, 0) !== count) throw Error()
    const lower = bins.slice(0, score).reduce((a,b) => a+b, 0)
    const groups = [0,0,0,0,0]
    bins.forEach((v,i) => { groups[Math.min(4, Math.floor(i / 20))] += v })
    const labels = ['0–19','20–39','40–59','60–79','80–100']
    const bars = groups.map((n,i) => '<div' + (i===Math.min(4,Math.floor(score / 20))?' class="mine"':'') +
      '><b>' + n.toLocaleString('ru-RU') + '</b><i style="height:' + n*100/Math.max(...groups) +
      '%"></i><span>'+ labels[i] +'</span></div>').join('')
    const share = (100*lower/count).toLocaleString('ru-RU', {maximumFractionDigits:1})
    return '<strong>Менее точных ответов — ' + share + '%</strong>У тебя ' + score +
      ' из 100. Всего ответов — ' + count.toLocaleString('ru-RU') + '. Твой диапазон баллов выделен красным.' +
      '<div class="audienceBars">' + bars + '</div>Считаем ответы, включая твой. При равных баллах точность одинаковая.'
  }

  document.addEventListener('click', async event => {
    const button = event.target.closest('button[data-compare-day]')
    if (!button) return
    const day = Number(button.dataset.compareDay)
    if (pending.has(day) || current + 25 !== day) return
    const previous = saved(day)
    const score = previous ?? state.runs?.[day-25]?.accuracy
    if (!Number.isInteger(score) || score<0 || score>100) return
    const sending = previous === null
    const note = button.nextElementSibling
    pending.add(day)
    button.disabled = true
    note.textContent = 'Считаем ответы…'
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 6500)
    try {
      const request = sending ? {
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({day, score}),
      } : {}
      const response = await fetch(endpoint + (sending ? '' : '?day=' + day), {
        ...request, credentials:'omit', referrerPolicy:'no-referrer', cache:'no-store',
        redirect:'error', signal:controller.signal,
      })
      if (!response.ok) throw Error()
      const html = chart(await response.json(), score, day)
      cache.set(day, score)
      try { localStorage.setItem(key(day), String(score)) } catch {}
      note.innerHTML = html
      button.textContent = 'Обновить сравнение'
    } catch {
      note.textContent = 'Сравнение пока недоступно. Твой результат остался в игре.'
    } finally {
      clearTimeout(timeout)
      pending.delete(day)
      button.disabled = false
    }
  })
  return j => {
    const score = state.runs?.[j]?.accuracy
    if (!Number.isInteger(score) || score < 0 || score > 100) return ''
    const day = j + 25, prev = saved(day)
    const prompt = prev === null
      ? 'По нажатию отправим только дату задания и баллы. Без имени и Telegram ID.'
      : 'В статистику вошел первый отправленный результат — ' + prev + ' из 100.'
    return '<div class="audienceTrial"><button type="button" data-compare-day="' + day + '">' +
      (prev === null ? 'Добавить свои баллы и сравнить' : 'Сравнить с другими') +
      '</button><div role="status">' + prompt + '</div></div>'
  }
})()
