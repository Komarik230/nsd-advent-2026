'use strict'

// Separate paper props sit in front of the existing illuminated rooms.
// Every pane uses a local 100 × 120 coordinate system.
const stage = (() => {
  const clot = '#7b2628', butter = '#ffd36e', frost = '#d8f5ff', cream = '#fff4d8'
  function lamplight(x, y, i) {
    return pos(x,y,anim('ember', dot(0,0,6,'#ffb32a54') + dot(0,0,2.1,i%3 ? butter : cream) +
      dot(-.4,-.4,1.1,'#fffadd'),i*.22))
  }
  function action(j) {
    if (j === 0) return ln('M83 47Q96 44 102 35M76 72Q92 70 104 59','#733a20',1.3) +
      [[85,46],[94,42],[100,37],[100,63],[89,69],[79,72]]
        .map(([x,y],i) => lamplight(x,y,i)).join('')
    if (j === 1) {
      // The bowl is in the foreground. Pivot the spoon from the diner's wrist.
      const spoon = ln('M67 76L47 91','#6b3424',2.4) + ln('M67 75L47 90','#f8ca83',1.4) +
        path('M51 88Q46 96 40 91Q45 84 51 88','#ad7045') +
        path('M51 88Q46 93 40 90Q44 86 51 88','#ffedb9') + dot(46,88,1.9,'#95a347') + dot(43,89,1.6,'#e56b2f')
      return anim('taste', spoon) + path('M75 82L69 73Q62 71 64 77L69 85Z','#efad69') +
        path('M70 81L76 77L86 88L78 91Z','#8a2720')
    }
    if (j === 2) {
      const dream = ln('M0 0h6l-6 7h6',cream,1.6)
      return times(3,i=>pos(36,64,anim('snooze',dream,-1.2*i)))
    }
    if (j === 3) return anim('tag',ln('M17 86L24 96','#f2ca8b',1.35) +
      path('M21 96L26 93L35 98L29 108L20 102Z','#fbd995') + dot(24,97,1.2,clot) +
      ln('M26 99L31 102M24 101L28 104','#86472a',1))
    if (j === 4) return times(3,i=>pos(81,88,anim('aRing', ln('M0 -7q6 5 1 11',cream,1.6),-.38*i)))
    if (j === 5) return anim('pendant',ln('M54 43v14','#f7c253',1.1) +
      rec(52,55,4,4,butter)+dot(54,63,5.9,'#bc2726')+dot(52,61,1.6,cream)) +
      [[29,53],[42,59],[66,51],[82,63],[24,75],[66,79]].map(([x,y],i)=>lamplight(x,y,i)).join('')
    return anim('filmDust',path('M28 34L100 3V67L28 39Z','#ffe7a344')) +
      times(2,i=>pos(6+i*11,29,anim('takeUp',ln('M0 -6V6M-6 0H6M-4 -4L4 4M-4 4L4 -4','#311724',1.4))))
  }
  function ice(j,lit) {
    const branch = ln('M0 0L7 -15M3 -6L1 -12M5 -10L10 -12M2 -4L10 -7M7 -14L10 -17',frost,1) +
      ln('M0 0L2 -18M1 -10L-2 -15M1 -12L5 -17',cream,.7)
    const pattern = times(6,i => pos(i*7-1,120,branch, [.95,.55,.72,.44,.28,.2][i]))
    return '<span class="hoarfrost ' + (lit ? 'melt' : '') + '" aria-hidden="true">' +
      svg(100,120,path('M0 89Q4 110 24 115L18 116L52 120H0ZM100 71Q97 105 85 115L61 120H100Z', '#cbf3ff70') +
        pattern + pos(100,0,pattern,1,-1) + times(13,i=>dot((43*i+11*j)%98,119-(i%3)*2.8,.85,frost))) + '</span>'
  }
  // The travelling cat is decorative until tapped. The photograph hunt has
  // its own stable destination, which never changes during the hunt.
  let visitor, visitTimer, previous = -1
  function leave() {
    clearTimeout(visitTimer)
    if (!visitor) return
    const host = visitor.parentElement
    if (host) {
      host.setAttribute('aria-label',host.dataset.original)
      delete host.dataset.original
    }
    visitor.remove()
    visitor = null
    friend.classList.remove('outForWalk')
  }
  function relax() {
    leave()
    visitTimer = setTimeout(stroll, 4800)
  }
  function canWalk() {
    return !paused && !document.hidden && modal.hidden && houseMenu.hidden &&
      !friend.hidden && !wide && hunt < 0 && hiddenChapter() === -1
  }
  function stroll() {
    leave()
    if (!canWalk()) return
    const limits = sc.getBoundingClientRect()
    const rooms = [...sc.querySelectorAll('[data-side]')].filter(room=>{
      const r=room.getBoundingClientRect()
      return r.bottom > limits.top + 60 && r.bottom < limits.bottom + 5 && r.top > limits.top - 10
    })
    if (!rooms.length) return
    const host = rooms.find(room=>+room.dataset.side > previous) || rooms[0]
    previous = +host.dataset.side
    visitor = document.createElement('span')
    visitor.className = 'lookCat windowGuest'
    visitor.setAttribute('aria-hidden','true')
    visitor.innerHTML = winterCat()
    host.dataset.original = host.getAttribute('aria-label')
    host.setAttribute('aria-label',host.dataset.original + ', погладить Мандарина')
    host.appendChild(visitor)
    friend.classList.add('outForWalk')
    visitTimer = setTimeout(() => {
      if (!canWalk() || !visitor?.isConnected) return relax()
      if (host.matches(':focus-visible')) { visitTimer = setTimeout(relax,2800); return }
      visitor.classList.add('duck')
      visitTimer = setTimeout(rooms.length > 1 && host !== rooms.at(-1) ? stroll : relax, 420)
    }, 3200)
  }
  function petGuest(host) {
    if (!visitor || !host.contains(visitor)) return false
    clearTimeout(visitTimer)
    visitor.innerHTML = winterCat(1)
    visitor.classList.remove('duck')
    toast(['Я поливаю. Лапой.','Огурцы все еще на месте.','Это мой личный пляж.','Читаю с конца.','Уже пора ужинать?','Сосед какой-то холодный.','Пахнет молоком.'][+host.dataset.side],2200)
    visitTimer=setTimeout(relax,2550)
    return true
  }
  function entry(j) {
    leave()
    const button = $('#house [data-level="'+j+'"]')
    if (!button || paused || !button.animate || !button.classList.contains('on')) return
    clearEntry()
    const a=button.getBoundingClientRect(), view=sc.getBoundingClientRect()
    if (a.bottom < view.top+12 || a.top > view.bottom-12) return
    const x = view.left + view.width/2 - a.left - a.width/2
    const y = view.top + $('main').clientHeight/2 - a.top - a.height/2
    const zoom = Math.min(7.5, Math.max(view.width/a.width,view.height/a.height)*1.12)
    const pane = document.createElement('span')
    pane.setAttribute('aria-hidden','true')
    pane.className='flyRoom'
    pane.style.cssText='left:'+a.x+'px;top:'+a.y+'px;width:'+a.width+'px;height:'+a.height+'px'
    pane.style.setProperty('--room-depth',building.style.getPropertyValue('--room-depth'))
    for (const layer of button.querySelectorAll('.cutScene,.roomAir,.hoarfrost')) pane.appendChild(layer.cloneNode(true))
    document.body.appendChild(pane)
    const camera=(d,z)=>'translate3d('+x*d+'px,'+y*d+'px,0) scale('+z+')'
    const fly=pane.animate([
      {transform:camera(0,1), opacity:1},
      {transform:camera(.89,2.1),opacity:1,offset:.46},
      {transform:camera(1,zoom),opacity:1,offset:.8},
      {transform:camera(1,zoom*1.1),opacity:0}
    ],{duration:725,easing:'cubic-bezier(.36,.03,.24,1)'})
    fly.onfinish=fly.oncancel=()=>pane.remove()
    const light=modal.animate([{opacity:0},{opacity:0,offset:.44},{opacity:1}],
      {duration:545,easing:'ease-in'})
    const contents=box.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
      {duration:235,delay:485,fill:'backwards',easing:'ease-out'})
    pane.exit=()=>{fly.cancel();light.cancel();contents.cancel();pane.remove()}
  }
  function clearEntry() {document.querySelector('.flyRoom')?.exit()}

  // Lights, neighbours and a single continuous dolly out from the actual
  // roof. Re-using the house keeps the positions of every sill and ornament.
  let wide = false, finishTimer, curtain, marquee, running = false
  function neighbours(j) {
    // Paper profiles looking up at the fireworks. The near and far figures
    // have different poses so that each window reads as a separate flat.
    const dark = '#3a191a', ochre = '#bd5d25'
    function guest(x,y,s,flip,hair,dress,pose='still') {
      const styles = [
        path('M-16 0C-35 -14 -16 -34 4 -29Q16 -28 19 -17L11 -19L9 -12L-1 -14L-5 3Z',dark),
        path('M7 -21Q5 -30 -13 -24Q-29 -17 -16 3L-9 5L-6 -6L-1 -4L-1 -11L11 -19Z',dark)+dot(-22,-17,11,dark),
        path('M-23 23Q-32 -21 -16 -26Q9 -37 17 -16L5 -20L4 -11L-3 -10L0 21Z',dark),
        path('M-19 4Q-27 -12 -16 -24Q2 -33 15 -18Q0 -21 -4 -10L-7 -4L-14 -1Z',dark) +
          dot(-12,-19,10,dark)+dot(-1,-23,10,dark)+dot(8,-21,8,dark)]
      const head = path('M-15 -17Q1 -29 12 -15L14 -9L21 -6L15 -3L15 5Q15 9 4 9L5 20L-12 21L-10 4Z','#803620') +
        path('M11 -16L14 -9L21 -6L15 -4L14 3L11 7L4 7L11 2L8 -3Z',ochre) + styles[hair] +
        ln('M6 -9l4 -2',dark,2)
      const wave = pos(11,31,anim('saluting',
        path('M-4 -1L22 -8L24 -30L34 -30L36 -2L9 16Z',dress) +
        path('M25 -28L21 -34L23 -42L26 -38L30 -48Q33 -50 34 -43L35 -34L33 -28Z','#853926')))
      return pos(x,y,group(head,'transform="rotate(-13)"') +
        path('M-39 86L-28 33Q-23 13 -12 12L4 11Q16 10 24 44L33 86Z',dress) +
        path('M-14 11L7 9L10 15L-17 19Z',hair%2?'#99341c':'#d2843a') +
        path('M-25 46L-20 27L-21 75L-30 70Z','#2e120e44') + (pose==='wave'?wave:''),s,flip)
    }
    const fir = pos(0,0,path('M23 33L-4 65H8L-11 84H4L-9 107H52L37 86H48L30 66H42Z','#403322') +
      star(23,34,8,butter) + times(9,i=>dot(9+(i*17)%27,59+5*i,1.9,i%2?cream:'#e78623')))
    const plant = path('M80 107L76 93H96L92 107ZM87 94Q63 91 61 74Q82 75 87 94Q74 55 84 54Q94 69 87 94Q89 71 106 64Q100 88 87 94Z','#4a281c')
    const shade = pos(75,0,ln('M0 0V39',dark,1.8)+dot(0,44,8,cream)+path('M-14 32H11L23 45H-22Z',clot))
    const crowds = [
      guest(39,51,1.04,1,1,'#762421','wave') + plant,
      fir + guest(72,66,.89,-1,0,'#2c3430'),
      guest(68,53,1.13,-1,0,'#372221') + guest(31,67,.85,1,2,'#70221b'),
      shade + guest(36,58,1.22,1,3,'#363129'),
      plant + guest(25,49,.92,1,2,'#68241c') + guest(54,85,.54,1,3,'#37302c','wave'),
      guest(72,45,1.26,-1,1,'#4e2118')+guest(26,79,.65,1,0,'#902f21','wave'),
      guest(50,60,1.22,1,3,'#2d2822','wave')
    ]
    const drape=path('M0 0H30Q22 51 9 64L17 120H0ZM100 0H69Q78 48 92 64L85 120H100Z',j%3?'#a53426':'#59392c')
    const wire=ln('M0 14Q52 39 100 14','#9d4c23',1.8)+times(7,i=>dot(8+i*14,28-(i-3)**2*1.1,2,i%2 ? cream : '#fa692f'))
    const glow=[95,7,67,84,38,12,76][j]
    return '<span class="reunion" aria-hidden="true" style="--step:'+((6-j)*.16).toFixed(2)+'s">' +
      svg(100,120,rec(0,0,100,120,'#cb6124') + times(8,i=>dot(glow,55,115-i*10,'#ffc84439')) +
        path('M0 0L45 0L85 120H0Z','#ffd9952a') + drape + (j%2?'':wire) +
        group(crowds[j],'class="company"') + rec(0,105,100,16,'#7f3020')+rec(0,103,100,4,'#ffc46b')) + '</span>'
  }
  function frame() {
    if (!wide) return
    const w=sc.clientWidth,h=sc.clientHeight
    const land=w>h*1.28
    const entry=$('#entry')
    const visibleHeight=$('#house').offsetHeight+entry.offsetHeight+building.offsetWidth*.265
    const gap=parseFloat(getComputedStyle(marquee).top) || 10
    const topSpace=Math.max(land ? 16 : 106+gap, h*(land ? .11 : .245))
    const scale=Math.min(1,Math.max(100,h-topSpace-2)/visibleHeight)
    const dx=land ? w*.22 : 0
    const dy=h+2-(entry.offsetTop+entry.offsetHeight)*scale
    building.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')'
    const grove=$('#vista')
    const extra=w+(2*Math.abs(dx))
    const treeWidth=extra/scale
    grove.style.width=treeWidth+'px'
    grove.innerHTML=paperGarden(400*treeWidth/building.offsetWidth, true)
    marquee.classList.toggle('across',land)
    document.body.classList.toggle('acrossShot',land)
  }
  function reveal() {
    if (!wide || !running) return
    running=false
    clearTimeout(finishTimer)
    document.body.classList.add('creditsUp')
    curtain.hidden=true
    dock13.inert=false
    menuButton.inert=false
    marquee.hidden=false
    marquee.querySelector('button').focus({preventScroll:true})
  }
  function dismiss() {
    if (!wide) return
    wide=running=false
    clearTimeout(finishTimer)
    curtain.remove()
    marquee.remove()
    document.body.classList.remove('wideShot','creditsUp','acrossShot')
    sc.inert=dock13.inert=menuButton.inert=false
    building.style.removeProperty('transform')
    $('#vista').style.removeProperty('width')
    document.querySelectorAll('.reunion').forEach(el=>el.remove())
    launch.back(false)
    outside()
    fitFx()
    if (catFinal()) salute()
  }
  function returnToHouse() {
    dismiss()
    seek('top',true)
    sc.focus({preventScroll:true})
  }
  function start() {
    if (!catFinal() || wide) return
    leave()
    clearTimeout(settleFloor)
    wide=running=true
    sc.inert=dock13.inert=menuButton.inert=true
    const main=$('main')
    curtain=document.createElement('button')
    curtain.id='finishScene'
    curtain.type='button'
    curtain.setAttribute('aria-label','Перейти к итогам')
    curtain.onclick=reveal
    main.appendChild(curtain)
    const profile=persona.get()
    marquee=document.createElement('section')
    marquee.id='newYear'
    marquee.hidden=true
    marquee.innerHTML='<h2>С Новым годом!</h2><button class="myScore" aria-label="Открыть мои итоги">'+
      (profile ? '<b>'+profile.title+'</b> · '+profile.total+' из 700' : eyeSummary(dayResults11()).replace('<div','<span').replace('</div>','</span>') || 'Мои итоги')+
      ' <span aria-hidden="true">→</span></button><button id="leaveRoof">К дому</button><button id="encore">Ещё раз</button>'
    marquee.querySelector('.myScore').onclick=summary
    marquee.querySelector('#leaveRoof').onclick=returnToHouse
    marquee.querySelector('#encore').onclick=()=>{dismiss();finalSalute()}
    main.appendChild(marquee)
    document.body.classList.add('wideShot')
    // Set the first camera frame before applying the destination transform.
    building.getBoundingClientRect()
    for(const button of sc.querySelectorAll('[data-side]'))
      button.insertAdjacentHTML('beforeend',neighbours(Number(button.dataset.side)))
    curtain.focus({preventScroll:true})
    launch.back(true)
    frame()
    if(paused) reveal()
    else finishTimer=setTimeout(reveal,4350)
  }
  function back(){
    if(!wide) return false
    if(running) reveal()
    else returnToHouse()
    return true
  }
  return {action,ice,entry,clearEntry,leave,petGuest,relax,frame,start,back,dismiss,
    get active(){return wide}, get playing(){return running}}
})()

