import type { BaseGameState, GamePlayer } from '../types'

export interface Game501Config {
  startingScore: 301 | 501 | 701
  doubleIn: boolean
  doubleOut: boolean
  legsToWin: number
  setsToWin: number
}

export interface Game501Player extends GamePlayer {
  legsWon: number
  setsWon: number
  hasDoubledIn: boolean
}

export interface Game501State extends BaseGameState {
  config: Game501Config
  players: Game501Player[]
  currentLeg: number
  currentSet: number
}

export const DEFAULT_501_CONFIG: Game501Config = {
  startingScore: 501,
  doubleIn: false,
  doubleOut: true,
  legsToWin: 1,
  setsToWin: 1,
}
