'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface FeedbackMessageProps {
  isCorrect: boolean | null
  show: boolean
}

const correctMessages = [
  'Гайхалтай! Та ухаантай байна 🎉',
  'Зөв! Дунд ангийн хүүхдээс дүүлж байна 💪',
  'Баяр хүргэе! Маш сайн 🌟',
  'Гоё! Тэгж л байгаарай ✨',
  'Алдаагүй! Үргэлжлүүлээрэй 🚀',
]

const wrongMessages = [
  'Ой... дунд ангийн хүүхэд чамаас илүү байна 😄',
  'Дахин оролдоорой! 💪',
  'Бүү санаа зов, дараагийн асуулт байна 😊',
  'Амжилт хүсье! Та чадна 🌈',
]

export function FeedbackMessage({ isCorrect, show }: FeedbackMessageProps) {
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (show && isCorrect !== null) {
      const messages = isCorrect ? correctMessages : wrongMessages
      setMessage(messages[Math.floor(Math.random() * messages.length)])
    }
  }, [show, isCorrect])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className={`text-center p-4 rounded-xl font-semibold text-lg ${
            isCorrect
              ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-300'
              : 'bg-red-100 text-red-800 border-2 border-red-300'
          }`}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
