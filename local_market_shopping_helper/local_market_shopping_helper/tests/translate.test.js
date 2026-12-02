import test from 'node:test'
import assert from 'node:assert/strict'
import { translateItems, TranslationError } from '../server/translate.js'

test('translation returns ordered original text and Khmer results', async (t) => {
  const originalFetch = globalThis.fetch
  t.after(() => { globalThis.fetch = originalFetch })
  globalThis.fetch = async (_url, options) => {
    assert.match(options.headers.Authorization, /^Bearer test-key$/)
    const request = JSON.parse(options.body)
    assert.equal(request.messages[1].content, JSON.stringify({ items: ['Mangoes', 'Basil'] }))
    return new Response(JSON.stringify({
      choices: [{ message: { content: JSON.stringify({ results: [
        { original: 'Mangoes', translation: 'ស្វាយ' },
        { original: 'Basil', translation: '', clarificationNote: 'Thai basil or holy basil?' },
      ] }) } }],
    }), { status: 200 })
  }

  assert.deepEqual(await translateItems(['Mangoes', 'Basil'], { OPENAI_API_KEY: 'test-key' }), [
    { original: 'Mangoes', translation: 'ស្វាយ' },
    { original: 'Basil', translation: '', clarificationNote: 'Thai basil or holy basil?' },
  ])
})

test('translation fails clearly when the server key is missing', async () => {
  await assert.rejects(
    translateItems(['Mangoes'], {}),
    (error) => error instanceof TranslationError && error.status === 503,
  )
})

test('translation rejects mismatched provider results', async (t) => {
  const originalFetch = globalThis.fetch
  t.after(() => { globalThis.fetch = originalFetch })
  globalThis.fetch = async () => new Response(JSON.stringify({
    choices: [{ message: { content: JSON.stringify({ results: [{ original: 'Something else', translation: 'ខុស' }] }) } }],
  }), { status: 200 })

  await assert.rejects(
    translateItems(['Mangoes'], { OPENAI_API_KEY: 'test-key' }),
    /did not match the shopping list/,
  )
})
