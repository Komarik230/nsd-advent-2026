'use strict'

// Элементы сцены не перекрывают область нажатия окна.
const theatre = (() => {
  const cream = '#fff4d6', gold = '#ffcb5c', brick = '#b72531', teal = '#0c4945'
  const confetti = (x,y,r) => pos(x,y,path('M0 -7L1.7 -1.5L6 0L1.6 1.7L0 7L-1.6 1.7L-6 0L-1.7 -1.5Z', cream),r)
  const hanger = (j) => {
    const cord = ln('M0 0V30','#f0b467',1.8) + dot(0,4,3,'#9b5b39') + dot(-.8,3,1.3,cream)
    const wreath = times(14,i => {
      const t = i*Math.PI/7
      return dot(Math.sin(t)*14,Math.cos(t)*14,5.2,['#0c5041','#33765a','#21624a'][i%3]) +
        dot(Math.sin(t)*14-1,Math.cos(t)*14-2,1.8,i%2?gold:'#f26442')
    })
    const snow = times(6,i=>group(ln('M0 0V-18M-5 -14L0 -9L5 -14','#c2ecf6',2.4),'transform="rotate('+60*i+')"'))+dot(0,0,4,cream)
    const presents = rec(-14,-7,28,21,teal,1) + rec(-16,-11,32,7,'#2d8a70',1) + rec(-3,-11,6,25,gold) +
      ln('M0 -11Q-16 -23 -12 -13Q-11 -9 0 -11Q16 -23 12 -13Q11 -9 0 -11',gold,3)
    const ribbon = path('M-3 -13L-12 -20L-12 -9L-4 -11L-8 -3L0 -6L5 -2L5 -11L12 -8L13 -20L2 -13Z','#ff5142') + dot(0,-13,3.8,brick)
    const moon = path('M8 -19A20 20 0 1 0 19 9A19 19 0 0 1 8 -19',gold)+star(11,-8,6,cream)
    const pine = path('M0 -24L-12 -7H-7L-16 5H-10L-20 18H20L10 5H16L7 -7H12Z','#157364')+
      path('M0 -24V18H20L10 5H16L7 -7H12Z',teal)+ln('M-9 -6Q0 -1 9 -7M-14 5Q-4 9 14 2M-17 16Q2 19 15 11',gold,2)+star(0,-21,6,gold)
    const clock = dot(0,0,19,'#9e5533')+dot(0,-1,18,gold)+dot(0,-1,15,cream)+
      times(12,k=>dot(Math.sin(k*Math.PI/6)*12.5,Math.cos(k*Math.PI/6)*12.5-1,1.1,teal))+
      ln('M-5 -9L0 -1L0 -12',teal,2.1)+dot(0,-1,2.3,brick)
    const arts=[presents, wreath+ribbon,'',moon,snow,pine,clock]
    return svg(50,87,pos(25,2,cord+pos(0,44,arts[j])),'xMidYMin meet')
  }
  function reward(j) {
    if(j===2) return ''
    const labels=['Подарок','Венок','','Месяц','Снежинка','Елочка','Куранты']
    return '<span class="earnedTrim" role="img" aria-label="Украшение за '+(j+25)+' декабря. '+labels[j]+'">'+hanger(j)+'</span>'
  }
  function detail(j) {
    const steam = (x,y) => pos(x,y,times(3,k => group(
      path('M0 0C-2 -10 8 -8 3 -22Q12 -16 4 -8Z','#fff2ddaa'),
      'class="teaSteam" style="--dx:'+(k*5)+'px;animation-delay:-'+k*.86+'s"')))
    const starburst = (x,y) => group(confetti(x,y,.9),'class="starFlick"')
    const lights = [
      () => starburst(62,23)+starburst(69,91)+starburst(78,66),
      () => steam(48,104),
      () => group(path('M75 41L94 36V67L75 71Z','#ffce784a'),'class="projectLight"') + starburst(82,51),
      () => starburst(79,35)+starburst(26,42),
      () => group(ln('M84 83q7 3 6 10M87 78q10 3 8 15',gold,1.8),'class="projectLight"'),
      () => starburst(49,33)+starburst(23,78)+starburst(73,98),
      () => group(path('M32 46L90 21V75Z','#ffe09d48'),'class="projectLight"')
    ]
    return '<span class="roomAir" aria-hidden="true">'+svg(100,120,lights[j]())+'</span>'
  }
  // Разные скорости у отдельных слоев над крышей и перед фасадом.
  function smoke(x,y) {
    return pos(x,y,times(5,k => group(path('M-11 0C-22 -8 -9 -22 1 -18C9 -29 26 -18 19 -8Q26 6 4 3Q-7 11 -11 0Z','#f3f1e2'),
      'class="plume" style="animation-delay:-'+(k*1.25+x%5)+'s"')))
  }
  function zoom(button) {
    if(paused || !button.animate || !button.classList.contains('on')) return
    const a=button.getBoundingClientRect()
    const pane = document.createElement('span')
    pane.setAttribute('aria-hidden','true')
    pane.className='flyRoom'
    pane.style.cssText='left:'+a.x+'px;top:'+a.y+'px;width:'+a.width+'px;height:'+a.height+'px'
    pane.appendChild(button.querySelector('.cutScene').cloneNode(true))
    document.body.appendChild(pane)
    const dx=innerWidth*.5-(a.x+a.width/2), dy=innerHeight*.5-(a.y+a.height/2)
    const z=Math.min(8,Math.max(3,Math.min(innerWidth,460)/a.width*1.24))
    const at = (fraction, scale) => 'translate3d('+dx*fraction+'px,'+dy*fraction+'px,0) scale('+scale+')'
    const fly=pane.animate([
      {transform:at(0,1), opacity:1},
      {transform:at(.88,z*.8), opacity:1,offset:.60},
      {transform:at(1,z), opacity:0}
    ],{duration:480,easing:'cubic-bezier(.27,.58,.25,1)'})
    fly.onfinish=fly.oncancel=()=>pane.remove()
    const scene=box.querySelector('.game6,.storyReveal')
    if(scene) scene.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],
      {duration:255,delay:125,fill:'backwards',easing:'ease-out'})
  }
  function badge(j, mood='look') {
    const hat = [
      path('M21 27Q25 -2 65 6L82 14L67 14L72 24Q49 17 21 27',brick)+dot(81,14,6,cream)+ln('M21 26Q47 15 72 23',cream,7),
      path('M30 22L30 15C17 8 32 -1 39 5C42 -3 56 -2 57 5C70 -1 79 11 65 16L64 22Z',cream)+ln('M31 17H64','#e4bc83',2),
      ln('M16 33Q26 51 9 65M76 30Q65 51 87 65','#cc9d4f',2)+dot(14,48,4,gold)+dot(77,47,4,'#f77a50')+star(86,63,6,gold),
      ln('M11 41Q10 1 47 5Q83 1 84 41',gold,5)+dot(11,42,10,brick)+dot(84,42,10,brick)+dot(10,41,7,'#fc6953')+dot(83,41,7,'#fc6953'),
      path('M17 25Q20 4 47 5T77 25Z','#3c927e')+ln('M17 26Q47 20 78 26','#a2e3bf',7)+dot(47,6,6,cream),
      star(49,14,12,gold) + star(49,14,5,cream),
      path('M26 25L35 -2L66 24Z','#d83436')+ln('M32 13L50 12M29 20L57 18',gold,3)+dot(35,0,5,gold)
    ][j]
    const patch = mood==='wow'?dot(48,59,3.2,'#ee867d'):mood==='cool'? ln('M25 35L39 39M55 39L70 35','#0c1928',3):''
    const smile = mood==='happy'||mood==='pet'
    return winterCat(smile?1:-1,false).replace('</svg>',hat+patch+'</svg>')
  }
  const lines=[
    ['Елки в лидерах. А коробка от гирлянды мне?','Еще немного, и меня тоже нарядят.','Столько елок мне одному не уронить.'],
    ['Бюджет сошелся. Положи мне рыбки.','А если убрать огурцы, на рыбу хватит?','На сдачу берем лосось?'],
    ['Теперь из окна все видно. Даже птиц.','Я бы выбрал город, где больше птиц.','Я за Петербург. Там корюшка.'],
    ['Часы сверили, теперь можно спать.','Солнце вышло? Тогда я на подоконник.','Обожаю сумерки. Как раз время побегать.'],
    ['А я погоду по батарее определяю.','В такую погоду живу на батарее.','Меня на улицу только в пледе.'],
    ['Глазомер как у кота перед прыжком.','Макушку с балкона не достать.','Я просил когтеточку чуть поменьше.'],
    ['Ну все, теперь можно будить соседей.','Уже пора кричать «мяу»?','В каждом окне мне бы по миске.']
  ]
  function reaction(j,r) {
    if(!Number.isInteger(r?.accuracy)) return ''
    const pos = r.accuracy===100?0:(r.estimate > [6.4,11600,3,3,0,27,37][j]||r.meters>27||r.high>5||r.correct===1)?2:1
    return '<div class="catAside"><span aria-hidden="true">'+badge(j,['happy','wow','cool'][pos])+'</span><span>'+lines[j][pos]+'</span></div>'
  }
  function snack(i) {
    const spot=$('#box .miniCat'), text=$('#box .bowl b')
    if(!spot || !text || i<0) return
    spot.innerHTML=badge(1,i===1?'happy':'wow')
    const label=text.textContent
    text.textContent=['А под крышкой что?','Рыбу можешь отдать мне.','Моя миска тут, внизу.','Сыр уже с дырками. Это не я.','Банка примерзла.'][i]
    window.setTimeout(()=>{if(text.isConnected){text.textContent=label;spot.innerHTML=badge(1)}},1500)
  }
  function receipt(r) {
    const total = 11600
    const dish = dishes11[r.dish]
    return '<div class="tableCheck"><div class="checkDish">'+glyph(5+r.dish)+'<span>'+dish.name+'</span><b>'+fmt(dish.price)+' ₽</b></div>'+
      [[r.estimate,'Твоя оценка','mine'],[total,'Стол на четверых','correct']].map(([n,name,cls])=>
        '<div class="checkRow '+cls+'"><span>'+name+'</span><strong>'+fmt(n)+' ₽</strong><div><i style="--begin:'+r.estimate/161+'%;width:'+n/161+'%"></i></div></div>').join('')+
      '</div>'
  }
  return {smoke,detail,zoom,reward,reaction,badge,snack,receipt}
})()

