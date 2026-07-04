import type { AgentNucleus } from './state'

type ClassificationRule = {
  agent: AgentNucleus
  category: 'Planning' | 'Experience' | 'Engineering' | 'Quality'
  keywords: RegExp
}

const CLASSIFICATION_RULES: ClassificationRule[] = [
  {
    agent: 'code-reviewer',
    category: 'Quality',
    keywords:
      /\b(review|refactor|pull request|pr review|code quality|lint|static analysis)\b/i,
  },
  {
    agent: 'qa-engineer',
    category: 'Quality',
    keywords:
      /\b(test|qa|quality assurance|bug|e2e|bdd|cypress|vitest|regression)\b/i,
  },
  {
    agent: 'ux-ui-designer',
    category: 'Experience',
    keywords:
      /\b(ui|ux|design|mockup|wireframe|figma|prototype|accessibility|layout)\b/i,
  },
  {
    agent: 'frontend-developer',
    category: 'Engineering',
    keywords:
      /\b(frontend|react|vue|angular|css|component|html|tailwind|next\.js)\b/i,
  },
  {
    agent: 'software-architect',
    category: 'Planning',
    keywords:
      /\b(architect|architecture|system design|schema|microservice|adr|diagram)\b/i,
  },
  {
    agent: 'business-analyst-po',
    category: 'Planning',
    keywords:
      /\b(requirement|user story|backlog|sprint|planning|product owner|acceptance criteria|epic)\b/i,
  },
  {
    agent: 'backend-developer',
    category: 'Engineering',
    keywords:
      /\b(backend|api|endpoint|server|database|crud|nest|drizzle|migration|finance)\b/i,
  },
]

export type TaskClassification = {
  agent: AgentNucleus
  category: ClassificationRule['category']
}

export function classifyTask(description: string): TaskClassification {
  for (const rule of CLASSIFICATION_RULES) {
    if (rule.keywords.test(description)) {
      return { agent: rule.agent, category: rule.category }
    }
  }

  return { agent: 'business-analyst-po', category: 'Planning' }
}

export function agentToNodeId(agent: AgentNucleus): string {
  return agent.replace(/-/g, '_')
}
