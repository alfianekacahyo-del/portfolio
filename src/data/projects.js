export const projects = [
  {
    title: 'KRAKATAU ANDOVER',
    category: 'ROBOTICS',
    description: 'Pengembangan Autonomous Surface Vehicle (ASV), mencakup kendali, sensor, navigasi, dan dashboard pemantauan.',
    stack: ['STM32', 'Python', 'IoT'],
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Permukaan laut untuk proyek kapal otonom',
    link: 'https://fin.krakatauandover.my.id/',
    linkLabel: 'Lihat proyek'
  },
  {
    title: 'PlantSnap',
    category: 'MOBILE APP',
    description: 'Eksplorasi aplikasi bertema tanaman dengan fokus pada pengalaman pengguna dan penyajian informasi.',
    stack: ['Flutter', 'Dart', 'UI/UX'],
    image: 'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Tanaman hijau untuk aplikasi PlantSnap',
    link: 'https://github.com/alfianekacahyo-del/plantsnap',
    linkLabel: 'Lihat repository'
  },
  {
    title: 'MatchUp',
    category: 'PRODUCT DESIGN',
    description: 'Proyek aplikasi yang mengeksplorasi koneksi pengguna, alur interaksi, dan desain antarmuka.',
    stack: ['UI/UX', 'Prototyping'],
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Kolaborasi tim untuk MatchUp',
    link: 'https://github.com/alfianekacahyo-del',
    linkLabel: 'Lihat GitHub'
  },
  {
    title: 'TalkZone',
    category: 'COMMUNICATION',
    description: 'Eksperimen aplikasi komunikasi real-time dengan Flutter, layanan audio/video, dan backend cloud.',
    stack: ['Flutter', 'Agora', 'Firebase'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Perangkat kerja dan komunikasi digital',
    link: 'https://github.com/alfianekacahyo-del',
    linkLabel: 'Lihat GitHub'
  }
];

export const skillGroups = [
  {
    icon: '⌨',
    title: 'Programming',
    items: [
      { name: 'Dart / Flutter', detail: 'Mobile', level: 78 },
      { name: 'Python', detail: 'Backend / CV', level: 70 },
      { name: 'C / C++', detail: 'Embedded', level: 68 }
    ]
  },
  {
    icon: '▧',
    title: 'Web & Framework',
    tags: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript', 'Flask', 'Firebase'],
    note: 'Membangun layout responsif, alur aplikasi, dan integrasi layanan.'
  },
  {
    icon: '⚙',
    title: 'Tools & Design',
    tags: ['Git / GitHub', 'VS Code', 'Figma', 'OpenCV', 'Linux'],
    note: 'Workflow pengembangan, prototipe UI, dan pengujian sistem.'
  },
  {
    icon: '⌁',
    title: 'Robotics & IoT',
    tags: ['ESP32', 'STM32', 'ROS 2', 'GPS / IMU', 'Sensors'],
    note: 'Integrasi sensor, kontrol motor, komunikasi serial, dan navigasi.'
  }
];
