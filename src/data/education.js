/**
 * Academic timeline and education summary cards.
 * Preserves all existing entries from Education.jsx.
 */

export const EDUCATION_DATA = [
  {
    id: 'sece-be-cse',
    level: 'University',
    degree: 'Bachelor of Engineering (B.E.) in Computer Science and Engineering',
    institution: 'Sri Eshwar College of Engineering (Anna University)',
    location: 'Kinathukadavu, Coimbatore - 641202, Tamil Nadu, India',
    period: '2024 - 2028',
    cgpa: '8.19 / 10 (till 4th Sem)',
    logo: '/images/sece-logo.png',
    current: true,
    semesterLabel: 'Current: 3rd Year · 5th Semester',
    description:
      'Currently in 3rd year, 5th semester. Focus on full-stack development, web technologies, Software Engineering, DSA, and system design.',
    achievements: [
      'Participation in Tech Event & Hackathon',
      'Class Committee Member in 2nd Year',
    ],
  },
  {
    id: 'hpc-12th',
    level: 'Higher Secondary (12th)',
    degree: 'National Examination Board (NEB) - Science Stream',
    institution: 'Himalayan Pyramid College',
    location: 'Shreepur-11, Birgunj, Parsa, Nepal',
    period: '2022 - 2024',
    percentage: '84.5%',
    current: false,
    description: 'Science stream with Biology, Physics, Chemistry, Mathematics.',
    achievements: ['School Topper', 'Science Fair Winner'],
  },
  {
    id: 'greenland-10th',
    level: 'Secondary (10th)',
    degree: 'Secondary Education Examination (SEE)',
    institution: 'Green Land Secondary School',
    location: 'Chhapkaiya-2, Birgunj, Parsa, Nepal',
    period: '2018 - 2022',
    percentage: '76.25%',
    current: false,
    description: 'Core subjects: Mathematics, Science, English, Social Studies.',
    achievements: ['Perfect Attendance', 'Discipline Student'],
  },
];

export const EDUCATION_SUMMARY = [
  {
    id: 'focus',
    title: 'Current Focus',
    description:
      'Full-Stack Development, Web Technologies, Software Engineering, DSA, System Design and Cloud Computing',
  },
  {
    id: 'goals',
    title: 'Learning Goals',
    description:
      'Mastering React, Node.js, MongoDB, Java and preparing for campus placements',
  },
  {
    id: 'open-for',
    title: 'Open for',
    description: 'Software Engineering Internships (2027) · Full-time opportunities',
  },
];
