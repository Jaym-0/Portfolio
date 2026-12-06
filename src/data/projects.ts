import type { Project } from '../types'

// Project links and details live here so they are easy to keep current.
// To use your own screenshot: put it in public/images/ and set image: '/images/your-file.png'
export const projects: Project[] = [
{
name: 'CodeMemory AI',
tagline: 'Your software remembers everything.',
description: 'An intelligent memory layer for software repositories that makes a codebase easier to understand over time.',
problem: 'Important context gets scattered across source files, commit history, documentation, and developer conversations.',
features: ['GitHub repository ingestion', 'Commit history exploration', 'Dependency graph', 'README generation', 'Repository chat and commit explanations', 'Development timeline'],
technologies: ['React / Next.js', 'Node.js', 'MongoDB', 'Redis', 'Qdrant', 'RAG', 'AI models'],
repository: '',
demo: '',
image: 'https://picsum.photos/seed/codememory/1000/680',
},
{
name: 'RAG AI Teaching Assistant',
tagline: 'Learn smarter with AI-powered explanations.',
description: 'A Retrieval-Augmented Generation (RAG) based AI teaching assistant that uses Ollama locally to provide contextual answers, explain concepts, and help students learn from their study materials.',
problem: 'Students often struggle to understand complex topics and find relevant answers across lengthy academic materials.',
features: [
'Document-based question answering',
'Retrieval-Augmented Generation (RAG)',
'Context-aware AI explanations',
'Local LLM inference using Ollama',
'Study material retrieval',
'AI-powered learning assistance',
],
technologies: ['Python', 'RAG', 'Ollama', 'LLMs', 'Vector Database', 'NLP'],
repository: '',
demo: '',
image: 'https://picsum.photos/seed/rag-teaching-assistant/1000/680',
},
{
name: 'SnapWritoo',
tagline: 'A home for stories, images, and little moments.',
description: 'A creative portfolio and personal publishing platform for poetry, photography, and cricket-related writing.',
problem: 'Personal work across different creative formats deserves one considered place to live and be explored.',
features: ['Poetry publishing', 'Photography gallery', 'Cricket-related content', 'Interactive visual sections', 'Smooth scrolling and GSAP motion'],
technologies: ['Next.js', 'Tailwind CSS', 'GSAP', 'Smooth scrolling'],
repository: '',
demo: '',
image: 'https://picsum.photos/seed/snapwritoo/1000/680',
},
{
name: 'Kirana Inventory',
tagline: 'Stock keeping that works with the shop.',
description: 'An offline-first inventory and stock management concept for small retail stores.',
problem: 'Traditional kirana stores often keep track of stock manually, relying on notebooks or memory.',
features: ['Quick stock entry', 'Simple sales recording', 'Automatic stock updates', 'Low-stock notifications and reorder suggestions', 'Offline-first storage with sync when connectivity returns'],
technologies: ['React', 'Node.js', 'MongoDB', 'Offline database technologies'],
repository: '',
demo: '',
image: 'https://picsum.photos/seed/kirana/1000/680',
},
]
