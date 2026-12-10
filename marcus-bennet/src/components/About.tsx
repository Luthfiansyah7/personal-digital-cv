import { ArrowRight } from 'lucide-react'
import { profile } from '../data/profile'
import Education from './Education'
import { MediaFrame, Reveal, SectionHeader } from './shared'
export default function About() {
  return <section id="about" className="section-space"><div className="section-container"><SectionHeader eyebrow="Personal Profile" title="About" italic="me" />
    <div className="grid items-start gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-12 lg:gap-16"><Reveal><figure className="group"><MediaFrame media={{ src: profile.photo, alt: `Portrait of ${profile.name}` }} className="profile-portrait overflow-hidden rounded-3xl border border-stroke" imageClassName="transition-transform duration-700 group-hover:scale-[1.02]" /><figcaption className="mt-5 flex justify-between gap-4 text-xs text-muted"><span>{profile.headline}</span><span>Semarang, ID</span></figcaption></figure></Reveal>
    <Reveal><div className="space-y-5 text-sm leading-7 text-muted md:text-base md:leading-8">{profile.biography.map(p => <p key={p}>{p}</p>)}</div><div className="mt-10"><h3 className="mb-5 font-display text-3xl italic">Education</h3><Education /></div></Reveal></div>
    <nav aria-label="Explore profile sections" className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-stroke pt-6 text-xs text-muted">{[['Experience','experience'],['Skills & Tools','skills'],['Certifications','certifications'],['Achievements','achievements']].map(([name,id]) => <a href={`#${id}`} key={id} className="inline-flex items-center gap-2 transition-colors hover:text-text-primary">{name}<ArrowRight size={13} /></a>)}</nav>
  </div></section>
}
