import { useLanguage } from '../i18n/Language'
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { skillGroups } from '../data/skills';
import { Reveal, SectionHeader, Tags } from './shared';
export default function Skills() {
    const tr = useLanguage().tr;
    const [open, setOpen] = useState<string | null>(null);
    const reduce = useReducedMotion();
    return <section id="skills" className="section-space"><div className="section-container"><SectionHeader eyebrow={tr("Capabilities")} title={tr("Skills &")} italic={tr("tools")} description={tr("The technologies, tools, and skills I use to turn ideas into working systems.")}/><div className="border-b border-stroke">{tr(skillGroups.map(group => <Reveal key={group.slug}><div className="border-t border-stroke"><h3><button type="button" id={`skill-trigger-${group.slug}`} aria-expanded={open === group.slug} aria-controls={`skill-panel-${group.slug}`} onClick={() => setOpen(open === group.slug ? null : group.slug)} className="flex w-full items-center justify-between gap-5 py-6 text-left md:py-7"><span className="min-w-0"><span className="block text-lg font-light tracking-tight md:text-2xl">{tr(group.title)}</span><span className="mt-2 block text-sm font-normal leading-relaxed text-muted">{tr(group.summary)}</span></span>{tr(open === group.slug ? <Minus size={18} className="shrink-0 text-muted"/> : <Plus size={18} className="shrink-0 text-muted"/>)}</button></h3><AnimatePresence initial={false}>{tr(open === group.slug && <motion.div id={`skill-panel-${group.slug}`} role="region" aria-labelledby={`skill-trigger-${group.slug}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : .3 }} className="overflow-hidden"><div className="pb-8">{tr(group.skills.some(s => s.description) ? <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">{tr(group.skills.map(skill => <div key={skill.name}><dt className="mb-1 text-sm text-text-primary">{tr(skill.name)}</dt><dd className="text-sm leading-relaxed text-muted">{tr(skill.description)}</dd></div>))}</dl> : <Tags items={group.skills.map(s => s.name)}/>)}</div></motion.div>)}</AnimatePresence></div></Reveal>))}</div></div></section>;
}
