import { describe, expect, it } from 'vitest'

// Test d'exemple : il vérifie que Vitest tourne bien, en local comme dans la CI.
// Tu pourras le supprimer dès que les premiers vrais tests de la 0.1 existent.
describe('outillage', () => {
  it('lance les tests', () => {
    expect(1 + 1).toBe(2)
  })
})
