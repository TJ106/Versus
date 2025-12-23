'use client'

import { useState } from 'react'
import type { GameConfig } from './Game501'

interface GameSetupProps {
  onStartGame: (playerNames: string[], config: GameConfig) => void
  defaultConfig: GameConfig
}

export function GameSetup({ onStartGame, defaultConfig }: GameSetupProps) {
  const [playerCount, setPlayerCount] = useState<1 | 2>(2)
  const [player1Name, setPlayer1Name] = useState('')
  const [player2Name, setPlayer2Name] = useState('')
  const [config, setConfig] = useState<GameConfig>(defaultConfig)

  const handleStart = () => {
    const names = playerCount === 1
      ? [player1Name || 'Player 1']
      : [player1Name || 'Player 1', player2Name || 'Player 2']

    onStartGame(names, config)
  }

  return (
    <div className="h-full flex flex-col bg-surface-base">
      {/* Header */}
      <header className="px-6 pt-8 pb-6">
        <h1 className="font-display text-5xl text-text-primary tracking-wider text-center">
          501
        </h1>
      </header>

      {/* Setup Form */}
      <div className="flex-1 overflow-y-auto px-6 pb-6 scrollbar-hide">
        {/* Player Count */}
        <section className="mb-6">
          <label className="text-text-secondary text-xs uppercase tracking-widest block mb-3">
            Players
          </label>
          <div className="grid grid-cols-2 gap-3">
            <PlayerCountButton
              count={1}
              selected={playerCount === 1}
              onClick={() => setPlayerCount(1)}
              label="Solo"
            />
            <PlayerCountButton
              count={2}
              selected={playerCount === 2}
              onClick={() => setPlayerCount(2)}
              label="2 Players"
            />
          </div>
        </section>

        {/* Player Names */}
        <section className="mb-6">
          <label className="text-text-secondary text-xs uppercase tracking-widest block mb-3">
            Player Names
          </label>
          <div className="space-y-3">
            <input
              type="text"
              value={player1Name}
              onChange={(e) => setPlayer1Name(e.target.value)}
              placeholder="Player 1"
              className="input"
              maxLength={20}
            />
            {playerCount === 2 && (
              <input
                type="text"
                value={player2Name}
                onChange={(e) => setPlayer2Name(e.target.value)}
                placeholder="Player 2"
                className="input"
                maxLength={20}
              />
            )}
          </div>
        </section>

        {/* Starting Score */}
        <section className="mb-6">
          <label className="text-text-secondary text-xs uppercase tracking-widest block mb-3">
            Starting Score
          </label>
          <div className="grid grid-cols-3 gap-3">
            {([301, 501, 701] as const).map((score) => (
              <button
                key={score}
                onClick={() => setConfig({ ...config, startingScore: score })}
                className={`
                  h-14 rounded border
                  font-display text-2xl tracking-wider
                  transition-all duration-150
                  ${config.startingScore === score
                    ? 'bg-primary text-white border-primary'
                    : 'bg-surface-elevated text-text-primary border-border hover:border-border-hover'
                  }
                `}
              >
                {score}
              </button>
            ))}
          </div>
        </section>

        {/* Legs */}
        <section className="mb-6">
          <label className="text-text-secondary text-xs uppercase tracking-widest block mb-3">
            First to (Legs)
          </label>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 5, 7].map((legs) => (
              <button
                key={legs}
                onClick={() => setConfig({ ...config, legsToWin: legs })}
                className={`
                  h-12 rounded border
                  font-display text-xl tracking-wider
                  transition-all duration-150
                  ${config.legsToWin === legs
                    ? 'bg-primary text-white border-primary'
                    : 'bg-surface-elevated text-text-primary border-border hover:border-border-hover'
                  }
                `}
              >
                {legs}
              </button>
            ))}
          </div>
        </section>

        {/* Double Out Toggle */}
        <section className="mb-6">
          <button
            onClick={() => setConfig({ ...config, doubleOut: !config.doubleOut })}
            className={`
              w-full h-14 px-4 rounded border
              flex items-center justify-between
              transition-all duration-150
              ${config.doubleOut
                ? 'bg-surface-overlay border-primary'
                : 'bg-surface-elevated border-border hover:border-border-hover'
              }
            `}
          >
            <span className="text-text-primary text-sm uppercase tracking-wider">
              Double Out
            </span>
            <span
              className={`
                w-12 h-7 rounded-full relative transition-colors duration-200
                ${config.doubleOut ? 'bg-primary' : 'bg-surface-base'}
              `}
            >
              <span
                className={`
                  absolute top-1 w-5 h-5 rounded-full bg-white transition-transform duration-200
                  ${config.doubleOut ? 'translate-x-6' : 'translate-x-1'}
                `}
              />
            </span>
          </button>
        </section>
      </div>

      {/* Start Button */}
      <div className="px-6 pb-6 pb-safe-bottom">
        <button
          onClick={handleStart}
          className="btn-primary w-full h-16 text-lg"
        >
          Start Game
        </button>
      </div>
    </div>
  )
}

function PlayerCountButton({
  count,
  selected,
  onClick,
  label,
}: {
  count: number
  selected: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      onClick={onClick}
      className={`
        h-16 rounded border
        flex flex-col items-center justify-center
        transition-all duration-150
        ${selected
          ? 'bg-primary text-white border-primary'
          : 'bg-surface-elevated text-text-primary border-border hover:border-border-hover'
        }
      `}
    >
      <span className="font-display text-2xl">{count}</span>
      <span className="text-xs uppercase tracking-wider opacity-80">{label}</span>
    </button>
  )
}
