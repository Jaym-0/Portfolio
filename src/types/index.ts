export interface Profile {
  name: string
  role: string
  secondaryRole: string
  introduction: string
  location: string
  email: string
  github: string
  linkedin: string
  resume: string
  leetcode: string
  school: string
  degree: string
  university: string
  year: string
  educationDates: string
  humanLanguages: Array<{ name: string; proficiency: string }>
  milestones: Array<{ label: string; value: string }>
}

export interface Project {
  name: string
  tagline: string
  description: string
  problem: string
  features: string[]
  technologies: string[]
  repository: string
  demo: string
  visual: 'memory' | 'snap' | 'kirana'
}

export interface SkillGroup {
  title: string
  skills: string[]
}

export interface NavItem {
  label: string
  id: string
}

export type PortfolioPageId = 'home' | 'about' | 'projects' | 'skills' | 'languages' | 'education' | 'dsa' | 'exploring' | 'contact'

export type DuneCommandName =
  | 'ls' | 'dir' | 'cd' | 'cd..' | 'github' | 'linkedin' | 'resume' | 'help' | 'clear'
