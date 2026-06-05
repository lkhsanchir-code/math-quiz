'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface StreakDisplayProps {
  streak: number
}

export function StreakDisplay({ streak }: StreakDisplayProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (streak >= 3) {
      setIsAnimating(true)
      const timer = setTimeout(() => setIsAnimating(false), 500)
      return () => clearTimeout(timer)
    }
  }, [streak])

  if (streak < 3) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: isAnimating ? [1, 1.3, 1] : 1, 
          opacity: 1,
        }}
        exit={{ scale: 0, opacity: 0 }}
        className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full font-bold shadow-lg"
      >
        <motion.span
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, -10, 10, 0],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatDelay: 1,
          }}
          className="text-2xl"
        >
          🔥
        </motion.span>
        <span>{streak} дараалсан!</span>
      </motion.div>
    </AnimatePresence>
  )
}
