import { useLanguage } from '../i18n/Language'
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
export default function LoadingScreen({ onComplete }: {
    onComplete: () => void;
}) {
    const tr = useLanguage().tr;
    const [count, setCount] = useState(0);
    const reduce = useReducedMotion();
    useEffect(() => {
        let frame = 0;
        let timer: ReturnType<typeof setTimeout>;
        const start = performance.now();
        const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / (reduce ? 100 : 2700));
            setCount(Math.floor(progress * 100));
            if (progress < 1)
                frame = requestAnimationFrame(tick);
            else
                timer = setTimeout(onComplete, reduce ? 0 : 400);
        };
        frame = requestAnimationFrame(tick);
        return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
    }, [onComplete, reduce]);
    const word = ['Connect', 'Build', 'Create'][Math.min(2, Math.floor(count / (100 / 3)))];
    return <motion.div className="loading-screen fixed inset-0 z-[9999] bg-bg" exit={{ opacity: 0 }} transition={{ duration: 0.65 }} aria-label={tr("Loading portfolio")} role="status">
    <motion.span initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute left-8 top-8 text-xs uppercase tracking-[0.3em] text-muted md:left-14 md:top-12">{tr("Portfolio")}</motion.span>
    <div className="absolute inset-0 flex items-center justify-center"><AnimatePresence mode="wait"><motion.span key={word} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.25 }} className="font-display text-6xl italic text-text-primary/80 md:text-7xl">{tr(word)}</motion.span></AnimatePresence></div>
    <span className="absolute bottom-10 right-8 font-display text-8xl tabular-nums md:bottom-14 md:right-14 md:text-9xl">{tr(String(count).padStart(3, '0'))}</span>
    <div className="absolute inset-x-0 bottom-0 h-[3px] bg-stroke/50"><div className="accent-gradient h-full origin-left shadow-[0_0_8px_rgba(137,170,204,0.35)]" style={{ transform: `scaleX(${count / 100})` }}/></div>
  </motion.div>;
}
