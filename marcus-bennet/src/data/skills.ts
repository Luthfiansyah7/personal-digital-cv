export type SkillGroup = { slug: string; title: string; summary: string; skills: { name: string; description?: string }[] }
const names = (items: string[]) => items.map(name => ({ name }))
export const skillGroups: SkillGroup[] = [
  { slug: 'networking', title: 'Networking & Telecommunication', summary: 'Monitoring, troubleshooting, and network fundamentals.', skills: [
    { name: 'Network Monitoring', description: 'Monitoring networks, devices, and servers through NOC internship experience.' },
    { name: 'Network Troubleshooting', description: 'Identifying and addressing technical issues in networks and telecommunications equipment.' },
    { name: 'Cisco Packet Tracer', description: 'Computer network simulation and basic network device configuration.' },
    { name: 'TEMS Investigation', description: 'Basic knowledge of cellular network measurement and analysis software.' },
    { name: 'Atoll', description: 'Basic knowledge of radio network planning software.' },
    { name: 'Tera Term', description: 'Using a terminal to access network devices.' },
    { name: 'Fiber Optic', description: 'Knowledge of fiber optic technology and communication systems.' },
    { name: 'Technical Documentation', description: 'Recording, documenting, and reporting network operations activities.' },
  ] },
  { slug: 'electronics', title: 'Internet of Things & Electronics', summary: 'Connected devices, circuit boards, and working prototypes.', skills: [
    { name: 'ESP32', description: 'Microcontroller programming for IoT devices.' }, { name: 'ESP8266', description: 'IoT device development, including RFID attendance in ChronoNode.' },
    { name: 'Arduino', description: 'Microcontroller programming for electronics prototypes.' }, { name: 'Sensor Integration', description: 'Integrating sensors and supporting devices into microcontroller systems.' },
    { name: 'PCB Design', description: 'PCB layout design for robot electronics.' }, { name: 'PCB Manufacturing', description: 'Making circuit boards for robotics development.' },
    { name: 'Electronics Troubleshooting', description: 'Identifying and addressing circuit issues.' }, { name: 'Hardware Development', description: 'Developing hardware for robotics and IoT systems.' },
    { name: 'AutoCAD & Autodesk Fusion', description: 'Using design and modeling software.' },
  ] },
  { slug: 'tools', title: 'Software & Tools', summary: 'The software behind my engineering and creative work.', skills: names(['Cisco Packet Tracer', 'TEMS Investigation', 'Atoll', 'Tera Term', 'Arduino IDE', 'KiCad', 'EasyEDA', 'Autodesk AutoCAD', 'Autodesk Fusion', 'Microsoft Word', 'Microsoft Excel', 'PowerPoint', 'CapCut', 'Canva', 'Adobe Lightroom']) },
  { slug: 'creative', title: 'Creative & Multimedia', summary: 'Editing pictures, sound, and stories.', skills: [
    { name: 'Video Editing', description: 'Editing video for content production and documentary films.' }, { name: 'Color Grading', description: 'Adjusting video color to support mood and visual storytelling.' },
    { name: 'Audio Editing', description: 'Processing and editing audio for video production.' }, { name: 'Photo Editing', description: 'Editing photographs with supporting software.' }, { name: 'Visual Design', description: 'Creating visual designs in Canva.' },
  ] },
  { slug: 'soft-skills', title: 'Soft Skills', summary: 'A thoughtful, collaborative approach to learning and problem solving.', skills: names(['Problem Solving', 'Critical Thinking', 'Creative Thinking', 'Teamwork and Collaboration', 'Time Management', 'Adaptability', 'Willingness to Learn']) },
  { slug: 'languages', title: 'Languages', summary: 'Bahasa Indonesia and English.', skills: [{ name: 'Bahasa Indonesia', description: 'Native' }, { name: 'English', description: 'Fluent' }] },
]
