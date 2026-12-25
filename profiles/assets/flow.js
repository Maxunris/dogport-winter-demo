// Для старых ссылок используется только идентификатор героя. Параметры адреса
// не задают состояние, получателя, тип помощи или сумму.
export function actions(dog) {
  const available = !dog.moved && !dog.conflict
  return {
    gift: available && dog.wish?.closed === false,
    support: available,
    walk: available && !!dog.model
  }
}

export function preview({kind, amount, consent, monthly, recipient, giftPrice, canGift, canSupport}) {
  if (!canSupport || !recipient) return null
  if (kind === 'gift' || kind === 'order') {
    if (!canGift || !Number.isSafeInteger(giftPrice) || giftPrice <= 0) return null
    return {kind, amount:giftPrice, recipient, monthly:false}
  }
  if (kind !== 'support' || !/^[1-9]\d{0,5}$/.test(amount) || (monthly && !consent)) return null
  return {kind, amount:Number(amount), recipient, monthly}
}
