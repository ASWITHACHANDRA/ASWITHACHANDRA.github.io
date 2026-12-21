const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Aswitha Chandra',
  email: 'easwithachandra@gmail.com',
  phone: '+91 79930 39519',
  location: 'Amaravati, India',
  photo: base + 'profile.jpg',
  resume: base + 'Aswitha_Chandra_Resume.pdf',
  github: 'https://github.com/ASWITHACHANDRA',
  linkedin: 'https://www.linkedin.com/in/aswitha-chandra-edupuganti-320778292',
  leetcode: 'https://leetcode.com/u/Aswitha_Chandra/',
  source: 'https://github.com/ASWITHACHANDRA/ASWITHACHANDRA.github.io',
}

export const projects = [
  {
    title: 'Music Streaming App',
    category: 'Web App',
    tagline: 'Search, play and organise music',
    description: 'A responsive React app for finding and playing music, backed by a Node.js and MongoDB API.',
    highlights: [
      'Audio player with play/pause, skip, shuffle and repeat',
      'User login and personal playlists',
      'Responsive layout for desktop and mobile',
    ],
    tech: ['React', 'JavaScript', 'Node.js', 'MongoDB'],
    github: 'https://github.com/ASWITHACHANDRA/music_streaming',
  },
  {
    title: 'Ambulance Route Optimization',
    category: 'Real-time System',
    tagline: 'Faster routes for emergency vehicles',
    description: 'Finds the fastest route from an emergency location to the nearest hospital and streams it live.',
    highlights: [
      'A* search with a Haversine distance heuristic',
      'Live route and position updates over WebSockets',
      'Simulated traffic signal coordination along the route',
    ],
    tech: ['Python', 'FastAPI', 'WebSockets', 'A* search'],
    github: 'https://github.com/ASWITHACHANDRA/Ambulance-Route-Optimization',
  },
  {
    title: 'Handwritten Text Recognition',
    category: 'Machine Learning',
    tagline: 'Reading handwriting with neural networks',
    description: 'Converts images of handwritten text into machine-readable text.',
    highlights: [
      'CNN layers extract features from the handwriting image',
      'RNN layers read the features as a sequence of characters',
      'Outputs editable text from a scanned image',
    ],
    tech: ['Python', 'CNNs', 'RNNs'],
  },
  {
    title: 'Women Safety Wearable',
    category: 'IoT / Hardware',
    tagline: 'A panic button that shares your location',
    description: "A wearable prototype that sends an emergency alert with the wearer's location in one press.",
    highlights: [
      'One-press panic button',
      'Live location from a GPS module',
      'Alerts sent to saved contacts over GSM',
    ],
    tech: ['C', 'Python', 'Arduino', 'Raspberry Pi'],
  },
]

export const experience = [
  {
    company: 'SmartEd',
    role: 'Full Stack Web Developer Intern',
    period: 'Feb 2025 - Mar 2025',
    location: 'Remote',
    work: [
      'Built responsive pages and components in React, HTML, CSS and JavaScript.',
      'Connected frontend components to REST APIs.',
      'Tested across browsers and fixed UI bugs.',
      'Used Git for version control and took part in code reviews.',
    ],
    tech: ['React', 'HTML', 'CSS', 'JavaScript', 'REST APIs', 'Git'],
  },
]

export const education = [
  {
    school: 'VIT-AP University, Amaravati',
    course: 'B.Tech, Computer Science and Engineering',
    years: '2023 - 2027',
    grade: '9.15',
    gradeLabel: 'CGPA',
  },
  {
    school: 'Jawahar Navodaya Vidyalaya, Veleru',
    course: 'Intermediate (MPC + CS)',
    years: '2021 - 2023',
    grade: '86%',
    gradeLabel: 'Score',
  },
  {
    school: 'Jawahar Navodaya Vidyalaya, Veleru',
    course: 'Class 10',
    years: '2021',
    grade: '87%',
    gradeLabel: 'Score',
  },
]

export const certifications = [
  { name: 'Oracle Certified Generative AI Professional (OCI)', kind: 'Professional certification', from: 'Oracle', date: 'Jul 2025' },
  { name: 'Oracle Certified Foundational Associate', kind: 'Associate certification', from: 'Oracle', date: '2025' },
  { name: 'AWS Academy Graduate - Cloud Foundations', kind: 'Training badge', from: 'AWS', date: 'Sep 2025' },
  { name: 'Web Development Internship', kind: 'Internship certificate', from: 'SmartEd', date: '2025' },
]

export const skills = {
  Frontend: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Responsive design'],
  Backend: ['Node.js', 'FastAPI', 'REST APIs'],
  Languages: ['Java', 'Python', 'SQL'],
  Databases: ['MySQL', 'MongoDB'],
  'Machine Learning': ['CNNs', 'RNNs'],
  Tools: ['Git', 'GitHub', 'VS Code'],
  Coursework: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks', 'OOP'],
}
