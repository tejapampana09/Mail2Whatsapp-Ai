export function normalizeWhatsAppNumber(toNumber: string): string {
  if (typeof toNumber !== 'string' || !/^[\d+\s().-]+$/.test(toNumber)) return '';
  let number = toNumber.replace(/[\s().-]/g, '');
  if (number.startsWith('00')) number = '+' + number.slice(2);
  else if (!number.startsWith('+')) number = (number.length === 10 ? '+91' : '+') + number;
  return /^\+[1-9]\d{7,14}$/.test(number) ? number : '';
}

export function cleanPhoneNumberDigits(phoneNumber: string): string {
  return phoneNumber.replace(/[^\d]/g, '');
}
