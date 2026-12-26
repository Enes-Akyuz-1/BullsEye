if('serviceWorker' in navigator){
 const sw=navigator.serviceWorker,notice=$('notice')
 let applying=false,occupied=!!sw.controller
 sw.addEventListener('controllerchange',()=>{
  if(applying)location.reload()
  else if(occupied){notice.hidden=false;$('apply').onclick=()=>location.reload()}
  occupied=true
 })
 sw.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  function check(){
   if(reg.waiting&&sw.controller){
    notice.hidden=false
    $('apply').onclick=()=>{save();applying=true;if(reg.waiting)reg.waiting.postMessage('APPLY');else location.reload()}
   }
  }
  function watch(){reg.installing?.addEventListener('statechange',()=>setTimeout(check,50))}
  reg.addEventListener('updatefound',watch);watch();check()
  function refresh(){if(!document.hidden){check();reg.update().catch(()=>{})}}
  document.addEventListener('visibilitychange',refresh)
  window.addEventListener('online',refresh)
  setInterval(refresh,900000)
  return sw.ready
 }).then(()=>{if(!broken)$('status').textContent='✓ Çevrimdışı oynamaya hazır'})
 .catch(()=>{if(!broken)$('status').textContent='Çevrimdışı kurulum tamamlanamadı'})
}
