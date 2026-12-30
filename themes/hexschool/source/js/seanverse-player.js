(() => {
'use strict';
const $ = selector => document.querySelector(selector)
const all = selector => Array.from(document.querySelectorAll(selector))
const player=$('#player'), video=$('#player select')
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
all('[data-media]').forEach(link=>link.onclick=event=>{
  if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  if($('#help')?.open) $('#help').close()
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
all('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{
    const r=dialog.getBoundingClientRect()
    if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)) dialog.close()
  })
})
})()
