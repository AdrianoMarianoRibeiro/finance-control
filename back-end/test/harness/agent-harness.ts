#!/usr/bin/env tsx
/**
 * Agent Harness — gate before merge.
 * Validates contracts, agent cards, architecture docs, lint, and tests.
 * Usage: pnpm harness
 */
import { execSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const requiredContracts = [
  'contracts/security/security.contract.yaml',
  'contracts/tools/tools.contract.yaml',
  'contracts/agents/accounts.agent_spec.yaml',
  'contracts/agents/health.agent_spec.yaml',
  'contracts/agents/orchestrator.agent_spec.yaml',
  'contracts/agents/finances.agent_spec.yaml',
  'contracts/agents/business-analyst-po.agent_spec.yaml',
  'contracts/agents/software-architect.agent_spec.yaml',
  'contracts/agents/ux-ui-designer.agent_spec.yaml',
  'contracts/agents/backend-developer.agent_spec.yaml',
  'contracts/agents/frontend-developer.agent_spec.yaml',
  'contracts/agents/qa-engineer.agent_spec.yaml',
  'contracts/agents/code-reviewer.agent_spec.yaml',
]

const requiredCards = [
  'agents/cards/finance-accounts.card.json',
  'agents/cards/finance-health.card.json',
  'agents/cards/finance-orchestrator.card.json',
  'agents/cards/business-analyst-po.card.json',
  'agents/cards/software-architect.card.json',
  'agents/cards/ux-ui-designer.card.json',
  'agents/cards/backend-developer.card.json',
  'agents/cards/frontend-developer.card.json',
  'agents/cards/qa-engineer.card.json',
  'agents/cards/code-reviewer.card.json',
]

const requiredAgentsDocs = [
  'src/http/AGENTS.md',
  'src/use-cases/AGENTS.md',
  'src/database/AGENTS.md',
  'src/common/AGENTS.md',
]

function validateFiles(label: string, files: string[]) {
  for (const file of files) {
    if (!existsSync(file)) throw new Error(`Missing ${label}: ${file}`)
    readFileSync(file, 'utf8')
  }
  console.log(`✓ ${label} (${files.length})`)
}

function validateCleanArchitectureLayers() {
  const layers = ['src/http', 'src/use-cases', 'src/database', 'src/common']
  for (const layer of layers) {
    if (!existsSync(layer)) {
      throw new Error(`Missing Clean Architecture layer: ${layer}`)
    }
  }
  if (existsSync('src/modules')) {
    throw new Error(
      'Legacy src/modules/ must be removed — use horizontal layers',
    )
  }
  if (existsSync('src/platform')) {
    throw new Error(
      'Legacy src/platform/ must be removed — use common/ + database/',
    )
  }
  console.log('✓ Clean Architecture layers')
}

function validateAgentSpecsReferenceCards() {
  const cards = readdirSync('agents/cards').filter((f) =>
    f.endsWith('.card.json'),
  )
  if (cards.length < 10) {
    throw new Error('Expected at least 10 agent cards')
  }
  console.log(`✓ agent cards (${cards.length})`)
}

function validateOrchestrationFiles() {
  const files = [
    'agents/orchestration/graph.ts',
    'agents/orchestration/state.ts',
    'agents/orchestration/classify-task.ts',
  ]
  validateFiles('orchestration', files)
}

const steps = [
  { name: 'biome check', cmd: './node_modules/.bin/biome check .' },
  { name: 'unit tests', cmd: './node_modules/.bin/vitest run' },
]

console.log('=== Agent Harness ===')
validateCleanArchitectureLayers()
validateFiles('contracts', requiredContracts)
validateFiles('agent cards', requiredCards)
validateFiles('layer AGENTS.md', requiredAgentsDocs)
validateOrchestrationFiles()
validateAgentSpecsReferenceCards()

for (const step of steps) {
  console.log(`→ ${step.name}`)
  execSync(step.cmd, { stdio: 'inherit' })
}

console.log('=== Harness PASS ===')
