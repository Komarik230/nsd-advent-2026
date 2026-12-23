'use strict'
// Для открытия по одной игре в день с 25 декабря поставь false.
const allDaysOpen = true
const launch = (() => {
  const params = new URLSearchParams(location.search)
  const tg = window.Telegram?.WebApp
  const inside = !!(tg && (tg.initData || (tg.platform && tg.platform !== 'unknown')))
  const local =
    location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
  const preview =
    local &&
    (params.get('preview') === '1' || (location.protocol === 'file:' && params.get('preview') !== '0'))
  const free = allDaysOpen || preview
  const start =
    params.get('tgWebAppStartParam') ||
    tg?.initDataUnsafe?.start_param ||
    params.get('startapp') ||
    params.get('day') ||
    location.hash.slice(1)
  const requested = /^(day_?)?(2[5-9]|3[01])$/.test(start) ? Number(start.slice(-2)) - 25 : null
  const midnight = Date.parse('2026-12-25T00:00:00+03:00')
  const calendar = {
    free,
    preview,
    requested,
    inside,
    local,
    post: preview && params.has('post'),
    channel: 'https://t.me/infact_russia',
    key: 'nsd-inf-act-advent-2026-' + (preview ? 'preview' : 'live'),
    get latest() {
      if (free) return 6
      return Math.max(-1, Math.min(6, Math.floor((Date.now() - midnight) / 86400000)))
    },
    get archive() {
      return !free && Date.now() >= midnight + 7 * 86400000
    },
    back(open) {
      if (!inside || !tg.BackButton || !tg.isVersionAtLeast('6.1')) return
      if (open) tg.BackButton.show()
      else tg.BackButton.hide()
    },
    reward() {
      if (inside && tg.isVersionAtLeast('6.1')) tg.HapticFeedback?.notificationOccurred('success')
    },
    connect() {
      if (!inside) return
      const updateView = () => {
        const height = Number(tg.viewportHeight)
        if (Number.isFinite(height) && height > 0) {
          document.documentElement.style.setProperty('--mini-height', height + 'px')
        }
        for (const edge of ['top', 'left', 'bottom', 'right']) {
          const space = (Number(tg.safeAreaInset?.[edge]) || 0) + (Number(tg.contentSafeAreaInset?.[edge]) || 0)
          if (space >= 0) document.documentElement.style.setProperty('--mini-' + edge, space + 'px')
        }
      }
      tg.onEvent?.('viewportChanged', updateView)
      if (tg.isVersionAtLeast('8.0')) {
        tg.onEvent?.('safeAreaChanged', updateView)
        tg.onEvent?.('contentSafeAreaChanged', updateView)
      }
      tg.ready()
      tg.expand()
      updateView()
      if (tg.isVersionAtLeast('6.10')) tg.setHeaderColor('#052d30')
      if (tg.isVersionAtLeast('7.7')) tg.disableVerticalSwipes?.()
      if (tg.isVersionAtLeast('6.1'))
        tg.BackButton?.onClick(() => {
          if (!houseMenu.hidden) setHouseMenu(false)
          else if (!modal.hidden) leaveScreen()
          else stage.back()
        })
      document.addEventListener('click', (event) => {
        const link = event.target.closest('a[href]')
        if (!link || link.hasAttribute('download') || link.protocol !== 'https:') return
        if (link.hostname === 't.me' && tg.isVersionAtLeast('6.1')) {
          event.preventDefault()
          tg.openTelegramLink(link.href)
        } else if (tg.isVersionAtLeast('6.1')) {
          event.preventDefault()
          tg.openLink(link.href)
        }
      })
    },
  }
  return calendar
})()
