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
      caption = ['В среднем ' + Math.round(total/7) + ' из 100 за игру.', 'Смету Деда Мороза доверим тебе.']
    } else if (tree <= 1) {
      profile = profiles[2]
      caption = [tree === 0 ? 'Высота елки угадана до метра.' : 'Разница с высотой елки — всего метр.',
        'Зачем тебе рулетка?']
    } else if (budget < 0) {
      profile = profiles[1]
      caption = ['Твой стол на ' + fmt(-budget) + ' ₽ дешевле,', 'чем в расчете РИА Новости. Где закупаешься?']
    } else if (budget > 0) {
      profile = profiles[3]
      caption = ['В твоей смете на ' + fmt(budget) + ' ₽ больше,', 'чем в расчете РИА Новости. Берем икру?']
    } else {
      profile = profiles[4]
      caption = [budget === 0 ? 'Чек за стол угадан до рубля.' : 'Семь окон открыты, пора к столу.', 'Скажи честно, ты тоже живешь на кухне?']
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
    const spark = times(10,i => {
      const [x,y,s] = [[21,77,6],[42,47,10],[28,22,3],[74,28,5],[91,7,3],[252,24,7],[274,9,3],[300,39,9],[310,76,4],[283,58,3]][i]
      return pos(x,y,path('M0 -1Q.1-.1 1 0Q.1.1 0 1Q-.1.1-1 0Q-.1-.1 0-1Z',i%3?p.accent:cream),s)
    })
    const character = pos(96,23,cat + accessory(p.id),1.44)
    const sill = rec(53,166,224,10,green) + path('M7 155Q29 149 49 151Q85 146 105 154H239Q272 147 304 152L323 155V161H7Z',cream) +
      rec(35,161,260,5,p.shade) + rec(53,166,224,5,'#10252e') + rec(35,161,260,1.7,p.accent)
    return svg(330,173,sky+firs+spark+character+sill,'xMidYMid meet')
  }

  function html() {
    const p = get()
    if (!p) return ''
    const scores = p.scores.map((n,i) => '<li aria-label="'+ (25+i)+' декабря, '+n+' из 100">'+
      '<span>'+n+'</span><i><u style="height:'+n+'%"></u></i><span>'+ (25+i) +'</span></li>').join('')
    return '<section class="persona" style="--persona:'+p.accent+'">' +
      '<div class="personaTag">Твой новогодний типаж</div>' +
      '<h2>'+p.title.replace(' с ',' с ')+'</h2>' + portrait(p) + '<p>'+p.caption.join(' ')+'</p>' +
      '<div class="personaScore"><b>'+p.total+' из 700</b> <span>за семь игр</span></div>' +
      '<ol aria-label="Баллы по дням декабря">'+scores+'</ol>' +
      '<div class="personaBtns"><button type="button" data-persona="save">Сохранить сторис</button>' +
      '<button type="button" data-persona="share" aria-expanded="false" aria-controls="personaOptions">Поделиться</button></div>' +
      '<div id="personaOptions" hidden><a target="_blank" rel="noopener noreferrer" href="https://t.me/share/url?url='+
      encodeURIComponent(home())+'&amp;text='+encodeURIComponent(invite(p))+'">Telegram ↗</a>' +
      '<button type="button" data-persona="copy">Копировать текст</button></div>' +
      '<textarea aria-label="Текст для друзей" hidden readonly rows="4"></textarea>' +
      '<div class="personaMsg" role="status" aria-live="polite"></div>' +
      '<details><summary>Как получился типаж</summary><p>Учитываем последнее прохождение каждого дня. От 600 баллов — «Душнила с Excel». ' +
      'Если баллов меньше и разница в высоте елки не больше метра — «Человек с глазомером». ' +
      'В остальных случаях решает сумма на стол. Ниже расчета — «Новогодний оптимист», выше — «Министр праздничных расходов», сумма совпала — «Кот Мандарин».</p></details></section>'
  }

  function home() {
    return location.protocol==='https:' && location.hostname==='komarik230.github.io'
      ? location.origin + location.pathname.replace(/\/(?:index|playtest)\.html$/, '/')
      : 'https://komarik230.github.io/nsd-advent-2026/'
  }
  const invite = p => 'Я — «'+p.title+'»! У меня '+p.total+' из 700 в игре «Новый год на глаз». А кто ты?'

  function image(markup,w,h) {
    const img = new Image()
    const source = markup.replace('<svg ', '<svg width="'+w+'" height="'+h+'" ')
    return new Promise((ok,fail) => {
      img.onload = () => ok(img)
      img.onerror = fail
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source)
    })
  }
  async function save() {
    const p = get()
    if (!p) return
    const cv = document.createElement('canvas')
    cv.width=1080
    cv.height=1920
    const ctx = cv.getContext('2d')
    const mark = document.querySelector('header>svg').cloneNode(true)
    mark.removeAttribute('height')
    mark.removeAttribute('width')
    const [hero, logo] = await Promise.all([image(portrait(p),1980,1038), image(mark.outerHTML,306,204), document.fonts.ready])
    function rect(x,y,w,h,tone) {
      ctx.fillStyle = tone
      ctx.fillRect(x,y,w,h)
    }
    function text(t,x,y,size,color=cream,weight=760,align='left',max=926) {
      ctx.textAlign = align
      ctx.fillStyle = color
      do {
        ctx.font = weight+' '+size--+'px "RS NEWS Sans Variable", Arial, sans-serif'
      } while (size>23 && ctx.measureText(t).width>max)
      ctx.fillText(t,x,y,max)
    }
    rect(0,0,1080,1920,green)
    rect(0,0,1080,24,p.shade)
    ctx.drawImage(logo,80,123,136,91)
    text('НОВЫЙ ГОД НА ГЛАЗ',257,159,38,p.accent)
    text('25–31 декабря',258,208,34,cream,500)
    text('7 / 7',997,188,47,p.accent,760,'right')
    const title = p.lines[0].length > 15 ? ['Министр','праздничных расходов'] : p.lines
    const size = p.id === 'minister' ? 77 : 101
    title.forEach((s,i) => text(s,540,342+101*i,size,cream,830,'center',964))
    ctx.drawImage(hero,29,486,1022,536)
    p.caption.forEach((s,i) => text(s,540,1091+57*i,45,cream,540,'center',934))
    p.scores.forEach((score,i)=>{
      const x=83+134*i
      rect(x,1262,110,115,'#235055')
      rect(x,1377-1.15*score,110,1.15*score,p.accent)
      text(score,x+55,1244,36,cream,700,'center')
      text(i+25,x+55,1429,34,'#c5dfd9',540,'center')
    })
    text('МОЙ РЕЗУЛЬТАТ',82,1540,31,p.accent)
    text(p.total+' из 700',73,1652,96,cream,810,'left',596)
    text('А кто ты?',80,1730,58,p.accent)
    text('t.me/infact_russia',82,1818,34,cream,510)
    const qr = qrcode(0,'M')
    qr.addData(home())
    qr.make()
    const n=qr.getModuleCount(), cell=Math.floor(298/(n+8)), side=cell*(n+8)
    const ox=996-side, oy=1753-side
    rect(ox,oy,side,side,'#fffdf4')
    for(let i=0;i<n;i++) for(let j=0;j<n;j++)
      if(qr.isDark(i,j)) rect(ox+(4+j)*cell,oy+(4+i)*cell,cell,cell,'#061e20')
    text('Сканируй и играй',996,1818,30,cream,520,'right',side)
    const a = document.createElement('a')
    a.download='NSD-'+p.id+'-story.png'
    a.href=cv.toDataURL('image/png')
    a.click()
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
        status.textContent='Сторис · PNG 1080 × 1920'
      } catch {
        status.textContent='Не удалось сохранить сторис. Можно поделиться ссылкой.'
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

