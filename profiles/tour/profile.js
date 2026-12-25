'use strict'
const get = id=>document.getElementById(id)
const query = new URLSearchParams(location.search)
const code = query.get('dog')
const view = query.get('view') ?? 'home'
const dog = Object.hasOwn(residents,code) ? residents[code] : null
const text = (id,str)=>get(id).textContent=str
const normalize = s=>s.trim().toLowerCase().replaceAll('ё','е')
function home() {
 get('catalog').hidden=false
 if(dog){
  get('resume').hidden=false
  get('resume').href=petLink('walk',code)
  text('resume','Продолжить · '+dog.name)
 }
 const entries=Object.entries(residents).sort((a,b)=>a[1].name.localeCompare(b[1].name,'ru',{numeric:true}))
 function search(){
  const q=normalize(get('search').value)
  const fragment=document.createDocumentFragment()
  for(const [id,d] of entries){
   if(!normalize(d.name).includes(q))continue
   const link=document.createElement('a')
   link.href=petLink('profile',id)
   if(code===id)link.setAttribute('aria-current','true')
   const title=document.createElement('strong'),place=document.createElement('span')
   title.textContent=d.name;place.textContent=d.address
   link.append(title,place);fragment.append(link)
  }
  text('count',fragment.childElementCount?'Найдено '+fragment.childElementCount+' из '+entries.length:'Нет совпадений. Проверь кличку.')
  get('list').replaceChildren(fragment)
 }
 get('search').oninput=search
 window.addEventListener('pageshow',search)
 search()
}
function profile(){
 get('profile').hidden=false
 document.title=dog.name+' · Догпорт'
 get('home').href=petLink('home',code)
 text('place',dog.address)
 text('name',dog.name)
 if(dog.image){
  const photo=get('photo')
  photo.src=dog.image;photo.alt=dog.name
  photo.parentElement.hidden=false
  photo.nextElementSibling.textContent=dog.caption
 }
 const story={
  profile:dog.story||'Загляни в 3D-тур, чтобы увидеть это место и передать привет.',
  meet:'Знакомство · пробная страница. Встречу и её условия подтверждает команда приюта. Здесь заявка не отправляется.',
  help:'Общая помощь приюту · пробная страница. Выбранная собака сохранится для возврата. Адресного сбора и списаний здесь нет.'
 }
 text('story',story[view])
 for(const target of ['walk','meet','help']){
  get(target).href=petLink(target,code)
  get(target).hidden=view===target
 }
 text('walk',dog.address.startsWith('Рядом')?'К Доминике в 3D':'К вольеру в 3D')
 get('back').hidden=view==='profile'
 get('back').href=petLink('profile',code)
}
if(query.getAll('dog').length>1||query.getAll('view').length>1||(query.has('dog')&&!dog))get('missing').hidden=false
else if(view==='home')home()
else if(dog&&['profile','help','meet'].includes(view))profile()
else get('missing').hidden=false
