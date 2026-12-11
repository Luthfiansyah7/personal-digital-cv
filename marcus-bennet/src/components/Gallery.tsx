import { useLanguage } from '../i18n/Language'
import { useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gallery } from '../data/gallery';
import { DetailLink, MediaFrame } from './shared';
export default function Gallery({ ready }: {
    ready: boolean;
}) {
    const tr = useLanguage().tr;
    const section = useRef<HTMLElement>(null);
    const center = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    useLayoutEffect(() => {
        if (!ready || reduce)
            return;
        const context = gsap.context(() => {
            const media = gsap.matchMedia();
            media.add('(min-width: 1024px)', () => {
                ScrollTrigger.create({ trigger: section.current, start: 'top top', end: 'bottom bottom', pin: center.current, pinSpacing: false });
                gsap.fromTo('.parallax-left', { y: 180 }, { y: -320, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: 1, invalidateOnRefresh: true } });
                gsap.fromTo('.parallax-right', { y: 380 }, { y: -650, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: 1.3, invalidateOnRefresh: true } });
            });
        }, section);
        return () => context.revert();
    }, [ready, reduce]);
    return <section id="gallery" ref={section} className="explorations relative"><div ref={center} className="exploration-center relative z-10 flex flex-col items-center justify-center px-6 text-center"><p className="eyebrow justify-center"><span />{tr("Behind the scenes")}<span /></p><h2 className="section-title gallery-title">{tr("Beyond ")}<em>{tr("the projects")}</em></h2><p className="mb-6 mt-5 max-w-xs text-sm leading-relaxed text-muted">{tr("A glimpse into the process, the people, and the moments behind my work.")}</p><p className="text-xs text-muted">{tr("Select a moment to explore")}</p></div><div className="exploration-columns pointer-events-none relative z-20 mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-7 lg:absolute lg:inset-x-0 lg:top-[25vh] lg:gap-40 lg:px-12">{tr([0, 1].map(column => <div key={column} className={`${column === 0 ? 'parallax-left' : 'parallax-right'} flex flex-col gap-12 lg:gap-[50vh] ${column === 1 ? 'items-end pt-16 lg:pt-40' : ''}`}>{tr(gallery.filter((_, i) => i % 2 === column).map((item, i) => <DetailLink kind="gallery" slug={item.slug} key={item.slug} label={tr(`Open ${item.title}`)} className="exploration-card pointer-events-auto block w-full max-w-[290px]" style={{ rotate: `${(i % 2 === 0 ? -1 : 1) * (column === 0 ? 7 : -7)}deg` }}><MediaFrame media={item} className="aspect-square overflow-hidden rounded-xl border border-stroke" contain/><span className="art-caption"><span>{tr(item.title)}<span className="mt-1 block text-[10px] text-muted">{tr(item.category)}{tr(item.year ? ` · ${item.year}` : '')}</span></span><Plus size={14} className="shrink-0"/></span></DetailLink>))}</div>))}</div></section>;
}
