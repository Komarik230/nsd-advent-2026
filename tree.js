'use strict'

// One common baseline. Every floor is 21 SVG units high, every metre is 7.
const treeGame = (() => {
  const height = 27
  const treeScale = h => [Math.min(1.13, .33 + h/40), h/36]
  const scene = (estimate = null) => {
    const reveal = estimate !== null
    const windows = times(9, floor => {
      const y = 118 + 21 * floor
      return rec(20,y+19,91,2,'#682832') + rec(20,y,91,1,'#da8566') +
        times(4, i => {
          const x = 25 + i * 22, lit = (floor * 37 + i * 7) % 13 < 7
          return rec(x-1,y+3,14,15,'#632332',1) + rec(x,y+4,12,12,lit?'#ffc458':'#173141') +
            rec(x+1,y+5,9,4,lit?'#ffe9a8':'#274457') +
            rec(x+5,y+4,1.3,12,'#722532') + rec(x-2,y+16,16,2,'#fff2dc',.6)
        })
    })
    let branches = ''
    for (let n=6;n>=0;n--) {
      const w = 19 + 7*n, y = 53 + n*28
      const layer = path('M0 -46L'+(-w)+' 16L-13 12L-17 18L0 14L18 19L16 11L'+w+' 16Z', '#0a3634') +
        path('M0 -48L'+(-w)+' 12L-13 8L-17 14L0 10L18 15L16 7L'+w+' 12Z', n%2?'#237262':'#1c634f') +
        path('M0 -48L0 10L18 15L16 7L'+w+' 12Z','#144e46') +
        path('M0 -48L'+(-w)+' 12L-13 8Z','#44967f') +
        ln('M'+(-w*.8)+' 2Q0 21 '+w*.8+' 2','#f6be69',1.45) +
        times(3+(n%3), i => {
          const t = 2*i/(2+n%3)-1
          return dot(w*.75*t,12-t*t*9,2.7,['#e9624f','#ffdea0','#ffb438'][i%3])
        })
      branches += pos(0,y,layer)
    }
    const marks = [0,6,12,18,24,30,36,40].map(n => {
      const y = 307 - n*7
      return ln('M81 '+y+'h7','#ffe9b8',1) +
        '<text x="92" y="'+(y+(n?4:-3))+'" class="treeTick" fill="#ffefca" font-size="14" font-weight="570">'+n+'</text>'
    }).join('')
    const tree = rec(-7,208,14,44,'#985342') + branches
    // Nine bands of 21 units, including the snow on the parapet. The same
    // 307-unit baseline and 7 units per metre are used for both trees.
    const tower = rec(19,118,94,189,'#92313c') + rec(14,118,6,189,'#632233') + windows +
      path('M11 121Q28 117 45 119Q66 117 89 119Q97 118 115 119V122H11Z','#fff2dd')
    const compare = (h, x, ghost) => {
      const [w,s] = treeScale(h)
      const [startW,startS] = treeScale(estimate)
      const ink = ghost ? '#ffcd79' : '#a2e8cf'
      const style = '--h:'+s+';--w:'+w*.64+';--startH:'+startS+';--startW:'+startW+';--dx:'+(215-x)+'px'
      return '<g transform="translate('+x+' 307)" class="'+(ghost?'treeGuess':'treeActual')+'" style="'+style+'">' +
        '<g class="treeStretch">'+pos(0,-252,tree)+'</g>' +
        '<g class="treeLevel">'+star(0,0,9,ink) +
        '<text y="-10" text-anchor="middle" fill="'+ink+'" font-size="15" font-weight="780">'+h+' м</text></g></g>'
    }
    const pair = reveal ? compare(estimate,159,true) + compare(height,259,false) :
      '<g id="treeShape">' + tree + '</g>' +
      '<g id="treeClimber">' + cat(0,0,.61) + '</g>' +
      '<g id="treeMarker">' + ln('M-80 0H-15M15 0H78','#ffe8a6',1.2) +
      dot(0,0,15,'#975123') + dot(0,0,13.7,'#ffdea4') + star(0,0,11,'#aa2930') +
      '<g class="treeArrows">' + path('M-5 -19L0 -25L5 -19ZM-5 19L0 25L5 19Z','#ffe4aa') + '</g></g>'
    const farHouses = times(20,i => {
      const x = i * 36 + 2, y = 247 + Math.sin(i*37)*20
      return rec(x,y,33,90,'#1c4d56') + path('M'+x+' '+y+'l14 -11 19 11Z','#224e55') +
        times(4,level=>times(3,k=>rec(x+k*10+4,y+level*13+2,5,7,(i*6+level*k)%7?'#153b47':'#af8e60')))
    })
    const roof = reveal ? path('M79 118H303','none','#b8e4d3',1,'stroke-dasharray="3,4"') : ''
    return svg(720,335,
      rec(0,0,720,335,'#10333f') +
      times(104,k => dot((k*137+k*k)%717,(k*61+3*k*k)%217,.5+(k%4)*.28,'#d7e3dd99')) +
      dot(477,46,16,'#f9d992') + dot(484,39,14,'#10333f') +
      farHouses +
      path('M0 308Q80 311 175 308Q262 306 323 310Q430 305 520 308L720 305V335H0Z','#ccdee2') +
      pos(200,0,group(tower,'transform="scale(.67 1)"') + ln('M81 307H308','#ffe9b8',1) + marks + roof + pair) +
      path('M0 319Q60 306 200 321Q293 306 353 319T520 316L720 312V335H0Z','#fff3e0') +
      (reveal ? [[359,'Твоя оценка','#7e3227'],[459,'В Кремле','#094c48']].map(([x,t,c]) =>
        '<text x="'+x+'" y="329" fill="'+c+'" font-size="13" font-weight="680" text-anchor="middle">'+t+'</text>').join('') : ''),
      'xMidYMid slice')
  }
  function render(g) {
    panel('<p class="treeLead">Какой высоты елка в Кремле?</p>' +
      '<p class="treeHint">Потяни за звезду. Этаж — три метра.</p>' +
      '<div class="treeBoard"><div id="treeHill" role="slider" tabindex="0" aria-label="Высота елки в метрах" ' +
      'aria-valuemin="3" aria-valuemax="40" aria-orientation="vertical">' + scene() + '</div>' +
      '<div class="treeControl"><button id="treeLess" aria-label="Ниже на метр">−</button>' +
      '<output id="treeMeters"></output><button id="treeMore" aria-label="Выше на метр">+</button></div></div>' +
      '<button class="primary" id="treeConfirm">Сравнить с кремлевской елкой</button>')
    const hill = $('#treeHill')
    function place(h, initial=false) {
      g.meters = Math.max(3, Math.min(40, Math.round(h)))
      const y = 307 - g.meters * 7
      const [width, height] = treeScale(g.meters)
      $('#treeShape').setAttribute('transform','translate(215 '+y+') scale('+width+' '+height+')')
      // The paws stay on a real branch. On short trees he waits in the snow.
      const bough = g.meters < 11 ? -1 : g.meters < 18 ? 6 : g.meters < 25 ? 5 : g.meters < 32 ? 4 : 3
      const x = bough<0 ? 260 : 215 + (14+7*bough)*width
      const paws = bough<0 ? 307 : y + (59+bough*28)*height
      $('#treeClimber').setAttribute('transform','translate('+x+' '+paws+')')
      if (!initial) hill.classList.add('treeMeasured')
      $('#treeMarker').setAttribute('transform','translate(215 '+y+')')
      $('#treeMeters').value = g.meters + ' м'
      hill.setAttribute('aria-valuenow',g.meters)
      hill.setAttribute('aria-valuetext',g.meters+' м')
      $('#treeLess').disabled = g.meters <= 3
      $('#treeMore').disabled = g.meters >= 40
      storeGame13()
    }
    const drag = e => {
      const r = hill.getBoundingClientRect()
      place((307 - 335 * (e.clientY-r.top) / r.height) / 7)
    }
    hill.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return
      hill.setPointerCapture(e.pointerId)
      drag(e)
    }
    hill.onpointermove = e => { if(hill.hasPointerCapture(e.pointerId)) drag(e) }
    hill.onkeydown = e => {
      const step = {ArrowUp:1,ArrowRight:1,ArrowLeft:-1,ArrowDown:-1,PageUp:3,PageDown:-3,Home:-40,End:40}[e.key]
      if(step) {e.preventDefault();place(g.meters+step)}
    }
    $('#treeMore').onclick = () => place(g.meters+1)
    $('#treeLess').onclick = () => place(g.meters-1)
    $('#treeConfirm').onclick = () => win()
    place(g.meters,true)
  }

  return {
    title:'Елка в этажах',
    create: () => ({meters:18}),
    render,
    result(g) {
      const delta = Math.abs(g.meters-height)
      return {meters:g.meters, accuracy:Math.max(0,100-4*delta),
        metric:'Твоя оценка — '+g.meters+' м', line:'Ель из-под Клина высотой 27 м. Дереву 95 лет.'}
    },
    chart(r) {
      const delta = Math.abs(r.meters-height)
      return '<div class="treeReveal" role="img" aria-label="Твоя оценка — '+r.meters+' м. Высота ели в Кремле — '+height+' м.">'+
        scene(r.meters)+'</div><div class="eyeVerdict">'+
        (delta ? 'Твоя елка на '+delta+' м '+(r.meters>height?'выше':'ниже') : 'Метр в метр!')+'</div>'
    },
    headline:'Елка высотой с девятиэтажку',
    explanation:'Ель для Соборной площади Кремля срубили под Клином. За 95 лет она выросла до 27 метров.',
    scoring:'За каждый метр ошибки снимаем четыре балла из 100. Минимум — ноль.',
    sources:[['Управление делами Президента РФ','https://udprf.ru/content/glavnuyu-novogodnyuyu-yolku-strany-spilili-v-gorodskom-okruge-klin']],
    card:['27 м','высота главной новогодней ели России в декабре 2026 года',
      'Это девять этажей по три метра. Возраст дерева — 95 лет.',
      'Ель из-под Клина выбрали для Соборной площади Кремля.',
      'Управление делами Президента РФ'],
  }
})()

