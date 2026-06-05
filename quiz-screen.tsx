'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { MathDisplay } from '@/components/math-display'
import { AnswerButton } from '@/components/answer-button'
import { StreakDisplay } from '@/components/streak-display'
import { FeedbackMessage } from '@/components/feedback-message'
import { ResultsScreen } from '@/components/results-screen'
import { AnimatedBackground } from '@/components/animated-background'
import { getStoredQuestions, shuffleArray, type Question } from '@/lib/questions'

interface QuizScreenProps {
  level: 'middle' | 'high'
  onBack: () => void
}

type AnswerState = 'idle' | 'selected' | 'correct' | 'wrong'

export function QuizScreen({ level, onBack }: QuizScreenProps) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [answerStates, setAnswerStates] = useState<AnswerState[]>(['idle', 'idle', 'idle', 'idle'])
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrectAnswer, setIsCorrectAnswer] = useState<boolean | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [showResults, setShowResults] = useState(false)

  useEffect(() => {
    const allQuestions = getStoredQuestions()
    const filtered = allQuestions.filter((q) => q.level === level)
    const shuffled = shuffleArray(filtered).slice(0, 10)
    setQuestions(shuffled)
  }, [level])

  const currentQuestion = questions[currentIndex]
  const progress = questions.length > 0 ? ((currentIndex) / questions.length) * 100 : 0

  const handleAnswer = useCallback((selectedIndex: number) => {
    if (isAnswered || !currentQuestion) return

    setIsAnswered(true)
    const isCorrect = selectedIndex === currentQuestion.correctIndex

    const newStates: AnswerState[] = answerStates.map((_, i) => {
      if (i === selectedIndex) {
        return isCorrect ? 'correct' : 'wrong'
      }
      if (i === currentQuestion.correctIndex && !isCorrect) {
        return 'correct'
      }
      return 'idle'
    })

    setAnswerStates(newStates)
    setIsCorrectAnswer(isCorrect)
    setShowFeedback(true)

    if (isCorrect) {
      setScore((prev) => prev + 1)
      setStreak((prev) => prev + 1)

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#6B21A8', '#7C3AED', '#A855F7', '#22C55E'],
      })
    } else {
      setStreak(0)
    }

    setTimeout(() => {
      setShowFeedback(false)
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1)
        setAnswerStates(['idle', 'idle', 'idle', 'idle'])
        setIsAnswered(false)
        setIsCorrectAnswer(null)
      } else {
        setShowResults(true)
      }
    }, 1500)
  }, [isAnswered, currentQuestion, answerStates, currentIndex, questions.length])

  if (showResults) {
    return (
      <ResultsScreen
        score={score}
        total={questions.length}
        level={level}
        onRetry={() => {
          const allQuestions = getStoredQuestions()
          const filtered = allQuestions.filter((q) => q.level === level)
          const shuffled = shuffleArray(filtered).slice(0, 10)
          setQuestions(shuffled)
          setCurrentIndex(0)
          setScore(0)
          setStreak(0)
          setAnswerStates(['idle', 'idle', 'idle', 'idle'])
          setShowFeedback(false)
          setIsCorrectAnswer(null)
          setIsAnswered(false)
          setShowResults(false)
        }}
        onHome={onBack}
      />
    )
  }

  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="size-12 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    )
  }

  const labels = ['A', 'B', 'C', 'D']

  return (
    <div className="min-h-screen flex flex-col relative">
      <AnimatedBackground />
      
      <header className="sticky top-0 bg-[#1E0A3C]/80 backdrop-blur-sm border-b border-purple-500/30 p-4 z-10">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="shrink-0 text-purple-200 hover:text-white hover:bg-purple-500/20"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
          </Button>
          <div className="flex-1">
            <Progress value={progress} className="h-3" />
          </div>
          <span className="text-sm font-medium text-purple-300 shrink-0">
            {currentIndex + 1}/{questions.length}
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-purple-300 bg-purple-500/20 px-3 py-1 rounded-full border border-purple-500/30">
                  {level === 'middle' ? 'Дунд анги' : 'Ахлах анги'}
                </span>
                <StreakDisplay streak={streak} />
              </div>

              <div className="bg-[#1E0A3C]/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border-2 border-purple-500/30">
                <h2 className="text-2xl md:text-3xl font-bold text-center text-white">
                  <MathDisplay math={currentQuestion.question} display />
                </h2>
              </div>

              <div className="grid gap-4">
                {currentQuestion.choices.map((choice, index) => (
                  <AnswerButton
                    key={index}
                    choice={choice}
                    label={labels[index]}
                    onClick={() => handleAnswer(index)}
                    disabled={isAnswered}
                    state={answerStates[index]}
                  />
                ))}
              </div>

              <FeedbackMessage isCorrect={isCorrectAnswer} show={showFeedback} />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
