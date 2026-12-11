import { LanguageSwitch } from '../i18n/Language'
import { useLanguage } from '../i18n/Language'
import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { projects } from '../data/projects';
import { experiences } from '../data/experience';
import { certificates } from '../data/certificates';
import { achievements } from '../data/achievements';
import { gallery } from '../data/gallery';
import { Documentation, MediaFrame, Resources, Tags, ease } from './shared';
import ResumeModal from './ResumeModal';
export default function DetailOverlay() {
    const tr = useLanguage().tr;
    const location = useLocation();
    const navigate = useNavigate();
    const dialog = useRef<HTMLDialogElement>(null);
    const returnFocus = useRef<HTMLElement | null>(null);
    const reduce = useReducedMotion();
    const params = new URLSearchParams(location.search);
    const project = projects.find(p => p.slug === params.get('project'));
    const experience = experiences.find(p => p.slug === params.get('experience'));
    const certificate = certificates.find(p => p.slug === params.get('certificate'));
    const achievement = achievements.find(p => p.slug === params.get('achievement'));
    const galleryIndex = gallery.findIndex(p => p.slug === params.get('gallery'));
    const galleryItem = gallery[galleryIndex];
    const resume = params.get('view') === 'resume';
    const open = !!(project || experience || certificate || achievement || galleryItem || resume);
    const close = useCallback(() => navigate({ pathname: '/', search: '', hash: location.hash }, { replace: true, preventScrollReset: true }), [navigate, location.hash]);
    const changeImage = (direction: number) => {
        const next = gallery[(galleryIndex + direction + gallery.length) % gallery.length];
        navigate({ pathname: '/', search: `?gallery=${next.slug}`, hash: location.hash }, { replace: true, preventScrollReset: true });
    };
    useEffect(() => {
        if (!open)
            return;
        returnFocus.current = document.activeElement as HTMLElement | null;
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialog.current?.showModal();
        return () => { document.body.style.overflow = previous; };
    }, [open]);
    useEffect(() => { dialog.current?.scrollTo({ top: 0, behavior: 'instant' }); }, [location.search]);
    return <AnimatePresence onExitComplete={() => {
            // Wait until the native modal leaves the top layer before restoring focus.
            requestAnimationFrame(() => returnFocus.current?.focus({ preventScroll: true }));
        }}>{tr(open && <motion.dialog ref={dialog} key="detail" aria-labelledby="detail-title" className="detail-dialog" initial={{ opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: reduce ? 0 : 16 }} transition={{ duration: reduce ? 0 : .3, ease }} onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget)
            close(); }} onKeyDown={event => { if (galleryItem && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
            event.preventDefault();
            changeImage(event.key === 'ArrowLeft' ? -1 : 1);
        } }}><div className="relative overflow-hidden rounded-3xl border border-stroke bg-bg"><div className="px-6 pt-5 pr-16"><LanguageSwitch /></div><button onClick={close} aria-label={tr("Close detail")} className="modal-close"><X size={20}/></button>
    {tr(project && <><MediaFrame media={project.cover} className="aspect-video w-full" contain/><div className="detail-content">{tr(project.cover.caption && <p className="mb-5 text-xs text-muted">{tr(project.cover.caption)}</p>)}<p className="eyebrow">{tr(project.category)}{tr(" / ")}{tr(project.date)}</p><h2 id="detail-title" className="detail-title">{tr(project.title)}</h2><p className="mt-3 text-lg text-muted">{tr(project.subtitle)}</p><Resources items={project.resources}/><dl className="detail-facts"><div><dt>{tr("My role")}</dt><dd>{tr(project.role)}</dd></div>{tr(project.organization && <div><dt>{tr("Organization")}</dt><dd>{tr(project.organization)}</dd></div>)}{tr(project.duration && <div><dt>{tr("Duration")}</dt><dd>{tr(project.duration)}</dd></div>)}{tr(project.status && <div><dt>{tr("Status")}</dt><dd>{tr(project.status)}</dd></div>)}</dl><h3 className="detail-label">{tr("Overview")}</h3><p className="leading-8 text-muted">{tr(project.overview)}</p>{tr(project.objective && <><h3 className="detail-label mt-8">{tr("Objective")}</h3><p className="leading-8 text-muted">{tr(project.objective)}</p></>)}<h3 className="detail-label mt-8">{tr("My contributions")}</h3><ul className="detail-list">{tr(project.contributions.map(c => <li key={c}>{tr(c)}</li>))}</ul><h3 className="detail-label mt-8">{tr("Technologies & areas of work")}</h3><Tags items={project.technologies}/>{tr(project.video && <section className="mt-9"><h3 className="detail-label">{tr("Project video")}</h3><video aria-label={tr(`${project.title} demonstration video`)} controls playsInline preload="none" poster={project.cover.src} className="mx-auto max-h-[65vh] w-full rounded-xl border border-stroke bg-surface object-contain" src={project.video}>{tr("Your browser does not support video playback. Use Open Video above.")}</video></section>)}<Documentation items={project.gallery}/></div></>)}
    {tr(experience && <div className="detail-content pt-20"><MediaFrame media={experience.logo} label={tr("Organization logo pending")} className="mb-6 h-24 w-24 rounded-2xl" imageClassName="p-2" contain/><p className="eyebrow">{tr(experience.category)}</p><h2 id="detail-title" className="detail-title">{tr(experience.title)}</h2><p className="mt-4 text-lg text-text-primary/85">{tr(experience.organization)}</p><p className="mt-2 text-sm text-muted">{tr(experience.period)}</p><p className="my-8 leading-8 text-muted">{tr(experience.overview)}</p><h3 className="detail-label">{tr("Responsibilities & contributions")}</h3><ul className="detail-list">{tr(experience.contributions.map(c => <li key={c}>{tr(c)}</li>))}</ul><h3 className="detail-label mt-8">{tr("Relevant skills")}</h3><Tags items={experience.skills}/><Documentation items={experience.gallery}/></div>)}
    {tr(certificate && <div className="detail-content pt-20"><p className="eyebrow">{tr("Course completion")}</p><h2 id="detail-title" className="detail-title">{tr(certificate.title)}</h2><p className="mt-4 text-base text-muted">{tr(certificate.issuer)}</p>{tr(certificate.issueDate && <p className="mt-2 text-sm text-muted">{tr("Issued ")}{tr(certificate.issueDate)}</p>)}{tr(certificate.validUntil && <p className="mt-2 text-sm text-muted">{tr("Valid until ")}{tr(certificate.validUntil)}</p>)}<p className="my-7 leading-8 text-muted">{tr(certificate.description)}</p><MediaFrame media={certificate.image} label={tr("Certificate file pending")} className="aspect-[1.414] rounded-xl border border-stroke" contain/><Resources items={[...(certificate.file ? [{ label: 'View Certificate', url: certificate.file }] : []), ...(certificate.verificationUrl ? [{ label: 'Verify Certificate', url: certificate.verificationUrl }] : [])]}/>{tr(certificate.issuer.includes('Cisco') && <p className="mt-6 text-xs leading-relaxed text-muted">{tr("This is a Cisco Networking Academy course completion entry, not a professional CCNA certification.")}</p>)}</div>)}
    {tr(achievement && <div className="detail-content pt-20"><p className="eyebrow">{tr("IPEC / ")}{tr(achievement.year)}</p><h2 id="detail-title" className="detail-title">{tr(achievement.award)}</h2><p className="mt-5 text-lg leading-relaxed text-muted">{tr(achievement.competition)}</p><dl className="detail-facts"><div><dt>{tr("Organizer")}</dt><dd>{tr(achievement.organizer)}</dd></div><div><dt>{tr("My role")}</dt><dd>{tr(achievement.role)}</dd></div></dl><Documentation items={achievement.gallery}/><Resources items={[...(achievement.certificate ? [{ label: 'View Award Certificate', url: achievement.certificate }] : []), ...(achievement.videoUrl ? [{ label: 'Watch Video', url: achievement.videoUrl }] : [])]}/></div>)}
    {tr(galleryItem && <div className="detail-content pt-20"><p className="eyebrow">{tr(galleryItem.category)}{tr(galleryItem.year ? ` / ${galleryItem.year}` : '')}</p><h2 id="detail-title" className="detail-title mb-6">{tr(galleryItem.title)}</h2><MediaFrame key={galleryItem.slug} media={galleryItem} className="aspect-square max-h-[55vh] rounded-xl" contain/>{tr(galleryItem.description && <p className="mt-5 text-sm leading-relaxed text-muted">{tr(galleryItem.description)}</p>)}<div className="mt-7 flex items-center justify-between gap-4"><button className="gallery-control" aria-label={tr("Previous image")} onClick={() => changeImage(-1)}><ArrowLeft size={18}/></button><span className="text-xs text-muted" aria-live="polite">{tr(galleryIndex + 1)}{tr(" / ")}{tr(gallery.length)}</span><button className="gallery-control" aria-label={tr("Next image")} onClick={() => changeImage(1)}><ArrowRight size={18}/></button></div></div>)}
    {tr(resume && <ResumeModal />)}
  </div></motion.dialog>)}</AnimatePresence>;
}
