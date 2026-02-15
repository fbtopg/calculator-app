'use client'

import { useState, useEffect } from 'react'

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [equation, setEquation] = useState('')
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false)

  const handleNumber = (num: string) => {
    if (shouldResetDisplay) {
      setDisplay(num)
      setShouldResetDisplay(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }

  const handleOperator = (op: string) => {
    setShouldResetDisplay(true)
    setEquation(display + ' ' + op + ' ')
  }

  const handleEqual = () => {
    try {
      const result = eval(equation + display)
      setDisplay(result.toString())
      setEquation('')
    } catch (error) {
      setDisplay('Error')
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setEquation('')
  }

  const handleBackspace = () => {
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0')
  }

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key.match(/[0-9]/)) {
        handleNumber(e.key)
      } else if (['+', '-', '*', '/'].includes(e.key)) {
        handleOperator(e.key)
      } else if (e.key === 'Enter') {
        handleEqual()
      } else if (e.key === 'Backspace') {
        handleBackspace()
      } else if (e.key === 'Escape') {
        handleClear()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [display, equation])

  return (
    <div className="bg-gray-900 p-4 rounded-lg shadow-xl w-full max-w-xs">
      <div className="bg-gray-800 p-4 rounded mb-4">
        <div className="text-gray-400 text-sm h-6">{equation}</div>
        <div className="text-white text-3xl text-right">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        <button onClick={handleClear} className="col-span-2 bg-red-500 hover:bg-red-600 text-white p-4 rounded">
          Clear
        </button>
        <button onClick={handleBackspace} className="col-span-2 bg-gray-700 hover:bg-gray-600 text-white p-4 rounded">
          ⌫
        </button>
        {[7, 8, 9, '/', 4, 5, 6, '*', 1, 2, 3, '-', 0, '.', '=', '+'].map((btn, index) => (
          <button
            key={index}
            onClick={() => {
              if (typeof btn === 'number' || btn === '.') handleNumber(btn.toString())
              else if (btn === '=') handleEqual()
              else handleOperator(btn)
            }}
            className={`${
              typeof btn === 'number' || btn === '.'
                ? 'bg-gray-700 hover:bg-gray-600'
                : btn === '='
                ? 'bg-blue-500 hover:bg-blue-600'
                : 'bg-orange-500 hover:bg-orange-600'
            } text-white p-4 rounded`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  )
}