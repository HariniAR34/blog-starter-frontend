import profileimg from '../assests/profileimg.jpg';
import resume from '../assests/resume.pdf';

export const profile = {
  name: 'Harini A R',
  role: 'Fresher Full Stack Developer',
  intro:
    'I build modern MERN applications, clean admin dashboards, and responsive portfolio experiences with a strong focus on usability and performance.',
  typingPhrases: ['MERN Stack Developer', 'React.js Enthusiast', 'Node.js Builder', 'MongoDB Learner'],
  resumeUrl: 'resume.pdf',
  profileImage: profileimg,
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/HariniAR34' },
    { label: 'Email', href: 'mailto:harini1979@gmail.com'},
  ],
}

export const educationTimeline = [
  {
    year: '2020-2021',
    title: 'HSC',
    description: 'Completed SSLC with 80% at PKN Matriculation Higher Secondary School.'
  },
  {
    year: '2022-2023',
    title: 'SSLC',
    description: 'Completed Higher Secondary Education with 87.17% at PKN Matriculation Higher Secondary School.'
  },
  {
    year: '2023 - 2026',
    title: 'Bachelor of Computer Application',
    description: 'Completed Bachelor of Science in Computer Science at Thiagarajar College with CGPA 8.5'
  },
  {
    year: '2026',
    title: 'Full Stack Development with AI Course',
    description: 'Completed MERN Stack Full Stack Development with AI training at EMC.'
  }
];

export const skills = {
  frontend: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'],
  backend: ['Node.js', 'Express.js', 'JWT Auth', 'REST APIs', 'bcrypt', 'Multer'],
  database: ['MongoDB', 'Mongoose', 'Schema Design', 'Aggregation Basics'],
  tools: ['Git & GitHub', 'VS Code', 'Vite', 'Postman', 'Vercel', 'Render'],
}

export const skillProgress = [
  { label: 'Frontend Development', value: 90 },
  { label: 'Backend APIs', value: 85 },
  { label: 'Database Design', value: 75 },
  { label: 'Deployment Workflow', value: 79 },
]

export const starterProjects = [
  {
    _id: '1',
    title: 'PlantIQ',
    description: 'Responsive web application used for plant disease identification and prevention.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    technologies: ['React', 'Node', 'MongoDB', 'Express', 'Python CNN'],
    githubLink: 'https://github.com/HariniAR34',
    featured: true,
  },
   {
    _id: '2',
    title: 'Blog Publishing App',
    description: 'Dynamic blog listing, search, pagination, and article detail views for content publishing.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80',
    technologies: ['React Router', 'Axios', 'Express'],
    githubLink: 'https://github.com/HariniAR34',
    liveLink: 'https://example.com/',
    featured: false,
  }
]

export const starterBlogs = [
  {
    _id: '1',
    title: 'How I Plan My First MERN Portfolio',
    slug: 'how-i-plan-my-first-mern-portfolio',
    content:
      'A practical starter guide for fresher developers who want to combine a portfolio, blog, and admin panel into one deployable app.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    category: 'Career',
    tags: ['portfolio', 'mern', 'career'],
    featured: true,
  },
  {
    _id: '2',
    title: 'Writing Better React Components',
    slug: 'writing-better-react-components',
    content:
      'Reusable components, state grouping, and visual hierarchy matter when building recruiter-friendly projects.',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    category: 'React',
    tags: ['react', 'ui', 'components'],
    featured: false,
  },
]

export const starterCertificates = [
  {
    _id: '1',
    title: 'Full Stack Web Development',
    issuer: 'Training Institute',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    issueDate: '2026-12-01',
  },
  {
    _id: '2',
    title: 'JavaScript Essentials',
    issuer: 'Online Platform',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
    issueDate: '2026-06-01',
  },
]