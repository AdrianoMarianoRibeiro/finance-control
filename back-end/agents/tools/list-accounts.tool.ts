/** MCP tool: list_accounts — maps to ListAccountsUseCase via HTTP */
export const listAccountsTool = {
  name: 'list_accounts',
  description: 'List all active financial accounts',
  inputSchema: { type: 'object', properties: {} },
  async execute(baseUrl = 'http://localhost:3344') {
    const res = await fetch(`${baseUrl}/v1/accounts`)
    if (!res.ok) throw new Error(`list_accounts failed: ${res.status}`)
    return res.json()
  },
}
