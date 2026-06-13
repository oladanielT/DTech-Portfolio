export interface Skill {
  name: string
  level: number
}

export interface SkillCategory {
  category: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 94 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Laravel / PHP', level: 82 },
      { name: 'REST APIs', level: 90 },
      { name: 'Python', level: 78 },
    ],
  },
  {
    category: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 86 },
      { name: 'MySQL', level: 88 },
      { name: 'Prisma', level: 84 },
      { name: 'MongoDB', level: 75 },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git / GitHub', level: 92 },
      { name: 'Docker', level: 76 },
      { name: 'Vercel', level: 90 },
      { name: 'Figma', level: 80 },
    ],
  },
]

export const methodologies = ['Agile', 'Scrum', 'Kanban', 'CI/CD', 'TDD']

// For the radar / tech radar chart
export const radarData = [
  { axis: 'Frontend', value: 95 },
  { axis: 'Backend', value: 85 },
  { axis: 'Database', value: 84 },
  { axis: 'DevOps', value: 78 },
  { axis: 'Mobile', value: 70 },
]
