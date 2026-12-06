export interface PortfolioEntry {
  id: string
  title: string
  organisation: string
  role?: string
  date: string
  start: string
  bullets?: string[]
  skills?: string[]
  href?: string
  details?: { heading: string; text: string }[]
}

export const experiences: PortfolioEntry[] = [
  {
    id: 'federated-unlearning',
    title: 'Research Assistant — Federated Unlearning and Cybersecurity',
    organisation: 'School of Information Technology · Deakin University',
    role: 'Waurn Ponds, Australia',
    date: 'Jun 2026 — Present', start: '2026-06',
    bullets: [
      'Study how to remove selected clients’ contributions from a federated model while preserving its utility and robustness.',
      'Built Python and PyTorch experiments on NSL-KDD and Edge-IIoTset with both IID and non-IID data distributions.',
      'Evaluated clean and backdoor scenarios using model accuracy, attack success rate and membership inference metrics.',
      'Implemented checkpoint-based corrections for client removal and reproducible pipelines for comparing results.'
    ],
    skills: ['Python', 'PyTorch', 'Federated unlearning', 'Cybersecurity']
  },
  {
    id: 'atlas', title: 'Research Assistant — ATLAS Wildlife Tracking System',
    organisation: 'Deakin University · Mallee Cliffs National Park · Zoos Victoria',
    role: 'Internship', date: 'Oct 2022 — Jun 2024', start: '2022-10',
    bullets: [
      'Helped deploy ATLAS to track orange-bellied parrots at Lake Connewarre and wallabies in Mallee Cliffs National Park.',
      'Managed field operations at Mallee Cliffs, from installing tracking stations to maintaining the Linux-based tracking system.'
    ],
    skills: ['Project management', 'Tracking hardware', 'Linux', 'VPN'],
    details: [
      { heading: 'Field operations', text: 'As project manager for the work at Mallee Cliffs National Park, I coordinated the on-site deployment for wallaby tracking. The wider project also tracked orange-bellied parrots at Lake Connewarre.' },
      { heading: 'Tracking stations and tags', text: 'I managed the installation of 16- and 18-metre towers, antennas and solar power equipment. I also soldered and programmed custom tracking tags.' },
      { heading: 'Software and connectivity', text: 'I managed the ATLAS software, configured the VPN and maintained the Linux backend.' }
    ]
  },
  {
    id: 'object-detection', title: 'Research Assistant — Object Detection in Federated Learning',
    organisation: 'Deakin University', role: 'Waurn Ponds, Australia',
    date: 'Sep — Nov 2023', start: '2023-09',
    bullets: [
      'Developed a federated YOLOv5 object detector using a meat industry dataset and the COCO, COCO128 and VOC benchmarks.',
      'Achieved the lowest detection error and highest accuracy among the solutions compared.',
      'Received Smart Intelligence Technology (SIT) Research Demos and Showcase Funding.'
    ],
    skills: ['YOLOv5', 'Object detection', 'Federated learning']
  }
]

export const education: PortfolioEntry[] = [
  {
    id: 'phd', title: 'Deakin University', organisation: 'Doctor of Philosophy',
    role: 'Mechatronics and Control Engineering / Machine Learning · Waurn Ponds',
    date: 'Nov 2021 — Present', start: '2021-11', href: 'https://www.deakin.edu.au/',
    bullets: ['Research in federated learning and adversarial machine learning.', 'Thesis submitted in August 2026 and under external examination.']
  },
  {
    id: 'masters', title: 'Deakin University', organisation: 'Master of Engineering (Professional)',
    role: 'Mechatronics / Electrical Engineering · Waurn Ponds',
    date: 'Nov 2019 — Jun 2021', start: '2019-11', href: 'https://www.deakin.edu.au/',
    bullets: ['Overall WAM: Distinction.']
  },
  {
    id: 'bachelors', title: 'Northeastern University', organisation: 'Bachelor of Computer Science and Engineering',
    role: 'Electronics Engineering · Hunnan, Shenyang, China',
    date: 'Oct 2014 — Jun 2018', start: '2014-10', href: 'https://www.neu.edu.cn/',
    bullets: [
      'Graduated in the top 10% with first-class honours.',
      'Received the annual scholarship for excellent students and the university’s Outstanding Graduate Cadre and Excellent Student awards.'
    ]
  }
]

const authors = 'Huazi Pan, Yanjun Zhang, Leo Yu Zhang, Scott Adams, Abbas Kouzani and Suiyang Khoo'

export const publications: PortfolioEntry[] = [
  {
    id: 'asap', title: 'ASAP: Fast Adaptive Sliding Agnostic Poisoning Attack on Federated Learning',
    organisation: authors, role: 'Accepted at NeurIPS 2026', date: '2026', start: '2026',
    href: 'https://neurips.cc/virtual/2026/loc/sydney/poster/152944'
  },
  {
    id: 'sliding-mode', title: 'Performance Guaranteed Poisoning Attacks in Federated Learning: A Sliding Mode Approach',
    organisation: authors, role: 'Published at IJCAI 2025', date: '2025', start: '2025',
    href: 'https://www.ijcai.org/proceedings/2025/670'
  }
]

export const projects: PortfolioEntry[] = [
  {
    id: 'digital-filter', title: 'Design and Implementation of a Digital Filter on Android',
    organisation: 'Northeastern University · Shenyang', role: 'Final-year thesis',
    date: 'Nov 2017 — Jun 2018', start: '2017-11',
    bullets: [
      'Built a mobile digital filtering lab in Java. Users could record audio, apply a filter, inspect the results and listen to the filtered recording.',
      'Earned 95%, the highest final-year thesis score, and received a recommendation for use in teaching reform.'
    ],
    skills: ['Android', 'Java', 'Digital signal processing'],
    details: [
      { heading: 'Record and filter', text: 'The app captured audio through the phone’s microphone. Users could select a filter and adjust the sample count, frequency and window.' },
      { heading: 'Inspect and listen', text: 'Graphs and numerical values showed the filter output. Playing back the processed recording let users hear the effect of their settings.' }
    ]
  },
  {
    id: 'fire-alarm', title: 'Fire Detection Alarm with STM32 and GSM',
    organisation: 'Northeastern University · Shenyang', date: 'Jun — Jul 2017', start: '2017-06',
    bullets: [
      'Displayed the time and temperature in real time. When the temperature exceeded a preset threshold, the system displayed a warning, sounded a buzzer and sent an SMS to a designated phone number.',
      'Received high commendation from the reviewers.'
    ],
    skills: ['STM32', 'GSM', 'Embedded systems']
  },
  {
    id: 'electronic-lock', title: 'Password-Controlled Electronic Lock on W90P710',
    organisation: 'Northeastern University · Shenyang', date: 'Jun — Jul 2017', start: '2017-06',
    bullets: [
      'Designed an electronic lock with configurable passwords and automatic lockout after three incorrect attempts.',
      'The screen displayed the date, time and a photo album.'
    ],
    skills: ['W90P710', 'Embedded systems']
  },
  {
    id: 'audio-amplifier', title: 'PCB Design and Implementation of an Audio Amplifier',
    organisation: 'Northeastern University · Shenyang', date: 'Jun — Jul 2016', start: '2016-06',
    bullets: [
      'Designed an amplifier circuit and PCB with a microphone, headphone jack and a 20 Hz to 20 kHz band-pass filter.',
      'Soldered the components onto the board and produced clear amplified audio with low noise.'
    ],
    skills: ['PCB design', 'Band-pass filters', 'Soldering']
  }
]

export interface Skill {
  name: string
  icon: string
  href?: string
}

export const skillGroups: { label: string; skills: Skill[] }[] = [
  {
    label: 'Programming, machine learning and research tools',
    skills: [
      { name: 'Python', icon: 'i-simple-icons-python', href: 'https://www.python.org/' },
      { name: 'Linux', icon: 'i-simple-icons-linux', href: 'https://www.kernel.org/' },
      { name: 'C', icon: 'i-devicon-plain-c', href: 'https://www.c-language.org/' },
      { name: 'Java', icon: 'i-devicon-plain-java', href: 'https://www.java.com/' },
      { name: 'MATLAB', icon: 'i-devicon-plain-matlab', href: 'https://www.mathworks.com/products/matlab.html' },
      { name: 'PyTorch', icon: 'i-simple-icons-pytorch', href: 'https://pytorch.org/' },
      { name: 'Anaconda', icon: 'i-simple-icons-anaconda', href: 'https://www.anaconda.com/' },
      { name: 'PyCharm', icon: 'i-simple-icons-pycharm', href: 'https://www.jetbrains.com/pycharm/' },
      { name: 'Google Colab', icon: 'i-simple-icons-googlecolab', href: 'https://colab.research.google.com/' },
      { name: 'High-performance computing', icon: 'i-lucide-server' },
      { name: 'Adversarial federated learning', icon: 'i-lucide-network' },
      { name: 'Federated unlearning', icon: 'i-lucide-workflow' }
    ]
  },
  {
    label: 'Hardware, networks, communication and other skills',
    skills: [
      { name: 'Digital circuit design', icon: 'i-lucide-circuit-board' },
      { name: 'Embedded systems', icon: 'i-lucide-cpu' },
      { name: 'Soldering', icon: 'i-lucide-wrench' },
      { name: 'VPN configuration', icon: 'i-lucide-shield-check' },
      { name: 'Linux server configuration', icon: 'i-simple-icons-linux' },
      { name: 'Academic writing', icon: 'i-lucide-pen-line' },
      { name: 'Technical communication', icon: 'i-lucide-messages-square' },
      { name: 'English (full professional proficiency)', icon: 'i-lucide-languages' },
      { name: 'Mandarin (native)', icon: 'i-lucide-languages' },
      { name: 'Driving', icon: 'i-lucide-car' }
    ]
  }
]
