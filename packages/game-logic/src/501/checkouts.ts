/**
 * Checkout suggestions for 501
 *
 * These are common/optimal checkout paths.
 * Format: Score -> [dart1, dart2, dart3] where each dart is a string like "T20", "D16", "S20"
 */

export type DartNotation = string // e.g., "T20", "D16", "S20", "25", "50" (bull)

export interface CheckoutPath {
  darts: DartNotation[]
  description: string
}

/**
 * Common checkout paths for scores 2-170
 * This is a subset - full implementation would have all possible checkouts
 */
export const CHECKOUT_PATHS: Record<number, CheckoutPath> = {
  // Single dart finishes
  2: { darts: ['D1'], description: 'Double 1' },
  4: { darts: ['D2'], description: 'Double 2' },
  6: { darts: ['D3'], description: 'Double 3' },
  8: { darts: ['D4'], description: 'Double 4' },
  10: { darts: ['D5'], description: 'Double 5' },
  12: { darts: ['D6'], description: 'Double 6' },
  14: { darts: ['D7'], description: 'Double 7' },
  16: { darts: ['D8'], description: 'Double 8' },
  18: { darts: ['D9'], description: 'Double 9' },
  20: { darts: ['D10'], description: 'Double 10' },
  22: { darts: ['D11'], description: 'Double 11' },
  24: { darts: ['D12'], description: 'Double 12' },
  26: { darts: ['D13'], description: 'Double 13' },
  28: { darts: ['D14'], description: 'Double 14' },
  30: { darts: ['D15'], description: 'Double 15' },
  32: { darts: ['D16'], description: 'Double 16' },
  34: { darts: ['D17'], description: 'Double 17' },
  36: { darts: ['D18'], description: 'Double 18' },
  38: { darts: ['D19'], description: 'Double 19' },
  40: { darts: ['D20'], description: 'Double 20' },
  50: { darts: ['BULL'], description: 'Bullseye' },

  // Two dart finishes (common ones)
  41: { darts: ['S9', 'D16'], description: '9, Double 16' },
  45: { darts: ['S13', 'D16'], description: '13, Double 16' },
  51: { darts: ['S19', 'D16'], description: '19, Double 16' },
  54: { darts: ['S14', 'D20'], description: '14, Double 20' },
  56: { darts: ['S16', 'D20'], description: '16, Double 20' },
  57: { darts: ['S17', 'D20'], description: '17, Double 20' },
  58: { darts: ['S18', 'D20'], description: '18, Double 20' },
  60: { darts: ['S20', 'D20'], description: '20, Double 20' },
  61: { darts: ['T15', 'D8'], description: 'Triple 15, Double 8' },
  64: { darts: ['T16', 'D8'], description: 'Triple 16, Double 8' },
  67: { darts: ['T17', 'D8'], description: 'Triple 17, Double 8' },
  70: { darts: ['T18', 'D8'], description: 'Triple 18, Double 8' },
  76: { darts: ['T20', 'D8'], description: 'Triple 20, Double 8' },
  80: { darts: ['T20', 'D10'], description: 'Triple 20, Double 10' },

  // Three dart finishes (common high finishes)
  100: { darts: ['T20', 'D20'], description: 'Triple 20, Double 20' },
  101: { darts: ['T17', 'BULL'], description: 'Triple 17, Bull' },
  104: { darts: ['T18', 'BULL'], description: 'Triple 18, Bull' },
  107: { darts: ['T19', 'BULL'], description: 'Triple 19, Bull' },
  110: { darts: ['T20', 'BULL'], description: 'Triple 20, Bull' },
  120: { darts: ['T20', 'S20', 'D20'], description: 'Triple 20, 20, Double 20' },
  121: { darts: ['T17', 'T10', 'D20'], description: 'Triple 17, Triple 10, Double 20' },
  127: { darts: ['T20', 'T17', 'D8'], description: 'Triple 20, Triple 17, Double 8' },
  130: { darts: ['T20', 'T20', 'D5'], description: 'Triple 20, Triple 20, Double 5' },
  131: { darts: ['T20', 'T13', 'D16'], description: 'Triple 20, Triple 13, Double 16' },
  132: { darts: ['T20', 'T16', 'D12'], description: 'Triple 20, Triple 16, Double 12' },
  135: { darts: ['T20', 'T15', 'D15'], description: 'Triple 20, Triple 15, Double 15' },
  136: { darts: ['T20', 'T20', 'D8'], description: 'Triple 20, Triple 20, Double 8' },
  137: { darts: ['T19', 'T16', 'D16'], description: 'Triple 19, Triple 16, Double 16' },
  138: { darts: ['T20', 'T14', 'D18'], description: 'Triple 20, Triple 14, Double 18' },
  140: { darts: ['T20', 'T20', 'D10'], description: 'Triple 20, Triple 20, Double 10' },
  141: { darts: ['T20', 'T19', 'D12'], description: 'Triple 20, Triple 19, Double 12' },
  143: { darts: ['T20', 'T17', 'D16'], description: 'Triple 20, Triple 17, Double 16' },
  144: { darts: ['T20', 'T20', 'D12'], description: 'Triple 20, Triple 20, Double 12' },
  145: { darts: ['T20', 'T15', 'D20'], description: 'Triple 20, Triple 15, Double 20' },
  146: { darts: ['T20', 'T18', 'D16'], description: 'Triple 20, Triple 18, Double 16' },
  148: { darts: ['T20', 'T20', 'D14'], description: 'Triple 20, Triple 20, Double 14' },
  150: { darts: ['T20', 'T18', 'D18'], description: 'Triple 20, Triple 18, Double 18' },
  151: { darts: ['T20', 'T17', 'D20'], description: 'Triple 20, Triple 17, Double 20' },
  152: { darts: ['T20', 'T20', 'D16'], description: 'Triple 20, Triple 20, Double 16' },
  153: { darts: ['T20', 'T19', 'D18'], description: 'Triple 20, Triple 19, Double 18' },
  154: { darts: ['T20', 'T18', 'D20'], description: 'Triple 20, Triple 18, Double 20' },
  155: { darts: ['T20', 'T19', 'D19'], description: 'Triple 20, Triple 19, Double 19' },
  156: { darts: ['T20', 'T20', 'D18'], description: 'Triple 20, Triple 20, Double 18' },
  157: { darts: ['T20', 'T19', 'D20'], description: 'Triple 20, Triple 19, Double 20' },
  158: { darts: ['T20', 'T20', 'D19'], description: 'Triple 20, Triple 20, Double 19' },
  160: { darts: ['T20', 'T20', 'D20'], description: 'Triple 20, Triple 20, Double 20' },
  161: { darts: ['T20', 'T17', 'BULL'], description: 'Triple 20, Triple 17, Bull' },
  164: { darts: ['T20', 'T18', 'BULL'], description: 'Triple 20, Triple 18, Bull' },
  167: { darts: ['T20', 'T19', 'BULL'], description: 'Triple 20, Triple 19, Bull' },
  170: { darts: ['T20', 'T20', 'BULL'], description: 'Triple 20, Triple 20, Bull' },
}

/**
 * Get checkout suggestion for a score
 */
export function getCheckoutSuggestion(score: number): CheckoutPath | null {
  return CHECKOUT_PATHS[score] ?? null
}
