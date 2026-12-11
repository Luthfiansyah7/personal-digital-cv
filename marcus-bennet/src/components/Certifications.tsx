import { useLanguage } from '../i18n/Language'
import { ArrowUpRight } from 'lucide-react';
import { certificates } from '../data/certificates';
import { DetailLink, Reveal } from './shared';
export default function Certifications() {
    const tr = useLanguage().tr;
    return <div id="certifications"><h3 className="mb-3 font-display text-3xl italic">{tr("Certifications")}</h3><p className="mb-7 max-w-2xl text-sm leading-relaxed text-muted">{tr("Courses and training completed through Cisco Networking Academy and Dicoding Indonesia. Cisco entries are course completion certificates, not professional CCNA certification.")}</p><div className="border-b border-stroke">{tr(certificates.map(item => <Reveal key={item.slug}><DetailLink kind="certificate" slug={item.slug} className="credential-row group flex items-center justify-between gap-4 border-t border-stroke py-6"><div className="min-w-0"><p className="mb-2 text-xs text-muted">{tr(item.issuer)}</p><h4 className="text-base leading-relaxed md:text-lg">{tr(item.title)}</h4></div><span className="flex shrink-0 items-center gap-2 text-xs text-muted transition-colors group-hover:text-white"><span className="hidden sm:inline">{tr(item.file || item.image.src ? 'View Certificate' : 'Course details')}</span><ArrowUpRight size={17}/></span></DetailLink></Reveal>))}</div></div>;
}
