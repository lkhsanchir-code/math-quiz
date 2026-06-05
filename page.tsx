'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { QuizScreen } from '@/components/quiz-screen'
import { AdminPanel } from '@/components/admin-panel'
import { AnimatedBackground } from '@/components/animated-background'

type Screen = 'landing' | 'quiz' | 'admin'
type Level = 'middle' | 'high'

export default function Page() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [level, setLevel] = useState<Level>('middle')
  const [showLevelDialog, setShowLevelDialog] = useState(false)

  const handleStartQuiz = (selectedLevel: Level) => {
    setLevel(selectedLevel)
    setShowLevelDialog(false)
    setScreen('quiz')
  }

  if (screen === 'quiz') {
    return <QuizScreen level={level} onBack={() => setScreen('landing')} />
  }

  if (screen === 'admin') {
    return <AdminPanel onBack={() => setScreen('landing')} />
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden relative">
      <AnimatedBackground />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg text-center relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2, stiffness: 200 }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center size-24 rounded-3xl bg-gradient-to-br from-primary to-accent text-white text-5xl font-bold shadow-2xl shadow-primary/30">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" x2="18" y1="6" y2="6" />
              <line x1="6" x2="6" y1="18" y2="18" />
              <line x1="8" x2="16" y1="12" y2="12" />
              <line x1="12" x2="12" y1="8" y2="16" />
            </svg>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight drop-shadow-lg"
        >
          Та дунд ангийн хүүхдээс{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">
            ухаантай
          </span>{' '}
          юу?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg text-purple-200/80 mb-8"
        >
          Математикийн мэдлэгээ шалгаж, хүүхдүүдтэйгээ өрсөлдөөрэй!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <Button
            onClick={() => setShowLevelDialog(true)}
            className="w-full h-16 text-xl font-bold rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all shadow-xl shadow-purple-500/30 border border-purple-400/30"
          >
            <motion.span
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ЭХЛЭХ
            </motion.span>
          </Button>

          <Button
            variant="ghost"
            onClick={() => setScreen('admin')}
            className="w-full text-purple-300/70 hover:text-purple-200 hover:bg-purple-500/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2"
            >
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Админ панел
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-12 flex justify-center gap-6 text-purple-300/60"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-white">20+</div>
            <div className="text-sm">Асуултууд</div>
          </div>
          <div className="h-10 w-px bg-purple-500/30" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">2</div>
            <div className="text-sm">Түвшин</div>
          </div>
          <div className="h-10 w-px bg-purple-500/30" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">100%</div>
            <div className="text-sm">Хөгжилтэй</div>
          </div>
        </motion.div>
      </motion.div>

      <Dialog open={showLevelDialog} onOpenChange={setShowLevelDialog}>
        <DialogContent className="max-w-md bg-[#1E0A3C]/95 backdrop-blur-xl border-purple-500/30">
          <DialogHeader>
            <DialogTitle className="text-center text-xl text-white">
              Түвшин сонгоно уу
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <AnimatePresence>
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => handleStartQuiz('middle')}
                className="w-full p-6 rounded-2xl border-2 border-purple-500/30 hover:border-purple-400 hover:bg-purple-500/10 transition-colors text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-xl bg-purple-900/50 flex items-center justify-center text-3xl">
                    📚
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Дунд анги</h3>
                    <p className="text-sm text-purple-300/70">
                      6-9 дүгээр анги (бага хэцүү)
                    </p>
                  </div>
                </div>
              </motion.button>

              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                onClick={() => handleStartQuiz('high')}
                className="w-full p-6 rounded-2xl border-2 border-purple-500/30 hover:border-purple-400 hover:bg-purple-500/10 transition-colors text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-xl bg-purple-900/50 flex items-center justify-center text-3xl">
                    🎓
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Ахлах анги</h3>
                    <p className="text-sm text-purple-300/70">
                      10-12 дугаар анги (хэцүү)
                    </p>
                  </div>
                </div>
              </motion.button>
            </AnimatePresence>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  )
}
