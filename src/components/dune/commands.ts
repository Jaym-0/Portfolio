import { profile } from '../../data/profile'
import type { DuneCommandName, PortfolioPageId } from '../../types'

export interface NavigationRequest { id: PortfolioPageId; label: string }
export interface CommandResult { output?: string[]; clear?: boolean; navigateTo?: NavigationRequest }
type CommandAction = (argument: string, currentPage: PortfolioPageId) => CommandResult

export const sectionDirectories: Array<{ name: string; id: PortfolioPageId; label: string }> = [
  { name: 'home', id: 'home', label: 'Home' },
  { name: 'about', id: 'about', label: 'About' },
  { name: 'projects', id: 'projects', label: 'Projects' },
  { name: 'skills', id: 'skills', label: 'Skills' },
  { name: 'languages', id: 'languages', label: 'Languages' },
  { name: 'education', id: 'education', label: 'Education' },
  { name: 'dsa', id: 'dsa', label: 'Problem Solving' },
  { name: 'exploring', id: 'exploring', label: 'Currently Exploring' },
  { name: 'contact', id: 'contact', label: 'Contact' },
]

const getDirectory = (argument: string) => {
  const name = argument.trim().replace(/^['"]|['"]$/g, '').replace(/\/$/, '').toLowerCase()
  return sectionDirectories.find((directory) => directory.name === name)
}

const changeDirectory: CommandAction = (argument, currentPage) => {
  const target = argument.trim()
  if (!target) return { output: ["Usage: cd <folder>", "Use 'ls' to see available folders."] }

  if (target === '..' || target === '../') {
    if (currentPage === 'home') return { output: ["Already at the portfolio root. Use 'ls' to list sections."] }
    return {
      navigateTo: { id: 'home', label: 'Home' },
      output: ['Returning to the portfolio root.', 'Press Enter to go back to Home.'],
    }
  }

  const directory = getDirectory(target)
  if (!directory) return { output: [`Folder not found: ${target}`, "Use 'ls' to see available folders."] }
  if (directory.id === currentPage) return { output: [`Already in /${directory.name}/.`] }

  return {
    navigateTo: { id: directory.id, label: directory.label },
    output: [`Selected /${directory.name}/.`, `Press Enter to open ${directory.label}. Type another command to cancel.`],
  }
}

const openConfigured = (label: string, url: string): CommandAction => () => {
  if (!url.trim()) return { output: [`${label} isn't configured yet.`, 'Add its URL in src/data/profile.ts.'] }
  window.open(url, '_blank', 'noopener,noreferrer')
  return { output: [`Opening ${label}.`] }
}

const help: CommandAction = () => ({
  output: [
    'Available Commands:',
    'ls          List section folders',
    'cd <folder> Select a section; press Enter to open it',
    'cd ..       Return to the portfolio root',
    'github      Open GitHub',
    'linkedin    Open LinkedIn',
    'resume      Access résumé',
    'clear       Clear terminal output',
    'help        Show available commands',
  ],
})

export const commandRegistry: Record<DuneCommandName, CommandAction> = {
  ls: () => ({ output: [sectionDirectories.map(({ name }) => `${name}/`).join('    ')] }),
  cd: changeDirectory,
  'cd..': (_argument, currentPage) => changeDirectory('..', currentPage),
  github: openConfigured('GitHub', profile.github),
  linkedin: openConfigured('LinkedIn', profile.linkedin),
  resume: openConfigured('résumé', profile.resume),
  help,
  clear: () => ({ clear: true }),
}

export const commandNames = Object.keys(commandRegistry) as DuneCommandName[]
