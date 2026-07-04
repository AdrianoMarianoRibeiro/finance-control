import { runFinanceOrchestration } from '../orchestration/graph'
import { healthCheckTool } from '../tools/health-check.tool'
import { listAccountsTool } from '../tools/list-accounts.tool'
import { listFinancesTool } from '../tools/list-finances.tool'
import { submitTaskTool } from '../tools/submit-task.tool'

/** MCP tool registry — aligned with contracts/tools/tools.contract.yaml */
export const mcpTools = {
  list_accounts: listAccountsTool,
  health_check: healthCheckTool,
  list_finances: listFinancesTool,
  submit_task: submitTaskTool,
  route_intent: {
    name: 'route_intent',
    description: 'Route intent via LangGraph orchestrator',
    inputSchema: {
      type: 'object',
      required: ['intent'],
      properties: {
        intent: {
          type: 'string',
          enum: [
            'list_accounts',
            'health_check',
            'submit_task',
            'list_finances',
            'create_finance',
            'get_finance',
            'update_finance',
            'delete_finance',
            'mark_finance_paid',
            'mark_finance_unpaid',
          ],
        },
        taskDescription: { type: 'string' },
      },
    },
    execute: async (input: {
      intent:
        | 'list_accounts'
        | 'health_check'
        | 'submit_task'
        | 'list_finances'
        | 'create_finance'
        | 'get_finance'
        | 'update_finance'
        | 'delete_finance'
        | 'mark_finance_paid'
        | 'mark_finance_unpaid'
      taskDescription?: string
    }) =>
      runFinanceOrchestration(input.intent, {
        taskDescription: input.taskDescription,
      }),
  },
} as const

export type McpToolName = keyof typeof mcpTools
