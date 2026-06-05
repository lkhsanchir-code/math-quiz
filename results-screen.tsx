'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import confetti from 'canvas-confetti'
import { useEffect } from 'react'
import { AnimatedBackground } from '@/components/animated-background'

interface ResultsScreenProps {
  score: number
  total: number
  level: 'middle' | 'high'
  onRetry: () => void
  onHome: () => void
}

function getVerdict(percentage: number): { message: string; emoji: string } {
  if (percentage >= 90) {
    return {
      message: 'Та дунд ангийн хүүхдээс УХААНТАЙ!',
      emoji: '🏆',
    }
  } else if (percentage >= 60) {
    return {
      message: 'Ойролцоо байна, бараг тэнцэж байна',
      emoji: '😅',
    }
  } else {
    return {
      message: 'Дунд ангийн хүүхэд чамаас ухаантай байна',
      emoji: '😂',
    }
  }
}

export function ResultsScreen({
  score,
  total,
  level,
  onRetry,
  onHome,
}: ResultsScreenProps) {
  const percentage = Math.round((score / total) * 100)
  const verdict = getVerdict(percentage)

  useEffect(() => {
    if (percentage >= 70) {
      const duration = 3 * 1000
      const animationEnd = Date.now() + duration
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)

        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        })
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        })
      }, 250)

      return () => clearInterval(interval)
    }
  }, [percentage])

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center min-h-screen p-6 text-center relative z-10"
      >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
        className="text-8xl mb-6"
      >
        {verdict.emoji}
      </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-[#1E0A3C]/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-2 border-purple-500/30 max-w-md w-full"
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            Таны үр дүн
          </h2>

          <div className="relative mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.4 }}
              className="size-32 mx-auto rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/30"
            >
              <span className="text-4xl font-bold text-white">
                {score}/{total}
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4"
            style={{ maxWidth: '100%' }}
          />

          <p className="text-lg text-purple-300/80 mb-2">
            {level === 'middle' ? 'Дунд анги (6-9)' : 'Ахлах анги (10-12)'}
          </p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-xl font-semibold text-white mb-8"
          >
            {verdict.message}
          </motion.p>

          <div className="flex flex-col gap-3">
            <Button
              onClick={onRetry}
              className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500"
            >
              Дахин оролдох
            </Button>
            <Button
              onClick={onHome}
              variant="outline"
              className="w-full h-14 text-lg font-semibold rounded-xl border-purple-500/30 text-purple-200 hover:bg-purple-500/20 hover:text-white"
            >
              Нүүр хуудас
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
