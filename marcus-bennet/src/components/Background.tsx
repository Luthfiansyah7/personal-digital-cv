import { lazy, Suspense } from 'react'
import { playbackId } from '../data/profile'
const VideoBackground = lazy(() => import('../VideoBackground'))
export default function Background({ footer = false }: { footer?: boolean }) {
  return <><div className={`video-poster ${footer ? 'flipped' : ''}`} style={{ backgroundImage: `url(https://image.mux.com/${playbackId}/thumbnail.jpg?width=1920&time=2), url(https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=2400&q=85)` }} /><Suspense fallback={null}><VideoBackground flipped={footer} /></Suspense><div className={`absolute inset-0 ${footer ? 'bg-black/60' : 'bg-black/20'}`} /><div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" /></>
}

