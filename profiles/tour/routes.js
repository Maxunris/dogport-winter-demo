// Локальный договор адресов. Ключ — код каталога, не номер снимка и не кличка.
function petLink(view,id) {
  const page = view==='walk' ? 'walk.html' : 'index.html'
  const params = new URLSearchParams()
  if(view!=='walk' && view!=='home') params.set('view',view)
  if(id) params.set('dog',id)
  return page+(params.size?'?'+params:'')
}
