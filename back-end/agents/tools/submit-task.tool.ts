/** MCP tool: submit_task — classify and route via LangGraph */
export const submitTaskTool = {
  name: 'submit_task',
  description: 'Submit a task description for agent classification and routing',
  inputSchema: {
    type: 'object',
    required: ['description'],
    properties: {
      description: { type: 'string', minLength: 1, maxLength: 2000 },
    },
  },
  async execute(
    input: { description: string },
    baseUrl = 'http://localhost:3344',
  ) {
    const res = await fetch(`${baseUrl}/v1/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    })
    if (!res.ok) throw new Error(`submit_task failed: ${res.status}`)
    return res.json()
  },
}
