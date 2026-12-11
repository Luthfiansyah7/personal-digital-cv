import { LanguageProvider } from './i18n/Language'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import Index from './Index'
import './index.css'

createRoot(document.getElementById('root')!).render(<LanguageProvider><BrowserRouter><Index /></BrowserRouter></LanguageProvider>)
