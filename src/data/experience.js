/**
 * Experience, Internships & Leadership data.
 */

export const EXPERIENCE_FILTERS = ['All', 'Internships', 'Open Source', 'Leadership'];

export const EXPERIENCE_DATA = [
  {
    id: 'exp-algo-tutor',
    type: 'Internships',
    company: 'AlgoTutor',
    role: 'Modern Full-Stack Development Intern',
    location: 'Remote',
    mode: 'Completed',
    startDate: '2026',
    endDate: 'Completed',
    duration: '',
    summary:
      'Completed an internship in Modern Full-Stack Development, learning Next.js, Express.js, Prisma, GraphQL, WebSocket, and Razorpay while building the role-based Smart Food Delivery System.',
    highlights: [
      'Built the Smart Food Delivery System with dedicated role-based workflows for Food Donor, Volunteer, NGO/Organization, and Administrator.',
      'Implemented backend APIs and real-time updates using Express.js, Prisma, GraphQL, WebSocket, and Razorpay payment gateway integration.',
    ],
    stack: ['Next.js', 'Express.js', 'Prisma', 'GraphQL', 'WebSocket', 'Razorpay'],
    roles: ['Food Donor', 'Volunteer', 'NGO / Organization', 'Administrator'],
    links: {
      certificate: '',
      project: 'https://github.com/SahilMiya12/smart-food-distribution.git',
      website: 'https://smart-food-distribution.vercel.app/',
    },
    logo: '/images/algotutor-logo.png',
  },
  {
    id: 'exp-campus-acharya',
    type: 'Internships',
    company: 'Campus Acharya',
    role: 'MERN Stack & Cloud Intern',
    location: 'Remote',
    mode: 'Completed',
    startDate: '2025',
    endDate: 'Completed',
    duration: '',
    summary:
      'Completed an internship focused on MERN Stack, React, and Cloud deployment, building projects including the Subscription-Based Fresh Grocer Delivery System.',
    highlights: [
      'Developed full-stack features with React, Node.js, Express.js, and MongoDB for the Subscription-Based Fresh Grocer Delivery System.',
      'Configured cloud hosting and deployment workflows for reliable production delivery.',
    ],
    stack: ['MERN Stack', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Cloud'],
    links: {
      certificate: '/images/certificates/campus-acharya.png',
      project: 'https://github.com/SahilMiya12/fresh-grocer.git',
      website: 'https://fresh-grocer.vercel.app/',
    },
    logo: '/images/campus-acharya-logo.png',
  },
  {
    id: 'exp-icpc-ambassador',
    type: 'Leadership',
    company: 'ICPC Asia West Amritapuri',
    role: 'ICPC Amritapuri Ambassador 2026 (Selected Student)',
    location: 'Sri Eshwar College of Engineering',
    mode: 'Campus Ambassador',
    startDate: '2026',
    endDate: '2026',
    duration: '',
    summary:
      'Selected as an ICPC Amritapuri Ambassador 2026, promoting competitive programming and algorithmic problem solving across campus.',
    highlights: [
      'Represented ICPC Asia West Amritapuri Regionals on campus and mentored peer teams on contest participation.',
      'Organized awareness and preparation sessions around competitive programming and team problem solving.',
    ],
    stack: ['Competitive Programming', 'Algorithms', 'Community Leadership'],
    links: {
      certificate: '',
      project: '',
      website: '',
    },
    logo: '/images/icpc-logo.png',
  },
  {
    id: 'exp-leadership-1',
    type: 'Leadership',
    company: 'Sri Eshwar College of Engineering',
    role: 'Class Committee Member (2nd Year)',
    location: 'Coimbatore, India',
    mode: 'On-site',
    startDate: '2025',
    endDate: '2026',
    duration: '1 year',
    summary:
      'Served as Class Committee Member for B.E. CSE, coordinating academic feedback and peer tech initiatives.',
    highlights: [
      'Represented classmates in faculty-student academic review meetings.',
      'Coordinated peer participation in college tech events and hackathons.',
    ],
    stack: ['Team Coordination', 'Communication', 'Event Planning'],
    links: {
      certificate: '',
      project: '',
      website: '',
    },
    logo: '/images/sece-logo.png',
  },
];
