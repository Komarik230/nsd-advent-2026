'use strict'

// На одной шкале дом высотой 12 × 3 м и ель от основания до верхушки.
const treeGame = (() => {
  const height = 27
  const scene = () => {
    const windows = times(12, floor => {
      const y = 55 + 21 * floor
      return rec(20,y-2,91,2,'#682832') + rec(20,y,91,1,'#da8566') +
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
    const marks = times(7, n => {
      const y = 307 - n*42
      return ln('M118 '+y+'h8','#ffe9b8',1) +
        '<text x="135" y="'+(y+4)+'" fill="#ffefca" font-size="12" font-weight="570">'+n*6+'</text>'
    })
    return svg(320,335,
      rec(0,0,320,335,'#0b353c') +
      times(42,k => dot(k*87%317,k*61%262, .6 + (k%4)*.26,'#d7e3dd99')) +
      dot(279,37,18,'#f9d992') + dot(287,31,16,'#0b353c') +
      path('M0 245L28 227L78 246L144 214L173 226L192 203L267 221L320 194V335H0Z','#1b4952') +
      rec(19,55,94,252,'#92313c') + rec(14,55,6,252,'#632233') + windows +
      rec(31,40,14,15,'#99333c') + rec(29,38,18,4,'#ffeaca') +
      rec(12,50,102,5,'#152c37') + path('M11 52Q26 42 46 47Q63 43 88 47Q107 44 115 52Z','#fff2dd') +
      marks + path('M0 310Q69 302 123 310Q230 297 320 308V335H0Z','#ccdee2') +
      '<g id="treeShape">' + rec(-7,208,14,44,'#985342') + branches + '</g>' +
      '<g id="treeMarker">' + ln('M-65 0H-15M15 0H62','#ffe8a6',1.2) +
      dot(0,0,15,'#975123') + dot(0,0,13.7,'#ffdea4') + star(0,0,11,'#aa2930') +
      path('M-5 -19L0 -25L5 -19ZM-5 19L0 25L5 19Z','#ffe4aa') + '</g>' +
      path('M0 321Q93 306 153 319T320 316V335H0Z','#fff3e0'))
  }
  function render(g) {
    panel('<p class="treeLead">Какой высоты главная елка в Кремле в декабре 2026 года?</p>' +
      '<p class="treeHint">Потяни звезду. Для масштаба один этаж дома равен 3 метрам.</p>' +
      '<div class="treeBoard"><div id="treeHill" role="slider" tabindex="0" aria-label="Высота елки в метрах" ' +
      'aria-valuemin="3" aria-valuemax="40" aria-orientation="vertical">' + scene() + '</div>' +
      '<div class="treeControl"><button id="treeLess" aria-label="Ниже на метр">−</button>' +
      '<output id="treeMeters"></output><button id="treeMore" aria-label="Выше на метр">+</button></div></div>' +
      '<button class="primary" id="treeConfirm">Проверить высоту</button>')
    const hill = $('#treeHill')
    function place(h) {
      g.meters = Math.max(3, Math.min(40, Math.round(h)))
      const y = 307 - g.meters * 7, scale = g.meters * 7 / 252
      $('#treeShape').setAttribute('transform','translate(231 '+y+') scale('+Math.min(1.08, .28 + scale*.88)+' '+scale+')')
      $('#treeMarker').setAttribute('transform','translate(231 '+y+')')
      $('#treeMeters').value = g.meters + ' м'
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
    place(g.meters)
  }

  return {
    title:'Елка в этажах',
    create: () => ({meters:18}),
    render,
    result(g) {
      const delta = Math.abs(g.meters-height)
      return {meters:g.meters, accuracy:Math.max(0,100-4*delta),
        metric:'Твоя высота — '+g.meters+' м', line:'Ель из-под Клина высотой 27 м. Дереву 95 лет.'}
    },
    chart(r) {
      const delta = Math.abs(r.meters-height)
      return [[r.meters,'Твоя оценка','myGuess'],[height,'Ель на Соборной площади','realValue']]
        .map(([h,name,tone]) => '<div class="eyeRow '+tone+'"><div><span>'+name+'</span><b>'+h+' м</b></div>'+
          '<div class="eyeTrack"><i style="width:'+100*h/40+'%"></i></div></div>').join('')+
        '<div class="eyeVerdict">'+ (delta ? 'Разница — '+delta+' м' : 'Метр в метр!')+'</div>'
    },
    headline:'Елка высотой с девятиэтажку',
    explanation:'На Соборную площадь Кремля привезли 95-летнюю ель из-под Клина. Ее высота — 27 м. Получается девять этажей, если считать по три метра на этаж.',
    scoring:'За каждый метр разницы вычитаем 4 балла из 100. Минимум — 0.',
    sources:[['Управление делами Президента РФ','https://udprf.ru/content/glavnuyu-novogodnyuyu-yolku-strany-spilili-v-gorodskom-okruge-klin']],
    card:['27 м','высота главной новогодней ели России в декабре 2026 года',
      'Это девять этажей по три метра. Возраст дерева — 95 лет.',
      'Ель из-под Клина выбрали для Соборной площади Кремля.',
      'Управление делами Президента РФ'],
  }
})()

