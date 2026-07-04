/**
 * BDD: implements scenarios from test/bdd/features/list-accounts.feature
 */
describe('BDD: List financial accounts', () => {
  let app: Awaited<
    ReturnType<typeof import('../helpers/e2e-app.helper').createE2eApp>
  >

  beforeAll(async () => {
    const { createE2eApp } = await import('../helpers/e2e-app.helper')
    app = await createE2eApp()
  })

  afterAll(async () => {
    await app.close()
  })

  it('Scenario: list accounts returns items array', async () => {
    const res = await app.inject({ method: 'GET', url: '/v1/accounts' })
    expect(res.statusCode).toBe(200)
    const body = res.json() as { items: unknown[] }
    expect(Array.isArray(body.items)).toBe(true)
  })
})
