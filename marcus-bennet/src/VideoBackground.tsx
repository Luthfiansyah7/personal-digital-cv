import { useEffect, useRef } from 'react'
import Hls from 'hls.js'
import { playbackId } from './data/profile'

export default function VideoBackground({ flipped = false }: { flipped?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let hls: Hls | undefined
    let visible = false
    let networkRetries = 0
    let mediaRetries = 0
    const play = () => { if (visible && !document.hidden && !motion.matches) void video.play().catch(() => {}) }
    const sync = () => { if (motion.matches || document.hidden || !visible) video.pause(); else play() }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    }, { rootMargin: '100px' })
    const source = `https://stream.mux.com/${playbackId}.m3u8`
    if (!motion.matches) {
      if (Hls.isSupported()) {
        hls = new Hls({ maxMaxBufferLength: 30, capLevelToPlayerSize: true })
        hls.loadSource(source)
        hls.attachMedia(video)
        hls.on(Hls.Events.MANIFEST_PARSED, play)
        hls.on(Hls.Events.ERROR, (_, data) => {
          if (!data.fatal || !hls) return
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR && networkRetries++ < 2) hls.startLoad()
          else if (data.type === Hls.ErrorTypes.MEDIA_ERROR && mediaRetries++ < 1) hls.recoverMediaError()
          else hls.destroy()
        })
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) video.src = source
    }
    observer.observe(video)
    video.addEventListener('loadeddata', play)
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', sync)
    return () => { observer.disconnect(); hls?.destroy(); video.removeEventListener('loadeddata', play); document.removeEventListener('visibilitychange', sync); motion.removeEventListener('change', sync); video.pause(); video.removeAttribute('src'); video.load() }
  }, [])
  return <video ref={ref} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" className={`background-video ${flipped ? 'flipped' : ''}`} />
}
