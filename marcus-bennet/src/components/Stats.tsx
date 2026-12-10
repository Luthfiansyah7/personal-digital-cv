import { projects } from '../data/projects'
import { certificates } from '../data/certificates'
import { achievements } from '../data/achievements'
import { Reveal } from './shared'
export default function Stats() {
  const stats: [number, string][] = [[projects.filter(p => p.category === 'Engineering').length, 'Engineering Projects'], [certificates.length, 'Certificates'], [achievements.length, 'IPEC Awards']]
  return <section className="section-space" aria-label="Portfolio in numbers"><Reveal className="section-container"><div className="grid grid-cols-3 gap-3 border-y border-stroke py-12 md:py-16">{stats.map(([number,label],i) => <div key={label} className={`text-center ${i ? 'border-l border-stroke' : ''}`}><p className="font-display text-5xl italic tracking-tight sm:text-6xl md:text-8xl">{String(number).padStart(2,'0')}</p><p className="mt-4 px-1 text-[10px] text-muted sm:text-xs md:text-sm">{label}</p></div>)}</div></Reveal></section>
}
