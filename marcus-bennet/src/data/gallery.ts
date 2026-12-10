import type { GalleryItem } from './types'
// Add only photographs supplied by the portfolio owner. Missing media renders a labeled placeholder.
export const gallery: GalleryItem[] = [
  { slug: 'network-operations', title: 'Inside network operations', category: 'Networking internship', year: '2026', src: '/assets/experience/ion-network-team.jpeg', alt: 'Group photo beside network equipment racks at ION Network', description: 'A moment from the ION Network internship.' },
  { slug: 'robotics', title: 'Building together', category: 'Robotics development', src: '/assets/experience/polirevo-electronics.png', alt: 'Hands-on electronics work beside a laptop during POLIREVO KRSRI activities', description: 'Working on electronics with the POLIREVO KRSRI team.' },
  { slug: 'pcb', title: 'From layout to board', category: 'PCB design', src: '/assets/experience/polirevo-pcb-layout.png', alt: 'POLIREVO robot PCB layout showing components and routed traces', description: 'A PCB layout from the POLIREVO robot electronics work.' },
  { slug: 'iot', title: 'Connecting the pieces', category: 'IoT prototypes', src: '/assets/gallery/smart-tracker-prototype.jpg', alt: 'Hand-held Smart Tracker prototype with a display, button and wrist strap', description: 'The Smart Tracker prototype, bringing connected hardware into a wearable form.' },
  { slug: 'film', title: 'In the editing room', category: 'Video editing', src: '/assets/gallery/video-editing.jpeg', alt: 'Video editing timeline and preview on a laptop screen', description: 'A look at the editing process, arranging footage and audio into a story.' },
  { slug: 'competitions', title: 'Shared moments', category: 'Competitions & achievements', src: '/assets/gallery/ipec-2-portrait.jpeg', alt: 'Portrait wearing an IPEC 2 medal', description: 'A moment from the second Indonesian Polytechnic English Championship.' },
]
