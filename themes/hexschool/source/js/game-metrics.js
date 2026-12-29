// 只觀察遊戲主動通知的生命週期，不存取玩家資料或遊戲儲存空間。
;(function () {
  'use strict'
  if (typeof window === 'undefined' || window.seanV11) return
  const host = location.hostname
  const local = host === '127.0.0.1' && window.__v011Preview === true
  const sites = {'boss-mahjong':'mahjong',popkart:'popkart','reborn-villainess':'duanyun',blog:'blog',course:'course'}
  const site = local ? window.__v011Site : host.endsWith('.es2idea.com') && sites[host.slice(0,-12)]
  if (!site) return
  const stream = 'G-KD5W9RGBR5'
  const games = ['mahjong','popkart','duanyun']
  const key = local ? 'v011_lab' : '__Secure-sv_last_play'
  const scope = '; Path=/; SameSite=Lax' + (local ? '' : '; Secure; Domain=es2idea.com')
  const safe = fn => (...args) => { try { return fn(...args) } catch { /* 遙測故障不影響遊戲 */ } }
  let denied = false
  function allowed() {
    return !denied && navigator.doNotTrack !== '1' && !navigator.globalPrivacyControl &&
      !window['ga-disable-' + stream] && window.seanAnalyticsConsent !== false &&
      !window.dataLayer?.some?.((v,i,list) => v?.[0]==='consent' && v[2]?.analytics_storage==='denied' &&
        !list.slice(i+1).some(w=>w?.[0]==='consent' && w[2]?.analytics_storage==='granted'))
  }
  const read = safe(name => document.cookie.split('; ').find(t=>t.startsWith(name+'='))?.slice(name.length+1))
  const write = safe((name,value,seconds) => {document.cookie=name+'='+value+'; Max-Age='+seconds+scope})
  const attribution = safe(()=>{
    if (!allowed() || (site==='course' && document.body?.dataset.learningGa!==stream)) return {}
    const [id,ts,entry] = (read(key)||'').split('.')
    const age = Date.now()-Number(ts)
    if (!games.includes(id) || !(age>=0 && age<1800000)) return {}
    return {game_id:id, source_game:id, game_origin:entry==='home'?'home':'other'}
  })
  const deliver = safe((name,fields)=>{
    if (!allowed()) return
    if (!local && !window.gtag && (games.includes(site) || document.body?.dataset.learningOnly==='yes')) {
      window.dataLayer ||= []
      window.gtag = function(){window.dataLayer.push(arguments)}
      window.gtag('js',new Date())
      window.gtag('config',stream,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
        page_location:location.origin+location.pathname,page_referrer:''})
      const tag=document.createElement('script')
      tag.async=true
      tag.referrerPolicy='origin'
      tag.src='https://www.googletagmanager.com/gtag/js?id='+stream
      document.head.appendChild(tag)
    }
    const params={...fields,send_to:stream,page_location:location.origin+location.pathname,page_referrer:''}
    if(window.gtag) window.gtag('event',name,params)
    else if (!local) {
      const q=window.dataLayer ||= []
      ;(function(){q.push(arguments)})('event',name,params)
    }
  })
  const goal = safe((name,fields={})=>{
    const source=attribution()
    if (source?.source_game) deliver(name,{...source,...fields})
  })
  const click = safe((name,params)=>{
    if(!allowed()) return
    if(name==='game_click' && games.includes(params.placement)){
      params.game_id=params.placement
      write(key+'_'+params.placement,String(Date.now()),300)
    } else if (/^(course_click|course_catalog_click|contact_cta_click|training_click|trial_click|post_.*click)$/.test(name)) {
      Object.assign(params,attribution())
    }
  })
  let lastPage=''
  const page = safe(path=>{
    const route=path.replace(/\/$/,'')||'/'
    if(lastPage===route) return
    lastPage=route
    if(route==='/corporate-training') goal('game_training_view')
    else if(route==='/courses'||route==='/ai-short-video'||/^\/courses\/[\w-]+$/.test(route)){
      goal('game_course_view',{course_id:route==='/courses'?'catalog':route.split('/').pop(),course_site:site})
    }
  })
  let round, previous, lastTick=0, lastWrite=0, lastAction=0, pending=0, elapsed=0, active=false
  let entry='other', band=0
  const playing=()=>!!round?.started && !document.hidden && round.ready() && allowed()
  function mark(){
    const now=Date.now()
    if (now-lastWrite>=5000 || !lastWrite || !read(key)?.startsWith(site+'.')){
      write(key,[site,now,entry].join('.'),1800)
      lastWrite=now
    }
  }
  function emit(name,fields){
    deliver(name,{game_id:site,game_origin:entry,game_mode:round.mode,level_name:round.level,...fields})
  }
  function flush(){
    const sec=Math.floor(pending/1000)
    if (sec>0) { pending-=sec*1000;emit('game_play_time',{active_seconds:sec}) }
  }
  const tick = safe((stop=false)=>{
    if(!round?.started)return
    if(!allowed()){round=null;active=false;pending=0;return}
    const now=performance.now()
    if(active && now-lastTick<4000){
      const ms=Math.max(0,Math.min(now,lastAction+60000)-lastTick)
      pending+=ms
      elapsed+=ms
      const steps=[60,180,300,600]
      if(elapsed>=steps[band]*1000)emit('game_time_reached',{play_band:String(steps[band++])+'s'})
    }
    lastTick=now
    active=!stop && now-lastAction<60000 && playing()
    if(!active || pending>=30000)flush()
  })
  function reset(){
    if(round?.started) previous=round.level
    tick(true)
    round=null
    active=false
    pending=elapsed=band=lastWrite=0
  }
  const prepare=safe((mode,level,ready)=>{
    reset()
    if(mode && games.includes(site))round={mode,level:site+'_'+mode+'_'+level,ready,started:false}
  })
  const input=safe(()=>{
    if(!round || document.hidden) return
    const now=performance.now()
    if(round.started && now-lastAction<500 && active)return
    if(!round.ready() || !allowed()) return
    if(!round.started){
      const via=key+'_'+site
      const age=Date.now()-Number(read(via))
      if(age>=0 && age<300000){entry='home';write(via,'',0)}
      round.started=true
      mark()
      emit('game_play_start')
      emit('level_start')
      if(previous===round.level)emit('game_retry')
    }else{tick();if(!round)return;mark()}
    lastTick=lastAction=now
    active=true
  })
  const end=safe((result,passed,complete=false)=>{
    if(!round?.started)return
    tick(true)
    if(!round)return
    const fields={game_result:result}
    if(typeof passed==='boolean'){
      fields.success=passed
      fields.level_status=passed?'pass':'fail'
    }else fields.level_status='finished'
    emit('level_end',fields)
    if(complete && passed)emit('game_complete',fields)
    previous=passed===false?round.level:null
    round=null
  })
  window.seanV11={prepare,input,end,stop:safe(reset),attribution,click,page,goal,
    consent:safe(value=>{denied=!value;if(denied){reset();for(const s of ['',...games.map(x=>'_'+x)])write(key+s,'',0)}})}
  if(site==='blog')page(location.pathname)
  if(!games.includes(site))return
  setInterval(()=>tick(),500)
  document.addEventListener('visibilitychange',()=>tick(document.hidden))
  window.addEventListener('pagehide',()=>tick(true))
  window.addEventListener('pageshow',()=>tick())
})()
