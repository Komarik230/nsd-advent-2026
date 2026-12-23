'use strict'

// An editorial game character, not a population ranking. Every value is local.
const persona = (() => {
  const cream = '#fff4d8', gold = '#ffcb74', green = '#073337', mint = '#a4e7d4'
  const profiles = [
    {id:'excel', lines:['Душнила', 'с Excel'], accent:mint, shade:'#397970'},
    {id:'optimist', lines:['Новогодний', 'оптимист'], accent:'#ffa88d', shade:'#aa4146'},
    {id:'eye', lines:['Человек', 'с глазомером'], accent:'#a9d8ff', shade:'#456495'},
    {id:'minister', lines:['Министр праздничных', 'расходов'], accent:'#ffcf73', shade:'#ae6332'},
    {id:'cat', lines:['Кот', 'Мандарин'], accent:'#ffb159', shade:'#b6402c'},
  ]
  function get() {
    const scores = Array.from({length:7}, (_,i) => state.runs?.[i]?.accuracy)
    if (!scores.every(n => Number.isInteger(n) && n >= 0 && n <= 100)) return null
    const total = scores.reduce((a,b) => a+b,0)
    const budget = state.runs[1].estimate - eyeTarget(1)
    const tree = Math.abs(state.runs[5].meters - 27)
    let profile, caption
    if (total >= 600) {
      profile = profiles[0]
      caption = ['В среднем у тебя', Math.round(total/7) + ' из 100 за игру.']
    } else if (tree <= 1) {
      profile = profiles[2]
      caption = tree === 0 ? ['У тебя получилось 27 метров.', 'Именно такой высоты елка в Кремле.'] :
        ['Твоя оценка высоты елки — '+state.runs[5].meters+' м.', 'До точного ответа всего метр.']
    } else if (budget < 0 || budget > 0) {
      profile = budget < 0 ? profiles[1] : profiles[3]
      caption = ['На четверых у тебя вышло '+fmt(state.runs[1].estimate)+' ₽.',
        'У РИА Новости на '+fmt(Math.abs(budget))+' ₽ '+(budget<0?'больше.':'меньше.')]
    } else {
      profile = profiles[4]
      caption = [budget === 0 ? 'На четверых у тебя вышло '+fmt(eyeTarget(1))+' ₽.' : 'Все окна открыты.',
        budget === 0 ? 'У РИА Новости ровно столько же.' : 'Мандарин ждет тебя на крыше.']
    }
    return {...profile, scores, total, title:profile.lines.join(' '), caption}
  }

  // The cut-outs use the same local coordinates as the cat on the facade.
  function accessory(id) {
    const ink = '#182533'
    if (id === 'excel') {
      const glasses = times(2,i => {
        const x = 32 + 31*i
        return dot(x,43,12.2,'#b7fff72a','stroke="#0a1828" stroke-width="4"') +
          dot(x,43,12.2,'none','stroke="'+mint+'" stroke-width="1.7"') +
          ln('M'+(x-8)+' 41q1-4 5-5',cream,1.3)
      })
      const ledger = rec(0,0,30,27,'#085144',1) + rec(0,-2,30,27,'#b5efcb',1) +
        rec(0,-2,30,6,'#228265') + times(3,j=>rec(2,8+5*j,26,.7,'#428c79')) +
        times(2,j=>rec(9+j*10,3,.8,20,'#428c79')) + ln('M13 15l4-3 5 1 4-6','#d34c33',1.8)
      return ln('M16 40l4 2M44 41q4-3 7 0M75 41l5-3',mint,2.1) +
        glasses + group(ledger,'transform="translate(3 65) rotate(-8 15 13)"')
    }
    if (id === 'optimist') {
      const hearts = times(2,i=>pos(32+i*31,43,
        path('M0 11C-27-4-10-17 0-7C10-17 27-4 0 11Z','#f45767a1','#ff966f',2) +
        ln('M-9-3q1-4 4-3',cream,1.5)))
      return hearts+ln('M45 42q2-3 5 0','#ff966f',2) +
        path('M28 22L37-9L62 17Z','#ff725a') + path('M37-9L62 17L49 19Z','#c4373d') +
        path('M34 1L44-1L48 4L32 7ZM30 13L53 9L57 13L29 18Z',gold) +
        dot(37,-9,4,cream) + star(14,79,14,gold) + star(14,79,8,cream)
    }
    if (id === 'eye') {
      const ruler = rec(0,0,11,45,'#ffb343',1) + rec(0,0,9,45,'#ffe2a1',1) +
        times(11,n=>rec(0,2+n*4,n%2?3:6,.85,ink))
      return group(ruler,'transform="translate(8 65) rotate(-35)"') +
        ln('M74 53L91 70','#925027',7) + ln('M74 52L91 69',gold,4) +
        dot(63,43,16.5,'#b9ebff3b','stroke="#101c2a" stroke-width="5"') +
        dot(63,43,16.5,'none','stroke="#f5cb79" stroke-width="2.7"') +
        ln('M51 40q1-7 9-9',cream,2) + ln('M62 15v7M85 43h8M63 63v7',cream,1.2)
    }
    if (id === 'minister') {
      const crown = path('M29 12L27-5L40 4L47-12L56 2L68-7L65 14L60 23L32 21Z','#e49332') +
        path('M29 12L27-5L40 4L47-12L56 2L68-7L65 14Z',gold) +
        path('M29 12L27-5L40 4L43 14ZM47-12L56 2L51 13Z','#fff2ab') +
        path('M44 7L48 1L53 7L48 13Z','#dc3931') +
        ln('M32 17L61 17','#ffda7c',3)
      const coins = times(4,i=>rec(4+(i%2)*2,86-i*5,25,6,'#b86a29',2) +
        rec(4+(i%2)*2,85-i*5,25,4,gold,2) + rec(9,85-i*5,5,4,cream))
      return crown + coins + dot(79,75,11,'#cc7729') + dot(79,74,10,gold) +
        path('M77 80V68H81C87 68 87 76 81 76H74M74 78H81','none','#9a4f23',1.8)
    }
    const orange = (x,y,r) => pos(x,y,dot(0,1,11,'#c14926') + dot(0,-1,10.8,'#ff912b') +
      path('M-9-4Q-4-14 3-10L-5-3Z','#ffc057') + dot(-5,-6,1.6,'#ffda80') +
      path('M0-10Q2-18 12-15Q9-8 0-10Z','#20786a') + path('M0-10Q2-18 12-15Z','#6ec792'),r)
    return orange(48,6,1.15)+orange(10,82,.89)+orange(26,81,1.05)+orange(17,68,.76)
  }

  function portrait(p) {
    const cat = winterCat(-1,false).replace(/^<svg[^>]*>|<\/svg>$/g,'')
    const sky = path('M58 157V107A107 107 0 0 1 272 107V157Z',p.accent) +
      path('M61 157V107A104 104 0 0 1 269 107V157Z',p.shade) +
      path('M68 157V107A97 97 0 0 1 262 107V157Z','#122f42') +
      path('M69 157V107A96 96 0 0 1 261 107V157Z','#205060') +
      dot(165,97,79,gold) + dot(165,97,74,'#ffdf95') +
      times(14,i => {
        const a = i * Math.PI / 13
        return pos(165+86*Math.cos(a),99-84*Math.sin(a),dot(0,0,i%3 ? 1 : 2,cream))
      })
    const firs = times(4,i => {
      const x = [36,68,263,293][i], y = [162,157,157,162][i]
      return pos(x,y,
        times(3,n => {
          const w=30-n*6, b=-8-25*n
          return path('M0 '+(b-48)+'L'+(-w)+' '+b+'L0 '+(b-4)+'L'+w+' '+b+'Z',i%2?'#39776e':'#33615b') +
            path('M0 '+(b-48)+'V'+(b-4)+'L'+w+' '+b+'Z','#1b4848') +
            path('M0 '+(b-48)+'L'+(-w*.54)+' '+(b-22)+'l8 -3 4 3 5-4 9 2Z',cream)
        }), i===0 || i===3 ? .59 : .84)
    })
    const snow = times(14,i => {
      const [x,y,size] = [[15,95,2],[38,54,1.4],[67,24,1.6],[38,23,2.4],[94,12,1.6],[248,21,2.3],[266,13,1.4],
        [297,49,2.1],[317,78,2.4],[277,64,1.5],[290,30,1.5],[257,45,1.4],[53,44,1],[9,73,1.3]][i]
      return dot(x,y,size,'#558888')
    })
    const character = pos(96,23,cat + accessory(p.id),1.44)
    const sill = rec(53,166,224,7,green) + path('M7 155Q29 149 49 151Q85 146 105 154H239Q272 147 304 152L323 155V161H7Z','#e7d2a9') +
      rec(35,161,260,5,p.shade) + rec(53,166,224,5,'#10252e') + rec(35,161,260,1.7,p.accent)
    return svg(330,173,sky+snow+firs+character+sill,'xMidYMid meet')
  }

  function html() {
    const p = get()
    if (!p) return ''
    const scores = p.scores.map((n,i) => '<li aria-label="'+ (25+i)+' декабря, '+n+' из 100">'+
      '<i style="--pct:'+n+'%"><u><span>'+n+'</span></u></i><span>'+ (25+i) +'</span></li>').join('')
    return '<section class="persona">' +
      '<div class="personaTag">25–31 декабря</div>' +
      '<h2>'+p.title.replace(' с ',' с ')+'</h2>' + portrait(p) + '<p>'+p.caption.join(' ')+'</p>' +
      '<div class="personaScore"><b>'+p.total+' из 700</b> <span>Баллы по дням</span></div>' +
      '<ol aria-label="Баллы по дням декабря">'+scores+'</ol>' +
      '<div class="personaBtns"><button type="button" data-persona="save">Сохранить для сторис</button>' +
      '<button type="button" data-persona="share" aria-expanded="false" aria-controls="personaOptions">Поделиться</button></div>' +
      '<div id="personaOptions" hidden><a target="_blank" rel="noopener noreferrer" href="https://t.me/share/url?url='+
      encodeURIComponent(home())+'&amp;text='+encodeURIComponent(invite(p))+'">В Telegram</a>' +
      '<button type="button" data-persona="copy">Копировать текст</button></div>' +
      '<textarea aria-label="Текст для друзей" hidden readonly rows="4"></textarea>' +
      '<div class="personaMsg" role="status" aria-live="polite"></div>' +
      '<details><summary>Откуда такой типаж?</summary><p>За 600 баллов и выше даем звание «Душнила с Excel».</p>' +
      '<p>Если баллов меньше, смотрим на елку. Разница с ответом не больше метра? Ты «Человек с глазомером».</p>' +
      '<p>Иначе решает стоимость стола. Если твоя оценка ниже расчета РИА Новости, ты «Новогодний оптимист». Выше — «Министр праздничных расходов». Совпала до рубля — «Кот Мандарин».</p></details></section>'
  }

  function home() {
    return location.protocol==='https:' && location.hostname==='komarik230.github.io'
      ? location.origin + location.pathname.replace(/\/(?:index|playtest)\.html$/, '/')
      : 'https://komarik230.github.io/nsd-advent-2026/'
  }
  const invite = p => 'Я «'+p.title+'». '+storyCaption(p).join(' ')+' У меня '+p.total+' из 700 в игре «Новый год на глаз». А у тебя?'

  async function save() {
    const p = get()
    if (p) await printStory({score:p.total, profile:p, portrait:portrait(p), url:home()})
  }

  document.addEventListener('click', async event => {
    const btn = event.target.closest('button[data-persona]')
    const root = btn?.closest('.persona')
    if (!root || !get()) return
    const status = root.querySelector('.personaMsg')
    const options = root.querySelector('#personaOptions')
    const fallback = root.querySelector('textarea')
    status.textContent = ''
    fallback.hidden = true
    if(btn.dataset.persona==='share') {
      options.hidden = !options.hidden
      btn.setAttribute('aria-expanded', String(!options.hidden))
      if(!options.hidden) options.scrollIntoView({block:'nearest'})
    } else if (btn.dataset.persona==='save') {
      btn.disabled=true
      try {
        await save()
        status.textContent='Открытка для сторис готова'
      } catch {
        status.textContent='Не получилось сохранить открытку. Попробуй отправить ссылку.'
      } finally { btn.disabled=false }
    } else if (btn.dataset.persona==='copy' && !options.hidden) {
      const message = invite(get())+'\n'+home()
      try {
        await navigator.clipboard.writeText(message)
        status.textContent='Текст и ссылка скопированы'
      } catch {
        fallback.value=message
        fallback.hidden=false
        fallback.focus()
        fallback.select()
        status.textContent='Скопируй выделенный текст и ссылку'
      }
    }
  })
  return {html, save, get}
})()

