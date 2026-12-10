import type { ExperienceItem } from './types'
export const experiences: ExperienceItem[] = [
  { slug: 'ion-network', title: 'Network Operation Center (NOC) Intern', organization: 'ION Network', period: 'February 2026 – July 2026', category: 'Internship · Networking & Telecommunication',
    overview: 'Supported telecommunications network operations and maintenance through monitoring, troubleshooting, and documentation at the Semarang Point of Presence (POP).',
    contributions: ['Monitored network infrastructure at the Semarang POP.', 'Observed network device and server performance to support day-to-day operations.', 'Identified and troubleshot technical issues affecting networks and telecommunications equipment.', 'Recorded and documented network operations activities.', 'Reported configuration changes and technical network activities.'],
    skills: ['Network Monitoring', 'Network Troubleshooting', 'Technical Documentation', 'Telecommunications'],
    logo: { src: '/assets/logos/ion-network.png', alt: 'ION Network logo' },
    gallery: [
      { src: '/assets/experience/ion-network-monitoring.jpeg', alt: 'Monitoring the ION Network device management dashboard on a laptop', caption: 'Working with the network device management dashboard during the ION Network internship.' },
      { src: '/assets/experience/ion-network-team.jpeg', alt: 'Group photo beside network equipment racks at ION Network', caption: 'Internship documentation at ION Network.' },
    ] },
  { slug: 'polirevo', title: 'Electronics Division — KRSRI', organization: 'OKM Polines Robotic Evolution (POLIREVO)', period: 'December 2024 – August 2026', category: 'Student Organization · Robotics & Electronics',
    overview: 'Contributed to the electronics development of a hexapod robot for Kontes Robot SAR Indonesia (KRSRI), focusing on hardware, electrical systems, and PCB development.',
    contributions: ['Designed and developed electronics systems for a six-legged robot.', 'Designed PCB layouts and manufactured circuit boards.', 'Developed and refurbished the robot’s electrical systems.', 'Troubleshot circuit and electronics system issues.', 'Collaborated with the mechanical and programming teams on robot system integration.'],
    skills: ['PCB Design', 'PCB Manufacturing', 'Electronics Troubleshooting', 'Hardware Integration', 'Teamwork'],
    logo: { src: '/assets/logos/polirevo.png', alt: 'Polines Robotics POLIREVO emblem' },
    gallery: [
      { src: '/assets/experience/polirevo-electronics.png', alt: 'Working on wired electronics beside a laptop during POLIREVO KRSRI activities', caption: 'Hands-on electronics work for the POLIREVO KRSRI team.' },
      { src: '/assets/experience/polirevo-hexapod.png', alt: 'POLIREVO KRSRI hexapod robot with visible leg mechanisms and wiring', caption: 'KRSRI hexapod robot documentation.' },
      { src: '/assets/experience/polirevo-green-hexapod.jpeg', alt: 'Green KRSRI hexapod robot on a workshop mat', caption: 'Another view of the KRSRI robot hardware.' },
      { src: '/assets/experience/polirevo-pcb-layout.png', alt: 'POLIREVO PCB layout showing components and routed traces', caption: 'PCB layout for the robot electronics.' },
      { src: '/assets/experience/polirevo-schematic.png', alt: 'POLIREVO circuit schematic with ESP32, power, SSR and servo blocks', caption: 'Circuit schematic for the robot electronics.' },
      { src: '/assets/experience/polirevo-pcb-upper-layout.png', alt: 'KRSRI upper board PCB layout with ESP32 and power connections', caption: 'Upper board PCB layout.' },
    ] },
]
