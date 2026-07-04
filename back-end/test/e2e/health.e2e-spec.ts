import { createE2eApp } from '../helpers/e2e-app.helper'

describe('Health E2E', () => {
  let app: Awaited<ReturnType<typeof createE2eApp>>

  beforeAll(async () => {
    app = await createE2eApp()
  })

  afterAll(async () => {
    await app.close()
  })

  it('GET /v1/health returns 200', async () => {
    const res = await app.inject({ method: 'GET', url: '/v1/health' })
    expect(res.statusCode).toBe(200)
  })
})
