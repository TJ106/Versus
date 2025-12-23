import { describe, it, expect } from 'vitest'
import { validateScore, isCheckoutPossible, MAX_SCORE, IMPOSSIBLE_SCORES } from './validation'
import { DEFAULT_501_CONFIG } from './types'

describe('validateScore', () => {
  const config = DEFAULT_501_CONFIG

  describe('basic validation', () => {
    it('rejects negative scores', () => {
      const result = validateScore(-1, 501, config)
      expect(result.isValid).toBe(false)
      expect(result.error).toContain('between 0 and')
    })

    it('rejects scores over 180', () => {
      const result = validateScore(181, 501, config)
      expect(result.isValid).toBe(false)
    })

    it('accepts valid scores', () => {
      const result = validateScore(100, 501, config)
      expect(result.isValid).toBe(true)
      expect(result.newScore).toBe(401)
    })

    it('accepts zero (missed all darts)', () => {
      const result = validateScore(0, 501, config)
      expect(result.isValid).toBe(true)
      expect(result.newScore).toBe(501)
    })
  })

  describe('impossible scores', () => {
    it.each([163, 166, 169, 172, 173, 175, 176, 178, 179])(
      'rejects impossible score %i',
      (score) => {
        const result = validateScore(score, 501, config)
        expect(result.isValid).toBe(false)
        expect(result.error).toContain('not achievable')
      }
    )
  })

  describe('bust detection', () => {
    it('detects bust when going below zero', () => {
      const result = validateScore(100, 50, config)
      expect(result.isValid).toBe(true)
      expect(result.isBust).toBe(true)
      expect(result.newScore).toBe(50) // Score resets
    })

    it('detects bust when left on 1', () => {
      const result = validateScore(60, 61, config)
      expect(result.isValid).toBe(true)
      expect(result.isBust).toBe(true)
      expect(result.newScore).toBe(61) // Score resets
    })
  })

  describe('checkout detection', () => {
    it('detects checkout when reaching exactly 0', () => {
      const result = validateScore(40, 40, config)
      expect(result.isValid).toBe(true)
      expect(result.isCheckout).toBe(true)
      expect(result.newScore).toBe(0)
    })
  })
})

describe('isCheckoutPossible', () => {
  it('returns false for scores below 2', () => {
    expect(isCheckoutPossible(1)).toBe(false)
    expect(isCheckoutPossible(0)).toBe(false)
  })

  it('returns false for scores above 170', () => {
    expect(isCheckoutPossible(171)).toBe(false)
    expect(isCheckoutPossible(180)).toBe(false)
  })

  it('returns true for common checkout scores', () => {
    expect(isCheckoutPossible(40)).toBe(true)
    expect(isCheckoutPossible(100)).toBe(true)
    expect(isCheckoutPossible(170)).toBe(true)
  })

  it('returns false for impossible checkouts', () => {
    expect(isCheckoutPossible(159)).toBe(false)
    expect(isCheckoutPossible(162)).toBe(false)
    expect(isCheckoutPossible(163)).toBe(false)
  })
})
