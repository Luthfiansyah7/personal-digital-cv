import { useLayoutEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import Background from './Background'
import { profile } from '../data/profile'
export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  useLayoutEffect(() => {
    if (reduce) return
    const ctx = gsap.context(() => { gsap.to('.marquee-track', { xPercent: -50, duration: 40, ease: 'none', repeat: -1 }) }, ref)
    return () => ctx.revert()
  }, [reduce])
  return <footer id="contact" ref={ref} className="relative overflow-hidden bg-bg pb-8 pt-16 md:pb-12 md:pt-20"><Background footer /><div className="absolute inset-x-0 top-0 z-[1] h-32 bg-gradient-to-b from-bg to-transparent" /><div className="relative z-10"><p className="eyebrow mb-10 justify-center"><span />Get in touch<span /></p><div className="overflow-hidden" aria-label="Let’s connect"><div aria-hidden="true" className="marquee-track flex w-max whitespace-nowrap font-display text-[15vw] italic leading-none tracking-tight">{Array.from({ length: 10 }, (_, i) => <span key={i} className="pr-8">LET’S CONNECT<span className="text-[#89aacc]">·</span> </span>)}</div></div><div className="mb-20 mt-12 flex flex-col items-center px-6 md:mb-28"><p className="mb-6 max-w-md text-center text-sm leading-relaxed text-white/70">Interested in networking, IoT, electronics, or creative collaboration? Let’s get in touch.</p><a href="mailto:luthfiansyah.erka@gmail.com" className="ring-button email-button"><span>luthfiansyah.erka@gmail.com <ArrowUpRight size={18} /></span></a></div><div className="section-container"><div className="flex flex-col items-center justify-between gap-7 border-t border-white/10 pt-8 md:flex-row"><a href="#home" className="font-display text-2xl italic">LRK</a><div className="flex flex-wrap justify-center gap-6 text-xs text-white/65">{profile.socials.map(social => [social.label, social.url]).map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">{name} <span className="ml-1 text-white/35">↗</span></a>)}</div><p className="text-xs text-white/65">Semarang, Indonesia</p></div><div className="mt-8 flex justify-between text-[10px] text-white/35"><p>© 2026 Luthfiansyah Ridwan Kuswanto</p><a href="#home" className="hover:text-white">Back to top ↑</a></div></div></div></footer>
}

