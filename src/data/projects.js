/**
 * Projects data with verified image audit metadata (`imagePosition`).
 * Preserves all 6 existing projects + Algo Tutor internship project.
 */

export const PROJECTS_DATA = [
  {
    id: 7,
    number: '01',
    title: 'Smart Food Distribution System',
    summary:
      'AlgoTutor internship project connecting Food Donor, Volunteer, NGO/Organization, and Administrator via GraphQL, Prisma, WebSocket, and Razorpay.',
    description:
      'Built during the AlgoTutor Modern Full-Stack Development internship. Multi-role platform connecting Food Donor, Volunteer, NGO/Organization, and Administrator with Next.js, Express.js, Prisma, GraphQL, WebSocket, and Razorpay integration.',
    tech: ['Next.js', 'Express.js', 'Prisma', 'GraphQL', 'WebSocket', 'Razorpay'],
    image: '/images/smart-food-distribution.png',
    imagePosition: 'object-top',
    domainLabel: 'smart-food-distribution.vercel.app',
    github: 'https://github.com/SahilMiya12/smart-food-distribution.git',
    demo: 'https://smart-food-distribution.vercel.app/',
    featured: true,
    year: '2026',
  },
  {
    id: 1,
    number: '02',
    title: 'Subscription-Based Fresh Grocer Delivery System',
    summary:
      'Full-stack MERN grocery subscription platform with Razorpay/Stripe payments, Socket.io order tracking, and admin inventory management.',
    description:
      'A full-stack MERN application for grocery subscription management with user authentication, subscription plans, order tracking, payment integration (Razorpay/Stripe), an admin dashboard for managing products and deliveries, real-time order status updates, and email notifications.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Socket.io', 'JWT', 'FastAPI'],
    image: '/images/fresh-grocer.webp',
    imagePosition: 'object-top',
    domainLabel: 'fresh-grocer.vercel.app',
    github: 'https://github.com/SahilMiya12/fresh-grocer.git',
    demo: 'https://fresh-grocer.vercel.app',
    featured: true,
    year: '2026',
  },
  {
    id: 2,
    number: '03',
    title: 'Healthcare Appointment & Records System',
    summary:
      'Role-based healthcare platform for patients, doctors, and admins with JWT auth, digital prescriptions, and automated email alerts.',
    description:
      'A comprehensive web-based healthcare management platform enabling patients to book appointments online, doctors to manage schedules and issue digital prescriptions, and administrators to oversee operations with JWT authentication and Nodemailer alerts.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Nodemailer', 'CSS3'],
    image: '/images/healthcare-appointment.webp',
    imagePosition: 'object-top',
    domainLabel: 'healthappointment.vercel.app',
    github: 'https://github.com/SahilMiya12/Healthappointment-FSD.git',
    demo: 'https://healthappointment.vercel.app',
    featured: true,
    year: '2026',
  },
  {
    id: 3,
    number: '04',
    title: 'Education Dropout Prediction',
    summary:
      'ML prediction system analyzing academic and attendance patterns with early intervention insights via a Groq AI assistant.',
    description:
      'AI-powered student dropout prediction system that analyzes academic performance, attendance, and behavioral patterns to identify at-risk students and provide early intervention insights through an intelligent chatbot assistant.',
    tech: ['Python', 'Streamlit', 'Machine Learning', 'Scikit-learn', 'Groq AI', 'Pandas'],
    image: '/images/education-dropout-prediction.webp',
    imagePosition: 'object-top',
    domainLabel: 'education-dropout-prediction.vercel.app',
    github: 'https://github.com/SahilMiya12/Education-Dropout-Prediction.git',
    demo: 'https://education-dropout-prediction.vercel.app',
    featured: true,
    year: '2025',
  },
  {
    id: 4,
    number: '05',
    title: 'Expense Split Tracker',
    summary:
      'Group expense-splitting app tracking shared bills, calculating balances, and simplifying settlement in real time.',
    description:
      'A smart expense splitting application that helps groups track shared expenses, calculate balances, manage payments, and simplify bill sharing in real-time.',
    tech: ['React', 'Spring Boot', 'MySQL', 'JWT', 'Tailwind CSS'],
    image: '/images/expense-split-tracker.webp',
    imagePosition: 'object-top',
    domainLabel: 'expense-split-tracker.vercel.app',
    github: 'https://github.com/SahilMiya12/Expense-Split-Tracker.git',
    demo: 'https://expense-split-tracker.vercel.app',
    featured: false,
    year: '2025',
  },
  {
    id: 5,
    number: '06',
    title: 'Finance Investment Portfolio Management',
    summary:
      'Portfolio tracking platform for monitoring investments, analyzing market performance, and managing assets.',
    description:
      'A modern finance and investment management platform that helps users track portfolios, monitor investments, analyze market performance, and manage financial assets efficiently.',
    tech: ['React', 'Spring Boot', 'MySQL', 'JWT', 'Tailwind CSS'],
    image: '/images/finance-portfolio.webp',
    imagePosition: 'object-top',
    domainLabel: 'finance-investment-portfolio-management.vercel.app',
    github: 'https://github.com/SahilMiya12/Finance-Investment-Portfolio-Management.git',
    demo: 'https://finance-investment-portfolio-management.vercel.app',
    featured: false,
    year: '2025',
  },
  {
    id: 6,
    number: '07',
    title: 'Fitness Tracker',
    summary:
      'Workout and health progress tracker with Django, Python, and SQLite analytics dashboards.',
    description:
      'AI-powered fitness tracking platform that helps users monitor workouts, track health progress, manage fitness goals, and analyze performance through interactive dashboards and smart analytics.',
    tech: ['Django', 'Python', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    image: '/images/fitness-tracker.webp',
    imagePosition: 'object-center',
    domainLabel: 'fitness-tracker.vercel.app',
    github: 'https://github.com/SahilMiya12/fitness-tracker.git',
    demo: 'https://fitness-tracker.vercel.app',
    featured: false,
    year: '2025',
  },
];
