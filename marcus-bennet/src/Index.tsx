import { useLanguage } from './i18n/Language'
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Stats from './components/Stats';
import Footer from './components/Footer';
import DetailOverlay from './components/DetailOverlay';
import { SectionHeader } from './components/shared';
gsap.registerPlugin(ScrollTrigger);
export default function Index() {
    const tr = useLanguage().tr;
    const [isLoading, setIsLoading] = useState(true);
    const complete = useCallback(() => setIsLoading(false), []);
    useEffect(() => {
        if (!isLoading) {
            ScrollTrigger.refresh();
            return;
        }
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = previous; };
    }, [isLoading]);
    useEffect(() => {
        const refresh = () => ScrollTrigger.refresh();
        const observer = new ResizeObserver(refresh);
        document.querySelectorAll('#about, #experience, #skills, #work, #credentials').forEach(el => observer.observe(el));
        void document.fonts.ready.then(refresh);
        return () => observer.disconnect();
    }, []);
    return <MotionConfig reducedMotion="user"><AnimatePresence>{tr(isLoading && <LoadingScreen onComplete={complete}/>)}</AnimatePresence><div inert={isLoading}><a href="#about" className="skip-link">{tr("Skip to personal profile")}</a><Navbar /><main><Hero ready={!isLoading}/><About /><Experience /><Skills /><Projects /><Gallery ready={!isLoading}/><section id="credentials" className="section-space"><div className="section-container"><SectionHeader eyebrow={tr("Credentials")} title={tr("Certifications &")} italic={tr("achievements")} description={tr("Learning milestones and recognition across engineering and creative work.")}/><Certifications /><Achievements /></div></section><Stats /></main><Footer />{tr(!isLoading && <DetailOverlay />)}</div></MotionConfig>;
}
