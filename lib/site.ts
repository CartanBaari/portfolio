export const site = {
  name: 'Artan Shire Mohamed',
  initials: 'AM',
  role: 'Software Engineer & Full-Stack Developer',
  email: 'cartanbaari2014@gmail.com',
  location: 'East Africa — working remotely worldwide',
  timezone: 'GMT+3',
  responseTime: 'Usually replies within 24–48 hours',
  available: true,
  availabilityLabel: 'Available for new projects',
  socials: {
    github: 'https://github.com/',
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
  },
} as const

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/contact', label: 'Contact' },
] as const

export const techStack = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Python', 'Django', 'REST APIs'] },
  { group: 'Database', items: ['PostgreSQL', 'MySQL'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Figma'] },
] as const
