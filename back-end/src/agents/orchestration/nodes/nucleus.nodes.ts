import type { FinanceGraphState } from '../state'

function createNucleusNode(
  agentId: string,
  category: string,
  skills: string[],
) {
  return (_state: FinanceGraphState): Partial<FinanceGraphState> => ({
    node: agentId,
    result: {
      action: 'process_task',
      status: 'delegated',
      agent: agentId.replace(/_/g, '-'),
      category,
      skills,
    },
  })
}

export const businessAnalystPoNode = createNucleusNode(
  'business_analyst_po',
  'Planning',
  ['requirements', 'user_stories', 'backlog'],
)

export const softwareArchitectNode = createNucleusNode(
  'software_architect',
  'Planning',
  ['architecture', 'system_design', 'adr'],
)

export const uxUiDesignerNode = createNucleusNode(
  'ux_ui_designer',
  'Experience',
  ['ui_design', 'ux_research', 'prototyping'],
)

export const backendDeveloperNode = createNucleusNode(
  'backend_developer',
  'Engineering',
  ['api', 'database', 'finances_crud'],
)

export const frontendDeveloperNode = createNucleusNode(
  'frontend_developer',
  'Engineering',
  ['ui_implementation', 'components', 'styling'],
)

export const qaEngineerNode = createNucleusNode('qa_engineer', 'Quality', [
  'testing',
  'bdd',
  'regression',
])

export const codeReviewerNode = createNucleusNode('code_reviewer', 'Quality', [
  'code_review',
  'refactoring',
  'quality_gates',
])
