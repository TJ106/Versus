/**
 * Core types shared across all game modes
 */

export interface Player {
  id: string
  name: string
  displayName?: string
}

export interface GamePlayer extends Player {
  score: number
  isActive: boolean
  stats: PlayerStats
}

export interface PlayerStats {
  dartsThrown: number
  average: number
  highScore: number
  checkoutAttempts: number
  checkoutSuccesses: number
}

export interface Turn {
  playerId: string
  score: number
  dartsUsed: number
  timestamp: number
  isBust: boolean
}

export type GameStatus = 'setup' | 'in_progress' | 'completed' | 'abandoned'

export interface BaseGameState {
  id: string
  status: GameStatus
  players: GamePlayer[]
  currentPlayerIndex: number
  turns: Turn[]
  startedAt: number
  completedAt?: number
  winnerId?: string
}

/**
 * Result of validating a score entry
 */
export interface ScoreValidation {
  isValid: boolean
  isBust: boolean
  isCheckout: boolean
  error?: string
  newScore?: number
}
