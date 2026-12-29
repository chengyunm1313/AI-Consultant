(() => {
'use strict';
const $ = selector => document.querySelector(selector)
const all = selector => Array.from(document.querySelectorAll(selector))
const scenes = all('.scene'), art = all('.scene .art'), copy = all('.scene .copy')
const nav = $('nav'), menu = $('.menu'), next = $('#next'), stage = $('.pin')
const controls = all('nav [data-go], .segment button')
const reduce = matchMedia('(prefers-reduced-motion:reduce)')
const narrow = matchMedia('(max-aspect-ratio:6/5)')
const labels = ['人氣連載','遊戲世界','創作現場','課程邀約']
const prompts = ['往下玩遊戲','走進幕後','探索課程與邀課','閱讀實戰筆記']
const clamp = x => Math.min(1,Math.max(x,0))
const ease = x => clamp(x)**2 * (3-2*clamp(x))
let height, current = -1, frame, reading = false, target = null
let wheelDistance=0, resting, touching = false, gestureStart = null, travel = 0
const header = $('header'), glint = $('.glint')
function setMenu(on) {
  menu.setAttribute('aria-expanded', String(on))
}
function select(index) {
  if (index === current) return
  current = index
  controls.forEach(b => {
    if (+b.dataset.go === index) b.setAttribute('aria-current','step')
    else b.removeAttribute('aria-current')
  })
  if(index===4){ scenes.forEach(s=>s.inert=true);return }
  $('.chapters b').textContent = '0' + (index+1)
  $('#now').textContent = labels[index]
  $('#next span').textContent = prompts[index]
  scenes.forEach((s,i) => s.inert = i !== index)
}
function paint() {
  frame = 0
  const raw = Math.max(0, scrollY / height)
  reading = raw > 3.45
  header.classList.toggle('reading-mode', raw > 3.08)
  const pos = Math.min(3,raw)
  const i = Math.min(2,Math.floor(pos))
  let u = ease((pos-i-.1)/.8)
  if (reduce.matches) u = Math.round(u)
  const active = i + Math.round(u)
  select(reading ? 4 : active)
  const a = u === 1 ? i+1 : i
  const turn = u>0 && u<1
  scenes.forEach((s,k)=>{
    const visible = turn ? k===i || k===i+1 : k===a
    s.style.visibility = visible?'visible':'hidden'
    if (!visible) return
    const enter = k===i+1
    const opacity = enter ? ease((u-.43)/.5) : 1-ease((u-.06)/.5)
    copy[k].style.opacity = opacity
    copy[k].style.translate = '0 '+((enter?1:-1)*(1-opacity)*28)+'px'
    s.style.opacity = 1
    s.style.transform = 'none'
    s.style.zIndex = enter ? 2 : 1
    art[k].style.scale = '1'
  })
  glint.style.opacity = 0
  if(!turn) return
  const out=scenes[i], incoming=scenes[i+1]
  // 第一幕沿金光翻頁，第二幕把遊戲畫面收進工作室的螢幕。
  if (i===0) {
    art[i].style.scale = 1 + u*.09
    incoming.style.opacity = ease((u-.08)/.8)
    art[i+1].style.scale = 1 + (1-u)*.12
    glint.style.transform = 'translateX('+((u-.5)*166)+'%)'
    glint.style.opacity = .57*Math.sin(Math.PI*u)
  } else if (i===1) {
    const scale = 1 - .81*u
    out.style.zIndex=3
    out.style.transform = 'translate('+ (u*(narrow.matches?-21:12)) +'%, '+ (u*(narrow.matches?-29:-16)) +'%) scale('+scale+')'
    out.style.opacity=1-ease((u-.23)/.61)
    art[i+1].style.scale=1+(1-u)*.16
  } else {
    art[i].style.scale=1+u*.07
    art[i+1].style.scale=1+(1-u)*.22
    incoming.style.opacity=ease((u-.04)/.91)
  }
}
function measure(){
  const old=height
  height=stage.getBoundingClientRect().height
  if(old && height!==old && scrollY<=3*old+1) {
    cancelTravel()
    scrollTo(0,Math.round(scrollY/old)*height)
  }
  paint()
}
function go(index){
  setMenu(false)
  if ($('dialog[open]')) $('dialog[open]').close()
  travelToScene(index)
}
// 手指和滾輪持續操作時由瀏覽器原生捲動，放手後才補完尚未走完的轉場。
function cancelTravel(){
  clearTimeout(resting)
  if(travel) cancelAnimationFrame(travel)
  travel=0
  target=null
}
function travelToScene(index){
  cancelTravel()
  gestureStart=null
  target=index
  const from=scrollY
  const to=index===4?$('#notes').getBoundingClientRect().top+scrollY-48:index*height
  const start=performance.now()
  const duration=reduce.matches?0:Math.min(1030,390+Math.abs(to-from)/height*310)
  function step(time){
    const u=duration?clamp((time-start)/duration):1
    window.scrollTo(0,from+(to-from)*ease(u))
    if(u<1) travel=requestAnimationFrame(step)
    else {target=null;travel=0}
  }
  step(start)
}
function begin(){
  cancelTravel()
  if(gestureStart===null) gestureStart=scrollY
}
function settle(){
  clearTimeout(resting)
  if(touching || travel || gestureStart===null) return
  resting=setTimeout(()=>{
    const comingBack=gestureStart>3*height
    const delta=wheelDistance || scrollY-gestureStart
    wheelDistance=0
    gestureStart=null
    if(scrollY>=3*height || scrollY<=0 || !delta) return
    const pos=scrollY/height
    const nextIndex=comingBack&&pos>2.52?3:Math.abs(delta)<Math.min(52,height*.1)?Math.round(pos):
      delta>0?Math.ceil(pos-.05):Math.floor(pos+.05)
    if(Math.abs(pos-nextIndex)>.001) travelToScene(nextIndex)
  },145)
}
window.addEventListener('wheel',event=>{
  if(event.ctrlKey || $('dialog[open]') || Math.abs(event.deltaY)<=Math.abs(event.deltaX))return
  if (gestureStart===null) wheelDistance=0
  wheelDistance+=event.deltaY*(event.deltaMode===1?16:1)
  begin()
  settle()
},{passive:true})
window.addEventListener('touchstart',()=>{
  if($('dialog[open]'))return
  wheelDistance=0
  touching=true
  gestureStart=null
  begin()
},{passive:true})
for(const type of ['touchend','touchcancel']) window.addEventListener(type,()=>{touching=false;settle()},{passive:true})
window.addEventListener('pointerdown',()=>{if(travel)cancelTravel()},{passive:true})
window.addEventListener('resize',measure)
window.addEventListener('pageshow',measure)
window.addEventListener('scroll',()=>{
  if (!frame) frame=requestAnimationFrame(paint)
  settle()
},{passive:true})

reduce.addEventListener('change',paint)
all('[data-go]').forEach(el=>el.onclick=()=>go(+el.dataset.go))
next.onclick=()=>go(Math.min(4,current+1))
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!header.contains(e.target)||e.target.closest('a'))setMenu(false)})
document.addEventListener('keydown',e=>{
  if($('dialog[open]')) return
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true') {setMenu(false);menu.focus();return}
  if(e.key==='Home'||e.key==='End'||e.key===' ')cancelTravel()
  if(e.altKey||e.metaKey||e.ctrlKey||reading||e.repeat) return
  const change = ['ArrowDown','ArrowRight','PageDown'].includes(e.key)?1:['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:0
  if(change){
    e.preventDefault()
    go(Math.max(0,Math.min(4,(target??current)+change)))
  }
})
measure()
const player=$('#player'), video=$('#player select'), making=$('#making')
const {videos,podcasts,courses} = JSON.parse($('#seanverse-data').textContent)
function loadVideo(){
  const id=video.value
  const podcast=podcasts.find(item=>item.id===id)
  const item=podcast || videos.find(item=>item.id===id)
  $('#player-title').textContent=item.title
  $('#series').hidden=!item.title.startsWith('穿成惡毒女配')
  $('#lesson').textContent=item.lesson
  const link=$('#lessonLink'),ask=$('#ask')
  link.textContent=item.cta+' ↗'
  link.href=courses[item.course]+'?utm_source=seanverse&utm_medium='+(podcast?'podcast':'portfolio')+'&utm_content='+id+(item.course==='trial'?'#trial':'')
  ask.href=ask.dataset.training+(podcast?'#gold':id==='SfiRZCCfl08'?'#brand':'#video')
  for (const button of [link,ask]) button.dataset.trackPlacement=id
  $('#related').hidden=!item.article
  $('#clip').hidden=!item.clip
  if(item.article) $('#related').href=item.article
  if(item.clip) $('#clip').href='https://www.youtube.com/shorts/'+item.clip
  const f=document.createElement('iframe')
  f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
  f.referrerPolicy='strict-origin-when-cross-origin'
  f.title=video.selectedOptions[0].textContent
  f.src='https://www.youtube-nocookie.com/embed/'+video.value+'?playsinline=1&rel=0&autoplay=1'
  $('.screen').replaceChildren(f)
  $('#yt').href='https://www.youtube.com/watch?v='+video.value
}
$('#helpOpen').onclick=()=>$('#help').showModal()
all('[data-media]').forEach(link=>link.onclick=event=>{
  if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  if($('#help').open) $('#help').close()
  video.value=link.dataset.media
  player.showModal()
  loadVideo()
})
video.onchange=()=>{
  loadVideo()
  const type=podcasts.some(item=>item.id===video.value)?'podcast_open':'video_open'
  window.gtag?.('event',type,{placement:video.value,page_path:location.pathname,link_url:$('#yt').href})
}
player.onclose=()=>$('.screen').replaceChildren()
$('#behind').onclick=()=>{making.showModal();making.scrollTop=0}
all('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{
    const r=dialog.getBoundingClientRect()
    if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)) dialog.close()
  })
})
const list=$('#note-list'), filters=all('.note-topics button')
const [featured,...cards]=[...list.children,...$('#more-notes').content.children]
filters.forEach(button=>button.onclick=()=>{
  filters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)))
  list.replaceChildren(featured,...button.dataset.cards.split(' ').map(index=>cards[index]))
})

// 保留舊首頁的四幕錨點。
function openChapter(){
  const index=['#a','#b','#c','#d'].indexOf(location.hash)
  if(index>=0) go(index)
}
window.addEventListener('hashchange',openChapter)
openChapter()
})()
