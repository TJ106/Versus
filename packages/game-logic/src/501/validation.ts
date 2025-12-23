import type { ScoreValidation } from '../types'
import type { Game501Config } from './types'

/**
 * Maximum possible score with 3 darts (T20 + T20 + T20)
 */
export const MAX_SCORE = 180

/**
 * Impossible scores that cannot be achieved with 3 darts
 * 163, 166, 169, 172, 173, 175, 176, 178, 179 are impossible
 */
export const IMPOSSIBLE_SCORES = new Set([163, 166, 169, 172, 173, 175, 176, 178, 179])

/**
 * Validates a score entry for 501
 */
export function validateScore(
  score: number,
  currentScore: number,
  config: Game501Config
): ScoreValidation {
  // Basic validation
  if (score < 0 || score > MAX_SCORE) {
    return {
      isValid: false,
      isBust: false,
      isCheckout: false,
      error: `Score must be between 0 and ${MAX_SCORE}`,
    }
  }

  // Check for impossible scores
  if (IMPOSSIBLE_SCORES.has(score)) {
    return {
      isValid: false,
      isBust: false,
      isCheckout: false,
      error: `${score} is not achievable with 3 darts`,
    }
  }

  const newScore = currentScore - score

  // Bust: went below 0
  if (newScore < 0) {
    return {
      isValid: true,
      isBust: true,
      isCheckout: false,
      newScore: currentScore, // Score resets
    }
  }

  // Bust: left on 1 (can't finish - lowest double is 2)
  if (newScore === 1) {
    return {
      isValid: true,
      isBust: true,
      isCheckout: false,
      newScore: currentScore,
    }
  }

  // Checkout: exactly 0
  if (newScore === 0) {
    // Double-out validation would go here
    // For now, we trust the score entry
    return {
      isValid: true,
      isBust: false,
      isCheckout: true,
      newScore: 0,
    }
  }

  // Normal score
  return {
    isValid: true,
    isBust: false,
    isCheckout: false,
    newScore,
  }
}

/**
 * Check if a checkout is possible from the current score
 */
export function isCheckoutPossible(score: number): boolean {
  // Can checkout from 2-170 (with some exceptions)
  // 159, 162, 163, 165, 166, 168, 169 are impossible checkouts
  if (score < 2 || score > 170) return false

  const impossibleCheckouts = new Set([159, 162, 163, 165, 166, 168, 169])
  return !impossibleCheckouts.has(score)
}
