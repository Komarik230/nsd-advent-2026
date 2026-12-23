'use strict'

const winterGames = [null, null, null, sunGame, frostGame, treeGame, midnightGame]

function winterResult(j, r) {
  const item = winterGames[j]
  const links = item.sources.map(([label, url]) =>
    '<a href="' + url.replaceAll('&','&amp;') + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a>').join('')
  const sources = item.methodology ? '' : item.sources.length === 1 ? links :
    '<details><summary>Источники</summary>' + links + '</details>'
  return '<section class="storyReveal">' + eyeKicker(j, r.accuracy + ' из 100') +
    '<h2>' + item.headline + '</h2><div class="eyePlot">' + item.chart(r) + '</div>' +
    '<p class="eyeDeck">' + item.explanation + '</p>' + (item.methodology || '') +
    '<div class="eyeCredits winterCredits">' + sources +
    '<details><summary>Как начисляем баллы</summary><p>' + item.scoring + '</p></details></div></section>'
}

// Each independent graphic is also exported at 1080 × 1350.
function winterSheet(j) {
  const [big, , , , credit] = winterGames[j].card
  const dark = '#0a3639', pale = '#fff5db', gold = '#ffcb73', blue = '#92b8eb', mint = '#a9e3ce'
  const tx = (x,y,t,s=16,c=pale,w=700,a='start') => txt9(x,y,t,s,c,w,a)
  const right = (y,t,c=pale) => tx(402,y,t,16,c,700,'end')
  const title = (a,b) => tx(28,169,a,21) + tx(28,194,b,21)
  const note = (a,b) => tx(29,441,a,16,pale,500) + tx(29,463,b,16,pale,500)
  let art = rec(0,0,432,540,dark) + pos(350,22,editionMark,1.05) +
    tx(29,38,'НОВЫЙ ГОД НА ГЛАЗ',14,mint,800) + tx(29,58,j+25+' декабря 2026',14,pale,500) +
    tx(26,136,big,j===3?60:68,gold,800) + ln('M29 487h373','#48716d',1) + tx(29,513,credit,14,mint)
  if (j === 3) {
    art += title('длятся гражданские сумерки','в Мурманске 28 декабря') +
      rec(30,218,12,12,'#315759') + tx(49,229,'Ночь',14) +
      rec(114,218,12,12,blue) + tx(133,229,'Сумерки',14) + rec(232,218,12,12,gold) + tx(251,229,'Световой день',14)
    const bar = (a,b,y,c) => rec(30+a*372/1440,y,(b-a)*372/1440,13,c)
    sunGame.cities.forEach(({name,dawn,dusk,rise,set,length},i) => {
      const y = 262 + i*50
      const duration = rise == null ? 'Сумерки · '+big : 'День · '+length
      art += tx(29,y,name) + right(y,duration,rise == null ? blue : gold) + bar(0,1440,y+8,'#315759') + bar(dawn,dusk,y+8,blue)
      if (rise != null) art += bar(rise,set,y+8,gold)
    })
    art += times(5,i => tx(30+93*i,401,String(i*6).padStart(2,'0')+':00',12,mint,500,i===0?'start':i===4?'end':'middle')) +
      note('Солнце не взойдет. Сумерки с 10:22 до 15:16','на 54 мин дольше, чем день в Архангельске.')
  } else if (j === 4) {
    art += title('между рекордами тепла','и холода 31 декабря в Москве')
    const x = t => 37 + (t+40)*7.16
    art += rec(x(-40),300,358,16,'#416366') + rec(x(-37.9),300,x(0)-x(-37.9),16,blue) +
      rec(x(0),300,x(5.1)-x(0),16,gold)
    for (let t=-40;t<=10;t+=10) {
      art += ln('M'+x(t)+' 320v9',mint,1.5) + tx(x(t),348,(t>0?'+':'')+String(t).replace('-','−'),14,mint,600,'middle')
    }
    for (const [t,col,year,val] of [[-37.9,blue,'1978','−37,9 °C'],[5.1,gold,'1925','+5,1 °C']]) {
      const side = t<0?'start':'end'
      art += tx(x(t),247,year+' год',16,pale,600,side) + tx(x(t),278,val,25,col,800,side) +
        dot(x(t),308,12,dark) + dot(x(t),308,8,col)
    }
    const lo = x(-37.9), hi = x(5.1)
    art += ln(`M${lo} 367v7H${hi}v-7`,mint,1.5) +
      tx((lo+hi)/2,398,big,19,mint,760,'middle') +
      note('Между рекордами прошло 53 года.','Наблюдения в Москве ведут с 1879 года.')
  } else if (j === 5) {
    art += title('высота главной новогодней ели','на Соборной площади Кремля')
    art += rec(56,240,126,162,'#963a39') + times(9,i =>
      rec(56,240+18*i,126,2,'#de885f') + times(5,k => {
        const x = 64 + k*24, y = 244+i*18
        return rec(x,y,13,12,(k*9+i*7)%11>4?gold:'#18313a') + rec(x+6,y,1,12,'#682536')
      })) + rec(52,237,134,4,pale) + rec(299,366,14,36,'#c27d54')
    for(let i=4;i>=0;i--) {
      const y = 240+26*i, w = 28+i*11
      art += path('M306 '+y+'l'+(-w)+' 44h'+(2*w)+'Z','#489b7b') +
        path('M306 '+y+'v44h'+w+'Z','#226959') +
        times(5,n=>dot(306+(n-2)*w*.36,y+39-Math.abs(n-2)*3,2.7,n%2?gold:pale))
    }
    art += star(306,238,12,gold) + ln('M24 402H406M211 240v162M206 240h10M206 402h10',mint,1.6) +
      rec(189,307,45,26,dark) + tx(211,326,'27 м',17,gold,800,'middle') +
      note('Это девять этажей по три метра. Для площади','выбрали 95-летнюю ель из-под Клина.')
  } else {
    art += title('жителей России встретят','Новый год раньше, чем в Москве') +
      tx(29,237,'Время в Москве',14,mint) + tx(402,237,'Доля населения',14,mint,700,'end')
    midnightGame.timeline.slice(8).forEach(({time,share},i) => {
      const y = 270+i*50, col = i===0 ? gold : mint
      art += tx(29,y,time) + right(y,fmt(+share.toFixed(1))+'%',col) +
        rec(30,y+8,372,13,'#315759') + rec(30,y+8,3.72*share,13,col)
    })
    art += note('Доли считаем нарастающим итогом по месту','постоянного жительства в 85 регионах.')
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 432 540">'+art+'</svg>'
}

