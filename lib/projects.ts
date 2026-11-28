export const projectCategories = ['Frontend', 'Full-stack', 'Systems'] as const
export type ProjectCategory = (typeof projectCategories)[number]

export type Project = {
  slug: string
  title: string
  category: ProjectCategory
  year: string
  role: string
  status: 'Live' | 'In production' | 'Ongoing' | 'Concept'
  description: string
  image: string
  imageAlt: string
  tech: string[]
  featured?: boolean
  challenge: string
  solution: string
  features: string[]
  outcomes: { value: string; label: string }[]
}

export const projects: Project[] = [
  {
    slug: 'horyaal-hospital-foundation',
    title: 'Horyaal Hospital Foundation',
    category: 'Frontend',
    year: '2025',
    role: 'Frontend Engineer & Designer',
    status: 'Live',
    description:
      'A public website for a charitable hospital foundation — primary eye health, orphan care, limb defects, and burn support, with impact numbers and a clear path to donate.',
    image: '/images/project-horyaal.jpg',
    imageAlt: 'Laptop showing the Horyaal Hospital Foundation homepage with impact stats and care programs',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    featured: true,
    challenge:
      'The foundation’s work in eye care, orphan health, congenital limb defects, and burn treatment lived across flyers and word of mouth. Donors and families could not see the programs or the impact in one place.',
    solution:
      'A calm, high-contrast site that leads with the mission, then lets visitors choose a program — Primary Eye Health, Orphan Health Care, Congenital Limb Defects, or Burn Victims — and act through Donate and Contact.',
    features: [
      'Hero and impact strip: members worldwide, children helped, and people reached',
      'Program picker for eye health, orphan care, limb defects, and burn victims',
      'Primary eye health story: screenings, eyeglasses, surgeries, and hygiene awareness',
      'Donate, blog, and contact paths from a persistent header',
    ],
    outcomes: [
      { value: '4', label: 'Care programs' },
      { value: '10k+', label: 'Members shown' },
      { value: '1', label: 'Place to donate' },
    ],
  },
  {
    slug: 'banadir-elite-school',
    title: 'Banadir Elite School',
    category: 'Full-stack',
    year: '2025',
    role: 'Full-Stack Engineer',
    status: 'Live',
    description:
      'The public site for Banadir Elite School — admissions, academics, and a clear case for families choosing quality education, character, creativity, and leadership.',
    image: '/images/project-banadir.jpg',
    imageAlt: 'Laptop showing the Banadir Elite School homepage with a classroom video and four reasons to choose the school',
    tech: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    featured: true,
    challenge:
      'Families comparing schools needed a site that felt as serious as the classroom: who the school is, why it is different, and how to apply or log in — without hunting through social posts.',
    solution:
      'A navy-and-gold site built around one question, “Why Choose Banadir Elite School?”, with a classroom film, four pillars, and Apply Now plus Login always in reach.',
    features: [
      'Homepage film of teaching in the classroom',
      'Four pillars: Quality Education, Strong Character, Creative Learning, Leadership',
      'Navigation for About, Academic, Media Center, and Contact',
      'Apply Now and parent or staff Login',
    ],
    outcomes: [
      { value: '4', label: 'School pillars' },
      { value: '2', label: 'Apply & login paths' },
      { value: '1', label: 'Admissions story' },
    ],
  },
  {
    slug: 'habraac-petroleum',
    title: 'Habraac Petroleum',
    category: 'Systems',
    year: '2025',
    role: 'Lead Full-Stack Engineer',
    status: 'In production',
    description:
      'An operations dashboard for Habraac Petroleum: fuel sales, stock, nozzles, shifts, expenses, payment mix, and station reports in one dark control room.',
    image: '/images/project-habraac.jpg',
    imageAlt: 'Laptop showing the Habraac Petroleum dashboard with sales charts, payment mix, and top fuel products',
    tech: ['Django', 'PostgreSQL', 'React', 'TypeScript'],
    featured: true,
    challenge:
      'Station managers tracked today’s sales, tank stock, nozzle readings, and cash across spreadsheets. Profit, expenses, and pending orders never sat on the same screen.',
    solution:
      'A single dashboard for the day’s station: sales versus the last week, payment mix, expense split, top products, stock value, cash balance, and pending orders — with modules for sales, fuel, banking, customers, shifts, and reports.',
    features: [
      'Today’s sales, customers, nozzles, and litres sold',
      'Sales overview and payment mix: cash, card, mobile money, bank transfer',
      'Expenses and top products — Basin 95, Basin 93, diesel, and kerosene',
      'Stock value, net profit, cash balance, and pending orders',
      'Modules for sales, stock, fuel, banking, shifts, reports, and backup',
    ],
    outcomes: [
      { value: '11', label: 'Station modules' },
      { value: '4', label: 'Payment types' },
      { value: '1', label: 'Daily control room' },
    ],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
export const featuredProjects = projects.filter((p) => p.featured)
