// Все публикации сохраняют одну и ту же структуру, включая резерв на GitHub Pages.
export const variants={
 winter:['crystal','play','magic'],food:['road','kitchen','mill'],
 kennels:['yard','wood','snow'],care:['garden','clinic','sky']
}
const names={winter:'К снежному шару',food:'К сбору на корм',kennels:'К вольерам',care:'К сбору на лечение'}
export function profileLink(slug,site,scene){
  if(!variants[site]?.includes(scene)||!/^[a-z]+$/.test(slug))throw Error('Проверьте переход к собаке')
  return '../profiles/'+slug+'/?from='+site+'-'+scene
}
export function returnLink(origin){
  for(const [site,scenes] of Object.entries(variants))for(const scene of scenes){
    if(origin===site+'-'+scene)return {text:names[site],path:site+'/#'+scene}
  }
  return null
}
