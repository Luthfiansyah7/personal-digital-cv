import { LanguageSwitch } from '../i18n/Language'
import { useLanguage } from '../i18n/Language'
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import Background from './Background';
import { profile } from '../data/profile';
export default function Hero({ ready }: {
    ready: boolean;
}) {
    const tr = useLanguage().tr;
    const ref = useRef<HTMLElement>(null);
    const roles = profile.fields;
    const [roleIndex, setRoleIndex] = useState(0);
    const reduce = useReducedMotion();
    useEffect(() => {
        if (reduce || !ready)
            return;
        const interval = setInterval(() => setRoleIndex(i => (i + 1) % roles.length), 2000);
        return () => clearInterval(interval);
    }, [reduce, ready]);
    useLayoutEffect(() => {
        if (!ready)
            return;
        const ctx = gsap.context(() => {
            if (reduce)
                return;
            gsap.timeline({ defaults: { ease: 'power3.out' } })
                .fromTo('.name-reveal', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2 }, 0.1)
                .fromTo('.blur-in', { opacity: 0, filter: 'blur(10px)', y: 20 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1, stagger: 0.1 }, 0.3);
        }, ref);
        return () => ctx.revert();
    }, [ready, reduce]);
    return <section id="home" ref={ref} className="hero relative flex min-h-[780px] items-center justify-center overflow-hidden text-center md:min-h-screen">
    <Background />
    <div className="hero-content relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pb-12 pt-20" style={{ visibility: ready ? 'visible' : 'hidden' }}>
      <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-white/65">{tr("Portfolio '26")}</p>
      <h1 className="name-reveal hero-name mb-6 font-display italic text-text-primary"><span>{tr("Luthfiansyah")}</span><span>{tr("Ridwan Kuswanto")}</span></h1>
      <div className="blur-in hero-role mb-5 text-base font-light text-white/75"><span>{tr("Exploring")}</span><span className="role-slot"><span key={roleIndex} className="animate-role-fade-in inline-block font-display text-2xl italic text-text-primary md:text-3xl">{tr(roles[roleIndex])}</span></span><span>{tr("in Semarang.")}</span></div>
      <p className="blur-in mb-10 max-w-lg text-sm leading-relaxed text-white/75 md:mb-12 md:text-base">{tr(profile.intro)}</p>
      <div className="blur-in flex flex-wrap justify-center gap-4"><a href="#work" className="ring-button button-primary"><span>{tr("View Projects ")}<ArrowDown size={15}/></span></a><a href="#contact" className="ring-button button-outline"><span>{tr("Get in Touch ")}<ArrowUpRight size={15}/></span></a></div>
      <LanguageSwitch className="mt-6 flex md:hidden" />
    </div>
    <a href="#about" aria-label={tr("Scroll to about me")} className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-white/55"><span>{tr("Scroll")}</span><span className="relative h-10 w-px overflow-hidden bg-white/15"><span className="animate-scroll-down absolute inset-x-0 top-0 h-5 bg-white/60"/></span></a>
    <div className="absolute bottom-12 left-10 hidden text-[10px] uppercase tracking-[0.18em] text-white/40 lg:block">{tr("Telecommunication Engineering Student")}</div>
    <div className="absolute bottom-12 right-10 hidden text-[10px] uppercase tracking-[0.18em] text-white/40 lg:block">{tr("Based in Semarang, ID")}</div>
  </section>;
}
