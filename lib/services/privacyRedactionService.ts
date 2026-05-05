export const redactSensitiveData = (text: string) => text
  .replace(/\b\d{9}\b/g, '[ת.ז מוסתרת]')
  .replace(/\b(?:05\d[- ]?\d{7}|0\d{1,2}[- ]?\d{7})\b/g, '[טלפון מוסתר]')
  .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[אימייל מוסתר]')
  .replace(/(רחוב\s+[^,\n]+\s+\d{1,4})/g, '[כתובת מוסתרת]');
