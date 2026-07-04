import { classifyTask } from '@agents/orchestration/classify-task'
import { describe, expect, it } from 'vitest'

describe('classifyTask', () => {
  it('routes backend tasks to backend-developer', () => {
    const result = classifyTask('Implement finance CRUD API endpoints')
    expect(result.agent).toBe('backend-developer')
    expect(result.category).toBe('Engineering')
  })

  it('routes QA tasks to qa-engineer', () => {
    const result = classifyTask('Write BDD tests for finances module')
    expect(result.agent).toBe('qa-engineer')
    expect(result.category).toBe('Quality')
  })

  it('routes UX tasks to ux-ui-designer', () => {
    const result = classifyTask('Create Figma mockup for dashboard UI')
    expect(result.agent).toBe('ux-ui-designer')
    expect(result.category).toBe('Experience')
  })

  it('defaults to business-analyst-po for ambiguous tasks', () => {
    const result = classifyTask('Help me organize my work')
    expect(result.agent).toBe('business-analyst-po')
    expect(result.category).toBe('Planning')
  })
})
