export type Language = 'en' | 'id'
export const LANGUAGE_KEY = 'portfolio-language'
export function readLanguage(): Language {
  try { return localStorage.getItem(LANGUAGE_KEY) === 'id' ? 'id' : 'en' } catch { return 'en' }
}
export function saveLanguage(language: Language): void {
  try { localStorage.setItem(LANGUAGE_KEY, language) } catch { /* In-memory selection still works. */ }
}
