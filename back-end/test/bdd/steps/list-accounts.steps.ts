import { strict as assert } from 'node:assert'
import { AfterAll, BeforeAll, Then, When } from '@cucumber/cucumber'
import { createE2eApp } from 'test/helpers/e2e-app.helper'

let app: Awaited<ReturnType<typeof createE2eApp>>
let lastStatus = 0
let lastBody: Record<string, unknown> = {}

BeforeAll(async () => {
  app = await createE2eApp()
})

AfterAll(async () => {
  await app.close()
})

When('I request GET {string}', async (path: string) => {
  const res = await app.inject({ method: 'GET', url: path })
  lastStatus = res.statusCode
  lastBody = res.json() as Record<string, unknown>
})

Then('the response status should be {int}', (status: number) => {
  assert.equal(lastStatus, status)
})

Then('the response body should contain key {string}', (key: string) => {
  assert.ok(key in lastBody)
})
