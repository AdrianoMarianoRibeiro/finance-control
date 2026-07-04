/** MCP tool: health_check — maps to CheckHealthUseCase via HTTP */
export const healthCheckTool = {
  name: 'health_check',
  description: 'Check API and database health',
  inputSchema: { type: 'object', properties: {} },
  async execute(baseUrl = 'http://localhost:3344') {
    const res = await fetch(`${baseUrl}/v1/health`)
    if (!res.ok) throw new Error(`health_check failed: ${res.status}`)
    return res.json()
  },
}
