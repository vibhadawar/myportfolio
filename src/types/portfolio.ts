export type SkillCategory =
  | 'All'
  | 'Languages'
  | 'AI & ML'
  | 'Frameworks & Web'
  | 'Tools & CS Core'

export type ProjectCategory = 'All' | 'AI & Vision' | 'Full-Stack' | 'Web3'

export interface SocialLink {
  label: string
  href: string
  handle: string
  platform: 'github' | 'linkedin' | 'leetcode' | 'codeforces' | 'codechef'
}

export interface SkillItem {
  name: string
  category: Exclude<SkillCategory, 'All'>
  tier: 'Core' | 'AI / Systems' | 'Production'
  context: string
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface ArchitectureNode {
  layer: string
  component: string
  detail: string
}

export interface ProjectItem {
  slug: string
  title: string
  tagline: string
  category: Exclude<ProjectCategory, 'All'>
  featured: boolean
  timeline: string
  role: string
  impactMetric: string
  summary: string
  problem: string
  solution: string
  highlights: string[]
  architecture: ArchitectureNode[]
  decisions: {
    title: string
    rationale: string
  }[]
  metrics: ProjectMetric[]
  stack: string[]
  githubUrl: string
  liveUrl?: string
  accent: 'violet' | 'blue' | 'cyan'
  visualType: 'geonova' | 'intellisolve' | 'collabverse'
}

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  location: string
  period: string
  type: 'Leadership' | 'Campus' | 'Community'
  summary: string
  achievements: string[]
  stack: string[]
}

export interface AchievementItem {
  title: string
  issuer: string
  year: string
  metric: string
  description: string
}

export interface ProfileData {
  name: string
  initials: string
  title: string
  degree: string
  university: string
  cgpa: string
  graduationYear: string
  studyPeriod: string
  location: string
  timezone: string
  availability: string
  email: string
  phone: string
  heroHeadline: string
  heroSubheadline: string
  aboutLead: string
  aboutBody: string
  coursework: string[]
  dsaStats: {
    totalSolved: number
    leetcodeRating: string
    codechefRating: string
    codeforcesRank: string
    platforms: { name: string; stat: string; detail: string; fillPct: number }[]
  }
  currentlyExploring: {
    topic: string
    detail: string
  }[]
  socials: SocialLink[]
}
