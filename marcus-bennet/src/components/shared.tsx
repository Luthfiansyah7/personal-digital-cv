import { useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { ImageIcon, ArrowUpRight } from 'lucide-react'
import type { Media, Resource } from '../data/types'

export const ease = [0.25, 0.1, 0.25, 1] as const
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return <motion.div initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 1, ease }} viewport={{ once: true, margin: '-60px' }} className={className}>{children}</motion.div>
}
export function SectionHeader({ eyebrow, title, italic, description, action }: { eyebrow: string; title: string; italic: string; description?: string; action?: ReactNode }) {
  return <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12"><div className="min-w-0"><p className="eyebrow"><span />{eyebrow}</p><h2 className="section-title">{title} <em>{italic}</em></h2>{description && <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted md:text-base">{description}</p>}</div>{action}</Reveal>
}
export function DetailLink({ kind, slug, children, className, label, style }: { kind: string; slug: string; children: ReactNode; className?: string; label?: string; style?: React.CSSProperties }) {
  const location = useLocation()
  return <Link to={{ pathname: '/', search: `?${kind}=${encodeURIComponent(slug)}`, hash: location.hash }} onClick={event => event.currentTarget.focus({ preventScroll: true })} preventScrollReset className={className} aria-label={label} style={style}>{children}</Link>
}
export function MediaFrame({ media, label = 'Documentation pending', className = '', imageClassName = '', contain = false }: { media: Media; label?: string; className?: string; imageClassName?: string; contain?: boolean }) {
  const [failed, setFailed] = useState<string>()
  const visible = media.src && failed !== media.src
  return <div className={`media-frame ${className}`}>{visible ? <img src={media.src} alt={media.alt} loading="lazy" decoding="async" className={`h-full w-full ${contain ? 'object-contain' : 'object-cover'} ${imageClassName}`} onError={() => setFailed(media.src)} /> : <div className="media-placeholder"><ImageIcon size={24} strokeWidth={1} aria-hidden="true" /><span>{media.src ? 'Image unavailable' : label}</span></div>}</div>
}
export function Tags({ items }: { items: string[] }) { return <div className="flex flex-wrap gap-2">{items.map(item => <span key={item} className="skill-tag">{item}</span>)}</div> }
export function Documentation({ items }: { items: Media[] }) {
  return <section className="mt-9">
    <h3 className="detail-label">Documentation</h3>
    {items.length ? <div className="grid gap-6 sm:grid-cols-2">
      {items.map((item, i) => <figure key={`${item.src}-${i}`}>
        {item.src ? <a href={item.src} target="_blank" rel="noreferrer" aria-label={`View full image: ${item.alt}`} className="group block rounded-xl">
          <MediaFrame media={item} className="aspect-[4/3] overflow-hidden rounded-xl border border-stroke transition-colors group-hover:border-[#89aacc]/60" contain />
          <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#89aacc]">View image <ArrowUpRight size={12} /></span>
        </a> : <MediaFrame media={item} className="aspect-[4/3] rounded-xl" contain />}
        {item.caption && <figcaption className="mt-2 text-xs leading-relaxed text-muted">{item.caption}</figcaption>}
      </figure>)}
    </div> : <p className="text-sm text-muted">Documentation will be added when available.</p>}
  </section>
}
export function Resources({ items }: { items: Resource[] }) { return items.length ? <div className="mt-8 flex flex-wrap gap-3">{items.map(item => <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="ring-button"><span>{item.label}<ArrowUpRight size={15} /></span></a>)}</div> : null }
