'use strict'

// The same short, spoiler-free question appears in the message and the story.
const eyeHooks = [
  ['Елка или уборка?', 'Где спрос вырос сильнее?'],
  ['Хватит ли 10 000 ₽', 'на стол для четверых?'],
  ['Какие три города', 'зажгут Новый год?'],
  ['Узнаешь город', 'по световому дню?'],
  ['Какой мороз бывал', 'в Москве 31 декабря?'],
  ['Сколько этажей', 'в кремлевской елке?'],
  ['В Москве 23:00. Кто уже', 'встретил Новый год?'],
]
async function eyePoster(j, score, url) {
  const size = 1080
  const cv = document.createElement('canvas')
  cv.width = size
  cv.height = 1920
  const c = cv.getContext('2d')
  const brown = '#862834', cream = '#fff2d6', gold = '#ffcb75', green = '#062f33'
  function rect(x,y,w,h,fill) {
    c.fillStyle = fill
    c.fillRect(x,y,w,h)
  }
  function text(str,x,y,px,fill=cream,weight=760,max=910) {
    c.font = weight + ' ' + px + 'px "RS NEWS Sans Variable", Arial, sans-serif'
    c.fillStyle = fill
    c.fillText(str,x,y,max)
  }
  function sparkle(x,y,r) {
    c.fillStyle = gold
    c.beginPath()
    c.moveTo(x,y-r)
    for (let k=1; k<=8; k++) {
      const t = k * Math.PI / 4
      const d = k%2 ? r*.18 : r
      c.lineTo(x + d*Math.sin(t), y - d*Math.cos(t))
    }
    c.fill()
  }
  function loadLayer(source) {
    return new Promise((resolve,reject) => {
      const im = new Image()
      im.onload = () => resolve(im)
      im.onerror = reject
      im.src = source
    })
  }
  const svgLayer = markup => loadLayer('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup))
  const sheet = getComputedStyle(document.documentElement).getPropertyValue('--room-lit').trim()
  const src = sheet.slice(4,-1).trim().replace(/^['"]|['"]$/g,'')
  const logo = document.querySelector('header>svg').cloneNode(true)
  logo.setAttribute('width', '306')
  logo.setAttribute('height', '204')
  const [rooms, cat, brand] = await Promise.all([
    loadLayer(src),
    svgLayer(winterCat().replace('<svg ', '<svg width="520" height="520" ')),
    svgLayer(logo.outerHTML), document.fonts.ready,
  ])
  rect(0,0,size,1920,green)
  rect(0,0,size,24,brown)
  c.drawImage(brand,80,145,141,94)
  text('НОВЫЙ ГОД НА ГЛАЗ',272,185,37,gold,770)
  text((25+j) + ' декабря',272,231,34,cream,490)
  sparkle(948,194,61)
  sparkle(882,142,24)
  eyeHooks[j].forEach((line,i) => text(line,76,377+90*i,87,cream,810,927))
  function arch(x,y,w,h) {
    c.beginPath()
    c.moveTo(x,y+h)
    c.lineTo(x,y+w/2)
    c.arc(x+w/2,y+w/2,w/2,Math.PI,0)
    c.lineTo(x+w,y+h)
    c.closePath()
  }
  c.save()
  c.shadowColor = '#00151a'
  c.shadowBlur = 35
  c.shadowOffsetY = 16
  arch(190,557,700,682)
  c.fillStyle=gold
  c.fill()
  c.restore()
  arch(199,566,682,673)
  c.fillStyle=brown
  c.fill()
  c.save()
  arch(223,590,634,649)
  c.clip()
  const cell = rooms.width/3
  const tile = j === 5 ? 7 : j
  c.drawImage(rooms,(tile%3)*cell+1,Math.floor(tile/3)*cell+1,cell-2,cell-2,223,590,634,649)
  c.restore()
  sparkle(106,730,38)
  sparkle(160,678,15)
  sparkle(932,890,30)
  rect(144,1230,792,31,cream)
  rect(171,1261,738,18,'#c5814b')
  rect(205,1279,670,16,'#a85e3f')
  c.drawImage(cat,632,934,329,319)
  const qr = qrcode(0,'M')
  qr.addData(url)
  qr.make()
  const n = qr.getModuleCount()
  const scale = Math.floor(305/(n+8)), side = scale*(n+8)
  const ox = 995-side, oy = 1410
  rect(ox,oy,side,side,'#fffdf4')
  for(let y=0;y<n;y++) for(let x=0;x<n;x++) if(qr.isDark(y,x))
    rect(ox+(4+x)*scale,oy+(4+y)*scale,scale,scale,'#061e20')
  text('МОЙ РЕЗУЛЬТАТ',81,1454,34,gold,760)
  text(score+' из 100',74,1579,113,cream,800,575)
  text(score===100 ? 'Сможешь повторить?' : 'Попадешь точнее?',82,1660,46,gold,680,573)
  text('t.me/infact_russia',82,1770,33,cream,520)
  text('Сканируй и сыграй',ox,1741,30,cream,500,side)
  const link = document.createElement('a')
  link.download = 'NSD-' + (j+25) + '-story.png'
  link.href = cv.toDataURL('image/png')
  link.click()
}
