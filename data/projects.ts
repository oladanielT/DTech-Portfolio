export type ProjectCategory = 'Websites' | 'E-commerce' | 'Booking' | 'Academic'

export interface Project {
  slug: string
  title: string
  category: ProjectCategory
  image: string
  tech: string[]
  outcome: string
  problem: string
  solution: string
  role: string
  github: string
  live: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'fooddash-platform',
    title: 'FoodDash Delivery Platform',
    category: 'E-commerce',
    image: '/images/projects/fooddash.svg',
    tech: ['Next.js', 'Stripe', 'Prisma', 'PostgreSQL'],
    outcome: '3x faster load time, 40% higher checkout conversion',
    problem:
      'A local food startup had no online ordering and relied entirely on phone calls, losing orders during peak hours.',
    solution:
      'Built a full ordering platform with live cart, Stripe payments, real-time order tracking, and an admin dashboard for restaurants to manage menus and orders.',
    role: 'Solo freelance contract',
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
  },
  {
    slug: 'urban-threads-store',
    title: 'Urban Threads Store',
    category: 'E-commerce',
    image: '/images/projects/ecommerce.svg',
    tech: ['Next.js', 'Stripe', 'Tailwind', 'Sanity'],
    outcome: '£28k revenue in first 3 months',
    problem:
      'A fashion brand selling only on Instagram needed a proper storefront with inventory and checkout.',
    solution:
      'Designed and built a headless e-commerce store with product variants, cart, secure checkout, and a CMS so the owner can update products themselves.',
    role: 'Solo freelance contract',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    slug: 'bookwise-scheduling',
    title: 'BookWise Scheduling',
    category: 'Booking',
    image: '/images/projects/booking.svg',
    tech: ['React', 'Node.js', 'Calendly API', 'Auth'],
    outcome: 'Cut admin time by 60%',
    problem:
      'A wellness clinic was double-booking appointments and managing everything in a paper diary.',
    solution:
      'Created a booking system with calendar availability, automated email reminders, staff accounts, and a customer self-service portal.',
    role: 'Team of 2 — lead developer',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    slug: 'university-portal',
    title: 'University Student Portal',
    category: 'Academic',
    image: '/images/projects/university.svg',
    tech: ['React', 'Laravel', 'MySQL', 'REST API'],
    outcome: 'Final year project — graded A (Distinction)',
    problem:
      'Students lacked a single place to track courses, grades, and submit coursework.',
    solution:
      'Built a portal with role-based access for students and lecturers, grade visualizations, assignment submission, and an analytics dashboard.',
    role: 'Final year academic project',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    slug: 'launchpad-saas-landing',
    title: 'LaunchPad SaaS Landing',
    category: 'Websites',
    image: '/images/projects/saas-landing.svg',
    tech: ['Next.js', 'Tailwind', 'GSAP', 'Framer Motion'],
    outcome: '12% visitor-to-signup conversion',
    problem:
      'An early-stage SaaS startup needed a high-converting landing page before their launch.',
    solution:
      'Delivered a polished, animated marketing site with a waitlist form, feature sections, and pixel-perfect responsive design.',
    role: 'Solo freelance contract',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    slug: 'research-data-portal',
    title: 'Research Data Portal',
    category: 'Academic',
    image: '/images/projects/research-portal.svg',
    tech: ['React', 'D3.js', 'Python', 'FastAPI'],
    outcome: 'Used by 3 research groups',
    problem:
      'A PhD research team needed to share and visualize complex experimental datasets with collaborators.',
    solution:
      'Built a secure research portal with interactive data visualizations, dataset uploads, filtering, and export tools for academic papers.',
    role: 'PhD web project — solo build',
    github: 'https://github.com',
    live: 'https://example.com',
  },
]

export const projectFilters: ('All' | ProjectCategory)[] = [
  'All',
  'Websites',
  'E-commerce',
  'Booking',
  'Academic',
]
