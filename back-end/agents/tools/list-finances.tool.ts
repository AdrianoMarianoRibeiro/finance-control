/** MCP tool: list_finances — maps to ListFinancesUseCase via HTTP */
export const listFinancesTool = {
  name: 'list_finances',
  description: 'List all active finance entries',
  inputSchema: { type: 'object', properties: {} },
  async execute(baseUrl = 'http://localhost:3344') {
    const res = await fetch(`${baseUrl}/v1/finances`)
    if (!res.ok) throw new Error(`list_finances failed: ${res.status}`)
    return res.json()
  },
}
