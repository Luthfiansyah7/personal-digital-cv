import { LanguageSwitch } from '../i18n/Language'
import { useLanguage } from '../i18n/Language'
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
export default function Navbar() {
    const tr = useLanguage().tr;
    const [active, setActive] = useState('home');
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 100);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        const observer = new IntersectionObserver(changes => {
            changes.forEach(change => { if (change.isIntersecting)
                setActive(change.target.id); });
        }, { rootMargin: '-20% 0px -60% 0px' });
        document.querySelectorAll('#home, #about, #work, #contact').forEach(el => observer.observe(el));
        return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
    }, []);
    return <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 md:pt-6">
    <nav aria-label={tr("Main navigation")} className={`nav-pill inline-flex items-center rounded-full border border-white/10 bg-surface/90 p-2 backdrop-blur-md ${scrolled ? 'shadow-md shadow-black/10' : ''}`}>
      <a href="#home" aria-label={tr("Luthfiansyah Ridwan Kuswanto, home")} className="logo-ring accent-gradient mr-1 flex h-9 w-9 items-center justify-center rounded-full p-px transition-transform hover:scale-110"><span className="flex h-full w-full items-center justify-center rounded-full bg-bg font-display text-[11px] italic">{tr("LRK")}</span></a>
      <span className="nav-divider"/>
      {tr(['Home', 'About', 'Work'].map(label => <a key={label} href={`#${label.toLowerCase()}`} className={`nav-link ${active === label.toLowerCase() && !location.search ? 'nav-active' : ''}`} aria-current={active === label.toLowerCase() && !location.search ? 'location' : undefined}>{tr(label)}</a>))}
      <Link to={{ search: '?view=resume', hash: location.hash }} onClick={event => event.currentTarget.focus({ preventScroll: true })} preventScrollReset className={`nav-link ${location.search.includes('resume') ? 'nav-active' : ''}`}>{tr("Resume")}</Link>
      <span className="nav-divider"/>
      <a href="#contact" className="ring-button nav-contact"><span>{tr("Say hi ")}<ArrowUpRight size={14}/></span></a>
    <LanguageSwitch className="hidden md:flex ml-2" /></nav>
  </header>;
}
