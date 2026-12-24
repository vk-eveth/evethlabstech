export type TeamDepartment = 'Leadership' | 'Business & Operations' | 'Technology & Engineering'

export type TeamMember = {
  id: string
  name: string
  role: string
  department: TeamDepartment
  photo?: string
  monogram: string
  bio: string[]
  focus: string[]
}

export const teamMembers: TeamMember[] = [
  {
    id: 'victor-gervas-mmanda',
    name: 'Victor Gervas Mmanda',
    role: 'Founder & Chief Executive',
    department: 'Leadership',
    photo: '/images/founder-portrait.jpeg',
    monogram: 'VG',
    bio: [
      'Victor leads technical direction and the research agenda, keeping architecture decisions tied to outcomes people can actually feel.',
      'His work spans enterprise systems, applied AI, geospatial intelligence, computational research, and digital identity. The common thread is the belief that careful engineering can widen opportunity.',
    ],
    focus: ['Systems architecture', 'Applied AI', 'Computational research', 'Digital identity'],
  },
  {
    id: 'daudi-gongo',
    name: 'Daudi Gongo',
    role: 'Business Operations & Strategy',
    department: 'Business & Operations',
    monogram: 'DG',
    bio: [
      'Daudi shapes how the lab runs: partnerships, delivery planning, and the operating structures that keep mission-driven work sustainable.',
      'He works where strategy meets execution, turning engineering and research capacity into clear agreements, dependable delivery, and long-term relationships.',
    ],
    focus: ['Business strategy', 'Partnerships', 'Operations', 'Delivery planning'],
  },
  {
    id: 'eliya-ktamoi',
    name: 'Eliya Ktamoi',
    role: 'Software Engineer',
    department: 'Technology & Engineering',
    monogram: 'EK',
    bio: [
      'Eliya builds the systems behind the lab’s platforms: data models, APIs, services, and the infrastructure that keeps them dependable.',
      'He cares about readable, well-tested code and architectures that a partner team can understand, inherit, and extend with confidence.',
    ],
    focus: ['Backend engineering', 'APIs & services', 'Data systems', 'Infrastructure'],
  },
  {
    id: 'joseph-john',
    name: 'Joseph John',
    role: 'Frontend Developer',
    department: 'Technology & Engineering',
    monogram: 'JJ',
    bio: [
      'Joseph turns system design into interfaces people can use: accessible, responsive, and fast on the devices they already own.',
      'He works closely with engineering and research so complex capability feels simple, clear, and trustworthy on first contact.',
    ],
    focus: ['Frontend engineering', 'Accessibility', 'Design systems', 'Performance'],
  },
]

export const orgChart = [
  { label: 'Business & Operations', members: teamMembers.filter((member) => member.department === 'Business & Operations') },
  { label: 'Technology & Engineering', members: teamMembers.filter((member) => member.department === 'Technology & Engineering') },
]
