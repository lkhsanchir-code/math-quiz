'use client'

import { useEffect, useRef } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

interface MathDisplayProps {
  math: string
  className?: string
  display?: boolean
}

export function MathDisplay({ math, className = '', display = false }: MathDisplayProps) {
  const containerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      try {
        katex.render(math, containerRef.current, {
          throwOnError: false,
          displayMode: display,
          output: 'html',
        })
      } catch {
        if (containerRef.current) {
          containerRef.current.textContent = math
        }
      }
    }
  }, [math, display])

  return <span ref={containerRef} className={className} />
}
