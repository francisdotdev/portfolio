/**
 * Portfolio Data — Centralized content configuration
 * Edit this file to update all portfolio content without touching components.
 */

export const personalInfo = {
  name: 'Francis John Boncolmo',
  firstName: 'Francis',
  title: 'Full-Stack Developer',
  tagline: 'Building scalable web applications with clean code and modern design.',
  elevator: 'BSIT graduate passionate about crafting intuitive, data-driven web applications using Vue.js, Laravel, and MySQL — turning complex business requirements into elegant digital solutions.',
  email: 'francisboncolmo@gmail.com',
  github: 'https://github.com/francisdotdev',
  linkedin: '#', // Update with your LinkedIn URL
  location: 'Philippines',
  resumeUrl: '#', // Update with your resume PDF URL
}

export const aboutMe = {
  paragraphs: [
    'I\'m a BSIT graduate with a strong focus on full-stack web development. I specialize in building scalable, data-driven business applications using Vue.js, Laravel, and MySQL.',
    'With experience spanning IT operations, system administration, and UI/UX design, I bring a holistic approach to software development — from database architecture to pixel-perfect interfaces.',
    'I thrive on solving complex problems, pay close attention to detail, and adapt quickly to new technologies and team environments. Currently open to full-time, freelance, or project-based opportunities.',
  ],
  highlights: [
    { label: 'Experience', value: '3+ Years' },
    { label: 'Projects', value: '10+' },
    { label: 'Tech Stack', value: 'Full-Stack' },
    { label: 'Focus', value: 'Web Apps' },
  ],
}

export const techStack = [
  {
    category: 'Frontend',
    skills: [
      { name: 'Vue.js', icon: 'devicon-vuejs-plain' },
      { name: 'React.js', icon: 'devicon-react-original' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain' },
      { name: 'HTML5', icon: 'devicon-html5-plain' },
      { name: 'CSS3', icon: 'devicon-css3-plain' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original' },
      { name: 'Bootstrap', icon: 'devicon-bootstrap-plain' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Laravel', icon: 'devicon-laravel-original' },
      { name: 'PHP', icon: 'devicon-php-plain' },
      { name: 'Node.js', icon: 'devicon-nodejs-plain' },
    ],
  },
  {
    category: 'Database',
    skills: [
      { name: 'MySQL', icon: 'devicon-mysql-original' },
    ],
  },
  {
    category: 'Tools & DevOps',
    skills: [
      { name: 'Git', icon: 'devicon-git-plain' },
      { name: 'GitHub', icon: 'devicon-github-original' },
      { name: 'VS Code', icon: 'devicon-vscode-plain' },
      { name: 'Visual Studio', icon: 'devicon-visualstudio-plain' },
      { name: 'Android Studio', icon: 'devicon-androidstudio-plain' },
      { name: 'Laragon', icon: 'devicon-php-plain' },
      { name: 'Figma', icon: 'devicon-figma-plain' },
      { name: 'Postman', icon: 'devicon-postman-plain' },
    ],
  },
]

export const experience = [
  {
    role: 'IT Specialist',
    company: 'Liberty Commercial Center',
    location: 'Philippines',
    period: '2024 – Present',
    description: 'Specializing in mobile, desktop, and web development to streamline business operations, including the creation of specialized PDT (Portable Data Terminal) applications.',
    highlights: [
      'Built cross-platform mobile and desktop applications',
      'Developed and maintained full-stack web applications',
      'Developed specialized PDT applications for data collection',
    ],
  },
  {
    role: 'System Administrator',
    company: 'DHSUD (Dept. of Human Settlements and Urban Development)',
    location: 'Philippines',
    period: '2023 – 2024',
    description: 'Administered IT systems and developed internal tracking solutions for government housing operations.',
    highlights: [
      'Developed the HOACDD Tracking System',
      'Managed server and network infrastructure',
      'Implemented IT policies and security protocols',
    ],
  },
  {
    role: 'UI/UX Design Intern',
    company: 'Pixel 8 Academy',
    location: 'Philippines',
    period: '2022 – 2023',
    description: 'Designed user interfaces and user experiences for web and mobile applications, building a strong foundation in design thinking and prototyping.',
    highlights: [
      'Created wireframes and high-fidelity mockups in Figma',
      'Conducted user research and usability testing',
      'Applied design thinking methodologies',
    ],
  },
]

export const projects = [
  {
    title: 'WMS – PO Receiving System',
    subtitle: 'Liberty Commercial Center',
    description: 'A web-based Warehouse Management System developed to support warehouse receiving operations. It allows authorized personnel to manage receiving data, upload MSR files, view receiving reports, generate Proof of Delivery (POD), and process report transmissions.',
    tech: ['Vue.js', 'Laravel', 'MySQL', 'Laragon'],
    features: [
      'Manage receiving data and upload MSR files',
      'Generate Proof of Delivery (POD)',
      'View receiving reports and process transmissions',
      'Integrated with WMS database and Android PDT application',
    ],
    challenge: 'Integrating the Android PDT (Portable Data Terminal) with the web application to accurately capture and reflect QR code scanning data from warehouse personnel in real-time.',
    image: null,
    liveUrl: null,
    githubUrl: null,
  },
  {
    title: 'Student Portal & Scheduling System',
    subtitle: 'United Institute',
    description: 'A comprehensive student management portal with integrated class scheduling, enrollment tracking, and academic record management. Handles concurrent users and complex scheduling logic.',
    tech: ['Vue.js', 'Laravel', 'MySQL', 'Tailwind CSS'],
    features: [
      'Real-time class schedule generation',
      'Student enrollment and record management',
      'Role-based access control (Admin, Faculty, Student)',
      'Automated conflict detection for scheduling',
    ],
    challenge: 'Designing an efficient scheduling algorithm that handles room, faculty, and time slot constraints while avoiding conflicts.',
    image: null, // Add screenshot path here
    liveUrl: null,
    githubUrl: null,
  },
  {
    title: 'HOACDD Tracking System',
    subtitle: 'DHSUD — Department of Human Settlements and Urban Development',
    description: 'An internal government tracking system for Homeowners Association (HOA) compliance, document processing, and case monitoring. Streamlines operations across multiple regional offices.',
    tech: ['Vue.js', 'Laravel', 'MySQL', 'Bootstrap'],
    features: [
      'Document tracking and workflow management',
      'Multi-office case monitoring dashboard',
      'Automated report generation',
      'Role-based permissions for government staff',
    ],
    challenge: 'Building a secure, scalable system compliant with government data handling standards while maintaining ease of use for non-technical staff.',
    image: null, // Add screenshot path here
    liveUrl: null,
    githubUrl: null,
  },
]

export const goals = {
  text: 'I\'m actively seeking opportunities to grow as a Full-Stack Developer — whether through full-time roles, freelance projects, or collaborative ventures. My goal is to build impactful software that solves real-world problems while continuously expanding my technical expertise.',
  openTo: ['Full-time positions', 'Freelance projects', 'Open-source contributions', 'Technical collaborations'],
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]
