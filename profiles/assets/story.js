// Все способы перелистывания вызывают тот же обработчик, что и выбор миниатюры.
const album=document.querySelector('.album')
const expand=album.querySelector('#expand')
const count=album.querySelector('#frame-count')
const photos=[...album.querySelectorAll('[data-image]')]
const activeIndex=()=>photos.findIndex(button=>button.getAttribute('aria-pressed')==='true')
function step(delta){
  const index=activeIndex()
  if(index>=0)photos[(index+delta+photos.length)%photos.length].click()
}
album.addEventListener('keydown',event=>{
  if(event.target!==expand && !event.target.matches('[data-image]'))return
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return
  event.preventDefault()
  step(event.key==='ArrowRight'?1:-1)
  if(event.target!==expand)photos[activeIndex()].focus({preventScroll:true})
})
function caption(){
  const index=activeIndex()
  count.hidden=index<0
  if(index<0)return
  count.textContent=photos[index].querySelector('span').textContent+' · '+(index+1)+' / '+photos.length
}
// Переключение из полноэкранного режима также меняет снимок в альбоме.
new MutationObserver(caption).observe(album.querySelector('.gallery'),{
  subtree:true,attributeFilter:['aria-pressed']
})
let down, suppressClick=false
expand.addEventListener('pointerdown',event=>{
  suppressClick=false
  if(!event.isPrimary||event.button!==0){down=null;return}
  down={id:event.pointerId,x:event.clientX,y:event.clientY}
  expand.setPointerCapture(event.pointerId)
})
expand.addEventListener('pointercancel',()=>{down=null})
expand.addEventListener('pointerup',event=>{
  if(!down||event.pointerId!==down.id)return
  const dx=event.clientX-down.x,dy=event.clientY-down.y
  down=null
  if(Math.abs(dx)<38||Math.abs(dx)<Math.abs(dy)*1.4)return
  suppressClick=true
  step(dx<0?1:-1)
})
expand.addEventListener('click',event=>{
  if(suppressClick&&event.detail!==0)event.stopImmediatePropagation()
  suppressClick=false
},true)
