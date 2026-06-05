import React, { useState } from 'react'
import { generateFromAI } from './AiService'

export default function App() {
  const [prompt, setPrompt] = useState('Write a short poem about coding')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleGenerate() {
    setLoading(true)
    setResult('')
    try {
      const res = await generateFromAI(prompt)
      setResult(res)
    } catch (e) {
      setResult('Error: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <h1>React AI Starter</h1>
      <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={4} />
      <div>
        <button onClick={handleGenerate} disabled={loading}>
          {loading ? 'Generating…' : 'Generate'}
        </button>
      </div>
      <pre className="result">{result}</pre>
    </div>
  )
}