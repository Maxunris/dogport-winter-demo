import {preview} from './flow.js'
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const dog=document.body.dataset, dialog=$('#dialog'), lightbox=$('#lightbox')
const status=$('#toast'), amountLabel=n=>Number(n).toLocaleString('ru-RU')+' ₽'
let timer
function notice(text) {
  clearTimeout(timer)
  status.textContent=text
  timer=setTimeout(()=>status.textContent='',3600)
}
for (const b of all('[data-close]')) b.onclick=()=>b.closest('dialog').close()
for (const el of [dialog,lightbox]) el.onclick=e=>{
  if(e.target!==el)return
  const r=el.getBoundingClientRect()
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) el.close()
}
const active=()=>$('.gallery [aria-pressed=true]')
const photos=all('[data-image]'), studio=$('#studio'), model=$('#model')
let stage, loading, current=0
function select(button) {
  active()?.setAttribute('aria-pressed','false')
  button.setAttribute('aria-pressed','true')
  studio.hidden=button!==model
  $('#expand').hidden=!studio.hidden
  stage?.visible(!studio.hidden)
}
function show(index) {
  current=(index+photos.length)%photos.length
  const item=photos[current],image=item.querySelector('img')
  select(item)
  for(const node of [$('#photo'),$('#lightbox img')]) {node.src=image.src;node.alt=image.alt}
  $('#caption').textContent=item.getAttribute('aria-label')+' · '+(current+1)+' / '+photos.length
}
photos.forEach((b,i)=>b.onclick=()=>show(i))
$('#expand').onclick=()=>{show(current);lightbox.showModal()}
$('#prev').onclick=()=>show(current-1)
$('#next').onclick=()=>show(current+1)
lightbox.onkeydown=e=>{
  if(e.key==='ArrowRight')show(current+1)
  if(e.key==='ArrowLeft')show(current-1)
}
let swipe
$('#lightbox img').onpointerdown=e=>{swipe=e.clientX}
$('#lightbox img').onpointerup=e=>{
  if(Math.abs(e.clientX-swipe)>40)show(current+(e.clientX<swipe?1:-1))
}
model.onclick=async()=>{
  select(model)
  if(loading || stage)return
  loading=true
  try {
    await import('./three.min.js')
    await import('./stage.js')
    const image=photos[0].querySelector('img')
    await image.decode()
    stage=window.startProfileScene(studio, Number(dog.model), image)
    stage.visible(!studio.hidden)
  } catch {
    $('#stage-status').textContent='3D недоступно в этом браузере. Выберите снимок внизу.'
    $('#animation').hidden=true
  } finally { loading=false }
}

function panel(title,content) {
  $('#pane').innerHTML=`<span class="overline">${dog.name} · Демо</span><h2 tabindex="-1" id="modal-title">${title}</h2>${content}`
  if(!dialog.open)dialog.showModal()
  $('#modal-title').focus()
  dialog.scrollTop=0
}
const back='<button class="btn line wide" id="return">Вернуться к профилю</button>'
function info(title,text) {
  panel(title,'<p>'+text+'</p>'+back)
  $('#return').onclick=()=>dialog.close()
}
$('#share').onclick=async()=>{
  const url=new URL($('[aria-current=page]').href)
  try {
    await navigator.clipboard.writeText(url.href)
    notice('Ссылка на страницу скопирована')
  } catch {
    panel('Поделиться','<label>Скопируйте ссылку на эту страницу<input id="address" readonly></label>'+back)
    $('#address').value=url.href
    $('#address').select()
    $('#return').onclick=()=>dialog.close()
  }
}
const canGift=dog.gift==='true', canSupport=dog.support==='true'
const price=Number(dog.price)
const disclaimer='<p class="fine">Это пробный шаг. Деньги не спишутся. Данные не отправляются.</p>'
function start(kind,monthly=false,amount='500') {
  if(kind==='meet')return info('Знакомство','Уточните у команды приюта, возможна ли встреча. Перед поездкой согласуйте время и узнайте, как лучше подойти к собаке. Запись через эту страницу пока закрыта.')
  if(!canSupport || (kind!=='support' && !canGift))return
  const order=kind==='order', support=kind==='support'
  const title=order?'Заказ в пункт выдачи':support?'Выберите сумму':'Подарок'
  const buttons=['300','500','1000'].map(n=>`<button data-amount="${n}" type="button" aria-pressed="${amount===n}">${amountLabel(n)}</button>`).join('')
  panel(title,`<form id="form">${support?`
    <div class="switch" aria-label="Как часто помогать" role="group">
      <button type="button" data-cycle="once" aria-pressed="${!monthly}">Разово</button>
      <button type="button" data-cycle="month" aria-pressed="${monthly}">Ежемесячно</button>
    </div>
    <div class="prices">${buttons}</div>
    <label>Сумма в рублях<input id="amount" type="text" inputmode="numeric" required pattern="[1-9][0-9]{0,5}" maxlength="6" value="${amount}" autocomplete="off"></label>
    <label class="agree" ${monthly?'':'hidden'}><input id="consent" type="checkbox" ${monthly?'required':''}>Я выбираю ежемесячный взнос для этой собаки</label>
    <p class="fine">Вы пробуете общую помощь этой собаке. Это отдельный взнос, он не оплачивает подарок.</p>`:`
    <h3>${$('#wish').textContent}</h3>
    <p>${order?'Примерная стоимость':'Стоимость в каталоге'} — ${amountLabel(price)}</p>
    ${order?'<p>Сначала согласуйте товар и пункт выдачи с приютом. После заказа передайте волонтёру код получения. В демо адрес и код не требуются.</p>':''}`}
    ${disclaimer}<button class="btn primary wide" id="continue">Проверить выбор</button>
  </form>`)
  if(support){
    const value=$('#amount')
    for(const b of all('[data-cycle]'))b.onclick=()=>{
      monthly=b.dataset.cycle==='month'
      all('[data-cycle]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
      $('.agree').hidden=!monthly
      $('#consent').required=monthly
      $('#consent').checked=false
    }
    const sync=()=>{
      for(const b of all('[data-amount]')) b.setAttribute('aria-pressed',String(b.dataset.amount===value.value))
      value.setCustomValidity(/^[1-9]\d{0,5}$/.test(value.value)?'':'Введите целую сумму от 1 до 999 999 ₽')
    }
    for(const b of all('[data-amount]')) b.onclick=()=>{value.value=b.dataset.amount;sync()}
    value.oninput=sync
  }
  $('#form').onsubmit=e=>{
    e.preventDefault()
    const result=preview({kind,amount:$('#amount')?.value,monthly,recipient:dog.id,consent:$('#consent')?.checked,giftPrice:price,canGift,canSupport})
    if(!result || result.recipient!==dog.id)return
    const action=order?'Самостоятельный заказ в пункт выдачи':support?(result.monthly?'Ежемесячная помощь':'Разовая помощь'):$('#wish').textContent
    panel('Проверьте выбор',`<p>${action}</p><h3>${dog.name} · ${amountLabel(result.amount)}${result.monthly?' в месяц':''}</h3>${disclaimer}
      <button class="btn primary wide" id="confirm">Подтвердить в демо</button>
      <button class="btn line wide" id="edit">Изменить выбор</button>`)
    $('#edit').onclick=()=>start(kind,result.monthly,String(result.amount))
    $('#confirm').onclick=()=>info('Проба завершена',order?'Заказ не создан. Приют не получал сообщения.':'Списаний не было. Подписка не оформлена. История помощи осталась без изменений.')
  }
}
for(const button of all('[data-action]')) button.onclick=()=>{
  const action=button.dataset.action
  start(action==='monthly'?'support':action,action==='monthly')
}
