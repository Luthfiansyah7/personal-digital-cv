import { createContext, useContext, useLayoutEffect, useState, useRef, type ReactNode } from 'react'
import { id } from './id'
import { readLanguage, saveLanguage, type Language } from './preferences'
export function translate(text: string, language: Language): string {
  if (language === 'en') return text
  const clean = text.trim()
  let result = id[clean]
  if (!result) {
    const patterns: [RegExp, (s: string) => string][] = [
      [/^Portrait of (.+)$/, s => `Potret ${s}`], [/^View full image: (.+)$/, s => `Lihat gambar penuh: ${translate(s, language)}`],
      [/^View (.+) experience$/, s => `Lihat pengalaman di ${s}`], [/^View (.+)$/, s => `Lihat ${s}`], [/^Open (.+)$/, s => `Buka ${translate(s, language)}`],
      [/^(.+) demonstration video$/, s => `Video demonstrasi ${s}`], [/^IPEC (.+) award certificate$/, s => `Sertifikat penghargaan IPEC ${s}`],
    ]
    for (const [pattern, render] of patterns) { const match = clean.match(pattern); if (match) { result = render(match[1]); break } }
  }
  return result ? text.replace(clean, result) : text
}
type LanguageContext = { language: Language; setLanguage: (language: Language) => void; tr: <T>(value: T) => T }
const Context = createContext<LanguageContext>({ language: 'en', setLanguage: () => {}, tr: value => value })
export function LanguageProvider({ children }: { children: ReactNode }) {
  const position = useRef<{x:number;y:number;dialog:number} | null>(null)
  const [language, updateLanguage] = useState<Language>(readLanguage)
  const setLanguage = (next: Language) => {
    // No route/state reset: the same components, dialogs, and focus remain mounted.
    position.current = {x: window.scrollX, y: window.scrollY, dialog: document.querySelector("dialog")?.scrollTop ?? 0}
    updateLanguage(next)
    saveLanguage(next)
  }
  useLayoutEffect(() => {
    if (position.current) { const {x,y,dialog} = position.current; window.scrollTo({left:x, top:y, behavior:"instant"}); document.querySelector("dialog")?.scrollTo({top:dialog,behavior:"instant"}); position.current = null }
    document.documentElement.lang = language
    document.title = language === 'id' ? 'Luthfiansyah Ridwan Kuswanto — Portofolio Teknik' : 'Luthfiansyah Ridwan Kuswanto — Engineering Portfolio'
    document.querySelector('meta[name="description"]')?.setAttribute('content', language === 'id' ? 'Portofolio Luthfiansyah Ridwan Kuswanto, mahasiswa Teknik Telekomunikasi dengan pengalaman jaringan, IoT, elektronika, dan karya multimedia.' : 'Portfolio of Luthfiansyah Ridwan Kuswanto, a Telecommunication Engineering student with experience in networking, IoT, electronics, and multimedia.')
  }, [language])
  const tr = <T,>(value: T): T => (typeof value === 'string' ? translate(value, language) : value) as T
  return <Context.Provider value={{ language, setLanguage, tr }}>{children}</Context.Provider>
}
export const useLanguage = () => useContext(Context)
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { language, setLanguage } = useLanguage()
  return <div role="group" aria-label={language === 'id' ? 'Pilihan bahasa' : 'Language selection'} className={`language-switch ${className}`}>{(['en', 'id'] as const).map(value => <button key={value} type="button" lang={value} aria-label={value === 'en' ? 'English' : 'Bahasa Indonesia'} aria-pressed={language === value} onClick={() => setLanguage(value)} className={language === value ? 'language-active' : ''}>{value.toUpperCase()}</button>)}</div>
}
