import { useLanguage } from '../i18n/Language'
import { ArrowUpRight } from 'lucide-react';
import { achievements } from '../data/achievements';
import { DetailLink, Reveal } from './shared';
export default function Achievements() {
    const tr = useLanguage().tr;
    return <div id="achievements" className="mt-16"><h3 className="mb-7 font-display text-3xl italic">{tr("Achievements & competitions")}</h3><div className="border-b border-stroke">{tr(achievements.map(item => <Reveal key={item.slug}><DetailLink kind="achievement" slug={item.slug} className="group grid grid-cols-[45px_1fr_auto] items-start gap-4 border-t border-stroke py-7 sm:grid-cols-[90px_1fr_auto] sm:gap-6"><span className="pt-1 font-display text-2xl italic text-muted sm:text-3xl">{tr(item.year)}</span><div className="min-w-0"><h4 className="text-base font-medium leading-relaxed md:text-xl">{tr(item.award)}</h4><p className="mt-2 text-sm leading-relaxed text-muted">{tr(item.competition)}</p><p className="mt-3 text-xs leading-relaxed text-muted">{tr(item.role)}</p></div><ArrowUpRight size={17} className="mt-2 text-muted transition-transform group-hover:rotate-45"/></DetailLink></Reveal>))}</div></div>;
}
