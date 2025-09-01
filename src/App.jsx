import React, { useState } from 'react'

function App() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [result, setResult] = useState(null)

  const calculate = (operation) => {
    const a = parseFloat(num1)
    const b = parseFloat(num2)
    if (isNaN(a) || isNaN(b)) return setResult('Enter valid numbers')

    switch (operation) {
      case '+':
        setResult(a + b)
        break
      case '-':
        setResult(a - b)
        break
      case '*':
        setResult(a * b)
        break
      case '/':
        setResult(b !== 0 ? a / b : 'Cannot divide by zero')
        break
      default:
        setResult('Invalid operation')
    }
  }

  return (
    <div className="calculator">
      <h1>Arithmetic Calculator</h1>
      <input
        type="number"
        placeholder="First number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        placeholder="Second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <div className="buttons">
        <button onClick={() => calculate('+')}>+</button>
        <button onClick={() => calculate('-')}>-</button>
        <button onClick={() => calculate('*')}>*</button>
        <button onClick={() => calculate('/')}>/</button>
      </div>
      {result !== null && <h2>Result: {result}</h2>}
    </div>
  )
}

export default App
