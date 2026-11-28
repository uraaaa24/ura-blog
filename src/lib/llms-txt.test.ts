import { describe, expect, it } from 'vitest'

import { BASE_URL } from './envs'
import { generateLLMSTxt } from './llms-txt'

describe('generateLLMSTxt', () => {
  it('links the API docs and OpenAPI description', () => {
    const text = generateLLMSTxt([])
    expect(text).toContain(`- API docs: ${BASE_URL}/docs/api.md`)
    expect(text).toContain(`- OpenAPI: ${BASE_URL}/openapi.json`)
  })
})
