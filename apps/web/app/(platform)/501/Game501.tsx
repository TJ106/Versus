'use client'

import { useState, useCallback } from 'react'
import { GameSetup } from './GameSetup'
import { GamePlay } from './GamePlay'

export interface Player {
  id: string
  name: string
  score: number
  throws: number[]
  isActive: boolean
}

export interface GameConfig {
  startingScore: 301 | 501 | 701
  doubleOut: boolean
  legsToWin: number
}

export interface GameState {
  players: Player[]
  currentPlayerIndex: number
  currentLeg: number
  legsWon: number[]
  status: 'setup' | 'playing' | 'finished'
  config: GameConfig
}

const DEFAULT_CONFIG: GameConfig = {
  startingScore: 501,
  doubleOut: true,
  legsToWin: 1,
}

export function Game501() {
  const [gameState, setGameState] = useState<GameState>({
    players: [],
    currentPlayerIndex: 0,
    currentLeg: 1,
    legsWon: [],
    status: 'setup',
    config: DEFAULT_CONFIG,
  })

  const handleStartGame = useCallback((playerNames: string[], config: GameConfig) => {
    const players: Player[] = playerNames.map((name, index) => ({
      id: `player-${index}`,
      name,
      score: config.startingScore,
      throws: [],
      isActive: index === 0,
    }))

    setGameState({
      players,
      currentPlayerIndex: 0,
      currentLeg: 1,
      legsWon: players.map(() => 0),
      status: 'playing',
      config,
    })
  }, [])

  const handleScoreSubmit = useCallback((score: number) => {
    setGameState((prev) => {
      const { players, currentPlayerIndex, config } = prev
      const currentPlayer = players[currentPlayerIndex]
      const newScore = currentPlayer.score - score

      // Check for bust
      const isBust = newScore < 0 || newScore === 1

      // Check for checkout
      const isCheckout = newScore === 0

      // Update player score
      const updatedPlayers = players.map((player, index) => {
        if (index === currentPlayerIndex) {
          return {
            ...player,
            score: isBust ? player.score : newScore,
            throws: [...player.throws, isBust ? 0 : score],
            isActive: false,
          }
        }
        return player
      })

      // Handle checkout
      if (isCheckout) {
        const newLegsWon = [...prev.legsWon]
        newLegsWon[currentPlayerIndex]++

        // Check if game is won
        if (newLegsWon[currentPlayerIndex] >= config.legsToWin) {
          return {
            ...prev,
            players: updatedPlayers,
            legsWon: newLegsWon,
            status: 'finished',
          }
        }

        // Start new leg
        const resetPlayers = updatedPlayers.map((player, index) => ({
          ...player,
          score: config.startingScore,
          throws: [],
          isActive: index === 0,
        }))

        return {
          ...prev,
          players: resetPlayers,
          currentPlayerIndex: 0,
          currentLeg: prev.currentLeg + 1,
          legsWon: newLegsWon,
        }
      }

      // Move to next player
      const nextPlayerIndex = (currentPlayerIndex + 1) % players.length
      const finalPlayers = updatedPlayers.map((player, index) => ({
        ...player,
        isActive: index === nextPlayerIndex,
      }))

      return {
        ...prev,
        players: finalPlayers,
        currentPlayerIndex: nextPlayerIndex,
      }
    })
  }, [])

  const handleUndo = useCallback(() => {
    setGameState((prev) => {
      const { players, currentPlayerIndex, config } = prev

      // Find previous player (who made the last throw)
      const prevPlayerIndex = currentPlayerIndex === 0 ? players.length - 1 : currentPlayerIndex - 1
      const prevPlayer = players[prevPlayerIndex]

      // Can't undo if no throws
      if (prevPlayer.throws.length === 0) return prev

      // Get the last throw and restore score
      const lastThrow = prevPlayer.throws[prevPlayer.throws.length - 1]
      const restoredScore = prevPlayer.score + lastThrow

      const updatedPlayers = players.map((player, index) => {
        if (index === prevPlayerIndex) {
          return {
            ...player,
            score: restoredScore,
            throws: player.throws.slice(0, -1),
            isActive: true,
          }
        }
        return {
          ...player,
          isActive: false,
        }
      })

      return {
        ...prev,
        players: updatedPlayers,
        currentPlayerIndex: prevPlayerIndex,
      }
    })
  }, [])

  const handleNewGame = useCallback(() => {
    setGameState({
      players: [],
      currentPlayerIndex: 0,
      currentLeg: 1,
      legsWon: [],
      status: 'setup',
      config: DEFAULT_CONFIG,
    })
  }, [])

  if (gameState.status === 'setup') {
    return <GameSetup onStartGame={handleStartGame} defaultConfig={DEFAULT_CONFIG} />
  }

  return (
    <GamePlay
      gameState={gameState}
      onScoreSubmit={handleScoreSubmit}
      onUndo={handleUndo}
      onNewGame={handleNewGame}
    />
  )
}
