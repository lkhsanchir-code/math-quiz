'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { MathDisplay } from '@/components/math-display'
import {
  getStoredQuestions,
  saveQuestions,
  type Question,
} from '@/lib/questions'

interface AdminPanelProps {
  onBack: () => void
}

const ADMIN_PIN = '1234'

export function AdminPanel({ onBack }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [questions, setQuestions] = useState<Question[]>([])
  const [filterLevel, setFilterLevel] = useState<'all' | 'middle' | 'high'>('all')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)

  const [newQuestion, setNewQuestion] = useState({
    question: '',
    choices: ['', '', '', ''],
    correctIndex: 0,
    level: 'middle' as 'middle' | 'high',
  })

  useEffect(() => {
    setQuestions(getStoredQuestions())
  }, [])

  const handleLogin = () => {
    if (pin === ADMIN_PIN) {
      setIsAuthenticated(true)
      setError('')
    } else {
      setError('Нууц үг буруу байна')
    }
  }

  const resetForm = useCallback(() => {
    setNewQuestion({
      question: '',
      choices: ['', '', '', ''],
      correctIndex: 0,
      level: 'middle',
    })
    setEditingQuestion(null)
  }, [])

  const handleSaveQuestion = () => {
    if (!newQuestion.question.trim()) {
      return
    }
    if (newQuestion.choices.some((c) => !c.trim())) {
      return
    }

    if (editingQuestion) {
      const updated = questions.map((q) =>
        q.id === editingQuestion.id
          ? { ...editingQuestion, ...newQuestion }
          : q
      )
      setQuestions(updated)
      saveQuestions(updated)
    } else {
      const newQ: Question = {
        id: Date.now().toString(),
        ...newQuestion,
      }
      const updated = [...questions, newQ]
      setQuestions(updated)
      saveQuestions(updated)
    }

    resetForm()
    setIsAddDialogOpen(false)
  }

  const handleDeleteQuestion = (id: string) => {
    const updated = questions.filter((q) => q.id !== id)
    setQuestions(updated)
    saveQuestions(updated)
  }

  const handleEditQuestion = (question: Question) => {
    setEditingQuestion(question)
    setNewQuestion({
      question: question.question,
      choices: [...question.choices],
      correctIndex: question.correctIndex,
      level: question.level,
    })
    setIsAddDialogOpen(true)
  }

  const filteredQuestions =
    filterLevel === 'all'
      ? questions
      : questions.filter((q) => q.level === filterLevel)

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Card className="border-2">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Админ нэвтрэх</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Нууц үг (PIN)
                </label>
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="PIN оруулна уу"
                  className="w-full p-3 border-2 border-border rounded-xl bg-card focus:border-primary focus:outline-none"
                />
                {error && (
                  <p className="text-red-500 text-sm mt-2">{error}</p>
                )}
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={onBack}
                  className="flex-1 h-12"
                >
                  Буцах
                </Button>
                <Button onClick={handleLogin} className="flex-1 h-12">
                  Нэвтрэх
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm border-b border-border p-4 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack}>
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
            <h1 className="text-xl font-bold">Админ панел</h1>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
            setIsAddDialogOpen(open)
            if (!open) resetForm()
          }}>
            <DialogTrigger asChild>
              <Button>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mr-2"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
                Асуулт нэмэх
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingQuestion ? 'Асуулт засах' : 'Шинэ асуулт нэмэх'}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Асуулт (LaTeX дэмжигдэнэ)
                  </label>
                  <textarea
                    value={newQuestion.question}
                    onChange={(e) =>
                      setNewQuestion({ ...newQuestion, question: e.target.value })
                    }
                    placeholder="x^2 + 2x + 1 = ?"
                    rows={3}
                    className="w-full p-3 border-2 border-border rounded-xl bg-card focus:border-primary focus:outline-none font-mono"
                  />
                  {newQuestion.question && (
                    <div className="mt-2 p-3 bg-secondary rounded-xl">
                      <span className="text-xs text-muted-foreground block mb-1">
                        Урьдчилан харах:
                      </span>
                      <MathDisplay math={newQuestion.question} display />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Түвшин</label>
                  <div className="flex gap-3">
                    <button
                      onClick={() =>
                        setNewQuestion({ ...newQuestion, level: 'middle' })
                      }
                      className={`flex-1 p-3 rounded-xl border-2 transition-colors ${
                        newQuestion.level === 'middle'
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      Дунд анги (6-9)
                    </button>
                    <button
                      onClick={() =>
                        setNewQuestion({ ...newQuestion, level: 'high' })
                      }
                      className={`flex-1 p-3 rounded-xl border-2 transition-colors ${
                        newQuestion.level === 'high'
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      Ахлах анги (10-12)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Хариултууд
                  </label>
                  <div className="space-y-3">
                    {['A', 'B', 'C', 'D'].map((label, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            setNewQuestion({ ...newQuestion, correctIndex: index })
                          }
                          className={`size-10 shrink-0 rounded-lg font-bold flex items-center justify-center border-2 transition-colors ${
                            newQuestion.correctIndex === index
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          {label}
                        </button>
                        <input
                          type="text"
                          value={newQuestion.choices[index]}
                          onChange={(e) => {
                            const newChoices = [...newQuestion.choices]
                            newChoices[index] = e.target.value
                            setNewQuestion({ ...newQuestion, choices: newChoices })
                          }}
                          placeholder={`Хариулт ${label}`}
                          className="flex-1 p-3 border-2 border-border rounded-xl bg-card focus:border-primary focus:outline-none font-mono"
                        />
                        {newQuestion.choices[index] && (
                          <div className="p-2 bg-secondary rounded-lg min-w-[60px]">
                            <MathDisplay math={newQuestion.choices[index]} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Зөв хариултыг сонгохын тулд үсэг дээр дарна уу
                  </p>
                </div>

                <Button
                  onClick={handleSaveQuestion}
                  className="w-full h-12"
                  disabled={
                    !newQuestion.question.trim() ||
                    newQuestion.choices.some((c) => !c.trim())
                  }
                >
                  {editingQuestion ? 'Хадгалах' : 'Нэмэх'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <div className="flex gap-2 mb-6">
          {(['all', 'middle', 'high'] as const).map((level) => (
            <button
              key={level}
              onClick={() => setFilterLevel(level)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filterLevel === level
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary hover:bg-secondary/80'
              }`}
            >
              {level === 'all'
                ? 'Бүгд'
                : level === 'middle'
                ? 'Дунд анги'
                : 'Ахлах анги'}
            </button>
          ))}
        </div>

        <div className="text-sm text-muted-foreground mb-4">
          Нийт {filteredQuestions.length} асуулт
        </div>

        <AnimatePresence>
          <div className="space-y-4">
            {filteredQuestions.map((question, index) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="border-2">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              question.level === 'middle'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-orange-100 text-orange-700'
                            }`}
                          >
                            {question.level === 'middle'
                              ? 'Дунд анги'
                              : 'Ахлах анги'}
                          </span>
                        </div>
                        <div className="text-lg font-medium mb-3">
                          <MathDisplay math={question.question} />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {question.choices.map((choice, i) => (
                            <div
                              key={i}
                              className={`text-sm p-2 rounded-lg ${
                                i === question.correctIndex
                                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                                  : 'bg-secondary'
                              }`}
                            >
                              <span className="font-medium mr-2">
                                {['A', 'B', 'C', 'D'][i]}:
                              </span>
                              <MathDisplay math={choice} />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditQuestion(question)}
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
                          >
                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                            <path d="m15 5 4 4" />
                          </svg>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteQuestion(question.id)}
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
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
                          >
                            <path d="M3 6h18" />
                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            <line x1="10" x2="10" y1="11" y2="17" />
                            <line x1="14" x2="14" y1="11" y2="17" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </main>
    </div>
  )
}
