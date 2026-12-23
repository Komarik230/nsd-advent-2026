'use strict'

// The headline belongs to the player. The invitation keeps the answer secret.
const eyeHooks = [
  ['На какие услуги', 'спрос вырос сильнее?'],
  ['Во сколько обойдется', 'стол на четверых?'],
  ['Где на украшения', 'заложили больше?'],
  ['Где солнце взойдет', 'всего на четыре часа?'],
  ['А ты помнишь рекорды', 'погоды в Москве?'],
  ['Сколько этажей', 'в кремлевской елке?'],
  ['В Москве 23:00. У кого', 'уже Новый год?'],
]

function storyLines(day, score) {
  const r = state.runs?.[day] || {}
  const fallback = ['Мой результат', (25+day)+' декабря']
  if (score !== r.accuracy) return fallback
  const exact = score === 100
  switch (day) {
    case 0:
      return exact ? ['Я знаю толк', 'в новогодних делах'] : r.estimate < eyeTarget(0)
        ? ['Спрос выше', 'моего прогноза'] : ['Мой прогноз', 'выше елки']
    case 1:
      return exact ? ['Мой расчет', 'сошелся до рубля'] : r.estimate < eyeTarget(1)
        ? ['На мой бюджет', 'стол не накроешь'] : ['У меня еще', 'осталась сдача']
    case 2:
      return [['У меня совсем', 'другая тройка'],['Один город', 'из трех!'],
        ['Два города', 'из трех!'],['У меня', 'три из трех!']][r.correct] || fallback
    case 3:
      return exact ? ['Узнаю город', 'по длине дня'] : r.correct===1
        ? ['По солнцу узнаю', 'один город из трех'] : ['По солнцу мне', 'лучше не ходить']
    case 4:
      return exact ? ['Я знаю Москву', 'до градуса'] : ['Мой промах', 'в сумме на '+(100-score)+'°']
    case 5: {
      if (!Number.isFinite(r.meters)) break
      const diff = r.meters - 27
      return diff === 0 ? ['Вижу елку,', 'знаю рост'] :
        ['Моя елка на '+Math.abs(diff)+' м',diff>0 ? 'выше настоящей' : 'ниже настоящей']
    }
    case 6:
      return exact ? ['У меня полночь', 'по расписанию'] : score>=90 ?
        ['Я почти попадаю', 'в полночь'] : ['Запутаться', 'в поясах? Запросто!']
  }
  return fallback
}

function storyCaption(p) {
  const first = [
    'Спрос на услуги', 'Цену новогоднего стола', 'Бюджеты на украшения',
    'Долготу дня', 'Рекорды погоды в Москве', 'Высоту кремлевской елки', 'Часовые пояса России',
  ]
  const second = [
    'спрос на услуги.', 'цену новогоднего стола.', 'бюджеты на украшения.',
    'долготу дня.', 'рекорды московской погоды.', 'высоту кремлевской елки.', 'часовые пояса России.',
  ]
  const high = p.scores.indexOf(Math.max(...p.scores)), low = p.scores.indexOf(Math.min(...p.scores))
  return high===low ? ['Каждый день один и тот же счет.', p.scores[0]+' из 100. Вот это стабильность.'] :
    [first[high]+' знаю лучше,', 'чем '+second[low]]
}

const storyTints = ['#7a2030','#124c49','#162e4a','#174759','#28426a','#0d413a','#222944']
const storyGold = ['#ffd374','#ffe198','#ffca72','#a5efda','#bde8fa','#fdd47b','#ffd77d']

function storyScene(j, score) {
  const snow = '#fff6e3', dark = '#0a2536', gold = '#ffcb65', mint = '#a4e7d4', red = '#d73e36'
  const accent = storyGold[j]
  const rotate = (art,a) => group(art,'transform="rotate('+a+')"')
  const spark = (x,y,s,color) => pos(x,y,path('M0 -8L1.4 -1.6L6 0L1.4 1.6L0 8L-1.6 1.6L-6 0L-1.6 -1.6Z',color),s)
  const flake = (x,y,s) => pos(x,y,times(6,i=>rotate(
    ln('M0 0V-19M-5 -16L0 -11L5 -16M-4 -9L0 -5L4 -9',snow,1.3),60*i)),s)
  const spruce = (x,y,s) => pos(x,y,times(4,i=>{
    const w=30-i*5, b=-8-26*i
    return path('M0 '+(b-51)+'L'+(-w)+' '+b+'L0 '+(b-5)+'L'+w+' '+b+'Z','#367e72') +
      path('M0 '+(b-51)+'V'+(b-5)+'L'+w+' '+b+'Z','#125052') +
      path('M0 '+(b-51)+'L'+(-w*.54)+' '+(b-23)+'l8 -3 4 3 5-4 9 2Z',snow)
  }),s)
  const lights = (x,y,w,drop) => pos(x,y,
    ln('M0 0Q'+w/2+' '+drop*2+' '+w+' 0',dark,2) +
    times(11,k=>{
      const t=(k+.5)/11
      return pos(w*t,4*t*(1-t)*drop,
        ln('M0 0V4',dark,2)+dot(0,5,6,'#ffe69335')+dot(0,5,3,k%3===0?'#ff8b67':gold)+dot(-.5,4.2,1.4,snow))
    }))
  const parcel = (x,y,s,color) => pos(x,y,rec(-30,-44,60,44,color)+
    path('M-30 -44H30V-30L-30 -37Z','#55192759')+rec(-33,-56,66,12,color)+
    rec(-5,-56,10,56,gold)+rec(-33,-56,66,2,snow)+
    ln('M0 -56C-45 -63 -15 -92 0 -56C35 -65 10 -89 0 -56',gold,4),s)
  const tube = (x,y,s) => pos(x,y,rec(-18,10,36,82,'#e59056')+
    times(3,k=>rec(-12+k*9,19,6,25,dark,3))+rec(-21,9,42,5,snow)+
    path('M0 -37C-2 -18 -47 -10 -16 9H16C47 -10 3 -18 0 -37Z',red)+
    path('M0 -37Q-1 -20 -10 -13Q-23 -1 -9 9H-2Q-10 -4 -4 -14ZM0 -37Q4 -16 15 -10Q23 -2 9 9H2Q11 -2 7 -12Z',gold)+
    ln('M0 -34V-43',gold,1.2)+star(0,-45,5,gold),s)
  const fireworks = (x,y,s,color) => pos(x,y,times(18,k=>rotate(
    ln('M0 -10V-'+(k%2?34:45),color,1.5)+dot(0,k%2?-40:-51,1.5,snow),20*k))+star(0,0,6,snow),s)
  const houses = times(10,k=>{
    const h=32+(k*41)%47
    return pos(k*39-10,250-h,rec(0,0,38,h+18,k%2?'#203f52':'#1c344b')+
      rec(-1,-1,40,2,snow)+times(4,row=>times(4,col=>rec(3+9*col,6+10*row,5,6,
        (k*7+row+col*5)%4===0 ? gold : '#0c2338'))))
  })
  let back = times(50,i=>{
    const x=(i*89+12)%359, y=(i*i*13+62)%209+8
    return i%7 ? dot(x,y,i%3===1?1.1:.7,snow) : spark(x,y,.45,accent)
  })
  let front=''
  if(j===0) {
    back += lights(-2,29,181,30)+lights(179,29,184,30)+spruce(47,255,1.47)+spruce(281,255,1.72)
    front = parcel(44,245,1.15,'#2f8171')+parcel(100,250,.79,red)+parcel(292,245,1.34,'#c73633')+parcel(342,251,.9,'#276358')
  } else if(j===1) {
    const spoon = rec(-3,-102,6,104,'#c38753',3)+path('M0 -91Q-25 -117 0 -138Q25 -117 0 -91','#f1be79')
    back += lights(-4,10,368,38)+pos(222,224,rotate(spoon,35),1.25)
    const salad = times(31,i=>pos((i*37)%109-54,-37+4*Math.sin(i)+Math.abs((i*37)%109-54)*.28,
      rotate(rec(-6,-6,12,12,['#ea692b','#fff7cc','#9fcd64','#ee8f72'][i%4],2),i*37)))
    front = pos(82,250,salad+path('M-66 -32H66Q55 7 0 7Q-55 7 -66 -32',red)+ln('M-65 -32H65',snow,5)+
      times(9,i=>dot(i*12-47,-21,2.1,snow)))+
      pos(287,248,path('M-30 -69L23 -72L30 0H-36Z','#7cb486')+rec(-30,-80,53,11,gold)+
        times(4,i=>pos(-22+12*i,-57,rotate(rec(-5,-6,11,45,'#387055',5),i%2?4:-5)))+
        rec(-34,-37,62,20,snow)+spark(-4,-27,1,'#246356'))
  } else if(j===2) {
    back += dot(74,76,45,gold)+houses+tube(31,157,1.5)+tube(84,166,1.8)+tube(297,171,1.38)+tube(344,180,1.82)+
      lights(-5,35,362,49)
    front = lights(-9,181,136,35)+lights(226,181,146,34)
  } else if(j===3) {
    back += path('M-5 50Q47 75 153 38T364 11V54Q283 14 179 82T-5 88Z','#398883')+
      path('M-4 70Q74 104 176 50T366 40V55Q290 12 183 75T-5 84Z','#70d4b8')+
      path('M-5 200L67 114L134 180L294 71L362 150V255H-5Z','#51879a')+
      path('M237 110L294 71L333 116L297 102L283 119L273 99Z',snow)+
      dot(61,62,32,snow)+dot(72,52,30,'#174759')+spruce(26,255,.88)+spruce(311,255,.76)
    front = spruce(346,260,1.05)+spruce(59,260,.62)
  } else if(j===4) {
    back += flake(62,75,1.53)+flake(296,106,1.8)+flake(237,46,.7)+flake(18,158,.81)+houses
    const mug = ln('M-27 -45C-63 -56 -57 -11 -28 -15',red,9)+
      path('M-34 -58H34L29 -10Q27 0 16 0H-18Q-28 0 -29 -10Z',red)+rec(-34,-61,68,6,snow,2)+
      flake(0,-28,.96)+times(3,i=>pos(-17+16*i,-67,path('M0 0Q-9 -10 -3 -20Q1 -29 -4 -38Q6 -29 1 -19Q-3 -10 0 0','#fffaf2c9')))
    front = pos(86,250,mug,.96)+spruce(328,258,1.12)
  } else if(j===5) {
    back += dot(124,130,94,'#105651')+spruce(305,259,1.62)+spruce(43,255,1.26)
    const tree = spruce(0,0,1.01)+star(0,-137,14,gold)+
      times(4,i=>lights(-11-i*4,-89+23*i,22+i*8,6))
    front = pos(78,254,tree,1.24)+pos(287,267,rotate(rec(-12,-183,24,183,gold)+
      times(32,k=>rec(-12,-180+k*5.5,k%5===0?13:7,1.15,dark)),12))
  } else {
    back += fireworks(72,89,1.35,gold)+fireworks(202,48,.67,mint)+fireworks(307,104,1.08,'#ff8473')+houses
    front = pos(87,215,dot(0,0,46,'#983839')+dot(0,-2,44,gold)+dot(0,-2,38,snow)+
      times(12,i=>rotate(rec(-1,-37,2,7,dark),i*30))+ln('M-14 -24L0 0V-29',dark,4)+dot(0,0,4,red))+
      spark(306,207,2,gold)
  }
  const mood=score===100?'happy':score>=65?'look':'wow'
  const cat=theatre.badge(j,mood).replace(/^<svg[^>]*>|<\/svg>$/g,'')
  const tilt = [-6,4,-5,7,0,-8,4][j]
  const pet = pos([175,182,175,179,174,183,192][j],152,
    rotate(pos(-48,-48,cat),tilt),2.02)
  const ground = path('M0 224Q90 213 155 236T360 218V281H0Z','#c6dadd')+
    path('M0 236Q46 222 107 228T360 236V281H0Z',snow)
  return svg(360,280,back+ground+pet+front)
}

async function printStory({day, score, url, profile, portrait}) {
  const page = document.createElement('canvas')
  page.width = 1080
  page.height = 1920
  const c = page.getContext('2d',{alpha:false,willReadFrequently:true})
  const ink = '#0c3033', paper = '#fff6e3', red = '#a32b25'
  const quiet = '#395958', fir = '#22605a'
  function rect(x,y,w,h,fill) {
    c.fillStyle = fill
    c.fillRect(x,y,w,h)
  }
  function fit(str, px, weight, max) {
    do {
      c.font = weight+' '+px+'px "RS NEWS Sans Variable", Arial, sans-serif'
      if (c.measureText(str).width <= max) break
      px--
    } while (px > 22)
    return px
  }
  function text(str,x,y,px,fill=ink,weight=760,max=916,align='left') {
    fit(str,px,weight,max)
    c.fillStyle = fill
    c.textAlign = align
    c.fillText(str,x,y)
  }
  function svgLayer(markup) {
    return new Promise((ok,fail) => {
      const im = new Image()
      im.onload = () => ok(im)
      im.onerror = fail
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup)
    })
  }
  const logo = document.querySelector('header>svg').cloneNode(true)
  logo.setAttribute('width', '306')
  logo.setAttribute('height', '204')
  const [brand, hero] = await Promise.all([
    svgLayer(logo.outerHTML),
    svgLayer(profile ? portrait.replace('<svg ', '<svg width="1980" height="1038" ') :
      storyScene(day,score).replace('<svg ', '<svg width="1440" height="1120" ')),
    document.fonts.ready,
  ])
  const tone = profile ? '#133b42' : storyTints[day]
  const foil = profile ? profile.accent : storyGold[day]
  rect(0,0,page.width,page.height,paper)
  rect(0,0,1080,profile ? 998 : 1310,tone)
  c.drawImage(brand,76,151,135,90)
  text('Новый год на глаз',249,214,49,paper,720,472)
  text(profile ? '25–31 декабря' : (25+day)+' декабря',1004,214,38,foil,650,271,'right')
  const title = profile ? profile.lines : storyLines(day,score)
  const headline = Math.min(...title.map(s=>fit(s,128,820,958)))
  title.forEach((s,i)=>text(s,540,468+(i-.5)*headline,headline,i?foil:paper,820,958,'center'))

  if (profile) {
    c.drawImage(hero,29,552,1022,536)
    const caption = storyCaption(profile)
    const size = Math.min(...caption.map(s=>fit(s,51,555,940)))
    caption.forEach((s,i)=>text(s,540,1152+i*54,size,ink,555,940,'center'))
    const width = 112, pitch = 136
    rect(76,1388,928,2,ink)
    profile.scores.forEach((n,i)=>{
      const x=76+pitch*i, top=1388-n*1.04
      rect(x,top,width,n*1.04,fir)
      text(n,x+width/2,top-12,36,ink,735,width,'center')
      text(i+25,x+width/2,1436,33,quiet,490,width,'center')
    })
  } else {
    c.drawImage(hero,0,540,1080,840)
  }

  const qr = qrcode(0,'M')
  qr.addData(url)
  qr.make()
  const n=qr.getModuleCount(), cell=Math.floor(306/(n+8)), side=cell*(n+8)
  const ox=1004-side, oy=1750-side
  if (profile) {
    text(score+' из 700',73,1584,96,red,810,580)
    text('баллов за неделю',79,1651,43,ink,560,580)
  } else {
    text(score+' из 100',73,1473,112,red,820,602)
    const hook = eyeHooks[day]
    const size = Math.min(...hook.map(s=>fit(s,51,605,615)))
    hook.forEach((s,i)=>text(s,78,1563+55*i,size,ink,605,615))
  }
  const base = new URL(url)
  const short = base.host + base.pathname + (profile ? '' : '#'+(day+25))
  text(short,79,1732,36,quiet,560,616)

  // Deterministic paper grain, kept off the QR modules and quiet zone.
  const scan=c.getImageData(0,0,page.width,page.height)
  let seed=127
  for (let i=0;i<scan.data.length;i+=4) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const grain=seed>>>28
    if (grain<4) for (let k=0;k<3;k++) scan.data[i+k]+=grain%2?4:-6
  }
  c.putImageData(scan,0,0)
  rect(ox,oy,side,side,paper)
  for(let i=0;i<n;i++) for(let j=0;j<n;j++)
    if(qr.isDark(i,j)) rect(ox+(4+j)*cell,oy+(4+i)*cell,cell,cell,ink)
  const link=document.createElement('a')
  link.download = 'NSD-' + (profile ? profile.id : day+25) + '-story.png'
  link.href = page.toDataURL('image/png')
  link.click()
  page.width = page.height = 1
}

const eyePoster = (j,score,url) => printStory({day:j,score,url})
