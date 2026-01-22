// Stub locale date pipe for React version
export function formatLocaleDate(date: Date, locale: string): string {
  return date.toLocaleDateString(locale);
}
