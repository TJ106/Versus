'use client'

import { useState, useCallback } from 'react'
import type { GameState } from './Game501'
import { getCheckoutSuggestion, isCheckoutPossible } from '@game-logic/core/501'

interface GamePlayProps {
  gameState: GameState
  onScoreSubmit: (score: number) => void
  onUndo: () => void
  onNewGame: () => void
}

// Common quick scores for darts
const QUICK_SCORES = [26, 41, 45, 60, 85, 100, 140, 180]

export function GamePlay({ gameState, onScoreSubmit, onUndo, onNewGame }: GamePlayProps) {
  const [inputValue, setInputValue] = useState('')
  const [showMenu, setShowMenu] = useState(false)

  const { players, currentPlayerIndex, legsWon, status, config } = gameState
  const currentPlayer = players[currentPlayerIndex]

  // Handle keypad input
  const handleKeyPress = useCallback((key: string) => {
    if (key === 'clear') {
      setInputValue('')
      return
    }

    if (key === 'submit') {
      const score = parseInt(inputValue, 10)
      if (!isNaN(score) && score >= 0 && score <= 180) {
        onScoreSubmit(score)
        setInputValue('')
      }
      return
    }

    // Limit to 3 digits
    if (inputValue.length < 3) {
      setInputValue((prev) => prev + key)
    }
  }, [inputValue, onScoreSubmit])

  // Handle quick score
  const handleQuickScore = useCallback((score: number) => {
    onScoreSubmit(score)
    setInputValue('')
  }, [onScoreSubmit])

  // Handle bust button
  const handleBust = useCallback(() => {
    // Submit a score that would bust (current score + 1)
    onScoreSubmit(currentPlayer.score + 1)
    setInputValue('')
  }, [currentPlayer.score, onScoreSubmit])

  // Game finished state
  if (status === 'finished') {
    const winner = players.reduce((prev, curr, index) =>
      legsWon[index] > legsWon[players.indexOf(prev)] ? curr : prev
    )

    return (
      <div className="h-full flex flex-col items-center justify-center px-6 bg-surface-base">
        <div className="text-center">
          <p className="text-text-muted text-sm uppercase tracking-widest mb-2">
            Winner
          </p>
          <h1 className="font-display text-6xl text-primary tracking-wider mb-8">
            {winner.name.toUpperCase()}
          </h1>

          <div className="flex gap-6 justify-center mb-12">
            {players.map((player, index) => (
              <div key={player.id} className="text-center">
                <p className="text-text-muted text-sm uppercase tracking-widest mb-1">
                  {player.name}
                </p>
                <p className="font-display text-4xl text-text-primary">
                  {legsWon[index]}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={onNewGame}
            className="btn-primary px-12"
          >
            New Game
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-surface-base select-none">
      {/* Players Section */}
      <div className={`flex ${players.length === 1 ? '' : 'divide-x divide-border'}`}>
        {players.map((player, index) => (
          <PlayerCard
            key={player.id}
            player={player}
            legsWon={legsWon[index]}
            totalLegs={config.legsToWin}
            isActive={index === currentPlayerIndex}
            isSolo={players.length === 1}
          />
        ))}
      </div>

      {/* Current Input Display */}
      <div className="px-4 py-3 bg-surface-elevated border-y border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-text-muted text-xs uppercase tracking-widest">
              {currentPlayer.name}
            </span>
            {currentPlayer.score <= 170 && isCheckoutPossible(currentPlayer.score) && (
              <CheckoutHint score={currentPlayer.score} />
            )}
          </div>
          <div className="font-display text-3xl text-text-primary min-w-[80px] text-right">
            {inputValue || '—'}
          </div>
        </div>
      </div>

      {/* Scoring Section */}
      <div className="flex-1 flex flex-col p-3 gap-3 overflow-hidden">
        {/* Quick Scores */}
        <div className="grid grid-cols-4 gap-2">
          {QUICK_SCORES.map((score) => (
            <button
              key={score}
              onClick={() => handleQuickScore(score)}
              className="keypad-btn h-12 text-lg"
            >
              {score}
            </button>
          ))}
        </div>

        {/* Keypad */}
        <div className="flex-1 grid grid-cols-3 gap-2">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((key) => (
            <button
              key={key}
              onClick={() => handleKeyPress(key)}
              className="keypad-btn"
            >
              {key}
            </button>
          ))}
          <button
            onClick={handleBust}
            className="keypad-btn text-error text-lg"
          >
            BUST
          </button>
          <button
            onClick={() => handleKeyPress('0')}
            className="keypad-btn"
          >
            0
          </button>
          <button
            onClick={() => handleKeyPress('submit')}
            className="keypad-btn-primary text-lg"
          >
            OK
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => handleKeyPress('clear')}
            className="flex-1 h-12 rounded border border-border bg-surface-elevated text-text-secondary text-sm uppercase tracking-wider hover:bg-surface-overlay transition-colors"
          >
            Clear
          </button>
          <button
            onClick={onUndo}
            className="flex-1 h-12 rounded border border-border bg-surface-elevated text-text-secondary text-sm uppercase tracking-wider hover:bg-surface-overlay transition-colors"
            disabled={players.every(p => p.throws.length === 0)}
          >
            Undo
          </button>
          <button
            onClick={() => setShowMenu(true)}
            className="w-12 h-12 rounded border border-border bg-surface-elevated text-text-secondary hover:bg-surface-overlay transition-colors flex items-center justify-center"
            aria-label="Menu"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {/* Menu Modal */}
      {showMenu && (
        <GameMenu
          onClose={() => setShowMenu(false)}
          onNewGame={onNewGame}
        />
      )}
    </div>
  )
}

function PlayerCard({
  player,
  legsWon,
  totalLegs,
  isActive,
  isSolo,
}: {
  player: GameState['players'][0]
  legsWon: number
  totalLegs: number
  isActive: boolean
  isSolo: boolean
}) {
  // Calculate average
  const totalScore = player.throws.reduce((sum, t) => sum + t, 0)
  const average = player.throws.length > 0
    ? (totalScore / player.throws.length).toFixed(1)
    : '—'

  return (
    <div
      className={`
        flex-1 p-4
        ${isActive ? 'bg-surface-elevated' : 'bg-surface-base opacity-60'}
        ${isActive && !isSolo ? 'active-player' : ''}
        transition-all duration-200
      `}
    >
      {/* Player Name & Legs */}
      <div className="flex items-center justify-between mb-2">
        <span className={`text-sm uppercase tracking-widest ${isActive ? 'text-primary' : 'text-text-muted'}`}>
          {player.name}
        </span>
        {totalLegs > 1 && (
          <span className="text-text-muted text-xs">
            {legsWon}/{totalLegs}
          </span>
        )}
      </div>

      {/* Score */}
      <div className="font-display text-score text-text-primary tracking-wider">
        {player.score}
      </div>

      {/* Stats */}
      <div className="flex gap-4 mt-2">
        <div>
          <span className="text-text-muted text-xs uppercase tracking-widest">Avg</span>
          <span className="text-text-secondary text-sm ml-2">{average}</span>
        </div>
        <div>
          <span className="text-text-muted text-xs uppercase tracking-widest">Darts</span>
          <span className="text-text-secondary text-sm ml-2">{player.throws.length * 3}</span>
        </div>
      </div>
    </div>
  )
}

function CheckoutHint({ score }: { score: number }) {
  const checkout = getCheckoutSuggestion(score)
  if (!checkout) return null

  return (
    <span className="text-primary text-xs uppercase tracking-wider">
      {checkout.description}
    </span>
  )
}

function GameMenu({
  onClose,
  onNewGame,
}: {
  onClose: () => void
  onNewGame: () => void
}) {
  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-surface-elevated rounded-lg border border-border overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-border">
          <h2 className="font-display text-2xl text-text-primary text-center tracking-wider">
            GAME MENU
          </h2>
        </div>

        <div className="p-4 space-y-3">
          <button
            onClick={onClose}
            className="btn-primary w-full"
          >
            Resume
          </button>

          <button
            onClick={() => {
              onNewGame()
              onClose()
            }}
            className="btn-secondary w-full"
          >
            New Game
          </button>

          <button
            onClick={() => {
              // TODO: Implement abandon game
              onNewGame()
              onClose()
            }}
            className="w-full h-14 text-error text-sm uppercase tracking-wider hover:bg-error/10 rounded transition-colors"
          >
            Abandon Game
          </button>
        </div>
      </div>
    </div>
  )
}

function MenuIcon() {
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
    </svg>
  )
}
