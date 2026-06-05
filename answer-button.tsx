'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { MathDisplay } from './math-display'

interface AnswerButtonProps {
  choice: string
  label: string
  onClick: () => void
  disabled?: boolean
  state?: 'idle' | 'selected' | 'correct' | 'wrong'
}

export function AnswerButton({
  choice,
  label,
  onClick,
  disabled = false,
  state = 'idle',
}: AnswerButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      animate={
        state === 'wrong'
          ? {
              x: [0, -10, 10, -10, 10, 0],
              transition: { duration: 0.5 },
            }
          : state === 'correct'
          ? {
              scale: [1, 1.05, 1],
              transition: { duration: 0.3 },
            }
          : {}
      }
      className={cn(
        'w-full p-4 rounded-xl border-2 text-left flex items-center gap-4 transition-colors duration-200',
        state === 'idle' &&
          'bg-[#1E0A3C]/70 backdrop-blur-sm border-purple-500/30 hover:border-purple-400 hover:bg-purple-500/20 text-white',
        state === 'selected' && 'bg-purple-500/30 border-purple-400 text-white',
        state === 'correct' &&
          'bg-emerald-500/30 border-emerald-400 text-emerald-200',
        state === 'wrong' && 'bg-red-500/30 border-red-400 text-red-200',
        disabled && 'cursor-not-allowed opacity-80'
      )}
    >
      <span
        className={cn(
          'size-10 rounded-lg flex items-center justify-center font-bold text-lg shrink-0',
          state === 'idle' && 'bg-purple-500/30 text-purple-200',
          state === 'selected' && 'bg-purple-500 text-white',
          state === 'correct' && 'bg-emerald-500 text-white',
          state === 'wrong' && 'bg-red-500 text-white'
        )}
      >
        {label}
      </span>
      <span className="text-lg font-medium">
        <MathDisplay math={choice} />
      </span>
    </motion.button>
  )
}
