'use strict'

// Messages and story cards share a question without giving away the answer.
const eyeHooks = [
  ['На что сильнее вырос', 'спрос перед праздником?'],
  ['Хватит ли 10 000 ₽', 'на стол для четверых?'],
  ['В каких городах больше', 'заложили на украшения?'],
  ['Узнаешь город', 'по длине дня?'],
  ['Каким бывает мороз', '31 декабря в Москве?'],
  ['Сколько этажей', 'в кремлевской елке?'],
  ['В Москве 23:00. У кого', 'уже Новый год?'],
]

// Personal totals and invitations are two prints of the same holiday edition.
async function printStory({day, score, url, profile, portrait}) {
  const page = document.createElement('canvas')
  page.width = 1080
  page.height = 1920
  const c = page.getContext('2d',{alpha:false,willReadFrequently:true})
  const ink = '#0c3033', paper = '#fff7e6', red = '#a32b25'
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
  function layer(src) {
    return new Promise((ok,fail) => {
      const im = new Image()
      im.onload = () => ok(im)
      im.onerror = fail
      im.src = src
    })
  }
  const svgLayer = markup => layer('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup))
  const logo = document.querySelector('header>svg').cloneNode(true)
  logo.setAttribute('width', '306')
  logo.setAttribute('height', '204')
  const room = getComputedStyle(document.documentElement).getPropertyValue('--room-lit').trim()
  const src = room.slice(4,-1).trim().replace(/^['"]|['"]$/g,'')
  const [brand, hero, rooms] = await Promise.all([
    svgLayer(logo.outerHTML.replaceAll('#FFF7E5',ink)),
    svgLayer(profile ? portrait.replace('<svg ', '<svg width="1980" height="1038" ') :
      theatre.badge(day).replace('<svg ', '<svg width="810" height="810" ')),
    profile ? null : layer(src),
    document.fonts.ready,
  ])
  rect(0,0,page.width,page.height,paper)
  c.drawImage(brand,76,142,135,90)
  text('Новый год на глаз',249,205,49,ink,740,472)
  text(profile ? '25–31 декабря' : (25+day)+' декабря',1004,205,35,red,630,271,'right')
  rect(76,264,928,3,ink)
  const title = profile ? profile.lines : eyeHooks[day]
  const headline = Math.min(...title.map(s=>fit(s,profile?102:91,825,946)))
  title.forEach((s,i)=>text(s,540,429+(i-.5)*headline*1.03,headline,ink,825,946,'center'))

  if (profile) {
    c.drawImage(hero,29,546,1022,536)
    profile.caption.forEach((s,i)=>text(s,540,1134+i*51,43,ink,520,935,'center'))
    const width = 112, pitch = 136
    rect(76,1388,928,2,ink)
    profile.scores.forEach((n,i)=>{
      const x=76+pitch*i, top=1388-n*1.2
      rect(x,top,width,n*1.2,fir)
      text(n,x+width/2,top-12,36,ink,735,width,'center')
      text(i+25,x+width/2,1436,33,quiet,490,width,'center')
    })
  } else {
    // Layered cut-paper window, using the exact room and cat from this day.
    function arch(x,y,w,base,fill) {
      c.beginPath()
      c.moveTo(x,base)
      c.lineTo(x,y+w/2)
      c.arc(x+w/2,y+w/2,w/2,Math.PI,0)
      c.lineTo(x+w,base)
      c.closePath()
      c.fillStyle=fill
      c.fill()
    }
    const cut = (d,fill) => {
      c.fillStyle=fill
      c.fill(new Path2D(d))
    }
    arch(184,565,712,1301,'#e5d4ad')
    arch(184,554,712,1292,ink)
    arch(199,569,682,1292,'#ac5934')
    arch(205,575,670,1292,'#ebb269')
    c.save()
    arch(217,587,646,1292,ink)
    c.clip()
    const cell = rooms.width/3
    const tile = day === 5 ? 7 : day
    c.drawImage(rooms,(tile%3)*cell+1,Math.floor(tile/3)*cell+1,cell-2,cell-2,217,587,646,705)
    c.restore()
    for (let i=0;i<4;i++) {
      c.save()
      const s=[.56,.84,.83,.49][i]
      c.translate([104,193,887,976][i],1292)
      c.scale(s,s)
      for (let k=0;k<4;k++) {
        const w = 119-k*17, y=-8-103*k
        cut('M0 '+(y-192)+'L-'+w+' '+y+'L0 '+(y-20)+'L'+w+' '+y+'Z',i%2?fir:'#417670')
        cut('M0 '+(y-192)+'V'+(y-20)+'L'+w+' '+y+'Z',ink)
        cut('M0 '+(y-192)+'L-'+w*.56+' '+(y-84)+'l28 -17 13 9 13-16 30 3Z',paper)
      }
      c.restore()
    }
    cut('M47 1288 Q125 1265 240 1274 L681 1274 Q840 1252 1033 1288 V1300 H47 Z','#f6e5c1')
    rect(124,1300,832,16,ink)
    rect(177,1316,726,14,'#dcab5b')
    c.drawImage(hero,558,907,390,390)
  }

  const qr = qrcode(0,'M')
  qr.addData(url)
  qr.make()
  const n=qr.getModuleCount(), cell=Math.floor(306/(n+8)), side=cell*(n+8)
  const ox=1004-side, oy=1770-side
  if (profile) {
    text(score+' из 700',73,1620,96,red,810,580)
    text('баллов за неделю',79,1682,43,ink,560,580)
  } else {
    text('У меня',79,1452,48,ink,550)
    text(score+' из 100',73,1584,110,red,815,596)
    text(score===100 ? 'А у тебя получится?' : 'А у тебя сколько?',79,1673,52,ink,610,585)
  }
  text('t.me/infact_russia',79,1760,36,quiet,500)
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
